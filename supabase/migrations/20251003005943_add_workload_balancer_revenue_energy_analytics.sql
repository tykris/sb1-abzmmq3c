/*
  # AI Workload Balancer & Revenue vs Energy Analytics

  ## Overview
  Monitors creator activity patterns, auto-suggests workload management,
  and provides revenue/energy correlation analytics to prevent burnout
  while maximizing smart pacing.

  ## 1. New Tables

  ### `creator_activity_tracking`
  Real-time activity monitoring for workload balancing
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `activity_date` (date)
  - `activity_hour` (integer) - Hour of day (0-23)
  - `povs_published` (integer)
  - `povs_drafted` (integer)
  - `handoffs_accepted` (integer)
  - `requests_received` (integer)
  - `requests_pending` (integer)
  - `collabs_started` (integer)
  - `products_tagged` (integer)
  - `time_spent_minutes` (integer)
  - `activity_intensity` (text) - low | normal | high | extreme
  - `created_at` (timestamptz)

  ### `ai_workload_suggestions`
  AI-generated workload management suggestions
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `suggestion_type` (text) - queue_excess | schedule_spacing | take_break | reduce_commitments
  - `trigger_reason` (text) - spike_detected | sustained_high | velocity_alert | capacity_exceeded
  - `current_metrics` (jsonb) - Activity data that triggered suggestion
  - `suggestion_message` (text) - User-friendly explanation
  - `recommended_action` (text) - Specific action to take
  - `auto_applied` (boolean) - If system applied it automatically
  - `user_response` (text) - accepted | modified | dismissed | ignored
  - `priority` (text) - low | medium | high | urgent
  - `expires_at` (timestamptz)
  - `responded_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `pov_scheduling_queue`
  Automated scheduling for POV publishing
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `pov_id` (uuid) - POV to be published
  - `original_timestamp` (timestamptz) - When user wanted to publish
  - `scheduled_timestamp` (timestamptz) - AI-optimized publish time
  - `scheduling_reason` (text) - optimal_engagement | workload_balancing | audience_timezone | avoid_overlap
  - `estimated_reach_boost` (numeric) - Percentage increase from timing
  - `status` (text) - queued | published | cancelled | failed
  - `published_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `pov_performance_metrics`
  Track individual POV performance for revenue/energy analysis
  - `id` (uuid, primary key)
  - `pov_id` (uuid, unique)
  - `user_id` (uuid, references auth.users)
  - `published_at` (timestamptz)
  - `creation_time_minutes` (integer) - Effort invested
  - `views` (integer)
  - `likes` (integer)
  - `comments` (integer)
  - `shares` (integer)
  - `clones_count` (integer)
  - `handoffs_count` (integer)
  - `clone_revenue` (numeric) - Direct revenue from clones
  - `licensing_revenue` (numeric) - Licensing deals
  - `brand_deal_revenue` (numeric) - Brand partnerships
  - `total_revenue` (numeric) - Sum of all revenue
  - `engagement_score` (integer) - Calculated engagement metric
  - `roi_score` (numeric) - Revenue per minute invested
  - `energy_cost` (integer) - Subjective creator rating 1-10
  - `updated_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `creator_pacing_analytics`
  Aggregated analytics for revenue vs energy insights
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `analysis_period` (text) - daily | weekly | monthly
  - `period_start` (date)
  - `period_end` (date)
  - `povs_published` (integer)
  - `total_revenue` (numeric)
  - `avg_revenue_per_pov` (numeric)
  - `avg_engagement_per_pov` (integer)
  - `total_energy_invested` (integer) - Sum of energy costs
  - `avg_energy_per_pov` (numeric)
  - `revenue_per_energy` (numeric) - Efficiency metric
  - `optimal_frequency` (numeric) - AI-calculated ideal POVs per day
  - `current_frequency` (numeric) - Actual POVs per day
  - `frequency_recommendation` (text) - increase | maintain | decrease
  - `diminishing_returns_detected` (boolean)
  - `efficiency_score` (integer) - 0-100
  - `created_at` (timestamptz)

  ### `pacing_recommendations`
  AI-generated pacing optimization suggestions
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `recommendation_type` (text) - reduce_frequency | maintain_current | quality_over_quantity | strategic_timing
  - `current_state` (jsonb) - Current metrics
  - `predicted_outcome` (jsonb) - What happens if they follow advice
  - `recommendation_text` (text) - User-friendly message
  - `data_visualization` (jsonb) - Chart data for dashboard
  - `confidence_score` (integer) - 0-100
  - `status` (text) - active | applied | dismissed | expired
  - `created_at` (timestamptz)
  - `expires_at` (timestamptz)

  ### `scheduled_pov_calendar`
  Calendar view of upcoming scheduled POVs
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `scheduled_date` (date)
  - `scheduled_time` (time)
  - `pov_ids` (uuid[]) - POVs scheduled for this slot
  - `slot_capacity` (integer) - Max POVs for this time
  - `slot_utilization` (integer) - Current count
  - `optimal_slot` (boolean) - AI-identified best timing
  - `audience_peak_time` (boolean) - High engagement window
  - `notes` (text)
  - `created_at` (timestamptz)

  ## 2. Security
  Enable RLS on all tables with creator-focused policies.

  ## 3. Indexes
  Performance indexes for activity tracking, scheduling, and analytics queries.
*/

-- Create creator_activity_tracking table

CREATE TABLE IF NOT EXISTS creator_activity_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  activity_date date NOT NULL DEFAULT CURRENT_DATE,
  activity_hour integer CHECK (activity_hour >= 0 AND activity_hour <= 23),
  povs_published integer DEFAULT 0,
  povs_drafted integer DEFAULT 0,
  handoffs_accepted integer DEFAULT 0,
  requests_received integer DEFAULT 0,
  requests_pending integer DEFAULT 0,
  collabs_started integer DEFAULT 0,
  products_tagged integer DEFAULT 0,
  time_spent_minutes integer DEFAULT 0,
  activity_intensity text NOT NULL DEFAULT 'normal' CHECK (activity_intensity IN ('low', 'normal', 'high', 'extreme')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, activity_date, activity_hour)
);

-- Create ai_workload_suggestions table

CREATE TABLE IF NOT EXISTS ai_workload_suggestions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  suggestion_type text NOT NULL CHECK (suggestion_type IN ('queue_excess', 'schedule_spacing', 'take_break', 'reduce_commitments')),
  trigger_reason text NOT NULL CHECK (trigger_reason IN ('spike_detected', 'sustained_high', 'velocity_alert', 'capacity_exceeded')),
  current_metrics jsonb DEFAULT '{}',
  suggestion_message text NOT NULL,
  recommended_action text NOT NULL,
  auto_applied boolean DEFAULT false,
  user_response text CHECK (user_response IN ('accepted', 'modified', 'dismissed', 'ignored')),
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '48 hours'),
  responded_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create pov_scheduling_queue table

CREATE TABLE IF NOT EXISTS pov_scheduling_queue (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  pov_id uuid NOT NULL,
  original_timestamp timestamptz NOT NULL,
  scheduled_timestamp timestamptz NOT NULL,
  scheduling_reason text NOT NULL CHECK (scheduling_reason IN ('optimal_engagement', 'workload_balancing', 'audience_timezone', 'avoid_overlap')),
  estimated_reach_boost numeric DEFAULT 0,
  status text NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'published', 'cancelled', 'failed')),
  published_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create pov_performance_metrics table

CREATE TABLE IF NOT EXISTS pov_performance_metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid UNIQUE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  published_at timestamptz NOT NULL,
  creation_time_minutes integer DEFAULT 0,
  views integer DEFAULT 0,
  likes integer DEFAULT 0,
  comments integer DEFAULT 0,
  shares integer DEFAULT 0,
  clones_count integer DEFAULT 0,
  handoffs_count integer DEFAULT 0,
  clone_revenue numeric DEFAULT 0,
  licensing_revenue numeric DEFAULT 0,
  brand_deal_revenue numeric DEFAULT 0,
  total_revenue numeric DEFAULT 0,
  engagement_score integer DEFAULT 0,
  roi_score numeric DEFAULT 0,
  energy_cost integer CHECK (energy_cost >= 1 AND energy_cost <= 10),
  updated_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create creator_pacing_analytics table

CREATE TABLE IF NOT EXISTS creator_pacing_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  analysis_period text NOT NULL CHECK (analysis_period IN ('daily', 'weekly', 'monthly')),
  period_start date NOT NULL,
  period_end date NOT NULL,
  povs_published integer DEFAULT 0,
  total_revenue numeric DEFAULT 0,
  avg_revenue_per_pov numeric DEFAULT 0,
  avg_engagement_per_pov integer DEFAULT 0,
  total_energy_invested integer DEFAULT 0,
  avg_energy_per_pov numeric DEFAULT 0,
  revenue_per_energy numeric DEFAULT 0,
  optimal_frequency numeric DEFAULT 0,
  current_frequency numeric DEFAULT 0,
  frequency_recommendation text CHECK (frequency_recommendation IN ('increase', 'maintain', 'decrease')),
  diminishing_returns_detected boolean DEFAULT false,
  efficiency_score integer DEFAULT 0 CHECK (efficiency_score >= 0 AND efficiency_score <= 100),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, analysis_period, period_start)
);

-- Create pacing_recommendations table

CREATE TABLE IF NOT EXISTS pacing_recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  recommendation_type text NOT NULL CHECK (recommendation_type IN ('reduce_frequency', 'maintain_current', 'quality_over_quantity', 'strategic_timing')),
  current_state jsonb DEFAULT '{}',
  predicted_outcome jsonb DEFAULT '{}',
  recommendation_text text NOT NULL,
  data_visualization jsonb DEFAULT '{}',
  confidence_score integer NOT NULL DEFAULT 75 CHECK (confidence_score >= 0 AND confidence_score <= 100),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'applied', 'dismissed', 'expired')),
  created_at timestamptz DEFAULT now(),
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '7 days')
);

-- Create scheduled_pov_calendar table

CREATE TABLE IF NOT EXISTS scheduled_pov_calendar (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  scheduled_date date NOT NULL,
  scheduled_time time NOT NULL,
  pov_ids uuid[] DEFAULT '{}',
  slot_capacity integer NOT NULL DEFAULT 1,
  slot_utilization integer DEFAULT 0,
  optimal_slot boolean DEFAULT false,
  audience_peak_time boolean DEFAULT false,
  notes text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, scheduled_date, scheduled_time)
);

-- Enable Row Level Security

ALTER TABLE creator_activity_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_workload_suggestions ENABLE ROW LEVEL SECURITY;
ALTER TABLE pov_scheduling_queue ENABLE ROW LEVEL SECURITY;
ALTER TABLE pov_performance_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE creator_pacing_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE pacing_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheduled_pov_calendar ENABLE ROW LEVEL SECURITY;

-- RLS Policies for creator_activity_tracking

CREATE POLICY "Creators can view own activity tracking"
  ON creator_activity_tracking FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert activity tracking"
  ON creator_activity_tracking FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "System can update activity tracking"
  ON creator_activity_tracking FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for ai_workload_suggestions

CREATE POLICY "Creators can view own suggestions"
  ON ai_workload_suggestions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Creators can respond to suggestions"
  ON ai_workload_suggestions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for pov_scheduling_queue

CREATE POLICY "Creators can view own scheduling queue"
  ON pov_scheduling_queue FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Creators can add to scheduling queue"
  ON pov_scheduling_queue FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can update scheduling queue"
  ON pov_scheduling_queue FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can delete from scheduling queue"
  ON pov_scheduling_queue FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for pov_performance_metrics

CREATE POLICY "Creators can view own POV metrics"
  ON pov_performance_metrics FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert POV metrics"
  ON pov_performance_metrics FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "System can update POV metrics"
  ON pov_performance_metrics FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for creator_pacing_analytics

CREATE POLICY "Creators can view own pacing analytics"
  ON creator_pacing_analytics FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for pacing_recommendations

CREATE POLICY "Creators can view own recommendations"
  ON pacing_recommendations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Creators can update recommendation status"
  ON pacing_recommendations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for scheduled_pov_calendar

CREATE POLICY "Creators can view own calendar"
  ON scheduled_pov_calendar FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Creators can manage own calendar"
  ON scheduled_pov_calendar FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can update own calendar"
  ON scheduled_pov_calendar FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can delete calendar entries"
  ON scheduled_pov_calendar FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create Indexes

CREATE INDEX IF NOT EXISTS idx_activity_tracking_user ON creator_activity_tracking(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_tracking_date ON creator_activity_tracking(activity_date DESC);
CREATE INDEX IF NOT EXISTS idx_activity_tracking_intensity ON creator_activity_tracking(activity_intensity);

CREATE INDEX IF NOT EXISTS idx_workload_suggestions_user ON ai_workload_suggestions(user_id);
CREATE INDEX IF NOT EXISTS idx_workload_suggestions_priority ON ai_workload_suggestions(priority);
CREATE INDEX IF NOT EXISTS idx_workload_suggestions_status ON ai_workload_suggestions(user_response);
CREATE INDEX IF NOT EXISTS idx_workload_suggestions_expires ON ai_workload_suggestions(expires_at);

CREATE INDEX IF NOT EXISTS idx_scheduling_queue_user ON pov_scheduling_queue(user_id);
CREATE INDEX IF NOT EXISTS idx_scheduling_queue_scheduled ON pov_scheduling_queue(scheduled_timestamp);
CREATE INDEX IF NOT EXISTS idx_scheduling_queue_status ON pov_scheduling_queue(status);

CREATE INDEX IF NOT EXISTS idx_pov_metrics_user ON pov_performance_metrics(user_id);
CREATE INDEX IF NOT EXISTS idx_pov_metrics_pov ON pov_performance_metrics(pov_id);
CREATE INDEX IF NOT EXISTS idx_pov_metrics_published ON pov_performance_metrics(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_pov_metrics_revenue ON pov_performance_metrics(total_revenue DESC);
CREATE INDEX IF NOT EXISTS idx_pov_metrics_roi ON pov_performance_metrics(roi_score DESC);

CREATE INDEX IF NOT EXISTS idx_pacing_analytics_user ON creator_pacing_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_pacing_analytics_period ON creator_pacing_analytics(analysis_period);
CREATE INDEX IF NOT EXISTS idx_pacing_analytics_start ON creator_pacing_analytics(period_start DESC);

CREATE INDEX IF NOT EXISTS idx_pacing_recommendations_user ON pacing_recommendations(user_id);
CREATE INDEX IF NOT EXISTS idx_pacing_recommendations_status ON pacing_recommendations(status);
CREATE INDEX IF NOT EXISTS idx_pacing_recommendations_type ON pacing_recommendations(recommendation_type);

CREATE INDEX IF NOT EXISTS idx_calendar_user ON scheduled_pov_calendar(user_id);
CREATE INDEX IF NOT EXISTS idx_calendar_date ON scheduled_pov_calendar(scheduled_date);
CREATE INDEX IF NOT EXISTS idx_calendar_optimal ON scheduled_pov_calendar(optimal_slot);
