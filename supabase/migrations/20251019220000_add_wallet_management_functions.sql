/*
  # Wallet Management Functions

  Creates database functions for managing user wallets and earnings.

  ## New Functions
  1. `add_wallet_balance` - Add funds to user wallet
  2. `subtract_wallet_balance` - Subtract funds from wallet
  3. `record_transaction` - Record wallet transaction
  4. `get_wallet_balance` - Get current wallet balance

  ## Tables
  - `wallet_transactions` - Transaction history
*/

-- Create wallet transactions table
CREATE TABLE IF NOT EXISTS wallet_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  amount numeric NOT NULL,
  transaction_type text NOT NULL CHECK (transaction_type IN ('sale', 'refund', 'withdrawal', 'deposit', 'bonus')),
  status text NOT NULL DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'failed')),
  reference_id uuid,
  description text,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Enable RLS
ALTER TABLE wallet_transactions ENABLE ROW LEVEL SECURITY;

-- Users can view their own transactions
CREATE POLICY "Users can view own transactions"
  ON wallet_transactions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_wallet_transactions_user ON wallet_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_wallet_transactions_created ON wallet_transactions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_wallet_transactions_reference ON wallet_transactions(reference_id);

-- Function to add wallet balance
CREATE OR REPLACE FUNCTION add_wallet_balance(
  p_user_id uuid,
  p_amount numeric,
  p_transaction_type text DEFAULT 'sale',
  p_reference_id uuid DEFAULT NULL,
  p_description text DEFAULT NULL
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- Update user wallet balance
  UPDATE users
  SET
    wallet_balance_usd = wallet_balance_usd + p_amount,
    wallet_pending_payouts = wallet_pending_payouts + p_amount
  WHERE id = p_user_id;

  -- Record transaction
  INSERT INTO wallet_transactions (
    user_id,
    amount,
    transaction_type,
    status,
    reference_id,
    description
  ) VALUES (
    p_user_id,
    p_amount,
    p_transaction_type,
    'completed',
    p_reference_id,
    p_description
  );

  RETURN TRUE;
EXCEPTION
  WHEN OTHERS THEN
    RETURN FALSE;
END;
$$;

-- Function to subtract wallet balance
CREATE OR REPLACE FUNCTION subtract_wallet_balance(
  p_user_id uuid,
  p_amount numeric,
  p_transaction_type text DEFAULT 'withdrawal',
  p_reference_id uuid DEFAULT NULL,
  p_description text DEFAULT NULL
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_current_balance numeric;
BEGIN
  -- Check if user has sufficient balance
  SELECT wallet_balance_usd INTO v_current_balance
  FROM users
  WHERE id = p_user_id;

  IF v_current_balance < p_amount THEN
    RAISE EXCEPTION 'Insufficient balance';
  END IF;

  -- Update user wallet balance
  UPDATE users
  SET wallet_balance_usd = wallet_balance_usd - p_amount
  WHERE id = p_user_id;

  -- Record transaction
  INSERT INTO wallet_transactions (
    user_id,
    amount,
    transaction_type,
    status,
    reference_id,
    description
  ) VALUES (
    p_user_id,
    -p_amount,
    p_transaction_type,
    'completed',
    p_reference_id,
    p_description
  );

  RETURN TRUE;
EXCEPTION
  WHEN OTHERS THEN
    RETURN FALSE;
END;
$$;

-- Function to process payout
CREATE OR REPLACE FUNCTION process_payout(
  p_user_id uuid,
  p_amount numeric,
  p_payout_method text DEFAULT 'stripe'
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_transaction_id uuid;
  v_current_balance numeric;
  v_pending_payouts numeric;
BEGIN
  -- Check balance and pending payouts
  SELECT wallet_balance_usd, wallet_pending_payouts
  INTO v_current_balance, v_pending_payouts
  FROM users
  WHERE id = p_user_id;

  IF v_pending_payouts < p_amount THEN
    RAISE EXCEPTION 'Insufficient pending payout amount';
  END IF;

  -- Create payout transaction
  INSERT INTO wallet_transactions (
    user_id,
    amount,
    transaction_type,
    status,
    description
  ) VALUES (
    p_user_id,
    -p_amount,
    'withdrawal',
    'pending',
    CONCAT('Payout via ', p_payout_method)
  )
  RETURNING id INTO v_transaction_id;

  -- Update user wallet
  UPDATE users
  SET wallet_pending_payouts = wallet_pending_payouts - p_amount
  WHERE id = p_user_id;

  RETURN v_transaction_id;
EXCEPTION
  WHEN OTHERS THEN
    RETURN NULL;
END;
$$;

-- Function to get wallet balance
CREATE OR REPLACE FUNCTION get_wallet_balance(p_user_id uuid)
RETURNS TABLE (
  balance_usd numeric,
  pending_payouts numeric,
  total_earned numeric
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT
    u.wallet_balance_usd,
    u.wallet_pending_payouts,
    COALESCE(SUM(CASE WHEN wt.transaction_type = 'sale' THEN wt.amount ELSE 0 END), 0) as total_earned
  FROM users u
  LEFT JOIN wallet_transactions wt ON wt.user_id = u.id
  WHERE u.id = p_user_id
  GROUP BY u.id, u.wallet_balance_usd, u.wallet_pending_payouts;
END;
$$;
