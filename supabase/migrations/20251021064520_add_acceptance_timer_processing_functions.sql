/*
  # Acceptance Timer Processing Functions
  
  Functions for processing acceptance deadlines, auto-revert, and late acceptances
*/

-- Process acceptance deadline (T+72h) - Move to escrow
CREATE OR REPLACE FUNCTION process_acceptance_deadline(p_timer_id uuid)
RETURNS void
LANGUAGE plpgsql
AS $$
DECLARE
  timer_rec record;
BEGIN
  SELECT * INTO timer_rec FROM payout_acceptance_timers WHERE id = p_timer_id;

  IF timer_rec.timer_status = 'waiting' AND timer_rec.acceptance_deadline <= now() THEN
    INSERT INTO payout_escrow_holds (
      payout_request_id,
      split_id,
      timer_id,
      held_user_id,
      held_amount,
      currency,
      hold_reason,
      hold_type,
      status
    )
    SELECT
      timer_rec.payout_request_id,
      timer_rec.split_id,
      timer_rec.id,
      timer_rec.party_user_id,
      timer_rec.escrow_amount,
      pr.currency,
      'Acceptance deadline passed (T+72h)',
      'acceptance_timeout',
      'held'
    FROM payout_requests pr
    WHERE pr.id = timer_rec.payout_request_id;

    UPDATE payout_acceptance_timers
    SET 
      timer_status = 'escrowed',
      escrowed_at = now(),
      auto_escrowed = true
    WHERE id = p_timer_id;
  END IF;
END;
$$;

-- Process auto-revert deadline (T+14d) - Revert to origin
CREATE OR REPLACE FUNCTION process_auto_revert_deadline(p_timer_id uuid)
RETURNS void
LANGUAGE plpgsql
AS $$
DECLARE
  timer_rec record;
  escrow_rec record;
BEGIN
  SELECT * INTO timer_rec FROM payout_acceptance_timers WHERE id = p_timer_id;

  IF timer_rec.timer_status = 'escrowed' AND timer_rec.auto_revert_deadline <= now() THEN
    SELECT * INTO escrow_rec 
    FROM payout_escrow_holds 
    WHERE timer_id = p_timer_id AND status = 'held';

    IF escrow_rec.id IS NOT NULL THEN
      UPDATE payout_escrow_holds
      SET 
        status = 'reverted',
        reverted_at = now(),
        reverted_to_user_id = timer_rec.revert_to_user_id,
        revert_amount = escrow_rec.held_amount,
        released_by_system = true,
        release_trigger = 'timeout_revert'
      WHERE id = escrow_rec.id;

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
        escrow_rec.held_amount,
        escrow_rec.currency,
        'Escrow reverted (T+14d timeout): ' || timer_rec.party_name || ' did not accept',
        timer_rec.payout_request_id::text,
        'payout_escrow_revert',
        now()
      FROM wallet_accounts w
      WHERE w.user_id = timer_rec.revert_to_user_id;

      UPDATE wallet_accounts
      SET 
        available_balance_usd = available_balance_usd + escrow_rec.held_amount,
        updated_at = now()
      WHERE user_id = timer_rec.revert_to_user_id;

      UPDATE payout_acceptance_timers
      SET 
        timer_status = 'reverted',
        reverted_at = now(),
        auto_reverted = true
      WHERE id = p_timer_id;
    END IF;
  END IF;
END;
$$;

-- Handle late acceptance - Release from escrow
CREATE OR REPLACE FUNCTION handle_late_acceptance(p_split_id uuid, p_user_id uuid)
RETURNS void
LANGUAGE plpgsql
AS $$
DECLARE
  timer_rec record;
  escrow_rec record;
BEGIN
  SELECT * INTO timer_rec 
  FROM payout_acceptance_timers 
  WHERE split_id = p_split_id 
  AND party_user_id = p_user_id
  AND timer_status = 'escrowed';

  IF timer_rec.id IS NOT NULL THEN
    SELECT * INTO escrow_rec 
    FROM payout_escrow_holds 
    WHERE timer_id = timer_rec.id AND status = 'held';

    IF escrow_rec.id IS NOT NULL THEN
      UPDATE payout_escrow_holds
      SET 
        status = 'released',
        released_at = now(),
        released_by_system = true,
        release_trigger = 'late_acceptance'
      WHERE id = escrow_rec.id;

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
        escrow_rec.held_amount,
        escrow_rec.currency,
        'Late acceptance - escrow released',
        timer_rec.payout_request_id::text,
        'payout_split',
        now()
      FROM wallet_accounts w
      WHERE w.user_id = p_user_id;

      UPDATE wallet_accounts
      SET 
        available_balance_usd = available_balance_usd + escrow_rec.held_amount,
        updated_at = now()
      WHERE user_id = p_user_id;
    END IF;

    UPDATE payout_acceptance_timers
    SET 
      timer_status = 'accepted',
      accepted_at = now()
    WHERE id = timer_rec.id;
  END IF;
END;
$$;

-- Handle rejection - Revert to origin immediately
CREATE OR REPLACE FUNCTION handle_split_rejection(
  p_split_id uuid,
  p_user_id uuid,
  p_rejection_reason text
)
RETURNS void
LANGUAGE plpgsql
AS $$
DECLARE
  split_rec record;
  timer_rec record;
BEGIN
  SELECT * INTO split_rec FROM payout_splits WHERE id = p_split_id;
  
  SELECT * INTO timer_rec 
  FROM payout_acceptance_timers 
  WHERE split_id = p_split_id AND party_user_id = p_user_id;

  UPDATE payout_splits
  SET 
    status = 'rejected',
    rejected_at = now()
  WHERE id = p_split_id;

  IF timer_rec.id IS NOT NULL THEN
    UPDATE payout_acceptance_timers
    SET 
      timer_status = 'rejected',
      rejected_at = now()
    WHERE id = timer_rec.id;
  END IF;

  IF split_rec.rejection_fallback = 'revert_to_origin' THEN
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
      split_rec.calculated_amount,
      pr.currency,
      'Split rejected by ' || split_rec.participant_name || ': ' || COALESCE(p_rejection_reason, 'No reason provided'),
      split_rec.payout_request_id::text,
      'payout_split_rejected',
      now()
    FROM wallet_accounts w, payout_requests pr
    WHERE w.user_id = pr.user_id 
    AND pr.id = split_rec.payout_request_id;

    UPDATE wallet_accounts
    SET 
      available_balance_usd = available_balance_usd + split_rec.calculated_amount,
      updated_at = now()
    WHERE user_id = (SELECT user_id FROM payout_requests WHERE id = split_rec.payout_request_id);
  END IF;
END;
$$;

-- Check if all required acceptances are complete
CREATE OR REPLACE FUNCTION check_all_acceptances(p_payout_request_id uuid)
RETURNS boolean
LANGUAGE plpgsql
AS $$
DECLARE
  pending_count int;
BEGIN
  SELECT COUNT(*) INTO pending_count
  FROM payout_acceptance_timers
  WHERE payout_request_id = p_payout_request_id
  AND timer_status = 'waiting';
  
  RETURN pending_count = 0;
END;
$$;

-- Update payout request acceptance status
CREATE OR REPLACE FUNCTION update_payout_acceptance_status(p_payout_request_id uuid)
RETURNS void
LANGUAGE plpgsql
AS $$
DECLARE
  all_accepted boolean;
  has_rejected boolean;
  has_escrowed boolean;
BEGIN
  SELECT 
    NOT EXISTS (SELECT 1 FROM payout_acceptance_timers WHERE payout_request_id = p_payout_request_id AND timer_status = 'waiting'),
    EXISTS (SELECT 1 FROM payout_acceptance_timers WHERE payout_request_id = p_payout_request_id AND timer_status = 'rejected'),
    EXISTS (SELECT 1 FROM payout_acceptance_timers WHERE payout_request_id = p_payout_request_id AND timer_status = 'escrowed')
  INTO all_accepted, has_rejected, has_escrowed;

  IF all_accepted AND NOT has_rejected AND NOT has_escrowed THEN
    UPDATE payout_requests
    SET 
      acceptance_status = 'all_accepted',
      all_accepted_at = now()
    WHERE id = p_payout_request_id;
  ELSIF has_rejected THEN
    UPDATE payout_requests
    SET acceptance_status = 'some_rejected'
    WHERE id = p_payout_request_id;
  ELSIF has_escrowed THEN
    UPDATE payout_requests
    SET acceptance_status = 'partial'
    WHERE id = p_payout_request_id;
  END IF;
END;
$$;

-- Batch process all pending acceptance deadlines
CREATE OR REPLACE FUNCTION batch_process_acceptance_deadlines()
RETURNS int
LANGUAGE plpgsql
AS $$
DECLARE
  processed_count int := 0;
  timer_rec record;
BEGIN
  FOR timer_rec IN 
    SELECT id FROM payout_acceptance_timers
    WHERE timer_status = 'waiting'
    AND acceptance_deadline <= now()
    ORDER BY acceptance_deadline ASC
    LIMIT 100
  LOOP
    PERFORM process_acceptance_deadline(timer_rec.id);
    processed_count := processed_count + 1;
  END LOOP;
  
  RETURN processed_count;
END;
$$;

-- Batch process all pending auto-reverts
CREATE OR REPLACE FUNCTION batch_process_auto_reverts()
RETURNS int
LANGUAGE plpgsql
AS $$
DECLARE
  processed_count int := 0;
  timer_rec record;
BEGIN
  FOR timer_rec IN 
    SELECT id FROM payout_acceptance_timers
    WHERE timer_status = 'escrowed'
    AND auto_revert_deadline <= now()
    ORDER BY auto_revert_deadline ASC
    LIMIT 100
  LOOP
    PERFORM process_auto_revert_deadline(timer_rec.id);
    processed_count := processed_count + 1;
  END LOOP;
  
  RETURN processed_count;
END;
$$;
