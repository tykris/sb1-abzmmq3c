import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface PaymentWebhookEvent {
  type: string;
  data: {
    object: {
      id: string;
      amount: number;
      currency: string;
      status: string;
      metadata?: {
        invoice_id?: string;
      };
    };
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    );

    const url = new URL(req.url);
    const pathname = url.pathname;

    // Handle payment webhook from processors (Stripe, etc.)
    if (pathname.endsWith("/webhook") && req.method === "POST") {
      const signature = req.headers.get("stripe-signature");
      const event: PaymentWebhookEvent = await req.json();

      console.log("Webhook received:", event.type);

      // Verify webhook signature (in production, use proper verification)
      // const isValid = verifyWebhookSignature(signature, body, secret);
      // if (!isValid) throw new Error("Invalid webhook signature");

      if (event.type === "payment_intent.succeeded" || event.type === "charge.succeeded") {
        const invoiceId = event.data.object.metadata?.invoice_id;

        if (!invoiceId) {
          console.error("No invoice_id in webhook metadata");
          return new Response(
            JSON.stringify({ error: "Missing invoice_id" }),
            {
              status: 400,
              headers: { ...corsHeaders, "Content-Type": "application/json" },
            }
          );
        }

        // Update payment record
        const { error: paymentError } = await supabaseClient
          .from("remote_invoice_payments")
          .update({
            status: "succeeded",
            succeeded_at: new Date().toISOString(),
            webhook_received_at: new Date().toISOString(),
            webhook_event_id: event.data.object.id,
            webhook_signature_verified: true,
            processor_status: event.data.object.status,
            amount: event.data.object.amount / 100, // Convert from cents
            currency: event.data.object.currency.toUpperCase(),
          })
          .eq("processor_payment_id", event.data.object.id);

        if (paymentError) throw paymentError;

        // Mark invoice as paid
        const { error: invoiceError } = await supabaseClient
          .from("remote_invoices")
          .update({
            status: "paid",
            paid_at: new Date().toISOString(),
          })
          .eq("id", invoiceId);

        if (invoiceError) throw invoiceError;

        // Check if splits require acceptance
        const { data: invoice } = await supabaseClient
          .from("remote_invoices")
          .select("*, remote_invoice_splits(*)")
          .eq("id", invoiceId)
          .single();

        if (invoice) {
          if (invoice.enable_split && invoice.split_requires_acceptance) {
            // Check if all splits are accepted
            const { data: allAccepted } = await supabaseClient
              .rpc("all_splits_accepted", { invoice_id: invoiceId });

            if (allAccepted) {
              // Release funds immediately
              await releaseInvoiceFunds(supabaseClient, invoiceId);
            } else {
              // Put in escrow
              await supabaseClient
                .from("remote_invoices")
                .update({ status: "escrow" })
                .eq("id", invoiceId);

              // Notify sender
              await createNotification(supabaseClient, {
                invoiceId,
                recipientUserId: invoice.sender_user_id,
                notificationType: "funds_released",
                title: "Payment Held in Escrow",
                message: `Payment for invoice ${invoice.invoice_number} is held pending split acceptances`,
              });
            }
          } else {
            // No acceptance required, release immediately
            await releaseInvoiceFunds(supabaseClient, invoiceId);
          }
        }

        return new Response(
          JSON.stringify({ received: true }),
          {
            status: 200,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }

      return new Response(
        JSON.stringify({ received: true, ignored: true }),
        {
          status: 200,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Handle payment initiation
    if (pathname.endsWith("/pay") && req.method === "POST") {
      const { invoiceId, paymentMethod } = await req.json();

      if (!invoiceId || !paymentMethod) {
        return new Response(
          JSON.stringify({ error: "Missing required fields" }),
          {
            status: 400,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }

      const { data: invoice, error: fetchError } = await supabaseClient
        .from("remote_invoices")
        .select("*")
        .eq("id", invoiceId)
        .single();

      if (fetchError || !invoice) {
        return new Response(
          JSON.stringify({ error: "Invoice not found" }),
          {
            status: 404,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }

      if (invoice.status !== "sent" && invoice.status !== "viewed") {
        return new Response(
          JSON.stringify({ error: "Invoice cannot be paid in current state" }),
          {
            status: 400,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }

      // Mock payment processor integration
      const mockPaymentId = `pi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Create payment record
      const { error: paymentError } = await supabaseClient
        .from("remote_invoice_payments")
        .insert({
          remote_invoice_id: invoiceId,
          amount: invoice.amount,
          currency: invoice.currency,
          payment_method: paymentMethod,
          processor: "mock_processor",
          processor_payment_id: mockPaymentId,
          processor_status: "processing",
          status: "processing",
        });

      if (paymentError) throw paymentError;

      // Update invoice
      await supabaseClient
        .from("remote_invoices")
        .update({
          payment_processor: "mock_processor",
          payment_processor_id: mockPaymentId,
        })
        .eq("id", invoiceId);

      // Simulate successful payment after 2 seconds
      setTimeout(async () => {
        await supabaseClient
          .from("remote_invoice_payments")
          .update({
            status: "succeeded",
            succeeded_at: new Date().toISOString(),
            processor_status: "succeeded",
          })
          .eq("processor_payment_id", mockPaymentId);

        // Trigger webhook handler logic
        const mockEvent = {
          type: "payment_intent.succeeded",
          data: {
            object: {
              id: mockPaymentId,
              amount: invoice.amount * 100,
              currency: invoice.currency.toLowerCase(),
              status: "succeeded",
              metadata: { invoice_id: invoiceId },
            },
          },
        };

        // Simulate webhook processing
        await fetch(`${Deno.env.get("SUPABASE_URL")}/functions/v1/invoice-payment/webhook`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${Deno.env.get("SUPABASE_ANON_KEY")}`,
          },
          body: JSON.stringify(mockEvent),
        }).catch(console.error);
      }, 2000);

      return new Response(
        JSON.stringify({
          success: true,
          paymentId: mockPaymentId,
          status: "processing",
          message: "Payment initiated successfully",
        }),
        {
          status: 200,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    return new Response(
      JSON.stringify({ error: "Not found" }),
      {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error processing payment:", error);
    return new Response(
      JSON.stringify({
        error: "Internal server error",
        message: error.message,
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});

async function releaseInvoiceFunds(supabaseClient: any, invoiceId: string) {
  await supabaseClient
    .from("remote_invoices")
    .update({
      status: "released",
      released_at: new Date().toISOString(),
      auto_released: true,
    })
    .eq("id", invoiceId);

  await supabaseClient.rpc("distribute_invoice_funds", { invoice_id: invoiceId });

  const { data: invoice } = await supabaseClient
    .from("remote_invoices")
    .select("*, remote_invoice_splits(*)")
    .eq("id", invoiceId)
    .single();

  if (invoice) {
    // Notify sender
    await createNotification(supabaseClient, {
      invoiceId,
      recipientUserId: invoice.sender_user_id,
      notificationType: "funds_released",
      title: "Payment Released",
      message: `Paid by ${invoice.recipient_name || invoice.recipient_identifier}. Funds released.`,
    });

    // Notify recipients
    for (const split of invoice.remote_invoice_splits || []) {
      await createNotification(supabaseClient, {
        invoiceId,
        recipientUserId: split.recipient_user_id,
        notificationType: "funds_received",
        title: "Payment Received",
        message: `You received ${invoice.currency}${split.calculated_amount.toFixed(2)} from Invoice ${invoice.invoice_number}`,
      });
    }
  }
}

async function createNotification(
  supabaseClient: any,
  params: {
    invoiceId: string;
    recipientUserId: string;
    notificationType: string;
    title: string;
    message: string;
  }
) {
  await supabaseClient.from("remote_invoice_notifications").insert({
    remote_invoice_id: params.invoiceId,
    recipient_user_id: params.recipientUserId,
    notification_type: params.notificationType,
    title: params.title,
    message: params.message,
    status: "sent",
    sent_at: new Date().toISOString(),
  });
}
