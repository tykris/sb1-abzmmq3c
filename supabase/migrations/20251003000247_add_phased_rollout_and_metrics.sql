/*
  # Phased Rollout System & Success Metrics Tracking

  ## Overview
  Feature flag system for 4-phase deployment with comprehensive analytics
  to track success metrics and enable data-driven rollout decisions.

  ## 1. New Tables

  ### `feature_flags`
  Controls which Cultural OS features are active
  - `id` (uuid, primary key)
  - `flag_key` (text, unique) - Feature identifier
  - `flag_name` (text) - Human readable name
  - `phase` (integer) - Which deployment phase (1-4)
  - `is_enabled` (boolean) - Currently active
  - `enabled_percentage` (integer) - Gradual rollout % (0-100)
  - `target_user_segments` (text[]) - Which user groups get access
  - `enabled_at` (timestamptz)
  - `disabled_at` (timestamptz)
  - `description` (text)
  - `dependencies` (text[]) - Other flags that must be enabled first
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `success_metrics`
  Real-time tracking of key performance indicators
  - `id` (uuid, primary key)
  - `metric_key` (text) - Metric identifier
  - `metric_name` (text) - Human readable name
  - `metric_category` (text) - appropriation_reports | educational_value | community_satisfaction | ambassador_engagement
  - `target_value` (numeric) - Success threshold
  - `current_value` (numeric) - Latest measurement
  - `measurement_unit` (text) - percentage | count | rating | ratio
  - `is_on_track` (boolean) - Meeting target
  - `trend` (text) - improving | declining | stable
  - `phase_applicable` (integer[]) - Which phases this applies to
  - `last_calculated_at` (timestamptz)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `metric_snapshots`
  Historical tracking of metrics over time
  - `id` (uuid, primary key)
  - `metric_key` (text)
  - `snapshot_date` (date)
  - `value` (numeric)
  - `sample_size` (integer)
  - `phase_active` (integer)
  - `notes` (text)
  - `created_at` (timestamptz)

  ### `cultural_appropriation_reports`
  Track flagged content after publishing
  - `id` (uuid, primary key)
  - `pov_id` (uuid)
  - `reporter_id` (uuid, references auth.users)
  - `report_type` (text) - appropriation | misrepresentation | sacred_misuse | stereotype
  - `cultural_element` (text) - What was misused
  - `severity` (text) - low | medium | high | critical
  - `description` (text)
  - `validation_result` (text) - valid | false_positive | needs_review
  - `action_taken` (text) - removed | required_education | required_attribution | warning_issued
  - `resolved_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `educational_value_ratings`
  User ratings of cultural POV educational value
  - `id` (uuid, primary key)
  - `pov_id` (uuid)
  - `viewer_id` (uuid, references auth.users)
  - `rating` (integer) - 1-5 stars
  - `learned_something` (boolean)
  - `increased_respect` (boolean)
  - `would_recommend` (boolean)
  - `feedback_text` (text)
  - `created_at` (timestamptz)

  ### `community_satisfaction_surveys`
  Feedback from represented cultural groups
  - `id` (uuid, primary key)
  - `respondent_id` (uuid, references auth.users)
  - `cultural_background` (text)
  - `overall_satisfaction` (integer) - 1-5 scale
  - `representation_accuracy` (integer) - 1-5
  - `respect_level` (integer) - 1-5
  - `platform_trust` (integer) - 1-5
  - `would_recommend_platform` (boolean)
  - `improvements_suggested` (text)
  - `positive_examples` (uuid[]) - POVs they liked
  - `negative_examples` (uuid[]) - POVs they disliked
  - `survey_date` (date)
  - `created_at` (timestamptz)

  ### `ambassador_engagement_metrics`
  Track ambassador participation and quality
  - `id` (uuid, primary key)
  - `ambassador_id` (uuid, references cultural_ambassadors)
  - `month` (date) - First day of month
  - `reviews_completed` (integer)
  - `average_response_time` (interval)
  - `educational_feedback_given` (integer)
  - `tokens_earned` (integer)
  - `quality_score` (numeric) - 0-100 based on creator satisfaction
  - `is_active` (boolean) - Completed reviews this month
  - `created_at` (timestamptz)

  ### `phase_deployment_log`
  Track when phases are enabled/disabled
  - `id` (uuid, primary key)
  - `phase` (integer)
  - `phase_name` (text)
  - `action` (text) - enabled | disabled | percentage_change
  - `percentage` (integer) - If gradual rollout
  - `user_segments` (text[])
  - `triggered_by` (uuid, references auth.users)
  - `reason` (text)
  - `metrics_at_deployment` (jsonb)
  - `created_at` (timestamptz)

  ## 2. Security

  Enable RLS with appropriate access controls.

  ## 3. Indexes

  Performance indexes for metrics calculation and reporting.
*/

-- Create feature_flags table

CREATE TABLE IF NOT EXISTS feature_flags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  flag_key text UNIQUE NOT NULL,
  flag_name text NOT NULL,
  phase integer NOT NULL CHECK (phase >= 1 AND phase <= 4),
  is_enabled boolean DEFAULT false,
  enabled_percentage integer DEFAULT 0 CHECK (enabled_percentage >= 0 AND enabled_percentage <= 100),
  target_user_segments text[] DEFAULT '{}',
  enabled_at timestamptz,
  disabled_at timestamptz,
  description text NOT NULL,
  dependencies text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create success_metrics table

CREATE TABLE IF NOT EXISTS success_metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_key text UNIQUE NOT NULL,
  metric_name text NOT NULL,
  metric_category text NOT NULL CHECK (metric_category IN ('appropriation_reports', 'educational_value', 'community_satisfaction', 'ambassador_engagement')),
  target_value numeric NOT NULL,
  current_value numeric DEFAULT 0,
  measurement_unit text NOT NULL CHECK (measurement_unit IN ('percentage', 'count', 'rating', 'ratio')),
  is_on_track boolean DEFAULT false,
  trend text DEFAULT 'stable' CHECK (trend IN ('improving', 'declining', 'stable')),
  phase_applicable integer[] NOT NULL DEFAULT '{1,2,3,4}',
  last_calculated_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create metric_snapshots table

CREATE TABLE IF NOT EXISTS metric_snapshots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_key text NOT NULL,
  snapshot_date date NOT NULL,
  value numeric NOT NULL,
  sample_size integer,
  phase_active integer,
  notes text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(metric_key, snapshot_date)
);

-- Create cultural_appropriation_reports table

CREATE TABLE IF NOT EXISTS cultural_appropriation_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid NOT NULL,
  reporter_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  report_type text NOT NULL CHECK (report_type IN ('appropriation', 'misrepresentation', 'sacred_misuse', 'stereotype')),
  cultural_element text NOT NULL,
  severity text NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  description text NOT NULL,
  validation_result text CHECK (validation_result IN ('valid', 'false_positive', 'needs_review')),
  action_taken text CHECK (action_taken IN ('removed', 'required_education', 'required_attribution', 'warning_issued', 'no_action')),
  resolved_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create educational_value_ratings table

CREATE TABLE IF NOT EXISTS educational_value_ratings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid NOT NULL,
  viewer_id uuid REFERENCES auth.users(id) ON DELETE SET NULL NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  learned_something boolean DEFAULT false,
  increased_respect boolean DEFAULT false,
  would_recommend boolean DEFAULT false,
  feedback_text text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(pov_id, viewer_id)
);

-- Create community_satisfaction_surveys table

CREATE TABLE IF NOT EXISTS community_satisfaction_surveys (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  respondent_id uuid REFERENCES auth.users(id) ON DELETE SET NULL NOT NULL,
  cultural_background text NOT NULL,
  overall_satisfaction integer NOT NULL CHECK (overall_satisfaction >= 1 AND overall_satisfaction <= 5),
  representation_accuracy integer NOT NULL CHECK (representation_accuracy >= 1 AND representation_accuracy <= 5),
  respect_level integer NOT NULL CHECK (respect_level >= 1 AND respect_level <= 5),
  platform_trust integer NOT NULL CHECK (platform_trust >= 1 AND platform_trust <= 5),
  would_recommend_platform boolean DEFAULT false,
  improvements_suggested text,
  positive_examples uuid[] DEFAULT '{}',
  negative_examples uuid[] DEFAULT '{}',
  survey_date date NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create ambassador_engagement_metrics table

CREATE TABLE IF NOT EXISTS ambassador_engagement_metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ambassador_id uuid REFERENCES cultural_ambassadors(id) ON DELETE CASCADE NOT NULL,
  month date NOT NULL,
  reviews_completed integer DEFAULT 0,
  average_response_time interval,
  educational_feedback_given integer DEFAULT 0,
  tokens_earned integer DEFAULT 0,
  quality_score numeric DEFAULT 0 CHECK (quality_score >= 0 AND quality_score <= 100),
  is_active boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  UNIQUE(ambassador_id, month)
);

-- Create phase_deployment_log table

CREATE TABLE IF NOT EXISTS phase_deployment_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phase integer NOT NULL CHECK (phase >= 1 AND phase <= 4),
  phase_name text NOT NULL,
  action text NOT NULL CHECK (action IN ('enabled', 'disabled', 'percentage_change')),
  percentage integer CHECK (percentage >= 0 AND percentage <= 100),
  user_segments text[] DEFAULT '{}',
  triggered_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  reason text,
  metrics_at_deployment jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security

ALTER TABLE feature_flags ENABLE ROW LEVEL SECURITY;
ALTER TABLE success_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE metric_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_appropriation_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE educational_value_ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_satisfaction_surveys ENABLE ROW LEVEL SECURITY;
ALTER TABLE ambassador_engagement_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE phase_deployment_log ENABLE ROW LEVEL SECURITY;

-- RLS Policies for feature_flags

CREATE POLICY "Anyone can view active feature flags"
  ON feature_flags FOR SELECT
  TO authenticated
  USING (is_enabled = true);

-- RLS Policies for success_metrics

CREATE POLICY "Anyone can view success metrics"
  ON success_metrics FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for metric_snapshots

CREATE POLICY "Anyone can view metric history"
  ON metric_snapshots FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for cultural_appropriation_reports

CREATE POLICY "Users can create reports"
  ON cultural_appropriation_reports FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = reporter_id);

CREATE POLICY "Users can view own reports"
  ON cultural_appropriation_reports FOR SELECT
  TO authenticated
  USING (auth.uid() = reporter_id);

CREATE POLICY "Ambassadors can view all reports"
  ON cultural_appropriation_reports FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.user_id = auth.uid()
      AND cultural_ambassadors.verification_status = 'verified'
    )
  );

-- RLS Policies for educational_value_ratings

CREATE POLICY "Users can rate POVs"
  ON educational_value_ratings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = viewer_id);

CREATE POLICY "Users can view own ratings"
  ON educational_value_ratings FOR SELECT
  TO authenticated
  USING (auth.uid() = viewer_id);

-- RLS Policies for community_satisfaction_surveys

CREATE POLICY "Users can submit surveys"
  ON community_satisfaction_surveys FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = respondent_id);

CREATE POLICY "Users can view own surveys"
  ON community_satisfaction_surveys FOR SELECT
  TO authenticated
  USING (auth.uid() = respondent_id);

-- RLS Policies for ambassador_engagement_metrics

CREATE POLICY "Ambassadors can view own metrics"
  ON ambassador_engagement_metrics FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.id = ambassador_engagement_metrics.ambassador_id
      AND cultural_ambassadors.user_id = auth.uid()
    )
  );

-- RLS Policies for phase_deployment_log

CREATE POLICY "Anyone can view deployment history"
  ON phase_deployment_log FOR SELECT
  TO authenticated
  USING (true);

-- Create Indexes

CREATE INDEX IF NOT EXISTS idx_feature_flags_enabled ON feature_flags(is_enabled);
CREATE INDEX IF NOT EXISTS idx_feature_flags_phase ON feature_flags(phase);

CREATE INDEX IF NOT EXISTS idx_success_metrics_category ON success_metrics(metric_category);
CREATE INDEX IF NOT EXISTS idx_success_metrics_on_track ON success_metrics(is_on_track);

CREATE INDEX IF NOT EXISTS idx_metric_snapshots_key ON metric_snapshots(metric_key);
CREATE INDEX IF NOT EXISTS idx_metric_snapshots_date ON metric_snapshots(snapshot_date DESC);

CREATE INDEX IF NOT EXISTS idx_appropriation_reports_pov ON cultural_appropriation_reports(pov_id);
CREATE INDEX IF NOT EXISTS idx_appropriation_reports_severity ON cultural_appropriation_reports(severity);
CREATE INDEX IF NOT EXISTS idx_appropriation_reports_created ON cultural_appropriation_reports(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_educational_ratings_pov ON educational_value_ratings(pov_id);
CREATE INDEX IF NOT EXISTS idx_educational_ratings_rating ON educational_value_ratings(rating);

CREATE INDEX IF NOT EXISTS idx_satisfaction_surveys_date ON community_satisfaction_surveys(survey_date DESC);
CREATE INDEX IF NOT EXISTS idx_satisfaction_surveys_background ON community_satisfaction_surveys(cultural_background);

CREATE INDEX IF NOT EXISTS idx_ambassador_metrics_month ON ambassador_engagement_metrics(month DESC);
CREATE INDEX IF NOT EXISTS idx_ambassador_metrics_active ON ambassador_engagement_metrics(is_active);

CREATE INDEX IF NOT EXISTS idx_deployment_log_phase ON phase_deployment_log(phase);
CREATE INDEX IF NOT EXISTS idx_deployment_log_created ON phase_deployment_log(created_at DESC);