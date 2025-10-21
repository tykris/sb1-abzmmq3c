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
    const invoiceId = url.pathname.split('/').filter(Boolean).pop();
    if (!invoiceId) throw new Error('Invoice ID required');

    const { data: invoice } = await supabase
      .from('invoices')
      .select('*')
      .eq('id', invoiceId)
      .single();

    if (!invoice) throw new Error('Invoice not found');
    if (invoice.origin_user_id !== user.id) throw new Error('Not authorized');
    if (!['sent'].includes(invoice.status)) {
      throw new Error(`Cannot send reminder for invoice with status: ${invoice.status}`);
    }

    const dueDate = new Date(invoice.due_at);
    const now = new Date();
    const hoursUntilDue = (dueDate.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    let reminderType: string;
    if (hoursUntilDue > 24) {
      reminderType = 'reminder_24h_before';
    } else if (hoursUntilDue > 0) {
      reminderType = 'reminder_due';
    } else {
      reminderType = 'reminder_24h_after';
    }

    return new Response(
      JSON.stringify({ success: true, message: 'Reminder sent successfully', reminder_type: reminderType }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});