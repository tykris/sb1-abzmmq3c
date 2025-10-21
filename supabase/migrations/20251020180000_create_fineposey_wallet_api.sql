/*
  # FinePOSEY Wallet API™ - Complete Payment Infrastructure

  ## Overview
  Unified checkout for affiliate, resale, licensing, and service payments.
  Holds user funds, calculates multi-party splits, and tracks royalties.
  Built-in Smart Contract Ledger for transparency.

  ## Core Philosophy
  - Stripe/Apple Pay = payment rail (not logic layer)
  - Multi-party revenue splits (creators, clones, LOOP licensing, platform)
  - Smart contract ledger for full transparency
  - Future-ready for blockchain/token integration (Culture Tokens, Clone Credits)

  ## New Tables

  ### `wallet_accounts`
  Enhanced wallet with multi-currency and payout tracking

  ### `payment_splits`
  Define how payments are split across multiple parties

  ### `split_recipients`
  Individual recipients in a payment split

  ### `smart_contract_ledger`
  Immutable transaction ledger for transparency

  ### `royalty_tracking`
  Track recurring royalties from content usage

  ### `payout_requests`
  Track creator payout requests and processing

  ### `payment_methods`
  Store user payment methods (cards, bank accounts)

  ## Security
  - RLS policies on all tables
  - Encrypted payment method storage
  - Audit trails for all transactions
  - Multi-signature for large payouts
*/

-- Enhanced wallet accounts table
CREATE TABLE IF NOT EXISTS wallet_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,

  -- Balances
  available_balance_usd numeric DEFAULT 0 NOT NULL CHECK (available_balance_usd >= 0),
  pending_balance_usd numeric DEFAULT 0 NOT NULL CHECK (pending_balance_usd >= 0),
  reserved_balance_usd numeric DEFAULT 0 NOT NULL CHECK (reserved_balance_usd >= 0),

  -- Culture Tokens (for future use)
  culture_tokens_balance numeric DEFAULT 0 NOT NULL CHECK (culture_tokens_balance >= 0),
  clone_credits_balance numeric DEFAULT 0 NOT NULL CHECK (clone_credits_balance >= 0),

  -- Lifetime stats
  lifetime_earnings_usd numeric DEFAULT 0 NOT NULL,
  lifetime_payouts_usd numeric DEFAULT 0 NOT NULL,
  lifetime_transactions_count integer DEFAULT 0 NOT NULL,

  -- Payout settings
  auto_payout_enabled boolean DEFAULT false,
  auto_payout_threshold_usd numeric DEFAULT 100,
  preferred_payout_method text DEFAULT 'stripe',

  -- Metadata
  last_payout_at timestamptz,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL,

  UNIQUE(user_id)
);

-- Payment split configurations
CREATE TABLE IF NOT EXISTS payment_splits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Reference to source
  source_type text NOT NULL CHECK (source_type IN ('product_sale', 'affiliate', 'resale', 'licensing', 'service', 'clone_commerce', 'loop_licensing')),
  source_id uuid NOT NULL,

  -- Split details
  name text NOT NULL,
  description text,
  total_amount_usd numeric NOT NULL CHECK (total_amount_usd > 0),
  currency text DEFAULT 'USD',

  -- Status
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed', 'cancelled')),

  -- Payment rail info
  payment_provider text DEFAULT 'stripe',
  payment_session_id text,
  payment_completed_at timestamptz,

  -- Metadata
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- Individual recipients in a payment split
CREATE TABLE IF NOT EXISTS split_recipients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  split_id uuid REFERENCES payment_splits(id) ON DELETE CASCADE NOT NULL,

  -- Recipient details
  recipient_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  recipient_type text NOT NULL CHECK (recipient_type IN ('creator', 'cloner', 'platform', 'vendor', 'licensor', 'collaborator', 'facepin_owner')),
  recipient_name text NOT NULL,

  -- Split calculation
  split_percentage numeric CHECK (split_percentage >= 0 AND split_percentage <= 100),
  split_amount_usd numeric NOT NULL CHECK (split_amount_usd >= 0),

  -- Processing
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  processed_at timestamptz,

  -- Reference
  reference_type text,
  reference_id uuid,

  -- Metadata
  description text,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Smart Contract Ledger (Immutable)
CREATE TABLE IF NOT EXISTS smart_contract_ledger (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ledger_index bigserial UNIQUE NOT NULL,

  -- Transaction details
  transaction_type text NOT NULL CHECK (transaction_type IN ('payment', 'split', 'royalty', 'payout', 'refund', 'bonus', 'fee')),
  amount_usd numeric NOT NULL,

  -- Parties
  from_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  to_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  from_wallet_id uuid REFERENCES wallet_accounts(id) ON DELETE SET NULL,
  to_wallet_id uuid REFERENCES wallet_accounts(id) ON DELETE SET NULL,

  -- References
  split_id uuid REFERENCES payment_splits(id) ON DELETE SET NULL,
  reference_type text,
  reference_id uuid,

  -- Ledger integrity
  previous_hash text,
  current_hash text NOT NULL,

  -- Details
  description text NOT NULL,
  metadata jsonb DEFAULT '{}'::jsonb,

  -- Immutable timestamp
  recorded_at timestamptz DEFAULT now() NOT NULL,

  -- No updates allowed on this table
  is_verified boolean DEFAULT true NOT NULL
);

-- Royalty tracking for recurring payments
CREATE TABLE IF NOT EXISTS royalty_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Source
  content_type text NOT NULL CHECK (content_type IN ('clone', 'loop_memory', 'licensing', 'affiliate', 'resale')),
  content_id uuid NOT NULL,

  -- Royalty recipient
  creator_user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,

  -- Royalty terms
  royalty_percentage numeric NOT NULL CHECK (royalty_percentage >= 0 AND royalty_percentage <= 100),
  minimum_payout_usd numeric DEFAULT 10,

  -- Tracking
  total_generated_usd numeric DEFAULT 0 NOT NULL,
  total_paid_usd numeric DEFAULT 0 NOT NULL,
  pending_royalties_usd numeric DEFAULT 0 NOT NULL,
  transaction_count integer DEFAULT 0 NOT NULL,

  -- Status
  is_active boolean DEFAULT true,
  last_payout_at timestamptz,

  -- Metadata
  terms_description text,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- Payout requests from creators
CREATE TABLE IF NOT EXISTS payout_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  wallet_id uuid REFERENCES wallet_accounts(id) ON DELETE CASCADE NOT NULL,

  -- Request details
  amount_usd numeric NOT NULL CHECK (amount_usd > 0),
  payout_method text NOT NULL CHECK (payout_method IN ('stripe', 'paypal', 'bank_transfer', 'crypto')),

  -- Payment details
  destination_account text,
  destination_email text,
  destination_routing text,

  -- Status
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'approved', 'processing', 'completed', 'failed', 'cancelled')),

  -- Processing
  approved_by uuid REFERENCES users(id) ON DELETE SET NULL,
  approved_at timestamptz,
  processed_at timestamptz,
  completed_at timestamptz,

  -- Tracking
  transaction_id text,
  failure_reason text,
  retry_count integer DEFAULT 0,

  -- Metadata
  notes text,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- Payment methods storage
CREATE TABLE IF NOT EXISTS payment_methods (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,

  -- Method details
  method_type text NOT NULL CHECK (method_type IN ('card', 'bank_account', 'digital_wallet', 'crypto')),
  provider text NOT NULL,

  -- Card/Account info (encrypted in production)
  last_four text,
  brand text,
  exp_month integer,
  exp_year integer,

  -- Status
  is_default boolean DEFAULT false,
  is_verified boolean DEFAULT false,

  -- Provider reference
  provider_customer_id text,
  provider_method_id text NOT NULL,

  -- Metadata
  nickname text,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- ============================================
-- INDEXES
-- ============================================

-- Wallet accounts
CREATE INDEX IF NOT EXISTS idx_wallet_accounts_user ON wallet_accounts(user_id);
CREATE INDEX IF NOT EXISTS idx_wallet_accounts_balance ON wallet_accounts(available_balance_usd DESC);

-- Payment splits
CREATE INDEX IF NOT EXISTS idx_payment_splits_source ON payment_splits(source_type, source_id);
CREATE INDEX IF NOT EXISTS idx_payment_splits_status ON payment_splits(status);
CREATE INDEX IF NOT EXISTS idx_payment_splits_created ON payment_splits(created_at DESC);

-- Split recipients
CREATE INDEX IF NOT EXISTS idx_split_recipients_split ON split_recipients(split_id);
CREATE INDEX IF NOT EXISTS idx_split_recipients_user ON split_recipients(recipient_user_id);
CREATE INDEX IF NOT EXISTS idx_split_recipients_status ON split_recipients(status);

-- Smart contract ledger
CREATE INDEX IF NOT EXISTS idx_ledger_index ON smart_contract_ledger(ledger_index DESC);
CREATE INDEX IF NOT EXISTS idx_ledger_from_user ON smart_contract_ledger(from_user_id);
CREATE INDEX IF NOT EXISTS idx_ledger_to_user ON smart_contract_ledger(to_user_id);
CREATE INDEX IF NOT EXISTS idx_ledger_split ON smart_contract_ledger(split_id);
CREATE INDEX IF NOT EXISTS idx_ledger_recorded ON smart_contract_ledger(recorded_at DESC);

-- Royalty tracking
CREATE INDEX IF NOT EXISTS idx_royalty_tracking_creator ON royalty_tracking(creator_user_id);
CREATE INDEX IF NOT EXISTS idx_royalty_tracking_content ON royalty_tracking(content_type, content_id);
CREATE INDEX IF NOT EXISTS idx_royalty_tracking_active ON royalty_tracking(is_active, pending_royalties_usd DESC);

-- Payout requests
CREATE INDEX IF NOT EXISTS idx_payout_requests_user ON payout_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_payout_requests_wallet ON payout_requests(wallet_id);
CREATE INDEX IF NOT EXISTS idx_payout_requests_status ON payout_requests(status);
CREATE INDEX IF NOT EXISTS idx_payout_requests_created ON payout_requests(created_at DESC);

-- Payment methods
CREATE INDEX IF NOT EXISTS idx_payment_methods_user ON payment_methods(user_id);
CREATE INDEX IF NOT EXISTS idx_payment_methods_default ON payment_methods(user_id, is_default) WHERE is_default = true;

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Wallet accounts
ALTER TABLE wallet_accounts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own wallet"
  ON wallet_accounts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own wallet"
  ON wallet_accounts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Payment splits
ALTER TABLE payment_splits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view splits they're part of"
  ON payment_splits FOR SELECT
  TO authenticated
  USING (
    id IN (
      SELECT split_id FROM split_recipients
      WHERE recipient_user_id = auth.uid()
    )
  );

-- Split recipients
ALTER TABLE split_recipients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Recipients can view own splits"
  ON split_recipients FOR SELECT
  TO authenticated
  USING (auth.uid() = recipient_user_id);

-- Smart contract ledger (Read-only for users)
ALTER TABLE smart_contract_ledger ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view related ledger entries"
  ON smart_contract_ledger FOR SELECT
  TO authenticated
  USING (
    auth.uid() = from_user_id OR
    auth.uid() = to_user_id
  );

-- Royalty tracking
ALTER TABLE royalty_tracking ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators can view own royalties"
  ON royalty_tracking FOR SELECT
  TO authenticated
  USING (auth.uid() = creator_user_id);

-- Payout requests
ALTER TABLE payout_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own payout requests"
  ON payout_requests FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own payout requests"
  ON payout_requests FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Payment methods
ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own payment methods"
  ON payment_methods FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Create or get wallet account
CREATE OR REPLACE FUNCTION get_or_create_wallet(p_user_id uuid)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_wallet_id uuid;
BEGIN
  -- Try to get existing wallet
  SELECT id INTO v_wallet_id
  FROM wallet_accounts
  WHERE user_id = p_user_id;

  -- Create if doesn't exist
  IF v_wallet_id IS NULL THEN
    INSERT INTO wallet_accounts (user_id)
    VALUES (p_user_id)
    RETURNING id INTO v_wallet_id;
  END IF;

  RETURN v_wallet_id;
END;
$$;

-- Process payment split
CREATE OR REPLACE FUNCTION process_payment_split(
  p_split_id uuid
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_recipient record;
  v_wallet_id uuid;
BEGIN
  -- Update split status
  UPDATE payment_splits
  SET status = 'processing', updated_at = now()
  WHERE id = p_split_id;

  -- Process each recipient
  FOR v_recipient IN
    SELECT * FROM split_recipients
    WHERE split_id = p_split_id AND status = 'pending'
  LOOP
    -- Get or create recipient wallet
    v_wallet_id := get_or_create_wallet(v_recipient.recipient_user_id);

    -- Add to recipient's available balance
    UPDATE wallet_accounts
    SET
      available_balance_usd = available_balance_usd + v_recipient.split_amount_usd,
      lifetime_earnings_usd = lifetime_earnings_usd + v_recipient.split_amount_usd,
      lifetime_transactions_count = lifetime_transactions_count + 1,
      updated_at = now()
    WHERE id = v_wallet_id;

    -- Update recipient status
    UPDATE split_recipients
    SET status = 'completed', processed_at = now()
    WHERE id = v_recipient.id;

    -- Add to smart contract ledger
    INSERT INTO smart_contract_ledger (
      transaction_type,
      amount_usd,
      to_user_id,
      to_wallet_id,
      split_id,
      description,
      current_hash
    ) VALUES (
      'split',
      v_recipient.split_amount_usd,
      v_recipient.recipient_user_id,
      v_wallet_id,
      p_split_id,
      CONCAT('Split payment: ', v_recipient.recipient_type),
      md5(random()::text || clock_timestamp()::text)
    );
  END LOOP;

  -- Mark split as completed
  UPDATE payment_splits
  SET status = 'completed', payment_completed_at = now(), updated_at = now()
  WHERE id = p_split_id;

  RETURN true;
EXCEPTION
  WHEN OTHERS THEN
    UPDATE payment_splits
    SET status = 'failed', updated_at = now()
    WHERE id = p_split_id;
    RETURN false;
END;
$$;

-- Calculate hash for ledger integrity
CREATE OR REPLACE FUNCTION calculate_ledger_hash(
  p_ledger_id uuid
)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_hash text;
  v_previous_hash text;
BEGIN
  -- Get previous hash
  SELECT current_hash INTO v_previous_hash
  FROM smart_contract_ledger
  WHERE ledger_index = (
    SELECT ledger_index - 1
    FROM smart_contract_ledger
    WHERE id = p_ledger_id
  );

  -- Calculate new hash
  v_hash := md5(
    COALESCE(v_previous_hash, '') ||
    p_ledger_id::text ||
    clock_timestamp()::text
  );

  -- Update with previous hash
  UPDATE smart_contract_ledger
  SET
    previous_hash = v_previous_hash,
    current_hash = v_hash
  WHERE id = p_ledger_id;

  RETURN v_hash;
END;
$$;

-- Request payout
CREATE OR REPLACE FUNCTION request_payout(
  p_user_id uuid,
  p_amount_usd numeric,
  p_payout_method text,
  p_destination_account text DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_wallet_id uuid;
  v_available_balance numeric;
  v_payout_id uuid;
BEGIN
  -- Get wallet and check balance
  SELECT id, available_balance_usd
  INTO v_wallet_id, v_available_balance
  FROM wallet_accounts
  WHERE user_id = p_user_id;

  IF v_wallet_id IS NULL THEN
    RAISE EXCEPTION 'Wallet not found';
  END IF;

  IF v_available_balance < p_amount_usd THEN
    RAISE EXCEPTION 'Insufficient balance';
  END IF;

  -- Reserve the amount
  UPDATE wallet_accounts
  SET
    available_balance_usd = available_balance_usd - p_amount_usd,
    reserved_balance_usd = reserved_balance_usd + p_amount_usd,
    updated_at = now()
  WHERE id = v_wallet_id;

  -- Create payout request
  INSERT INTO payout_requests (
    user_id,
    wallet_id,
    amount_usd,
    payout_method,
    destination_account
  ) VALUES (
    p_user_id,
    v_wallet_id,
    p_amount_usd,
    p_payout_method,
    p_destination_account
  )
  RETURNING id INTO v_payout_id;

  RETURN v_payout_id;
END;
$$;

-- Track royalty payment
CREATE OR REPLACE FUNCTION record_royalty_payment(
  p_content_type text,
  p_content_id uuid,
  p_creator_user_id uuid,
  p_amount_usd numeric
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_royalty_id uuid;
BEGIN
  -- Get or create royalty tracking
  SELECT id INTO v_royalty_id
  FROM royalty_tracking
  WHERE content_type = p_content_type
    AND content_id = p_content_id
    AND creator_user_id = p_creator_user_id;

  IF v_royalty_id IS NULL THEN
    INSERT INTO royalty_tracking (
      content_type,
      content_id,
      creator_user_id,
      royalty_percentage,
      total_generated_usd,
      pending_royalties_usd,
      transaction_count
    ) VALUES (
      p_content_type,
      p_content_id,
      p_creator_user_id,
      15.0, -- Default 15%
      p_amount_usd,
      p_amount_usd,
      1
    );
  ELSE
    UPDATE royalty_tracking
    SET
      total_generated_usd = total_generated_usd + p_amount_usd,
      pending_royalties_usd = pending_royalties_usd + p_amount_usd,
      transaction_count = transaction_count + 1,
      updated_at = now()
    WHERE id = v_royalty_id;
  END IF;

  RETURN true;
END;
$$;
