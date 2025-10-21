/*
  # Brand Community Validation & Education System

  ## Overview
  Multi-layered validation system for branded POVs including community testing, cultural education,
  and progressive review stages to ensure authentic, culturally-sensitive brand content.

  ## 1. New Tables

  ### `brand_education_modules`
  Cultural education content for brand partners
  - `id` (uuid, primary key)
  - `module_title` (text) - Module name
  - `module_type` (text) - cultural_basics | appreciation_vs_appropriation | pov_playbook | attribution_guide | best_practices
  - `content` (jsonb) - Rich educational content
  - `estimated_duration_minutes` (integer)
  - `required_for_verification_tier` (text[]) - Which tiers must complete
  - `learning_objectives` (text[])
  - `quiz_questions` (jsonb) - Assessment questions
  - `passing_score` (integer) - Minimum score to pass
  - `is_mandatory` (boolean)
  - `order_sequence` (integer) - Order in curriculum
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `brand_education_progress`
  Brand completion tracking for education modules
  - `id` (uuid, primary key)
  - `brand_id` (uuid, references brands)
  - `module_id` (uuid, references brand_education_modules)
  - `completed_by_user_id` (uuid, references auth.users) - Brand team member
  - `started_at` (timestamptz)
  - `completed_at` (timestamptz)
  - `quiz_score` (integer) - Score achieved
  - `passed` (boolean)
  - `attempt_number` (integer) - Allow retakes
  - `time_spent_minutes` (integer)
  - `notes` (text)
  - `created_at` (timestamptz)

  ### `branded_pov_submissions`
  Branded POV content requiring validation
  - `id` (uuid, primary key)
  - `brand_id` (uuid, references brands)
  - `creator_id` (uuid, references auth.users) - Creator who will post
  - `campaign_id` (uuid) - Related campaign
  - `pov_content` (jsonb) - POV details, media, captions
  - `cultural_context` (text[]) - Cultural elements featured
  - `target_regions` (text[]) - Geographic targets
  - `attribution_included` (boolean)
  - `attribution_details` (jsonb) - Credits, links, context
  - `submission_status` (text) - draft | submitted | ai_review | clique_testing | ambassador_review | council_review | approved | rejected | needs_revision
  - `current_review_stage` (integer) - 1-4 (AI, Clique, Ambassador, Council)
  - `submitted_at` (timestamptz)
  - `approved_at` (timestamptz)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `pov_ai_authenticity_scan`
  Level 1: AI scan results
  - `id` (uuid, primary key)
  - `submission_id` (uuid, references branded_pov_submissions)
  - `scan_timestamp` (timestamptz)
  - `authenticity_score` (integer) - 0-100
  - `context_appropriate` (boolean)
  - `attribution_detected` (boolean)
  - `respectful_tone` (boolean)
  - `cultural_flags` (jsonb) - Detected concerns
  - `recommendation` (text) - approve | flag_for_review | reject
  - `confidence_level` (integer) - 0-100
  - `flagged_issues` (text[])
  - `suggestions` (text[])
  - `created_at` (timestamptz)

  ### `pov_clique_testing`
  Level 2: Small Clique+ community testing
  - `id` (uuid, primary key)
  - `submission_id` (uuid, references branded_pov_submissions)
  - `test_clique_id` (uuid) - Clique assigned for testing
  - `test_started_at` (timestamptz)
  - `test_completed_at` (timestamptz)
  - `target_feedback_count` (integer) - Goal number of reviews
  - `received_feedback_count` (integer)
  - `average_authenticity_rating` (numeric) - 1-5
  - `approval_rate` (numeric) - % who voted authentic
  - `flag_rate` (numeric) - % who flagged concerns
  - `overall_verdict` (text) - approved | needs_revision | rejected
  - `feedback_summary` (jsonb) - Aggregated feedback
  - `created_at` (timestamptz)

  ### `clique_pov_feedback`
  Individual feedback from Clique+ testers
  - `id` (uuid, primary key)
  - `clique_testing_id` (uuid, references pov_clique_testing)
  - `submission_id` (uuid, references branded_pov_submissions)
  - `reviewer_id` (uuid, references auth.users)
  - `authenticity_rating` (integer) - 1-5
  - `vote` (text) - authentic | tone_deaf | needs_work | inappropriate
  - `feedback_text` (text)
  - `specific_concerns` (text[])
  - `positive_aspects` (text[])
  - `suggested_improvements` (text[])
  - `cultural_sensitivity_score` (integer) - 1-5
  - `would_share` (boolean)
  - `reviewed_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `pov_ambassador_review`
  Level 3: Cultural Ambassador oversight
  - `id` (uuid, primary key)
  - `submission_id` (uuid, references branded_pov_submissions)
  - `ambassador_id` (uuid, references auth.users)
  - `review_started_at` (timestamptz)
  - `review_completed_at` (timestamptz)
  - `endorsement_status` (text) - endorsed | flagged | escalate_to_council | needs_revision
  - `cultural_accuracy_score` (integer) - 0-100
  - `attribution_quality_score` (integer) - 0-100
  - `respect_score` (integer) - 0-100
  - `concerns_raised` (text[])
  - `required_changes` (text[])
  - `ambassador_notes` (text)
  - `public_endorsement` (boolean) - Show ambassador approval badge
  - `created_at` (timestamptz)

  ### `pov_council_review`
  Level 4: High-stakes council review (rare)
  - `id` (uuid, primary key)
  - `submission_id` (uuid, references branded_pov_submissions)
  - `escalation_reason` (text) - indigenous_content | sacred_tradition | controversial_topic | high_sensitivity
  - `council_members` (uuid[]) - Array of reviewer IDs
  - `review_started_at` (timestamptz)
  - `review_completed_at` (timestamptz)
  - `final_verdict` (text) - approved | approved_with_conditions | rejected | recommend_alternative
  - `vote_breakdown` (jsonb) - Individual votes
  - `conditions_for_approval` (text[])
  - `rejection_reason` (text)
  - `alternative_suggestions` (text[])
  - `council_statement` (text) - Public explanation if needed
  - `created_at` (timestamptz)

  ### `brand_pov_playbook_examples`
  Successful POV campaign examples for brand education
  - `id` (uuid, primary key)
  - `title` (text)
  - `brand_name` (text)
  - `culture_featured` (text) - Culture or region highlighted
  - `campaign_type` (text)
  - `what_worked` (text[]) - Success factors
  - `attribution_approach` (text)
  - `community_response` (text) - How it was received
  - `key_learnings` (text[])
  - `media_urls` (text[])
  - `authenticity_score` (integer)
  - `is_featured` (boolean)
  - `created_at` (timestamptz)

  ### `brand_attribution_templates`
  Smart attribution suggestions for brands
  - `id` (uuid, primary key)
  - `template_name` (text)
  - `context_type` (text) - local_artisan | cultural_tradition | historical_reference | regional_style | collaboration
  - `template_text` (text) - Template with placeholders
  - `example_usage` (text)
  - `required_elements` (text[]) - What must be included
  - `best_practices` (text[])
  - `usage_count` (integer)
  - `effectiveness_rating` (numeric) - Community rating
  - `is_active` (boolean)
  - `created_at` (timestamptz)

  ## 2. Security
  Enable RLS on all tables with appropriate access controls.

  ## 3. Indexes
  Performance indexes for review stages, feedback aggregation, and brand progress tracking.
*/

-- Create brand_education_modules table

CREATE TABLE IF NOT EXISTS brand_education_modules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  module_title text NOT NULL,
  module_type text NOT NULL CHECK (module_type IN ('cultural_basics', 'appreciation_vs_appropriation', 'pov_playbook', 'attribution_guide', 'best_practices')),
  content jsonb DEFAULT '{}',
  estimated_duration_minutes integer NOT NULL,
  required_for_verification_tier text[],
  learning_objectives text[],
  quiz_questions jsonb DEFAULT '[]',
  passing_score integer DEFAULT 80 CHECK (passing_score >= 0 AND passing_score <= 100),
  is_mandatory boolean DEFAULT true,
  order_sequence integer NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create brand_education_progress table

CREATE TABLE IF NOT EXISTS brand_education_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  module_id uuid NOT NULL REFERENCES brand_education_modules(id) ON DELETE CASCADE,
  completed_by_user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  started_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  quiz_score integer CHECK (quiz_score >= 0 AND quiz_score <= 100),
  passed boolean DEFAULT false,
  attempt_number integer DEFAULT 1,
  time_spent_minutes integer DEFAULT 0,
  notes text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(brand_id, module_id, attempt_number)
);

-- Create branded_pov_submissions table

CREATE TABLE IF NOT EXISTS branded_pov_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  creator_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  campaign_id uuid,
  pov_content jsonb NOT NULL DEFAULT '{}',
  cultural_context text[],
  target_regions text[],
  attribution_included boolean DEFAULT false,
  attribution_details jsonb DEFAULT '{}',
  submission_status text NOT NULL DEFAULT 'draft' CHECK (submission_status IN ('draft', 'submitted', 'ai_review', 'clique_testing', 'ambassador_review', 'council_review', 'approved', 'rejected', 'needs_revision')),
  current_review_stage integer DEFAULT 0 CHECK (current_review_stage >= 0 AND current_review_stage <= 4),
  submitted_at timestamptz,
  approved_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create pov_ai_authenticity_scan table

CREATE TABLE IF NOT EXISTS pov_ai_authenticity_scan (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL REFERENCES branded_pov_submissions(id) ON DELETE CASCADE,
  scan_timestamp timestamptz DEFAULT now(),
  authenticity_score integer NOT NULL CHECK (authenticity_score >= 0 AND authenticity_score <= 100),
  context_appropriate boolean NOT NULL,
  attribution_detected boolean NOT NULL,
  respectful_tone boolean NOT NULL,
  cultural_flags jsonb DEFAULT '[]',
  recommendation text NOT NULL CHECK (recommendation IN ('approve', 'flag_for_review', 'reject')),
  confidence_level integer NOT NULL CHECK (confidence_level >= 0 AND confidence_level <= 100),
  flagged_issues text[],
  suggestions text[],
  created_at timestamptz DEFAULT now()
);

-- Create pov_clique_testing table

CREATE TABLE IF NOT EXISTS pov_clique_testing (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL REFERENCES branded_pov_submissions(id) ON DELETE CASCADE,
  test_clique_id uuid NOT NULL,
  test_started_at timestamptz DEFAULT now(),
  test_completed_at timestamptz,
  target_feedback_count integer NOT NULL DEFAULT 10,
  received_feedback_count integer DEFAULT 0,
  average_authenticity_rating numeric CHECK (average_authenticity_rating >= 1 AND average_authenticity_rating <= 5),
  approval_rate numeric CHECK (approval_rate >= 0 AND approval_rate <= 100),
  flag_rate numeric CHECK (flag_rate >= 0 AND flag_rate <= 100),
  overall_verdict text CHECK (overall_verdict IN ('approved', 'needs_revision', 'rejected')),
  feedback_summary jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Create clique_pov_feedback table

CREATE TABLE IF NOT EXISTS clique_pov_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clique_testing_id uuid NOT NULL REFERENCES pov_clique_testing(id) ON DELETE CASCADE,
  submission_id uuid NOT NULL REFERENCES branded_pov_submissions(id) ON DELETE CASCADE,
  reviewer_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  authenticity_rating integer NOT NULL CHECK (authenticity_rating >= 1 AND authenticity_rating <= 5),
  vote text NOT NULL CHECK (vote IN ('authentic', 'tone_deaf', 'needs_work', 'inappropriate')),
  feedback_text text,
  specific_concerns text[],
  positive_aspects text[],
  suggested_improvements text[],
  cultural_sensitivity_score integer CHECK (cultural_sensitivity_score >= 1 AND cultural_sensitivity_score <= 5),
  would_share boolean NOT NULL,
  reviewed_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  UNIQUE(clique_testing_id, reviewer_id)
);

-- Create pov_ambassador_review table

CREATE TABLE IF NOT EXISTS pov_ambassador_review (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL REFERENCES branded_pov_submissions(id) ON DELETE CASCADE,
  ambassador_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  review_started_at timestamptz DEFAULT now(),
  review_completed_at timestamptz,
  endorsement_status text NOT NULL CHECK (endorsement_status IN ('endorsed', 'flagged', 'escalate_to_council', 'needs_revision')),
  cultural_accuracy_score integer CHECK (cultural_accuracy_score >= 0 AND cultural_accuracy_score <= 100),
  attribution_quality_score integer CHECK (attribution_quality_score >= 0 AND attribution_quality_score <= 100),
  respect_score integer CHECK (respect_score >= 0 AND respect_score <= 100),
  concerns_raised text[],
  required_changes text[],
  ambassador_notes text,
  public_endorsement boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create pov_council_review table

CREATE TABLE IF NOT EXISTS pov_council_review (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL REFERENCES branded_pov_submissions(id) ON DELETE CASCADE,
  escalation_reason text NOT NULL CHECK (escalation_reason IN ('indigenous_content', 'sacred_tradition', 'controversial_topic', 'high_sensitivity')),
  council_members uuid[],
  review_started_at timestamptz DEFAULT now(),
  review_completed_at timestamptz,
  final_verdict text CHECK (final_verdict IN ('approved', 'approved_with_conditions', 'rejected', 'recommend_alternative')),
  vote_breakdown jsonb DEFAULT '{}',
  conditions_for_approval text[],
  rejection_reason text,
  alternative_suggestions text[],
  council_statement text,
  created_at timestamptz DEFAULT now()
);

-- Create brand_pov_playbook_examples table

CREATE TABLE IF NOT EXISTS brand_pov_playbook_examples (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  brand_name text NOT NULL,
  culture_featured text NOT NULL,
  campaign_type text NOT NULL,
  what_worked text[],
  attribution_approach text NOT NULL,
  community_response text,
  key_learnings text[],
  media_urls text[],
  authenticity_score integer CHECK (authenticity_score >= 0 AND authenticity_score <= 100),
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create brand_attribution_templates table

CREATE TABLE IF NOT EXISTS brand_attribution_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  template_name text NOT NULL,
  context_type text NOT NULL CHECK (context_type IN ('local_artisan', 'cultural_tradition', 'historical_reference', 'regional_style', 'collaboration')),
  template_text text NOT NULL,
  example_usage text,
  required_elements text[],
  best_practices text[],
  usage_count integer DEFAULT 0,
  effectiveness_rating numeric DEFAULT 0 CHECK (effectiveness_rating >= 0 AND effectiveness_rating <= 5),
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security

ALTER TABLE brand_education_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_education_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE branded_pov_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE pov_ai_authenticity_scan ENABLE ROW LEVEL SECURITY;
ALTER TABLE pov_clique_testing ENABLE ROW LEVEL SECURITY;
ALTER TABLE clique_pov_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE pov_ambassador_review ENABLE ROW LEVEL SECURITY;
ALTER TABLE pov_council_review ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_pov_playbook_examples ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_attribution_templates ENABLE ROW LEVEL SECURITY;

-- RLS Policies for brand_education_modules

CREATE POLICY "Anyone can view education modules"
  ON brand_education_modules FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for brand_education_progress

CREATE POLICY "Brands can view own education progress"
  ON brand_education_progress FOR SELECT
  TO authenticated
  USING (
    brand_id IN (
      SELECT id FROM brands WHERE contact_email = (SELECT email FROM auth.users WHERE id = auth.uid())
    )
  );

CREATE POLICY "Brand team can create progress records"
  ON brand_education_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = completed_by_user_id);

-- RLS Policies for branded_pov_submissions

CREATE POLICY "Brands can view own submissions"
  ON branded_pov_submissions FOR SELECT
  TO authenticated
  USING (
    brand_id IN (
      SELECT id FROM brands WHERE contact_email = (SELECT email FROM auth.users WHERE id = auth.uid())
    ) OR
    auth.uid() = creator_id
  );

CREATE POLICY "Brands and creators can create submissions"
  ON branded_pov_submissions FOR INSERT
  TO authenticated
  WITH CHECK (
    brand_id IN (
      SELECT id FROM brands WHERE contact_email = (SELECT email FROM auth.users WHERE id = auth.uid())
    ) OR
    auth.uid() = creator_id
  );

CREATE POLICY "Brands and creators can update submissions"
  ON branded_pov_submissions FOR UPDATE
  TO authenticated
  USING (
    brand_id IN (
      SELECT id FROM brands WHERE contact_email = (SELECT email FROM auth.users WHERE id = auth.uid())
    ) OR
    auth.uid() = creator_id
  )
  WITH CHECK (
    brand_id IN (
      SELECT id FROM brands WHERE contact_email = (SELECT email FROM auth.users WHERE id = auth.uid())
    ) OR
    auth.uid() = creator_id
  );

-- RLS Policies for pov_ai_authenticity_scan

CREATE POLICY "Anyone can view AI scan results for their submissions"
  ON pov_ai_authenticity_scan FOR SELECT
  TO authenticated
  USING (
    submission_id IN (
      SELECT id FROM branded_pov_submissions WHERE creator_id = auth.uid()
    )
  );

-- RLS Policies for pov_clique_testing

CREATE POLICY "Clique members can view testing assignments"
  ON pov_clique_testing FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for clique_pov_feedback

CREATE POLICY "Reviewers can view own feedback"
  ON clique_pov_feedback FOR SELECT
  TO authenticated
  USING (auth.uid() = reviewer_id);

CREATE POLICY "Clique members can provide feedback"
  ON clique_pov_feedback FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = reviewer_id);

-- RLS Policies for pov_ambassador_review

CREATE POLICY "Ambassadors can view own reviews"
  ON pov_ambassador_review FOR SELECT
  TO authenticated
  USING (auth.uid() = ambassador_id);

CREATE POLICY "Ambassadors can create reviews"
  ON pov_ambassador_review FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = ambassador_id);

-- RLS Policies for pov_council_review

CREATE POLICY "Council members can view reviews"
  ON pov_council_review FOR SELECT
  TO authenticated
  USING (auth.uid() = ANY(council_members));

-- RLS Policies for brand_pov_playbook_examples

CREATE POLICY "Anyone can view playbook examples"
  ON brand_pov_playbook_examples FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for brand_attribution_templates

CREATE POLICY "Anyone can view attribution templates"
  ON brand_attribution_templates FOR SELECT
  TO authenticated
  USING (is_active = true);

-- Create Indexes

CREATE INDEX IF NOT EXISTS idx_education_modules_type ON brand_education_modules(module_type);
CREATE INDEX IF NOT EXISTS idx_education_modules_sequence ON brand_education_modules(order_sequence);

CREATE INDEX IF NOT EXISTS idx_education_progress_brand ON brand_education_progress(brand_id);
CREATE INDEX IF NOT EXISTS idx_education_progress_module ON brand_education_progress(module_id);
CREATE INDEX IF NOT EXISTS idx_education_progress_completed ON brand_education_progress(completed_at);

CREATE INDEX IF NOT EXISTS idx_pov_submissions_brand ON branded_pov_submissions(brand_id);
CREATE INDEX IF NOT EXISTS idx_pov_submissions_creator ON branded_pov_submissions(creator_id);
CREATE INDEX IF NOT EXISTS idx_pov_submissions_status ON branded_pov_submissions(submission_status);
CREATE INDEX IF NOT EXISTS idx_pov_submissions_stage ON branded_pov_submissions(current_review_stage);

CREATE INDEX IF NOT EXISTS idx_ai_scan_submission ON pov_ai_authenticity_scan(submission_id);
CREATE INDEX IF NOT EXISTS idx_ai_scan_recommendation ON pov_ai_authenticity_scan(recommendation);

CREATE INDEX IF NOT EXISTS idx_clique_testing_submission ON pov_clique_testing(submission_id);
CREATE INDEX IF NOT EXISTS idx_clique_testing_clique ON pov_clique_testing(test_clique_id);
CREATE INDEX IF NOT EXISTS idx_clique_testing_verdict ON pov_clique_testing(overall_verdict);

CREATE INDEX IF NOT EXISTS idx_clique_feedback_testing ON clique_pov_feedback(clique_testing_id);
CREATE INDEX IF NOT EXISTS idx_clique_feedback_reviewer ON clique_pov_feedback(reviewer_id);
CREATE INDEX IF NOT EXISTS idx_clique_feedback_vote ON clique_pov_feedback(vote);

CREATE INDEX IF NOT EXISTS idx_ambassador_review_submission ON pov_ambassador_review(submission_id);
CREATE INDEX IF NOT EXISTS idx_ambassador_review_ambassador ON pov_ambassador_review(ambassador_id);
CREATE INDEX IF NOT EXISTS idx_ambassador_review_status ON pov_ambassador_review(endorsement_status);

CREATE INDEX IF NOT EXISTS idx_council_review_submission ON pov_council_review(submission_id);
CREATE INDEX IF NOT EXISTS idx_council_review_verdict ON pov_council_review(final_verdict);

CREATE INDEX IF NOT EXISTS idx_playbook_culture ON brand_pov_playbook_examples(culture_featured);
CREATE INDEX IF NOT EXISTS idx_playbook_featured ON brand_pov_playbook_examples(is_featured);

CREATE INDEX IF NOT EXISTS idx_attribution_context ON brand_attribution_templates(context_type);
CREATE INDEX IF NOT EXISTS idx_attribution_active ON brand_attribution_templates(is_active);
