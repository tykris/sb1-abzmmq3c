/*
  # Payout Splits Table
  
  Stores participant split information for collaborative payouts
*/

CREATE TABLE IF NOT EXISTS payout_splits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  payout_request_id uuid NOT NULL REFERENCES payout_requests(id) ON DELETE CASCADE,
  participant_user_id uuid NOT NULL,
  participant_name text NOT NULL,
  participant_handle text NOT NULL,
  participant_avatar text,
  
  -- Split details
  role text,
  percentage numeric(5,2) CHECK (percentage >= 0 AND percentage <= 100),
  fixed_amount numeric(12,2) CHECK (fixed_amount >= 0),
  calculated_amount numeric(12,2) NOT NULL,
  
  -- Locking
  is_locked boolean DEFAULT false,
  locked_reason text,
  
  -- Status
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'paid', 'rejected')),
  paid_at timestamptz,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_payout_splits_request ON payout_splits(payout_request_id);
CREATE INDEX IF NOT EXISTS idx_payout_splits_participant ON payout_splits(participant_user_id);

ALTER TABLE payout_splits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view splits where they are creator or participant"
  ON payout_splits FOR SELECT
  TO authenticated
  USING (
    participant_user_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM payout_requests pr
      WHERE pr.id = payout_request_id AND pr.user_id = auth.uid()
    )
  );

CREATE POLICY "Request creators can insert splits"
  ON payout_splits FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM payout_requests pr
      WHERE pr.id = payout_request_id AND pr.user_id = auth.uid()
    )
  );

CREATE POLICY "Request creators can update splits"
  ON payout_splits FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM payout_requests pr
      WHERE pr.id = payout_request_id AND pr.user_id = auth.uid() AND pr.status = 'pending'
    )
  );
