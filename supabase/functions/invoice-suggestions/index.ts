import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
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

    // Get URL params for context
    const url = new URL(req.url);
    const amount = parseFloat(url.searchParams.get('amount') || '0');
    const payer = url.searchParams.get('payer') || '';
    const source = url.searchParams.get('source') || '';

    // Get Loop Memory patterns
    const { data: patterns } = await supabase
      .from('loop_invoice_patterns')
      .select('*')
      .eq('user_id', user.id)
      .order('confidence_score', { ascending: false })
      .limit(10);

    // Get user's recent invoices for baseline
    const { data: recentInvoices } = await supabase
      .from('invoices')
      .select('amount, payer_contact, type, metadata')
      .eq('origin_user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(20);

    // Calculate baseline average
    const avgAmount = recentInvoices?.length
      ? recentInvoices.reduce((sum, inv) => sum + parseFloat(inv.amount), 0) / recentInvoices.length
      : 0;

    // Build suggestions
    const suggestions = {
      frequent_payers: patterns?.filter(p => p.pattern_type === 'frequent_payer').map(p => ({
        contact: p.payer_contact,
        confidence: p.confidence_score,
        last_seen: p.last_seen_at,
      })) || [],
      
      typical_memos: patterns?.filter(p => p.pattern_type === 'typical_memo').map(p => ({
        memo: p.memo_template,
        confidence: p.confidence_score,
      })) || [],
      
      suggested_due_days: patterns?.find(p => p.pattern_type === 'usual_due_date')?.typical_due_days || 7,
      
      preferred_type: patterns?.find(p => p.pattern_type === 'preferred_type')?.preferred_invoice_type || 'reimbursement',
      
      // Auto-detect type based on source
      auto_detect: {
        type: source === 'checkout' ? 'reimbursement' : null,
        reason: source === 'checkout' ? 'Detected from checkout context' : null,
      },
      
      // Anomaly detection
      anomalies: [],
    };

    // Check for amount anomaly
    if (amount > 0 && avgAmount > 0) {
      const ratio = amount / avgAmount;
      if (ratio >= 3.0) {
        suggestions.anomalies.push({
          type: 'amount_anomaly',
          message: `This amount is ${ratio.toFixed(1)}x your usual. Double-check?`,
          severity: ratio >= 5 ? 'high' : 'medium',
          baseline: avgAmount,
          current: amount,
          ratio,
        });
      }
    }

    // Check for new payer
    if (payer && recentInvoices) {
      const knownPayer = recentInvoices.some(inv => inv.payer_contact === payer);
      if (!knownPayer) {
        suggestions.anomalies.push({
          type: 'new_payer',
          message: 'This is a new payer. Verify details carefully.',
          severity: 'low',
        });
      }
    }

    return new Response(
      JSON.stringify({ success: true, suggestions }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});