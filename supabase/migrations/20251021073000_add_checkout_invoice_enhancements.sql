/*
  # Checkout Invoice Enhancements - Two-Path System

  1. Schema Updates
    - Add `invoice_type` field (reimbursement vs earnings)
    - Add `source_type` field (wallet vs checkout)
    - Add `cart_snapshot` for checkout invoices
    - Add `platform_share_amount` for earnings tracking
    - Add `net_distributable` for split calculations
    - Update state machine with new transitions

  2. Platform Share Logic
    - Reimbursement: 0% platform share
    - Earnings: 20% platform share before splits

  3. State Machine Enhancement
    - Add intermediate states: partially_paid, payment_processing
    - Add failure states with reasons

  4. Functions
    - calculate_platform_share()
    - calculate_net_distributable()
    - process_invoice_payment_with_type()
*/

-- Add new columns to remote_invoices
ALTER TABLE remote_invoices
ADD COLUMN IF NOT EXISTS invoice_type text NOT NULL DEFAULT 'reimbursement'
  CHECK (invoice_type IN ('reimbursement', 'earnings')),
ADD COLUMN IF NOT EXISTS source_type text NOT NULL DEFAULT 'wallet'
  CHECK (source_type IN ('wallet', 'checkout')),
ADD COLUMN IF NOT EXISTS cart_snapshot jsonb DEFAULT '[]',
ADD COLUMN IF NOT EXISTS platform_share_percent numeric(5,2) DEFAULT 0.00
  CHECK (platform_share_percent >= 0 AND platform_share_percent <= 100),
ADD COLUMN IF NOT EXISTS platform_share_amount numeric(12,2) DEFAULT 0.00
  CHECK (platform_share_amount >= 0),
ADD COLUMN IF NOT EXISTS network_fees_amount numeric(12,2) DEFAULT 0.00
  CHECK (network_fees_amount >= 0),
ADD COLUMN IF NOT EXISTS net_distributable numeric(12,2) DEFAULT 0.00
  CHECK (net_distributable >= 0),
ADD COLUMN IF NOT EXISTS gross_amount numeric(12,2) DEFAULT 0.00
  CHECK (gross_amount >= 0);

-- Update status check constraint to include new states
ALTER TABLE remote_invoices DROP CONSTRAINT IF EXISTS remote_invoices_status_check;
ALTER TABLE remote_invoices ADD CONSTRAINT remote_invoices_status_check
  CHECK (status IN (
    'draft',
    'sent',
    'viewed',
    'payment_processing',
    'partially_paid',
    'paid',
    'released',
    'escrow',
    'settled',
    'cancelled',
    'expired',
    'failed',
    'refunded'
  ));

-- Add failure tracking columns
ALTER TABLE remote_invoices
ADD COLUMN IF NOT EXISTS failure_reason text,
ADD COLUMN IF NOT EXISTS failed_at timestamptz,
ADD COLUMN IF NOT EXISTS refunded_at timestamptz,
ADD COLUMN IF NOT EXISTS refund_reason text;

-- Function: Calculate platform share
CREATE OR REPLACE FUNCTION calculate_platform_share(
  p_amount numeric,
  p_invoice_type text
)
RETURNS numeric
LANGUAGE plpgsql
AS $$
DECLARE
  v_platform_share numeric;
BEGIN
  -- Reimbursement: no platform share
  IF p_invoice_type = 'reimbursement' THEN
    RETURN 0.00;
  END IF;

  -- Earnings: 20% platform share
  IF p_invoice_type = 'earnings' THEN
    RETURN ROUND(p_amount * 0.20, 2);
  END IF;

  -- Default: no share
  RETURN 0.00;
END;
$$;

-- Function: Calculate net distributable amount
CREATE OR REPLACE FUNCTION calculate_net_distributable(
  p_gross_amount numeric,
  p_platform_share numeric,
  p_network_fees numeric
)
RETURNS numeric
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN GREATEST(0, p_gross_amount - p_platform_share - p_network_fees);
END;
$$;

-- Function: Process invoice payment with type handling
CREATE OR REPLACE FUNCTION process_invoice_payment_with_type(
  p_invoice_id uuid,
  p_payment_processor text,
  p_payment_processor_id text,
  p_network_fees numeric DEFAULT 0.00
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_invoice remote_invoices%ROWTYPE;
  v_platform_share numeric;
  v_net_distributable numeric;
  v_result jsonb;
BEGIN
  -- Get invoice
  SELECT * INTO v_invoice
  FROM remote_invoices
  WHERE id = p_invoice_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invoice not found';
  END IF;

  -- Calculate platform share based on invoice type
  v_platform_share := calculate_platform_share(
    v_invoice.amount,
    v_invoice.invoice_type
  );

  -- Calculate net distributable
  v_net_distributable := calculate_net_distributable(
    v_invoice.amount,
    v_platform_share,
    p_network_fees
  );

  -- Update invoice with payment info
  UPDATE remote_invoices
  SET
    status = CASE
      WHEN v_invoice.auto_released THEN 'released'
      WHEN v_invoice.enable_split AND v_invoice.split_requires_acceptance THEN 'escrow'
      ELSE 'released'
    END,
    paid_at = now(),
    released_at = CASE WHEN v_invoice.auto_released THEN now() ELSE NULL END,
    payment_processor = p_payment_processor,
    payment_processor_id = p_payment_processor_id,
    gross_amount = v_invoice.amount,
    platform_share_amount = v_platform_share,
    network_fees_amount = p_network_fees,
    net_distributable = v_net_distributable,
    platform_share_percent = CASE
      WHEN v_invoice.invoice_type = 'earnings' THEN 20.00
      ELSE 0.00
    END
  WHERE id = p_invoice_id;

  -- If auto-release, distribute funds immediately
  IF v_invoice.auto_released THEN
    -- Credit sender's wallet with net amount
    INSERT INTO wallet_ledger (
      user_id,
      amount,
      currency,
      transaction_type,
      description,
      reference_id,
      reference_type
    )
    VALUES (
      v_invoice.sender_user_id,
      v_net_distributable,
      v_invoice.currency,
      CASE
        WHEN v_invoice.invoice_type = 'reimbursement' THEN 'reimbursement_received'
        ELSE 'invoice_payment'
      END,
      format('Invoice %s payment received', v_invoice.invoice_number),
      v_invoice.id,
      'remote_invoice'
    );

    -- Update wallet balance
    UPDATE wallet_accounts
    SET
      available_balance = available_balance + v_net_distributable,
      lifetime_earnings = CASE
        WHEN v_invoice.invoice_type = 'earnings'
        THEN lifetime_earnings + v_net_distributable
        ELSE lifetime_earnings
      END,
      updated_at = now()
    WHERE user_id = v_invoice.sender_user_id;

    -- If platform share, credit platform
    IF v_platform_share > 0 THEN
      INSERT INTO wallet_ledger (
        user_id,
        amount,
        currency,
        transaction_type,
        description,
        reference_id,
        reference_type
      )
      VALUES (
        '00000000-0000-0000-0000-000000000000'::uuid, -- platform account
        v_platform_share,
        v_invoice.currency,
        'platform_fee',
        format('Platform share from invoice %s', v_invoice.invoice_number),
        v_invoice.id,
        'remote_invoice'
      );
    END IF;

    -- Handle splits if enabled
    IF v_invoice.enable_split THEN
      PERFORM distribute_invoice_splits(p_invoice_id, v_net_distributable);
    END IF;

    -- Mark as settled
    UPDATE remote_invoices
    SET
      status = 'settled',
      settled_at = now(),
      distribution_completed = true
    WHERE id = p_invoice_id;
  END IF;

  -- Return result
  v_result := jsonb_build_object(
    'invoice_id', p_invoice_id,
    'gross_amount', v_invoice.amount,
    'platform_share', v_platform_share,
    'network_fees', p_network_fees,
    'net_distributable', v_net_distributable,
    'invoice_type', v_invoice.invoice_type,
    'auto_released', v_invoice.auto_released
  );

  RETURN v_result;
END;
$$;

-- Function: Distribute invoice splits
CREATE OR REPLACE FUNCTION distribute_invoice_splits(
  p_invoice_id uuid,
  p_net_distributable numeric
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_split RECORD;
  v_split_amount numeric;
  v_invoice remote_invoices%ROWTYPE;
BEGIN
  -- Get invoice
  SELECT * INTO v_invoice
  FROM remote_invoices
  WHERE id = p_invoice_id;

  -- Process each split
  FOR v_split IN
    SELECT *
    FROM remote_invoice_splits
    WHERE invoice_id = p_invoice_id
    AND status = 'accepted'
  LOOP
    -- Calculate split amount
    IF v_split.share_type = 'percentage' THEN
      v_split_amount := ROUND(p_net_distributable * (v_split.share_percentage / 100.0), 2);
    ELSE
      v_split_amount := v_split.share_fixed_amount;
    END IF;

    -- Credit split recipient
    INSERT INTO wallet_ledger (
      user_id,
      amount,
      currency,
      transaction_type,
      description,
      reference_id,
      reference_type
    )
    VALUES (
      v_split.recipient_user_id,
      v_split_amount,
      v_invoice.currency,
      'split_payment',
      format('Split payment from invoice %s', v_invoice.invoice_number),
      v_split.id,
      'invoice_split'
    );

    -- Update wallet balance
    UPDATE wallet_accounts
    SET
      available_balance = available_balance + v_split_amount,
      updated_at = now()
    WHERE user_id = v_split.recipient_user_id;

    -- Mark split as released
    UPDATE remote_invoice_splits
    SET
      status = 'released',
      released_at = now()
    WHERE id = v_split.id;
  END LOOP;
END;
$$;

-- Create index for invoice type queries
CREATE INDEX IF NOT EXISTS idx_remote_invoices_type ON remote_invoices(invoice_type);
CREATE INDEX IF NOT EXISTS idx_remote_invoices_source ON remote_invoices(source_type);
CREATE INDEX IF NOT EXISTS idx_remote_invoices_status_type ON remote_invoices(status, invoice_type);

-- Add comment for documentation
COMMENT ON COLUMN remote_invoices.invoice_type IS 'Type of invoice: reimbursement (0% platform share) or earnings (20% platform share)';
COMMENT ON COLUMN remote_invoices.source_type IS 'Origin: wallet (manual) or checkout (cart-based)';
COMMENT ON COLUMN remote_invoices.cart_snapshot IS 'Snapshot of cart items for checkout invoices (JSON array)';
COMMENT ON COLUMN remote_invoices.platform_share_amount IS 'Platform share amount (0 for reimbursement, 20% for earnings)';
COMMENT ON COLUMN remote_invoices.net_distributable IS 'Net amount after platform share and fees';
COMMENT ON FUNCTION process_invoice_payment_with_type IS 'Process payment with automatic platform share calculation based on invoice type';
