/*
  # Create Seasonal Hub 3-Tap Workflow Tables
  
  ## Overview
  Creates the complete database schema for Seasonal Hub's 3-tap personalization flow and PARA Plan Canvas system.
  
  ## New Tables
  
  ### 1. seasonal_party_profiles
  - Stores Tap 1 data: who's going, party size, family members
  - Links to users and seasonal collections
  
  ### 2. seasonal_date_windows
  - Stores Tap 2 data: start/end dates, flexibility
  - Duration calculations for trip planning
  
  ### 3. seasonal_vibe_preferences
  - Stores Tap 3 data: relax vs adventure, must-haves, deal-breakers
  - Vibe sliders and preference selections
  
  ### 4. seasonal_plan_contexts
  - Master table combining all 3 taps + TasteAI score
  - Links to PARA plan generation
  
  ### 5. seasonal_budget_profiles
  - Budget amounts, per-person vs total
  - Category splits (flights, stay, food, activities)
  
  ### 6. seasonal_hard_constraints
  - Non-negotiable requirements (accessibility, dietary, etc)
  
  ### 7. seasonal_budget_tradeoffs
  - User's willingness to trade off between categories
  
  ### 8. seasonal_loop_memories
  - LOOP system integration for remembering seasonal planning sessions
  - Context recall for returning users
  
  ## Security
  - RLS enabled on all tables
  - Users can only access their own data
  - Authenticated access required
*/

-- Seasonal Party Profiles (Tap 1)
CREATE TABLE IF NOT EXISTS seasonal_party_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  collection_id text NOT NULL,
  party_type text NOT NULL CHECK (party_type IN ('single', 'couple', 'family', 'friends', 'clique')),
  party_size int NOT NULL CHECK (party_size > 0),
  members jsonb DEFAULT '[]'::jsonb,
  age_range jsonb,
  mobility_needs text[],
  dietary_requirements text[],
  interests text[],
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_party_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own party profiles"
  ON seasonal_party_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own party profiles"
  ON seasonal_party_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own party profiles"
  ON seasonal_party_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Seasonal Date Windows (Tap 2)
CREATE TABLE IF NOT EXISTS seasonal_date_windows (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  collection_id text NOT NULL,
  start_date date NOT NULL,
  end_date date NOT NULL,
  flexibility_days int DEFAULT 0,
  duration_nights int GENERATED ALWAYS AS (end_date - start_date) STORED,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_date_windows ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own date windows"
  ON seasonal_date_windows FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own date windows"
  ON seasonal_date_windows FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own date windows"
  ON seasonal_date_windows FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Seasonal Vibe Preferences (Tap 3)
CREATE TABLE IF NOT EXISTS seasonal_vibe_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  collection_id text NOT NULL,
  relax_vs_adventure decimal(3,2) DEFAULT 0.5 CHECK (relax_vs_adventure >= 0 AND relax_vs_adventure <= 1),
  culture_vs_nightlife decimal(3,2) DEFAULT 0.5 CHECK (culture_vs_nightlife >= 0 AND culture_vs_nightlife <= 1),
  luxury_vs_value decimal(3,2) DEFAULT 0.5 CHECK (luxury_vs_value >= 0 AND luxury_vs_value <= 1),
  quiet_vs_social decimal(3,2) DEFAULT 0.5 CHECK (quiet_vs_social >= 0 AND quiet_vs_social <= 1),
  must_haves text[] DEFAULT ARRAY[]::text[],
  nice_to_haves text[] DEFAULT ARRAY[]::text[],
  deal_breakers text[] DEFAULT ARRAY[]::text[],
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_vibe_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own vibe preferences"
  ON seasonal_vibe_preferences FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own vibe preferences"
  ON seasonal_vibe_preferences FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own vibe preferences"
  ON seasonal_vibe_preferences FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Seasonal Plan Contexts (Master table)
CREATE TABLE IF NOT EXISTS seasonal_plan_contexts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  collection_id text NOT NULL,
  party_profile_id uuid REFERENCES seasonal_party_profiles(id) ON DELETE CASCADE,
  date_window_id uuid REFERENCES seasonal_date_windows(id) ON DELETE CASCADE,
  vibe_preferences_id uuid REFERENCES seasonal_vibe_preferences(id) ON DELETE CASCADE,
  combined_profile jsonb,
  taste_ai_score decimal(3,2) CHECK (taste_ai_score >= 0 AND taste_ai_score <= 1),
  personalization_complete boolean DEFAULT false,
  session_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_plan_contexts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own plan contexts"
  ON seasonal_plan_contexts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own plan contexts"
  ON seasonal_plan_contexts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own plan contexts"
  ON seasonal_plan_contexts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Seasonal Budget Profiles
CREATE TABLE IF NOT EXISTS seasonal_budget_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  plan_context_id uuid REFERENCES seasonal_plan_contexts(id) ON DELETE CASCADE NOT NULL,
  budget_amount decimal(10,2) NOT NULL CHECK (budget_amount >= 0),
  budget_type text NOT NULL CHECK (budget_type IN ('total', 'per_person')),
  currency text DEFAULT 'USD',
  flights_percentage decimal(3,2) DEFAULT 0.45,
  stay_percentage decimal(3,2) DEFAULT 0.30,
  food_percentage decimal(3,2) DEFAULT 0.15,
  activities_percentage decimal(3,2) DEFAULT 0.10,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT valid_percentages CHECK (
    flights_percentage + stay_percentage + food_percentage + activities_percentage <= 1.0
  )
);

ALTER TABLE seasonal_budget_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own budget profiles"
  ON seasonal_budget_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own budget profiles"
  ON seasonal_budget_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own budget profiles"
  ON seasonal_budget_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Seasonal Hard Constraints
CREATE TABLE IF NOT EXISTS seasonal_hard_constraints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  plan_context_id uuid REFERENCES seasonal_plan_contexts(id) ON DELETE CASCADE NOT NULL,
  constraint_type text NOT NULL,
  constraint_value jsonb NOT NULL,
  priority int DEFAULT 10 CHECK (priority >= 1 AND priority <= 10),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_hard_constraints ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own constraints"
  ON seasonal_hard_constraints FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own constraints"
  ON seasonal_hard_constraints FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own constraints"
  ON seasonal_hard_constraints FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Seasonal Budget Tradeoffs
CREATE TABLE IF NOT EXISTS seasonal_budget_tradeoffs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  plan_context_id uuid REFERENCES seasonal_plan_contexts(id) ON DELETE CASCADE NOT NULL,
  from_category text NOT NULL,
  to_category text NOT NULL,
  willingness decimal(3,2) DEFAULT 0.5 CHECK (willingness >= 0 AND willingness <= 1),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_budget_tradeoffs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own tradeoffs"
  ON seasonal_budget_tradeoffs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own tradeoffs"
  ON seasonal_budget_tradeoffs FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own tradeoffs"
  ON seasonal_budget_tradeoffs FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Seasonal LOOP Memories
CREATE TABLE IF NOT EXISTS seasonal_loop_memories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  collection_id text NOT NULL,
  plan_context_id uuid REFERENCES seasonal_plan_contexts(id) ON DELETE CASCADE,
  memory_type text NOT NULL CHECK (memory_type IN ('view', 'interaction', 'completion')),
  content_data jsonb,
  memory_strength decimal(3,2) DEFAULT 0.5 CHECK (memory_strength >= 0 AND memory_strength <= 1),
  last_recalled_at timestamptz,
  recall_count int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_loop_memories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own loop memories"
  ON seasonal_loop_memories FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own loop memories"
  ON seasonal_loop_memories FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own loop memories"
  ON seasonal_loop_memories FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_seasonal_party_profiles_user ON seasonal_party_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_date_windows_user ON seasonal_date_windows(user_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_vibe_preferences_user ON seasonal_vibe_preferences(user_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_plan_contexts_user ON seasonal_plan_contexts(user_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_budget_profiles_user ON seasonal_budget_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_loop_memories_user ON seasonal_loop_memories(user_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_loop_memories_collection ON seasonal_loop_memories(collection_id);
