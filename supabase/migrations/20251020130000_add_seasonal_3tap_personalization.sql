/*
  # Seasonal Hub 3-Tap Personalization System

  1. Tap 1 - Party Profile (Who's Going)
    - Single, Couple, Family Graph, Friends/Clique
    - Profile details: ages, mobility, dietary, interests
    - Output: party_profile

  2. Tap 2 - Date Selection
    - Calendar with price heatmap
    - Flexible date windows (±3 days)
    - LOOP + partner fare feeds
    - Output: date_window

  3. Tap 3 - Vibe Preferences
    - Sliders: Relax vs Adventure, Culture vs Nightlife, Luxury vs Value, Quiet vs Social
    - Must-haves: snorkeling, vegan, kids club, spa, accessibility
    - Output: vibe_vector

  4. Combined Plan Context
    - Merged P1+P2+P3 profile
    - Stored for AI recommendations
    - Used across all seasonal themes

  5. Security
    - RLS on all tables
    - User-owned data
*/

-- Tap 1: Party Profile (Who's Going)
CREATE TABLE IF NOT EXISTS seasonal_party_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  party_type text NOT NULL CHECK (party_type IN ('single', 'couple', 'family', 'friends', 'clique')),
  party_size integer DEFAULT 1,
  members jsonb DEFAULT '[]'::jsonb,
  age_range jsonb DEFAULT '{"min": 0, "max": 100}'::jsonb,
  mobility_needs jsonb DEFAULT '[]'::jsonb,
  dietary_requirements jsonb DEFAULT '[]'::jsonb,
  interests jsonb DEFAULT '[]'::jsonb,
  special_needs text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_party_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own party profiles"
  ON seasonal_party_profiles FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Tap 2: Date Windows with Price Heatmap
CREATE TABLE IF NOT EXISTS seasonal_date_windows (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  preferred_start_date date NOT NULL,
  preferred_end_date date NOT NULL,
  flexible_days integer DEFAULT 3,
  date_flexibility text DEFAULT 'moderate' CHECK (date_flexibility IN ('strict', 'moderate', 'flexible')),
  price_range jsonb DEFAULT '{"min": 0, "max": 10000}'::jsonb,
  price_heatmap_data jsonb DEFAULT '{}'::jsonb,
  blackout_dates date[],
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_date_windows ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own date windows"
  ON seasonal_date_windows FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Tap 3: Vibe Preferences
CREATE TABLE IF NOT EXISTS seasonal_vibe_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  relax_vs_adventure decimal(3,2) DEFAULT 0.5 CHECK (relax_vs_adventure BETWEEN 0 AND 1),
  culture_vs_nightlife decimal(3,2) DEFAULT 0.5 CHECK (culture_vs_nightlife BETWEEN 0 AND 1),
  luxury_vs_value decimal(3,2) DEFAULT 0.5 CHECK (luxury_vs_value BETWEEN 0 AND 1),
  quiet_vs_social decimal(3,2) DEFAULT 0.5 CHECK (quiet_vs_social BETWEEN 0 AND 1),
  must_haves jsonb DEFAULT '[]'::jsonb,
  nice_to_haves jsonb DEFAULT '[]'::jsonb,
  deal_breakers jsonb DEFAULT '[]'::jsonb,
  accessibility_needs jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_vibe_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own vibe preferences"
  ON seasonal_vibe_preferences FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Combined Plan Context (P1 + P2 + P3)
CREATE TABLE IF NOT EXISTS seasonal_plan_contexts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  party_profile_id uuid REFERENCES seasonal_party_profiles(id),
  date_window_id uuid REFERENCES seasonal_date_windows(id),
  vibe_preference_id uuid REFERENCES seasonal_vibe_preferences(id),
  combined_profile jsonb DEFAULT '{}'::jsonb,
  ai_recommendations jsonb DEFAULT '[]'::jsonb,
  taste_ai_score decimal(3,2) DEFAULT 0,
  personalization_complete boolean DEFAULT false,
  session_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_plan_contexts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own plan contexts"
  ON seasonal_plan_contexts FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Family Graph Members (for detailed family planning)
CREATE TABLE IF NOT EXISTS seasonal_family_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  party_profile_id uuid REFERENCES seasonal_party_profiles(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  member_name text NOT NULL,
  relationship text,
  age integer,
  mobility_level text CHECK (mobility_level IN ('full', 'moderate', 'limited', 'wheelchair', 'assistance_needed')),
  dietary_restrictions jsonb DEFAULT '[]'::jsonb,
  interests jsonb DEFAULT '[]'::jsonb,
  special_requirements text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_family_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own family members"
  ON seasonal_family_members FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Price Heatmap Calendar Data
CREATE TABLE IF NOT EXISTS seasonal_price_heatmap (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  date date NOT NULL,
  price_level text CHECK (price_level IN ('low', 'medium', 'high', 'peak')),
  avg_price decimal(10,2),
  price_range jsonb DEFAULT '{"min": 0, "max": 0}'::jsonb,
  availability_score decimal(3,2),
  demand_level text CHECK (demand_level IN ('low', 'moderate', 'high', 'sold_out')),
  events jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(collection_id, date)
);

ALTER TABLE seasonal_price_heatmap ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view price heatmap"
  ON seasonal_price_heatmap FOR SELECT
  TO authenticated, anon
  USING (true);

-- Must-Have Options Library
CREATE TABLE IF NOT EXISTS seasonal_must_have_options (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  option_key text NOT NULL UNIQUE,
  display_name text NOT NULL,
  description text,
  icon text,
  applicable_themes text[],
  created_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_must_have_options ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view must-have options"
  ON seasonal_must_have_options FOR SELECT
  TO authenticated, anon
  USING (true);

-- Insert default must-have options
INSERT INTO seasonal_must_have_options (category, option_key, display_name, description, icon, applicable_themes)
VALUES
  ('activities', 'snorkeling', 'Snorkeling', 'Water activities and snorkeling gear', '🤿', ARRAY['vacation-season']),
  ('activities', 'spa', 'Spa & Wellness', 'Spa facilities and wellness amenities', '🧖', ARRAY['vacation-season', 'home-reset-season']),
  ('activities', 'kids_club', 'Kids Club', 'On-site kids club and childcare', '👶', ARRAY['vacation-season', 'festival-fits']),
  ('activities', 'nightlife', 'Nightlife', 'Bars, clubs, and evening entertainment', '🌃', ARRAY['vacation-season', 'festival-fits']),
  ('dietary', 'vegan', 'Vegan Options', 'Full vegan menu availability', '🥗', ARRAY['vacation-season', 'wedding-week', 'festival-fits']),
  ('dietary', 'halal', 'Halal Food', 'Halal certified dining options', '🍽️', ARRAY['vacation-season', 'modest-style-month', 'wedding-week']),
  ('dietary', 'kosher', 'Kosher Food', 'Kosher certified dining options', '🍽️', ARRAY['vacation-season', 'wedding-week']),
  ('dietary', 'allergy_friendly', 'Allergy Friendly', 'Allergen-free meal options', '🥙', ARRAY['vacation-season', 'wedding-week', 'festival-fits']),
  ('accessibility', 'wheelchair', 'Wheelchair Access', 'Full wheelchair accessibility', '♿', ARRAY['vacation-season', 'wedding-week', 'festival-fits', 'home-reset-season']),
  ('accessibility', 'low_steps', 'Low Steps', 'Maximum 200 steps per day', '🚶', ARRAY['vacation-season', 'wedding-week']),
  ('accessibility', 'elevator', 'Elevator Access', 'Elevator to all floors', '🛗', ARRAY['vacation-season', 'wedding-week', 'home-reset-season']),
  ('accessibility', 'hearing_assist', 'Hearing Assistance', 'Hearing loop and visual alerts', '👂', ARRAY['vacation-season', 'wedding-week', 'festival-fits']),
  ('amenities', 'pool', 'Swimming Pool', 'Pool facilities', '🏊', ARRAY['vacation-season', 'home-reset-season']),
  ('amenities', 'gym', 'Fitness Center', 'On-site gym and fitness', '💪', ARRAY['vacation-season', 'home-reset-season']),
  ('amenities', 'wifi', 'High-Speed WiFi', 'Reliable fast internet', '📶', ARRAY['vacation-season', 'back-to-school', 'home-reset-season']),
  ('amenities', 'workspace', 'Work Space', 'Desk and work amenities', '💻', ARRAY['vacation-season', 'back-to-school'])
ON CONFLICT (option_key) DO NOTHING;

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_party_profiles_user ON seasonal_party_profiles(user_id, collection_id);
CREATE INDEX IF NOT EXISTS idx_date_windows_user ON seasonal_date_windows(user_id, collection_id);
CREATE INDEX IF NOT EXISTS idx_date_windows_dates ON seasonal_date_windows(preferred_start_date, preferred_end_date);
CREATE INDEX IF NOT EXISTS idx_vibe_preferences_user ON seasonal_vibe_preferences(user_id, collection_id);
CREATE INDEX IF NOT EXISTS idx_plan_contexts_user ON seasonal_plan_contexts(user_id, collection_id);
CREATE INDEX IF NOT EXISTS idx_plan_contexts_session ON seasonal_plan_contexts(session_id);
CREATE INDEX IF NOT EXISTS idx_family_members_profile ON seasonal_family_members(party_profile_id);
CREATE INDEX IF NOT EXISTS idx_price_heatmap_date ON seasonal_price_heatmap(collection_id, date);

-- Function to generate combined profile
CREATE OR REPLACE FUNCTION generate_combined_profile(
  p_party_profile_id uuid,
  p_date_window_id uuid,
  p_vibe_preference_id uuid
)
RETURNS jsonb
LANGUAGE plpgsql
AS $$
DECLARE
  v_combined jsonb;
  v_party jsonb;
  v_dates jsonb;
  v_vibe jsonb;
BEGIN
  -- Get party profile
  SELECT to_jsonb(seasonal_party_profiles.*) INTO v_party
  FROM seasonal_party_profiles
  WHERE id = p_party_profile_id;

  -- Get date window
  SELECT to_jsonb(seasonal_date_windows.*) INTO v_dates
  FROM seasonal_date_windows
  WHERE id = p_date_window_id;

  -- Get vibe preferences
  SELECT to_jsonb(seasonal_vibe_preferences.*) INTO v_vibe
  FROM seasonal_vibe_preferences
  WHERE id = p_vibe_preference_id;

  -- Combine all profiles
  v_combined := jsonb_build_object(
    'party_profile', v_party,
    'date_window', v_dates,
    'vibe_preferences', v_vibe,
    'generated_at', now()
  );

  RETURN v_combined;
END;
$$;

-- Function to auto-update plan context when components change
CREATE OR REPLACE FUNCTION update_plan_context_trigger()
RETURNS trigger AS $$
DECLARE
  v_plan_context_id uuid;
  v_combined jsonb;
BEGIN
  -- Find associated plan context
  SELECT id INTO v_plan_context_id
  FROM seasonal_plan_contexts
  WHERE
    (party_profile_id = NEW.id OR
     date_window_id = NEW.id OR
     vibe_preference_id = NEW.id)
  LIMIT 1;

  -- If plan context exists, update combined profile
  IF v_plan_context_id IS NOT NULL THEN
    UPDATE seasonal_plan_contexts
    SET
      combined_profile = generate_combined_profile(
        party_profile_id,
        date_window_id,
        vibe_preference_id
      ),
      updated_at = now()
    WHERE id = v_plan_context_id;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers to auto-update plan context
DROP TRIGGER IF EXISTS trigger_update_plan_context_party ON seasonal_party_profiles;
CREATE TRIGGER trigger_update_plan_context_party
  AFTER INSERT OR UPDATE ON seasonal_party_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_plan_context_trigger();

DROP TRIGGER IF EXISTS trigger_update_plan_context_dates ON seasonal_date_windows;
CREATE TRIGGER trigger_update_plan_context_dates
  AFTER INSERT OR UPDATE ON seasonal_date_windows
  FOR EACH ROW
  EXECUTE FUNCTION update_plan_context_trigger();

DROP TRIGGER IF EXISTS trigger_update_plan_context_vibe ON seasonal_vibe_preferences;
CREATE TRIGGER trigger_update_plan_context_vibe
  AFTER INSERT OR UPDATE ON seasonal_vibe_preferences
  FOR EACH ROW
  EXECUTE FUNCTION update_plan_context_trigger();
