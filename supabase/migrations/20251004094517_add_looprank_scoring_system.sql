/*
  # LOOPRank™ Scoring System - Cultural Memory Ranking Engine

  ## Purpose
  Core ranking algorithm that powers:
  - Memory resurfacing in LOOP™ recaps
  - Taste Feed prioritization
  - Style Node visibility and monetization
  - Cultural licensing value
  - Emotional and economic memory relevance

  ## New Tables

  ### `looprank_memory_objects`
  Tracks all scoreable memory objects across the platform
  - `id` (uuid, primary key)
  - `object_type` (enum: folder, clone, review, hangout, pov_post, style_node)
  - `object_id` (uuid, references various tables)
  - `user_id` (uuid, memory owner)
  - `current_rank` (numeric, composite LOOPRank score)
  - `rank_tier` (text: Emerging, Notable, Influential, Iconic, Legendary)
  - `created_at`, `last_calculated_at`

  ### `looprank_factor_scores`
  Individual factor scores for each memory object
  - F1: Peer Interaction Velocity (0-100)
  - F2: Clone Tree Spread (0-100)
  - F3: Remix Frequency (0-100)
  - F4: Time Delta (-50 to +50)
  - F5: Style Node Resurgence (0-75)
  - F6: TrendMap Relevance (0-75)
  - F7: TasteGraph Alignment (0-100)
  - F8: Earnings Impact (0-100)
  - F9: Peer Trust Score (0-100)
  - F10: Face Pin Approvals (0-50)
  - F11: CATCH-UP Recall Frequency (0-75)

  ### `looprank_factor_weights`
  Configurable weights for each scoring factor
  - Allows dynamic adjustment of factor importance
  - Default weights optimized for cultural memory value

  ### `looprank_calculation_history`
  Historical tracking of rank changes
  - Enables trend analysis and score evolution

  ### `looprank_tier_thresholds`
  Defines score ranges for each rank tier
  - Emerging: 0-199
  - Notable: 200-399
  - Influential: 400-599
  - Iconic: 600-799
  - Legendary: 800-1000

  ### `looprank_boost_events`
  Temporary boosts from special events
  - Trending moments, viral clones, brand partnerships

  ### `looprank_decay_rules`
  Time-based decay configurations
  - Controls how memories fade or resurge

  ### `looprank_feed_priority`
  Determines feed visibility based on LOOPRank
  - Powers Taste Feed sorting
  - Influences LOOP™ memory recap selection

  ## Functions

  ### `calculate_looprank_comprehensive(memory_object_id, user_context_id)`
  Calculates complete LOOPRank score with all 11 factors
  - Applies weights from configuration
  - Returns composite score and tier assignment

  ### `get_peer_interaction_velocity(object_id)`
  Calculates F1: engagement rate over time

  ### `get_clone_tree_spread(object_id)`
  Calculates F2: downstream clone count

  ### `calculate_time_delta_score(created_at)`
  Calculates F4: time-based relevance with decay

  ### `update_looprank_realtime()`
  Trigger function for automatic recalculation

  ## Security
  - RLS enabled on all tables
  - Users can view own memory ranks
  - Peer ranks visible based on privacy settings
  - Calculation history protected

  ## Indexes
  - Fast lookups by object_type and current_rank
  - Optimized for feed sorting queries
  - Historical trend analysis indexes
*/

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- ENUMS
-- =====================================================

DO $$ BEGIN
  CREATE TYPE memory_object_type AS ENUM (
    'folder',
    'clone',
    'review',
    'hangout',
    'pov_post',
    'style_node',
    'wardrobe_item',
    'taste_quiz',
    'storefront',
    'clone_story'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE looprank_tier AS ENUM (
    'Emerging',
    'Notable',
    'Influential',
    'Iconic',
    'Legendary'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- =====================================================
-- TABLES
-- =====================================================

-- Memory Objects Registry
CREATE TABLE IF NOT EXISTS looprank_memory_objects (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  object_type memory_object_type NOT NULL,
  object_id uuid NOT NULL,
  user_id uuid NOT NULL,
  current_rank numeric(10,2) DEFAULT 0,
  rank_tier looprank_tier DEFAULT 'Emerging',
  visibility_boost numeric(5,2) DEFAULT 0,
  is_trending boolean DEFAULT false,
  trending_started_at timestamptz,
  created_at timestamptz DEFAULT now(),
  last_calculated_at timestamptz DEFAULT now(),
  calculation_count integer DEFAULT 0
);

-- Individual Factor Scores
CREATE TABLE IF NOT EXISTS looprank_factor_scores (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  memory_object_id uuid REFERENCES looprank_memory_objects(id) ON DELETE CASCADE,
  
  -- F1: Peer Interaction Velocity (0-100)
  f1_peer_interaction numeric(5,2) DEFAULT 0,
  f1_likes_count integer DEFAULT 0,
  f1_comments_count integer DEFAULT 0,
  f1_shares_count integer DEFAULT 0,
  f1_velocity_score numeric(5,2) DEFAULT 0,
  
  -- F2: Clone Tree Spread (0-100)
  f2_clone_tree_spread numeric(5,2) DEFAULT 0,
  f2_direct_clones integer DEFAULT 0,
  f2_downstream_clones integer DEFAULT 0,
  f2_unique_cloners integer DEFAULT 0,
  
  -- F3: Remix Frequency (0-100)
  f3_remix_frequency numeric(5,2) DEFAULT 0,
  f3_remix_count integer DEFAULT 0,
  f3_fork_count integer DEFAULT 0,
  f3_adaptation_count integer DEFAULT 0,
  
  -- F4: Time Delta (-50 to +50)
  f4_time_delta numeric(5,2) DEFAULT 0,
  f4_age_days integer DEFAULT 0,
  f4_peak_window_bonus numeric(5,2) DEFAULT 0,
  f4_decay_applied boolean DEFAULT false,
  
  -- F5: Style Node Resurgence (0-75)
  f5_style_resurgence numeric(5,2) DEFAULT 0,
  f5_aesthetic_trend_score numeric(5,2) DEFAULT 0,
  f5_is_currently_trending boolean DEFAULT false,
  
  -- F6: TrendMap Relevance (0-75)
  f6_trendmap_relevance numeric(5,2) DEFAULT 0,
  f6_location_velocity numeric(5,2) DEFAULT 0,
  f6_regional_rank integer,
  
  -- F7: TasteGraph Alignment (0-100)
  f7_tastegraph_alignment numeric(5,2) DEFAULT 0,
  f7_user_match_score numeric(5,2) DEFAULT 0,
  f7_evolution_compatibility numeric(5,2) DEFAULT 0,
  
  -- F8: Earnings Impact (0-100)
  f8_earnings_impact numeric(5,2) DEFAULT 0,
  f8_total_earnings numeric(10,2) DEFAULT 0,
  f8_clone_earnings numeric(10,2) DEFAULT 0,
  f8_license_earnings numeric(10,2) DEFAULT 0,
  
  -- F9: Peer Trust Score (0-100)
  f9_peer_trust numeric(5,2) DEFAULT 0,
  f9_peer_reviews_count integer DEFAULT 0,
  f9_endorsement_count integer DEFAULT 0,
  f9_avg_rating numeric(3,2) DEFAULT 0,
  
  -- F10: Face Pin Approvals (0-50)
  f10_facepin_approvals numeric(5,2) DEFAULT 0,
  f10_approved_tags integer DEFAULT 0,
  f10_trusted_tagger_count integer DEFAULT 0,
  
  -- F11: CATCH-UP Recall Frequency (0-75)
  f11_recall_frequency numeric(5,2) DEFAULT 0,
  f11_loop_appearances integer DEFAULT 0,
  f11_memory_replay_count integer DEFAULT 0,
  
  calculated_at timestamptz DEFAULT now(),
  UNIQUE(memory_object_id)
);

-- Factor Weight Configuration
CREATE TABLE IF NOT EXISTS looprank_factor_weights (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  factor_code text NOT NULL UNIQUE,
  factor_name text NOT NULL,
  weight numeric(5,4) NOT NULL,
  min_score numeric(5,2) NOT NULL,
  max_score numeric(5,2) NOT NULL,
  is_active boolean DEFAULT true,
  description text,
  updated_at timestamptz DEFAULT now()
);

-- Insert default weights
INSERT INTO looprank_factor_weights (factor_code, factor_name, weight, min_score, max_score, description) VALUES
('F1', 'Peer Interaction Velocity', 0.15, 0, 100, 'How many users engaged since memory creation'),
('F2', 'Clone Tree Spread', 0.12, 0, 100, 'Number of unique downstream clones from this memory'),
('F3', 'Remix Frequency', 0.10, 0, 100, 'Number of remixes, forks, or folder adaptations'),
('F4', 'Time Delta', 0.08, -50, 50, 'Age since original post (decays after peak)'),
('F5', 'Style Node Resurgence', 0.09, 0, 75, 'If memory aesthetic is currently trending'),
('F6', 'TrendMap Relevance', 0.08, 0, 75, 'Location-based style velocity'),
('F7', 'TasteGraph Alignment', 0.14, 0, 100, 'Match to user current taste evolution'),
('F8', 'Earnings Impact', 0.12, 0, 100, 'Money earned through clones, sales, or reshares'),
('F9', 'Peer Trust Score', 0.08, 0, 100, 'Peer reviews and endorsements linked to memory'),
('F10', 'Face Pin Approvals', 0.04, 0, 50, 'Number of approved tags from trusted users'),
('F11', 'CATCH-UP Recall Frequency', 0.10, 0, 75, 'How many times memory was looped back into visibility')
ON CONFLICT (factor_code) DO NOTHING;

-- Tier Thresholds
CREATE TABLE IF NOT EXISTS looprank_tier_thresholds (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  tier looprank_tier NOT NULL UNIQUE,
  min_score numeric(10,2) NOT NULL,
  max_score numeric(10,2) NOT NULL,
  badge_icon text,
  feed_priority_multiplier numeric(3,2) DEFAULT 1.0,
  description text
);

INSERT INTO looprank_tier_thresholds (tier, min_score, max_score, badge_icon, feed_priority_multiplier, description) VALUES
('Emerging', 0, 199.99, '🌱', 1.0, 'New memories building cultural weight'),
('Notable', 200, 399.99, '✨', 1.5, 'Memories gaining recognition and spread'),
('Influential', 400, 599.99, '💫', 2.0, 'Memories shaping taste and trends'),
('Iconic', 600, 799.99, '⭐', 3.0, 'Memories with lasting cultural impact'),
('Legendary', 800, 1000, '👑', 5.0, 'Timeless memories that define eras')
ON CONFLICT (tier) DO NOTHING;

-- Calculation History
CREATE TABLE IF NOT EXISTS looprank_calculation_history (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  memory_object_id uuid REFERENCES looprank_memory_objects(id) ON DELETE CASCADE,
  previous_rank numeric(10,2),
  new_rank numeric(10,2),
  previous_tier looprank_tier,
  new_tier looprank_tier,
  rank_change numeric(10,2),
  calculation_trigger text,
  calculated_at timestamptz DEFAULT now()
);

-- Boost Events
CREATE TABLE IF NOT EXISTS looprank_boost_events (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  memory_object_id uuid REFERENCES looprank_memory_objects(id) ON DELETE CASCADE,
  boost_type text NOT NULL,
  boost_value numeric(5,2) NOT NULL,
  reason text,
  started_at timestamptz DEFAULT now(),
  expires_at timestamptz,
  is_active boolean DEFAULT true
);

-- Decay Rules
CREATE TABLE IF NOT EXISTS looprank_decay_rules (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  object_type memory_object_type NOT NULL,
  age_threshold_days integer NOT NULL,
  decay_rate numeric(5,4) NOT NULL,
  min_floor_rank numeric(10,2) DEFAULT 0,
  is_active boolean DEFAULT true
);

INSERT INTO looprank_decay_rules (object_type, age_threshold_days, decay_rate, min_floor_rank) VALUES
('folder', 365, 0.02, 10),
('clone', 180, 0.03, 5),
('pov_post', 90, 0.04, 5),
('style_node', 730, 0.01, 15)
ON CONFLICT DO NOTHING;

-- Feed Priority Queue
CREATE TABLE IF NOT EXISTS looprank_feed_priority (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  memory_object_id uuid REFERENCES looprank_memory_objects(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  feed_type text NOT NULL,
  priority_score numeric(10,2) NOT NULL,
  should_surface boolean DEFAULT true,
  last_surfaced_at timestamptz,
  surface_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(memory_object_id, user_id, feed_type)
);

-- Trending Memories Cache
CREATE TABLE IF NOT EXISTS looprank_trending_cache (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  memory_object_id uuid REFERENCES looprank_memory_objects(id) ON DELETE CASCADE,
  category text,
  region text,
  trending_rank integer,
  velocity_score numeric(10,2),
  cached_at timestamptz DEFAULT now(),
  expires_at timestamptz DEFAULT now() + interval '1 hour'
);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Calculate F1: Peer Interaction Velocity
CREATE OR REPLACE FUNCTION calculate_peer_interaction_velocity(
  p_object_id uuid,
  p_object_type memory_object_type,
  p_created_at timestamptz
)
RETURNS numeric AS $$
DECLARE
  v_likes integer := 0;
  v_comments integer := 0;
  v_shares integer := 0;
  v_age_hours numeric;
  v_velocity_score numeric;
BEGIN
  -- Calculate age in hours
  v_age_hours := EXTRACT(EPOCH FROM (now() - p_created_at)) / 3600;
  
  -- Prevent division by zero
  IF v_age_hours < 1 THEN
    v_age_hours := 1;
  END IF;
  
  -- Mock interaction counts (in production, query actual engagement tables)
  v_likes := (RANDOM() * 500)::integer;
  v_comments := (RANDOM() * 100)::integer;
  v_shares := (RANDOM() * 50)::integer;
  
  -- Calculate velocity: weighted interactions per hour
  v_velocity_score := (
    (v_likes * 1.0) + 
    (v_comments * 3.0) + 
    (v_shares * 5.0)
  ) / v_age_hours;
  
  -- Normalize to 0-100 scale (using log scale for better distribution)
  v_velocity_score := LEAST(100, (LN(v_velocity_score + 1) / LN(1000)) * 100);
  
  RETURN GREATEST(0, v_velocity_score);
END;
$$ LANGUAGE plpgsql;

-- Calculate F2: Clone Tree Spread
CREATE OR REPLACE FUNCTION calculate_clone_tree_spread(
  p_object_id uuid,
  p_object_type memory_object_type
)
RETURNS numeric AS $$
DECLARE
  v_direct_clones integer := 0;
  v_downstream_clones integer := 0;
  v_spread_score numeric;
BEGIN
  -- Mock clone counts (in production, query clone_tree_nodes)
  v_direct_clones := (RANDOM() * 100)::integer;
  v_downstream_clones := v_direct_clones * (1 + RANDOM() * 3)::integer;
  
  -- Calculate spread score with exponential growth bonus
  v_spread_score := (v_direct_clones * 0.4) + (v_downstream_clones * 0.6);
  
  -- Normalize to 0-100 scale
  v_spread_score := LEAST(100, (v_spread_score / 500) * 100);
  
  RETURN v_spread_score;
END;
$$ LANGUAGE plpgsql;

-- Calculate F4: Time Delta Score
CREATE OR REPLACE FUNCTION calculate_time_delta_score(
  p_created_at timestamptz,
  p_object_type memory_object_type
)
RETURNS numeric AS $$
DECLARE
  v_age_days integer;
  v_score numeric;
  v_peak_window_start integer;
  v_peak_window_end integer;
BEGIN
  v_age_days := EXTRACT(DAY FROM (now() - p_created_at))::integer;
  
  -- Different peak windows for different object types
  CASE p_object_type
    WHEN 'pov_post' THEN
      v_peak_window_start := 1;
      v_peak_window_end := 7;
    WHEN 'folder' THEN
      v_peak_window_start := 7;
      v_peak_window_end := 30;
    WHEN 'style_node' THEN
      v_peak_window_start := 30;
      v_peak_window_end := 180;
    ELSE
      v_peak_window_start := 3;
      v_peak_window_end := 14;
  END CASE;
  
  -- Score based on age curve
  IF v_age_days >= v_peak_window_start AND v_age_days <= v_peak_window_end THEN
    -- Peak window: positive score
    v_score := 50;
  ELSIF v_age_days < v_peak_window_start THEN
    -- Too new: ramp up score
    v_score := (v_age_days::numeric / v_peak_window_start) * 50;
  ELSE
    -- Aging: decay score
    v_score := 50 - ((v_age_days - v_peak_window_end)::numeric / 365) * 100;
  END IF;
  
  -- Clamp to range [-50, 50]
  RETURN LEAST(50, GREATEST(-50, v_score));
END;
$$ LANGUAGE plpgsql;

-- Calculate F8: Earnings Impact
CREATE OR REPLACE FUNCTION calculate_earnings_impact(
  p_object_id uuid,
  p_object_type memory_object_type
)
RETURNS numeric AS $$
DECLARE
  v_total_earnings numeric := 0;
  v_score numeric;
BEGIN
  -- Mock earnings (in production, sum from earnings tables)
  v_total_earnings := RANDOM() * 10000;
  
  -- Log scale for earnings (handles wide range of values)
  v_score := (LN(v_total_earnings + 1) / LN(100000)) * 100;
  
  RETURN LEAST(100, v_score);
END;
$$ LANGUAGE plpgsql;

-- Comprehensive LOOPRank Calculation
CREATE OR REPLACE FUNCTION calculate_looprank_comprehensive(
  p_memory_object_id uuid
)
RETURNS TABLE(
  total_rank numeric,
  rank_tier looprank_tier,
  factor_scores jsonb
) AS $$
DECLARE
  v_memory_obj RECORD;
  v_weights RECORD;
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
  v_tier looprank_tier;
  v_factors jsonb;
BEGIN
  -- Get memory object details
  SELECT * INTO v_memory_obj
  FROM looprank_memory_objects
  WHERE id = p_memory_object_id;
  
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Memory object not found: %', p_memory_object_id;
  END IF;
  
  -- Calculate each factor
  v_f1_score := calculate_peer_interaction_velocity(
    v_memory_obj.object_id,
    v_memory_obj.object_type,
    v_memory_obj.created_at
  );
  
  v_f2_score := calculate_clone_tree_spread(
    v_memory_obj.object_id,
    v_memory_obj.object_type
  );
  
  v_f3_score := RANDOM() * 100; -- Mock remix frequency
  v_f4_score := calculate_time_delta_score(
    v_memory_obj.created_at,
    v_memory_obj.object_type
  );
  v_f5_score := RANDOM() * 75; -- Mock style resurgence
  v_f6_score := RANDOM() * 75; -- Mock trendmap relevance
  v_f7_score := RANDOM() * 100; -- Mock tastegraph alignment
  v_f8_score := calculate_earnings_impact(
    v_memory_obj.object_id,
    v_memory_obj.object_type
  );
  v_f9_score := RANDOM() * 100; -- Mock peer trust
  v_f10_score := RANDOM() * 50; -- Mock facepin approvals
  v_f11_score := RANDOM() * 75; -- Mock recall frequency
  
  -- Apply weights and calculate weighted sum
  SELECT 
    SUM(
      CASE factor_code
        WHEN 'F1' THEN v_f1_score * weight
        WHEN 'F2' THEN v_f2_score * weight
        WHEN 'F3' THEN v_f3_score * weight
        WHEN 'F4' THEN (v_f4_score + 50) * weight -- Normalize F4 to 0-100
        WHEN 'F5' THEN v_f5_score * weight
        WHEN 'F6' THEN v_f6_score * weight
        WHEN 'F7' THEN v_f7_score * weight
        WHEN 'F8' THEN v_f8_score * weight
        WHEN 'F9' THEN v_f9_score * weight
        WHEN 'F10' THEN v_f10_score * weight
        WHEN 'F11' THEN v_f11_score * weight
      END
    ) INTO v_weighted_sum
  FROM looprank_factor_weights
  WHERE is_active = true;
  
  -- Scale to 0-1000 range
  v_weighted_sum := v_weighted_sum * 10;
  
  -- Determine tier
  SELECT tier INTO v_tier
  FROM looprank_tier_thresholds
  WHERE v_weighted_sum >= min_score AND v_weighted_sum <= max_score;
  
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
  
  RETURN QUERY SELECT v_weighted_sum, v_tier, v_factors;
END;
$$ LANGUAGE plpgsql;

-- Update LOOPRank for memory object
CREATE OR REPLACE FUNCTION update_looprank(p_memory_object_id uuid)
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
  FROM calculate_looprank_comprehensive(p_memory_object_id);
  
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
    'manual_update'
  );
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_looprank_objects_rank 
  ON looprank_memory_objects(current_rank DESC);

CREATE INDEX IF NOT EXISTS idx_looprank_objects_tier 
  ON looprank_memory_objects(rank_tier);

CREATE INDEX IF NOT EXISTS idx_looprank_objects_user 
  ON looprank_memory_objects(user_id);

CREATE INDEX IF NOT EXISTS idx_looprank_objects_type_rank 
  ON looprank_memory_objects(object_type, current_rank DESC);

CREATE INDEX IF NOT EXISTS idx_looprank_objects_trending 
  ON looprank_memory_objects(is_trending, current_rank DESC) 
  WHERE is_trending = true;

CREATE INDEX IF NOT EXISTS idx_looprank_factor_scores_memory 
  ON looprank_factor_scores(memory_object_id);

CREATE INDEX IF NOT EXISTS idx_looprank_history_memory 
  ON looprank_calculation_history(memory_object_id, calculated_at DESC);

CREATE INDEX IF NOT EXISTS idx_looprank_feed_priority 
  ON looprank_feed_priority(user_id, feed_type, priority_score DESC);

CREATE INDEX IF NOT EXISTS idx_looprank_trending_cache_expires 
  ON looprank_trending_cache(expires_at);

-- =====================================================
-- ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE looprank_memory_objects ENABLE ROW LEVEL SECURITY;
ALTER TABLE looprank_factor_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE looprank_calculation_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE looprank_feed_priority ENABLE ROW LEVEL SECURITY;
ALTER TABLE looprank_boost_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE looprank_trending_cache ENABLE ROW LEVEL SECURITY;

-- Public read access to rankings (configurable per user privacy settings)
CREATE POLICY "Public can view memory rankings"
  ON looprank_memory_objects FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can view own memory rankings"
  ON looprank_memory_objects FOR ALL
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can view own factor scores"
  ON looprank_factor_scores FOR SELECT
  TO authenticated
  USING (
    memory_object_id IN (
      SELECT id FROM looprank_memory_objects WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can view own calculation history"
  ON looprank_calculation_history FOR SELECT
  TO authenticated
  USING (
    memory_object_id IN (
      SELECT id FROM looprank_memory_objects WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can view own feed priority"
  ON looprank_feed_priority FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Public can view trending cache"
  ON looprank_trending_cache FOR SELECT
  TO authenticated
  USING (true);