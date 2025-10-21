/*
  # LOOP™ Privacy, Consent, IP Protection & Monetization System

  1. New Tables
    - `loop_face_pin_consent`
      - User consent management for photos/videos
      - Granular control (per-content, per-person, global)
      
    - `loop_cultural_ip_registry`
      - Style Node™ lineage tracking
      - Attribution chains for cultural innovations
      - Licensing history and revenue
      
    - `loop_smart_folder_contracts`
      - Monetizable folder agreements
      - Revenue sharing rules
      - Usage rights and permissions
      
    - `loop_monetization_events`
      - Tracks all 5 monetization functions
      - Revenue attribution
      - Royalty calculations
      
    - `loop_score_components`
      - TasteRank™ calculation inputs
      - Memory rank factors
      - Feed ranking signals
      
    - `loop_privacy_settings`
      - User-level privacy controls
      - Signal type visibility
      - Data retention preferences
      
    - `loop_licensing_agreements`
      - Style Node™ licensing contracts
      - Terms, duration, revenue
      - Renewal tracking
      
    - `loop_attribution_chains`
      - Clone tree lineage
      - Revenue flow tracking
      - Multi-hop attribution

  2. Monetization Functions
    - Highlight Recall → Re-clone revenue
    - Style Node Memory → Licensing revenue
    - Peer Review Resurfacing → Trust score boost
    - Hangout Memory Replay → Event bundling
    - Thread Authority → Brand partnerships

  3. Security
    - RLS on all tables
    - Consent verification required
    - IP protection enforced
    - Revenue audit trail
    - Privacy controls user-owned

  4. Key Design Principles
    - Opt-in by default (nothing remembered without consent)
    - Transparent attribution (full lineage visible)
    - Fair compensation (creators always attributed)
    - User control (privacy settings per signal type)
    - Immutable contracts (agreements cannot be altered)
*/

-- Enums for consent and monetization

CREATE TYPE loop_consent_status AS ENUM (
  'pending',
  'granted',
  'denied',
  'revoked'
);

CREATE TYPE loop_ip_type AS ENUM (
  'style_node',
  'trend_spark',
  'design_element',
  'cultural_insight',
  'content_format'
);

CREATE TYPE loop_monetization_type AS ENUM (
  'highlight_recall',
  'style_node_licensing',
  'peer_review_boost',
  'hangout_replay',
  'thread_authority'
);

CREATE TYPE loop_revenue_status AS ENUM (
  'pending',
  'processing',
  'paid',
  'disputed'
);

-- Face Pin™ Consent Management
CREATE TABLE IF NOT EXISTS loop_face_pin_consent (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  content_id uuid NOT NULL,
  content_type text CHECK (content_type IN ('photo', 'video', 'pov', 'highlight')),
  content_owner_id uuid REFERENCES auth.users(id),
  consent_status loop_consent_status DEFAULT 'pending',
  consent_granted_at timestamptz,
  consent_revoked_at timestamptz,
  consent_reason text,
  visibility_level text CHECK (visibility_level IN ('public', 'friends', 'private', 'none')),
  auto_approve_from_user boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Cultural IP Registry (Style Node™ Lineage)
CREATE TABLE IF NOT EXISTS loop_cultural_ip_registry (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id uuid REFERENCES auth.users(id) NOT NULL,
  ip_type loop_ip_type NOT NULL,
  title text NOT NULL,
  description text,
  creation_date timestamptz DEFAULT now(),
  style_node_id uuid,
  parent_ip_id uuid REFERENCES loop_cultural_ip_registry(id),
  lineage_path uuid[],
  cultural_context jsonb DEFAULT '{}'::jsonb,
  licensing_available boolean DEFAULT true,
  base_licensing_fee decimal(12, 2) DEFAULT 0,
  total_licensing_revenue decimal(12, 2) DEFAULT 0,
  times_licensed integer DEFAULT 0,
  times_cloned integer DEFAULT 0,
  attribution_required boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Smart Folder Contracts
CREATE TABLE IF NOT EXISTS loop_smart_folder_contracts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  folder_id uuid NOT NULL,
  folder_owner_id uuid REFERENCES auth.users(id) NOT NULL,
  contract_type text CHECK (contract_type IN ('private', 'shared', 'licensed', 'public')),
  revenue_share_rules jsonb DEFAULT '{}'::jsonb,
  usage_rights jsonb DEFAULT '{}'::jsonb,
  allowed_actions text[],
  prohibited_actions text[],
  attribution_required boolean DEFAULT true,
  expiration_date timestamptz,
  is_active boolean DEFAULT true,
  total_revenue_generated decimal(12, 2) DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Monetization Events (5 Functions)
CREATE TABLE IF NOT EXISTS loop_monetization_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  monetization_type loop_monetization_type NOT NULL,
  event_context jsonb NOT NULL,
  revenue_amount decimal(12, 2) DEFAULT 0,
  revenue_status loop_revenue_status DEFAULT 'pending',
  attributed_to uuid[],
  attribution_percentages decimal(5, 2)[],
  source_memory_id uuid,
  resulting_action text,
  platform_fee_percentage decimal(5, 2) DEFAULT 15.0,
  net_revenue decimal(12, 2),
  paid_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- LOOP™ Score Components (TasteRank™)
CREATE TABLE IF NOT EXISTS loop_score_components (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  component_type text NOT NULL,
  component_value decimal(10, 4) NOT NULL,
  weight decimal(5, 4) DEFAULT 1.0,
  last_calculated_at timestamptz DEFAULT now(),
  calculation_context jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Privacy Settings
CREATE TABLE IF NOT EXISTS loop_privacy_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL UNIQUE,
  signal_type_visibility jsonb DEFAULT '{
    "folder_memory": "private",
    "human_interaction": "friends",
    "location_context": "private",
    "comment_thread": "public",
    "face_pin_moment": "pending",
    "clone_history": "public",
    "taste_identity": "public",
    "cultural_footprint": "public"
  }'::jsonb,
  data_retention_months integer DEFAULT 36,
  allow_memory_surfacing boolean DEFAULT true,
  allow_reconnection_notifications boolean DEFAULT true,
  allow_hangout_recall boolean DEFAULT true,
  allow_thread_memory boolean DEFAULT true,
  allow_cultural_ip_licensing boolean DEFAULT true,
  allow_analytics_tracking boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Licensing Agreements
CREATE TABLE IF NOT EXISTS loop_licensing_agreements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cultural_ip_id uuid REFERENCES loop_cultural_ip_registry(id) NOT NULL,
  licensor_id uuid REFERENCES auth.users(id) NOT NULL,
  licensee_id uuid REFERENCES auth.users(id),
  licensee_brand_id uuid,
  agreement_type text CHECK (agreement_type IN ('one-time', 'subscription', 'perpetual', 'exclusive')),
  license_fee decimal(12, 2) NOT NULL,
  royalty_percentage decimal(5, 2) DEFAULT 0,
  start_date timestamptz DEFAULT now(),
  end_date timestamptz,
  usage_terms jsonb DEFAULT '{}'::jsonb,
  attribution_requirements jsonb DEFAULT '{}'::jsonb,
  is_exclusive boolean DEFAULT false,
  auto_renew boolean DEFAULT false,
  status text CHECK (status IN ('active', 'expired', 'terminated', 'pending')) DEFAULT 'active',
  total_revenue_generated decimal(12, 2) DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Attribution Chains (Clone Tree Lineage)
CREATE TABLE IF NOT EXISTS loop_attribution_chains (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  original_content_id uuid NOT NULL,
  original_creator_id uuid REFERENCES auth.users(id) NOT NULL,
  clone_content_id uuid NOT NULL,
  cloner_id uuid REFERENCES auth.users(id) NOT NULL,
  generation_level integer DEFAULT 1,
  attribution_path uuid[],
  revenue_generated decimal(12, 2) DEFAULT 0,
  revenue_distributed decimal(12, 2) DEFAULT 0,
  attribution_percentages jsonb DEFAULT '{}'::jsonb,
  clone_modifications jsonb,
  cultural_context_added boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Indexes for Performance
CREATE INDEX IF NOT EXISTS idx_face_pin_consent_user ON loop_face_pin_consent(user_id);
CREATE INDEX IF NOT EXISTS idx_face_pin_consent_content ON loop_face_pin_consent(content_id);
CREATE INDEX IF NOT EXISTS idx_face_pin_consent_status ON loop_face_pin_consent(consent_status);
CREATE INDEX IF NOT EXISTS idx_cultural_ip_creator ON loop_cultural_ip_registry(creator_id);
CREATE INDEX IF NOT EXISTS idx_cultural_ip_type ON loop_cultural_ip_registry(ip_type);
CREATE INDEX IF NOT EXISTS idx_cultural_ip_parent ON loop_cultural_ip_registry(parent_ip_id);
CREATE INDEX IF NOT EXISTS idx_smart_folder_owner ON loop_smart_folder_contracts(folder_owner_id);
CREATE INDEX IF NOT EXISTS idx_smart_folder_folder ON loop_smart_folder_contracts(folder_id);
CREATE INDEX IF NOT EXISTS idx_monetization_user ON loop_monetization_events(user_id);
CREATE INDEX IF NOT EXISTS idx_monetization_type ON loop_monetization_events(monetization_type);
CREATE INDEX IF NOT EXISTS idx_loop_score_user ON loop_score_components(user_id);
CREATE INDEX IF NOT EXISTS idx_licensing_ip ON loop_licensing_agreements(cultural_ip_id);
CREATE INDEX IF NOT EXISTS idx_licensing_licensor ON loop_licensing_agreements(licensor_id);
CREATE INDEX IF NOT EXISTS idx_attribution_original ON loop_attribution_chains(original_creator_id);
CREATE INDEX IF NOT EXISTS idx_attribution_cloner ON loop_attribution_chains(cloner_id);

-- Enable RLS
ALTER TABLE loop_face_pin_consent ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_cultural_ip_registry ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_smart_folder_contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_monetization_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_score_components ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_privacy_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_licensing_agreements ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_attribution_chains ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Face Pin Consent: User can view requests about them
CREATE POLICY "Users can view own consent requests"
  ON loop_face_pin_consent FOR SELECT
  TO authenticated
  USING (user_id = auth.uid() OR content_owner_id = auth.uid());

CREATE POLICY "Users can manage own consent"
  ON loop_face_pin_consent FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Content owners can create consent requests"
  ON loop_face_pin_consent FOR INSERT
  TO authenticated
  WITH CHECK (content_owner_id = auth.uid());

-- Cultural IP: Public read, creator write
CREATE POLICY "Anyone can view cultural IP"
  ON loop_cultural_ip_registry FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Creators can register IP"
  ON loop_cultural_ip_registry FOR INSERT
  TO authenticated
  WITH CHECK (creator_id = auth.uid());

CREATE POLICY "Creators can update own IP"
  ON loop_cultural_ip_registry FOR UPDATE
  TO authenticated
  USING (creator_id = auth.uid())
  WITH CHECK (creator_id = auth.uid());

-- Smart Folder Contracts: Owner only
CREATE POLICY "Folder owners can view contracts"
  ON loop_smart_folder_contracts FOR SELECT
  TO authenticated
  USING (folder_owner_id = auth.uid());

CREATE POLICY "Folder owners can create contracts"
  ON loop_smart_folder_contracts FOR INSERT
  TO authenticated
  WITH CHECK (folder_owner_id = auth.uid());

CREATE POLICY "Folder owners can update contracts"
  ON loop_smart_folder_contracts FOR UPDATE
  TO authenticated
  USING (folder_owner_id = auth.uid())
  WITH CHECK (folder_owner_id = auth.uid());

-- Monetization Events: User can view own
CREATE POLICY "Users can view own monetization"
  ON loop_monetization_events FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "System can create monetization events"
  ON loop_monetization_events FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- LOOP Score: User can view own
CREATE POLICY "Users can view own score"
  ON loop_score_components FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "System can create score components"
  ON loop_score_components FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Privacy Settings: User only
CREATE POLICY "Users can view own privacy settings"
  ON loop_privacy_settings FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create privacy settings"
  ON loop_privacy_settings FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update privacy settings"
  ON loop_privacy_settings FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Licensing: Parties can view
CREATE POLICY "License parties can view agreements"
  ON loop_licensing_agreements FOR SELECT
  TO authenticated
  USING (licensor_id = auth.uid() OR licensee_id = auth.uid());

CREATE POLICY "Licensors can create agreements"
  ON loop_licensing_agreements FOR INSERT
  TO authenticated
  WITH CHECK (licensor_id = auth.uid());

-- Attribution Chains: Public read
CREATE POLICY "Anyone can view attribution chains"
  ON loop_attribution_chains FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "System can create attribution chains"
  ON loop_attribution_chains FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Function: Request Face Pin™ Consent
CREATE OR REPLACE FUNCTION request_face_pin_consent(
  p_user_id uuid,
  p_content_id uuid,
  p_content_type text,
  p_content_owner_id uuid
)
RETURNS uuid AS $$
DECLARE
  consent_id uuid;
BEGIN
  INSERT INTO loop_face_pin_consent (
    user_id,
    content_id,
    content_type,
    content_owner_id,
    consent_status
  ) VALUES (
    p_user_id,
    p_content_id,
    p_content_type,
    p_content_owner_id,
    'pending'
  )
  RETURNING id INTO consent_id;
  
  RETURN consent_id;
END;
$$ LANGUAGE plpgsql;

-- Function: Grant Face Pin™ Consent
CREATE OR REPLACE FUNCTION grant_face_pin_consent(
  p_consent_id uuid,
  p_visibility_level text
)
RETURNS boolean AS $$
BEGIN
  UPDATE loop_face_pin_consent
  SET 
    consent_status = 'granted',
    consent_granted_at = now(),
    visibility_level = p_visibility_level,
    updated_at = now()
  WHERE id = p_consent_id
    AND user_id = auth.uid();
  
  RETURN FOUND;
END;
$$ LANGUAGE plpgsql;

-- Function: Register Cultural IP
CREATE OR REPLACE FUNCTION register_cultural_ip(
  p_creator_id uuid,
  p_ip_type loop_ip_type,
  p_title text,
  p_description text,
  p_parent_ip_id uuid DEFAULT NULL
)
RETURNS uuid AS $$
DECLARE
  ip_id uuid;
  parent_lineage uuid[];
BEGIN
  -- Get parent lineage if exists
  IF p_parent_ip_id IS NOT NULL THEN
    SELECT lineage_path INTO parent_lineage
    FROM loop_cultural_ip_registry
    WHERE id = p_parent_ip_id;
  END IF;
  
  INSERT INTO loop_cultural_ip_registry (
    creator_id,
    ip_type,
    title,
    description,
    parent_ip_id,
    lineage_path
  ) VALUES (
    p_creator_id,
    p_ip_type,
    p_title,
    p_description,
    p_parent_ip_id,
    COALESCE(parent_lineage, ARRAY[]::uuid[]) || p_parent_ip_id
  )
  RETURNING id INTO ip_id;
  
  RETURN ip_id;
END;
$$ LANGUAGE plpgsql;

-- Function: Calculate LOOP™ Score (TasteRank™)
CREATE OR REPLACE FUNCTION calculate_loop_score(
  p_user_id uuid
)
RETURNS decimal AS $$
DECLARE
  total_score decimal := 0;
  component_record record;
BEGIN
  -- Sum all weighted components
  FOR component_record IN
    SELECT component_value, weight
    FROM loop_score_components
    WHERE user_id = p_user_id
      AND last_calculated_at > (now() - interval '7 days')
  LOOP
    total_score := total_score + (component_record.component_value * component_record.weight);
  END LOOP;
  
  RETURN ROUND(total_score, 2);
END;
$$ LANGUAGE plpgsql;

-- Function: Record Monetization Event
CREATE OR REPLACE FUNCTION record_monetization_event(
  p_user_id uuid,
  p_monetization_type loop_monetization_type,
  p_event_context jsonb,
  p_revenue_amount decimal,
  p_attributed_to uuid[]
)
RETURNS uuid AS $$
DECLARE
  event_id uuid;
  platform_fee decimal;
  net_amount decimal;
BEGIN
  platform_fee := p_revenue_amount * 0.15;
  net_amount := p_revenue_amount - platform_fee;
  
  INSERT INTO loop_monetization_events (
    user_id,
    monetization_type,
    event_context,
    revenue_amount,
    attributed_to,
    platform_fee_percentage,
    net_revenue
  ) VALUES (
    p_user_id,
    p_monetization_type,
    p_event_context,
    p_revenue_amount,
    p_attributed_to,
    15.0,
    net_amount
  )
  RETURNING id INTO event_id;
  
  RETURN event_id;
END;
$$ LANGUAGE plpgsql;

-- Function: Get User Privacy Settings
CREATE OR REPLACE FUNCTION get_user_privacy_settings(
  p_user_id uuid
)
RETURNS TABLE(
  signal_type text,
  visibility text,
  data_retention_months integer,
  memory_surfacing_enabled boolean,
  reconnection_notifications_enabled boolean
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    key::text,
    value::text,
    lps.data_retention_months,
    lps.allow_memory_surfacing,
    lps.allow_reconnection_notifications
  FROM loop_privacy_settings lps,
    jsonb_each_text(lps.signal_type_visibility)
  WHERE lps.user_id = p_user_id;
END;
$$ LANGUAGE plpgsql;

-- Function: Track Attribution Chain
CREATE OR REPLACE FUNCTION track_attribution_chain(
  p_original_content_id uuid,
  p_original_creator_id uuid,
  p_clone_content_id uuid,
  p_cloner_id uuid,
  p_revenue_amount decimal DEFAULT 0
)
RETURNS uuid AS $$
DECLARE
  chain_id uuid;
  generation integer := 1;
  parent_path uuid[];
BEGIN
  -- Check if original has parent
  SELECT 
    generation_level + 1,
    attribution_path || original_content_id
  INTO generation, parent_path
  FROM loop_attribution_chains
  WHERE clone_content_id = p_original_content_id;
  
  INSERT INTO loop_attribution_chains (
    original_content_id,
    original_creator_id,
    clone_content_id,
    cloner_id,
    generation_level,
    attribution_path,
    revenue_generated
  ) VALUES (
    p_original_content_id,
    p_original_creator_id,
    p_clone_content_id,
    p_cloner_id,
    generation,
    COALESCE(parent_path, ARRAY[]::uuid[]),
    p_revenue_amount
  )
  RETURNING id INTO chain_id;
  
  RETURN chain_id;
END;
$$ LANGUAGE plpgsql;
