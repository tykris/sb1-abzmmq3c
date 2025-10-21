/*
  # TasteGraph × LOOPRank Integration

  ## Purpose
  Blend personal taste profiling with cultural memory scoring
  System learns: what you like + what you've contributed to culture

  ## New Tables

  ### `tastegraph_looprank_profiles`
  Enhanced user taste profiles with memory-weighted preferences
  - Style nodes with LOOPRank influence
  - Cultural lineage tracking
  - Memory bias scoring

  ### `memory_weighted_preferences`
  Preference boosting based on LOOPRank history
  - High-performing memories influence future recommendations
  - Cultural contribution weighting

  ### `cultural_lineage_feedback`
  Learning system that tracks memory → taste evolution
  - If LOOPRank content is highly engaged → bias similar cultural lineage
  - Aesthetic evolution tracking

  ### `taste_evolution_memory_map`
  Connect historical LOOPRank memories to emerging tastes
  - Past influence → future trend prediction
  - Style genealogy tracking

  ### `licensing_marketplace_listings`
  Public marketplace for licensing cultural IP
  - Auto-populated from high LOOPRank memories
  - Discovery, filtering, licensing workflow

  ### `marketplace_discovery_filters`
  Smart filtering for marketplace
  - By tier, style, region, price
  - Trending and featured sections

  ## Integration Points
  - TasteGraph taste vectors enhanced with memory bias
  - Recommendations weighted by cultural contribution
  - Feed prioritization includes LOOPRank history
  - Peer visibility boosted by memory influence

  ## Security
  - RLS enabled on all tables
  - Marketplace listings respect privacy settings
  - Licensing requires proper permissions
*/

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- ENUMS
-- =====================================================

DO $$ BEGIN
  CREATE TYPE marketplace_listing_status AS ENUM (
    'draft',
    'active',
    'featured',
    'sold_out',
    'expired',
    'removed'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE taste_evolution_stage AS ENUM (
    'emerging',
    'adopting',
    'established',
    'evolving',
    'legacy'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- =====================================================
-- TABLES
-- =====================================================

-- TasteGraph × LOOPRank Enhanced Profiles
CREATE TABLE IF NOT EXISTS tastegraph_looprank_profiles (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL UNIQUE,
  
  -- Base TasteGraph Data
  style_nodes text[] DEFAULT ARRAY[]::text[],
  trend_velocity numeric(5,2) DEFAULT 0,
  remix_behavior numeric(5,2) DEFAULT 0,
  peer_overlap_percentage numeric(5,2) DEFAULT 0,
  geo_bias text[] DEFAULT ARRAY[]::text[],
  
  -- LOOPRank Memory Bias
  looprank_memory_bias jsonb DEFAULT '[]'::jsonb,
  cultural_contribution_score numeric(5,2) DEFAULT 0,
  memory_influence_regions text[] DEFAULT ARRAY[]::text[],
  
  -- Weighted Preferences
  memory_weighted_style_nodes jsonb DEFAULT '{}'::jsonb,
  high_impact_memory_count integer DEFAULT 0,
  avg_memory_looprank numeric(5,2) DEFAULT 0,
  
  -- Cultural Lineage
  style_lineage_tree jsonb DEFAULT '{}'::jsonb,
  influenced_movements text[] DEFAULT ARRAY[]::text[],
  
  -- Recommendation Boost
  taste_recommendation_boost numeric(3,2) DEFAULT 1.0,
  memory_bias_factor numeric(3,2) DEFAULT 1.0,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Memory-Weighted Preferences
CREATE TABLE IF NOT EXISTS memory_weighted_preferences (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL,
  
  -- Memory Reference
  memory_object_id uuid NOT NULL,
  memory_name text,
  memory_looprank numeric(5,2) NOT NULL,
  
  -- Style Impact
  style_tags text[] DEFAULT ARRAY[]::text[],
  influenced_style_nodes text[] DEFAULT ARRAY[]::text[],
  
  -- Weight Calculation
  base_preference_score numeric(5,2),
  looprank_multiplier numeric(3,2),
  weighted_preference_score numeric(5,2),
  
  -- Influence Metrics
  cloned_by_count integer DEFAULT 0,
  remixed_by_count integer DEFAULT 0,
  geographic_spread text[] DEFAULT ARRAY[]::text[],
  
  -- Recommendation Impact
  boost_similar_content boolean DEFAULT true,
  bias_strength numeric(3,2) DEFAULT 1.5,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Cultural Lineage Feedback Loop
CREATE TABLE IF NOT EXISTS cultural_lineage_feedback (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL,
  
  -- Memory → Engagement Connection
  source_memory_id uuid NOT NULL,
  source_looprank numeric(5,2),
  
  -- Engagement Signal
  engagement_type text NOT NULL,
  engagement_score numeric(5,2),
  similar_content_engaged boolean DEFAULT false,
  
  -- Feedback Action
  bias_future_recommendations boolean DEFAULT true,
  cultural_lineage_match text[] DEFAULT ARRAY[]::text[],
  
  -- Learning Data
  style_pattern_detected text,
  aesthetic_preference_confirmed boolean DEFAULT false,
  recommendation_adjustment numeric(3,2) DEFAULT 0,
  
  -- Timestamp
  feedback_timestamp timestamptz DEFAULT now()
);

-- Taste Evolution × Memory Map
CREATE TABLE IF NOT EXISTS taste_evolution_memory_map (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL,
  
  -- Historical Memory
  historical_memory_id uuid NOT NULL,
  historical_memory_name text,
  historical_looprank numeric(5,2),
  historical_style_tags text[] DEFAULT ARRAY[]::text[],
  historical_timestamp timestamptz,
  
  -- Emerging Taste
  emerging_style_node text NOT NULL,
  emergence_confidence numeric(5,2),
  evolution_stage taste_evolution_stage DEFAULT 'emerging',
  
  -- Connection Strength
  memory_to_taste_correlation numeric(5,2),
  cultural_lineage_path text[] DEFAULT ARRAY[]::text[],
  
  -- Prediction
  predicted_adoption_likelihood numeric(5,2),
  predicted_influence_regions text[] DEFAULT ARRAY[]::text[],
  
  -- AI Explanation
  evolution_narrative text,
  
  created_at timestamptz DEFAULT now()
);

-- Licensing Marketplace Listings
CREATE TABLE IF NOT EXISTS licensing_marketplace_listings (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_number text UNIQUE NOT NULL,
  
  -- Memory Asset
  memory_object_id uuid NOT NULL,
  memory_name text NOT NULL,
  memory_type text NOT NULL,
  thumbnail_url text,
  
  -- Owner
  owner_user_id uuid NOT NULL,
  owner_name text,
  
  -- LOOPRank & Tier
  looprank numeric(5,2) NOT NULL,
  tier monetization_tier NOT NULL,
  tier_badge text,
  
  -- Licensing Details
  licensing_price numeric(10,2) NOT NULL,
  license_scope text[] DEFAULT ARRAY['Remix', 'Repost'],
  duration_options text[] DEFAULT ARRAY['6 months', '1 year'],
  
  -- Style & Tags
  style_nodes text[] DEFAULT ARRAY[]::text[],
  cultural_tags text[] DEFAULT ARRAY[]::text[],
  aesthetic_markers text[] DEFAULT ARRAY[]::text[],
  
  -- Geographic
  origin_region text,
  influence_regions text[] DEFAULT ARRAY[]::text[],
  
  -- Marketplace Status
  status marketplace_listing_status DEFAULT 'active',
  is_featured boolean DEFAULT false,
  featured_until timestamptz,
  
  -- Visibility
  views_count integer DEFAULT 0,
  favorites_count integer DEFAULT 0,
  license_requests_count integer DEFAULT 0,
  
  -- Stats
  total_clones integer DEFAULT 0,
  total_remixes integer DEFAULT 0,
  cultural_impact_score numeric(5,2),
  
  -- Dates
  listed_at timestamptz DEFAULT now(),
  expires_at timestamptz,
  last_viewed_at timestamptz,
  
  -- Metadata
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Marketplace Discovery Filters
CREATE TABLE IF NOT EXISTS marketplace_discovery_filters (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Filter Configuration
  filter_name text NOT NULL,
  filter_type text NOT NULL,
  filter_category text,
  
  -- Filter Values
  min_looprank numeric(5,2),
  max_looprank numeric(5,2),
  tiers monetization_tier[],
  style_nodes text[],
  regions text[],
  min_price numeric(10,2),
  max_price numeric(10,2),
  
  -- Sort Options
  sort_by text DEFAULT 'looprank_desc',
  
  -- Preset Filters
  is_preset boolean DEFAULT false,
  preset_name text,
  preset_description text,
  
  created_at timestamptz DEFAULT now()
);

-- Insert preset filters
INSERT INTO marketplace_discovery_filters (
  filter_name, filter_type, filter_category,
  min_looprank, tiers, is_preset, preset_name, preset_description, sort_by
) VALUES
  ('Timeless Memories', 'tier', 'featured', 90, ARRAY['tier_s']::monetization_tier[], true, 'Timeless IP', 'Tier S cultural landmarks', 'looprank_desc'),
  ('High Impact', 'tier', 'popular', 75, ARRAY['tier_s', 'tier_a']::monetization_tier[], true, 'High Influence', 'Top-tier cultural memories', 'looprank_desc'),
  ('Trending Now', 'velocity', 'trending', 50, NULL, true, 'Trending', 'Rising cultural moments', 'views_desc'),
  ('Budget Friendly', 'price', 'affordable', 0, ARRAY['tier_b', 'tier_c']::monetization_tier[], true, 'Affordable', 'Quality memories under $50', 'price_asc')
ON CONFLICT DO NOTHING;

-- Marketplace Trending Memories
CREATE TABLE IF NOT EXISTS marketplace_trending_memories (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id uuid REFERENCES licensing_marketplace_listings(id) ON DELETE CASCADE,
  
  -- Trending Metrics
  trend_score numeric(5,2) NOT NULL,
  velocity_change numeric(5,2),
  
  -- Time Window
  trending_window text DEFAULT '24h',
  started_trending_at timestamptz DEFAULT now(),
  
  -- Reasons
  trend_reasons text[] DEFAULT ARRAY[]::text[],
  geographic_spike text,
  
  -- Visibility
  is_featured_trending boolean DEFAULT false,
  
  calculated_at timestamptz DEFAULT now()
);

-- User Marketplace Activity
CREATE TABLE IF NOT EXISTS user_marketplace_activity (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL,
  
  -- Activity
  listing_id uuid REFERENCES licensing_marketplace_listings(id),
  activity_type text NOT NULL,
  
  -- Details
  viewed_at timestamptz,
  favorited_at timestamptz,
  license_requested_at timestamptz,
  license_purchased_at timestamptz,
  
  -- Context
  discovery_source text,
  filter_used text,
  
  created_at timestamptz DEFAULT now()
);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Calculate memory-weighted preference score
CREATE OR REPLACE FUNCTION calculate_memory_weighted_preference(
  p_base_score numeric,
  p_looprank numeric
)
RETURNS numeric AS $$
DECLARE
  v_looprank_multiplier numeric;
  v_weighted_score numeric;
BEGIN
  -- Calculate multiplier based on LOOPRank
  v_looprank_multiplier := CASE
    WHEN p_looprank >= 90 THEN 2.0
    WHEN p_looprank >= 75 THEN 1.5
    WHEN p_looprank >= 50 THEN 1.2
    ELSE 1.0
  END;
  
  -- Calculate weighted score
  v_weighted_score := p_base_score * v_looprank_multiplier;
  
  RETURN v_weighted_score;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- Update TasteGraph profile with LOOPRank bias
CREATE OR REPLACE FUNCTION update_tastegraph_looprank_profile(
  p_user_id uuid,
  p_memory_id uuid,
  p_looprank numeric,
  p_style_tags text[]
)
RETURNS void AS $$
DECLARE
  v_memory_bias jsonb;
  v_current_profile RECORD;
BEGIN
  -- Get current profile
  SELECT * INTO v_current_profile
  FROM tastegraph_looprank_profiles
  WHERE user_id = p_user_id;
  
  -- Create memory bias entry
  v_memory_bias := jsonb_build_object(
    'memory_id', p_memory_id,
    'looprank', p_looprank,
    'style_tags', p_style_tags,
    'timestamp', now()
  );
  
  -- Insert or update profile
  INSERT INTO tastegraph_looprank_profiles (
    user_id,
    looprank_memory_bias,
    high_impact_memory_count,
    memory_weighted_style_nodes
  ) VALUES (
    p_user_id,
    jsonb_build_array(v_memory_bias),
    CASE WHEN p_looprank >= 75 THEN 1 ELSE 0 END,
    jsonb_build_object(p_style_tags[1], p_looprank)
  )
  ON CONFLICT (user_id) DO UPDATE SET
    looprank_memory_bias = tastegraph_looprank_profiles.looprank_memory_bias || v_memory_bias,
    high_impact_memory_count = CASE 
      WHEN p_looprank >= 75 
      THEN tastegraph_looprank_profiles.high_impact_memory_count + 1 
      ELSE tastegraph_looprank_profiles.high_impact_memory_count 
    END,
    updated_at = now();
END;
$$ LANGUAGE plpgsql;

-- Create marketplace listing from high LOOPRank memory
CREATE OR REPLACE FUNCTION create_marketplace_listing(
  p_memory_id uuid,
  p_user_id uuid,
  p_memory_name text,
  p_looprank numeric,
  p_tier monetization_tier,
  p_licensing_price numeric
)
RETURNS uuid AS $$
DECLARE
  v_listing_id uuid;
  v_listing_number text;
  v_is_featured boolean;
BEGIN
  -- Generate listing number
  v_listing_number := 'MKT-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 9999)::text, 4, '0');
  
  -- Determine if featured
  v_is_featured := p_looprank >= 90 OR p_tier = 'tier_s';
  
  -- Create listing
  INSERT INTO licensing_marketplace_listings (
    listing_number,
    memory_object_id,
    memory_name,
    memory_type,
    owner_user_id,
    looprank,
    tier,
    licensing_price,
    status,
    is_featured,
    featured_until
  ) VALUES (
    v_listing_number,
    p_memory_id,
    p_memory_name,
    'folder',
    p_user_id,
    p_looprank,
    p_tier,
    p_licensing_price,
    'active',
    v_is_featured,
    CASE WHEN v_is_featured THEN now() + interval '7 days' ELSE NULL END
  )
  RETURNING id INTO v_listing_id;
  
  RETURN v_listing_id;
END;
$$ LANGUAGE plpgsql;

-- Record cultural lineage feedback
CREATE OR REPLACE FUNCTION record_cultural_lineage_feedback(
  p_user_id uuid,
  p_memory_id uuid,
  p_looprank numeric,
  p_engagement_type text,
  p_engagement_score numeric
)
RETURNS void AS $$
BEGIN
  INSERT INTO cultural_lineage_feedback (
    user_id,
    source_memory_id,
    source_looprank,
    engagement_type,
    engagement_score,
    bias_future_recommendations,
    recommendation_adjustment
  ) VALUES (
    p_user_id,
    p_memory_id,
    p_looprank,
    p_engagement_type,
    p_engagement_score,
    p_engagement_score >= 7.0,
    CASE WHEN p_engagement_score >= 7.0 THEN 0.3 ELSE 0 END
  );
END;
$$ LANGUAGE plpgsql;

-- Get marketplace recommendations based on TasteGraph × LOOPRank
CREATE OR REPLACE FUNCTION get_tastegraph_marketplace_recommendations(
  p_user_id uuid,
  p_limit integer DEFAULT 10
)
RETURNS TABLE(
  listing_id uuid,
  memory_name text,
  looprank numeric,
  tier monetization_tier,
  price numeric,
  match_score numeric
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    l.id,
    l.memory_name,
    l.looprank,
    l.tier,
    l.licensing_price,
    -- Calculate match score based on user's taste profile
    (
      -- Base LOOPRank alignment
      (l.looprank / 100.0) * 0.4 +
      -- Style node overlap
      (SELECT COUNT(*) * 0.3 FROM unnest(l.style_nodes) AS style 
       WHERE style = ANY(SELECT unnest(t.style_nodes) FROM tastegraph_looprank_profiles t WHERE t.user_id = p_user_id)) +
      -- Cultural contribution boost
      (SELECT COALESCE(t.memory_bias_factor, 1.0) * 0.3 FROM tastegraph_looprank_profiles t WHERE t.user_id = p_user_id)
    )::numeric(5,2) AS match_score
  FROM licensing_marketplace_listings l
  WHERE l.status = 'active'
  ORDER BY match_score DESC, l.looprank DESC
  LIMIT p_limit;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_tastegraph_profiles_user ON tastegraph_looprank_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_memory_weighted_user ON memory_weighted_preferences(user_id);
CREATE INDEX IF NOT EXISTS idx_memory_weighted_memory ON memory_weighted_preferences(memory_object_id);

CREATE INDEX IF NOT EXISTS idx_cultural_feedback_user ON cultural_lineage_feedback(user_id);
CREATE INDEX IF NOT EXISTS idx_cultural_feedback_memory ON cultural_lineage_feedback(source_memory_id);

CREATE INDEX IF NOT EXISTS idx_taste_evolution_user ON taste_evolution_memory_map(user_id);
CREATE INDEX IF NOT EXISTS idx_taste_evolution_style ON taste_evolution_memory_map(emerging_style_node);

CREATE INDEX IF NOT EXISTS idx_marketplace_listings_status ON licensing_marketplace_listings(status) WHERE status = 'active';
CREATE INDEX IF NOT EXISTS idx_marketplace_listings_featured ON licensing_marketplace_listings(is_featured) WHERE is_featured = true;
CREATE INDEX IF NOT EXISTS idx_marketplace_listings_looprank ON licensing_marketplace_listings(looprank DESC);
CREATE INDEX IF NOT EXISTS idx_marketplace_listings_tier ON licensing_marketplace_listings(tier);
CREATE INDEX IF NOT EXISTS idx_marketplace_listings_owner ON licensing_marketplace_listings(owner_user_id);

CREATE INDEX IF NOT EXISTS idx_marketplace_activity_user ON user_marketplace_activity(user_id);
CREATE INDEX IF NOT EXISTS idx_marketplace_activity_listing ON user_marketplace_activity(listing_id);

-- =====================================================
-- ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE tastegraph_looprank_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE memory_weighted_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_lineage_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_evolution_memory_map ENABLE ROW LEVEL SECURITY;
ALTER TABLE licensing_marketplace_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE marketplace_discovery_filters ENABLE ROW LEVEL SECURITY;
ALTER TABLE marketplace_trending_memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_marketplace_activity ENABLE ROW LEVEL SECURITY;

-- Users can view own taste profiles
CREATE POLICY "Users can view own taste profiles"
  ON tastegraph_looprank_profiles FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can update own taste profiles"
  ON tastegraph_looprank_profiles FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid());

-- Users can view own preferences
CREATE POLICY "Users can view own preferences"
  ON memory_weighted_preferences FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Public can view active marketplace listings
CREATE POLICY "Public can view active listings"
  ON licensing_marketplace_listings FOR SELECT
  TO authenticated
  USING (status = 'active');

-- Owners can manage listings
CREATE POLICY "Owners can manage listings"
  ON licensing_marketplace_listings FOR ALL
  TO authenticated
  USING (owner_user_id = auth.uid());

-- Public can view discovery filters
CREATE POLICY "Public can view filters"
  ON marketplace_discovery_filters FOR SELECT
  TO authenticated
  USING (true);

-- Public can view trending
CREATE POLICY "Public can view trending"
  ON marketplace_trending_memories FOR SELECT
  TO authenticated
  USING (true);

-- Users can view own activity
CREATE POLICY "Users can view own activity"
  ON user_marketplace_activity FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own activity"
  ON user_marketplace_activity FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());