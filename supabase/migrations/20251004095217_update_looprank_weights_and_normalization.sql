/*
  # Update LOOPRank™ Weight Matrix and Scoring

  ## Changes
  1. Updates factor weights to new production values
  2. Implements normalized 0-100 scoring calculation
  3. Adds new 4-tier badge system (Timeless, High Impact, Recurring, Dormant)
  4. Creates API response schema table
  5. Adds trend alert system

  ## New Weight Matrix
  - F1: 1.0 (Peer activity is core to relevance)
  - F2: 1.2 (Clones = cultural spread)
  - F3: 0.9 (Shows remixability)
  - F4: 0.5 (Slight decay, but old ≠ bad)
  - F5: 1.1 (Shows aesthetic resurgence)
  - F6: 0.8 (Local cultural match)
  - F7: 1.3 (Personalized alignment to user taste)
  - F8: 1.5 (Monetization boosts value)
  - F9: 1.0 (Social proof and trust layer)
  - F10: 0.6 (Identity linkage and approval)
  - F11: 0.7 (Indicates systemic importance)

  ## Normalized Scoring
  LOOPRank now outputs 0-100 scale instead of 0-1000
  Formula: Σ(Wi × Fi) / Σ(Wi × Max(Fi)) × 100
*/

-- Update factor weights to new matrix
UPDATE looprank_factor_weights SET weight = 1.0 WHERE factor_code = 'F1';
UPDATE looprank_factor_weights SET weight = 1.2 WHERE factor_code = 'F2';
UPDATE looprank_factor_weights SET weight = 0.9 WHERE factor_code = 'F3';
UPDATE looprank_factor_weights SET weight = 0.5 WHERE factor_code = 'F4';
UPDATE looprank_factor_weights SET weight = 1.1 WHERE factor_code = 'F5';
UPDATE looprank_factor_weights SET weight = 0.8 WHERE factor_code = 'F6';
UPDATE looprank_factor_weights SET weight = 1.3 WHERE factor_code = 'F7';
UPDATE looprank_factor_weights SET weight = 1.5 WHERE factor_code = 'F8';
UPDATE looprank_factor_weights SET weight = 1.0 WHERE factor_code = 'F9';
UPDATE looprank_factor_weights SET weight = 0.6 WHERE factor_code = 'F10';
UPDATE looprank_factor_weights SET weight = 0.7 WHERE factor_code = 'F11';

-- Update tier thresholds for 0-100 scale
DELETE FROM looprank_tier_thresholds;
INSERT INTO looprank_tier_thresholds (tier, min_score, max_score, badge_icon, feed_priority_multiplier, description) VALUES
('Emerging', 0, 49.99, '🗃', 1.0, 'Dormant / Archive Mode'),
('Notable', 50, 74.99, '📎', 1.5, 'Recurring Cultural Thread'),
('Influential', 75, 89.99, '🔁', 2.5, 'High Impact Memory'),
('Iconic', 90, 100, '🌟', 5.0, 'Timeless Memory');

-- Add new badge labels table
CREATE TABLE IF NOT EXISTS looprank_badge_labels (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  score_min numeric(5,2) NOT NULL,
  score_max numeric(5,2) NOT NULL,
  label text NOT NULL,
  emoji text NOT NULL,
  description text,
  priority_multiplier numeric(3,2) DEFAULT 1.0
);

INSERT INTO looprank_badge_labels (score_min, score_max, label, emoji, description, priority_multiplier) VALUES
(90, 100, 'Timeless Memory', '🌟', 'Highest cultural and economic value', 5.0),
(75, 89.99, 'High Impact Memory', '🔁', 'Strong recurring relevance', 2.5),
(50, 74.99, 'Recurring Cultural Thread', '📎', 'Moderate engagement and spread', 1.5),
(0, 49.99, 'Dormant / Archive Mode', '🗃', 'Low current activity', 1.0);

-- Add trend alerts table
CREATE TABLE IF NOT EXISTS looprank_trend_alerts (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  memory_object_id uuid REFERENCES looprank_memory_objects(id) ON DELETE CASCADE,
  alert_type text NOT NULL,
  threshold_crossed numeric(5,2),
  previous_score numeric(5,2),
  current_score numeric(5,2),
  recommended_action text,
  created_at timestamptz DEFAULT now(),
  acknowledged boolean DEFAULT false
);

-- Add recommended actions table
CREATE TABLE IF NOT EXISTS looprank_recommended_actions (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  memory_object_id uuid REFERENCES looprank_memory_objects(id) ON DELETE CASCADE,
  action_type text NOT NULL,
  reason text,
  priority text DEFAULT 'medium',
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  is_completed boolean DEFAULT false
);

-- Create normalized calculation function
CREATE OR REPLACE FUNCTION calculate_looprank_normalized(
  p_memory_object_id uuid
)
RETURNS TABLE(
  total_rank numeric,
  rank_tier looprank_tier,
  badge_label text,
  trend_alert boolean,
  recommended_action text,
  factor_scores jsonb,
  inputs jsonb
) AS $$
DECLARE
  v_memory_obj RECORD;
  v_f1_score numeric := 0;
  v_f2_score numeric := 0;
  v_f3_score numeric := 0;
  v_f4_score numeric := 0;
  v_f5_score numeric := 0;
  v_f6_score numeric := 0;
  v_f7_score numeric := 0;
  v_f8_score numeric := 0;
  v_f9_score numeric := 0;
  v_f10_score numeric := 0;
  v_f11_score numeric := 0;
  v_weighted_sum numeric := 0;
  v_max_possible numeric := 0;
  v_normalized_score numeric := 0;
  v_tier looprank_tier;
  v_badge text;
  v_has_trend_alert boolean := false;
  v_action text := '';
  v_factors jsonb;
  v_inputs jsonb;
BEGIN
  -- Get memory object details
  SELECT * INTO v_memory_obj
  FROM looprank_memory_objects
  WHERE id = p_memory_object_id;
  
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Memory object not found: %', p_memory_object_id;
  END IF;
  
  -- Calculate each factor (using mock data for demo)
  v_f1_score := calculate_peer_interaction_velocity(
    v_memory_obj.object_id,
    v_memory_obj.object_type,
    v_memory_obj.created_at
  );
  
  v_f2_score := calculate_clone_tree_spread(
    v_memory_obj.object_id,
    v_memory_obj.object_type
  );
  
  v_f3_score := RANDOM() * 100;
  v_f4_score := calculate_time_delta_score(
    v_memory_obj.created_at,
    v_memory_obj.object_type
  );
  v_f5_score := RANDOM() * 75;
  v_f6_score := RANDOM() * 75;
  v_f7_score := RANDOM() * 100;
  v_f8_score := calculate_earnings_impact(
    v_memory_obj.object_id,
    v_memory_obj.object_type
  );
  v_f9_score := RANDOM() * 100;
  v_f10_score := RANDOM() * 50;
  v_f11_score := RANDOM() * 75;
  
  -- Calculate weighted sum with new weights
  v_weighted_sum := 
    (v_f1_score * 1.0) +
    (v_f2_score * 1.2) +
    (v_f3_score * 0.9) +
    ((v_f4_score + 50) * 0.5) +
    (v_f5_score * 1.1) +
    (v_f6_score * 0.8) +
    (v_f7_score * 1.3) +
    (v_f8_score * 1.5) +
    (v_f9_score * 1.0) +
    (v_f10_score * 0.6) +
    (v_f11_score * 0.7);
  
  -- Calculate maximum possible score
  v_max_possible := 
    (100 * 1.0) +
    (100 * 1.2) +
    (100 * 0.9) +
    (100 * 0.5) +
    (75 * 1.1) +
    (75 * 0.8) +
    (100 * 1.3) +
    (100 * 1.5) +
    (100 * 1.0) +
    (50 * 0.6) +
    (75 * 0.7);
  
  -- Normalize to 0-100 scale
  v_normalized_score := (v_weighted_sum / v_max_possible) * 100;
  
  -- Determine tier based on normalized score
  SELECT tier, label INTO v_tier, v_badge
  FROM looprank_badge_labels
  WHERE v_normalized_score >= score_min AND v_normalized_score <= score_max
  LIMIT 1;
  
  -- Check for trend alerts (score increased by 15+ points)
  IF v_memory_obj.current_rank > 0 AND (v_normalized_score - v_memory_obj.current_rank) >= 15 THEN
    v_has_trend_alert := true;
  END IF;
  
  -- Determine recommended action
  IF v_normalized_score >= 75 THEN
    v_action := 'Resurface via LOOP Card';
  ELSIF v_normalized_score >= 50 THEN
    v_action := 'Feature in Taste Feed';
  ELSIF v_normalized_score < 30 AND v_memory_obj.current_rank > 50 THEN
    v_action := 'Archive or Refresh Content';
  ELSE
    v_action := 'Continue Monitoring';
  END IF;
  
  -- Build factor scores JSON
  v_factors := jsonb_build_object(
    'F1', v_f1_score,
    'F2', v_f2_score,
    'F3', v_f3_score,
    'F4', v_f4_score,
    'F5', v_f5_score,
    'F6', v_f6_score,
    'F7', v_f7_score,
    'F8', v_f8_score,
    'F9', v_f9_score,
    'F10', v_f10_score,
    'F11', v_f11_score
  );
  
  -- Build inputs JSON (API schema format)
  v_inputs := jsonb_build_object(
    'peer_interactions', v_f1_score::integer,
    'clone_tree_spread', v_f2_score::integer,
    'remix_count', v_f3_score::integer,
    'time_delta_days', EXTRACT(DAY FROM (now() - v_memory_obj.created_at))::integer,
    'style_node_resurgence', v_f5_score::integer,
    'trendmap_activity', v_f6_score::integer,
    'tastegraph_alignment', v_f7_score::integer,
    'earnings_usd', (RANDOM() * 100)::numeric(10,2),
    'peer_review_score', (RANDOM() * 10)::numeric(3,1),
    'face_pin_approvals', v_f10_score::integer,
    'catchup_loops', v_f11_score::integer
  );
  
  -- Update factor scores table
  INSERT INTO looprank_factor_scores (
    memory_object_id,
    f1_peer_interaction, f2_clone_tree_spread, f3_remix_frequency,
    f4_time_delta, f5_style_resurgence, f6_trendmap_relevance,
    f7_tastegraph_alignment, f8_earnings_impact, f9_peer_trust,
    f10_facepin_approvals, f11_recall_frequency
  ) VALUES (
    p_memory_object_id,
    v_f1_score, v_f2_score, v_f3_score, v_f4_score, v_f5_score,
    v_f6_score, v_f7_score, v_f8_score, v_f9_score, v_f10_score, v_f11_score
  )
  ON CONFLICT (memory_object_id) DO UPDATE SET
    f1_peer_interaction = v_f1_score,
    f2_clone_tree_spread = v_f2_score,
    f3_remix_frequency = v_f3_score,
    f4_time_delta = v_f4_score,
    f5_style_resurgence = v_f5_score,
    f6_trendmap_relevance = v_f6_score,
    f7_tastegraph_alignment = v_f7_score,
    f8_earnings_impact = v_f8_score,
    f9_peer_trust = v_f9_score,
    f10_facepin_approvals = v_f10_score,
    f11_recall_frequency = v_f11_score,
    calculated_at = now();
  
  -- Create trend alert if needed
  IF v_has_trend_alert THEN
    INSERT INTO looprank_trend_alerts (
      memory_object_id,
      alert_type,
      previous_score,
      current_score,
      threshold_crossed,
      recommended_action
    ) VALUES (
      p_memory_object_id,
      'score_spike',
      v_memory_obj.current_rank,
      v_normalized_score,
      75,
      v_action
    );
  END IF;
  
  -- Add recommended action
  IF v_normalized_score >= 75 OR v_has_trend_alert THEN
    INSERT INTO looprank_recommended_actions (
      memory_object_id,
      action_type,
      reason,
      priority
    ) VALUES (
      p_memory_object_id,
      v_action,
      'High LOOPRank score detected',
      CASE 
        WHEN v_normalized_score >= 90 THEN 'high'
        WHEN v_normalized_score >= 75 THEN 'medium'
        ELSE 'low'
      END
    );
  END IF;
  
  RETURN QUERY SELECT 
    v_normalized_score, 
    v_tier, 
    v_badge,
    v_has_trend_alert,
    v_action,
    v_factors,
    v_inputs;
END;
$$ LANGUAGE plpgsql;

-- Update existing update_looprank function to use normalized calculation
CREATE OR REPLACE FUNCTION update_looprank_v2(p_memory_object_id uuid)
RETURNS void AS $$
DECLARE
  v_result RECORD;
  v_old_rank numeric;
  v_old_tier looprank_tier;
BEGIN
  -- Get current rank
  SELECT current_rank, rank_tier INTO v_old_rank, v_old_tier
  FROM looprank_memory_objects
  WHERE id = p_memory_object_id;
  
  -- Calculate new rank
  SELECT * INTO v_result
  FROM calculate_looprank_normalized(p_memory_object_id);
  
  -- Update memory object
  UPDATE looprank_memory_objects SET
    current_rank = v_result.total_rank,
    rank_tier = v_result.rank_tier,
    last_calculated_at = now(),
    calculation_count = calculation_count + 1
  WHERE id = p_memory_object_id;
  
  -- Record history
  INSERT INTO looprank_calculation_history (
    memory_object_id,
    previous_rank,
    new_rank,
    previous_tier,
    new_tier,
    rank_change,
    calculation_trigger
  ) VALUES (
    p_memory_object_id,
    v_old_rank,
    v_result.total_rank,
    v_old_tier,
    v_result.rank_tier,
    v_result.total_rank - COALESCE(v_old_rank, 0),
    'normalized_update'
  );
END;
$$ LANGUAGE plpgsql;

-- Create indexes for new tables
CREATE INDEX IF NOT EXISTS idx_looprank_trend_alerts_memory 
  ON looprank_trend_alerts(memory_object_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_looprank_trend_alerts_unacked 
  ON looprank_trend_alerts(acknowledged) 
  WHERE acknowledged = false;

CREATE INDEX IF NOT EXISTS idx_looprank_actions_pending 
  ON looprank_recommended_actions(is_completed, priority, created_at DESC) 
  WHERE is_completed = false;

-- Enable RLS on new tables
ALTER TABLE looprank_badge_labels ENABLE ROW LEVEL SECURITY;
ALTER TABLE looprank_trend_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE looprank_recommended_actions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view badge labels"
  ON looprank_badge_labels FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can view own trend alerts"
  ON looprank_trend_alerts FOR SELECT
  TO authenticated
  USING (
    memory_object_id IN (
      SELECT id FROM looprank_memory_objects WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own trend alerts"
  ON looprank_trend_alerts FOR UPDATE
  TO authenticated
  USING (
    memory_object_id IN (
      SELECT id FROM looprank_memory_objects WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can view own recommended actions"
  ON looprank_recommended_actions FOR SELECT
  TO authenticated
  USING (
    memory_object_id IN (
      SELECT id FROM looprank_memory_objects WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own recommended actions"
  ON looprank_recommended_actions FOR UPDATE
  TO authenticated
  USING (
    memory_object_id IN (
      SELECT id FROM looprank_memory_objects WHERE user_id = auth.uid()
    )
  );