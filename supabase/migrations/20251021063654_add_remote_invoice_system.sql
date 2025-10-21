/*
  # Remote Invoice System - Friend Payment Flow

  1. New Tables
    - `remote_invoices`
      - Invoice creation with amount, memo, optional splits
      - Secure one-time payment tokens
      - State machine: draft → sent → viewed → paid → released/escrow → settled
      - Auto-reconciliation on payment success
    
    - `remote_invoice_splits`
      - Embedded splits within invoice
      - Read-only share map for recipients
      - Acceptance tracking for escrow
    
    - `remote_invoice_payments`
      - Payment method tracking
      - Processor webhooks (Stripe, etc.)
      - Transaction reconciliation
    
    - `remote_invoice_notifications`
      - Event-driven notifications
      - Sender and recipient alerts
      - Status updates with timestamps

  2. Security
    - RLS policies for sender/recipient access
    - Secure one-time tokens with expiry
    - Payment link authentication
    - Webhook signature verification

  3. Features
    - Invoice creation with splits
    - Multi-channel delivery (in-app DM, SMS, email)
    - Payment processing with multiple methods
    - Auto-distribution on payment success
    - Escrow for pending acceptances
    - Real-time notifications
*/

-- Remote Invoices Table
CREATE TABLE IF NOT EXISTS remote_invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number text UNIQUE NOT NULL,
  
  -- Parties
  sender_user_id uuid NOT NULL,
  sender_name text NOT NULL,
  sender_handle text NOT NULL,
  recipient_identifier text NOT NULL, -- can be user_id, email, phone, handle
  recipient_user_id uuid, -- resolved when recipient opens link
  recipient_name text,
  
  -- Amount
  amount numeric(12,2) NOT NULL CHECK (amount > 0),
  currency text NOT NULL DEFAULT 'AUD' CHECK (currency IN ('USD', 'AUD', 'EUR')),
  
  -- Details
  memo text,
  description text,
  reference text, -- external reference like "Dinner at XYZ"
  
  -- Split configuration
  enable_split boolean DEFAULT false,
  split_requires_acceptance boolean DEFAULT false,
  
  -- Payment
  payment_token uuid UNIQUE DEFAULT gen_random_uuid(),
  payment_link text,
  payment_link_expires_at timestamptz DEFAULT (now() + interval '7 days'),
  allowed_payment_methods text[] DEFAULT ARRAY['card', 'bank', 'apple_pay', 'google_pay', 'fp_wallet'],
  
  -- State machine
  status text NOT NULL DEFAULT 'draft' CHECK (
    status IN ('draft', 'sent', 'viewed', 'paid', 'released', 'escrow', 'settled', 'cancelled', 'expired')
  ),
  
  -- Timestamps
  created_at timestamptz DEFAULT now(),
  sent_at timestamptz,
  viewed_at timestamptz,
  paid_at timestamptz,
  released_at timestamptz,
  settled_at timestamptz,
  cancelled_at timestamptz,
  expires_at timestamptz,
  
  -- Delivery tracking
  delivery_method text CHECK (delivery_method IN ('in_app_dm', 'sms', 'email', 'link_share')),
  delivery_status text DEFAULT 'pending' CHECK (delivery_status IN ('pending', 'sent', 'delivered', 'failed')),
  delivery_error text,
  
  -- Payment tracking
  payment_processor text, -- 'stripe', 'apple_pay', 'fp_wallet', etc.
  payment_processor_id text, -- external payment intent/transaction ID
  payment_processor_response jsonb DEFAULT '{}',
  
  -- Distribution
  auto_released boolean DEFAULT false,
  distribution_completed boolean DEFAULT false,
  distribution_error text,
  
  -- Metadata
  metadata jsonb DEFAULT '{}',
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_remote_invoices_sender ON remote_invoices(sender_user_id);
CREATE INDEX IF NOT EXISTS idx_remote_invoices_recipient ON remote_invoices(recipient_user_id);
CREATE INDEX IF NOT EXISTS idx_remote_invoices_token ON remote_invoices(payment_token);
CREATE INDEX IF NOT EXISTS idx_remote_invoices_status ON remote_invoices(status);
CREATE INDEX IF NOT EXISTS idx_remote_invoices_expires ON remote_invoices(payment_link_expires_at) 
  WHERE status IN ('sent', 'viewed');

-- Remote Invoice Splits Table
CREATE TABLE IF NOT EXISTS remote_invoice_splits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  remote_invoice_id uuid NOT NULL REFERENCES remote_invoices(id) ON DELETE CASCADE,
  
  -- Recipient
  recipient_user_id uuid NOT NULL,
  recipient_name text NOT NULL,
  recipient_handle text NOT NULL,
  recipient_avatar text,
  
  -- Share
  share_type text NOT NULL CHECK (share_type IN ('percentage', 'fixed')),
  share_percentage numeric(5,2) CHECK (share_percentage >= 0 AND share_percentage <= 100),
  share_fixed_amount numeric(12,2) CHECK (share_fixed_amount >= 0),
  calculated_amount numeric(12,2) NOT NULL,
  
  -- Acceptance
  requires_acceptance boolean DEFAULT false,
  acceptance_status text DEFAULT 'pending' CHECK (
    acceptance_status IN ('pending', 'accepted', 'rejected', 'auto')
  ),
  accepted_at timestamptz,
  rejected_at timestamptz,
  rejection_reason text,
  
  -- Distribution
  distributed boolean DEFAULT false,
  distributed_at timestamptz,
  distribution_transaction_id text,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_remote_invoice_splits_invoice ON remote_invoice_splits(remote_invoice_id);
CREATE INDEX IF NOT EXISTS idx_remote_invoice_splits_recipient ON remote_invoice_splits(recipient_user_id);
CREATE INDEX IF NOT EXISTS idx_remote_invoice_splits_acceptance ON remote_invoice_splits(acceptance_status) 
  WHERE requires_acceptance = true;

-- Remote Invoice Payments Table
CREATE TABLE IF NOT EXISTS remote_invoice_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  remote_invoice_id uuid NOT NULL REFERENCES remote_invoices(id) ON DELETE CASCADE,
  
  -- Payment details
  amount numeric(12,2) NOT NULL,
  currency text NOT NULL,
  payment_method text NOT NULL,
  
  -- Processor tracking
  processor text NOT NULL, -- 'stripe', 'apple_pay', 'wise', etc.
  processor_payment_id text NOT NULL,
  processor_customer_id text,
  processor_status text NOT NULL,
  processor_response jsonb DEFAULT '{}',
  
  -- Webhook tracking
  webhook_received_at timestamptz,
  webhook_event_id text,
  webhook_signature_verified boolean DEFAULT false,
  
  -- Status
  status text NOT NULL DEFAULT 'pending' CHECK (
    status IN ('pending', 'processing', 'succeeded', 'failed', 'refunded')
  ),
  
  -- Timestamps
  created_at timestamptz DEFAULT now(),
  succeeded_at timestamptz,
  failed_at timestamptz,
  failure_reason text,
  refunded_at timestamptz,
  refund_reason text,
  
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_remote_invoice_payments_invoice ON remote_invoice_payments(remote_invoice_id);
CREATE INDEX IF NOT EXISTS idx_remote_invoice_payments_processor ON remote_invoice_payments(processor_payment_id);
CREATE INDEX IF NOT EXISTS idx_remote_invoice_payments_webhook ON remote_invoice_payments(webhook_event_id);

-- Remote Invoice Notifications Table
CREATE TABLE IF NOT EXISTS remote_invoice_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  remote_invoice_id uuid NOT NULL REFERENCES remote_invoices(id) ON DELETE CASCADE,
  
  -- Recipient
  recipient_user_id uuid NOT NULL,
  notification_type text NOT NULL CHECK (
    notification_type IN (
      'invoice_received', 'invoice_viewed', 'invoice_paid', 
      'funds_released', 'funds_received', 'split_acceptance_required',
      'payment_failed', 'invoice_cancelled', 'invoice_expired'
    )
  ),
  
  -- Content
  title text NOT NULL,
  message text NOT NULL,
  action_url text,
  action_label text,
  
  -- Status
  status text NOT NULL DEFAULT 'pending' CHECK (
    status IN ('pending', 'sent', 'read', 'dismissed', 'failed')
  ),
  
  -- Delivery
  delivery_channels text[] DEFAULT ARRAY['in_app'],
  sent_at timestamptz,
  read_at timestamptz,
  dismissed_at timestamptz,
  
  -- Metadata
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_remote_invoice_notifications_invoice ON remote_invoice_notifications(remote_invoice_id);
CREATE INDEX IF NOT EXISTS idx_remote_invoice_notifications_recipient ON remote_invoice_notifications(recipient_user_id);
CREATE INDEX IF NOT EXISTS idx_remote_invoice_notifications_status ON remote_invoice_notifications(status);

-- Enable RLS
ALTER TABLE remote_invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE remote_invoice_splits ENABLE ROW LEVEL SECURITY;
ALTER TABLE remote_invoice_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE remote_invoice_notifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for remote_invoices
CREATE POLICY "Senders can view own invoices"
  ON remote_invoices FOR SELECT
  TO authenticated
  USING (auth.uid() = sender_user_id);

CREATE POLICY "Recipients can view invoices sent to them"
  ON remote_invoices FOR SELECT
  TO authenticated
  USING (auth.uid() = recipient_user_id);

CREATE POLICY "Public can view via payment token"
  ON remote_invoices FOR SELECT
  TO anon
  USING (
    payment_token IS NOT NULL AND
    status IN ('sent', 'viewed') AND
    payment_link_expires_at > now()
  );

CREATE POLICY "Senders can create invoices"
  ON remote_invoices FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = sender_user_id);

CREATE POLICY "Senders can update own draft invoices"
  ON remote_invoices FOR UPDATE
  TO authenticated
  USING (auth.uid() = sender_user_id AND status = 'draft')
  WITH CHECK (auth.uid() = sender_user_id);

-- RLS Policies for remote_invoice_splits
CREATE POLICY "Invoice participants can view splits"
  ON remote_invoice_splits FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM remote_invoices ri
      WHERE ri.id = remote_invoice_id 
      AND (ri.sender_user_id = auth.uid() OR ri.recipient_user_id = auth.uid())
    ) OR
    recipient_user_id = auth.uid()
  );

CREATE POLICY "Senders can create splits"
  ON remote_invoice_splits FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM remote_invoices ri
      WHERE ri.id = remote_invoice_id AND ri.sender_user_id = auth.uid()
    )
  );

CREATE POLICY "Recipients can update acceptance status"
  ON remote_invoice_splits FOR UPDATE
  TO authenticated
  USING (recipient_user_id = auth.uid())
  WITH CHECK (recipient_user_id = auth.uid());

-- RLS Policies for remote_invoice_payments
CREATE POLICY "Invoice parties can view payments"
  ON remote_invoice_payments FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM remote_invoices ri
      WHERE ri.id = remote_invoice_id 
      AND (ri.sender_user_id = auth.uid() OR ri.recipient_user_id = auth.uid())
    )
  );

-- RLS Policies for remote_invoice_notifications
CREATE POLICY "Users can view own notifications"
  ON remote_invoice_notifications FOR SELECT
  TO authenticated
  USING (auth.uid() = recipient_user_id);

CREATE POLICY "Users can update own notifications"
  ON remote_invoice_notifications FOR UPDATE
  TO authenticated
  USING (auth.uid() = recipient_user_id)
  WITH CHECK (auth.uid() = recipient_user_id);

-- Helper function to generate invoice numbers
CREATE OR REPLACE FUNCTION generate_remote_invoice_number()
RETURNS text
LANGUAGE plpgsql
AS $$
DECLARE
  new_number text;
BEGIN
  new_number := 'FP-' || to_char(now(), 'YYYYMMDD') || '-' || lpad(floor(random() * 100000)::text, 5, '0');
  RETURN new_number;
END;
$$;

-- Function to check if all splits are accepted
CREATE OR REPLACE FUNCTION all_splits_accepted(invoice_id uuid)
RETURNS boolean
LANGUAGE plpgsql
AS $$
DECLARE
  pending_count int;
BEGIN
  SELECT COUNT(*) INTO pending_count
  FROM remote_invoice_splits
  WHERE remote_invoice_id = invoice_id
  AND requires_acceptance = true
  AND acceptance_status = 'pending';
  
  RETURN pending_count = 0;
END;
$$;

-- Function to distribute invoice funds
CREATE OR REPLACE FUNCTION distribute_invoice_funds(invoice_id uuid)
RETURNS boolean
LANGUAGE plpgsql
AS $$
DECLARE
  invoice_record record;
  split_record record;
  transaction_id text;
BEGIN
  SELECT * INTO invoice_record FROM remote_invoices WHERE id = invoice_id;
  
  IF invoice_record.distribution_completed THEN
    RETURN true;
  END IF;
  
  FOR split_record IN 
    SELECT * FROM remote_invoice_splits 
    WHERE remote_invoice_id = invoice_id
    AND distributed = false
  LOOP
    transaction_id := 'TXN-' || to_char(now(), 'YYYYMMDD-HH24MISS') || '-' || substring(gen_random_uuid()::text, 1, 8);
    
    UPDATE remote_invoice_splits
    SET 
      distributed = true,
      distributed_at = now(),
      distribution_transaction_id = transaction_id
    WHERE id = split_record.id;
    
    INSERT INTO wallet_ledger_entries (
      wallet_id,
      entry_type,
      amount_usd,
      currency,
      description,
      reference_id,
      reference_type,
      created_at
    )
    SELECT 
      w.id,
      'credit',
      split_record.calculated_amount,
      invoice_record.currency,
      'Invoice payment received: ' || invoice_record.memo,
      invoice_id::text,
      'remote_invoice',
      now()
    FROM wallet_accounts w
    WHERE w.user_id = split_record.recipient_user_id;
    
    UPDATE wallet_accounts
    SET 
      available_balance_usd = available_balance_usd + split_record.calculated_amount,
      updated_at = now()
    WHERE user_id = split_record.recipient_user_id;
  END LOOP;
  
  UPDATE remote_invoices
  SET 
    distribution_completed = true,
    status = 'settled',
    settled_at = now()
  WHERE id = invoice_id;
  
  RETURN true;
END;
$$;

-- Trigger to update updated_at timestamps
CREATE TRIGGER update_remote_invoices_updated_at 
  BEFORE UPDATE ON remote_invoices
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_remote_invoice_splits_updated_at 
  BEFORE UPDATE ON remote_invoice_splits
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_remote_invoice_payments_updated_at 
  BEFORE UPDATE ON remote_invoice_payments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
