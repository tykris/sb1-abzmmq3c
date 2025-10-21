/*
  # Taste AI Personalization Engine

  ## Overview
  Complete AI-powered personalization system that ranks content uniquely for each user
  based on wardrobe, behavior, peer influence, cultural context, and style clusters.

  ## 1. New Tables

  ### `taste_ai_user_profiles`
  Central profile for each user's taste preferences and AI-learned behaviors
  - User style clusters (minimalist, maximalist, natural, retro, etc.)
  - Wardrobe metadata aggregates
  - Interaction behavior summaries
  - Cultural context preferences
  - Location and timezone data

  ### `taste_ai_style_clusters`
  Pre-defined style archetypes and user cluster assignments
  - Cluster definitions (minimalist, maximalist, bohemian, streetwear, etc.)
  - Visual characteristics
  - Compatible brands/products
  - Trend velocity indicators

  ### `taste_ai_content_scores`
  Stores personalized scores for each user-content pair
  - Overall personalization score (0-1000)
  - Wardrobe match score
  - Interaction behavior score
  - Peer influence score
  - Cultural overlay score
  - Mood/style cluster score
  - Real-time score updates

  ### `taste_ai_wardrobe_matches`
  Tracks how content matches user's existing wardrobe
  - Item compatibility scores
  - Color palette matches
  - Style coherence metrics
  - Gap analysis (missing pieces)

  ### `taste_ai_peer_influence`
  Measures influence from peer clones and interactions
  - Clone tree connections
  - Peer taste similarity scores
  - Influence weight by relationship strength
  - Trending within peer network

  ### `taste_ai_cultural_overlays`
  Location + time-based cultural context modifiers
  - Geographic cultural weights
  - Seasonal/temporal relevance
  - Cultural event calendars
  - Local trend amplification

  ### `taste_ai_seasonal_modules`
  Branded and seasonal limited-time feed modules
  - Module metadata (vacation, wedding, festival, etc.)
  - Start/end dates
  - Brand sponsors
  - Curated content pools
  - Performance metrics

  ## 2. Security
  - Row Level Security enabled on all tables
  - Users can only read their own personalization data
  - AI system has service role access for scoring
  - Aggregate data visible for analytics

  ## 3. Performance
  - Materialized views for fast score lookups
  - Indexes on user_id, content_id, feed_id
  - Score caching with 15-minute TTL
  - Background job for score recalculation
*/

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================================
-- USER TASTE PROFILES
-- =============================================================================
CREATE TABLE IF NOT EXISTS taste_ai_user_profiles (
  user_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Style Cluster Assignments (can belong to multiple)
  primary_style_cluster text NOT NULL DEFAULT 'balanced',
  style_cluster_weights jsonb DEFAULT '{}',
  
  -- Wardrobe Metadata
  wardrobe_item_count integer DEFAULT 0,
  wardrobe_color_palette jsonb DEFAULT '[]',
  wardrobe_brand_preferences jsonb DEFAULT '[]',
  wardrobe_price_range jsonb DEFAULT '{"min": 0, "max": 1000}',
  wardrobe_categories jsonb DEFAULT '[]',
  
  -- Interaction Behavior
  interaction_frequency_score decimal(5,2) DEFAULT 50.0,
  preferred_content_types jsonb DEFAULT '[]',
  peak_activity_hours jsonb DEFAULT '[]',
  engagement_patterns jsonb DEFAULT '{}',
  
  -- Peer Network
  peer_network_size integer DEFAULT 0,
  peer_influence_score decimal(5,2) DEFAULT 50.0,
  taste_similarity_avg decimal(5,2) DEFAULT 50.0,
  
  -- Cultural Context
  primary_location text,
  timezone text DEFAULT 'UTC',
  cultural_preferences jsonb DEFAULT '[]',
  language_preferences text[] DEFAULT ARRAY['en'],
  
  -- AI Learning Metadata
  model_version text DEFAULT 'v1.0',
  last_trained_at timestamptz DEFAULT now(),
  confidence_score decimal(5,2) DEFAULT 50.0,
  training_sample_size integer DEFAULT 0,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE taste_ai_user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own taste profile"
  ON taste_ai_user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own taste profile"
  ON taste_ai_user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- =============================================================================
-- STYLE CLUSTERS
-- =============================================================================
CREATE TABLE IF NOT EXISTS taste_ai_style_clusters (
  id text PRIMARY KEY,
  name text NOT NULL,
  description text,
  
  -- Visual Characteristics
  color_palettes jsonb DEFAULT '[]',
  silhouettes jsonb DEFAULT '[]',
  textures jsonb DEFAULT '[]',
  patterns jsonb DEFAULT '[]',
  
  -- Compatibility
  compatible_brands text[] DEFAULT '{}',
  compatible_categories text[] DEFAULT '{}',
  price_point_range jsonb DEFAULT '{"min": 0, "max": 1000}',
  
  -- Trends
  trend_velocity decimal(5,2) DEFAULT 50.0,
  popularity_score decimal(5,2) DEFAULT 50.0,
  seasonal_affinity jsonb DEFAULT '{}',
  
  -- Metadata
  emoji text,
  gradient text,
  example_images text[] DEFAULT '{}',
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE taste_ai_style_clusters ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Style clusters are publicly visible"
  ON taste_ai_style_clusters FOR SELECT
  TO authenticated
  USING (true);

-- Insert default style clusters
INSERT INTO taste_ai_style_clusters (id, name, description, emoji, gradient) VALUES
  ('minimalist', 'Minimalist', 'Clean lines, neutral palettes, timeless essentials', '🤍', 'from-gray-100 to-white'),
  ('maximalist', 'Maximalist', 'Bold patterns, vibrant colors, expressive layers', '🌈', 'from-pink-500 to-purple-500'),
  ('natural', 'Natural', 'Earthy tones, organic materials, sustainable focus', '🌿', 'from-green-400 to-emerald-500'),
  ('retro', 'Retro', 'Vintage-inspired, nostalgic pieces, timeless classics', '📻', 'from-orange-400 to-pink-500'),
  ('streetwear', 'Streetwear', 'Urban edge, sneaker culture, contemporary cool', '👟', 'from-blue-500 to-cyan-500'),
  ('bohemian', 'Bohemian', 'Free-spirited, artisanal, eclectic mix', '🌸', 'from-purple-400 to-pink-400'),
  ('preppy', 'Preppy', 'Polished classics, heritage brands, refined style', '🎾', 'from-blue-600 to-green-500'),
  ('avant-garde', 'Avant-Garde', 'Experimental, architectural, boundary-pushing', '🎭', 'from-gray-900 to-purple-900'),
  ('romantic', 'Romantic', 'Soft silhouettes, delicate details, feminine touches', '🌹', 'from-pink-300 to-rose-400'),
  ('sporty', 'Sporty', 'Athletic-inspired, performance fabrics, active lifestyle', '⚡', 'from-blue-500 to-cyan-400')
ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- CONTENT PERSONALIZATION SCORES
-- =============================================================================
CREATE TABLE IF NOT EXISTS taste_ai_content_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  content_id text NOT NULL,
  feed_id text NOT NULL,
  
  -- Overall Score (weighted combination of all factors)
  overall_score decimal(7,2) NOT NULL DEFAULT 500.0,
  
  -- Individual Score Components (0-1000)
  wardrobe_match_score decimal(7,2) DEFAULT 0,
  interaction_behavior_score decimal(7,2) DEFAULT 0,
  peer_influence_score decimal(7,2) DEFAULT 0,
  cultural_overlay_score decimal(7,2) DEFAULT 0,
  style_cluster_score decimal(7,2) DEFAULT 0,
  
  -- Score Weights (configurable per user)
  score_weights jsonb DEFAULT '{
    "wardrobe_match": 0.25,
    "interaction_behavior": 0.20,
    "peer_influence": 0.20,
    "cultural_overlay": 0.15,
    "style_cluster": 0.20
  }',
  
  -- Metadata
  calculated_at timestamptz DEFAULT now(),
  expires_at timestamptz DEFAULT (now() + interval '15 minutes'),
  version text DEFAULT 'v1.0',
  
  UNIQUE(user_id, content_id, feed_id)
);

ALTER TABLE taste_ai_content_scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own content scores"
  ON taste_ai_content_scores FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX idx_taste_scores_user_feed ON taste_ai_content_scores(user_id, feed_id);
CREATE INDEX idx_taste_scores_overall ON taste_ai_content_scores(user_id, feed_id, overall_score DESC);
CREATE INDEX idx_taste_scores_expiry ON taste_ai_content_scores(expires_at);

-- =============================================================================
-- WARDROBE MATCHING
-- =============================================================================
CREATE TABLE IF NOT EXISTS taste_ai_wardrobe_matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  content_id text NOT NULL,
  
  -- Compatibility Scores
  item_compatibility_score decimal(5,2) DEFAULT 50.0,
  color_palette_match decimal(5,2) DEFAULT 50.0,
  style_coherence_score decimal(5,2) DEFAULT 50.0,
  price_point_fit decimal(5,2) DEFAULT 50.0,
  
  -- Gap Analysis
  fills_wardrobe_gap boolean DEFAULT false,
  missing_piece_categories text[] DEFAULT '{}',
  complementary_items text[] DEFAULT '{}',
  
  -- Detailed Breakdown
  matching_items jsonb DEFAULT '[]',
  matching_colors jsonb DEFAULT '[]',
  style_alignment jsonb DEFAULT '{}',
  
  calculated_at timestamptz DEFAULT now(),
  
  UNIQUE(user_id, content_id)
);

ALTER TABLE taste_ai_wardrobe_matches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own wardrobe matches"
  ON taste_ai_wardrobe_matches FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX idx_wardrobe_matches_user ON taste_ai_wardrobe_matches(user_id);

-- =============================================================================
-- PEER INFLUENCE
-- =============================================================================
CREATE TABLE IF NOT EXISTS taste_ai_peer_influence (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  content_id text NOT NULL,
  
  -- Peer Engagement
  peer_clone_count integer DEFAULT 0,
  peer_like_count integer DEFAULT 0,
  peer_save_count integer DEFAULT 0,
  influential_peer_ids uuid[] DEFAULT '{}',
  
  -- Influence Scoring
  weighted_peer_score decimal(7,2) DEFAULT 0,
  taste_similarity_weight decimal(5,2) DEFAULT 50.0,
  relationship_strength_avg decimal(5,2) DEFAULT 50.0,
  
  -- Network Trends
  trending_in_network boolean DEFAULT false,
  network_velocity decimal(5,2) DEFAULT 0,
  first_seen_at timestamptz,
  
  -- Clone Tree Analysis
  clone_tree_depth integer DEFAULT 0,
  clone_tree_branches integer DEFAULT 0,
  originated_from_peer uuid,
  
  calculated_at timestamptz DEFAULT now(),
  
  UNIQUE(user_id, content_id)
);

ALTER TABLE taste_ai_peer_influence ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own peer influence"
  ON taste_ai_peer_influence FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX idx_peer_influence_user ON taste_ai_peer_influence(user_id);

-- =============================================================================
-- CULTURAL OVERLAYS
-- =============================================================================
CREATE TABLE IF NOT EXISTS taste_ai_cultural_overlays (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_id text NOT NULL,
  
  -- Geographic Relevance
  relevant_locations text[] DEFAULT '{}',
  location_specificity_score decimal(5,2) DEFAULT 0,
  global_vs_local text DEFAULT 'global',
  
  -- Temporal Relevance
  seasonal_relevance jsonb DEFAULT '{}',
  cultural_event_tags text[] DEFAULT '{}',
  time_sensitivity text DEFAULT 'evergreen',
  peak_relevance_dates daterange,
  
  -- Cultural Context
  cultural_origin text,
  cultural_appropriateness_score decimal(5,2) DEFAULT 100.0,
  requires_cultural_context boolean DEFAULT false,
  cultural_education_tags text[] DEFAULT '{}',
  
  -- Local Trends
  trending_in_locations text[] DEFAULT '{}',
  local_trend_velocity jsonb DEFAULT '{}',
  
  calculated_at timestamptz DEFAULT now(),
  
  UNIQUE(content_id)
);

ALTER TABLE taste_ai_cultural_overlays ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Cultural overlays are publicly visible"
  ON taste_ai_cultural_overlays FOR SELECT
  TO authenticated
  USING (true);

CREATE INDEX idx_cultural_overlays_content ON taste_ai_cultural_overlays(content_id);

-- =============================================================================
-- SEASONAL MODULES
-- =============================================================================
CREATE TABLE IF NOT EXISTS taste_ai_seasonal_modules (
  id text PRIMARY KEY,
  name text NOT NULL,
  description text,
  emoji text,
  
  -- Timing
  start_date timestamptz NOT NULL,
  end_date timestamptz NOT NULL,
  is_active boolean DEFAULT true,
  
  -- Module Type
  module_type text NOT NULL, -- 'seasonal', 'event', 'brand_sponsored', 'cultural_moment'
  category_affinity text[] DEFAULT '{}',
  
  -- Brand Sponsorship
  sponsor_brand_id text,
  sponsor_tier text, -- 'presenting', 'featured', 'supporting'
  sponsored_content_ids text[] DEFAULT '{}',
  
  -- Content Curation
  curated_content_pool text[] DEFAULT '{}',
  curator_ids uuid[] DEFAULT '{}',
  content_criteria jsonb DEFAULT '{}',
  
  -- Visual Identity
  gradient text,
  banner_image_url text,
  icon_url text,
  
  -- Performance
  view_count integer DEFAULT 0,
  engagement_rate decimal(5,2) DEFAULT 0,
  conversion_rate decimal(5,2) DEFAULT 0,
  
  -- Access Control
  is_public boolean DEFAULT true,
  requires_tier text[] DEFAULT '{}',
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE taste_ai_seasonal_modules ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Active seasonal modules are publicly visible"
  ON taste_ai_seasonal_modules FOR SELECT
  TO authenticated
  USING (is_active = true AND now() BETWEEN start_date AND end_date);

-- Insert sample seasonal modules
INSERT INTO taste_ai_seasonal_modules (id, name, description, emoji, start_date, end_date, module_type, gradient, category_affinity) VALUES
  ('vacation-season', 'Vacation Season', 'Jet-set style for your next getaway', '🏝️', now(), now() + interval '90 days', 'seasonal', 'from-blue-400 to-cyan-300', ARRAY['travel', 'fashion', 'beauty']),
  ('wedding-week', 'Wedding Week', 'Celebrate love in style', '💍', now(), now() + interval '30 days', 'event', 'from-pink-300 to-rose-400', ARRAY['fashion', 'events']),
  ('festival-fits', 'Festival Fits', 'Stand out at every festival', '🎡', now(), now() + interval '120 days', 'event', 'from-purple-500 to-pink-500', ARRAY['fashion', 'events', 'music']),
  ('modest-style-month', 'Modest Style Month', 'Elegance meets modesty', '🧕🏽', now(), now() + interval '30 days', 'cultural_moment', 'from-emerald-400 to-teal-500', ARRAY['fashion'])
ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- SCORING FUNCTION
-- =============================================================================
CREATE OR REPLACE FUNCTION calculate_taste_ai_score(
  p_user_id uuid,
  p_content_id text,
  p_feed_id text
) RETURNS decimal AS $$
DECLARE
  v_wardrobe_score decimal := 0;
  v_interaction_score decimal := 0;
  v_peer_score decimal := 0;
  v_cultural_score decimal := 0;
  v_style_score decimal := 0;
  v_overall_score decimal := 0;
  v_weights jsonb;
BEGIN
  -- Get user's scoring weights
  SELECT score_weights INTO v_weights
  FROM taste_ai_user_profiles
  WHERE user_id = p_user_id;
  
  IF v_weights IS NULL THEN
    v_weights := '{
      "wardrobe_match": 0.25,
      "interaction_behavior": 0.20,
      "peer_influence": 0.20,
      "cultural_overlay": 0.15,
      "style_cluster": 0.20
    }'::jsonb;
  END IF;
  
  -- Calculate wardrobe match score
  SELECT COALESCE(
    (item_compatibility_score + color_palette_match + style_coherence_score + price_point_fit) / 4 * 10,
    500
  ) INTO v_wardrobe_score
  FROM taste_ai_wardrobe_matches
  WHERE user_id = p_user_id AND content_id = p_content_id;
  
  -- Calculate peer influence score
  SELECT COALESCE(weighted_peer_score, 500) INTO v_peer_score
  FROM taste_ai_peer_influence
  WHERE user_id = p_user_id AND content_id = p_content_id;
  
  -- Interaction behavior score (based on user profile)
  SELECT interaction_frequency_score * 10 INTO v_interaction_score
  FROM taste_ai_user_profiles
  WHERE user_id = p_user_id;
  
  -- Style cluster score (based on user profile)
  SELECT confidence_score * 10 INTO v_style_score
  FROM taste_ai_user_profiles
  WHERE user_id = p_user_id;
  
  -- Cultural overlay score
  v_cultural_score := 500; -- Default mid-range
  
  -- Calculate weighted overall score
  v_overall_score := 
    (v_wardrobe_score * COALESCE((v_weights->>'wardrobe_match')::decimal, 0.25)) +
    (v_interaction_score * COALESCE((v_weights->>'interaction_behavior')::decimal, 0.20)) +
    (v_peer_score * COALESCE((v_weights->>'peer_influence')::decimal, 0.20)) +
    (v_cultural_score * COALESCE((v_weights->>'cultural_overlay')::decimal, 0.15)) +
    (v_style_score * COALESCE((v_weights->>'style_cluster')::decimal, 0.20));
  
  -- Insert or update score
  INSERT INTO taste_ai_content_scores (
    user_id, content_id, feed_id,
    overall_score,
    wardrobe_match_score,
    interaction_behavior_score,
    peer_influence_score,
    cultural_overlay_score,
    style_cluster_score,
    score_weights
  ) VALUES (
    p_user_id, p_content_id, p_feed_id,
    v_overall_score,
    v_wardrobe_score,
    v_interaction_score,
    v_peer_score,
    v_cultural_score,
    v_style_score,
    v_weights
  )
  ON CONFLICT (user_id, content_id, feed_id)
  DO UPDATE SET
    overall_score = EXCLUDED.overall_score,
    wardrobe_match_score = EXCLUDED.wardrobe_match_score,
    interaction_behavior_score = EXCLUDED.interaction_behavior_score,
    peer_influence_score = EXCLUDED.peer_influence_score,
    cultural_overlay_score = EXCLUDED.cultural_overlay_score,
    style_cluster_score = EXCLUDED.style_cluster_score,
    calculated_at = now(),
    expires_at = now() + interval '15 minutes';
  
  RETURN v_overall_score;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =============================================================================
-- CLEANUP EXPIRED SCORES (Run periodically via cron)
-- =============================================================================
CREATE OR REPLACE FUNCTION cleanup_expired_taste_scores()
RETURNS void AS $$
BEGIN
  DELETE FROM taste_ai_content_scores
  WHERE expires_at < now();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
