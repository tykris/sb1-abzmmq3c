/*
  # Enhanced Cultural Sensitivity Features - POV Gate System

  ## Overview
  Adds severity levels, sacred site detection, positive incentives, and real-time validation
  to transform the Cultural Sensitivity system into a comprehensive Cultural OS™ layer.

  ## 1. New Tables

  ### `sacred_site_locations`
  Geographic locations requiring special cultural sensitivity
  - `id` (uuid, primary key)
  - `location_name` (text) - Name of sacred site/institution
  - `location_type` (text) - sacred_site | cultural_institution | private_space | public_space
  - `coordinates` (jsonb) - {latitude, longitude, radius_meters}
  - `culture_name` (text) - Associated culture
  - `sensitivity_level` (text) - low | medium | high | sacred
  - `posting_guidelines` (text[]) - What users should know
  - `requires_permission` (boolean) - Need explicit permission to post
  - `contact_information` (text) - Who to contact if needed
  - `educational_context` (text) - Why this location is significant
  - `is_active` (boolean) - Default true
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `cultural_incentives`
  Positive rewards for respectful cultural engagement
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users) - User who earned incentive
  - `incentive_type` (text) - cultural_bridge_builder | respectful_creator | education_champion | ambassador_endorsed
  - `earned_at` (timestamptz)
  - `pov_id` (uuid) - Related POV if applicable
  - `ambassador_endorsement_id` (uuid) - Ambassador who endorsed
  - `badge_tier` (text) - bronze | silver | gold | platinum
  - `points_awarded` (integer) - Points earned
  - `public_recognition` (text) - Public display message
  - `unlocked_features` (text[]) - Features this unlocks
  - `created_at` (timestamptz)

  ### `cultural_bridge_scores`
  Aggregate cultural respect scores per user
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users, unique)
  - `total_score` (integer) - Aggregate points
  - `education_points` (integer) - From completing modules
  - `attribution_points` (integer) - From proper attribution
  - `community_contribution_points` (integer) - From validations
  - `ambassador_endorsement_points` (integer) - From endorsements
  - `bridge_builder_tier` (text) - novice | learner | advocate | ambassador | cultural_guardian
  - `povs_with_attribution` (integer) - Count
  - `education_modules_completed` (integer) - Count
  - `community_validations_given` (integer) - Count
  - `positive_community_feedback` (integer) - Count
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `real_time_validation_alerts`
  Log of real-time alerts triggered during POV creation
  - `id` (uuid, primary key)
  - `alert_id` (text, unique) - Unique identifier
  - `user_id` (uuid, references auth.users)
  - `pov_id` (uuid) - POV being created
  - `trigger_type` (text) - location | visual_detection | audio_detection | text_analysis
  - `severity` (text) - warning | review_required | block
  - `location_info_id` (uuid, references sacred_site_locations) - If location-triggered
  - `detected_element` (jsonb) - What was detected
  - `immediate_action` (text) - pause_recording | show_prompt | require_review | allow_with_warning
  - `ar_overlay_message` (text) - Message shown in AR
  - `educational_prompt` (text) - Educational content
  - `alternative_suggestions` (text[]) - Suggested alternatives
  - `user_action_taken` (text) - What user chose to do
  - `created_at` (timestamptz)

  ### `attribution_requirements`
  Tracks when attribution was required and provided
  - `id` (uuid, primary key)
  - `pov_id` (uuid, unique) - POV requiring attribution
  - `user_id` (uuid, references auth.users)
  - `required` (boolean) - Was attribution required
  - `template_used` (text) - Which template was used
  - `must_credit` (text[]) - Required credits
  - `provided_attribution` (text) - Actual attribution provided
  - `verification_method` (text) - self_declaration | ambassador_review | community_validation
  - `verified_by` (uuid) - Ambassador/validator user_id
  - `verified_at` (timestamptz)
  - `created_at` (timestamptz)

  ## 2. Security

  Enable RLS and create policies for all new tables.

  ## 3. Indexes

  Performance indexes for location queries, user lookups, and scoring.
*/

-- Create sacred_site_locations table

CREATE TABLE IF NOT EXISTS sacred_site_locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  location_name text NOT NULL,
  location_type text NOT NULL CHECK (location_type IN ('sacred_site', 'cultural_institution', 'private_space', 'public_space')),
  coordinates jsonb,
  culture_name text NOT NULL,
  sensitivity_level text NOT NULL CHECK (sensitivity_level IN ('low', 'medium', 'high', 'sacred')),
  posting_guidelines text[] DEFAULT '{}',
  requires_permission boolean DEFAULT false,
  contact_information text,
  educational_context text NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create cultural_incentives table

CREATE TABLE IF NOT EXISTS cultural_incentives (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  incentive_type text NOT NULL CHECK (incentive_type IN ('cultural_bridge_builder', 'respectful_creator', 'education_champion', 'ambassador_endorsed')),
  earned_at timestamptz DEFAULT now(),
  pov_id uuid,
  ambassador_endorsement_id uuid,
  badge_tier text NOT NULL DEFAULT 'bronze' CHECK (badge_tier IN ('bronze', 'silver', 'gold', 'platinum')),
  points_awarded integer NOT NULL DEFAULT 10,
  public_recognition text NOT NULL,
  unlocked_features text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Create cultural_bridge_scores table

CREATE TABLE IF NOT EXISTS cultural_bridge_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  total_score integer NOT NULL DEFAULT 0,
  education_points integer NOT NULL DEFAULT 0,
  attribution_points integer NOT NULL DEFAULT 0,
  community_contribution_points integer NOT NULL DEFAULT 0,
  ambassador_endorsement_points integer NOT NULL DEFAULT 0,
  bridge_builder_tier text NOT NULL DEFAULT 'novice' CHECK (bridge_builder_tier IN ('novice', 'learner', 'advocate', 'ambassador', 'cultural_guardian')),
  povs_with_attribution integer NOT NULL DEFAULT 0,
  education_modules_completed integer NOT NULL DEFAULT 0,
  community_validations_given integer NOT NULL DEFAULT 0,
  positive_community_feedback integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create real_time_validation_alerts table

CREATE TABLE IF NOT EXISTS real_time_validation_alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_id text UNIQUE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  pov_id uuid,
  trigger_type text NOT NULL CHECK (trigger_type IN ('location', 'visual_detection', 'audio_detection', 'text_analysis')),
  severity text NOT NULL CHECK (severity IN ('warning', 'review_required', 'block')),
  location_info_id uuid REFERENCES sacred_site_locations(id) ON DELETE SET NULL,
  detected_element jsonb DEFAULT '{}',
  immediate_action text NOT NULL CHECK (immediate_action IN ('pause_recording', 'show_prompt', 'require_review', 'allow_with_warning')),
  ar_overlay_message text,
  educational_prompt text,
  alternative_suggestions text[] DEFAULT '{}',
  user_action_taken text,
  created_at timestamptz DEFAULT now()
);

-- Create attribution_requirements table

CREATE TABLE IF NOT EXISTS attribution_requirements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid UNIQUE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  required boolean NOT NULL DEFAULT true,
  template_used text,
  must_credit text[] DEFAULT '{}',
  provided_attribution text,
  verification_method text CHECK (verification_method IN ('self_declaration', 'ambassador_review', 'community_validation')),
  verified_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  verified_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security

ALTER TABLE sacred_site_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_incentives ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_bridge_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE real_time_validation_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE attribution_requirements ENABLE ROW LEVEL SECURITY;

-- RLS Policies for sacred_site_locations

CREATE POLICY "Anyone can view active sacred sites"
  ON sacred_site_locations FOR SELECT
  TO authenticated
  USING (is_active = true);

-- RLS Policies for cultural_incentives

CREATE POLICY "Users can view own incentives"
  ON cultural_incentives FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Public can view all incentives for leaderboards"
  ON cultural_incentives FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for cultural_bridge_scores

CREATE POLICY "Users can view own bridge score"
  ON cultural_bridge_scores FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own bridge score"
  ON cultural_bridge_scores FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can insert own bridge score"
  ON cultural_bridge_scores FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Public can view bridge scores for leaderboards"
  ON cultural_bridge_scores FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for real_time_validation_alerts

CREATE POLICY "Users can view own validation alerts"
  ON real_time_validation_alerts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own validation alerts"
  ON real_time_validation_alerts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Ambassadors can view all alerts"
  ON real_time_validation_alerts FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.user_id = auth.uid()
      AND cultural_ambassadors.verification_status = 'verified'
    )
  );

-- RLS Policies for attribution_requirements

CREATE POLICY "Users can view own attribution requirements"
  ON attribution_requirements FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create attribution requirements"
  ON attribution_requirements FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own attribution"
  ON attribution_requirements FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Ambassadors can verify attributions"
  ON attribution_requirements FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.user_id = auth.uid()
      AND cultural_ambassadors.verification_status = 'verified'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.user_id = auth.uid()
      AND cultural_ambassadors.verification_status = 'verified'
    )
  );

-- Create Indexes

CREATE INDEX IF NOT EXISTS idx_sacred_sites_location_type ON sacred_site_locations(location_type);
CREATE INDEX IF NOT EXISTS idx_sacred_sites_sensitivity ON sacred_site_locations(sensitivity_level);
CREATE INDEX IF NOT EXISTS idx_sacred_sites_culture ON sacred_site_locations(culture_name);
CREATE INDEX IF NOT EXISTS idx_sacred_sites_active ON sacred_site_locations(is_active);

CREATE INDEX IF NOT EXISTS idx_incentives_user_id ON cultural_incentives(user_id);
CREATE INDEX IF NOT EXISTS idx_incentives_type ON cultural_incentives(incentive_type);
CREATE INDEX IF NOT EXISTS idx_incentives_earned_at ON cultural_incentives(earned_at DESC);

CREATE INDEX IF NOT EXISTS idx_bridge_scores_user_id ON cultural_bridge_scores(user_id);
CREATE INDEX IF NOT EXISTS idx_bridge_scores_total ON cultural_bridge_scores(total_score DESC);
CREATE INDEX IF NOT EXISTS idx_bridge_scores_tier ON cultural_bridge_scores(bridge_builder_tier);

CREATE INDEX IF NOT EXISTS idx_alerts_user_id ON real_time_validation_alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_alerts_pov_id ON real_time_validation_alerts(pov_id);
CREATE INDEX IF NOT EXISTS idx_alerts_trigger_type ON real_time_validation_alerts(trigger_type);
CREATE INDEX IF NOT EXISTS idx_alerts_severity ON real_time_validation_alerts(severity);

CREATE INDEX IF NOT EXISTS idx_attribution_pov_id ON attribution_requirements(pov_id);
CREATE INDEX IF NOT EXISTS idx_attribution_user_id ON attribution_requirements(user_id);
CREATE INDEX IF NOT EXISTS idx_attribution_verified ON attribution_requirements(verified_at);