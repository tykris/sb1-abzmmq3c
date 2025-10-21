/*
  # Clique+ Shared Burden, Wellness Prompts & Brand Request Throttling

  ## Overview
  Distributes workload across Clique+ members, provides wellness reminders based on
  LOOP Memory patterns, and throttles brand requests to prevent creator overwhelm.

  ## 1. New Tables

  ### `clique_workload_distribution`
  Manages workload sharing across Clique+ members
  - `id` (uuid, primary key)
  - `clique_id` (uuid) - Clique group
  - `workload_type` (text) - pov_handoff | brand_request | collab_opportunity | product_tag
  - `assigned_to` (uuid, references auth.users) - Member receiving work
  - `assigned_by` (uuid, references auth.users) - Who assigned it
  - `original_recipient` (uuid, references auth.users) - Who would have received it
  - `distribution_reason` (text) - capacity_exceeded | manager_routing | ai_suggestion | member_request
  - `priority` (text) - low | medium | high | urgent
  - `status` (text) - pending | accepted | declined | completed | expired
  - `workload_details` (jsonb) - Specific details
  - `assigned_at` (timestamptz)
  - `completed_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `clique_manager_roles`
  Clique managers who handle brand request routing
  - `id` (uuid, primary key)
  - `clique_id` (uuid)
  - `manager_id` (uuid, references auth.users)
  - `role_type` (text) - lead_manager | brand_liaison | workload_coordinator
  - `permissions` (jsonb) - What they can manage
  - `active_campaigns` (integer)
  - `requests_routed` (integer)
  - `is_active` (boolean)
  - `appointed_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `wellness_prompts`
  LOOP Memory-based wellness reminders
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `prompt_type` (text) - rest_reminder | burnout_warning | pattern_detected | celebration
  - `trigger_reason` (text) - consecutive_povs | no_break_detected | past_burnout_pattern | milestone_reached
  - `prompt_message` (text) - User-friendly message
  - `loop_memory_reference` (jsonb) - Past patterns that triggered this
  - `suggested_action` (text) - pause_24h | enable_rest_mode | reduce_commitments
  - `user_response` (text) - accepted | dismissed | snoozed
  - `priority` (text) - info | gentle | moderate | urgent
  - `shown_at` (timestamptz)
  - `responded_at` (timestamptz)
  - `expires_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `creator_rest_mode`
  Rest Mode status and settings
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users, unique)
  - `is_active` (boolean)
  - `rest_start` (timestamptz)
  - `rest_end` (timestamptz)
  - `rest_duration_hours` (integer)
  - `show_rest_badge` (boolean) - Public badge on profile
  - `rest_message` (text) - Custom message to audience
  - `auto_responder_enabled` (boolean)
  - `auto_responder_message` (text)
  - `notifications_paused` (boolean)
  - `requests_queued` (integer)
  - `rest_type` (text) - quick_break | daily_rest | extended_recharge | burnout_recovery
  - `triggered_by` (text) - manual | ai_suggestion | wellness_prompt
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `burnout_pattern_history`
  LOOP Memory tracking of creator burnout cycles
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `pattern_detected` (text) - weekly_overload | monthly_spike | seasonal_burnout | post_viral_crash
  - `detection_date` (date)
  - `warning_signs` (jsonb) - Indicators that led to detection
  - `povs_before_burnout` (integer)
  - `days_of_high_activity` (integer)
  - `recovery_time_days` (integer)
  - `intervention_taken` (boolean)
  - `intervention_type` (text) - rest_mode | focus_mode | workload_reduction
  - `intervention_effective` (boolean)
  - `notes` (text)
  - `created_at` (timestamptz)

  ### `brand_request_capacity`
  Per-creator brand request throttling settings
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users, unique)
  - `max_daily_requests` (integer)
  - `max_weekly_requests` (integer)
  - `max_concurrent_campaigns` (integer)
  - `current_daily_count` (integer)
  - `current_weekly_count` (integer)
  - `active_campaigns` (integer)
  - `throttle_enabled` (boolean)
  - `auto_queue_excess` (boolean)
  - `capacity_utilization` (numeric) - 0-100%+
  - `last_reset_daily` (timestamptz)
  - `last_reset_weekly` (timestamptz)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `brand_request_queue`
  Queued brand requests when capacity exceeded
  - `id` (uuid, primary key)
  - `creator_id` (uuid, references auth.users)
  - `brand_id` (uuid) - Brand making request
  - `brand_name` (text)
  - `request_type` (text) - partnership | sponsorship | product_feature | licensing | collaboration
  - `request_details` (jsonb)
  - `estimated_value` (numeric)
  - `priority_score` (integer) - 0-100
  - `queued_reason` (text) - capacity_exceeded | active_campaigns_max | daily_limit_reached
  - `status` (text) - queued | reviewed | accepted | rejected | expired
  - `expires_at` (timestamptz)
  - `queued_at` (timestamptz)
  - `reviewed_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `ai_engagement_forecasts`
  AI predictions of creator capacity and campaign performance
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `forecast_date` (date)
  - `predicted_capacity` (integer) - 0-100%
  - `active_campaigns_count` (integer)
  - `predicted_engagement_score` (integer)
  - `recommended_new_campaigns` (integer)
  - `workload_status` (text) - available | near_capacity | at_capacity | overloaded
  - `forecast_confidence` (integer) - 0-100%
  - `factors_considered` (jsonb)
  - `created_at` (timestamptz)

  ## 2. Security
  Enable RLS on all tables with creator and Clique-focused policies.

  ## 3. Indexes
  Performance indexes for workload distribution, wellness tracking, and throttling.
*/

-- Create clique_workload_distribution table

CREATE TABLE IF NOT EXISTS clique_workload_distribution (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clique_id uuid NOT NULL,
  workload_type text NOT NULL CHECK (workload_type IN ('pov_handoff', 'brand_request', 'collab_opportunity', 'product_tag')),
  assigned_to uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  assigned_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  original_recipient uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  distribution_reason text NOT NULL CHECK (distribution_reason IN ('capacity_exceeded', 'manager_routing', 'ai_suggestion', 'member_request')),
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'completed', 'expired')),
  workload_details jsonb DEFAULT '{}',
  assigned_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create clique_manager_roles table

CREATE TABLE IF NOT EXISTS clique_manager_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clique_id uuid NOT NULL,
  manager_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role_type text NOT NULL CHECK (role_type IN ('lead_manager', 'brand_liaison', 'workload_coordinator')),
  permissions jsonb DEFAULT '{"route_requests": true, "assign_work": true, "view_analytics": true}',
  active_campaigns integer DEFAULT 0,
  requests_routed integer DEFAULT 0,
  is_active boolean DEFAULT true,
  appointed_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  UNIQUE(clique_id, manager_id)
);

-- Create wellness_prompts table

CREATE TABLE IF NOT EXISTS wellness_prompts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  prompt_type text NOT NULL CHECK (prompt_type IN ('rest_reminder', 'burnout_warning', 'pattern_detected', 'celebration')),
  trigger_reason text NOT NULL CHECK (trigger_reason IN ('consecutive_povs', 'no_break_detected', 'past_burnout_pattern', 'milestone_reached')),
  prompt_message text NOT NULL,
  loop_memory_reference jsonb DEFAULT '{}',
  suggested_action text CHECK (suggested_action IN ('pause_24h', 'enable_rest_mode', 'reduce_commitments', 'celebrate')),
  user_response text CHECK (user_response IN ('accepted', 'dismissed', 'snoozed')),
  priority text NOT NULL DEFAULT 'gentle' CHECK (priority IN ('info', 'gentle', 'moderate', 'urgent')),
  shown_at timestamptz DEFAULT now(),
  responded_at timestamptz,
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '48 hours'),
  created_at timestamptz DEFAULT now()
);

-- Create creator_rest_mode table

CREATE TABLE IF NOT EXISTS creator_rest_mode (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  is_active boolean DEFAULT false,
  rest_start timestamptz,
  rest_end timestamptz,
  rest_duration_hours integer CHECK (rest_duration_hours >= 1),
  show_rest_badge boolean DEFAULT true,
  rest_message text DEFAULT 'Taking a creative break. Back soon!',
  auto_responder_enabled boolean DEFAULT true,
  auto_responder_message text,
  notifications_paused boolean DEFAULT true,
  requests_queued integer DEFAULT 0,
  rest_type text CHECK (rest_type IN ('quick_break', 'daily_rest', 'extended_recharge', 'burnout_recovery')),
  triggered_by text CHECK (triggered_by IN ('manual', 'ai_suggestion', 'wellness_prompt')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create burnout_pattern_history table

CREATE TABLE IF NOT EXISTS burnout_pattern_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  pattern_detected text NOT NULL CHECK (pattern_detected IN ('weekly_overload', 'monthly_spike', 'seasonal_burnout', 'post_viral_crash')),
  detection_date date NOT NULL DEFAULT CURRENT_DATE,
  warning_signs jsonb DEFAULT '{}',
  povs_before_burnout integer DEFAULT 0,
  days_of_high_activity integer DEFAULT 0,
  recovery_time_days integer,
  intervention_taken boolean DEFAULT false,
  intervention_type text CHECK (intervention_type IN ('rest_mode', 'focus_mode', 'workload_reduction')),
  intervention_effective boolean,
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Create brand_request_capacity table

CREATE TABLE IF NOT EXISTS brand_request_capacity (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  max_daily_requests integer NOT NULL DEFAULT 5,
  max_weekly_requests integer NOT NULL DEFAULT 20,
  max_concurrent_campaigns integer NOT NULL DEFAULT 3,
  current_daily_count integer DEFAULT 0,
  current_weekly_count integer DEFAULT 0,
  active_campaigns integer DEFAULT 0,
  throttle_enabled boolean DEFAULT true,
  auto_queue_excess boolean DEFAULT true,
  capacity_utilization numeric DEFAULT 0,
  last_reset_daily timestamptz DEFAULT now(),
  last_reset_weekly timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create brand_request_queue table

CREATE TABLE IF NOT EXISTS brand_request_queue (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  brand_id uuid,
  brand_name text NOT NULL,
  request_type text NOT NULL CHECK (request_type IN ('partnership', 'sponsorship', 'product_feature', 'licensing', 'collaboration')),
  request_details jsonb DEFAULT '{}',
  estimated_value numeric DEFAULT 0,
  priority_score integer DEFAULT 50 CHECK (priority_score >= 0 AND priority_score <= 100),
  queued_reason text NOT NULL CHECK (queued_reason IN ('capacity_exceeded', 'active_campaigns_max', 'daily_limit_reached')),
  status text NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'reviewed', 'accepted', 'rejected', 'expired')),
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '14 days'),
  queued_at timestamptz DEFAULT now(),
  reviewed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create ai_engagement_forecasts table

CREATE TABLE IF NOT EXISTS ai_engagement_forecasts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  forecast_date date NOT NULL DEFAULT CURRENT_DATE,
  predicted_capacity integer NOT NULL CHECK (predicted_capacity >= 0 AND predicted_capacity <= 100),
  active_campaigns_count integer DEFAULT 0,
  predicted_engagement_score integer CHECK (predicted_engagement_score >= 0 AND predicted_engagement_score <= 100),
  recommended_new_campaigns integer DEFAULT 0,
  workload_status text NOT NULL CHECK (workload_status IN ('available', 'near_capacity', 'at_capacity', 'overloaded')),
  forecast_confidence integer NOT NULL DEFAULT 75 CHECK (forecast_confidence >= 0 AND forecast_confidence <= 100),
  factors_considered jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, forecast_date)
);

-- Enable Row Level Security

ALTER TABLE clique_workload_distribution ENABLE ROW LEVEL SECURITY;
ALTER TABLE clique_manager_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE wellness_prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE creator_rest_mode ENABLE ROW LEVEL SECURITY;
ALTER TABLE burnout_pattern_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_request_capacity ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_request_queue ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_engagement_forecasts ENABLE ROW LEVEL SECURITY;

-- RLS Policies for clique_workload_distribution

CREATE POLICY "Members can view own workload assignments"
  ON clique_workload_distribution FOR SELECT
  TO authenticated
  USING (
    auth.uid() = assigned_to OR 
    auth.uid() = assigned_by OR 
    auth.uid() = original_recipient
  );

CREATE POLICY "Members can update assigned work"
  ON clique_workload_distribution FOR UPDATE
  TO authenticated
  USING (auth.uid() = assigned_to)
  WITH CHECK (auth.uid() = assigned_to);

-- RLS Policies for clique_manager_roles

CREATE POLICY "Clique members can view managers"
  ON clique_manager_roles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Managers can view own role"
  ON clique_manager_roles FOR SELECT
  TO authenticated
  USING (auth.uid() = manager_id);

-- RLS Policies for wellness_prompts

CREATE POLICY "Creators can view own wellness prompts"
  ON wellness_prompts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Creators can respond to prompts"
  ON wellness_prompts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for creator_rest_mode

CREATE POLICY "Creators can view own rest mode"
  ON creator_rest_mode FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Creators can manage own rest mode"
  ON creator_rest_mode FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can update own rest mode"
  ON creator_rest_mode FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Public can see rest badges"
  ON creator_rest_mode FOR SELECT
  TO authenticated
  USING (show_rest_badge = true);

-- RLS Policies for burnout_pattern_history

CREATE POLICY "Creators can view own burnout patterns"
  ON burnout_pattern_history FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for brand_request_capacity

CREATE POLICY "Creators can view own brand capacity"
  ON brand_request_capacity FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Creators can manage own capacity"
  ON brand_request_capacity FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can update own capacity"
  ON brand_request_capacity FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for brand_request_queue

CREATE POLICY "Creators can view own brand queue"
  ON brand_request_queue FOR SELECT
  TO authenticated
  USING (auth.uid() = creator_id);

CREATE POLICY "Creators can update brand queue status"
  ON brand_request_queue FOR UPDATE
  TO authenticated
  USING (auth.uid() = creator_id)
  WITH CHECK (auth.uid() = creator_id);

-- RLS Policies for ai_engagement_forecasts

CREATE POLICY "Creators can view own forecasts"
  ON ai_engagement_forecasts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Create Indexes

CREATE INDEX IF NOT EXISTS idx_workload_distribution_assigned ON clique_workload_distribution(assigned_to);
CREATE INDEX IF NOT EXISTS idx_workload_distribution_clique ON clique_workload_distribution(clique_id);
CREATE INDEX IF NOT EXISTS idx_workload_distribution_status ON clique_workload_distribution(status);

CREATE INDEX IF NOT EXISTS idx_manager_roles_clique ON clique_manager_roles(clique_id);
CREATE INDEX IF NOT EXISTS idx_manager_roles_manager ON clique_manager_roles(manager_id);
CREATE INDEX IF NOT EXISTS idx_manager_roles_active ON clique_manager_roles(is_active);

CREATE INDEX IF NOT EXISTS idx_wellness_prompts_user ON wellness_prompts(user_id);
CREATE INDEX IF NOT EXISTS idx_wellness_prompts_type ON wellness_prompts(prompt_type);
CREATE INDEX IF NOT EXISTS idx_wellness_prompts_priority ON wellness_prompts(priority);
CREATE INDEX IF NOT EXISTS idx_wellness_prompts_response ON wellness_prompts(user_response);

CREATE INDEX IF NOT EXISTS idx_rest_mode_user ON creator_rest_mode(user_id);
CREATE INDEX IF NOT EXISTS idx_rest_mode_active ON creator_rest_mode(is_active);

CREATE INDEX IF NOT EXISTS idx_burnout_history_user ON burnout_pattern_history(user_id);
CREATE INDEX IF NOT EXISTS idx_burnout_history_pattern ON burnout_pattern_history(pattern_detected);
CREATE INDEX IF NOT EXISTS idx_burnout_history_date ON burnout_pattern_history(detection_date DESC);

CREATE INDEX IF NOT EXISTS idx_brand_capacity_user ON brand_request_capacity(user_id);
CREATE INDEX IF NOT EXISTS idx_brand_capacity_utilization ON brand_request_capacity(capacity_utilization);

CREATE INDEX IF NOT EXISTS idx_brand_queue_creator ON brand_request_queue(creator_id);
CREATE INDEX IF NOT EXISTS idx_brand_queue_status ON brand_request_queue(status);
CREATE INDEX IF NOT EXISTS idx_brand_queue_priority ON brand_request_queue(priority_score DESC);
CREATE INDEX IF NOT EXISTS idx_brand_queue_expires ON brand_request_queue(expires_at);

CREATE INDEX IF NOT EXISTS idx_forecasts_user ON ai_engagement_forecasts(user_id);
CREATE INDEX IF NOT EXISTS idx_forecasts_date ON ai_engagement_forecasts(forecast_date DESC);
CREATE INDEX IF NOT EXISTS idx_forecasts_workload ON ai_engagement_forecasts(workload_status);
