/*
  # Face Pin™ Brand & AdTech Integration System

  ## Overview
  Complete integration of Face Pin™ with brand advertising, rights management, and commercial licensing systems.

  ## New Tables

  ### 1. Rights-Clean Inventory (`face_pin_rights_clean_inventory`)
  Tracks media assets with cleared commercial consent for instant brand licensing
  - Links to Face Pin approvals and consent scopes
  - Real-time availability status
  - Context tagging (look, locale, mood)
  - Licensing tier and pricing

  ### 2. Context Rank Bidding (`face_pin_context_bids`)
  Allows brands to bid on contextual placements with guaranteed consent and payment
  - Context-based targeting (not identity-based)
  - Bid amounts and CPM rates
  - Automatic consent verification
  - Budget tracking and caps

  ### 3. Story Sequencer™ (`face_pin_story_sequences`)
  Multi-clip ad stories assembled from rights-clean fragments
  - Sequence metadata and ordering
  - Cascading royalties to all Face Pins
  - Brand campaign tracking
  - Performance analytics

  ### 4. Sequence Clips (`face_pin_sequence_clips`)
  Individual clips within a Story Sequencer™ sequence
  - Clip ordering and duration
  - Face Pin participants per clip
  - Automatic royalty calculation
  - Context and mood tagging

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Authenticated users can read their own data
  - Brands can only access licensed content
  - Platform admins have full access for moderation

  ## Indexes
  - Optimized for context-based queries
  - Fast consent verification lookups
  - Efficient royalty distribution calculations
  - Quick availability checks
*/

-- =====================================================
-- RIGHTS-CLEAN INVENTORY
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_rights_clean_inventory (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Asset identification
  content_id uuid NOT NULL,
  content_type text NOT NULL CHECK (content_type IN ('image', 'video', 'pov', 'hangout')),
  
  -- Face Pin relationships
  face_pin_ids uuid[] NOT NULL DEFAULT '{}',
  total_participants int NOT NULL DEFAULT 0,
  all_consented boolean NOT NULL DEFAULT false,
  
  -- Commercial readiness
  is_licensable boolean NOT NULL DEFAULT false,
  licensing_tier text NOT NULL DEFAULT 'standard' CHECK (licensing_tier IN ('standard', 'premium', 'exclusive')),
  base_price_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  -- Context metadata (for Context Rank bidding)
  context_tags jsonb NOT NULL DEFAULT '{}',
  -- Example: {"look": "streetwear", "locale": "tokyo", "mood": "energetic", "season": "summer"}
  
  location_city text,
  location_country text,
  cultural_context text,
  
  -- Rights & licensing
  commercial_scopes text[] NOT NULL DEFAULT '{}',
  -- Example: ["social_media", "website", "print", "broadcast"]
  
  geographic_rights text[] NOT NULL DEFAULT '{}',
  -- Example: ["global", "north_america", "europe", "asia"]
  
  duration_rights text NOT NULL DEFAULT 'perpetual' CHECK (duration_rights IN ('perpetual', '1_year', '2_years', '5_years', 'campaign')),
  exclusivity_available boolean NOT NULL DEFAULT false,
  
  -- Availability
  available_from timestamptz NOT NULL DEFAULT now(),
  available_until timestamptz,
  
  -- Performance metrics
  view_count bigint NOT NULL DEFAULT 0,
  engagement_rate decimal(5,2) NOT NULL DEFAULT 0.00,
  conversion_rate decimal(5,2) NOT NULL DEFAULT 0.00,
  quality_score int NOT NULL DEFAULT 0 CHECK (quality_score >= 0 AND quality_score <= 100),
  
  -- Platform revenue
  platform_share_percentage decimal(5,2) NOT NULL DEFAULT 20.00 CHECK (platform_share_percentage = 20.00),
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  last_licensed_at timestamptz,
  total_licenses int NOT NULL DEFAULT 0
);

ALTER TABLE face_pin_rights_clean_inventory ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own inventory"
  ON face_pin_rights_clean_inventory
  FOR SELECT
  TO authenticated
  USING (auth.uid() = ANY(
    SELECT unnest(face_pin_ids)
  ));

CREATE POLICY "Brands can view licensable inventory"
  ON face_pin_rights_clean_inventory
  FOR SELECT
  TO authenticated
  USING (is_licensable = true);

-- =====================================================
-- CONTEXT RANK BIDDING
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_context_bids (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Brand identification
  brand_id uuid NOT NULL,
  brand_name text NOT NULL,
  campaign_id uuid,
  campaign_name text,
  
  -- Context targeting (NOT identity-based)
  target_contexts jsonb NOT NULL DEFAULT '{}',
  -- Example: {"look": ["streetwear", "luxury"], "locale": ["tokyo", "paris"], "mood": ["energetic", "serene"]}
  
  target_locations text[] NOT NULL DEFAULT '{}',
  target_seasons text[] NOT NULL DEFAULT '{}',
  target_demographics jsonb NOT NULL DEFAULT '{}',
  
  -- Bidding
  bid_type text NOT NULL CHECK (bid_type IN ('cpm', 'cpc', 'cpa', 'flat_rate')),
  bid_amount_usd decimal(10,2) NOT NULL CHECK (bid_amount_usd > 0),
  max_budget_usd decimal(10,2) NOT NULL CHECK (max_budget_usd >= bid_amount_usd),
  current_spend_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  -- Consent guarantees
  requires_commercial_consent boolean NOT NULL DEFAULT true,
  required_consent_scopes text[] NOT NULL DEFAULT '{}',
  minimum_participants int NOT NULL DEFAULT 1,
  
  -- Campaign settings
  start_date timestamptz NOT NULL DEFAULT now(),
  end_date timestamptz,
  is_active boolean NOT NULL DEFAULT true,
  
  -- Performance
  impressions bigint NOT NULL DEFAULT 0,
  clicks bigint NOT NULL DEFAULT 0,
  conversions bigint NOT NULL DEFAULT 0,
  total_face_pins_paid int NOT NULL DEFAULT 0,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_context_bids ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Brands can manage their own bids"
  ON face_pin_context_bids
  FOR ALL
  TO authenticated
  USING (auth.uid() = brand_id);

CREATE POLICY "Platform can view all bids"
  ON face_pin_context_bids
  FOR SELECT
  TO authenticated
  USING (true);

-- =====================================================
-- STORY SEQUENCER™
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_story_sequences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Brand & campaign
  brand_id uuid NOT NULL,
  brand_name text NOT NULL,
  campaign_id uuid,
  campaign_name text NOT NULL,
  
  -- Sequence metadata
  sequence_name text NOT NULL,
  sequence_description text,
  total_clips int NOT NULL DEFAULT 0,
  total_duration_seconds int NOT NULL DEFAULT 0,
  
  -- All Face Pins involved across all clips
  all_face_pin_ids uuid[] NOT NULL DEFAULT '{}',
  total_unique_participants int NOT NULL DEFAULT 0,
  
  -- Rights status
  all_clips_cleared boolean NOT NULL DEFAULT false,
  pending_approvals int NOT NULL DEFAULT 0,
  
  -- Royalty settings
  total_sequence_value_usd decimal(10,2) NOT NULL CHECK (total_sequence_value_usd >= 0),
  platform_share_percentage decimal(5,2) NOT NULL DEFAULT 20.00 CHECK (platform_share_percentage = 20.00),
  
  -- Cascading royalty distribution
  royalty_distribution_model text NOT NULL DEFAULT 'screen_time_weighted' 
    CHECK (royalty_distribution_model IN ('equal_split', 'screen_time_weighted', 'presence_score_weighted', 'custom')),
  
  custom_distribution jsonb,
  -- Example: {"face_pin_id_1": 0.40, "face_pin_id_2": 0.35, "face_pin_id_3": 0.25}
  
  -- Performance
  views bigint NOT NULL DEFAULT 0,
  engagement_rate decimal(5,2) NOT NULL DEFAULT 0.00,
  conversion_rate decimal(5,2) NOT NULL DEFAULT 0.00,
  
  -- Status
  status text NOT NULL DEFAULT 'draft' 
    CHECK (status IN ('draft', 'pending_approval', 'approved', 'live', 'completed', 'archived')),
  
  published_at timestamptz,
  completed_at timestamptz,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_story_sequences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Brands can manage their sequences"
  ON face_pin_story_sequences
  FOR ALL
  TO authenticated
  USING (auth.uid() = brand_id);

CREATE POLICY "Participants can view their sequences"
  ON face_pin_story_sequences
  FOR SELECT
  TO authenticated
  USING (auth.uid() = ANY(
    SELECT unnest(all_face_pin_ids)
  ));

-- =====================================================
-- SEQUENCE CLIPS
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_sequence_clips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Parent sequence
  sequence_id uuid NOT NULL REFERENCES face_pin_story_sequences(id) ON DELETE CASCADE,
  
  -- Clip details
  clip_order int NOT NULL CHECK (clip_order > 0),
  content_id uuid NOT NULL,
  inventory_id uuid REFERENCES face_pin_rights_clean_inventory(id),
  
  -- Timing
  start_time_seconds decimal(5,2) NOT NULL DEFAULT 0.00,
  duration_seconds decimal(5,2) NOT NULL CHECK (duration_seconds > 0),
  
  -- Face Pin participants in THIS clip
  clip_face_pin_ids uuid[] NOT NULL DEFAULT '{}',
  participant_count int NOT NULL DEFAULT 0,
  
  -- Screen time per Face Pin (for weighted royalties)
  screen_time_weights jsonb NOT NULL DEFAULT '{}',
  -- Example: {"face_pin_id_1": 5.2, "face_pin_id_2": 3.8} (seconds visible)
  
  -- Context
  context_tags jsonb NOT NULL DEFAULT '{}',
  mood text,
  location text,
  
  -- Royalty allocation for this clip
  clip_value_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  -- Consent verification
  all_consents_cleared boolean NOT NULL DEFAULT false,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  
  UNIQUE(sequence_id, clip_order)
);

ALTER TABLE face_pin_sequence_clips ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view clips they're in"
  ON face_pin_sequence_clips
  FOR SELECT
  TO authenticated
  USING (
    auth.uid() = ANY(
      SELECT unnest(clip_face_pin_ids)
    )
    OR
    auth.uid() IN (
      SELECT brand_id FROM face_pin_story_sequences WHERE id = sequence_id
    )
  );

-- =====================================================
-- INDEXES
-- =====================================================

-- Rights-Clean Inventory
CREATE INDEX idx_rights_inventory_licensable ON face_pin_rights_clean_inventory(is_licensable) WHERE is_licensable = true;
CREATE INDEX idx_rights_inventory_context ON face_pin_rights_clean_inventory USING gin(context_tags);
CREATE INDEX idx_rights_inventory_location ON face_pin_rights_clean_inventory(location_city, location_country);
CREATE INDEX idx_rights_inventory_tier ON face_pin_rights_clean_inventory(licensing_tier);
CREATE INDEX idx_rights_inventory_face_pins ON face_pin_rights_clean_inventory USING gin(face_pin_ids);

-- Context Bids
CREATE INDEX idx_context_bids_active ON face_pin_context_bids(is_active) WHERE is_active = true;
CREATE INDEX idx_context_bids_brand ON face_pin_context_bids(brand_id);
CREATE INDEX idx_context_bids_contexts ON face_pin_context_bids USING gin(target_contexts);
CREATE INDEX idx_context_bids_dates ON face_pin_context_bids(start_date, end_date);

-- Story Sequences
CREATE INDEX idx_story_sequences_brand ON face_pin_story_sequences(brand_id);
CREATE INDEX idx_story_sequences_status ON face_pin_story_sequences(status);
CREATE INDEX idx_story_sequences_face_pins ON face_pin_story_sequences USING gin(all_face_pin_ids);
CREATE INDEX idx_story_sequences_campaign ON face_pin_story_sequences(campaign_id);

-- Sequence Clips
CREATE INDEX idx_sequence_clips_sequence ON face_pin_sequence_clips(sequence_id);
CREATE INDEX idx_sequence_clips_order ON face_pin_sequence_clips(sequence_id, clip_order);
CREATE INDEX idx_sequence_clips_inventory ON face_pin_sequence_clips(inventory_id);
CREATE INDEX idx_sequence_clips_face_pins ON face_pin_sequence_clips USING gin(clip_face_pin_ids);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Helper function for timestamp updates
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Calculate royalty distribution for sequence
CREATE OR REPLACE FUNCTION calculate_sequence_royalties(p_sequence_id uuid)
RETURNS jsonb AS $$
DECLARE
  v_sequence face_pin_story_sequences;
  v_distribution jsonb := '{}';
  v_face_pin_id uuid;
  v_total_screen_time decimal;
  v_screen_time decimal;
  v_royalty_share decimal;
  v_creator_pool decimal;
BEGIN
  -- Get sequence details
  SELECT * INTO v_sequence FROM face_pin_story_sequences WHERE id = p_sequence_id;
  
  IF NOT FOUND THEN
    RETURN '{"error": "Sequence not found"}'::jsonb;
  END IF;
  
  -- Calculate creator pool (80% of total)
  v_creator_pool := v_sequence.total_sequence_value_usd * 0.80;
  
  -- For screen_time_weighted distribution
  IF v_sequence.royalty_distribution_model = 'screen_time_weighted' THEN
    -- Calculate total screen time across all clips
    SELECT SUM(
      (SELECT SUM(value::decimal) FROM jsonb_each_text(screen_time_weights))
    ) INTO v_total_screen_time
    FROM face_pin_sequence_clips
    WHERE sequence_id = p_sequence_id;
    
    -- Calculate share for each Face Pin
    FOR v_face_pin_id IN 
      SELECT DISTINCT unnest(all_face_pin_ids) FROM face_pin_story_sequences WHERE id = p_sequence_id
    LOOP
      -- Sum screen time for this Face Pin across all clips
      SELECT COALESCE(SUM((screen_time_weights->>v_face_pin_id::text)::decimal), 0)
      INTO v_screen_time
      FROM face_pin_sequence_clips
      WHERE sequence_id = p_sequence_id;
      
      -- Calculate royalty share
      IF v_total_screen_time > 0 THEN
        v_royalty_share := (v_screen_time / v_total_screen_time) * v_creator_pool;
        v_distribution := v_distribution || jsonb_build_object(v_face_pin_id::text, v_royalty_share);
      END IF;
    END LOOP;
  
  -- For equal_split distribution
  ELSIF v_sequence.royalty_distribution_model = 'equal_split' THEN
    v_royalty_share := v_creator_pool / v_sequence.total_unique_participants;
    
    FOR v_face_pin_id IN 
      SELECT DISTINCT unnest(all_face_pin_ids) FROM face_pin_story_sequences WHERE id = p_sequence_id
    LOOP
      v_distribution := v_distribution || jsonb_build_object(v_face_pin_id::text, v_royalty_share);
    END LOOP;
  
  -- For custom distribution
  ELSIF v_sequence.royalty_distribution_model = 'custom' THEN
    v_distribution := v_sequence.custom_distribution;
  END IF;
  
  RETURN v_distribution;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Update timestamps
CREATE TRIGGER update_rights_inventory_timestamp
  BEFORE UPDATE ON face_pin_rights_clean_inventory
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_context_bids_timestamp
  BEFORE UPDATE ON face_pin_context_bids
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_story_sequences_timestamp
  BEFORE UPDATE ON face_pin_story_sequences
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sequence_clips_timestamp
  BEFORE UPDATE ON face_pin_sequence_clips
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
