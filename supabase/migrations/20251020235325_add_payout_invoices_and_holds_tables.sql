/*
  # Payout Invoices and Hold Tracking Tables
  
  1. payout_invoices - Invoice generation and tracking
  2. payout_hold_tracking - Hold management with auto-release
*/

-- Payout Invoices Table
CREATE TABLE IF NOT EXISTS payout_invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  payout_request_id uuid NOT NULL REFERENCES payout_requests(id) ON DELETE CASCADE,
  invoice_number text UNIQUE NOT NULL,
  
  -- Invoice details
  amount numeric(12,2) NOT NULL,
  currency text NOT NULL,
  recipient_email text,
  recipient_name text,
  
  -- Payment tracking
  payment_methods text[] DEFAULT ARRAY['card', 'bank', 'apple_pay', 'google_pay', 'crypto', 'fp_wallet'],
  status text NOT NULL DEFAULT 'sent' CHECK (status IN ('draft', 'sent', 'viewed', 'paid', 'overdue', 'cancelled')),
  
  -- Timestamps
  sent_at timestamptz,
  viewed_at timestamptz,
  paid_at timestamptz,
  due_date timestamptz,
  
  -- Link
  invoice_link text,
  share_token uuid DEFAULT gen_random_uuid(),
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_payout_invoices_request ON payout_invoices(payout_request_id);
CREATE INDEX IF NOT EXISTS idx_payout_invoices_token ON payout_invoices(share_token);

-- Payout Hold Tracking Table
CREATE TABLE IF NOT EXISTS payout_hold_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  payout_request_id uuid NOT NULL REFERENCES payout_requests(id) ON DELETE CASCADE,
  
  -- Hold details
  hold_type text NOT NULL CHECK (hold_type IN ('risk_based', 'manual', 'dispute', 'kyc_pending')),
  hold_reason text NOT NULL,
  hold_until timestamptz NOT NULL,
  auto_release boolean DEFAULT true,
  
  -- Risk assessment
  risk_category text CHECK (risk_category IN ('affiliate', 'resale', 'high_value', 'first_payout')),
  risk_score numeric(3,2),
  
  -- Status
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'released', 'cancelled', 'expired')),
  released_at timestamptz,
  released_by uuid,
  release_reason text,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_payout_hold_tracking_request ON payout_hold_tracking(payout_request_id);
CREATE INDEX IF NOT EXISTS idx_payout_hold_tracking_auto_release ON payout_hold_tracking(hold_until) 
  WHERE status = 'active' AND auto_release = true;

-- Enable RLS
ALTER TABLE payout_invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE payout_hold_tracking ENABLE ROW LEVEL SECURITY;

-- RLS Policies for payout_invoices
CREATE POLICY "Users can view own invoices"
  ON payout_invoices FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM payout_requests pr
      WHERE pr.id = payout_request_id AND pr.user_id = auth.uid()
    )
  );

CREATE POLICY "Request creators can insert invoices"
  ON payout_invoices FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM payout_requests pr
      WHERE pr.id = payout_request_id AND pr.user_id = auth.uid()
    )
  );

-- RLS Policies for payout_hold_tracking
CREATE POLICY "Users can view own holds"
  ON payout_hold_tracking FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM payout_requests pr
      WHERE pr.id = payout_request_id AND pr.user_id = auth.uid()
    )
  );
