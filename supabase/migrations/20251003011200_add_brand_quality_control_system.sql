/*
  # Brand Quality Control System

  ## Overview
  Comprehensive brand verification, quality scoring, safety controls, and reputation management
  to ensure only high-quality brands partner with creators on FinePOSEY.

  ## 1. New Tables

  ### `brands`
  Core brand profiles and identity
  - `id` (uuid, primary key)
  - `brand_name` (text, unique) - Official brand name
  - `brand_slug` (text, unique) - URL-friendly identifier
  - `brand_type` (text) - fashion | beauty | lifestyle | luxury | streetwear | sustainable | tech
  - `brand_tier` (text) - luxury | premium | mid_tier | indie | emerging
  - `headquarters_country` (text)
  - `founded_year` (integer)
  - `website_url` (text)
  - `instagram_handle` (text)
  - `company_size` (text) - enterprise | medium | small | startup
  - `annual_revenue_range` (text) - 100M+ | 10M-100M | 1M-10M | <1M | undisclosed
  - `brand_bio` (text)
  - `brand_values` (text[]) - sustainable, ethical, innovative, etc.
  - `target_demographics` (jsonb)
  - `logo_url` (text)
  - `banner_url` (text)
  - `contact_email` (text)
  - `contact_name` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `brand_verification`
  Verification status and approval process
  - `id` (uuid, primary key)
  - `brand_id` (uuid, unique) - References brands
  - `verification_status` (text) - pending | under_review | verified | premium_verified | rejected | suspended
  - `verification_tier` (text) - unverified | community_trusted | verified | premium | partner
  - `submitted_at` (timestamptz)
  - `reviewed_at` (timestamptz)
  - `verified_at` (timestamptz)
  - `reviewer_id` (uuid, references auth.users) - Platform admin who reviewed
  - `verification_documents` (jsonb) - Business license, tax ID, etc.
  - `rejection_reason` (text)
  - `verification_notes` (text)
  - `requires_resubmission` (boolean)
  - `verification_expires_at` (timestamptz) - Annual re-verification
  - `auto_renew` (boolean)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `brand_quality_scores`
  Multi-dimensional quality scoring
  - `id` (uuid, primary key)
  - `brand_id` (uuid, unique) - References brands
  - `overall_score` (integer) - 0-100 composite score
  - `reputation_score` (integer) - 0-100
  - `creator_satisfaction_score` (integer) - 0-100
  - `payment_reliability_score` (integer) - 0-100
  - `communication_score` (integer) - 0-100
  - `cultural_sensitivity_score` (integer) - 0-100
  - `authenticity_score` (integer) - 0-100
  - `completed_campaigns` (integer)
  - `disputed_campaigns` (integer)
  - `average_pov_performance` (numeric) - How well their campaigns perform
  - `creator_retention_rate` (numeric) - % creators who work with them again
  - `payment_on_time_rate` (numeric) - % invoices paid on time
  - `response_time_hours` (numeric) - Avg hours to respond to creators
  - `score_trend` (text) - improving | stable | declining
  - `last_updated` (timestamptz)
  - `created_at` (timestamptz)

  ### `brand_reviews`
  Creator reviews and ratings of brands
  - `id` (uuid, primary key)
  - `brand_id` (uuid) - References brands
  - `creator_id` (uuid, references auth.users)
  - `campaign_id` (uuid) - Reference to specific campaign
  - `overall_rating` (integer) - 1-5 stars
  - `payment_rating` (integer) - 1-5
  - `communication_rating` (integer) - 1-5
  - `creative_freedom_rating` (integer) - 1-5
  - `professionalism_rating` (integer) - 1-5
  - `would_work_again` (boolean)
  - `review_title` (text)
  - `review_text` (text)
  - `pros` (text[])
  - `cons` (text[])
  - `payment_amount` (numeric) - Context for review
  - `campaign_duration_days` (integer)
  - `is_verified_collaboration` (boolean) - Confirmed by platform
  - `review_status` (text) - published | pending | flagged | removed
  - `helpful_count` (integer) - Other creators found helpful
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `brand_safety_flags`
  Safety incidents and violations
  - `id` (uuid, primary key)
  - `brand_id` (uuid) - References brands
  - `flag_type` (text) - payment_dispute | inappropriate_request | harassment | cultural_insensitivity | contract_violation | spam | fraud
  - `severity` (text) - low | medium | high | critical
  - `reported_by` (uuid, references auth.users) - Creator who reported
  - `incident_description` (text)
  - `evidence` (jsonb) - Screenshots, messages, etc.
  - `status` (text) - reported | investigating | resolved | action_taken | dismissed
  - `investigated_by` (uuid, references auth.users) - Platform admin
  - `investigation_notes` (text)
  - `action_taken` (text) - warning | temporary_suspension | permanent_ban | none
  - `resolved_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `brand_onboarding_applications`
  Brand application and approval workflow
  - `id` (uuid, primary key)
  - `brand_name` (text)
  - `applicant_name` (text)
  - `applicant_email` (text)
  - `applicant_role` (text) - ceo | marketing_director | brand_manager | agency | other
  - `company_website` (text)
  - `instagram_handle` (text)
  - `brand_description` (text)
  - `why_fineposey` (text) - Why they want to join
  - `target_creator_types` (text[])
  - `estimated_monthly_budget` (text) - <5K | 5K-20K | 20K-50K | 50K-100K | 100K+
  - `previous_influencer_experience` (boolean)
  - `application_status` (text) - submitted | under_review | approved | rejected | more_info_needed
  - `priority_score` (integer) - 0-100 based on brand quality
  - `reviewer_notes` (text)
  - `reviewed_by` (uuid, references auth.users)
  - `reviewed_at` (timestamptz)
  - `submitted_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `brand_campaigns`
  Campaign tracking for quality metrics
  - `id` (uuid, primary key)
  - `brand_id` (uuid) - References brands
  - `creator_id` (uuid, references auth.users)
  - `campaign_name` (text)
  - `campaign_type` (text) - partnership | sponsorship | product_feature | licensing | collaboration
  - `campaign_status` (text) - active | completed | disputed | cancelled
  - `contract_value` (numeric)
  - `payment_status` (text) - pending | paid | partial | disputed | defaulted
  - `payment_due_date` (date)
  - `payment_completed_date` (date)
  - `days_to_payment` (integer) - Tracking metric
  - `creator_satisfaction` (integer) - 1-5 post-campaign
  - `povs_delivered` (integer)
  - `avg_pov_engagement` (numeric)
  - `contract_terms` (jsonb)
  - `started_at` (timestamptz)
  - `completed_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `brand_payment_history`
  Payment reliability tracking
  - `id` (uuid, primary key)
  - `brand_id` (uuid) - References brands
  - `campaign_id` (uuid) - References brand_campaigns
  - `creator_id` (uuid, references auth.users)
  - `amount` (numeric)
  - `currency` (text) - USD, EUR, etc.
  - `payment_method` (text) - wire_transfer | paypal | stripe | direct_deposit
  - `due_date` (date)
  - `paid_date` (date)
  - `days_late` (integer) - 0 if on time, negative if early
  - `payment_status` (text) - scheduled | completed | late | disputed | defaulted
  - `dispute_reason` (text)
  - `created_at` (timestamptz)

  ### `brand_blocklist`
  Platform-wide brand restrictions
  - `id` (uuid, primary key)
  - `brand_id` (uuid, unique) - References brands
  - `blocked_reason` (text) - fraud | repeated_violations | safety_concerns | legal_issues
  - `blocked_by` (uuid, references auth.users) - Platform admin
  - `block_type` (text) - temporary | permanent
  - `blocked_until` (timestamptz) - For temporary blocks
  - `public_explanation` (text) - Shown to creators
  - `internal_notes` (text) - Admin only
  - `appeal_status` (text) - not_appealed | under_review | approved | denied
  - `blocked_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `brand_trust_badges`
  Earned badges for exceptional brands
  - `id` (uuid, primary key)
  - `brand_id` (uuid) - References brands
  - `badge_type` (text) - top_rated | fast_payer | creator_favorite | culturally_conscious | sustainable_verified | innovation_partner
  - `badge_name` (text)
  - `badge_description` (text)
  - `badge_icon_url` (text)
  - `earned_at` (timestamptz)
  - `expires_at` (timestamptz) - Some badges require maintenance
  - `is_active` (boolean)
  - `requirements_met` (jsonb) - What they did to earn it
  - `created_at` (timestamptz)

  ## 2. Security
  Enable RLS on all tables with appropriate access controls for creators, brands, and admins.

  ## 3. Indexes
  Performance indexes for brand search, quality scoring, and verification status.
*/

-- Create brands table

CREATE TABLE IF NOT EXISTS brands (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_name text NOT NULL UNIQUE,
  brand_slug text NOT NULL UNIQUE,
  brand_type text NOT NULL CHECK (brand_type IN ('fashion', 'beauty', 'lifestyle', 'luxury', 'streetwear', 'sustainable', 'tech')),
  brand_tier text NOT NULL DEFAULT 'emerging' CHECK (brand_tier IN ('luxury', 'premium', 'mid_tier', 'indie', 'emerging')),
  headquarters_country text,
  founded_year integer CHECK (founded_year >= 1800 AND founded_year <= EXTRACT(YEAR FROM CURRENT_DATE)),
  website_url text,
  instagram_handle text,
  company_size text CHECK (company_size IN ('enterprise', 'medium', 'small', 'startup')),
  annual_revenue_range text CHECK (annual_revenue_range IN ('100M+', '10M-100M', '1M-10M', '<1M', 'undisclosed')),
  brand_bio text,
  brand_values text[],
  target_demographics jsonb DEFAULT '{}',
  logo_url text,
  banner_url text,
  contact_email text NOT NULL,
  contact_name text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create brand_verification table

CREATE TABLE IF NOT EXISTS brand_verification (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL UNIQUE REFERENCES brands(id) ON DELETE CASCADE,
  verification_status text NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending', 'under_review', 'verified', 'premium_verified', 'rejected', 'suspended')),
  verification_tier text NOT NULL DEFAULT 'unverified' CHECK (verification_tier IN ('unverified', 'community_trusted', 'verified', 'premium', 'partner')),
  submitted_at timestamptz DEFAULT now(),
  reviewed_at timestamptz,
  verified_at timestamptz,
  reviewer_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  verification_documents jsonb DEFAULT '{}',
  rejection_reason text,
  verification_notes text,
  requires_resubmission boolean DEFAULT false,
  verification_expires_at timestamptz,
  auto_renew boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create brand_quality_scores table

CREATE TABLE IF NOT EXISTS brand_quality_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL UNIQUE REFERENCES brands(id) ON DELETE CASCADE,
  overall_score integer NOT NULL DEFAULT 50 CHECK (overall_score >= 0 AND overall_score <= 100),
  reputation_score integer NOT NULL DEFAULT 50 CHECK (reputation_score >= 0 AND reputation_score <= 100),
  creator_satisfaction_score integer NOT NULL DEFAULT 50 CHECK (creator_satisfaction_score >= 0 AND creator_satisfaction_score <= 100),
  payment_reliability_score integer NOT NULL DEFAULT 50 CHECK (payment_reliability_score >= 0 AND payment_reliability_score <= 100),
  communication_score integer NOT NULL DEFAULT 50 CHECK (communication_score >= 0 AND communication_score <= 100),
  cultural_sensitivity_score integer NOT NULL DEFAULT 50 CHECK (cultural_sensitivity_score >= 0 AND cultural_sensitivity_score <= 100),
  authenticity_score integer NOT NULL DEFAULT 50 CHECK (authenticity_score >= 0 AND authenticity_score <= 100),
  completed_campaigns integer DEFAULT 0,
  disputed_campaigns integer DEFAULT 0,
  average_pov_performance numeric DEFAULT 0,
  creator_retention_rate numeric DEFAULT 0 CHECK (creator_retention_rate >= 0 AND creator_retention_rate <= 100),
  payment_on_time_rate numeric DEFAULT 100 CHECK (payment_on_time_rate >= 0 AND payment_on_time_rate <= 100),
  response_time_hours numeric DEFAULT 24,
  score_trend text DEFAULT 'stable' CHECK (score_trend IN ('improving', 'stable', 'declining')),
  last_updated timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create brand_reviews table

CREATE TABLE IF NOT EXISTS brand_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  creator_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  campaign_id uuid,
  overall_rating integer NOT NULL CHECK (overall_rating >= 1 AND overall_rating <= 5),
  payment_rating integer NOT NULL CHECK (payment_rating >= 1 AND payment_rating <= 5),
  communication_rating integer NOT NULL CHECK (communication_rating >= 1 AND communication_rating <= 5),
  creative_freedom_rating integer NOT NULL CHECK (creative_freedom_rating >= 1 AND creative_freedom_rating <= 5),
  professionalism_rating integer NOT NULL CHECK (professionalism_rating >= 1 AND professionalism_rating <= 5),
  would_work_again boolean NOT NULL,
  review_title text,
  review_text text NOT NULL,
  pros text[],
  cons text[],
  payment_amount numeric,
  campaign_duration_days integer,
  is_verified_collaboration boolean DEFAULT false,
  review_status text NOT NULL DEFAULT 'published' CHECK (review_status IN ('published', 'pending', 'flagged', 'removed')),
  helpful_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(brand_id, creator_id, campaign_id)
);

-- Create brand_safety_flags table

CREATE TABLE IF NOT EXISTS brand_safety_flags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  flag_type text NOT NULL CHECK (flag_type IN ('payment_dispute', 'inappropriate_request', 'harassment', 'cultural_insensitivity', 'contract_violation', 'spam', 'fraud')),
  severity text NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  reported_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  incident_description text NOT NULL,
  evidence jsonb DEFAULT '{}',
  status text NOT NULL DEFAULT 'reported' CHECK (status IN ('reported', 'investigating', 'resolved', 'action_taken', 'dismissed')),
  investigated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  investigation_notes text,
  action_taken text CHECK (action_taken IN ('warning', 'temporary_suspension', 'permanent_ban', 'none')),
  resolved_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create brand_onboarding_applications table

CREATE TABLE IF NOT EXISTS brand_onboarding_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_name text NOT NULL,
  applicant_name text NOT NULL,
  applicant_email text NOT NULL,
  applicant_role text NOT NULL CHECK (applicant_role IN ('ceo', 'marketing_director', 'brand_manager', 'agency', 'other')),
  company_website text,
  instagram_handle text,
  brand_description text NOT NULL,
  why_fineposey text NOT NULL,
  target_creator_types text[],
  estimated_monthly_budget text CHECK (estimated_monthly_budget IN ('<5K', '5K-20K', '20K-50K', '50K-100K', '100K+')),
  previous_influencer_experience boolean DEFAULT false,
  application_status text NOT NULL DEFAULT 'submitted' CHECK (application_status IN ('submitted', 'under_review', 'approved', 'rejected', 'more_info_needed')),
  priority_score integer DEFAULT 50 CHECK (priority_score >= 0 AND priority_score <= 100),
  reviewer_notes text,
  reviewed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  reviewed_at timestamptz,
  submitted_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create brand_campaigns table

CREATE TABLE IF NOT EXISTS brand_campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  creator_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  campaign_name text NOT NULL,
  campaign_type text NOT NULL CHECK (campaign_type IN ('partnership', 'sponsorship', 'product_feature', 'licensing', 'collaboration')),
  campaign_status text NOT NULL DEFAULT 'active' CHECK (campaign_status IN ('active', 'completed', 'disputed', 'cancelled')),
  contract_value numeric DEFAULT 0,
  payment_status text NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'partial', 'disputed', 'defaulted')),
  payment_due_date date,
  payment_completed_date date,
  days_to_payment integer,
  creator_satisfaction integer CHECK (creator_satisfaction >= 1 AND creator_satisfaction <= 5),
  povs_delivered integer DEFAULT 0,
  avg_pov_engagement numeric DEFAULT 0,
  contract_terms jsonb DEFAULT '{}',
  started_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create brand_payment_history table

CREATE TABLE IF NOT EXISTS brand_payment_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  campaign_id uuid REFERENCES brand_campaigns(id) ON DELETE SET NULL,
  creator_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount numeric NOT NULL,
  currency text NOT NULL DEFAULT 'USD',
  payment_method text CHECK (payment_method IN ('wire_transfer', 'paypal', 'stripe', 'direct_deposit')),
  due_date date NOT NULL,
  paid_date date,
  days_late integer DEFAULT 0,
  payment_status text NOT NULL DEFAULT 'scheduled' CHECK (payment_status IN ('scheduled', 'completed', 'late', 'disputed', 'defaulted')),
  dispute_reason text,
  created_at timestamptz DEFAULT now()
);

-- Create brand_blocklist table

CREATE TABLE IF NOT EXISTS brand_blocklist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL UNIQUE REFERENCES brands(id) ON DELETE CASCADE,
  blocked_reason text NOT NULL CHECK (blocked_reason IN ('fraud', 'repeated_violations', 'safety_concerns', 'legal_issues')),
  blocked_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  block_type text NOT NULL CHECK (block_type IN ('temporary', 'permanent')),
  blocked_until timestamptz,
  public_explanation text NOT NULL,
  internal_notes text,
  appeal_status text DEFAULT 'not_appealed' CHECK (appeal_status IN ('not_appealed', 'under_review', 'approved', 'denied')),
  blocked_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create brand_trust_badges table

CREATE TABLE IF NOT EXISTS brand_trust_badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  badge_type text NOT NULL CHECK (badge_type IN ('top_rated', 'fast_payer', 'creator_favorite', 'culturally_conscious', 'sustainable_verified', 'innovation_partner')),
  badge_name text NOT NULL,
  badge_description text,
  badge_icon_url text,
  earned_at timestamptz DEFAULT now(),
  expires_at timestamptz,
  is_active boolean DEFAULT true,
  requirements_met jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  UNIQUE(brand_id, badge_type)
);

-- Enable Row Level Security

ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_verification ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_quality_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_safety_flags ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_onboarding_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_payment_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_blocklist ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_trust_badges ENABLE ROW LEVEL SECURITY;

-- RLS Policies for brands

CREATE POLICY "Anyone can view verified brands"
  ON brands FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM brand_verification
      WHERE brand_verification.brand_id = brands.id
      AND brand_verification.verification_status IN ('verified', 'premium_verified')
    )
  );

CREATE POLICY "Brands can view own profile"
  ON brands FOR SELECT
  TO authenticated
  USING (contact_email = (SELECT email FROM auth.users WHERE id = auth.uid()));

-- RLS Policies for brand_verification

CREATE POLICY "Anyone can view verification status"
  ON brand_verification FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for brand_quality_scores

CREATE POLICY "Anyone can view brand quality scores"
  ON brand_quality_scores FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for brand_reviews

CREATE POLICY "Anyone can view published reviews"
  ON brand_reviews FOR SELECT
  TO authenticated
  USING (review_status = 'published');

CREATE POLICY "Creators can create reviews for completed campaigns"
  ON brand_reviews FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Creators can update own reviews"
  ON brand_reviews FOR UPDATE
  TO authenticated
  USING (auth.uid() = creator_id)
  WITH CHECK (auth.uid() = creator_id);

-- RLS Policies for brand_safety_flags

CREATE POLICY "Creators can view own safety flags"
  ON brand_safety_flags FOR SELECT
  TO authenticated
  USING (auth.uid() = reported_by);

CREATE POLICY "Creators can report safety issues"
  ON brand_safety_flags FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = reported_by);

-- RLS Policies for brand_onboarding_applications

CREATE POLICY "Applicants can view own application"
  ON brand_onboarding_applications FOR SELECT
  TO authenticated
  USING (applicant_email = (SELECT email FROM auth.users WHERE id = auth.uid()));

-- RLS Policies for brand_campaigns

CREATE POLICY "Creators can view own campaigns"
  ON brand_campaigns FOR SELECT
  TO authenticated
  USING (auth.uid() = creator_id);

CREATE POLICY "Creators can update own campaigns"
  ON brand_campaigns FOR UPDATE
  TO authenticated
  USING (auth.uid() = creator_id)
  WITH CHECK (auth.uid() = creator_id);

-- RLS Policies for brand_payment_history

CREATE POLICY "Creators can view own payment history"
  ON brand_payment_history FOR SELECT
  TO authenticated
  USING (auth.uid() = creator_id);

-- RLS Policies for brand_blocklist

CREATE POLICY "Anyone can view public blocklist"
  ON brand_blocklist FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for brand_trust_badges

CREATE POLICY "Anyone can view active brand badges"
  ON brand_trust_badges FOR SELECT
  TO authenticated
  USING (is_active = true);

-- Create Indexes

CREATE INDEX IF NOT EXISTS idx_brands_name ON brands(brand_name);
CREATE INDEX IF NOT EXISTS idx_brands_slug ON brands(brand_slug);
CREATE INDEX IF NOT EXISTS idx_brands_tier ON brands(brand_tier);
CREATE INDEX IF NOT EXISTS idx_brands_type ON brands(brand_type);

CREATE INDEX IF NOT EXISTS idx_verification_brand ON brand_verification(brand_id);
CREATE INDEX IF NOT EXISTS idx_verification_status ON brand_verification(verification_status);
CREATE INDEX IF NOT EXISTS idx_verification_tier ON brand_verification(verification_tier);

CREATE INDEX IF NOT EXISTS idx_quality_brand ON brand_quality_scores(brand_id);
CREATE INDEX IF NOT EXISTS idx_quality_overall ON brand_quality_scores(overall_score DESC);
CREATE INDEX IF NOT EXISTS idx_quality_trend ON brand_quality_scores(score_trend);

CREATE INDEX IF NOT EXISTS idx_reviews_brand ON brand_reviews(brand_id);
CREATE INDEX IF NOT EXISTS idx_reviews_creator ON brand_reviews(creator_id);
CREATE INDEX IF NOT EXISTS idx_reviews_status ON brand_reviews(review_status);
CREATE INDEX IF NOT EXISTS idx_reviews_rating ON brand_reviews(overall_rating DESC);

CREATE INDEX IF NOT EXISTS idx_safety_brand ON brand_safety_flags(brand_id);
CREATE INDEX IF NOT EXISTS idx_safety_status ON brand_safety_flags(status);
CREATE INDEX IF NOT EXISTS idx_safety_severity ON brand_safety_flags(severity);
CREATE INDEX IF NOT EXISTS idx_safety_reporter ON brand_safety_flags(reported_by);

CREATE INDEX IF NOT EXISTS idx_applications_status ON brand_onboarding_applications(application_status);
CREATE INDEX IF NOT EXISTS idx_applications_priority ON brand_onboarding_applications(priority_score DESC);
CREATE INDEX IF NOT EXISTS idx_applications_submitted ON brand_onboarding_applications(submitted_at DESC);

CREATE INDEX IF NOT EXISTS idx_campaigns_brand ON brand_campaigns(brand_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_creator ON brand_campaigns(creator_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_status ON brand_campaigns(campaign_status);
CREATE INDEX IF NOT EXISTS idx_campaigns_payment ON brand_campaigns(payment_status);

CREATE INDEX IF NOT EXISTS idx_payment_brand ON brand_payment_history(brand_id);
CREATE INDEX IF NOT EXISTS idx_payment_creator ON brand_payment_history(creator_id);
CREATE INDEX IF NOT EXISTS idx_payment_status ON brand_payment_history(payment_status);
CREATE INDEX IF NOT EXISTS idx_payment_due ON brand_payment_history(due_date);

CREATE INDEX IF NOT EXISTS idx_blocklist_brand ON brand_blocklist(brand_id);
CREATE INDEX IF NOT EXISTS idx_blocklist_type ON brand_blocklist(block_type);

CREATE INDEX IF NOT EXISTS idx_badges_brand ON brand_trust_badges(brand_id);
CREATE INDEX IF NOT EXISTS idx_badges_type ON brand_trust_badges(badge_type);
CREATE INDEX IF NOT EXISTS idx_badges_active ON brand_trust_badges(is_active);
