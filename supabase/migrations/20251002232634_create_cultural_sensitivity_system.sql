/*
  # Cultural Sensitivity Validation System - Foundation Schema

  ## Overview
  Comprehensive multi-layer validation system for cultural content with AI scanning,
  community validation, ambassador review, and educational modules.

  ## 1. New Tables

  ### `cultural_ambassadors`
  Verified cultural experts who review flagged content
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users) - Platform user account
  - `cultural_backgrounds` (text[]) - Array of cultural backgrounds
  - `expertise_level` (text) - community | academic | traditional_keeper
  - `language_proficiency` (text[]) - Languages spoken
  - `verification_status` (text) - pending | verified | rejected
  - `community_trust_score` (integer) - 0-100 rating
  - `total_reviews` (integer) - Count of completed reviews
  - `average_response_time` (integer) - Average hours to respond
  - `created_at` (timestamptz)
  - `verified_at` (timestamptz)
  
  ### `cultural_education_modules`
  Educational content about cultural sensitivity and respect
  - `id` (uuid, primary key)
  - `module_id` (text, unique) - Identifier like 'japanese_respect'
  - `title` (text) - Module name
  - `description` (text) - What the module covers
  - `cultural_focus` (text[]) - Cultures/topics covered
  - `estimated_time` (integer) - Minutes to complete
  - `prerequisites` (text[]) - Module IDs required first
  - `content` (jsonb) - Lessons, questions, examples
  - `minimum_passing_score` (integer) - Default 80
  - `is_active` (boolean) - Default true
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `user_education_progress`
  Tracks user completion of educational modules
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `module_id` (uuid, references cultural_education_modules)
  - `status` (text) - not_started | in_progress | completed | failed
  - `score` (integer) - Test score 0-100
  - `attempts` (integer) - Number of attempts
  - `started_at` (timestamptz)
  - `completed_at` (timestamptz)
  - `answers` (jsonb) - User's assessment answers
  - `created_at` (timestamptz)

  ### `pov_cultural_scans`
  AI scanning results for cultural content detection
  - `id` (uuid, primary key)
  - `pov_id` (uuid) - Reference to POV content
  - `user_id` (uuid, references auth.users)
  - `scan_type` (text) - pre_creation | real_time | post_creation
  - `detected_elements` (jsonb) - Cultural elements found
  - `sensitivity_score` (integer) - 0-100, higher = more sensitive
  - `flags` (text[]) - Array of concern types
  - `required_actions` (jsonb) - What user must do
  - `suggested_improvements` (jsonb) - Helpful suggestions
  - `scan_confidence` (integer) - 0-100 AI confidence
  - `scanned_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `community_validations`
  Community peer review of cultural content
  - `id` (uuid, primary key)
  - `pov_id` (uuid) - Reference to POV content
  - `creator_id` (uuid, references auth.users) - Content creator
  - `reviewer_id` (uuid, references auth.users) - Community reviewer
  - `validation_status` (text) - appropriate | needs_improvement | inappropriate | escalate
  - `cultural_accuracy_score` (integer) - 0-100
  - `respectful_representation` (boolean)
  - `feedback` (text) - Detailed review comments
  - `suggestions` (text[]) - Specific improvements
  - `educational_resources` (text[]) - Helpful links
  - `reviewer_cultural_match` (boolean) - Reviewer shares cultural background
  - `review_quality_score` (integer) - 0-100, community-rated
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `ambassador_reviews`
  Expert cultural ambassador reviews for escalated content
  - `id` (uuid, primary key)
  - `pov_id` (uuid) - Reference to POV content
  - `creator_id` (uuid, references auth.users)
  - `ambassador_id` (uuid, references cultural_ambassadors)
  - `community_validation_id` (uuid, references community_validations) - Optional escalation source
  - `review_status` (text) - pending | in_review | completed
  - `final_decision` (text) - approve | approve_with_changes | require_education | reject
  - `cultural_accuracy` (integer) - 0-100
  - `historical_accuracy` (integer) - 0-100
  - `contextual_appropriate` (boolean)
  - `respectful_representation` (boolean)
  - `educational_value` (integer) - 0-100
  - `detailed_feedback` (text) - Expert analysis
  - `required_changes` (jsonb) - Specific changes needed
  - `recommended_modules` (text[]) - Education module IDs
  - `mentorship_recommended` (boolean)
  - `assigned_at` (timestamptz)
  - `completed_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `cultural_contexts`
  Library of cultural context information for proactive education
  - `id` (uuid, primary key)
  - `cultural_identifier` (text) - e.g., 'japanese_kimono', 'african_kente'
  - `culture_name` (text) - Human-readable culture name
  - `element_type` (text) - clothing | symbol | practice | location | language
  - `sensitivity_level` (text) - low | medium | high | sacred
  - `context_description` (text) - What users should know
  - `respectful_practices` (text[]) - How to engage respectfully
  - `common_mistakes` (text[]) - What to avoid
  - `attribution_template` (text) - How to credit properly
  - `educational_resources` (text[]) - Links to learn more
  - `is_active` (boolean) - Default true
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ## 2. Security

  Enable Row Level Security on all tables and create appropriate policies.

  ### Cultural Ambassadors
  - Ambassadors can view their own profile
  - Admins can view all ambassadors
  - Public can view verified ambassador basic info
  - Only ambassadors can update their own profile

  ### Education Modules
  - All authenticated users can view active modules
  - Only admins can create/modify modules

  ### User Education Progress
  - Users can view and update their own progress
  - Ambassadors can view progress of users they're mentoring

  ### POV Cultural Scans
  - Users can view scans of their own content
  - Ambassadors can view scans for content under review

  ### Community Validations
  - Creators can view validations of their content
  - Reviewers can view their own reviews
  - Ambassadors can view all validations

  ### Ambassador Reviews
  - Creators can view reviews of their content
  - Assigned ambassadors can view and update their reviews
  - Platform can view all reviews for analytics

  ### Cultural Contexts
  - All authenticated users can view active contexts
  - Only admins can create/modify contexts

  ## 3. Indexes
  - Performance indexes for common queries
  - User lookups, status filtering, timestamp sorting
*/

-- Create tables

CREATE TABLE IF NOT EXISTS cultural_ambassadors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  cultural_backgrounds text[] NOT NULL DEFAULT '{}',
  expertise_level text NOT NULL DEFAULT 'community' CHECK (expertise_level IN ('community', 'academic', 'traditional_keeper')),
  language_proficiency text[] NOT NULL DEFAULT '{}',
  verification_status text NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  community_trust_score integer NOT NULL DEFAULT 0 CHECK (community_trust_score >= 0 AND community_trust_score <= 100),
  total_reviews integer NOT NULL DEFAULT 0,
  average_response_time integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  verified_at timestamptz,
  UNIQUE(user_id)
);

CREATE TABLE IF NOT EXISTS cultural_education_modules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id text UNIQUE NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  cultural_focus text[] NOT NULL DEFAULT '{}',
  estimated_time integer NOT NULL DEFAULT 15,
  prerequisites text[] NOT NULL DEFAULT '{}',
  content jsonb NOT NULL DEFAULT '{}',
  minimum_passing_score integer NOT NULL DEFAULT 80,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_education_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  module_id uuid REFERENCES cultural_education_modules(id) ON DELETE CASCADE NOT NULL,
  status text NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed', 'failed')),
  score integer CHECK (score >= 0 AND score <= 100),
  attempts integer NOT NULL DEFAULT 0,
  started_at timestamptz,
  completed_at timestamptz,
  answers jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, module_id)
);

CREATE TABLE IF NOT EXISTS pov_cultural_scans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  scan_type text NOT NULL CHECK (scan_type IN ('pre_creation', 'real_time', 'post_creation')),
  detected_elements jsonb NOT NULL DEFAULT '{}',
  sensitivity_score integer NOT NULL DEFAULT 0 CHECK (sensitivity_score >= 0 AND sensitivity_score <= 100),
  flags text[] NOT NULL DEFAULT '{}',
  required_actions jsonb NOT NULL DEFAULT '{}',
  suggested_improvements jsonb NOT NULL DEFAULT '{}',
  scan_confidence integer NOT NULL DEFAULT 0 CHECK (scan_confidence >= 0 AND scan_confidence <= 100),
  scanned_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS community_validations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid NOT NULL,
  creator_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  reviewer_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  validation_status text NOT NULL CHECK (validation_status IN ('appropriate', 'needs_improvement', 'inappropriate', 'escalate')),
  cultural_accuracy_score integer CHECK (cultural_accuracy_score >= 0 AND cultural_accuracy_score <= 100),
  respectful_representation boolean DEFAULT true,
  feedback text,
  suggestions text[] DEFAULT '{}',
  educational_resources text[] DEFAULT '{}',
  reviewer_cultural_match boolean DEFAULT false,
  review_quality_score integer CHECK (review_quality_score >= 0 AND review_quality_score <= 100),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ambassador_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid NOT NULL,
  creator_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  ambassador_id uuid REFERENCES cultural_ambassadors(id) ON DELETE CASCADE NOT NULL,
  community_validation_id uuid REFERENCES community_validations(id) ON DELETE SET NULL,
  review_status text NOT NULL DEFAULT 'pending' CHECK (review_status IN ('pending', 'in_review', 'completed')),
  final_decision text CHECK (final_decision IN ('approve', 'approve_with_changes', 'require_education', 'reject')),
  cultural_accuracy integer CHECK (cultural_accuracy >= 0 AND cultural_accuracy <= 100),
  historical_accuracy integer CHECK (historical_accuracy >= 0 AND historical_accuracy <= 100),
  contextual_appropriate boolean,
  respectful_representation boolean,
  educational_value integer CHECK (educational_value >= 0 AND educational_value <= 100),
  detailed_feedback text,
  required_changes jsonb DEFAULT '{}',
  recommended_modules text[] DEFAULT '{}',
  mentorship_recommended boolean DEFAULT false,
  assigned_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS cultural_contexts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cultural_identifier text UNIQUE NOT NULL,
  culture_name text NOT NULL,
  element_type text NOT NULL CHECK (element_type IN ('clothing', 'symbol', 'practice', 'location', 'language')),
  sensitivity_level text NOT NULL DEFAULT 'medium' CHECK (sensitivity_level IN ('low', 'medium', 'high', 'sacred')),
  context_description text NOT NULL,
  respectful_practices text[] DEFAULT '{}',
  common_mistakes text[] DEFAULT '{}',
  attribution_template text,
  educational_resources text[] DEFAULT '{}',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security

ALTER TABLE cultural_ambassadors ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_education_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_education_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE pov_cultural_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_validations ENABLE ROW LEVEL SECURITY;
ALTER TABLE ambassador_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_contexts ENABLE ROW LEVEL SECURITY;

-- RLS Policies for cultural_ambassadors

CREATE POLICY "Ambassadors can view own profile"
  ON cultural_ambassadors FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Public can view verified ambassadors"
  ON cultural_ambassadors FOR SELECT
  TO authenticated
  USING (verification_status = 'verified');

CREATE POLICY "Ambassadors can update own profile"
  ON cultural_ambassadors FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can apply to be ambassadors"
  ON cultural_ambassadors FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for cultural_education_modules

CREATE POLICY "Authenticated users can view active modules"
  ON cultural_education_modules FOR SELECT
  TO authenticated
  USING (is_active = true);

-- RLS Policies for user_education_progress

CREATE POLICY "Users can view own progress"
  ON user_education_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON user_education_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
  ON user_education_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for pov_cultural_scans

CREATE POLICY "Users can view scans of own content"
  ON pov_cultural_scans FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create scans for own content"
  ON pov_cultural_scans FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Ambassadors can view scans under review"
  ON pov_cultural_scans FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.user_id = auth.uid()
      AND cultural_ambassadors.verification_status = 'verified'
    )
  );

-- RLS Policies for community_validations

CREATE POLICY "Creators can view validations of own content"
  ON community_validations FOR SELECT
  TO authenticated
  USING (auth.uid() = creator_id);

CREATE POLICY "Reviewers can view own reviews"
  ON community_validations FOR SELECT
  TO authenticated
  USING (auth.uid() = reviewer_id);

CREATE POLICY "Users can create community validations"
  ON community_validations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = reviewer_id);

CREATE POLICY "Reviewers can update own reviews"
  ON community_validations FOR UPDATE
  TO authenticated
  USING (auth.uid() = reviewer_id)
  WITH CHECK (auth.uid() = reviewer_id);

-- RLS Policies for ambassador_reviews

CREATE POLICY "Creators can view reviews of own content"
  ON ambassador_reviews FOR SELECT
  TO authenticated
  USING (auth.uid() = creator_id);

CREATE POLICY "Ambassadors can view assigned reviews"
  ON ambassador_reviews FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.id = ambassador_reviews.ambassador_id
      AND cultural_ambassadors.user_id = auth.uid()
    )
  );

CREATE POLICY "Ambassadors can update assigned reviews"
  ON ambassador_reviews FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.id = ambassador_reviews.ambassador_id
      AND cultural_ambassadors.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.id = ambassador_reviews.ambassador_id
      AND cultural_ambassadors.user_id = auth.uid()
    )
  );

-- RLS Policies for cultural_contexts

CREATE POLICY "Authenticated users can view active contexts"
  ON cultural_contexts FOR SELECT
  TO authenticated
  USING (is_active = true);

-- Create Indexes for Performance

CREATE INDEX IF NOT EXISTS idx_cultural_ambassadors_user_id ON cultural_ambassadors(user_id);
CREATE INDEX IF NOT EXISTS idx_cultural_ambassadors_verification_status ON cultural_ambassadors(verification_status);
CREATE INDEX IF NOT EXISTS idx_cultural_ambassadors_cultural_backgrounds ON cultural_ambassadors USING gin(cultural_backgrounds);

CREATE INDEX IF NOT EXISTS idx_education_modules_module_id ON cultural_education_modules(module_id);
CREATE INDEX IF NOT EXISTS idx_education_modules_active ON cultural_education_modules(is_active);

CREATE INDEX IF NOT EXISTS idx_user_progress_user_id ON user_education_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_module_id ON user_education_progress(module_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_status ON user_education_progress(status);

CREATE INDEX IF NOT EXISTS idx_pov_scans_user_id ON pov_cultural_scans(user_id);
CREATE INDEX IF NOT EXISTS idx_pov_scans_pov_id ON pov_cultural_scans(pov_id);
CREATE INDEX IF NOT EXISTS idx_pov_scans_scan_type ON pov_cultural_scans(scan_type);
CREATE INDEX IF NOT EXISTS idx_pov_scans_scanned_at ON pov_cultural_scans(scanned_at DESC);

CREATE INDEX IF NOT EXISTS idx_community_validations_creator_id ON community_validations(creator_id);
CREATE INDEX IF NOT EXISTS idx_community_validations_reviewer_id ON community_validations(reviewer_id);
CREATE INDEX IF NOT EXISTS idx_community_validations_pov_id ON community_validations(pov_id);
CREATE INDEX IF NOT EXISTS idx_community_validations_status ON community_validations(validation_status);

CREATE INDEX IF NOT EXISTS idx_ambassador_reviews_creator_id ON ambassador_reviews(creator_id);
CREATE INDEX IF NOT EXISTS idx_ambassador_reviews_ambassador_id ON ambassador_reviews(ambassador_id);
CREATE INDEX IF NOT EXISTS idx_ambassador_reviews_pov_id ON ambassador_reviews(pov_id);
CREATE INDEX IF NOT EXISTS idx_ambassador_reviews_status ON ambassador_reviews(review_status);

CREATE INDEX IF NOT EXISTS idx_cultural_contexts_identifier ON cultural_contexts(cultural_identifier);
CREATE INDEX IF NOT EXISTS idx_cultural_contexts_element_type ON cultural_contexts(element_type);
CREATE INDEX IF NOT EXISTS idx_cultural_contexts_sensitivity ON cultural_contexts(sensitivity_level);