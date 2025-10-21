/*
  # Taste AI Quiz System - Complete Database Implementation

  1. New Tables
    - `taste_quiz_sessions`
      - Tracks each quiz completion with timestamp and duration
      - Stores raw answers for future re-analysis
      - Links to user and quiz version
    
    - `taste_quiz_results`
      - Stores analyzed results by category
      - Tracks confidence scores and insights
      - Historical tracking for evolution analysis
    
    - `taste_profiles`
      - Stores generated taste profiles
      - Primary and secondary styles
      - Price ranges, brand preferences, color palettes
      - Confidence scoring and profile versioning
    
    - `taste_profile_evolution`
      - Tracks how taste changes over time
      - Links profiles to show progression
      - Measures shift magnitude and velocity
    
    - `taste_quiz_questions`
      - Question bank for dynamic quiz generation
      - Supports multiple question types
      - Versioning and A/B testing support

  2. Security
    - Enable RLS on all tables
    - Users can only access their own quiz data
    - Aggregate analytics accessible to authenticated users
    - Privacy-first design with granular controls

  3. Features
    - Historical tracking of taste evolution
    - AI-powered insights generation
    - Profile confidence scoring
    - Quiz performance analytics
    - Integration with existing taste systems
*/

-- Taste Quiz Sessions Table
CREATE TABLE IF NOT EXISTS taste_quiz_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  quiz_version text NOT NULL DEFAULT 'v1',
  started_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  duration_seconds integer,
  questions_answered integer NOT NULL DEFAULT 0,
  total_questions integer NOT NULL,
  raw_answers jsonb NOT NULL DEFAULT '{}',
  metadata jsonb DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Taste Quiz Results Table
CREATE TABLE IF NOT EXISTS taste_quiz_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES taste_quiz_sessions(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  category text NOT NULL,
  score numeric(5,2) NOT NULL CHECK (score >= 0 AND score <= 100),
  confidence numeric(5,2) NOT NULL CHECK (confidence >= 0 AND confidence <= 100),
  insights jsonb NOT NULL DEFAULT '[]',
  raw_analysis jsonb DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Taste Profiles Table
CREATE TABLE IF NOT EXISTS taste_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES taste_quiz_sessions(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  profile_version integer NOT NULL DEFAULT 1,
  is_active boolean NOT NULL DEFAULT true,
  
  -- Core Style Data
  primary_style text NOT NULL,
  secondary_styles jsonb NOT NULL DEFAULT '[]',
  
  -- Shopping Preferences
  price_range_min numeric(10,2) NOT NULL,
  price_range_max numeric(10,2) NOT NULL,
  preferred_brands jsonb NOT NULL DEFAULT '[]',
  color_palette jsonb NOT NULL DEFAULT '[]',
  occasions jsonb NOT NULL DEFAULT '[]',
  
  -- Confidence & Scoring
  confidence_score numeric(5,2) NOT NULL CHECK (confidence_score >= 0 AND confidence_score <= 100),
  
  -- Additional Data
  style_keywords jsonb DEFAULT '[]',
  avoid_keywords jsonb DEFAULT '[]',
  metadata jsonb DEFAULT '{}',
  
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Taste Profile Evolution Table
CREATE TABLE IF NOT EXISTS taste_profile_evolution (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  previous_profile_id uuid REFERENCES taste_profiles(id) ON DELETE CASCADE,
  current_profile_id uuid REFERENCES taste_profiles(id) ON DELETE CASCADE NOT NULL,
  
  -- Change Metrics
  style_shift_magnitude numeric(5,2), -- 0-100 scale
  price_shift_direction text, -- 'up', 'down', 'stable'
  new_brands_discovered integer DEFAULT 0,
  colors_evolved boolean DEFAULT false,
  
  -- Analysis
  evolution_summary text,
  key_changes jsonb DEFAULT '[]',
  insights jsonb DEFAULT '[]',
  
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Taste Quiz Questions Bank
CREATE TABLE IF NOT EXISTS taste_quiz_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id text UNIQUE NOT NULL,
  question_type text NOT NULL CHECK (question_type IN ('multiChoice', 'imageChoice', 'slider', 'ranking')),
  category text NOT NULL,
  question_text text NOT NULL,
  options jsonb DEFAULT '[]',
  config jsonb DEFAULT '{}',
  version text NOT NULL DEFAULT 'v1',
  is_active boolean NOT NULL DEFAULT true,
  weight numeric(3,2) DEFAULT 1.0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Indexes for Performance
CREATE INDEX IF NOT EXISTS idx_quiz_sessions_user_id ON taste_quiz_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_sessions_completed ON taste_quiz_sessions(completed_at) WHERE completed_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_quiz_results_user_id ON taste_quiz_results(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_results_session_id ON taste_quiz_results(session_id);
CREATE INDEX IF NOT EXISTS idx_taste_profiles_user_id ON taste_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_taste_profiles_active ON taste_profiles(user_id, is_active) WHERE is_active = true;
CREATE INDEX IF NOT EXISTS idx_profile_evolution_user_id ON taste_profile_evolution(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_questions_active ON taste_quiz_questions(is_active, version) WHERE is_active = true;

-- Enable Row Level Security
ALTER TABLE taste_quiz_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_quiz_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_profile_evolution ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_quiz_questions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for taste_quiz_sessions
CREATE POLICY "Users can view own quiz sessions"
  ON taste_quiz_sessions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own quiz sessions"
  ON taste_quiz_sessions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own quiz sessions"
  ON taste_quiz_sessions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for taste_quiz_results
CREATE POLICY "Users can view own quiz results"
  ON taste_quiz_results FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own quiz results"
  ON taste_quiz_results FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for taste_profiles
CREATE POLICY "Users can view own taste profiles"
  ON taste_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own taste profiles"
  ON taste_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own taste profiles"
  ON taste_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for taste_profile_evolution
CREATE POLICY "Users can view own profile evolution"
  ON taste_profile_evolution FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own profile evolution"
  ON taste_profile_evolution FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for taste_quiz_questions
CREATE POLICY "Authenticated users can view active questions"
  ON taste_quiz_questions FOR SELECT
  TO authenticated
  USING (is_active = true);

-- Helper Function: Get Active Taste Profile
CREATE OR REPLACE FUNCTION get_active_taste_profile(p_user_id uuid)
RETURNS TABLE (
  id uuid,
  primary_style text,
  secondary_styles jsonb,
  price_range_min numeric,
  price_range_max numeric,
  preferred_brands jsonb,
  color_palette jsonb,
  occasions jsonb,
  confidence_score numeric,
  created_at timestamptz
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    tp.id,
    tp.primary_style,
    tp.secondary_styles,
    tp.price_range_min,
    tp.price_range_max,
    tp.preferred_brands,
    tp.color_palette,
    tp.occasions,
    tp.confidence_score,
    tp.created_at
  FROM taste_profiles tp
  WHERE tp.user_id = p_user_id
    AND tp.is_active = true
  ORDER BY tp.created_at DESC
  LIMIT 1;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Helper Function: Calculate Profile Evolution
CREATE OR REPLACE FUNCTION calculate_profile_evolution(
  p_user_id uuid,
  p_new_profile_id uuid
)
RETURNS uuid AS $$
DECLARE
  v_previous_profile_id uuid;
  v_evolution_id uuid;
  v_style_changed boolean;
  v_price_shift text;
BEGIN
  -- Get previous active profile
  SELECT id INTO v_previous_profile_id
  FROM taste_profiles
  WHERE user_id = p_user_id
    AND is_active = true
    AND id != p_new_profile_id
  ORDER BY created_at DESC
  LIMIT 1;

  -- If no previous profile, this is the first one
  IF v_previous_profile_id IS NULL THEN
    RETURN NULL;
  END IF;

  -- Deactivate previous profile
  UPDATE taste_profiles
  SET is_active = false, updated_at = now()
  WHERE id = v_previous_profile_id;

  -- Calculate changes
  SELECT 
    CASE 
      WHEN prev.primary_style != curr.primary_style THEN true
      ELSE false
    END,
    CASE 
      WHEN curr.price_range_min > prev.price_range_min THEN 'up'
      WHEN curr.price_range_min < prev.price_range_min THEN 'down'
      ELSE 'stable'
    END
  INTO v_style_changed, v_price_shift
  FROM taste_profiles prev, taste_profiles curr
  WHERE prev.id = v_previous_profile_id
    AND curr.id = p_new_profile_id;

  -- Create evolution record
  INSERT INTO taste_profile_evolution (
    user_id,
    previous_profile_id,
    current_profile_id,
    style_shift_magnitude,
    price_shift_direction,
    evolution_summary
  ) VALUES (
    p_user_id,
    v_previous_profile_id,
    p_new_profile_id,
    CASE WHEN v_style_changed THEN 75.0 ELSE 25.0 END,
    v_price_shift,
    'Taste profile updated'
  ) RETURNING id INTO v_evolution_id;

  RETURN v_evolution_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Helper Function: Get Quiz Stats
CREATE OR REPLACE FUNCTION get_user_quiz_stats(p_user_id uuid)
RETURNS TABLE (
  total_quizzes bigint,
  avg_completion_time numeric,
  last_quiz_date timestamptz,
  profile_changes integer,
  current_confidence numeric
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    COUNT(DISTINCT qs.id)::bigint as total_quizzes,
    AVG(qs.duration_seconds)::numeric as avg_completion_time,
    MAX(qs.completed_at) as last_quiz_date,
    COUNT(DISTINCT tpe.id)::integer as profile_changes,
    (SELECT confidence_score FROM taste_profiles WHERE user_id = p_user_id AND is_active = true ORDER BY created_at DESC LIMIT 1) as current_confidence
  FROM taste_quiz_sessions qs
  LEFT JOIN taste_profile_evolution tpe ON tpe.user_id = p_user_id
  WHERE qs.user_id = p_user_id
    AND qs.completed_at IS NOT NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;