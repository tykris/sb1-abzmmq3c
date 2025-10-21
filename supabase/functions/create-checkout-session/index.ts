import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface CheckoutItem {
  product_id: string;
  variant_id?: string;
  quantity: number;
  price: number;
  name?: string;
  image?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { items, userId, metadata, successUrl, cancelUrl } = await req.json();

    // Validate required fields
    if (!items || !Array.isArray(items) || items.length === 0) {
      return new Response(
        JSON.stringify({ error: "Items are required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const STRIPE_SECRET_KEY = Deno.env.get("STRIPE_SECRET_KEY");
    if (!STRIPE_SECRET_KEY) {
      console.error("STRIPE_SECRET_KEY not configured");
      return new Response(
        JSON.stringify({ error: "Payment system not configured" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Create Stripe checkout session
    const stripeUrl = "https://api.stripe.com/v1/checkout/sessions";

    // Build line items for Stripe
    const lineItems = items.map((item: CheckoutItem) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name || `Product ${item.product_id}`,
          images: item.image ? [item.image] : [],
        },
        unit_amount: Math.round(item.price * 100), // Convert to cents
      },
      quantity: item.quantity,
    }));

    // Prepare form data for Stripe API
    const formData = new URLSearchParams();
    formData.append("mode", "payment");
    formData.append("success_url", successUrl || `${new URL(req.url).origin}/order-success?session_id={CHECKOUT_SESSION_ID}`);
    formData.append("cancel_url", cancelUrl || `${new URL(req.url).origin}/checkout?canceled=true`);

    // Add line items
    lineItems.forEach((item, index) => {
      formData.append(`line_items[${index}][price_data][currency]`, item.price_data.currency);
      formData.append(`line_items[${index}][price_data][product_data][name]`, item.price_data.product_data.name);
      if (item.price_data.product_data.images.length > 0) {
        formData.append(`line_items[${index}][price_data][product_data][images][0]`, item.price_data.product_data.images[0]);
      }
      formData.append(`line_items[${index}][price_data][unit_amount]`, item.price_data.unit_amount.toString());
      formData.append(`line_items[${index}][quantity]`, item.quantity.toString());
    });

    // Add metadata
    if (userId) {
      formData.append("metadata[user_id]", userId);
    }
    if (metadata) {
      Object.entries(metadata).forEach(([key, value]) => {
        formData.append(`metadata[${key}]`, value as string);
      });
    }

    // Call Stripe API
    const stripeResponse = await fetch(stripeUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${STRIPE_SECRET_KEY}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData.toString(),
    });

    const stripeData = await stripeResponse.json();

    if (!stripeResponse.ok) {
      console.error("Stripe error:", stripeData);
      return new Response(
        JSON.stringify({ error: stripeData.error?.message || "Payment session creation failed" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    return new Response(
      JSON.stringify({
        sessionId: stripeData.id,
        url: stripeData.url,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error creating checkout session:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Internal server error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
