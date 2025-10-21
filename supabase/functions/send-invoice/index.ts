import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const authHeader = req.headers.get('Authorization')!;

    const supabase = createClient(supabaseUrl, supabaseKey);
    const supabaseClient = createClient(supabaseUrl, Deno.env.get('SUPABASE_ANON_KEY')!, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    if (authError || !user) throw new Error('Unauthorized');

    const url = new URL(req.url);
    const invoiceId = url.pathname.split('/').pop();
    if (!invoiceId) throw new Error('Invoice ID required');

    const { data: invoice, error: fetchError } = await supabase
      .from('invoices')
      .select('*')
      .eq('id', invoiceId)
      .single();

    if (fetchError || !invoice) throw new Error('Invoice not found');
    if (invoice.origin_user_id !== user.id) throw new Error('Not authorized');
    if (invoice.status !== 'draft') throw new Error(`Cannot send invoice with status: ${invoice.status}`);

    const paymentToken = crypto.randomUUID();

    const { data: updatedInvoice, error: updateError } = await supabase
      .from('invoices')
      .update({
        status: 'sent',
        metadata: { ...invoice.metadata, payment_token: paymentToken },
      })
      .eq('id', invoiceId)
      .select()
      .single();

    if (updateError) throw updateError;

    const paymentLink = `${supabaseUrl}/invoice/pay/${paymentToken}`;

    return new Response(
      JSON.stringify({ success: true, invoice: updatedInvoice, payment_link: paymentLink }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});