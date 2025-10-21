/*
  # Minimal Invoice & Payout System

  ## Summary
  Implements the exact minimal data model specified:
  - invoices table with essential fields only
  - payouts table created on payment
  - Simple split_map JSONB (no separate splits table needed)
  - Platform share: 0% reimbursement, 20% earnings
  - Auto-release or escrow modes

  ## Tables
  1. invoices - Payment requests
  2. payouts - Distribution records (created after payment)

  ## Features
  - Invoice creation with splits
  - Auto-release vs escrow
  - Platform share calculation
  - Network fees (1.5% + $0.30)
  - Status transitions: draft → sent → paid → released/escrow → settled
*/

-- Invoices Table (Minimal)
CREATE TABLE IF NOT EXISTS invoices (
  id text PRIMARY KEY DEFAULT 'inv_' || substr(gen_random_uuid()::text, 1, 8),
  
  -- Parties
  origin_user_id uuid NOT NULL,
  payer_contact text NOT NULL,
  
  -- Amount
  amount numeric(10,2) NOT NULL CHECK (amount > 0),
  currency text NOT NULL DEFAULT 'AUD',
  
  -- Type & Config
  type text NOT NULL CHECK (type IN ('reimbursement', 'earnings')),
  split_embedded boolean NOT NULL DEFAULT false,
  split_map jsonb DEFAULT '[]',
  auto_release boolean NOT NULL DEFAULT true,
  payment_methods text[] NOT NULL DEFAULT ARRAY['card', 'bank', 'wallet', 'applepay'],
  
  -- Timing
  due_at timestamptz NOT NULL,
  created_at timestamptz DEFAULT now(),
  
  -- Status
  status text NOT NULL DEFAULT 'draft' CHECK (status IN (
    'draft', 'sent', 'paid', 'released', 'escrow', 'settled', 'cancelled'
  )),
  
  -- Metadata
  metadata jsonb DEFAULT '{}'
);

-- Payouts Table (Minimal) - created after payment
CREATE TABLE IF NOT EXISTS payouts (
  id text PRIMARY KEY DEFAULT 'po_' || substr(gen_random_uuid()::text, 1, 8),
  invoice_id text NOT NULL REFERENCES invoices(id),
  
  -- Amount breakdown
  amount_gross numeric(10,2) NOT NULL,
  platform_share numeric(10,2) NOT NULL DEFAULT 0,
  network_fees numeric(10,2) NOT NULL DEFAULT 0,
  amount_net numeric(10,2) NOT NULL,
  
  -- Distribution
  split_map jsonb NOT NULL DEFAULT '[]',
  
  -- Status
  status text NOT NULL DEFAULT 'pending' CHECK (status IN (
    'pending', 'released', 'escrow', 'settled'
  )),
  
  created_at timestamptz DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_invoices_origin ON invoices(origin_user_id);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON invoices(status);
CREATE INDEX IF NOT EXISTS idx_payouts_invoice ON payouts(invoice_id);

-- RLS
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE payouts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own invoices"
  ON invoices FOR SELECT
  TO authenticated
  USING (origin_user_id = auth.uid());

CREATE POLICY "Users can create own invoices"
  ON invoices FOR INSERT
  TO authenticated
  WITH CHECK (origin_user_id = auth.uid());

CREATE POLICY "Users can view related payouts"
  ON payouts FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM invoices
      WHERE invoices.id = payouts.invoice_id
      AND invoices.origin_user_id = auth.uid()
    )
  );
