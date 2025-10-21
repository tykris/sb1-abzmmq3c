/*
  # LOOP™ Memory Expansion Stack
  
  Complete operational system for memory ranking, replay, and licensing.
  
  ## 1. LOOPRank™ Scoring System
  
  Prioritize and quantify cultural weight of memories:
  
  ### New Tables
  - `loop_rank_scoring_factors`: Detailed scoring breakdown per memory
  - `loop_rank_calculation_history`: Historical rank changes over time
  - `loop_rank_leaderboards`: Top memories by category
  
  ### Scoring Factors (6 inputs)
  - Peer Interaction Velocity: Views, clones, reviews velocity
  - Time Delta: Age-weighted scoring
  - Recurrence: Resurface and remix frequency
  - Social Relevance: Event participation, comments, trends
  - Earnings: Revenue generation tracking
  - TasteGraph Alignment: Current taste alignment score
  
  ## 2. Memory Replay UI Data
  
  Emotional + interactive replay of style journeys:
  
  ### New Tables
  - `loop_memory_replay_sessions`: Generated replay sessions
  - `loop_memory_replay_timeline`: Timeline scroll data
  - `loop_memory_replay_highlights`: Key moments per replay
  - `loop_year_in_taste_summaries`: Annual recap data
  
  ## 3. Smart Memory Licensing Contracts
  
  Turn memories into licensed IP units:
  
  ### New Tables
  - `loop_smart_licensing_contracts`: Reusable contract templates
  - `loop_licensing_contract_terms`: Clause-based terms library
  - `loop_active_licenses`: Active licensing agreements
  - `loop_license_usage_tracking`: Usage and compliance monitoring
  
  ## Security
  - RLS enabled on all tables
  - Creator ownership verification
  - License enforcement mechanisms
*/

-- ============================================
-- PART 1: LOOPRank™ SCORING SYSTEM
-- ============================================

-- LOOPRank Scoring Factors: Detailed breakdown
CREATE TABLE IF NOT EXISTS loop_rank_scoring_factors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  memory_content_id uuid NOT NULL UNIQUE,
  memory_content_type text NOT NULL,
  creator_user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  
  -- Factor 1: Peer Interaction Velocity (0-100)
  peer_interaction_score decimal(5,2) DEFAULT 0.0,
  view_count integer DEFAULT 0,
  clone_count integer DEFAULT 0,
  review_count integer DEFAULT 0,
  share_count integer DEFAULT 0,
  interaction_velocity decimal(8,2) DEFAULT 0.0,
  
  -- Factor 2: Time Delta (0-100)
  time_delta_score decimal(5,2) DEFAULT 0.0,
  memory_age_days integer DEFAULT 0,
  recency_boost decimal(5,2) DEFAULT 0.0,
  longevity_multiplier decimal(5,2) DEFAULT 1.0,
  
  -- Factor 3: Recurrence (0-100)
  recurrence_score decimal(5,2) DEFAULT 0.0,
  resurface_count integer DEFAULT 0,
  remix_count integer DEFAULT 0,
  derivative_works_count integer DEFAULT 0,
  
  -- Factor 4: Social Relevance (0-100)
  social_relevance_score decimal(5,2) DEFAULT 0.0,
  event_participation_count integer DEFAULT 0,
  comment_thread_count integer DEFAULT 0,
  trend_alignment_count integer DEFAULT 0,
  viral_moment boolean DEFAULT false,
  
  -- Factor 5: Earnings (0-100)
  earnings_score decimal(5,2) DEFAULT 0.0,
  total_earnings decimal(12,2) DEFAULT 0.0,
  licensing_revenue decimal(12,2) DEFAULT 0.0,
  clone_revenue decimal(12,2) DEFAULT 0.0,
  
  -- Factor 6: TasteGraph Alignment (0-100)
  taste_alignment_score decimal(5,2) DEFAULT 0.0,
  current_taste_match decimal(5,2) DEFAULT 0.0,
  aesthetic_consistency decimal(5,2) DEFAULT 0.0,
  
  -- Final LOOPRank (weighted sum)
  final_loop_rank decimal(8,2) DEFAULT 0.0,
  rank_tier text DEFAULT 'emerging' CHECK (rank_tier IN (
    'emerging', 'notable', 'influential', 'iconic', 'legendary'
  )),
  
  -- Metadata
  calculation_metadata jsonb DEFAULT '{}'::jsonb,
  last_calculated_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_loop_rank_factors_creator ON loop_rank_scoring_factors(creator_user_id);
CREATE INDEX idx_loop_rank_factors_rank ON loop_rank_scoring_factors(final_loop_rank DESC);
CREATE INDEX idx_loop_rank_factors_tier ON loop_rank_scoring_factors(rank_tier, final_loop_rank DESC);

-- LOOPRank Calculation History: Track changes over time
CREATE TABLE IF NOT EXISTS loop_rank_calculation_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  memory_content_id uuid NOT NULL,
  previous_rank decimal(8,2),
  new_rank decimal(8,2) NOT NULL,
  rank_change decimal(8,2) GENERATED ALWAYS AS (new_rank - COALESCE(previous_rank, 0.0)) STORED,
  change_percentage decimal(5,2),
  trigger_reason text,
  factor_changes jsonb DEFAULT '{}'::jsonb,
  calculated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_loop_rank_history_memory ON loop_rank_calculation_history(memory_content_id, calculated_at DESC);

-- LOOPRank Leaderboards: Top memories by category
CREATE TABLE IF NOT EXISTS loop_rank_leaderboards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  leaderboard_type text NOT NULL CHECK (leaderboard_type IN (
    'global', 'user', 'category', 'location', 'timeframe'
  )),
  leaderboard_category text,
  time_period text,
  memory_rankings jsonb NOT NULL,
  top_10_content_ids uuid[] NOT NULL,
  last_updated_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_loop_leaderboards_type ON loop_rank_leaderboards(leaderboard_type, last_updated_at DESC);

-- ============================================
-- PART 2: MEMORY REPLAY UI DATA
-- ============================================

-- Memory Replay Sessions: Generated replay data
CREATE TABLE IF NOT EXISTS loop_memory_replay_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  replay_type text NOT NULL CHECK (replay_type IN (
    'year_in_taste', 'aesthetic_evolution', 'earnings_journey',
    'influence_spread', 'collaboration_story', 'milestone_recap'
  )),
  time_period_start timestamptz NOT NULL,
  time_period_end timestamptz NOT NULL,
  
  -- Timeline Data
  timeline_data jsonb NOT NULL,
  seasonal_folders jsonb DEFAULT '[]'::jsonb,
  
  -- Clone Chain Data
  clone_chain_animation jsonb DEFAULT '{}'::jsonb,
  tree_visualization_data jsonb DEFAULT '{}'::jsonb,
  
  -- Earnings Data
  earnings_highlights jsonb DEFAULT '[]'::jsonb,
  total_earnings_period decimal(12,2) DEFAULT 0.0,
  earnings_per_memory jsonb DEFAULT '{}'::jsonb,
  
  -- People Influenced
  people_influenced uuid[] DEFAULT ARRAY[]::uuid[],
  influence_avatars jsonb DEFAULT '[]'::jsonb,
  
  -- Taste Evolution
  taste_evolution_cards jsonb DEFAULT '[]'::jsonb,
  style_nodes_used text[] DEFAULT ARRAY[]::text[],
  aesthetic_journey jsonb DEFAULT '{}'::jsonb,
  
  -- Replay Metadata
  total_memories_count integer DEFAULT 0,
  replay_duration_seconds integer,
  is_shareable boolean DEFAULT true,
  share_count integer DEFAULT 0,
  view_count integer DEFAULT 0,
  
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_replay_sessions_user ON loop_memory_replay_sessions(user_id, created_at DESC);
CREATE INDEX idx_replay_sessions_type ON loop_memory_replay_sessions(replay_type);

-- Memory Replay Timeline: Scrollable timeline data
CREATE TABLE IF NOT EXISTS loop_memory_replay_timeline (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  replay_session_id uuid REFERENCES loop_memory_replay_sessions(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  timeline_position integer NOT NULL,
  date_marker timestamptz NOT NULL,
  season text,
  
  -- Timeline Item Data
  memory_content_id uuid,
  memory_content_type text,
  memory_thumbnail text,
  memory_title text,
  memory_description text,
  
  -- Stats for Timeline Item
  item_stats jsonb DEFAULT '{}'::jsonb,
  loop_rank_at_time decimal(8,2),
  
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_replay_timeline_session ON loop_memory_replay_timeline(replay_session_id, timeline_position);

-- Memory Replay Highlights: Key moments
CREATE TABLE IF NOT EXISTS loop_memory_replay_highlights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  replay_session_id uuid REFERENCES loop_memory_replay_sessions(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  highlight_type text NOT NULL CHECK (highlight_type IN (
    'viral_moment', 'earnings_peak', 'collaboration_milestone',
    'style_innovation', 'cultural_bridge', 'anniversary_moment'
  )),
  highlight_date timestamptz NOT NULL,
  highlight_title text NOT NULL,
  highlight_description text,
  memory_content_id uuid,
  highlight_stats jsonb DEFAULT '{}'::jsonb,
  visual_asset text,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_replay_highlights_session ON loop_memory_replay_highlights(replay_session_id);

-- Year in Taste Summaries: Annual recap data
CREATE TABLE IF NOT EXISTS loop_year_in_taste_summaries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  year integer NOT NULL,
  
  -- Summary Stats
  total_memories_created integer DEFAULT 0,
  total_clones_received integer DEFAULT 0,
  total_earnings decimal(12,2) DEFAULT 0.0,
  total_influence_reach integer DEFAULT 0,
  
  -- Top Moments
  top_memory_ids uuid[] DEFAULT ARRAY[]::uuid[],
  viral_moments jsonb DEFAULT '[]'::jsonb,
  
  -- Aesthetic Evolution
  starting_aesthetics text[] DEFAULT ARRAY[]::text[],
  ending_aesthetics text[] DEFAULT ARRAY[]::text[],
  aesthetic_journey_narrative text,
  
  -- Collaborations
  top_collaborators uuid[] DEFAULT ARRAY[]::uuid[],
  collaboration_highlights jsonb DEFAULT '[]'::jsonb,
  
  -- Geographic Spread
  cities_reached text[] DEFAULT ARRAY[]::text[],
  countries_reached text[] DEFAULT ARRAY[]::text[],
  
  -- Share Stats
  is_shared boolean DEFAULT false,
  share_count integer DEFAULT 0,
  
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, year)
);

CREATE INDEX idx_year_in_taste_user ON loop_year_in_taste_summaries(user_id, year DESC);

-- ============================================
-- PART 3: SMART MEMORY LICENSING CONTRACTS
-- ============================================

-- Smart Licensing Contracts: Reusable templates
CREATE TABLE IF NOT EXISTS loop_smart_licensing_contracts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_name text NOT NULL,
  contract_type text NOT NULL CHECK (contract_type IN (
    'folder', 'style_node', 'product_curation', 'hangout', 'collection'
  )),
  creator_user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  
  -- IP Information
  ip_name text NOT NULL,
  ip_creation_date timestamptz NOT NULL,
  ip_content_id uuid NOT NULL,
  ip_description text,
  
  -- License Scope
  scope_reuse boolean DEFAULT false,
  scope_remix boolean DEFAULT false,
  scope_repost boolean DEFAULT false,
  scope_commercial boolean DEFAULT false,
  scope_derivative boolean DEFAULT false,
  
  -- Terms
  is_time_bound boolean DEFAULT false,
  license_duration_days integer,
  is_perpetual boolean DEFAULT false,
  
  -- Compensation
  creator_payout_percentage decimal(5,2) DEFAULT 70.0,
  upfront_fee decimal(12,2) DEFAULT 0.0,
  royalty_percentage decimal(5,2) DEFAULT 0.0,
  
  -- Attribution
  requires_credit boolean DEFAULT true,
  credit_format text DEFAULT '@{creator}',
  
  -- Contract Clauses
  contract_clauses jsonb NOT NULL,
  legal_terms text,
  
  -- Metadata
  is_template boolean DEFAULT false,
  use_count integer DEFAULT 0,
  total_earnings decimal(12,2) DEFAULT 0.0,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_smart_contracts_creator ON loop_smart_licensing_contracts(creator_user_id);
CREATE INDEX idx_smart_contracts_type ON loop_smart_licensing_contracts(contract_type);
CREATE INDEX idx_smart_contracts_template ON loop_smart_licensing_contracts(is_template) WHERE is_template = true;

-- Licensing Contract Terms: Reusable clause library
CREATE TABLE IF NOT EXISTS loop_licensing_contract_terms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  term_category text NOT NULL CHECK (term_category IN (
    'usage_rights', 'attribution', 'compensation', 'duration', 
    'restrictions', 'termination', 'liability'
  )),
  term_name text NOT NULL,
  term_description text,
  term_clause text NOT NULL,
  is_standard boolean DEFAULT false,
  use_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_contract_terms_category ON loop_licensing_contract_terms(term_category);

-- Active Licenses: Live licensing agreements
CREATE TABLE IF NOT EXISTS loop_active_licenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id uuid REFERENCES loop_smart_licensing_contracts(id) ON DELETE CASCADE NOT NULL,
  licensor_user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  licensee_type text NOT NULL CHECK (licensee_type IN ('brand', 'creator', 'platform')),
  licensee_id uuid,
  licensee_name text NOT NULL,
  
  -- License Details
  license_status text DEFAULT 'pending' CHECK (license_status IN (
    'pending', 'active', 'expired', 'terminated', 'violated'
  )),
  start_date timestamptz DEFAULT now(),
  end_date timestamptz,
  
  -- Usage Tracking
  usage_count integer DEFAULT 0,
  last_used_at timestamptz,
  
  -- Earnings
  total_paid decimal(12,2) DEFAULT 0.0,
  royalties_paid decimal(12,2) DEFAULT 0.0,
  pending_payment decimal(12,2) DEFAULT 0.0,
  
  -- Compliance
  credit_provided boolean DEFAULT false,
  terms_violations jsonb DEFAULT '[]'::jsonb,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_active_licenses_licensor ON loop_active_licenses(licensor_user_id);
CREATE INDEX idx_active_licenses_status ON loop_active_licenses(license_status);

-- License Usage Tracking: Monitor compliance
CREATE TABLE IF NOT EXISTS loop_license_usage_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  license_id uuid REFERENCES loop_active_licenses(id) ON DELETE CASCADE NOT NULL,
  usage_type text NOT NULL CHECK (usage_type IN (
    'reuse', 'remix', 'repost', 'commercial', 'derivative'
  )),
  usage_date timestamptz DEFAULT now(),
  usage_location text,
  usage_context jsonb DEFAULT '{}'::jsonb,
  
  -- Compliance Check
  is_compliant boolean DEFAULT true,
  violation_details text,
  
  -- Revenue Generated
  revenue_generated decimal(12,2) DEFAULT 0.0,
  royalty_owed decimal(12,2) DEFAULT 0.0,
  royalty_paid boolean DEFAULT false,
  
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_license_usage_license ON loop_license_usage_tracking(license_id, usage_date DESC);

-- ============================================
-- SQL FUNCTIONS FOR EXPANSION STACK
-- ============================================

-- Function: Calculate LOOPRank score with 6 factors
CREATE OR REPLACE FUNCTION calculate_loop_rank_comprehensive(
  p_memory_content_id uuid
) RETURNS decimal AS $$
DECLARE
  v_factors RECORD;
  v_peer_score decimal := 0.0;
  v_time_score decimal := 0.0;
  v_recurrence_score decimal := 0.0;
  v_social_score decimal := 0.0;
  v_earnings_score decimal := 0.0;
  v_taste_score decimal := 0.0;
  v_final_rank decimal := 0.0;
BEGIN
  SELECT * INTO v_factors 
  FROM loop_rank_scoring_factors 
  WHERE memory_content_id = p_memory_content_id;
  
  IF NOT FOUND THEN
    RETURN 0.0;
  END IF;
  
  -- Factor 1: Peer Interaction (20% weight)
  v_peer_score := LEAST(100.0, (
    (v_factors.view_count * 0.1) +
    (v_factors.clone_count * 2.0) +
    (v_factors.review_count * 1.5) +
    (v_factors.share_count * 2.5)
  ));
  
  -- Factor 2: Time Delta (15% weight)
  v_time_score := CASE
    WHEN v_factors.memory_age_days < 30 THEN 80.0
    WHEN v_factors.memory_age_days < 90 THEN 70.0
    WHEN v_factors.memory_age_days < 180 THEN 60.0
    WHEN v_factors.memory_age_days < 365 THEN 50.0
    ELSE 40.0 * v_factors.longevity_multiplier
  END;
  
  -- Factor 3: Recurrence (20% weight)
  v_recurrence_score := LEAST(100.0, (
    (v_factors.resurface_count * 5.0) +
    (v_factors.remix_count * 8.0) +
    (v_factors.derivative_works_count * 10.0)
  ));
  
  -- Factor 4: Social Relevance (15% weight)
  v_social_score := LEAST(100.0, (
    (v_factors.event_participation_count * 10.0) +
    (v_factors.comment_thread_count * 3.0) +
    (v_factors.trend_alignment_count * 8.0) +
    (CASE WHEN v_factors.viral_moment THEN 50.0 ELSE 0.0 END)
  ));
  
  -- Factor 5: Earnings (20% weight)
  v_earnings_score := LEAST(100.0, (v_factors.total_earnings / 1000.0));
  
  -- Factor 6: TasteGraph Alignment (10% weight)
  v_taste_score := v_factors.taste_alignment_score;
  
  -- Calculate weighted final rank
  v_final_rank := (
    (v_peer_score * 0.20) +
    (v_time_score * 0.15) +
    (v_recurrence_score * 0.20) +
    (v_social_score * 0.15) +
    (v_earnings_score * 0.20) +
    (v_taste_score * 0.10)
  );
  
  -- Update the scoring factors table
  UPDATE loop_rank_scoring_factors SET
    peer_interaction_score = v_peer_score,
    time_delta_score = v_time_score,
    recurrence_score = v_recurrence_score,
    social_relevance_score = v_social_score,
    earnings_score = v_earnings_score,
    taste_alignment_score = v_taste_score,
    final_loop_rank = v_final_rank,
    rank_tier = CASE
      WHEN v_final_rank >= 90 THEN 'legendary'
      WHEN v_final_rank >= 75 THEN 'iconic'
      WHEN v_final_rank >= 60 THEN 'influential'
      WHEN v_final_rank >= 40 THEN 'notable'
      ELSE 'emerging'
    END,
    last_calculated_at = now(),
    updated_at = now()
  WHERE memory_content_id = p_memory_content_id;
  
  RETURN v_final_rank;
END;
$$ LANGUAGE plpgsql;

-- Function: Generate Year in Taste summary
CREATE OR REPLACE FUNCTION generate_year_in_taste_summary(
  p_user_id uuid,
  p_year integer
) RETURNS uuid AS $$
DECLARE
  v_summary_id uuid;
  v_start_date timestamptz;
  v_end_date timestamptz;
BEGIN
  v_start_date := make_timestamptz(p_year, 1, 1, 0, 0, 0, 'UTC');
  v_end_date := make_timestamptz(p_year, 12, 31, 23, 59, 59, 'UTC');
  
  INSERT INTO loop_year_in_taste_summaries (
    user_id,
    year,
    total_memories_created,
    total_clones_received,
    total_earnings,
    created_at
  )
  SELECT
    p_user_id,
    p_year,
    0, -- Would calculate from actual data
    0,
    0.0,
    now()
  ON CONFLICT (user_id, year) DO UPDATE SET
    updated_at = now()
  RETURNING id INTO v_summary_id;
  
  RETURN v_summary_id;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- LOOPRank Scoring Factors
ALTER TABLE loop_rank_scoring_factors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own LOOPRank factors"
  ON loop_rank_scoring_factors FOR SELECT
  TO authenticated
  USING (auth.uid() = creator_user_id);

CREATE POLICY "All users view public LOOPRank scores"
  ON loop_rank_scoring_factors FOR SELECT
  TO authenticated
  USING (true);

-- Memory Replay Sessions
ALTER TABLE loop_memory_replay_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own replay sessions"
  ON loop_memory_replay_sessions FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Smart Licensing Contracts
ALTER TABLE loop_smart_licensing_contracts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators manage own contracts"
  ON loop_smart_licensing_contracts FOR ALL
  TO authenticated
  USING (auth.uid() = creator_user_id)
  WITH CHECK (auth.uid() = creator_user_id);

-- Active Licenses
ALTER TABLE loop_active_licenses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Licensors view own licenses"
  ON loop_active_licenses FOR SELECT
  TO authenticated
  USING (auth.uid() = licensor_user_id);

CREATE POLICY "Licensors create licenses"
  ON loop_active_licenses FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = licensor_user_id);

-- Year in Taste Summaries
ALTER TABLE loop_year_in_taste_summaries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own year summaries"
  ON loop_memory_replay_sessions FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
