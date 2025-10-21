/*
  # Payout Destinations Table
  
  Stores verified payout destinations for users (bank accounts, cards, crypto wallets, etc.)
*/

CREATE TABLE IF NOT EXISTS payout_destinations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  destination_type text NOT NULL CHECK (destination_type IN ('bank_au', 'card', 'fp_wallet', 'crypto', 'paypal', 'stripe')),
  nickname text,
  account_details jsonb NOT NULL DEFAULT '{}',
  is_verified boolean DEFAULT false,
  kyc_status text DEFAULT 'pending' CHECK (kyc_status IN ('pending', 'in_progress', 'verified', 'rejected')),
  kyc_verified_at timestamptz,
  is_default boolean DEFAULT false,
  last_used_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_payout_destinations_user ON payout_destinations(user_id);
CREATE INDEX IF NOT EXISTS idx_payout_destinations_verified ON payout_destinations(user_id, is_verified);

ALTER TABLE payout_destinations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own destinations"
  ON payout_destinations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own destinations"
  ON payout_destinations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own destinations"
  ON payout_destinations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own destinations"
  ON payout_destinations FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
