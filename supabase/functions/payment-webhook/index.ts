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
    const supabase = createClient(supabaseUrl, supabaseKey);

    const body = await req.json();
    if (!body.invoice_id || !body.status) throw new Error('Invalid webhook payload');

    const { data: invoice } = await supabase
      .from('invoices')
      .select('*')
      .eq('id', body.invoice_id)
      .single();

    if (!invoice) throw new Error('Invoice not found');

    if (body.status === 'success') {
      await supabase
        .from('invoices')
        .update({ status: 'paid' })
        .eq('id', body.invoice_id);

      const platformShare = invoice.type === 'reimbursement' ? 0 : invoice.amount * 0.20;
      const networkFees = invoice.amount * 0.015 + 0.30;
      const amountNet = invoice.amount - platformShare - networkFees;

      const { data: payout } = await supabase
        .from('payouts')
        .insert({
          invoice_id: body.invoice_id,
          amount_gross: invoice.amount,
          platform_share: platformShare,
          network_fees: networkFees,
          amount_net: amountNet,
          split_map: invoice.split_map,
          status: invoice.auto_release ? 'released' : 'escrow',
        })
        .select()
        .single();

      const newStatus = invoice.auto_release ? 'released' : 'escrow';
      await supabase
        .from('invoices')
        .update({ status: newStatus })
        .eq('id', body.invoice_id);

      if (invoice.auto_release) {
        await supabase
          .from('payouts')
          .update({ status: 'settled' })
          .eq('id', payout.id);

        await supabase
          .from('invoices')
          .update({ status: 'settled' })
          .eq('id', body.invoice_id);
      }

      return new Response(
        JSON.stringify({ success: true, invoice_status: newStatus, payout_id: payout.id }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    } else {
      await supabase
        .from('invoices')
        .update({ status: 'sent' })
        .eq('id', body.invoice_id);

      return new Response(
        JSON.stringify({ success: false, error: 'Payment failed' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});