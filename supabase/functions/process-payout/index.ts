import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ProcessPayoutRequest {
  payoutRequestId: string;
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

    const authHeader = req.headers.get("Authorization")!;
    const token = authHeader.replace("Bearer ", "");
    const { data: { user } } = await supabaseClient.auth.getUser(token);

    if (!user) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        {
          status: 401,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const { payoutRequestId }: ProcessPayoutRequest = await req.json();

    if (!payoutRequestId) {
      return new Response(
        JSON.stringify({ error: "Payout request ID is required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const { data: payoutRequest, error: fetchError } = await supabaseClient
      .from("payout_requests")
      .select("*")
      .eq("id", payoutRequestId)
      .eq("user_id", user.id)
      .single();

    if (fetchError || !payoutRequest) {
      return new Response(
        JSON.stringify({ error: "Payout request not found" }),
        {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    if (payoutRequest.status === "on_hold") {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Payout is on hold",
          hold_until: payoutRequest.hold_until,
          hold_reason: payoutRequest.hold_reason,
        }),
        {
          status: 200,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    if (payoutRequest.schedule !== "now") {
      const { error: updateError } = await supabaseClient
        .from("payout_requests")
        .update({
          status: "pending",
          processed_at: new Date().toISOString(),
        })
        .eq("id", payoutRequestId);

      if (updateError) throw updateError;

      return new Response(
        JSON.stringify({
          success: true,
          message: `Payout scheduled for ${payoutRequest.schedule}`,
          scheduled_for: payoutRequest.scheduled_for,
        }),
        {
          status: 200,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const { error: updateError } = await supabaseClient
      .from("payout_requests")
      .update({
        status: "processing",
        processed_at: new Date().toISOString(),
      })
      .eq("id", payoutRequestId);

    if (updateError) throw updateError;

    const externalTxId = `TX-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const { error: txError } = await supabaseClient
      .from("payout_transactions")
      .insert({
        payout_request_id: payoutRequestId,
        amount: payoutRequest.net_amount,
        currency: payoutRequest.currency,
        destination_type: payoutRequest.destination_type,
        external_transaction_id: externalTxId,
        processor: "mock_processor",
        status: "processing",
        processor_response: {
          initiated_at: new Date().toISOString(),
          estimated_settlement: "2-3 business days",
        },
      });

    if (txError) throw txError;

    if (payoutRequest.enable_split) {
      const { data: splits, error: splitsError } = await supabaseClient
        .from("payout_splits")
        .select("*")
        .eq("payout_request_id", payoutRequestId);

      if (splitsError) throw splitsError;

      if (splits && splits.length > 0) {
        for (const split of splits) {
          const splitTxId = `TX-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

          await supabaseClient
            .from("payout_transactions")
            .insert({
              payout_request_id: payoutRequestId,
              split_id: split.id,
              amount: split.calculated_amount,
              currency: payoutRequest.currency,
              destination_type: "fp_wallet",
              external_transaction_id: splitTxId,
              processor: "mock_processor",
              status: "processing",
            });
        }
      }
    }

    setTimeout(async () => {
      await supabaseClient
        .from("payout_requests")
        .update({
          status: "completed",
          completed_at: new Date().toISOString(),
        })
        .eq("id", payoutRequestId);

      await supabaseClient
        .from("payout_transactions")
        .update({
          status: "settled",
          settled_at: new Date().toISOString(),
        })
        .eq("payout_request_id", payoutRequestId);
    }, 5000);

    return new Response(
      JSON.stringify({
        success: true,
        message: "Payout processing initiated",
        transaction_id: externalTxId,
        estimated_completion: "2-3 business days",
        payout_request: {
          id: payoutRequest.id,
          request_number: payoutRequest.request_number,
          amount: payoutRequest.net_amount,
          currency: payoutRequest.currency,
          status: "processing",
        },
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error processing payout:", error);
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
