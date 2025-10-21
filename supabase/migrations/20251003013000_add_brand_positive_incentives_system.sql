/*
  # Brand Positive Incentives & Trust System

  ## Overview
  Reward system for brands that engage authentically with cultural content, including
  authenticity badges, TasteRank boost, public trust dashboards, and success metrics.

  ## 1. New Tables

  ### `brand_authenticity_badges`
  Earned badges for authentic brand engagement
  - `id` (uuid, primary key)
  - `brand_id` (uuid, references brands)
  - `badge_type` (text) - culturally_endorsed | clique_approved | ambassador_certified | community_favorite | trust_verified | ethical_partner
  - `badge_name` (text)
  - `badge_description` (text)
  - `earned_at` (timestamptz)
  - `earned_criteria` (jsonb) - What was achieved to earn it
  - `endorser_id` (uuid, references auth.users) - Ambassador or validator
  - `endorser_type` (text) - ambassador | clique | community | platform
  - `validation_score` (integer) - Score that qualified for badge (0-100)
  - `expires_at` (timestamptz) - Some badges require renewal
  - `is_public` (boolean) - Visible on brand profile
  - `is_active` (boolean)
  - `created_at` (timestamptz)

  ### `brand_trust_scores`
  Public-facing trust and authenticity scores
  - `id` (uuid, primary key)
  - `brand_id` (uuid, references brands, unique)
  - `overall_trust_score` (integer) - 0-100 composite
  - `authenticity_score` (integer) - 0-100
  - `community_approval_rate` (numeric) - % approved by community
  - `cultural_alignment_score` (integer) - 0-100 from TasteGraph
  - `attribution_compliance_rate` (numeric) - % campaigns with proper attribution
  - `creator_partnership_score` (integer) - 0-100
  - `transparency_score` (integer) - 0-100
  - `ethical_practices_score` (integer) - 0-100
  - `campaigns_validated` (integer) - Total validated campaigns
  - `campaigns_flagged` (integer) - Total flagged campaigns
  - `tone_deaf_rate` (numeric) - % flagged as tone-deaf
  - `average_validation_score` (numeric) - Avg score across all validations
  - `trust_trend` (text) - improving | stable | declining
  - `last_updated` (timestamptz)
  - `created_at` (timestamptz)

  ### `tastegraph_brand_alignment`
  Maps brand campaigns to cultural trends vs forced insertions
  - `id` (uuid, primary key)
  - `brand_id` (uuid, references brands)
  - `campaign_id` (uuid)
  - `submission_id` (uuid, references branded_pov_submissions)
  - `cultural_trend_id` (text) - Trend being referenced
  - `alignment_type` (text) - organic | opportunistic | forced | authentic | collaborative
  - `alignment_score` (integer) - 0-100
  - `trend_velocity` (numeric) - How fast trend is moving
  - `brand_entry_timing` (text) - early | peak | late | post_peak
  - `authenticity_indicators` (jsonb) - Signs of genuine vs forced
  - `community_origin_verified` (boolean) - Originated from community
  - `creator_collaboration_present` (boolean)
  - `local_context_respected` (boolean)
  - `commercial_vs_cultural_balance` (integer) - 0-100
  - `tastegraph_recommendation` (text) - proceed | revise | reconsider
  - `analyzed_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `algorithm_boost_eligibility`
  TasteRank boost criteria and status
  - `id` (uuid, primary key)
  - `submission_id` (uuid, references branded_pov_submissions)
  - `brand_id` (uuid, references brands)
  - `eligible_for_boost` (boolean)
  - `boost_level` (text) - none | low | medium | high | premium
  - `boost_multiplier` (numeric) - 1.0-3.0x
  - `eligibility_criteria_met` (jsonb) - Which criteria qualified
  - `authenticity_threshold_met` (boolean) - >80% score
  - `community_approval_met` (boolean) - >70% approval
  - `attribution_complete` (boolean)
  - `cultural_alignment_met` (boolean) - TasteGraph approved
  - `ambassador_endorsed` (boolean)
  - `boost_start_date` (timestamptz)
  - `boost_end_date` (timestamptz)
  - `actual_performance_lift` (numeric) - Measured improvement
  - `created_at` (timestamptz)

  ### `case_study_promotions`
  Successful brand-culture collaboration highlights
  - `id` (uuid, primary key)
  - `brand_id` (uuid, references brands)
  - `campaign_id` (uuid)
  - `title` (text)
  - `description` (text)
  - `cultural_context` (text) - Culture/region featured
  - `success_metrics` (jsonb) - Engagement, authenticity scores, etc.
  - `what_made_it_successful` (text[])
  - `creator_partnerships` (jsonb) - Featured creators
  - `community_feedback_highlights` (text[])
  - `authenticity_score_achieved` (integer)
  - `approval_rate_achieved` (numeric)
  - `attribution_approach` (text)
  - `clone_tree_lineage` (jsonb) - Transparent origin story
  - `revenue_generated` (numeric)
  - `cultural_impact_score` (integer) - 0-100
  - `featured_on_platform` (boolean)
  - `featured_date` (timestamptz)
  - `global_reach` (text[]) - Countries/regions reached
  - `case_study_url` (text)
  - `media_urls` (text[])
  - `created_at` (timestamptz)

  ### `clone_tree_brand_lineage`
  Transparent tracing of brand content to authentic creators
  - `id` (uuid, primary key)
  - `brand_submission_id` (uuid, references branded_pov_submissions)
  - `original_creator_id` (uuid, references auth.users)
  - `original_pov_id` (uuid) - Source POV that inspired
  - `collaboration_type` (text) - direct | inspired_by | licensed | partnership
  - `lineage_path` (jsonb) - Full tree from origin to brand
  - `creator_compensated` (boolean)
  - `compensation_type` (text) - royalty | upfront | revenue_share | equity
  - `compensation_amount` (numeric)
  - `attribution_visible` (boolean) - Publicly shown
  - `cultural_community_credited` (boolean)
  - `smart_contract_id` (text) - Blockchain/legal reference
  - `royalty_percentage` (numeric)
  - `license_terms` (jsonb)
  - `created_at` (timestamptz)

  ### `smart_contract_licenses`
  Licenses and royalties for brand-creator partnerships
  - `id` (uuid, primary key)
  - `contract_id` (text, unique) - Unique contract identifier
  - `brand_id` (uuid, references brands)
  - `creator_id` (uuid, references auth.users)
  - `cultural_community_id` (uuid) - If community-wide license
  - `license_type` (text) - exclusive | non_exclusive | limited | perpetual
  - `usage_rights` (text[]) - What brand can do
  - `territory` (text[]) - Geographic regions
  - `duration_months` (integer)
  - `royalty_structure` (jsonb) - Payment terms
  - `upfront_payment` (numeric)
  - `royalty_percentage` (numeric)
  - `revenue_share_percentage` (numeric)
  - `minimum_guarantee` (numeric)
  - `attribution_required` (boolean)
  - `approval_rights` (text) - creator | community | both
  - `termination_clause` (text)
  - `contract_status` (text) - draft | active | completed | terminated
  - `signed_at` (timestamptz)
  - `expires_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `brand_success_metrics`
  Comprehensive tracking of brand performance and trust
  - `id` (uuid, primary key)
  - `brand_id` (uuid, references brands, unique)
  - `measurement_date` (date)
  - `authenticity_score_avg` (numeric) - Target: >80%
  - `community_approval_rate` (numeric) - Target: >95% not flagged (<5% tone-deaf)
  - `tone_deaf_flag_rate` (numeric)
  - `tastegraph_alignment_rate` (numeric) - % campaigns aligned with trends
  - `forced_insertion_rate` (numeric) - % detected as forced
  - `creator_matchmaking_success_rate` (numeric) - Target: 90% positive feedback
  - `revenue_generated` (numeric)
  - `trust_score_impact` (integer) - Change in trust score
  - `peer_review_trust_score` (integer) - Community trust metric
  - `roi_achieved` (numeric) - Return on investment
  - `cultural_authenticity_maintained` (boolean) - ROI without compromising culture
  - `badges_earned_count` (integer)
  - `case_studies_featured` (integer)
  - `algorithm_boost_campaigns` (integer)
  - `created_at` (timestamptz)

  ### `peer_review_trust_graph`
  Community-driven trust network for brand relationships
  - `id` (uuid, primary key)
  - `brand_id` (uuid, references brands)
  - `reviewer_id` (uuid, references auth.users)
  - `trust_rating` (integer) - 1-5
  - `relationship_type` (text) - worked_with | observed | peer_feedback | community_member
  - `trust_factors` (text[]) - Why they trust/distrust
  - `authenticity_observed` (boolean)
  - `respectful_engagement` (boolean)
  - `fair_compensation` (boolean)
  - `cultural_sensitivity` (boolean)
  - `would_work_again` (boolean)
  - `would_recommend` (boolean)
  - `review_text` (text)
  - `verified_collaboration` (boolean)
  - `created_at` (timestamptz)

  ## 2. Security
  Enable RLS on all tables with appropriate access controls.

  ## 3. Indexes
  Performance indexes for trust scoring, success metrics, and brand discovery.
*/

-- Create brand_authenticity_badges table

CREATE TABLE IF NOT EXISTS brand_authenticity_badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  badge_type text NOT NULL CHECK (badge_type IN ('culturally_endorsed', 'clique_approved', 'ambassador_certified', 'community_favorite', 'trust_verified', 'ethical_partner')),
  badge_name text NOT NULL,
  badge_description text,
  earned_at timestamptz DEFAULT now(),
  earned_criteria jsonb DEFAULT '{}',
  endorser_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  endorser_type text CHECK (endorser_type IN ('ambassador', 'clique', 'community', 'platform')),
  validation_score integer CHECK (validation_score >= 0 AND validation_score <= 100),
  expires_at timestamptz,
  is_public boolean DEFAULT true,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create brand_trust_scores table

CREATE TABLE IF NOT EXISTS brand_trust_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL UNIQUE REFERENCES brands(id) ON DELETE CASCADE,
  overall_trust_score integer NOT NULL DEFAULT 50 CHECK (overall_trust_score >= 0 AND overall_trust_score <= 100),
  authenticity_score integer NOT NULL DEFAULT 50 CHECK (authenticity_score >= 0 AND authenticity_score <= 100),
  community_approval_rate numeric DEFAULT 0 CHECK (community_approval_rate >= 0 AND community_approval_rate <= 100),
  cultural_alignment_score integer NOT NULL DEFAULT 50 CHECK (cultural_alignment_score >= 0 AND cultural_alignment_score <= 100),
  attribution_compliance_rate numeric DEFAULT 0 CHECK (attribution_compliance_rate >= 0 AND attribution_compliance_rate <= 100),
  creator_partnership_score integer NOT NULL DEFAULT 50 CHECK (creator_partnership_score >= 0 AND creator_partnership_score <= 100),
  transparency_score integer NOT NULL DEFAULT 50 CHECK (transparency_score >= 0 AND transparency_score <= 100),
  ethical_practices_score integer NOT NULL DEFAULT 50 CHECK (ethical_practices_score >= 0 AND ethical_practices_score <= 100),
  campaigns_validated integer DEFAULT 0,
  campaigns_flagged integer DEFAULT 0,
  tone_deaf_rate numeric DEFAULT 0 CHECK (tone_deaf_rate >= 0 AND tone_deaf_rate <= 100),
  average_validation_score numeric DEFAULT 0,
  trust_trend text DEFAULT 'stable' CHECK (trust_trend IN ('improving', 'stable', 'declining')),
  last_updated timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create tastegraph_brand_alignment table

CREATE TABLE IF NOT EXISTS tastegraph_brand_alignment (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  campaign_id uuid,
  submission_id uuid REFERENCES branded_pov_submissions(id) ON DELETE CASCADE,
  cultural_trend_id text NOT NULL,
  alignment_type text NOT NULL CHECK (alignment_type IN ('organic', 'opportunistic', 'forced', 'authentic', 'collaborative')),
  alignment_score integer NOT NULL CHECK (alignment_score >= 0 AND alignment_score <= 100),
  trend_velocity numeric DEFAULT 0,
  brand_entry_timing text CHECK (brand_entry_timing IN ('early', 'peak', 'late', 'post_peak')),
  authenticity_indicators jsonb DEFAULT '{}',
  community_origin_verified boolean DEFAULT false,
  creator_collaboration_present boolean DEFAULT false,
  local_context_respected boolean DEFAULT false,
  commercial_vs_cultural_balance integer CHECK (commercial_vs_cultural_balance >= 0 AND commercial_vs_cultural_balance <= 100),
  tastegraph_recommendation text NOT NULL CHECK (tastegraph_recommendation IN ('proceed', 'revise', 'reconsider')),
  analyzed_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create algorithm_boost_eligibility table

CREATE TABLE IF NOT EXISTS algorithm_boost_eligibility (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL REFERENCES branded_pov_submissions(id) ON DELETE CASCADE,
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  eligible_for_boost boolean DEFAULT false,
  boost_level text NOT NULL DEFAULT 'none' CHECK (boost_level IN ('none', 'low', 'medium', 'high', 'premium')),
  boost_multiplier numeric DEFAULT 1.0 CHECK (boost_multiplier >= 1.0 AND boost_multiplier <= 3.0),
  eligibility_criteria_met jsonb DEFAULT '{}',
  authenticity_threshold_met boolean DEFAULT false,
  community_approval_met boolean DEFAULT false,
  attribution_complete boolean DEFAULT false,
  cultural_alignment_met boolean DEFAULT false,
  ambassador_endorsed boolean DEFAULT false,
  boost_start_date timestamptz,
  boost_end_date timestamptz,
  actual_performance_lift numeric,
  created_at timestamptz DEFAULT now()
);

-- Create case_study_promotions table

CREATE TABLE IF NOT EXISTS case_study_promotions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  campaign_id uuid,
  title text NOT NULL,
  description text NOT NULL,
  cultural_context text NOT NULL,
  success_metrics jsonb DEFAULT '{}',
  what_made_it_successful text[],
  creator_partnerships jsonb DEFAULT '{}',
  community_feedback_highlights text[],
  authenticity_score_achieved integer CHECK (authenticity_score_achieved >= 0 AND authenticity_score_achieved <= 100),
  approval_rate_achieved numeric CHECK (approval_rate_achieved >= 0 AND approval_rate_achieved <= 100),
  attribution_approach text,
  clone_tree_lineage jsonb DEFAULT '{}',
  revenue_generated numeric,
  cultural_impact_score integer CHECK (cultural_impact_score >= 0 AND cultural_impact_score <= 100),
  featured_on_platform boolean DEFAULT false,
  featured_date timestamptz,
  global_reach text[],
  case_study_url text,
  media_urls text[],
  created_at timestamptz DEFAULT now()
);

-- Create clone_tree_brand_lineage table

CREATE TABLE IF NOT EXISTS clone_tree_brand_lineage (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_submission_id uuid NOT NULL REFERENCES branded_pov_submissions(id) ON DELETE CASCADE,
  original_creator_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  original_pov_id uuid,
  collaboration_type text NOT NULL CHECK (collaboration_type IN ('direct', 'inspired_by', 'licensed', 'partnership')),
  lineage_path jsonb DEFAULT '{}',
  creator_compensated boolean DEFAULT false,
  compensation_type text CHECK (compensation_type IN ('royalty', 'upfront', 'revenue_share', 'equity')),
  compensation_amount numeric,
  attribution_visible boolean DEFAULT true,
  cultural_community_credited boolean DEFAULT false,
  smart_contract_id text,
  royalty_percentage numeric,
  license_terms jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Create smart_contract_licenses table

CREATE TABLE IF NOT EXISTS smart_contract_licenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id text NOT NULL UNIQUE,
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  creator_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  cultural_community_id uuid,
  license_type text NOT NULL CHECK (license_type IN ('exclusive', 'non_exclusive', 'limited', 'perpetual')),
  usage_rights text[],
  territory text[],
  duration_months integer,
  royalty_structure jsonb DEFAULT '{}',
  upfront_payment numeric,
  royalty_percentage numeric,
  revenue_share_percentage numeric,
  minimum_guarantee numeric,
  attribution_required boolean DEFAULT true,
  approval_rights text CHECK (approval_rights IN ('creator', 'community', 'both')),
  termination_clause text,
  contract_status text NOT NULL DEFAULT 'draft' CHECK (contract_status IN ('draft', 'active', 'completed', 'terminated')),
  signed_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create brand_success_metrics table

CREATE TABLE IF NOT EXISTS brand_success_metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  measurement_date date NOT NULL DEFAULT CURRENT_DATE,
  authenticity_score_avg numeric DEFAULT 0,
  community_approval_rate numeric DEFAULT 0,
  tone_deaf_flag_rate numeric DEFAULT 0,
  tastegraph_alignment_rate numeric DEFAULT 0,
  forced_insertion_rate numeric DEFAULT 0,
  creator_matchmaking_success_rate numeric DEFAULT 0,
  revenue_generated numeric DEFAULT 0,
  trust_score_impact integer DEFAULT 0,
  peer_review_trust_score integer DEFAULT 50,
  roi_achieved numeric DEFAULT 0,
  cultural_authenticity_maintained boolean DEFAULT true,
  badges_earned_count integer DEFAULT 0,
  case_studies_featured integer DEFAULT 0,
  algorithm_boost_campaigns integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(brand_id, measurement_date)
);

-- Create peer_review_trust_graph table

CREATE TABLE IF NOT EXISTS peer_review_trust_graph (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  reviewer_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  trust_rating integer NOT NULL CHECK (trust_rating >= 1 AND trust_rating <= 5),
  relationship_type text NOT NULL CHECK (relationship_type IN ('worked_with', 'observed', 'peer_feedback', 'community_member')),
  trust_factors text[],
  authenticity_observed boolean DEFAULT false,
  respectful_engagement boolean DEFAULT false,
  fair_compensation boolean DEFAULT false,
  cultural_sensitivity boolean DEFAULT false,
  would_work_again boolean,
  would_recommend boolean,
  review_text text,
  verified_collaboration boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  UNIQUE(brand_id, reviewer_id)
);

-- Enable Row Level Security

ALTER TABLE brand_authenticity_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_trust_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE tastegraph_brand_alignment ENABLE ROW LEVEL SECURITY;
ALTER TABLE algorithm_boost_eligibility ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_study_promotions ENABLE ROW LEVEL SECURITY;
ALTER TABLE clone_tree_brand_lineage ENABLE ROW LEVEL SECURITY;
ALTER TABLE smart_contract_licenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_success_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE peer_review_trust_graph ENABLE ROW LEVEL SECURITY;

-- RLS Policies for brand_authenticity_badges

CREATE POLICY "Public can view active badges"
  ON brand_authenticity_badges FOR SELECT
  TO authenticated
  USING (is_public = true AND is_active = true);

-- RLS Policies for brand_trust_scores

CREATE POLICY "Public can view trust scores"
  ON brand_trust_scores FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for tastegraph_brand_alignment

CREATE POLICY "Brands can view own alignment"
  ON tastegraph_brand_alignment FOR SELECT
  TO authenticated
  USING (
    brand_id IN (
      SELECT id FROM brands WHERE contact_email = (SELECT email FROM auth.users WHERE id = auth.uid())
    )
  );

-- RLS Policies for algorithm_boost_eligibility

CREATE POLICY "Brands can view own boost eligibility"
  ON algorithm_boost_eligibility FOR SELECT
  TO authenticated
  USING (
    brand_id IN (
      SELECT id FROM brands WHERE contact_email = (SELECT email FROM auth.users WHERE id = auth.uid())
    )
  );

-- RLS Policies for case_study_promotions

CREATE POLICY "Public can view featured case studies"
  ON case_study_promotions FOR SELECT
  TO authenticated
  USING (featured_on_platform = true);

-- RLS Policies for clone_tree_brand_lineage

CREATE POLICY "Creators and brands can view lineage"
  ON clone_tree_brand_lineage FOR SELECT
  TO authenticated
  USING (
    auth.uid() = original_creator_id OR
    brand_submission_id IN (
      SELECT id FROM branded_pov_submissions WHERE brand_id IN (
        SELECT id FROM brands WHERE contact_email = (SELECT email FROM auth.users WHERE id = auth.uid())
      )
    )
  );

-- RLS Policies for smart_contract_licenses

CREATE POLICY "Parties can view own contracts"
  ON smart_contract_licenses FOR SELECT
  TO authenticated
  USING (
    auth.uid() = creator_id OR
    brand_id IN (
      SELECT id FROM brands WHERE contact_email = (SELECT email FROM auth.users WHERE id = auth.uid())
    )
  );

-- RLS Policies for brand_success_metrics

CREATE POLICY "Brands can view own metrics"
  ON brand_success_metrics FOR SELECT
  TO authenticated
  USING (
    brand_id IN (
      SELECT id FROM brands WHERE contact_email = (SELECT email FROM auth.users WHERE id = auth.uid())
    )
  );

-- RLS Policies for peer_review_trust_graph

CREATE POLICY "Reviewers can view own reviews"
  ON peer_review_trust_graph FOR SELECT
  TO authenticated
  USING (auth.uid() = reviewer_id);

CREATE POLICY "Creators can submit trust reviews"
  ON peer_review_trust_graph FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = reviewer_id);

-- Create Indexes

CREATE INDEX IF NOT EXISTS idx_authenticity_badges_brand ON brand_authenticity_badges(brand_id);
CREATE INDEX IF NOT EXISTS idx_authenticity_badges_type ON brand_authenticity_badges(badge_type);
CREATE INDEX IF NOT EXISTS idx_authenticity_badges_active ON brand_authenticity_badges(is_active);

CREATE INDEX IF NOT EXISTS idx_trust_scores_brand ON brand_trust_scores(brand_id);
CREATE INDEX IF NOT EXISTS idx_trust_scores_overall ON brand_trust_scores(overall_trust_score DESC);
CREATE INDEX IF NOT EXISTS idx_trust_scores_trend ON brand_trust_scores(trust_trend);

CREATE INDEX IF NOT EXISTS idx_tastegraph_brand ON tastegraph_brand_alignment(brand_id);
CREATE INDEX IF NOT EXISTS idx_tastegraph_submission ON tastegraph_brand_alignment(submission_id);
CREATE INDEX IF NOT EXISTS idx_tastegraph_alignment ON tastegraph_brand_alignment(alignment_type);
CREATE INDEX IF NOT EXISTS idx_tastegraph_score ON tastegraph_brand_alignment(alignment_score DESC);

CREATE INDEX IF NOT EXISTS idx_boost_submission ON algorithm_boost_eligibility(submission_id);
CREATE INDEX IF NOT EXISTS idx_boost_brand ON algorithm_boost_eligibility(brand_id);
CREATE INDEX IF NOT EXISTS idx_boost_eligible ON algorithm_boost_eligibility(eligible_for_boost);
CREATE INDEX IF NOT EXISTS idx_boost_level ON algorithm_boost_eligibility(boost_level);

CREATE INDEX IF NOT EXISTS idx_case_study_brand ON case_study_promotions(brand_id);
CREATE INDEX IF NOT EXISTS idx_case_study_featured ON case_study_promotions(featured_on_platform);
CREATE INDEX IF NOT EXISTS idx_case_study_date ON case_study_promotions(featured_date DESC);

CREATE INDEX IF NOT EXISTS idx_lineage_submission ON clone_tree_brand_lineage(brand_submission_id);
CREATE INDEX IF NOT EXISTS idx_lineage_creator ON clone_tree_brand_lineage(original_creator_id);
CREATE INDEX IF NOT EXISTS idx_lineage_type ON clone_tree_brand_lineage(collaboration_type);

CREATE INDEX IF NOT EXISTS idx_contract_brand ON smart_contract_licenses(brand_id);
CREATE INDEX IF NOT EXISTS idx_contract_creator ON smart_contract_licenses(creator_id);
CREATE INDEX IF NOT EXISTS idx_contract_status ON smart_contract_licenses(contract_status);
CREATE INDEX IF NOT EXISTS idx_contract_id ON smart_contract_licenses(contract_id);

CREATE INDEX IF NOT EXISTS idx_success_brand ON brand_success_metrics(brand_id);
CREATE INDEX IF NOT EXISTS idx_success_date ON brand_success_metrics(measurement_date DESC);
CREATE INDEX IF NOT EXISTS idx_success_authenticity ON brand_success_metrics(authenticity_score_avg DESC);

CREATE INDEX IF NOT EXISTS idx_peer_trust_brand ON peer_review_trust_graph(brand_id);
CREATE INDEX IF NOT EXISTS idx_peer_trust_reviewer ON peer_review_trust_graph(reviewer_id);
CREATE INDEX IF NOT EXISTS idx_peer_trust_rating ON peer_review_trust_graph(trust_rating DESC);
