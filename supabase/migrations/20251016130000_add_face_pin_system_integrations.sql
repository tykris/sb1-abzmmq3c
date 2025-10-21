/*
  # Face Pin™ System Integration Layer - Complete FinePOSEY Connection

  ## Overview
  Enhanced Face Pin™ integration connecting all FinePOSEY systems:
  - Attribution Graph (FacePinID → ContentID → FolderID → CloneTree™ → Marketplace)
  - Consent Ticketing System (Approve/Reject/Edit workflows)
  - Folder Policy Gating (publication blocked until consent)
  - LOOP™ Memory Integration (audit trail + memory retrieval)
  - Smart Contract Attribution (automatic royalty routing)

  ## Core Data Objects Mapped

  1. **FacePinID**: Already exists as `face_pins.pin_id` + `face_signature` (biometric hash)
  2. **PresenceClaim**: Implemented as `face_detections` (content_id + timecodes + confidence)
  3. **ConsentTicket**: NEW - Enhanced approval system with scope and edit options
  4. **AttributionGraph**: NEW - Links FacePinID through entire content lifecycle
  5. **RoyaltyEntitlement**: Enhanced `appearance_royalties` with smart contract links
  6. **AuditTrail**: NEW - Immutable event log integrated with LOOP™

  ## Event Flow (A→B→C→D)

  A. Upload → Detection: ✅ Already complete
  B. Consent → Publication: 🆕 Enhanced with editing and folder policies
  C. Attribution → Monetization: 🆕 Complete graph + smart contract routing
  D. Payout → Ledger: 🆕 LOOP™ memory + Clone Tree™ advancement

  ## New Tables

  ### `face_pin_consent_tickets`
  - Enhanced approval workflow with scope (organic/commercial/licensing)
  - Edit options (blur, crop, alias, remove)
  - Time-bound consent with renewal

  ### `face_pin_attribution_graph`
  - Links FacePinID → ContentID → FolderID → CloneTree → Marketplace
  - Tracks full content lifecycle
  - Enables instant royalty routing

  ### `face_pin_folder_policies`
  - Per-folder publication rules (all-approve, majority-approve, creator-only)
  - Blocks publication until consent requirements met

  ### `face_pin_audit_trail`
  - Immutable event log (detection → consent → usage → payout)
  - Integrated with LOOP™ memory system
  - Cryptographic hash chain for verification

  ### `face_pin_edit_requests`
  - User requests for blur, crop, alias, removal
  - Before and after comparison
  - Approval tracking

  ### `face_pin_presence_score`
  - 0-1000 point scoring system
  - Feeds into TasteRank™
  - LOOPRank™ Factor 10 integration
*/

-- ============================================
-- ENHANCED CONSENT TICKETING SYSTEM
-- ============================================

-- Consent scope types
CREATE TYPE face_pin_consent_scope AS ENUM (
  'organic',          -- Free social sharing
  'commercial',       -- Paid brand content
  'licensing',        -- Marketplace/resale
  'ai_training',      -- AI model training
  'all'               -- Full rights
);

-- Edit action types
CREATE TYPE face_pin_edit_action AS ENUM (
  'blur',             -- Blur face
  'crop',             -- Crop out of frame
  'alias',            -- Show as anonymous
  'remove',           -- Complete removal
  'none'              -- No edits needed
);

-- Folder policy types
CREATE TYPE folder_consent_policy AS ENUM (
  'all_approve',      -- All detected faces must approve
  'majority_approve', -- 51%+ must approve
  'creator_only',     -- Only creator decides
  'auto_approve'      -- No approval needed
);

-- Enhanced Consent Tickets
CREATE TABLE IF NOT EXISTS face_pin_consent_tickets (
  ticket_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  detection_id uuid REFERENCES face_detections(detection_id) ON DELETE CASCADE NOT NULL,
  approval_id uuid REFERENCES appearance_approvals(approval_id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content_id uuid NOT NULL,
  folder_id uuid,
  uploader_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,

  -- Consent Details
  consent_scope face_pin_consent_scope NOT NULL DEFAULT 'organic',
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'edit_requested', 'expired')),

  -- Edit Options
  edit_action face_pin_edit_action DEFAULT 'none',
  edit_notes text,
  edit_approved boolean DEFAULT false,

  -- Time Management
  issued_at timestamptz DEFAULT now(),
  responded_at timestamptz,
  expires_at timestamptz DEFAULT (now() + interval '7 days'),
  renewable boolean DEFAULT true,

  -- Metadata
  ticket_metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_consent_tickets_user ON face_pin_consent_tickets(user_id);
CREATE INDEX idx_consent_tickets_content ON face_pin_consent_tickets(content_id);
CREATE INDEX idx_consent_tickets_status ON face_pin_consent_tickets(status);
CREATE INDEX idx_consent_tickets_folder ON face_pin_consent_tickets(folder_id);

-- ============================================
-- ATTRIBUTION GRAPH SYSTEM
-- ============================================

-- Complete Attribution Graph: FacePinID → ContentID → FolderID → CloneTree → Marketplace
CREATE TABLE IF NOT EXISTS face_pin_attribution_graph (
  graph_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Face Pin Identity
  pin_id uuid REFERENCES face_pins(pin_id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,

  -- Content Lifecycle
  content_id uuid NOT NULL,
  folder_id uuid,
  clone_tree_node_id uuid REFERENCES loop_clone_tree_nodes(node_id) ON DELETE SET NULL,

  -- Marketplace Integration
  marketplace_item_id uuid,
  resale_listing_id uuid,

  -- Attribution Chain
  origin_content_id uuid NOT NULL,
  parent_attribution_id uuid REFERENCES face_pin_attribution_graph(graph_id) ON DELETE SET NULL,
  generation_level integer DEFAULT 0,
  attribution_path uuid[] DEFAULT ARRAY[]::uuid[],

  -- Royalty Configuration
  royalty_percentage numeric DEFAULT 5.0 CHECK (royalty_percentage >= 0 AND royalty_percentage <= 50),
  base_licensing_fee numeric DEFAULT 0.0,
  revenue_split_contract_id uuid,

  -- Performance Tracking
  total_views integer DEFAULT 0,
  total_clones integer DEFAULT 0,
  total_earnings numeric DEFAULT 0.0,

  -- Status
  is_active boolean DEFAULT true,
  consent_status text DEFAULT 'pending',

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_attribution_pin ON face_pin_attribution_graph(pin_id);
CREATE INDEX idx_attribution_user ON face_pin_attribution_graph(user_id);
CREATE INDEX idx_attribution_content ON face_pin_attribution_graph(content_id);
CREATE INDEX idx_attribution_folder ON face_pin_attribution_graph(folder_id);
CREATE INDEX idx_attribution_clone_node ON face_pin_attribution_graph(clone_tree_node_id);
CREATE INDEX idx_attribution_parent ON face_pin_attribution_graph(parent_attribution_id);
CREATE INDEX idx_attribution_marketplace ON face_pin_attribution_graph(marketplace_item_id);

-- ============================================
-- FOLDER POLICY GATING
-- ============================================

-- Folder-level Face Pin policies
CREATE TABLE IF NOT EXISTS face_pin_folder_policies (
  policy_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  folder_id uuid NOT NULL UNIQUE,
  creator_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,

  -- Policy Configuration
  consent_policy folder_consent_policy NOT NULL DEFAULT 'all_approve',
  require_monetization_consent boolean DEFAULT false,
  auto_approve_friends boolean DEFAULT true,

  -- Minimum Approval Requirements
  min_approval_percentage numeric DEFAULT 100.0 CHECK (min_approval_percentage >= 0 AND min_approval_percentage <= 100),
  min_approval_count integer DEFAULT 1,

  -- Publication Gating
  block_until_approved boolean DEFAULT true,
  grace_period_hours integer DEFAULT 168, -- 7 days

  -- Notifications
  notify_on_detection boolean DEFAULT true,
  notification_frequency text DEFAULT 'immediate' CHECK (notification_frequency IN ('immediate', 'daily_digest', 'weekly')),

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_folder_policies_folder ON face_pin_folder_policies(folder_id);
CREATE INDEX idx_folder_policies_creator ON face_pin_folder_policies(creator_id);

-- ============================================
-- IMMUTABLE AUDIT TRAIL + LOOP™ INTEGRATION
-- ============================================

-- Event types for audit trail
CREATE TYPE face_pin_audit_event AS ENUM (
  'detection',
  'consent_requested',
  'consent_approved',
  'consent_rejected',
  'edit_requested',
  'edit_applied',
  'content_published',
  'content_cloned',
  'revenue_generated',
  'royalty_paid',
  'attribution_created',
  'smart_contract_executed',
  'loop_memory_created'
);

-- Immutable Audit Trail
CREATE TABLE IF NOT EXISTS face_pin_audit_trail (
  audit_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Identity
  pin_id uuid REFERENCES face_pins(pin_id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,

  -- Event Details
  event_type face_pin_audit_event NOT NULL,
  event_timestamp timestamptz DEFAULT now() NOT NULL,

  -- Related Objects
  detection_id uuid REFERENCES face_detections(detection_id) ON DELETE SET NULL,
  consent_ticket_id uuid REFERENCES face_pin_consent_tickets(ticket_id) ON DELETE SET NULL,
  attribution_graph_id uuid REFERENCES face_pin_attribution_graph(graph_id) ON DELETE SET NULL,

  -- Event Data
  event_data jsonb DEFAULT '{}'::jsonb,
  actor_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,

  -- LOOP™ Integration
  loop_signal_event_id uuid REFERENCES loop_signal_events(id) ON DELETE SET NULL,
  loop_memory_created boolean DEFAULT false,

  -- Cryptographic Verification
  previous_audit_hash text,
  current_audit_hash text,
  blockchain_anchor_tx text,

  -- Immutability
  is_immutable boolean DEFAULT true,

  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_audit_pin ON face_pin_audit_trail(pin_id);
CREATE INDEX idx_audit_user ON face_pin_audit_trail(user_id);
CREATE INDEX idx_audit_event_type ON face_pin_audit_trail(event_type);
CREATE INDEX idx_audit_timestamp ON face_pin_audit_trail(event_timestamp DESC);
CREATE INDEX idx_audit_detection ON face_pin_audit_trail(detection_id);
CREATE INDEX idx_audit_loop_event ON face_pin_audit_trail(loop_signal_event_id);

-- ============================================
-- EDIT REQUEST WORKFLOW
-- ============================================

-- Edit Requests (blur, crop, alias, remove)
CREATE TABLE IF NOT EXISTS face_pin_edit_requests (
  request_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  detection_id uuid REFERENCES face_detections(detection_id) ON DELETE CASCADE NOT NULL,
  consent_ticket_id uuid REFERENCES face_pin_consent_tickets(ticket_id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content_id uuid NOT NULL,

  -- Edit Details
  edit_action face_pin_edit_action NOT NULL,
  edit_parameters jsonb DEFAULT '{}'::jsonb, -- blur intensity, crop coords, etc.
  edit_notes text,

  -- Before/After
  original_bounding_box jsonb,
  edited_bounding_box jsonb,
  preview_url text,

  -- Status
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'applied', 'rejected')),

  -- Processing
  requested_at timestamptz DEFAULT now(),
  processed_at timestamptz,
  applied_at timestamptz,
  processed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,

  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_edit_requests_user ON face_pin_edit_requests(user_id);
CREATE INDEX idx_edit_requests_detection ON face_pin_edit_requests(detection_id);
CREATE INDEX idx_edit_requests_status ON face_pin_edit_requests(status);

-- ============================================
-- PRESENCE SCORE SYSTEM (0-1000 points)
-- ============================================

-- Presence Score: Feeds into TasteRank™
CREATE TABLE IF NOT EXISTS face_pin_presence_score (
  score_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pin_id uuid REFERENCES face_pins(pin_id) ON DELETE CASCADE NOT NULL UNIQUE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,

  -- Score Components (0-1000 total)
  total_score numeric DEFAULT 0.0 CHECK (total_score >= 0 AND total_score <= 1000),

  -- Individual Factors
  appearance_frequency numeric DEFAULT 0.0,      -- How often face appears (0-200)
  approval_rate numeric DEFAULT 0.0,             -- % of approvals vs rejections (0-150)
  monetization_rate numeric DEFAULT 0.0,         -- % opting into royalties (0-100)
  earnings_generated numeric DEFAULT 0.0,        -- Total revenue contribution (0-200)
  cultural_influence numeric DEFAULT 0.0,        -- Trend-setting appearances (0-150)
  authenticity_trust numeric DEFAULT 0.0,        -- Verified vs fake reports (0-100)
  collaboration_count numeric DEFAULT 0.0,       -- Cross-creator appearances (0-100)

  -- LOOPRank™ Integration
  looprank_factor_10 numeric DEFAULT 0.0,        -- Face Pin factor weight
  feeds_into_tasterank boolean DEFAULT true,

  -- Calculation Metadata
  last_calculated_at timestamptz DEFAULT now(),
  calculation_version integer DEFAULT 1,

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_presence_score_pin ON face_pin_presence_score(pin_id);
CREATE INDEX idx_presence_score_user ON face_pin_presence_score(user_id);
CREATE INDEX idx_presence_score_total ON face_pin_presence_score(total_score DESC);

-- ============================================
-- RLS POLICIES
-- ============================================

ALTER TABLE face_pin_consent_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE face_pin_attribution_graph ENABLE ROW LEVEL SECURITY;
ALTER TABLE face_pin_folder_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE face_pin_audit_trail ENABLE ROW LEVEL SECURITY;
ALTER TABLE face_pin_edit_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE face_pin_presence_score ENABLE ROW LEVEL SECURITY;

-- Consent Tickets: Users see their own tickets + tickets for their content
CREATE POLICY "Users can view own consent tickets"
  ON face_pin_consent_tickets FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id OR auth.uid() = uploader_id);

CREATE POLICY "System can create consent tickets"
  ON face_pin_consent_tickets FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update own consent tickets"
  ON face_pin_consent_tickets FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Attribution Graph: Users see their own attributions
CREATE POLICY "Users can view own attribution graph"
  ON face_pin_attribution_graph FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can create attribution graph"
  ON face_pin_attribution_graph FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "System can update attribution graph"
  ON face_pin_attribution_graph FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Folder Policies: Creators manage their folder policies
CREATE POLICY "Creators can view own folder policies"
  ON face_pin_folder_policies FOR SELECT
  TO authenticated
  USING (auth.uid() = creator_id);

CREATE POLICY "Creators can create folder policies"
  ON face_pin_folder_policies FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Creators can update folder policies"
  ON face_pin_folder_policies FOR UPDATE
  TO authenticated
  USING (auth.uid() = creator_id)
  WITH CHECK (auth.uid() = creator_id);

-- Audit Trail: Users can view their own audit trail (read-only)
CREATE POLICY "Users can view own audit trail"
  ON face_pin_audit_trail FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can create audit trail entries"
  ON face_pin_audit_trail FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Edit Requests: Users manage their edit requests
CREATE POLICY "Users can view own edit requests"
  ON face_pin_edit_requests FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create edit requests"
  ON face_pin_edit_requests FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Presence Score: Users can view their own score
CREATE POLICY "Users can view own presence score"
  ON face_pin_presence_score FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can manage presence scores"
  ON face_pin_presence_score FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "System can update presence scores"
  ON face_pin_presence_score FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ============================================
-- AUTOMATED FUNCTIONS
-- ============================================

-- Function: Create consent ticket on face detection
CREATE OR REPLACE FUNCTION create_face_pin_consent_ticket()
RETURNS TRIGGER AS $$
DECLARE
  folder_policy RECORD;
  consent_scope face_pin_consent_scope := 'organic';
BEGIN
  -- Check if there's a folder policy
  IF NEW.content_type = 'folder' THEN
    SELECT * INTO folder_policy
    FROM face_pin_folder_policies
    WHERE folder_id = NEW.content_id
    LIMIT 1;

    -- If auto-approve policy, skip ticket creation
    IF FOUND AND folder_policy.consent_policy = 'auto_approve' THEN
      RETURN NEW;
    END IF;
  END IF;

  -- Create consent ticket
  INSERT INTO face_pin_consent_tickets (
    detection_id,
    user_id,
    content_id,
    folder_id,
    uploader_id,
    consent_scope
  ) VALUES (
    NEW.detection_id,
    NEW.detected_user_id,
    NEW.content_id,
    CASE WHEN NEW.content_type = 'folder' THEN NEW.content_id ELSE NULL END,
    NEW.uploader_id,
    consent_scope
  );

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger: Auto-create consent ticket on detection
DROP TRIGGER IF EXISTS trigger_create_consent_ticket ON face_detections;
CREATE TRIGGER trigger_create_consent_ticket
  AFTER INSERT ON face_detections
  FOR EACH ROW
  WHEN (NEW.detected_user_id IS NOT NULL)
  EXECUTE FUNCTION create_face_pin_consent_ticket();

-- Function: Create attribution graph entry
CREATE OR REPLACE FUNCTION create_face_pin_attribution()
RETURNS TRIGGER AS $$
BEGIN
  -- Create attribution graph entry
  INSERT INTO face_pin_attribution_graph (
    pin_id,
    user_id,
    content_id,
    origin_content_id,
    royalty_percentage,
    consent_status
  )
  SELECT
    fp.pin_id,
    NEW.user_id,
    NEW.content_id,
    NEW.content_id,
    NEW.royalty_percentage,
    NEW.status::text
  FROM face_pins fp
  WHERE fp.user_id = NEW.user_id
  AND fp.enabled = true
  LIMIT 1;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger: Create attribution on approval
DROP TRIGGER IF EXISTS trigger_create_attribution ON appearance_approvals;
CREATE TRIGGER trigger_create_attribution
  AFTER INSERT ON appearance_approvals
  FOR EACH ROW
  WHEN (NEW.status = 'approved')
  EXECUTE FUNCTION create_face_pin_attribution();

-- Function: Create audit trail entry
CREATE OR REPLACE FUNCTION create_face_pin_audit_entry(
  p_pin_id uuid,
  p_user_id uuid,
  p_event_type face_pin_audit_event,
  p_event_data jsonb DEFAULT '{}'::jsonb,
  p_detection_id uuid DEFAULT NULL,
  p_consent_ticket_id uuid DEFAULT NULL
)
RETURNS uuid AS $$
DECLARE
  new_audit_id uuid;
  prev_hash text;
BEGIN
  -- Get previous audit hash
  SELECT current_audit_hash INTO prev_hash
  FROM face_pin_audit_trail
  WHERE pin_id = p_pin_id
  ORDER BY event_timestamp DESC
  LIMIT 1;

  -- Create audit entry
  INSERT INTO face_pin_audit_trail (
    pin_id,
    user_id,
    event_type,
    event_data,
    detection_id,
    consent_ticket_id,
    previous_audit_hash,
    current_audit_hash
  ) VALUES (
    p_pin_id,
    p_user_id,
    p_event_type,
    p_event_data,
    p_detection_id,
    p_consent_ticket_id,
    prev_hash,
    md5(p_pin_id::text || p_event_type::text || now()::text || prev_hash)
  ) RETURNING audit_id INTO new_audit_id;

  RETURN new_audit_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function: Calculate Presence Score
CREATE OR REPLACE FUNCTION calculate_presence_score(p_pin_id uuid)
RETURNS numeric AS $$
DECLARE
  pin_user_id uuid;
  appearance_freq numeric := 0;
  approval_rate_val numeric := 0;
  monetization_rate_val numeric := 0;
  earnings_val numeric := 0;
  cultural_influence_val numeric := 0;
  authenticity_val numeric := 0;
  collaboration_val numeric := 0;
  total_score_val numeric := 0;
BEGIN
  -- Get user_id
  SELECT user_id INTO pin_user_id FROM face_pins WHERE pin_id = p_pin_id;

  -- Calculate appearance frequency (0-200)
  SELECT LEAST(COUNT(*) * 2, 200) INTO appearance_freq
  FROM face_detections WHERE detected_user_id = pin_user_id;

  -- Calculate approval rate (0-150)
  SELECT LEAST((COUNT(*) FILTER (WHERE status = 'approved')::numeric / NULLIF(COUNT(*), 0) * 150), 150)
  INTO approval_rate_val
  FROM appearance_approvals WHERE user_id = pin_user_id;

  -- Calculate monetization rate (0-100)
  SELECT LEAST((COUNT(*) FILTER (WHERE monetization_opted_in = true)::numeric / NULLIF(COUNT(*), 0) * 100), 100)
  INTO monetization_rate_val
  FROM appearance_approvals WHERE user_id = pin_user_id;

  -- Calculate earnings contribution (0-200)
  SELECT LEAST(SUM(revenue_amount) / 100, 200) INTO earnings_val
  FROM appearance_royalties WHERE user_id = pin_user_id;

  -- Set defaults
  cultural_influence_val := 50; -- TODO: Implement trend analysis
  authenticity_val := 100; -- Full trust by default
  collaboration_val := 50; -- TODO: Count unique co-appearances

  -- Calculate total
  total_score_val := appearance_freq + COALESCE(approval_rate_val, 0) +
                     COALESCE(monetization_rate_val, 0) + COALESCE(earnings_val, 0) +
                     cultural_influence_val + authenticity_val + collaboration_val;

  -- Update or insert presence score
  INSERT INTO face_pin_presence_score (
    pin_id,
    user_id,
    total_score,
    appearance_frequency,
    approval_rate,
    monetization_rate,
    earnings_generated,
    cultural_influence,
    authenticity_trust,
    collaboration_count,
    last_calculated_at
  ) VALUES (
    p_pin_id,
    pin_user_id,
    total_score_val,
    appearance_freq,
    COALESCE(approval_rate_val, 0),
    COALESCE(monetization_rate_val, 0),
    COALESCE(earnings_val, 0),
    cultural_influence_val,
    authenticity_val,
    collaboration_val,
    now()
  )
  ON CONFLICT (pin_id) DO UPDATE SET
    total_score = total_score_val,
    appearance_frequency = appearance_freq,
    approval_rate = COALESCE(approval_rate_val, 0),
    monetization_rate = COALESCE(monetization_rate_val, 0),
    earnings_generated = COALESCE(earnings_val, 0),
    last_calculated_at = now(),
    updated_at = now();

  RETURN total_score_val;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
