/*
  # Culture Tokens & Cultural Calendar System

  ## Overview
  Adds ambassador reputation system with Culture Tokens, cultural calendar awareness,
  mandatory micro-modules, and smart attribution templates.

  ## 1. New Tables

  ### `culture_tokens`
  Token system for rewarding ambassadors and cultural contributions
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users) - Token holder
  - `token_balance` (integer) - Current token balance
  - `lifetime_earned` (integer) - Total tokens ever earned
  - `earned_from_reviews` (integer) - From ambassador reviews
  - `earned_from_education` (integer) - From creating education content
  - `earned_from_validation` (integer) - From community validation
  - `spent_tokens` (integer) - Tokens spent on features
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `culture_token_transactions`
  Log of all token earnings and spending
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `transaction_type` (text) - earn | spend
  - `amount` (integer) - Tokens gained or lost
  - `source` (text) - ambassador_review | education_creation | community_validation | feature_unlock
  - `reference_id` (uuid) - Related review/validation/module ID
  - `description` (text) - What the transaction was for
  - `created_at` (timestamptz)

  ### `cultural_calendar_events`
  Important cultural dates requiring content sensitivity
  - `id` (uuid, primary key)
  - `event_name` (text) - Name of event/period
  - `culture_name` (text) - Associated culture
  - `event_type` (text) - celebration | mourning | sacred_period | holiday | awareness
  - `start_date` (date) - When event begins
  - `end_date` (date) - When event ends
  - `recurrence` (text) - none | annual | lunar_calendar
  - `sensitivity_level` (text) - low | medium | high | sacred
  - `content_guidelines` (text[]) - What to consider during this period
  - `encouraged_content` (text[]) - Types of content that honor the event
  - `discouraged_content` (text[]) - Types to avoid
  - `educational_context` (text) - Why this period is significant
  - `is_active` (boolean) - Default true
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `micro_modules`
  Quick mandatory education before publishing sensitive content
  - `id` (uuid, primary key)
  - `module_id` (text, unique) - Identifier
  - `title` (text) - Module name
  - `cultural_element` (text) - What cultural element this covers
  - `estimated_time` (integer) - Seconds to complete (60-180)
  - `lesson_content` (jsonb) - Quick lesson structure
  - `quiz_questions` (jsonb) - 2-3 quick questions
  - `required_score` (integer) - Minimum to pass (usually 66-80%)
  - `is_mandatory` (boolean) - Must complete to publish
  - `trigger_keywords` (text[]) - Keywords that trigger this module
  - `is_active` (boolean) - Default true
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `user_micro_module_progress`
  Tracks completion of mandatory micro-modules
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `micro_module_id` (uuid, references micro_modules)
  - `pov_id` (uuid) - POV that triggered this requirement
  - `status` (text) - pending | in_progress | passed | failed
  - `score` (integer) - Quiz score
  - `attempts` (integer) - Number of attempts
  - `started_at` (timestamptz)
  - `completed_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `smart_attribution_templates`
  Context-aware attribution suggestions
  - `id` (uuid, primary key)
  - `template_id` (text, unique)
  - `template_name` (text)
  - `cultural_context` (text) - What culture/element this is for
  - `template_text` (text) - Template with {variables}
  - `variables` (text[]) - List of variable fields
  - `example` (text) - Filled example
  - `respectful_language` (text[]) - Key phrases to use
  - `required_credits` (text[]) - What must be credited
  - `usage_count` (integer) - Times used
  - `community_rating` (integer) - 0-100 rating
  - `created_by` (uuid, references auth.users)
  - `is_active` (boolean) - Default true
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `ambassador_review_queue`
  Queue system for routing flagged content to ambassadors
  - `id` (uuid, primary key)
  - `pov_id` (uuid, unique)
  - `creator_id` (uuid, references auth.users)
  - `flagged_by` (text) - ai_scan | community_report | automatic
  - `cultural_element` (text) - What triggered the flag
  - `assigned_ambassador_id` (uuid, references cultural_ambassadors)
  - `priority` (text) - low | medium | high | urgent
  - `queue_status` (text) - pending | assigned | in_review | completed
  - `ai_scan_results` (jsonb) - Original scan data
  - `estimated_review_time` (integer) - Minutes
  - `assigned_at` (timestamptz)
  - `completed_at` (timestamptz)
  - `created_at` (timestamptz)

  ## 2. Security

  Enable RLS and create policies for all new tables.

  ## 3. Indexes

  Performance indexes for token lookups, calendar queries, queue management.
*/

-- Create culture_tokens table

CREATE TABLE IF NOT EXISTS culture_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  token_balance integer NOT NULL DEFAULT 0,
  lifetime_earned integer NOT NULL DEFAULT 0,
  earned_from_reviews integer NOT NULL DEFAULT 0,
  earned_from_education integer NOT NULL DEFAULT 0,
  earned_from_validation integer NOT NULL DEFAULT 0,
  spent_tokens integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create culture_token_transactions table

CREATE TABLE IF NOT EXISTS culture_token_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  transaction_type text NOT NULL CHECK (transaction_type IN ('earn', 'spend')),
  amount integer NOT NULL,
  source text NOT NULL CHECK (source IN ('ambassador_review', 'education_creation', 'community_validation', 'feature_unlock', 'bonus_reward')),
  reference_id uuid,
  description text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create cultural_calendar_events table

CREATE TABLE IF NOT EXISTS cultural_calendar_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name text NOT NULL,
  culture_name text NOT NULL,
  event_type text NOT NULL CHECK (event_type IN ('celebration', 'mourning', 'sacred_period', 'holiday', 'awareness')),
  start_date date NOT NULL,
  end_date date NOT NULL,
  recurrence text NOT NULL DEFAULT 'none' CHECK (recurrence IN ('none', 'annual', 'lunar_calendar')),
  sensitivity_level text NOT NULL CHECK (sensitivity_level IN ('low', 'medium', 'high', 'sacred')),
  content_guidelines text[] DEFAULT '{}',
  encouraged_content text[] DEFAULT '{}',
  discouraged_content text[] DEFAULT '{}',
  educational_context text NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create micro_modules table

CREATE TABLE IF NOT EXISTS micro_modules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id text UNIQUE NOT NULL,
  title text NOT NULL,
  cultural_element text NOT NULL,
  estimated_time integer NOT NULL DEFAULT 120,
  lesson_content jsonb NOT NULL DEFAULT '{}',
  quiz_questions jsonb NOT NULL DEFAULT '[]',
  required_score integer NOT NULL DEFAULT 66,
  is_mandatory boolean DEFAULT true,
  trigger_keywords text[] DEFAULT '{}',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create user_micro_module_progress table

CREATE TABLE IF NOT EXISTS user_micro_module_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  micro_module_id uuid REFERENCES micro_modules(id) ON DELETE CASCADE NOT NULL,
  pov_id uuid,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'passed', 'failed')),
  score integer,
  attempts integer NOT NULL DEFAULT 0,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, micro_module_id, pov_id)
);

-- Create smart_attribution_templates table

CREATE TABLE IF NOT EXISTS smart_attribution_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id text UNIQUE NOT NULL,
  template_name text NOT NULL,
  cultural_context text NOT NULL,
  template_text text NOT NULL,
  variables text[] DEFAULT '{}',
  example text NOT NULL,
  respectful_language text[] DEFAULT '{}',
  required_credits text[] DEFAULT '{}',
  usage_count integer NOT NULL DEFAULT 0,
  community_rating integer NOT NULL DEFAULT 0 CHECK (community_rating >= 0 AND community_rating <= 100),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create ambassador_review_queue table

CREATE TABLE IF NOT EXISTS ambassador_review_queue (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid UNIQUE NOT NULL,
  creator_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  flagged_by text NOT NULL CHECK (flagged_by IN ('ai_scan', 'community_report', 'automatic')),
  cultural_element text NOT NULL,
  assigned_ambassador_id uuid REFERENCES cultural_ambassadors(id) ON DELETE SET NULL,
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  queue_status text NOT NULL DEFAULT 'pending' CHECK (queue_status IN ('pending', 'assigned', 'in_review', 'completed')),
  ai_scan_results jsonb DEFAULT '{}',
  estimated_review_time integer NOT NULL DEFAULT 30,
  assigned_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security

ALTER TABLE culture_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE culture_token_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_calendar_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE micro_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_micro_module_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE smart_attribution_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE ambassador_review_queue ENABLE ROW LEVEL SECURITY;

-- RLS Policies for culture_tokens

CREATE POLICY "Users can view own tokens"
  ON culture_tokens FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own tokens"
  ON culture_tokens FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can insert own tokens"
  ON culture_tokens FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for culture_token_transactions

CREATE POLICY "Users can view own transactions"
  ON culture_token_transactions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own transactions"
  ON culture_token_transactions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for cultural_calendar_events

CREATE POLICY "Anyone can view active calendar events"
  ON cultural_calendar_events FOR SELECT
  TO authenticated
  USING (is_active = true);

-- RLS Policies for micro_modules

CREATE POLICY "Users can view active micro modules"
  ON micro_modules FOR SELECT
  TO authenticated
  USING (is_active = true);

-- RLS Policies for user_micro_module_progress

CREATE POLICY "Users can view own progress"
  ON user_micro_module_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
  ON user_micro_module_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON user_micro_module_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for smart_attribution_templates

CREATE POLICY "Users can view active templates"
  ON smart_attribution_templates FOR SELECT
  TO authenticated
  USING (is_active = true);

CREATE POLICY "Users can create templates"
  ON smart_attribution_templates FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = created_by);

-- RLS Policies for ambassador_review_queue

CREATE POLICY "Creators can view own queued items"
  ON ambassador_review_queue FOR SELECT
  TO authenticated
  USING (auth.uid() = creator_id);

CREATE POLICY "Ambassadors can view assigned reviews"
  ON ambassador_review_queue FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.id = ambassador_review_queue.assigned_ambassador_id
      AND cultural_ambassadors.user_id = auth.uid()
    )
  );

CREATE POLICY "Ambassadors can update assigned reviews"
  ON ambassador_review_queue FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.id = ambassador_review_queue.assigned_ambassador_id
      AND cultural_ambassadors.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.id = ambassador_review_queue.assigned_ambassador_id
      AND cultural_ambassadors.user_id = auth.uid()
    )
  );

-- Create Indexes

CREATE INDEX IF NOT EXISTS idx_tokens_user_id ON culture_tokens(user_id);
CREATE INDEX IF NOT EXISTS idx_token_transactions_user_id ON culture_token_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_token_transactions_created ON culture_token_transactions(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_calendar_dates ON cultural_calendar_events(start_date, end_date);
CREATE INDEX IF NOT EXISTS idx_calendar_culture ON cultural_calendar_events(culture_name);
CREATE INDEX IF NOT EXISTS idx_calendar_active ON cultural_calendar_events(is_active);

CREATE INDEX IF NOT EXISTS idx_micro_modules_keywords ON micro_modules USING gin(trigger_keywords);
CREATE INDEX IF NOT EXISTS idx_micro_modules_active ON micro_modules(is_active);

CREATE INDEX IF NOT EXISTS idx_micro_progress_user ON user_micro_module_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_micro_progress_status ON user_micro_module_progress(status);

CREATE INDEX IF NOT EXISTS idx_templates_context ON smart_attribution_templates(cultural_context);
CREATE INDEX IF NOT EXISTS idx_templates_rating ON smart_attribution_templates(community_rating DESC);
CREATE INDEX IF NOT EXISTS idx_templates_active ON smart_attribution_templates(is_active);

CREATE INDEX IF NOT EXISTS idx_queue_status ON ambassador_review_queue(queue_status);
CREATE INDEX IF NOT EXISTS idx_queue_priority ON ambassador_review_queue(priority);
CREATE INDEX IF NOT EXISTS idx_queue_ambassador ON ambassador_review_queue(assigned_ambassador_id);
CREATE INDEX IF NOT EXISTS idx_queue_creator ON ambassador_review_queue(creator_id);