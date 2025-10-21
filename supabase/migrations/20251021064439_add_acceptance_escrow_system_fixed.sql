/*
  # Acceptance & Escrow Logic System - Fixed

  Complete acceptance and escrow management with Clique+ contracts,
  72-hour deadlines, 14-day auto-revert, and escrow tracking.
*/

-- Clique+ Contracts Table
CREATE TABLE IF NOT EXISTS clique_contracts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  origin_user_id uuid NOT NULL,
  collaborator_user_id uuid NOT NULL,
  contract_type text NOT NULL CHECK (contract_type IN ('revenue_sharing', 'flat_fee', 'hybrid')),
  revenue_share_percentage numeric(5,2) CHECK (revenue_share_percentage >= 0 AND revenue_share_percentage <= 100),
  flat_fee_amount numeric(12,2),
  applies_to_sources text[] DEFAULT ARRAY['all'],
  applies_to_content_types text[] DEFAULT ARRAY['all'],
  minimum_amount numeric(12,2),
  maximum_amount numeric(12,2),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('draft', 'proposed', 'active', 'paused', 'terminated')),
  pre_consented boolean DEFAULT true,
  auto_split boolean DEFAULT true,
  terms_text text,
  requires_approval_over_amount numeric(12,2),
  effective_from timestamptz DEFAULT now(),
  effective_until timestamptz,
  proposed_at timestamptz,
  accepted_at timestamptz,
  terminated_at timestamptz,
  termination_reason text,
  created_by uuid NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_clique_contracts_origin ON clique_contracts(origin_user_id);
CREATE INDEX IF NOT EXISTS idx_clique_contracts_collaborator ON clique_contracts(collaborator_user_id);
CREATE INDEX IF NOT EXISTS idx_clique_contracts_status ON clique_contracts(status);

-- Payout Acceptance Timers Table
CREATE TABLE IF NOT EXISTS payout_acceptance_timers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  payout_request_id uuid NOT NULL REFERENCES payout_requests(id) ON DELETE CASCADE,
  split_id uuid NOT NULL REFERENCES payout_splits(id) ON DELETE CASCADE,
  party_user_id uuid NOT NULL,
  party_name text NOT NULL,
  acceptance_required boolean DEFAULT true,
  acceptance_deadline timestamptz NOT NULL,
  auto_revert_deadline timestamptz NOT NULL,
  timer_status text NOT NULL DEFAULT 'waiting' CHECK (
    timer_status IN ('waiting', 'accepted', 'rejected', 'escrowed', 'reverted', 'cancelled')
  ),
  escrowed_at timestamptz,
  accepted_at timestamptz,
  rejected_at timestamptz,
  reverted_at timestamptz,
  cancelled_at timestamptz,
  escrow_amount numeric(12,2),
  escrow_released_at timestamptz,
  auto_escrowed boolean DEFAULT false,
  auto_reverted boolean DEFAULT false,
  revert_to_user_id uuid,
  reminder_sent_at timestamptz,
  deadline_warning_sent_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_payout_acceptance_timers_payout ON payout_acceptance_timers(payout_request_id);
CREATE INDEX IF NOT EXISTS idx_payout_acceptance_timers_split ON payout_acceptance_timers(split_id);
CREATE INDEX IF NOT EXISTS idx_payout_acceptance_timers_party ON payout_acceptance_timers(party_user_id);
CREATE INDEX IF NOT EXISTS idx_payout_acceptance_timers_deadline ON payout_acceptance_timers(acceptance_deadline) 
  WHERE timer_status = 'waiting';

-- Payout Escrow Holds Table
CREATE TABLE IF NOT EXISTS payout_escrow_holds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  payout_request_id uuid NOT NULL REFERENCES payout_requests(id) ON DELETE CASCADE,
  split_id uuid NOT NULL REFERENCES payout_splits(id) ON DELETE CASCADE,
  timer_id uuid REFERENCES payout_acceptance_timers(id) ON DELETE SET NULL,
  held_user_id uuid NOT NULL,
  held_amount numeric(12,2) NOT NULL,
  currency text NOT NULL,
  hold_reason text NOT NULL,
  hold_type text NOT NULL CHECK (
    hold_type IN ('acceptance_pending', 'acceptance_timeout', 'rejection_fallback', 'manual')
  ),
  status text NOT NULL DEFAULT 'held' CHECK (
    status IN ('held', 'released', 'reverted', 'cancelled')
  ),
  released_at timestamptz,
  reverted_at timestamptz,
  reverted_to_user_id uuid,
  revert_amount numeric(12,2),
  released_by_user_id uuid,
  released_by_system boolean DEFAULT false,
  release_trigger text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_payout_escrow_holds_payout ON payout_escrow_holds(payout_request_id);
CREATE INDEX IF NOT EXISTS idx_payout_escrow_holds_split ON payout_escrow_holds(split_id);
CREATE INDEX IF NOT EXISTS idx_payout_escrow_holds_held_user ON payout_escrow_holds(held_user_id);
CREATE INDEX IF NOT EXISTS idx_payout_escrow_holds_status ON payout_escrow_holds(status);

-- Update payout_splits table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'payout_splits' AND column_name = 'clique_contract_id'
  ) THEN
    ALTER TABLE payout_splits ADD COLUMN clique_contract_id uuid REFERENCES clique_contracts(id);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'payout_splits' AND column_name = 'acceptance_deadline'
  ) THEN
    ALTER TABLE payout_splits ADD COLUMN acceptance_deadline timestamptz;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'payout_splits' AND column_name = 'auto_revert_deadline'
  ) THEN
    ALTER TABLE payout_splits ADD COLUMN auto_revert_deadline timestamptz;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'payout_splits' AND column_name = 'rejection_fallback'
  ) THEN
    ALTER TABLE payout_splits ADD COLUMN rejection_fallback text DEFAULT 'revert_to_origin' CHECK (
      rejection_fallback IN ('revert_to_origin', 'split_among_accepted', 'forfeit', null)
    );
  END IF;
END $$;

-- Update payout_requests table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'payout_requests' AND column_name = 'acceptance_status'
  ) THEN
    ALTER TABLE payout_requests ADD COLUMN acceptance_status text DEFAULT 'not_required' CHECK (
      acceptance_status IN ('not_required', 'pending', 'partial', 'all_accepted', 'some_rejected', 'timed_out')
    );
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'payout_requests' AND column_name = 'acceptance_deadline'
  ) THEN
    ALTER TABLE payout_requests ADD COLUMN acceptance_deadline timestamptz;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'payout_requests' AND column_name = 'all_accepted_at'
  ) THEN
    ALTER TABLE payout_requests ADD COLUMN all_accepted_at timestamptz;
  END IF;
END $$;

-- Enable RLS
ALTER TABLE clique_contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE payout_acceptance_timers ENABLE ROW LEVEL SECURITY;
ALTER TABLE payout_escrow_holds ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view contracts they are party to"
  ON clique_contracts FOR SELECT
  TO authenticated
  USING (auth.uid() = origin_user_id OR auth.uid() = collaborator_user_id);

CREATE POLICY "Origin users can create contracts"
  ON clique_contracts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = origin_user_id);

CREATE POLICY "Users can view own timers"
  ON payout_acceptance_timers FOR SELECT
  TO authenticated
  USING (
    auth.uid() = party_user_id OR
    EXISTS (SELECT 1 FROM payout_requests pr WHERE pr.id = payout_request_id AND pr.user_id = auth.uid())
  );

CREATE POLICY "Users can view own escrow holds"
  ON payout_escrow_holds FOR SELECT
  TO authenticated
  USING (
    auth.uid() = held_user_id OR
    auth.uid() = reverted_to_user_id OR
    EXISTS (SELECT 1 FROM payout_requests pr WHERE pr.id = payout_request_id AND pr.user_id = auth.uid())
  );

-- Helper Functions
CREATE OR REPLACE FUNCTION has_clique_contract(
  p_origin_user_id uuid,
  p_collaborator_user_id uuid,
  p_amount numeric
)
RETURNS TABLE(
  has_contract boolean,
  contract_id uuid,
  revenue_share_percentage numeric,
  requires_approval boolean
)
LANGUAGE plpgsql
AS $$
DECLARE
  contract_rec record;
BEGIN
  SELECT 
    cc.id,
    cc.revenue_share_percentage,
    CASE 
      WHEN cc.requires_approval_over_amount IS NOT NULL AND p_amount > cc.requires_approval_over_amount THEN true
      ELSE false
    END as needs_approval
  INTO contract_rec
  FROM clique_contracts cc
  WHERE cc.origin_user_id = p_origin_user_id
  AND cc.collaborator_user_id = p_collaborator_user_id
  AND cc.status = 'active'
  AND cc.pre_consented = true
  AND (cc.effective_until IS NULL OR cc.effective_until > now())
  AND (cc.minimum_amount IS NULL OR p_amount >= cc.minimum_amount)
  AND (cc.maximum_amount IS NULL OR p_amount <= cc.maximum_amount)
  ORDER BY cc.created_at DESC
  LIMIT 1;

  IF contract_rec.id IS NOT NULL THEN
    RETURN QUERY SELECT 
      true,
      contract_rec.id,
      contract_rec.revenue_share_percentage,
      contract_rec.needs_approval;
  ELSE
    RETURN QUERY SELECT false, null::uuid, null::numeric, false;
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION create_acceptance_timers(p_payout_request_id uuid)
RETURNS void
LANGUAGE plpgsql
AS $$
DECLARE
  split_rec record;
  acceptance_deadline_time timestamptz;
  revert_deadline_time timestamptz;
BEGIN
  acceptance_deadline_time := now() + interval '72 hours';
  revert_deadline_time := now() + interval '14 days';

  FOR split_rec IN 
    SELECT * FROM payout_splits 
    WHERE payout_request_id = p_payout_request_id 
    AND is_locked = false
    AND status = 'pending'
  LOOP
    INSERT INTO payout_acceptance_timers (
      payout_request_id,
      split_id,
      party_user_id,
      party_name,
      acceptance_required,
      acceptance_deadline,
      auto_revert_deadline,
      escrow_amount,
      revert_to_user_id
    )
    SELECT
      p_payout_request_id,
      split_rec.id,
      split_rec.participant_user_id,
      split_rec.participant_name,
      true,
      acceptance_deadline_time,
      revert_deadline_time,
      split_rec.calculated_amount,
      pr.user_id
    FROM payout_requests pr
    WHERE pr.id = p_payout_request_id;

    UPDATE payout_splits
    SET 
      acceptance_deadline = acceptance_deadline_time,
      auto_revert_deadline = revert_deadline_time
    WHERE id = split_rec.id;
  END LOOP;

  UPDATE payout_requests
  SET 
    acceptance_status = 'pending',
    acceptance_deadline = acceptance_deadline_time
  WHERE id = p_payout_request_id
  AND enable_split = true;
END;
$$;

-- Triggers
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_clique_contracts_updated_at') THEN
    CREATE TRIGGER update_clique_contracts_updated_at 
      BEFORE UPDATE ON clique_contracts
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_payout_acceptance_timers_updated_at') THEN
    CREATE TRIGGER update_payout_acceptance_timers_updated_at 
      BEFORE UPDATE ON payout_acceptance_timers
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_payout_escrow_holds_updated_at') THEN
    CREATE TRIGGER update_payout_escrow_holds_updated_at 
      BEFORE UPDATE ON payout_escrow_holds
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
END $$;
