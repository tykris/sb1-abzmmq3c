/*
  # Face Pin™ PARA™ Automation System

  ## Overview
  Intelligent automation for Face Pin consent management, approval workflows, and monetization optimization using PARA™ (Projects, Areas, Resources, Archives) methodology.

  ## New Tables

  ### 1. PARA™ Rules (`face_pin_para_rules`)
  User-defined automation rules for consent and approval workflows
  - Auto-approve rules by relationship tier
  - Category and region-based automation
  - Rate and pricing rules

  ### 2. PARA™ Rule Actions (`face_pin_para_actions`)
  Specific actions taken by automation rules
  - Approval decisions
  - Rate adjustments
  - Notification preferences

  ### 3. PARA™ Bundles (`face_pin_para_bundles`)
  Pre-configured automation packages
  - 1-click setup for common scenarios
  - Best practice templates
  - Smart defaults

  ### 4. PARA™ Suggestions (`face_pin_para_suggestions`)
  AI-powered automation recommendations
  - Context-aware suggestions
  - Performance optimization
  - Risk mitigation

  ### 5. Escrow Management (`face_pin_escrow_payments`)
  Automated payment escrow for dispute protection
  - Auto-release on no-dispute period
  - Dispute-triggered holds
  - Multi-party settlements

  ## Features
  - Relationship-based auto-approval (Clique+, followers, public)
  - Category-specific rules (beauty, fashion, travel, etc.)
  - Geographic pricing tiers
  - Automatic dispute handling
  - Smart notification throttling
*/

-- =====================================================
-- PARA™ RULES
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_para_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Owner
  user_id uuid NOT NULL,
  face_pin_id uuid NOT NULL,
  
  -- Rule metadata
  rule_name text NOT NULL,
  rule_description text,
  is_active boolean NOT NULL DEFAULT true,
  priority int NOT NULL DEFAULT 0,
  -- Higher priority rules evaluated first
  
  -- Trigger conditions
  applies_to_relationship text[] NOT NULL DEFAULT '{}',
  -- Example: ["clique_plus", "followers", "public"]
  
  applies_to_categories text[] NOT NULL DEFAULT '{}',
  -- Example: ["beauty", "fashion", "travel"]
  
  applies_to_regions text[] NOT NULL DEFAULT '{}',
  -- Example: ["north_america", "europe", "global"]
  
  applies_to_use_types text[] NOT NULL DEFAULT '{}',
  -- Example: ["organic", "commercial", "licensing"]
  
  -- Conditions (all must be true)
  min_follower_count int,
  min_engagement_rate decimal(5,2),
  verified_account_only boolean NOT NULL DEFAULT false,
  brand_tier_required text,
  -- Example: "premium", "enterprise"
  
  -- Actions
  auto_action text NOT NULL CHECK (auto_action IN (
    'auto_approve',
    'require_review',
    'auto_reject',
    'escalate',
    'apply_terms'
  )),
  
  -- Terms to apply (if auto_action = 'apply_terms')
  apply_pricing_tier text,
  apply_rate_usd decimal(10,2),
  apply_usage_limit int,
  apply_duration_days int,
  
  -- Notification settings
  notify_on_approval boolean NOT NULL DEFAULT false,
  notify_on_rejection boolean NOT NULL DEFAULT true,
  notify_on_review boolean NOT NULL DEFAULT true,
  
  -- Performance tracking
  times_triggered int NOT NULL DEFAULT 0,
  times_auto_approved int NOT NULL DEFAULT 0,
  times_auto_rejected int NOT NULL DEFAULT 0,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  last_triggered_at timestamptz
);

ALTER TABLE face_pin_para_rules ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their PARA rules"
  ON face_pin_para_rules
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- PARA™ RULE ACTIONS (Log)
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_para_actions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Rule reference
  rule_id uuid NOT NULL REFERENCES face_pin_para_rules(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  
  -- Request context
  request_id uuid NOT NULL,
  -- Reference to the consent/approval request that triggered this
  
  requester_user_id uuid,
  requester_relationship text,
  
  -- Action taken
  action text NOT NULL CHECK (action IN (
    'auto_approved',
    'auto_rejected',
    'sent_for_review',
    'escalated',
    'terms_applied'
  )),
  
  -- Applied terms (if any)
  applied_terms jsonb,
  -- Example: {"rate_usd": 500, "duration_days": 30, "usage_limit": 5}
  
  -- Results
  approval_granted boolean,
  rejection_reason text,
  
  -- Notification
  notification_sent boolean NOT NULL DEFAULT false,
  notification_sent_at timestamptz,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_para_actions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their PARA actions"
  ON face_pin_para_actions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- PARA™ BUNDLES (1-Click Presets)
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_para_bundles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Bundle metadata
  bundle_name text NOT NULL UNIQUE,
  bundle_description text NOT NULL,
  category text NOT NULL,
  -- Example: "creator_friendly", "brand_optimized", "privacy_first", "max_revenue"
  
  is_recommended boolean NOT NULL DEFAULT false,
  popularity_score int NOT NULL DEFAULT 0,
  
  -- Bundle configuration
  rules_config jsonb NOT NULL,
  -- Array of rule templates to create
  
  consent_defaults jsonb NOT NULL,
  -- Default consent scopes
  
  notification_settings jsonb NOT NULL,
  -- Default notification preferences
  
  pricing_recommendations jsonb,
  -- Suggested pricing tiers
  
  -- User adoption
  times_activated int NOT NULL DEFAULT 0,
  active_users_count int NOT NULL DEFAULT 0,
  
  -- Performance metrics
  avg_approval_rate decimal(5,2),
  avg_revenue_per_user_usd decimal(10,2),
  user_satisfaction_score decimal(3,2),
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_para_bundles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view bundles"
  ON face_pin_para_bundles
  FOR SELECT
  TO authenticated
  USING (true);

-- User bundle activations
CREATE TABLE IF NOT EXISTS face_pin_user_bundle_activations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  user_id uuid NOT NULL,
  bundle_id uuid NOT NULL REFERENCES face_pin_para_bundles(id),
  
  activated_at timestamptz NOT NULL DEFAULT now(),
  is_active boolean NOT NULL DEFAULT true,
  
  -- Customizations
  customized_rules jsonb,
  
  -- Performance
  total_approvals int NOT NULL DEFAULT 0,
  total_rejections int NOT NULL DEFAULT 0,
  total_revenue_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  UNIQUE(user_id, bundle_id)
);

ALTER TABLE face_pin_user_bundle_activations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their bundle activations"
  ON face_pin_user_bundle_activations
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- PARA™ SUGGESTIONS
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_para_suggestions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Target user
  user_id uuid NOT NULL,
  face_pin_id uuid NOT NULL,
  
  -- Suggestion type
  suggestion_type text NOT NULL CHECK (suggestion_type IN (
    'rule_optimization',
    'pricing_adjustment',
    'consent_expansion',
    'bundle_recommendation',
    'dispute_prevention',
    'revenue_opportunity'
  )),
  
  -- Suggestion details
  title text NOT NULL,
  description text NOT NULL,
  
  -- AI reasoning
  reasoning text,
  confidence_score decimal(3,2) CHECK (confidence_score >= 0 AND confidence_score <= 1),
  
  -- Suggested action
  suggested_changes jsonb NOT NULL,
  -- Example: {"add_rule": {...}, "adjust_rate": 750, "enable_categories": ["beauty", "wellness"]}
  
  -- Impact prediction
  predicted_approval_rate_change decimal(5,2),
  predicted_revenue_change_usd decimal(10,2),
  predicted_risk_reduction decimal(3,2),
  
  -- User response
  status text NOT NULL DEFAULT 'pending' CHECK (status IN (
    'pending',
    'viewed',
    'accepted',
    'rejected',
    'dismissed'
  )),
  
  user_response_at timestamptz,
  user_feedback text,
  
  -- Effectiveness tracking (if accepted)
  actual_approval_rate_change decimal(5,2),
  actual_revenue_change_usd decimal(10,2),
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz
);

ALTER TABLE face_pin_para_suggestions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their suggestions"
  ON face_pin_para_suggestions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their suggestions"
  ON face_pin_para_suggestions
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- ESCROW MANAGEMENT
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_escrow_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Transaction details
  transaction_id uuid NOT NULL UNIQUE,
  contract_id uuid,
  
  -- Parties
  payer_id uuid NOT NULL,
  payee_face_pin_ids uuid[] NOT NULL,
  -- Multiple Face Pins may be paid from single escrow
  
  -- Amount
  total_amount_usd decimal(10,2) NOT NULL CHECK (total_amount_usd > 0),
  platform_share_usd decimal(10,2) NOT NULL,
  creator_pool_usd decimal(10,2) NOT NULL,
  
  -- Escrow settings
  escrow_duration_days int NOT NULL DEFAULT 7,
  auto_release_date timestamptz NOT NULL,
  
  requires_manual_approval boolean NOT NULL DEFAULT false,
  approval_threshold text NOT NULL DEFAULT 'no_dispute' 
    CHECK (approval_threshold IN ('no_dispute', 'mutual_confirm', 'platform_review')),
  
  -- Status
  status text NOT NULL DEFAULT 'escrowed' CHECK (status IN (
    'escrowed',
    'released',
    'disputed',
    'refunded',
    'settled',
    'expired'
  )),
  
  -- Dispute handling
  has_dispute boolean NOT NULL DEFAULT false,
  dispute_id uuid,
  dispute_filed_at timestamptz,
  
  -- Release conditions
  released_at timestamptz,
  release_method text CHECK (release_method IN (
    'auto_release',
    'manual_approval',
    'dispute_resolution',
    'escrow_timeout'
  )),
  
  -- Payment distribution
  distribution_completed boolean NOT NULL DEFAULT false,
  distribution_breakdown jsonb,
  -- Example: {"face_pin_1": 400, "face_pin_2": 300, "platform": 100}
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_escrow_payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their escrow payments"
  ON face_pin_escrow_payments
  FOR SELECT
  TO authenticated
  USING (
    auth.uid() = payer_id 
    OR auth.uid() = ANY(
      SELECT unnest(payee_face_pin_ids)
    )
  );

-- =====================================================
-- INDEXES
-- =====================================================

-- PARA Rules
CREATE INDEX idx_para_rules_user ON face_pin_para_rules(user_id);
CREATE INDEX idx_para_rules_active ON face_pin_para_rules(is_active, priority) WHERE is_active = true;
CREATE INDEX idx_para_rules_face_pin ON face_pin_para_rules(face_pin_id);

-- PARA Actions
CREATE INDEX idx_para_actions_rule ON face_pin_para_actions(rule_id);
CREATE INDEX idx_para_actions_user ON face_pin_para_actions(user_id);
CREATE INDEX idx_para_actions_request ON face_pin_para_actions(request_id);
CREATE INDEX idx_para_actions_created ON face_pin_para_actions(created_at);

-- PARA Bundles
CREATE INDEX idx_para_bundles_category ON face_pin_para_bundles(category);
CREATE INDEX idx_para_bundles_recommended ON face_pin_para_bundles(is_recommended) WHERE is_recommended = true;
CREATE INDEX idx_para_bundles_popularity ON face_pin_para_bundles(popularity_score DESC);

-- Bundle Activations
CREATE INDEX idx_bundle_activations_user ON face_pin_user_bundle_activations(user_id);
CREATE INDEX idx_bundle_activations_bundle ON face_pin_user_bundle_activations(bundle_id);
CREATE INDEX idx_bundle_activations_active ON face_pin_user_bundle_activations(is_active) WHERE is_active = true;

-- PARA Suggestions
CREATE INDEX idx_para_suggestions_user ON face_pin_para_suggestions(user_id);
CREATE INDEX idx_para_suggestions_status ON face_pin_para_suggestions(status);
CREATE INDEX idx_para_suggestions_type ON face_pin_para_suggestions(suggestion_type);
CREATE INDEX idx_para_suggestions_expires ON face_pin_para_suggestions(expires_at);

-- Escrow Payments
CREATE INDEX idx_escrow_payer ON face_pin_escrow_payments(payer_id);
CREATE INDEX idx_escrow_status ON face_pin_escrow_payments(status);
CREATE INDEX idx_escrow_auto_release ON face_pin_escrow_payments(auto_release_date) 
  WHERE status = 'escrowed';
CREATE INDEX idx_escrow_payees ON face_pin_escrow_payments USING gin(payee_face_pin_ids);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Evaluate PARA rules for a request
CREATE OR REPLACE FUNCTION evaluate_para_rules(
  p_user_id uuid,
  p_requester_id uuid,
  p_use_type text,
  p_category text DEFAULT NULL,
  p_region text DEFAULT NULL
)
RETURNS jsonb AS $$
DECLARE
  v_rule face_pin_para_rules;
  v_action text;
  v_terms jsonb := '{}';
BEGIN
  -- Find applicable rule (highest priority first)
  SELECT * INTO v_rule
  FROM face_pin_para_rules
  WHERE user_id = p_user_id
    AND is_active = true
    AND (applies_to_use_types = '{}' OR p_use_type = ANY(applies_to_use_types))
    AND (applies_to_categories = '{}' OR p_category = ANY(applies_to_categories))
    AND (applies_to_regions = '{}' OR p_region = ANY(applies_to_regions))
  ORDER BY priority DESC
  LIMIT 1;
  
  IF NOT FOUND THEN
    RETURN jsonb_build_object('action', 'require_review', 'rule_id', null);
  END IF;
  
  -- Update rule stats
  UPDATE face_pin_para_rules
  SET 
    times_triggered = times_triggered + 1,
    last_triggered_at = now(),
    times_auto_approved = times_auto_approved + CASE WHEN v_rule.auto_action = 'auto_approve' THEN 1 ELSE 0 END,
    times_auto_rejected = times_auto_rejected + CASE WHEN v_rule.auto_action = 'auto_reject' THEN 1 ELSE 0 END
  WHERE id = v_rule.id;
  
  -- Build terms if applicable
  IF v_rule.auto_action = 'apply_terms' THEN
    v_terms := jsonb_build_object(
      'pricing_tier', v_rule.apply_pricing_tier,
      'rate_usd', v_rule.apply_rate_usd,
      'usage_limit', v_rule.apply_usage_limit,
      'duration_days', v_rule.apply_duration_days
    );
  END IF;
  
  RETURN jsonb_build_object(
    'action', v_rule.auto_action,
    'rule_id', v_rule.id,
    'terms', v_terms,
    'notify', v_rule.notify_on_approval
  );
END;
$$ LANGUAGE plpgsql;

-- Auto-release escrow payments
CREATE OR REPLACE FUNCTION auto_release_escrow_payments()
RETURNS int AS $$
DECLARE
  v_released_count int := 0;
  v_escrow RECORD;
BEGIN
  FOR v_escrow IN 
    SELECT * FROM face_pin_escrow_payments
    WHERE status = 'escrowed'
      AND has_dispute = false
      AND auto_release_date <= now()
  LOOP
    -- Release the escrow
    UPDATE face_pin_escrow_payments
    SET 
      status = 'released',
      released_at = now(),
      release_method = 'auto_release',
      distribution_completed = true
    WHERE id = v_escrow.id;
    
    v_released_count := v_released_count + 1;
  END LOOP;
  
  RETURN v_released_count;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Update timestamps
CREATE TRIGGER update_para_rules_timestamp
  BEFORE UPDATE ON face_pin_para_rules
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_para_bundles_timestamp
  BEFORE UPDATE ON face_pin_para_bundles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_escrow_timestamp
  BEFORE UPDATE ON face_pin_escrow_payments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
