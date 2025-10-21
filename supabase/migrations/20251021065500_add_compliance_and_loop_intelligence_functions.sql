/*
  # Compliance & LOOP Intelligence Functions
  
  Helper functions for KYC checks, fraud detection, LOOP memory, and audit logging
*/

-- Check KYC tier limits
CREATE OR REPLACE FUNCTION check_kyc_limits(
  p_user_id uuid,
  p_amount numeric,
  p_action_type text
)
RETURNS TABLE(
  allowed boolean,
  reason text,
  current_tier int,
  limit_amount numeric
)
LANGUAGE plpgsql
AS $$
DECLARE
  tier_rec record;
BEGIN
  SELECT * INTO tier_rec FROM kyc_tiers WHERE user_id = p_user_id;
  
  IF tier_rec.id IS NULL THEN
    RETURN QUERY SELECT false, 'No KYC tier found', 0, 0.00;
    RETURN;
  END IF;
  
  IF p_action_type = 'bank_withdrawal' AND NOT tier_rec.bank_withdrawal_enabled THEN
    RETURN QUERY SELECT false, 'Bank withdrawals require higher KYC tier', tier_rec.tier_level, tier_rec.transaction_limit;
    RETURN;
  END IF;
  
  IF p_amount > tier_rec.transaction_limit THEN
    RETURN QUERY SELECT false, 'Amount exceeds transaction limit', tier_rec.tier_level, tier_rec.transaction_limit;
    RETURN;
  END IF;
  
  RETURN QUERY SELECT true, 'Within limits', tier_rec.tier_level, tier_rec.transaction_limit;
END;
$$;

-- Run fraud check
CREATE OR REPLACE FUNCTION run_fraud_check(
  p_user_id uuid,
  p_transaction_id uuid,
  p_transaction_type text,
  p_amount numeric,
  p_destination text
)
RETURNS uuid
LANGUAGE plpgsql
AS $$
DECLARE
  check_id uuid;
  risk_score numeric := 0;
  risk_level text := 'low';
  check_result text := 'pass';
  requires_review boolean := false;
  flags jsonb := '[]'::jsonb;
  loop_memory record;
  destination_count int;
BEGIN
  check_id := gen_random_uuid();
  
  SELECT * INTO loop_memory FROM loop_payment_memory WHERE user_id = p_user_id;
  
  IF loop_memory.id IS NOT NULL THEN
    IF p_amount > (loop_memory.average_transaction_amount * loop_memory.anomaly_threshold) THEN
      risk_score := risk_score + 30;
      flags := flags || jsonb_build_object('type', 'large_delta', 'baseline', loop_memory.average_transaction_amount);
    END IF;
  ELSE
    risk_score := risk_score + 10;
    flags := flags || jsonb_build_object('type', 'no_baseline', 'reason', 'first_transaction');
  END IF;
  
  SELECT COUNT(*) INTO destination_count
  FROM payout_requests
  WHERE user_id = p_user_id
  AND destination_account = p_destination;
  
  IF destination_count = 0 THEN
    risk_score := risk_score + 20;
    flags := flags || jsonb_build_object('type', 'new_destination');
  END IF;
  
  IF risk_score >= 70 THEN
    risk_level := 'critical';
    check_result := 'block';
    requires_review := true;
  ELSIF risk_score >= 50 THEN
    risk_level := 'high';
    check_result := 'review';
    requires_review := true;
  ELSIF risk_score >= 30 THEN
    risk_level := 'medium';
    check_result := 'review';
  ELSE
    risk_level := 'low';
    check_result := 'pass';
  END IF;
  
  INSERT INTO fraud_checks (
    check_id,
    user_id,
    transaction_id,
    transaction_type,
    check_type,
    risk_score,
    risk_level,
    flags,
    check_result,
    blocked,
    requires_manual_review
  )
  VALUES (
    'FC-' || to_char(now(), 'YYYYMMDD') || '-' || substring(gen_random_uuid()::text, 1, 8),
    p_user_id,
    p_transaction_id,
    p_transaction_type,
    'comprehensive',
    risk_score,
    risk_level,
    flags,
    check_result,
    check_result = 'block',
    requires_review
  )
  RETURNING id INTO check_id;
  
  RETURN check_id;
END;
$$;

-- Create chargeback reserve
CREATE OR REPLACE FUNCTION create_chargeback_reserve(
  p_user_id uuid,
  p_transaction_id uuid,
  p_amount numeric,
  p_currency text,
  p_reserve_percentage numeric DEFAULT 10.00,
  p_hold_days int DEFAULT 30
)
RETURNS uuid
LANGUAGE plpgsql
AS $$
DECLARE
  reserve_id uuid;
  reserve_amount numeric;
BEGIN
  reserve_amount := p_amount * (p_reserve_percentage / 100);
  
  INSERT INTO chargeback_reserves (
    user_id,
    transaction_id,
    reserve_amount,
    reserve_percentage,
    currency,
    status,
    hold_until,
    release_window_days
  )
  VALUES (
    p_user_id,
    p_transaction_id,
    reserve_amount,
    p_reserve_percentage,
    p_currency,
    'held',
    now() + (p_hold_days || ' days')::interval,
    p_hold_days
  )
  RETURNING id INTO reserve_id;
  
  RETURN reserve_id;
END;
$$;

-- Release chargeback reserve
CREATE OR REPLACE FUNCTION release_chargeback_reserve(p_reserve_id uuid)
RETURNS boolean
LANGUAGE plpgsql
AS $$
DECLARE
  reserve_rec record;
BEGIN
  SELECT * INTO reserve_rec FROM chargeback_reserves WHERE id = p_reserve_id AND status = 'held';
  
  IF reserve_rec.id IS NULL THEN
    RETURN false;
  END IF;
  
  IF now() < reserve_rec.hold_until THEN
    RETURN false;
  END IF;
  
  UPDATE chargeback_reserves
  SET 
    status = 'released',
    released_at = now(),
    released_amount = reserve_amount
  WHERE id = p_reserve_id;
  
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
    reserve_rec.reserve_amount,
    reserve_rec.currency,
    'Chargeback reserve released',
    p_reserve_id::text,
    'chargeback_reserve',
    now()
  FROM wallet_accounts w
  WHERE w.user_id = reserve_rec.user_id;
  
  UPDATE wallet_accounts
  SET 
    available_balance_usd = available_balance_usd + reserve_rec.reserve_amount,
    updated_at = now()
  WHERE user_id = reserve_rec.user_id;
  
  RETURN true;
END;
$$;

-- Batch release expired reserves
CREATE OR REPLACE FUNCTION batch_release_expired_reserves()
RETURNS int
LANGUAGE plpgsql
AS $$
DECLARE
  released_count int := 0;
  reserve_rec record;
BEGIN
  FOR reserve_rec IN 
    SELECT id FROM chargeback_reserves
    WHERE status = 'held'
    AND hold_until <= now()
    ORDER BY hold_until ASC
    LIMIT 100
  LOOP
    IF release_chargeback_reserve(reserve_rec.id) THEN
      released_count := released_count + 1;
    END IF;
  END LOOP;
  
  RETURN released_count;
END;
$$;

-- Update LOOP payment memory
CREATE OR REPLACE FUNCTION update_loop_payment_memory(p_user_id uuid)
RETURNS void
LANGUAGE plpgsql
AS $$
DECLARE
  memory_rec record;
  avg_amount numeric;
  med_amount numeric;
  avg_agent_cut numeric;
  avg_collab_count numeric;
BEGIN
  SELECT 
    AVG(net_amount)::numeric(12,2) as average_amount,
    percentile_cont(0.5) WITHIN GROUP (ORDER BY net_amount)::numeric(12,2) as median_amount,
    AVG(
      CASE 
        WHEN split_method = 'percentage' THEN 
          (SELECT AVG(share_percentage) FROM payout_splits WHERE payout_request_id = pr.id AND participant_role = 'agent')
        ELSE NULL
      END
    )::numeric(5,2) as avg_agent_cut,
    AVG(
      (SELECT COUNT(*) FROM payout_splits WHERE payout_request_id = pr.id)
    )::int as avg_collab_count
  INTO avg_amount, med_amount, avg_agent_cut, avg_collab_count
  FROM payout_requests pr
  WHERE pr.user_id = p_user_id
  AND pr.created_at > now() - interval '90 days';
  
  INSERT INTO loop_payment_memory (
    user_id,
    average_transaction_amount,
    median_transaction_amount,
    typical_agent_cut_percentage,
    typical_collaborator_count,
    last_analyzed_at
  )
  VALUES (
    p_user_id,
    avg_amount,
    med_amount,
    avg_agent_cut,
    avg_collab_count,
    now()
  )
  ON CONFLICT (user_id)
  DO UPDATE SET
    average_transaction_amount = EXCLUDED.average_transaction_amount,
    median_transaction_amount = EXCLUDED.median_transaction_amount,
    typical_agent_cut_percentage = EXCLUDED.typical_agent_cut_percentage,
    typical_collaborator_count = EXCLUDED.typical_collaborator_count,
    last_analyzed_at = EXCLUDED.last_analyzed_at,
    updated_at = now();
END;
$$;

-- Get LOOP smart suggestions
CREATE OR REPLACE FUNCTION get_loop_split_suggestions(p_user_id uuid)
RETURNS TABLE(
  suggestion_type text,
  suggestion_text text,
  split_ratio jsonb,
  confidence numeric
)
LANGUAGE plpgsql
AS $$
DECLARE
  memory_rec record;
BEGIN
  SELECT * INTO memory_rec FROM loop_payment_memory WHERE user_id = p_user_id;
  
  IF memory_rec.id IS NOT NULL AND memory_rec.pattern_confidence > 60 THEN
    RETURN QUERY SELECT
      'usual_split'::text,
      format('Use your usual split (%s/%s)?', 
        (memory_rec.usual_split_ratios->>'origin')::numeric,
        (memory_rec.usual_split_ratios->>'collaborator')::numeric
      ),
      memory_rec.usual_split_ratios,
      memory_rec.pattern_confidence;
    
    IF array_length(memory_rec.peak_activity_days, 1) > 0 THEN
      RETURN QUERY SELECT
        'timing'::text,
        'You typically process payouts on ' || array_to_string(memory_rec.peak_activity_days, ', '),
        '{}'::jsonb,
        memory_rec.pattern_confidence;
    END IF;
  END IF;
  
  RETURN;
END;
$$;

-- Detect anomalies
CREATE OR REPLACE FUNCTION detect_payment_anomaly(
  p_user_id uuid,
  p_amount numeric,
  p_split_percentage numeric DEFAULT NULL
)
RETURNS TABLE(
  is_anomaly boolean,
  anomaly_type text,
  baseline_value numeric,
  current_value numeric,
  deviation_percentage numeric,
  nudge_message text
)
LANGUAGE plpgsql
AS $$
DECLARE
  memory_rec record;
  deviation numeric;
BEGIN
  SELECT * INTO memory_rec FROM loop_payment_memory WHERE user_id = p_user_id;
  
  IF memory_rec.id IS NULL THEN
    RETURN QUERY SELECT false, null::text, null::numeric, null::numeric, null::numeric, null::text;
    RETURN;
  END IF;
  
  IF p_amount > (memory_rec.average_transaction_amount * memory_rec.anomaly_threshold) THEN
    deviation := ((p_amount - memory_rec.average_transaction_amount) / memory_rec.average_transaction_amount) * 100;
    RETURN QUERY SELECT
      true,
      'high_amount'::text,
      memory_rec.average_transaction_amount,
      p_amount,
      deviation,
      format('This is %.0f%% higher than your usual $%.2f. Are you sure?', deviation, memory_rec.average_transaction_amount);
  END IF;
  
  IF p_split_percentage IS NOT NULL AND memory_rec.typical_agent_cut_percentage IS NOT NULL THEN
    IF p_split_percentage > (memory_rec.typical_agent_cut_percentage * 1.5) THEN
      deviation := ((p_split_percentage - memory_rec.typical_agent_cut_percentage) / memory_rec.typical_agent_cut_percentage) * 100;
      RETURN QUERY SELECT
        true,
        'high_agent_cut'::text,
        memory_rec.typical_agent_cut_percentage,
        p_split_percentage,
        deviation,
        format('Agent cut is %.0f%% (usual: %.0f%%). Confirm?', p_split_percentage, memory_rec.typical_agent_cut_percentage);
    END IF;
  END IF;
  
  RETURN;
END;
$$;

-- Audit log helper
CREATE OR REPLACE FUNCTION log_wallet_action(
  p_user_id uuid,
  p_entity_type text,
  p_entity_id uuid,
  p_action text,
  p_action_category text,
  p_previous_state jsonb DEFAULT NULL,
  p_new_state jsonb DEFAULT NULL,
  p_triggered_by text DEFAULT 'user',
  p_triggered_by_user_id uuid DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
AS $$
DECLARE
  log_id uuid;
  log_number text;
  changes jsonb;
BEGIN
  log_number := 'LOG-' || to_char(now(), 'YYYYMMDD-HH24MISS') || '-' || substring(gen_random_uuid()::text, 1, 8);
  
  IF p_previous_state IS NOT NULL AND p_new_state IS NOT NULL THEN
    changes := jsonb_build_object(
      'changed_fields', (
        SELECT jsonb_object_agg(key, value)
        FROM jsonb_each(p_new_state)
        WHERE value IS DISTINCT FROM p_previous_state->key
      )
    );
  ELSE
    changes := '{}'::jsonb;
  END IF;
  
  INSERT INTO wallet_audit_log (
    log_id,
    user_id,
    entity_type,
    entity_id,
    action,
    action_category,
    previous_state,
    new_state,
    changes,
    triggered_by,
    triggered_by_user_id
  )
  VALUES (
    log_number,
    p_user_id,
    p_entity_type,
    p_entity_id,
    p_action,
    p_action_category,
    p_previous_state,
    p_new_state,
    changes,
    p_triggered_by,
    COALESCE(p_triggered_by_user_id, p_user_id)
  )
  RETURNING id INTO log_id;
  
  RETURN log_id;
END;
$$;

-- Emit smart contract event
CREATE OR REPLACE FUNCTION emit_contract_event(
  p_contract_id uuid,
  p_event_type text,
  p_event_data jsonb DEFAULT '{}',
  p_from_address text DEFAULT NULL,
  p_to_address text DEFAULT NULL,
  p_amount numeric DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
AS $$
DECLARE
  event_id uuid;
BEGIN
  INSERT INTO smart_contract_events (
    contract_id,
    event_type,
    event_data,
    from_address,
    to_address,
    amount
  )
  VALUES (
    p_contract_id,
    p_event_type,
    p_event_data,
    p_from_address,
    p_to_address,
    p_amount
  )
  RETURNING id INTO event_id;
  
  UPDATE escrow_smart_contracts
  SET 
    events_emitted = events_emitted || jsonb_build_object(
      'event_id', event_id,
      'event_type', p_event_type,
      'emitted_at', now()
    ),
    updated_at = now()
  WHERE id = p_contract_id;
  
  RETURN event_id;
END;
$$;
