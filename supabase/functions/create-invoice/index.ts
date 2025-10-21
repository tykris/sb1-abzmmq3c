import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface CreateInvoiceRequest {
  amount: number;
  memo: string;
  payer: string;
  due: string;
  type: 'reimbursement' | 'earnings';
  split_map?: Array<{ party_id: string; pct: number; role?: string }>;
  auto_release?: boolean;
  payment_methods?: string[];
  metadata?: { source?: string; cart_id?: string; [key: string]: any };
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const authHeader = req.headers.get('Authorization')!;

    const supabase = createClient(supabaseUrl, supabaseKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      throw new Error('Unauthorized');
    }

    const body: CreateInvoiceRequest = await req.json();

    if (!body.amount || body.amount <= 0) throw new Error('Valid amount required');
    if (!body.payer) throw new Error('Payer required');
    if (!['reimbursement', 'earnings'].includes(body.type)) {
      throw new Error('Type must be reimbursement or earnings');
    }

    let dueAt: string;
    if (body.due === 'today') {
      dueAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    } else if (body.due === '3d') {
      dueAt = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();
    } else if (body.due === '7d') {
      dueAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    } else {
      dueAt = body.due;
    }

    if (body.split_map && body.split_map.length > 0) {
      const totalPct = body.split_map.reduce((sum, split) => sum + split.pct, 0);
      if (Math.abs(totalPct - 100) > 0.01) {
        throw new Error('Split percentages must sum to 100');
      }
    }

    const { data: invoice, error: invoiceError } = await supabase
      .from('invoices')
      .insert({
        origin_user_id: user.id,
        payer_contact: body.payer,
        amount: body.amount,
        currency: 'AUD',
        type: body.type,
        auto_release: body.auto_release ?? true,
        payment_methods: body.payment_methods || ['card', 'wallet', 'applepay'],
        split_embedded: (body.split_map && body.split_map.length > 0) || false,
        split_map: body.split_map || [],
        due_at: dueAt,
        status: 'draft',
        metadata: { ...body.metadata, memo: body.memo },
      })
      .select()
      .single();

    if (invoiceError) throw invoiceError;

    return new Response(
      JSON.stringify({ success: true, invoice }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});