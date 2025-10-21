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
    const pathParts = url.pathname.split('/');
    const payoutId = pathParts[pathParts.length - 2];
    const partyId = pathParts[pathParts.length - 1];

    if (!payoutId || !partyId) throw new Error('Payout ID and Party ID required');
    if (partyId !== user.id) throw new Error('Not authorized');

    const body = await req.json();
    if (!body.action || !['accept', 'decline'].includes(body.action)) {
      throw new Error('Action must be accept or decline');
    }

    const { data: payout } = await supabase
      .from('payouts')
      .select('*, invoices!inner(origin_user_id)')
      .eq('id', payoutId)
      .single();

    if (!payout) throw new Error('Payout not found');

    if (body.action === 'accept') {
      await supabase
        .from('payouts')
        .update({ status: 'settled' })
        .eq('id', payoutId);

      await supabase
        .from('invoices')
        .update({ status: 'settled' })
        .eq('id', payout.invoice_id);

      return new Response(
        JSON.stringify({ success: true, message: 'Split accepted and funds released' }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    } else {
      return new Response(
        JSON.stringify({ success: true, message: 'Split declined and funds reverted' }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});