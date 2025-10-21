/*
  # Invoice Edge Cases Handling

  ## Summary
  Handles complex invoice scenarios:
  - Partial payments tracking
  - Split acceptance timeouts (14-day auto-revert)
  - Invoice expiry with resend option
  - Currency FX preview for mismatches

  ## New Columns & Tables
  1. Partial payment tracking on invoices
  2. Split timeout tracking on payouts
  3. Invoice expiry and resend state
  4. FX rate snapshots for currency conversion
*/

-- Add partial payment columns to invoices
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'invoices' AND column_name = 'partial_payment_allowed') THEN
    ALTER TABLE invoices ADD COLUMN partial_payment_allowed boolean DEFAULT false;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'invoices' AND column_name = 'amount_paid_partial') THEN
    ALTER TABLE invoices ADD COLUMN amount_paid_partial numeric(10,2) DEFAULT 0;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'invoices' AND column_name = 'proportional_release') THEN
    ALTER TABLE invoices ADD COLUMN proportional_release boolean DEFAULT false;
  END IF;
END $$;

-- Add split timeout tracking to payouts
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'payouts' AND column_name = 'acceptance_deadline') THEN
    ALTER TABLE payouts ADD COLUMN acceptance_deadline timestamptz;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'payouts' AND column_name = 'auto_revert_at') THEN
    ALTER TABLE payouts ADD COLUMN auto_revert_at timestamptz;
  END IF;
END $$;

-- Add expiry and resend to invoices
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'invoices' AND column_name = 'expired_at') THEN
    ALTER TABLE invoices ADD COLUMN expired_at timestamptz;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'invoices' AND column_name = 'resend_count') THEN
    ALTER TABLE invoices ADD COLUMN resend_count integer DEFAULT 0;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'invoices' AND column_name = 'last_resent_at') THEN
    ALTER TABLE invoices ADD COLUMN last_resent_at timestamptz;
  END IF;
END $$;

-- FX Rate Snapshots
CREATE TABLE IF NOT EXISTS invoice_fx_rates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id text NOT NULL REFERENCES invoices(id),
  
  -- Currency pair
  from_currency text NOT NULL,
  to_currency text NOT NULL,
  
  -- Rate details
  rate numeric(12,6) NOT NULL,
  rate_provider text DEFAULT 'internal',
  rate_timestamp timestamptz DEFAULT now(),
  
  -- Calculated amounts
  original_amount numeric(12,2) NOT NULL,
  converted_amount numeric(12,2) NOT NULL,
  
  -- Payer preview
  shown_to_payer boolean DEFAULT false,
  accepted_by_payer boolean DEFAULT false,
  
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_fx_rates_invoice ON invoice_fx_rates(invoice_id);
CREATE INDEX IF NOT EXISTS idx_fx_rates_pair ON invoice_fx_rates(from_currency, to_currency, rate_timestamp DESC);

-- Split Acceptance Tracking
CREATE TABLE IF NOT EXISTS payout_split_acceptances (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  payout_id text NOT NULL REFERENCES payouts(id),
  split_party_user_id uuid NOT NULL,
  split_percentage numeric(5,2) NOT NULL,
  split_amount numeric(12,2) NOT NULL,
  
  -- Acceptance status
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'timed_out', 'reverted')),
  
  -- Timing
  requested_at timestamptz DEFAULT now(),
  acceptance_deadline timestamptz DEFAULT (now() + interval '14 days'),
  responded_at timestamptz,
  
  -- Response
  decline_reason text,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_split_acceptances_payout ON payout_split_acceptances(payout_id);
CREATE INDEX IF NOT EXISTS idx_split_acceptances_user ON payout_split_acceptances(split_party_user_id, status);
CREATE INDEX IF NOT EXISTS idx_split_acceptances_deadline ON payout_split_acceptances(acceptance_deadline, status) WHERE status = 'pending';

-- Partial Payment History
CREATE TABLE IF NOT EXISTS invoice_partial_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id text NOT NULL REFERENCES invoices(id),
  
  -- Payment details
  payment_amount numeric(10,2) NOT NULL,
  payment_method text NOT NULL,
  payment_provider text,
  payment_provider_ref text,
  
  -- Running total
  cumulative_amount numeric(10,2) NOT NULL,
  remaining_amount numeric(10,2) NOT NULL,
  
  -- Metadata
  metadata jsonb DEFAULT '{}',
  
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_partial_payments_invoice ON invoice_partial_payments(invoice_id, created_at DESC);

-- RLS
ALTER TABLE invoice_fx_rates ENABLE ROW LEVEL SECURITY;
ALTER TABLE payout_split_acceptances ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_partial_payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view FX rates for own invoices"
  ON invoice_fx_rates FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM invoices WHERE invoices.id = invoice_fx_rates.invoice_id AND invoices.origin_user_id = auth.uid()));

CREATE POLICY "Users can view split acceptances for own payouts"
  ON payout_split_acceptances FOR SELECT TO authenticated
  USING (split_party_user_id = auth.uid() OR EXISTS (SELECT 1 FROM payouts p JOIN invoices i ON i.id = p.invoice_id WHERE p.id = payout_split_acceptances.payout_id AND i.origin_user_id = auth.uid()));

CREATE POLICY "Users can update own split acceptances"
  ON payout_split_acceptances FOR UPDATE TO authenticated
  USING (split_party_user_id = auth.uid()) WITH CHECK (split_party_user_id = auth.uid());

CREATE POLICY "Users can view partial payments for own invoices"
  ON invoice_partial_payments FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM invoices WHERE invoices.id = invoice_partial_payments.invoice_id AND invoices.origin_user_id = auth.uid()));

-- Helper Functions

-- Check if invoice is expired
CREATE OR REPLACE FUNCTION is_invoice_expired(p_invoice_id text)
RETURNS boolean
LANGUAGE plpgsql
AS $$
DECLARE
  v_invoice invoices%ROWTYPE;
BEGIN
  SELECT * INTO v_invoice FROM invoices WHERE id = p_invoice_id;
  
  IF NOT FOUND THEN
    RETURN false;
  END IF;
  
  -- Expired if status is sent/viewed and past due date
  IF v_invoice.status IN ('sent') AND v_invoice.due_at < now() THEN
    RETURN true;
  END IF;
  
  RETURN false;
END;
$$;

-- Auto-expire overdue invoices
CREATE OR REPLACE FUNCTION auto_expire_invoices()
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_count integer;
BEGIN
  WITH expired AS (
    UPDATE invoices
    SET
      status = 'cancelled',
      expired_at = now()
    WHERE
      status IN ('sent')
      AND due_at < now()
      AND expired_at IS NULL
    RETURNING id
  )
  SELECT count(*) INTO v_count FROM expired;
  
  RETURN v_count;
END;
$$;

-- Auto-revert timed out split acceptances
CREATE OR REPLACE FUNCTION auto_revert_split_timeouts()
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_count integer;
BEGIN
  WITH timed_out AS (
    UPDATE payout_split_acceptances
    SET
      status = 'timed_out',
      updated_at = now()
    WHERE
      status = 'pending'
      AND acceptance_deadline < now()
    RETURNING id, payout_id, split_party_user_id, split_amount
  )
  SELECT count(*) INTO v_count FROM timed_out;
  
  -- Note: In production, this should also trigger funds revert to sender
  
  RETURN v_count;
END;
$$;

-- Calculate proportional payout for partial payment
CREATE OR REPLACE FUNCTION calculate_proportional_payout(
  p_invoice_id text,
  p_partial_amount numeric
)
RETURNS jsonb
LANGUAGE plpgsql
AS $$
DECLARE
  v_invoice invoices%ROWTYPE;
  v_proportion numeric;
  v_platform_share numeric;
  v_network_fees numeric;
  v_net_amount numeric;
BEGIN
  SELECT * INTO v_invoice FROM invoices WHERE id = p_invoice_id;
  
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invoice not found';
  END IF;
  
  -- Calculate proportion
  v_proportion := p_partial_amount / v_invoice.amount;
  
  -- Calculate fees on partial amount
  v_platform_share := CASE
    WHEN v_invoice.type = 'reimbursement' THEN 0
    WHEN v_invoice.type = 'earnings' THEN p_partial_amount * 0.20
    ELSE 0
  END;
  
  v_network_fees := (p_partial_amount * 0.015) + 0.30;
  v_net_amount := p_partial_amount - v_platform_share - v_network_fees;
  
  RETURN jsonb_build_object(
    'partial_amount', p_partial_amount,
    'proportion', v_proportion,
    'platform_share', v_platform_share,
    'network_fees', v_network_fees,
    'net_amount', v_net_amount,
    'full_amount', v_invoice.amount,
    'remaining', v_invoice.amount - p_partial_amount
  );
END;
$$;

-- Get FX rate (placeholder - integrate with real FX API)
CREATE OR REPLACE FUNCTION get_fx_rate(
  p_from_currency text,
  p_to_currency text
)
RETURNS numeric
LANGUAGE plpgsql
AS $$
BEGIN
  -- Placeholder: In production, call real FX API
  IF p_from_currency = p_to_currency THEN
    RETURN 1.0;
  END IF;
  
  -- Example rates (use real API in production)
  IF p_from_currency = 'USD' AND p_to_currency = 'AUD' THEN
    RETURN 1.52;
  ELSIF p_from_currency = 'AUD' AND p_to_currency = 'USD' THEN
    RETURN 0.66;
  END IF;
  
  -- Default to 1:1
  RETURN 1.0;
END;
$$;

COMMENT ON TABLE invoice_fx_rates IS 'Currency exchange rate snapshots for cross-currency invoices';
COMMENT ON TABLE payout_split_acceptances IS 'Split acceptance tracking with 14-day timeout';
COMMENT ON TABLE invoice_partial_payments IS 'Partial payment history for invoices';
COMMENT ON FUNCTION is_invoice_expired IS 'Check if invoice has expired (past due and unpaid)';
COMMENT ON FUNCTION auto_expire_invoices IS 'Auto-cancel overdue sent invoices (run via cron)';
COMMENT ON FUNCTION auto_revert_split_timeouts IS 'Auto-revert splits that werent accepted within 14 days (run via cron)';
COMMENT ON FUNCTION calculate_proportional_payout IS 'Calculate payout for partial payment with proportional fees';
COMMENT ON FUNCTION get_fx_rate IS 'Get current FX rate for currency pair (integrate with real API)';
