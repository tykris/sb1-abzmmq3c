/*
  # Creator Focus Mode & POV Pressure Management System

  ## Overview
  Protects creators from burnout due to virality pressure, notification overload,
  and collaboration demands. Implements Focus Mode controls, AI-prioritized queues,
  velocity pressure detection, and intelligent notification throttling.

  ## 1. New Tables

  ### `creator_focus_mode`
  Creator control settings for managing overwhelm
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users) - Creator
  - `is_enabled` (boolean) - Focus Mode active
  - `mode_type` (text) - deep_focus | limited_engagement | balanced | off
  - `pov_invite_limit` (integer) - Max POV invites per day
  - `brand_request_limit` (integer) - Max brand requests per day
  - `collab_limit` (integer) - Max collaboration requests per day
  - `auto_queue_excess` (boolean) - Queue overflow requests
  - `priority_filters` (jsonb) - AI prioritization rules
  - `quiet_hours_start` (time) - No notifications start
  - `quiet_hours_end` (time) - No notifications end
  - `quiet_days` (text[]) - Days to minimize notifications
  - `emergency_override` (boolean) - High-value only
  - `activated_at` (timestamptz)
  - `deactivated_at` (timestamptz)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `pending_invite_queue`
  Queued requests when creator is in Focus Mode
  - `id` (uuid, primary key)
  - `recipient_id` (uuid, references auth.users) - Creator receiving invite
  - `sender_id` (uuid, references auth.users) - User sending invite
  - `invite_type` (text) - pov_collab | brand_offer | handoff_request | licensing | product_tag_request
  - `pov_id` (uuid) - Related POV
  - `priority_score` (integer) - AI-calculated 0-100
  - `priority_factors` (jsonb) - Why this score
  - `brand_tier` (text) - luxury | mid_tier | indie | unknown
  - `estimated_value` (numeric) - Predicted revenue potential
  - `cultural_alignment` (integer) - Match score 0-100
  - `sender_reputation` (integer) - Sender trust score
  - `urgency_level` (text) - critical | high | medium | low
  - `status` (text) - queued | reviewed | accepted | rejected | expired
  - `queued_at` (timestamptz)
  - `reviewed_at` (timestamptz)
  - `expires_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `pov_velocity_alerts`
  Detects when creator is producing POVs too fast (burnout risk)
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `time_window` (text) - 24h | 3d | 7d | 30d
  - `pov_count` (integer) - POVs created in window
  - `expected_count` (integer) - Normal baseline
  - `velocity_ratio` (numeric) - Actual/Expected
  - `alert_threshold` (numeric) - Trigger at 2.0x, 3.0x, etc.
  - `alert_severity` (text) - warning | moderate | high | critical
  - `alert_message` (text) - Suggestion to slow down
  - `recommended_actions` (jsonb) - Enable Focus Mode, take break, etc.
  - `user_acknowledged` (boolean)
  - `acknowledged_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `notification_throttle_rules`
  Per-creator notification frequency controls
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `notification_type` (text) - clone_alert | handoff_request | brand_offer | like | comment | follow
  - `throttle_enabled` (boolean)
  - `max_per_hour` (integer)
  - `max_per_day` (integer)
  - `batch_notifications` (boolean) - Bundle into digests
  - `batch_frequency` (text) - hourly | daily | weekly
  - `priority_bypass` (boolean) - Allow high-priority through
  - `current_hour_count` (integer) - Reset every hour
  - `current_day_count` (integer) - Reset every day
  - `last_reset_at` (timestamptz)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `ai_priority_decisions`
  Audit log of AI prioritization choices
  - `id` (uuid, primary key)
  - `invite_id` (uuid, references pending_invite_queue)
  - `model_version` (text) - AI model used
  - `input_factors` (jsonb) - Data fed to model
  - `calculated_score` (integer) - Final priority score
  - `scoring_breakdown` (jsonb) - How score was determined
  - `brand_reputation_weight` (numeric)
  - `financial_potential_weight` (numeric)
  - `cultural_fit_weight` (numeric)
  - `sender_trust_weight` (numeric)
  - `urgency_weight` (numeric)
  - `decision_explanation` (text) - Plain English reasoning
  - `created_at` (timestamptz)

  ### `creator_capacity_metrics`
  Track creator workload and energy
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `date` (date)
  - `active_collabs` (integer)
  - `pending_invites` (integer)
  - `povs_created` (integer)
  - `products_tagged` (integer)
  - `messages_received` (integer)
  - `time_spent_minutes` (integer)
  - `cognitive_load_score` (integer) - 0-100
  - `capacity_utilization` (numeric) - 0-150%+ (over 100% = overload)
  - `burnout_risk` (text) - low | moderate | high | critical
  - `created_at` (timestamptz)

  ### `focus_mode_sessions`
  Track when creators use Focus Mode
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `session_start` (timestamptz)
  - `session_end` (timestamptz)
  - `duration_minutes` (integer)
  - `mode_type` (text) - deep_focus | limited_engagement | balanced
  - `trigger_reason` (text) - manual | ai_suggested | velocity_alert | overwhelm
  - `invites_queued` (integer)
  - `invites_blocked` (integer)
  - `notifications_throttled` (integer)
  - `effectiveness_rating` (integer) - User rates 1-5
  - `notes` (text)
  - `created_at` (timestamptz)

  ## 2. Security
  Enable RLS on all tables with creator-focused policies.

  ## 3. Indexes
  Performance indexes for queue processing, velocity detection, and throttling.
*/

-- Create creator_focus_mode table

CREATE TABLE IF NOT EXISTS creator_focus_mode (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  is_enabled boolean DEFAULT false,
  mode_type text NOT NULL DEFAULT 'off' CHECK (mode_type IN ('deep_focus', 'limited_engagement', 'balanced', 'off')),
  pov_invite_limit integer DEFAULT 5 CHECK (pov_invite_limit >= 0),
  brand_request_limit integer DEFAULT 3 CHECK (brand_request_limit >= 0),
  collab_limit integer DEFAULT 5 CHECK (collab_limit >= 0),
  auto_queue_excess boolean DEFAULT true,
  priority_filters jsonb DEFAULT '{"min_brand_tier": "mid_tier", "min_financial_value": 100, "min_cultural_alignment": 70}',
  quiet_hours_start time,
  quiet_hours_end time,
  quiet_days text[] DEFAULT '{}',
  emergency_override boolean DEFAULT false,
  activated_at timestamptz,
  deactivated_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create pending_invite_queue table

CREATE TABLE IF NOT EXISTS pending_invite_queue (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  sender_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  invite_type text NOT NULL CHECK (invite_type IN ('pov_collab', 'brand_offer', 'handoff_request', 'licensing', 'product_tag_request')),
  pov_id uuid,
  priority_score integer NOT NULL DEFAULT 50 CHECK (priority_score >= 0 AND priority_score <= 100),
  priority_factors jsonb DEFAULT '{}',
  brand_tier text CHECK (brand_tier IN ('luxury', 'mid_tier', 'indie', 'unknown')),
  estimated_value numeric DEFAULT 0,
  cultural_alignment integer CHECK (cultural_alignment >= 0 AND cultural_alignment <= 100),
  sender_reputation integer CHECK (sender_reputation >= 0 AND sender_reputation <= 100),
  urgency_level text NOT NULL DEFAULT 'medium' CHECK (urgency_level IN ('critical', 'high', 'medium', 'low')),
  status text NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'reviewed', 'accepted', 'rejected', 'expired')),
  queued_at timestamptz DEFAULT now(),
  reviewed_at timestamptz,
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '7 days'),
  created_at timestamptz DEFAULT now()
);

-- Create pov_velocity_alerts table

CREATE TABLE IF NOT EXISTS pov_velocity_alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  time_window text NOT NULL CHECK (time_window IN ('24h', '3d', '7d', '30d')),
  pov_count integer NOT NULL DEFAULT 0,
  expected_count integer NOT NULL DEFAULT 0,
  velocity_ratio numeric NOT NULL DEFAULT 1.0,
  alert_threshold numeric NOT NULL DEFAULT 2.0,
  alert_severity text NOT NULL CHECK (alert_severity IN ('warning', 'moderate', 'high', 'critical')),
  alert_message text NOT NULL,
  recommended_actions jsonb DEFAULT '["enable_focus_mode", "take_24h_break", "review_commitments"]',
  user_acknowledged boolean DEFAULT false,
  acknowledged_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create notification_throttle_rules table

CREATE TABLE IF NOT EXISTS notification_throttle_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  notification_type text NOT NULL CHECK (notification_type IN ('clone_alert', 'handoff_request', 'brand_offer', 'like', 'comment', 'follow')),
  throttle_enabled boolean DEFAULT false,
  max_per_hour integer CHECK (max_per_hour >= 0),
  max_per_day integer CHECK (max_per_day >= 0),
  batch_notifications boolean DEFAULT false,
  batch_frequency text CHECK (batch_frequency IN ('hourly', 'daily', 'weekly')),
  priority_bypass boolean DEFAULT true,
  current_hour_count integer DEFAULT 0,
  current_day_count integer DEFAULT 0,
  last_reset_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, notification_type)
);

-- Create ai_priority_decisions table

CREATE TABLE IF NOT EXISTS ai_priority_decisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invite_id uuid REFERENCES pending_invite_queue(id) ON DELETE CASCADE NOT NULL,
  model_version text NOT NULL DEFAULT 'v1.0',
  input_factors jsonb DEFAULT '{}',
  calculated_score integer NOT NULL CHECK (calculated_score >= 0 AND calculated_score <= 100),
  scoring_breakdown jsonb DEFAULT '{}',
  brand_reputation_weight numeric DEFAULT 0.25,
  financial_potential_weight numeric DEFAULT 0.30,
  cultural_fit_weight numeric DEFAULT 0.20,
  sender_trust_weight numeric DEFAULT 0.15,
  urgency_weight numeric DEFAULT 0.10,
  decision_explanation text,
  created_at timestamptz DEFAULT now()
);

-- Create creator_capacity_metrics table

CREATE TABLE IF NOT EXISTS creator_capacity_metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date date NOT NULL DEFAULT CURRENT_DATE,
  active_collabs integer DEFAULT 0,
  pending_invites integer DEFAULT 0,
  povs_created integer DEFAULT 0,
  products_tagged integer DEFAULT 0,
  messages_received integer DEFAULT 0,
  time_spent_minutes integer DEFAULT 0,
  cognitive_load_score integer DEFAULT 0 CHECK (cognitive_load_score >= 0 AND cognitive_load_score <= 100),
  capacity_utilization numeric DEFAULT 0,
  burnout_risk text NOT NULL DEFAULT 'low' CHECK (burnout_risk IN ('low', 'moderate', 'high', 'critical')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date)
);

-- Create focus_mode_sessions table

CREATE TABLE IF NOT EXISTS focus_mode_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  session_start timestamptz DEFAULT now(),
  session_end timestamptz,
  duration_minutes integer,
  mode_type text NOT NULL CHECK (mode_type IN ('deep_focus', 'limited_engagement', 'balanced')),
  trigger_reason text CHECK (trigger_reason IN ('manual', 'ai_suggested', 'velocity_alert', 'overwhelm')),
  invites_queued integer DEFAULT 0,
  invites_blocked integer DEFAULT 0,
  notifications_throttled integer DEFAULT 0,
  effectiveness_rating integer CHECK (effectiveness_rating >= 1 AND effectiveness_rating <= 5),
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security

ALTER TABLE creator_focus_mode ENABLE ROW LEVEL SECURITY;
ALTER TABLE pending_invite_queue ENABLE ROW LEVEL SECURITY;
ALTER TABLE pov_velocity_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_throttle_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_priority_decisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE creator_capacity_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE focus_mode_sessions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for creator_focus_mode

CREATE POLICY "Creators can view own Focus Mode settings"
  ON creator_focus_mode FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Creators can insert own Focus Mode settings"
  ON creator_focus_mode FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can update own Focus Mode settings"
  ON creator_focus_mode FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for pending_invite_queue

CREATE POLICY "Creators can view own invite queue"
  ON pending_invite_queue FOR SELECT
  TO authenticated
  USING (auth.uid() = recipient_id);

CREATE POLICY "Senders can view sent invites"
  ON pending_invite_queue FOR SELECT
  TO authenticated
  USING (auth.uid() = sender_id);

CREATE POLICY "Users can create invites"
  ON pending_invite_queue FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Recipients can update invite status"
  ON pending_invite_queue FOR UPDATE
  TO authenticated
  USING (auth.uid() = recipient_id)
  WITH CHECK (auth.uid() = recipient_id);

-- RLS Policies for pov_velocity_alerts

CREATE POLICY "Creators can view own velocity alerts"
  ON pov_velocity_alerts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Creators can acknowledge own alerts"
  ON pov_velocity_alerts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for notification_throttle_rules

CREATE POLICY "Users can view own throttle rules"
  ON notification_throttle_rules FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own throttle rules"
  ON notification_throttle_rules FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own throttle rules"
  ON notification_throttle_rules FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for ai_priority_decisions

CREATE POLICY "Users can view priority decisions for own invites"
  ON ai_priority_decisions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM pending_invite_queue
      WHERE pending_invite_queue.id = ai_priority_decisions.invite_id
      AND (pending_invite_queue.recipient_id = auth.uid() OR pending_invite_queue.sender_id = auth.uid())
    )
  );

-- RLS Policies for creator_capacity_metrics

CREATE POLICY "Creators can view own capacity metrics"
  ON creator_capacity_metrics FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert capacity metrics"
  ON creator_capacity_metrics FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for focus_mode_sessions

CREATE POLICY "Creators can view own Focus Mode sessions"
  ON focus_mode_sessions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Creators can insert own Focus Mode sessions"
  ON focus_mode_sessions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can update own Focus Mode sessions"
  ON focus_mode_sessions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create Indexes

CREATE INDEX IF NOT EXISTS idx_focus_mode_user ON creator_focus_mode(user_id);
CREATE INDEX IF NOT EXISTS idx_focus_mode_enabled ON creator_focus_mode(is_enabled);
CREATE INDEX IF NOT EXISTS idx_focus_mode_type ON creator_focus_mode(mode_type);

CREATE INDEX IF NOT EXISTS idx_invite_queue_recipient ON pending_invite_queue(recipient_id);
CREATE INDEX IF NOT EXISTS idx_invite_queue_sender ON pending_invite_queue(sender_id);
CREATE INDEX IF NOT EXISTS idx_invite_queue_status ON pending_invite_queue(status);
CREATE INDEX IF NOT EXISTS idx_invite_queue_priority ON pending_invite_queue(priority_score DESC);
CREATE INDEX IF NOT EXISTS idx_invite_queue_expires ON pending_invite_queue(expires_at);
CREATE INDEX IF NOT EXISTS idx_invite_queue_type ON pending_invite_queue(invite_type);

CREATE INDEX IF NOT EXISTS idx_velocity_alerts_user ON pov_velocity_alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_velocity_alerts_window ON pov_velocity_alerts(time_window);
CREATE INDEX IF NOT EXISTS idx_velocity_alerts_severity ON pov_velocity_alerts(alert_severity);
CREATE INDEX IF NOT EXISTS idx_velocity_alerts_acknowledged ON pov_velocity_alerts(user_acknowledged);

CREATE INDEX IF NOT EXISTS idx_throttle_rules_user ON notification_throttle_rules(user_id);
CREATE INDEX IF NOT EXISTS idx_throttle_rules_type ON notification_throttle_rules(notification_type);
CREATE INDEX IF NOT EXISTS idx_throttle_rules_enabled ON notification_throttle_rules(throttle_enabled);

CREATE INDEX IF NOT EXISTS idx_priority_decisions_invite ON ai_priority_decisions(invite_id);
CREATE INDEX IF NOT EXISTS idx_priority_decisions_score ON ai_priority_decisions(calculated_score DESC);

CREATE INDEX IF NOT EXISTS idx_capacity_metrics_user ON creator_capacity_metrics(user_id);
CREATE INDEX IF NOT EXISTS idx_capacity_metrics_date ON creator_capacity_metrics(date DESC);
CREATE INDEX IF NOT EXISTS idx_capacity_metrics_burnout ON creator_capacity_metrics(burnout_risk);

CREATE INDEX IF NOT EXISTS idx_focus_sessions_user ON focus_mode_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_focus_sessions_start ON focus_mode_sessions(session_start DESC);
CREATE INDEX IF NOT EXISTS idx_focus_sessions_mode ON focus_mode_sessions(mode_type);
