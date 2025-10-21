/*
  # Progressive Validation System & Positive Reinforcement

  ## Overview
  4-level validation system with time limits, community voting, cultural council,
  and comprehensive positive reinforcement with badges, endorsements, and awards.

  ## 1. New Tables

  ### `validation_levels`
  Tracks progression through 4-level validation system
  - `id` (uuid, primary key)
  - `pov_id` (uuid, unique) - Content being validated
  - `creator_id` (uuid, references auth.users)
  - `current_level` (integer) - 1, 2, 3, or 4
  - `level_1_ai_scan_id` (uuid) - Reference to AI scan
  - `level_1_completed_at` (timestamptz)
  - `level_1_result` (text) - pass | borderline | flag
  - `level_2_community_vote_id` (uuid)
  - `level_2_started_at` (timestamptz)
  - `level_2_completed_at` (timestamptz)
  - `level_2_result` (text) - approve | needs_review | flag
  - `level_3_ambassador_review_id` (uuid)
  - `level_3_started_at` (timestamptz)
  - `level_3_completed_at` (timestamptz)
  - `level_3_result` (text) - approve | require_changes | escalate
  - `level_4_council_review_id` (uuid)
  - `level_4_started_at` (timestamptz)
  - `level_4_completed_at` (timestamptz)
  - `level_4_result` (text) - approve | reject | require_education
  - `final_decision` (text) - approved | rejected | pending
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `community_votes`
  Level 2 community peer validation
  - `id` (uuid, primary key)
  - `pov_id` (uuid) - Content being voted on
  - `voter_id` (uuid, references auth.users)
  - `vote` (text) - approve | needs_review | inappropriate
  - `voter_cultural_match` (boolean) - Shares cultural background
  - `reasoning` (text) - Why they voted this way
  - `vote_weight` (integer) - Based on voter reputation (1-10)
  - `created_at` (timestamptz)

  ### `cultural_council_reviews`
  Level 4 multi-ambassador panel reviews
  - `id` (uuid, primary key)
  - `pov_id` (uuid, unique)
  - `case_severity` (text) - high | critical | sacred
  - `panel_members` (uuid[]) - Array of ambassador IDs
  - `required_votes` (integer) - Minimum votes needed
  - `votes_received` (integer) - Current vote count
  - `council_decision` (text) - approve | reject | require_education
  - `detailed_reasoning` (text) - Panel's collective reasoning
  - `educational_recommendations` (text[]) - Modules to complete
  - `is_unanimous` (boolean) - All agreed
  - `dissenting_opinions` (text[]) - If not unanimous
  - `created_at` (timestamptz)
  - `completed_at` (timestamptz)

  ### `contextual_prompts`
  Proactive prevention - AI-generated suggestions
  - `id` (uuid, primary key)
  - `pov_id` (uuid)
  - `user_id` (uuid, references auth.users)
  - `detected_element` (text) - What was detected
  - `prompt_type` (text) - add_context | reframe_caption | add_attribution | location_warning
  - `prompt_message` (text) - Message shown to user
  - `suggestion` (text) - Specific suggestion
  - `user_action` (text) - accepted | modified | dismissed
  - `shown_at` (timestamptz)
  - `responded_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `caption_rewrites`
  AI-suggested respectful caption improvements
  - `id` (uuid, primary key)
  - `pov_id` (uuid)
  - `user_id` (uuid, references auth.users)
  - `original_caption` (text)
  - `rewritten_caption` (text)
  - `changes_made` (jsonb) - What was changed and why
  - `stereotype_flags` (text[]) - Stereotypes removed
  - `respectful_language_added` (text[]) - Improvements made
  - `user_accepted` (boolean)
  - `created_at` (timestamptz)

  ### `cultural_appreciation_badges`
  Positive reinforcement badges
  - `id` (uuid, primary key)
  - `badge_id` (text, unique)
  - `badge_name` (text)
  - `badge_description` (text)
  - `badge_tier` (text) - bronze | silver | gold | platinum | legendary
  - `criteria` (jsonb) - How to earn
  - `icon_url` (text)
  - `points_value` (integer)
  - `rarity` (text) - common | uncommon | rare | epic | legendary
  - `unlocks` (text[]) - Features unlocked
  - `is_active` (boolean) - Default true
  - `created_at` (timestamptz)

  ### `user_badges`
  Badges earned by users
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `badge_id` (uuid, references cultural_appreciation_badges)
  - `pov_id` (uuid) - POV that earned the badge
  - `earned_reason` (text) - Specific achievement
  - `public_display` (boolean) - Show on profile
  - `earned_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `ambassador_endorsements`
  "Culturally Endorsed" stamps from ambassadors
  - `id` (uuid, primary key)
  - `pov_id` (uuid, unique)
  - `ambassador_id` (uuid, references cultural_ambassadors)
  - `endorsement_type` (text) - authentic_representation | educational_value | respectful_engagement
  - `endorsement_text` (text) - Ambassador's comment
  - `visibility_boost` (integer) - Percentage boost to TasteRank
  - `trust_score_impact` (integer) - Points added to creator score
  - `endorsed_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `cultural_bridge_awards`
  Annual recognition system
  - `id` (uuid, primary key)
  - `award_id` (text, unique)
  - `award_name` (text)
  - `award_category` (text) - bridge_builder | educator | authentic_voice | community_champion
  - `award_year` (integer)
  - `recipient_id` (uuid, references auth.users)
  - `nomination_count` (integer)
  - `winning_povs` (uuid[]) - POVs that showcased excellence
  - `impact_metrics` (jsonb) - What they achieved
  - `recognition_text` (text) - Award description
  - `prize_package` (jsonb) - Tokens, features, etc.
  - `announced_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `taste_rank_boosts`
  Algorithm boosts for respectful content
  - `id` (uuid, primary key)
  - `pov_id` (uuid, unique)
  - `boost_reason` (text) - cultural_respect | educational_value | ambassador_endorsed | community_validated
  - `boost_multiplier` (numeric) - 1.2, 1.5, 2.0, etc.
  - `boost_duration` (interval) - How long boost lasts
  - `boost_started_at` (timestamptz)
  - `boost_expires_at` (timestamptz)
  - `created_at` (timestamptz)

  ## 2. Security

  Enable RLS on all tables with appropriate policies.

  ## 3. Indexes

  Performance indexes for validation tracking, voting, and ranking.
*/

-- Create validation_levels table

CREATE TABLE IF NOT EXISTS validation_levels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid UNIQUE NOT NULL,
  creator_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  current_level integer NOT NULL DEFAULT 1 CHECK (current_level >= 1 AND current_level <= 4),
  level_1_ai_scan_id uuid,
  level_1_completed_at timestamptz,
  level_1_result text CHECK (level_1_result IN ('pass', 'borderline', 'flag')),
  level_2_community_vote_id uuid,
  level_2_started_at timestamptz,
  level_2_completed_at timestamptz,
  level_2_result text CHECK (level_2_result IN ('approve', 'needs_review', 'flag')),
  level_3_ambassador_review_id uuid,
  level_3_started_at timestamptz,
  level_3_completed_at timestamptz,
  level_3_result text CHECK (level_3_result IN ('approve', 'require_changes', 'escalate')),
  level_4_council_review_id uuid,
  level_4_started_at timestamptz,
  level_4_completed_at timestamptz,
  level_4_result text CHECK (level_4_result IN ('approve', 'reject', 'require_education')),
  final_decision text CHECK (final_decision IN ('approved', 'rejected', 'pending')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create community_votes table

CREATE TABLE IF NOT EXISTS community_votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid NOT NULL,
  voter_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  vote text NOT NULL CHECK (vote IN ('approve', 'needs_review', 'inappropriate')),
  voter_cultural_match boolean DEFAULT false,
  reasoning text,
  vote_weight integer NOT NULL DEFAULT 1 CHECK (vote_weight >= 1 AND vote_weight <= 10),
  created_at timestamptz DEFAULT now(),
  UNIQUE(pov_id, voter_id)
);

-- Create cultural_council_reviews table

CREATE TABLE IF NOT EXISTS cultural_council_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid UNIQUE NOT NULL,
  case_severity text NOT NULL CHECK (case_severity IN ('high', 'critical', 'sacred')),
  panel_members uuid[] NOT NULL DEFAULT '{}',
  required_votes integer NOT NULL DEFAULT 3,
  votes_received integer NOT NULL DEFAULT 0,
  council_decision text CHECK (council_decision IN ('approve', 'reject', 'require_education')),
  detailed_reasoning text,
  educational_recommendations text[] DEFAULT '{}',
  is_unanimous boolean,
  dissenting_opinions text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

-- Create contextual_prompts table

CREATE TABLE IF NOT EXISTS contextual_prompts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  detected_element text NOT NULL,
  prompt_type text NOT NULL CHECK (prompt_type IN ('add_context', 'reframe_caption', 'add_attribution', 'location_warning')),
  prompt_message text NOT NULL,
  suggestion text,
  user_action text CHECK (user_action IN ('accepted', 'modified', 'dismissed')),
  shown_at timestamptz DEFAULT now(),
  responded_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create caption_rewrites table

CREATE TABLE IF NOT EXISTS caption_rewrites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  original_caption text NOT NULL,
  rewritten_caption text NOT NULL,
  changes_made jsonb DEFAULT '{}',
  stereotype_flags text[] DEFAULT '{}',
  respectful_language_added text[] DEFAULT '{}',
  user_accepted boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create cultural_appreciation_badges table

CREATE TABLE IF NOT EXISTS cultural_appreciation_badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  badge_id text UNIQUE NOT NULL,
  badge_name text NOT NULL,
  badge_description text NOT NULL,
  badge_tier text NOT NULL CHECK (badge_tier IN ('bronze', 'silver', 'gold', 'platinum', 'legendary')),
  criteria jsonb NOT NULL DEFAULT '{}',
  icon_url text,
  points_value integer NOT NULL DEFAULT 10,
  rarity text NOT NULL CHECK (rarity IN ('common', 'uncommon', 'rare', 'epic', 'legendary')),
  unlocks text[] DEFAULT '{}',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create user_badges table

CREATE TABLE IF NOT EXISTS user_badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  badge_id uuid REFERENCES cultural_appreciation_badges(id) ON DELETE CASCADE NOT NULL,
  pov_id uuid,
  earned_reason text NOT NULL,
  public_display boolean DEFAULT true,
  earned_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create ambassador_endorsements table

CREATE TABLE IF NOT EXISTS ambassador_endorsements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid UNIQUE NOT NULL,
  ambassador_id uuid REFERENCES cultural_ambassadors(id) ON DELETE CASCADE NOT NULL,
  endorsement_type text NOT NULL CHECK (endorsement_type IN ('authentic_representation', 'educational_value', 'respectful_engagement')),
  endorsement_text text NOT NULL,
  visibility_boost integer NOT NULL DEFAULT 50 CHECK (visibility_boost >= 0 AND visibility_boost <= 200),
  trust_score_impact integer NOT NULL DEFAULT 20,
  endorsed_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create cultural_bridge_awards table

CREATE TABLE IF NOT EXISTS cultural_bridge_awards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  award_id text UNIQUE NOT NULL,
  award_name text NOT NULL,
  award_category text NOT NULL CHECK (award_category IN ('bridge_builder', 'educator', 'authentic_voice', 'community_champion')),
  award_year integer NOT NULL,
  recipient_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  nomination_count integer NOT NULL DEFAULT 0,
  winning_povs uuid[] DEFAULT '{}',
  impact_metrics jsonb DEFAULT '{}',
  recognition_text text NOT NULL,
  prize_package jsonb DEFAULT '{}',
  announced_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create taste_rank_boosts table

CREATE TABLE IF NOT EXISTS taste_rank_boosts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid UNIQUE NOT NULL,
  boost_reason text NOT NULL CHECK (boost_reason IN ('cultural_respect', 'educational_value', 'ambassador_endorsed', 'community_validated')),
  boost_multiplier numeric NOT NULL DEFAULT 1.2 CHECK (boost_multiplier >= 1.0 AND boost_multiplier <= 5.0),
  boost_duration interval NOT NULL DEFAULT '7 days',
  boost_started_at timestamptz DEFAULT now(),
  boost_expires_at timestamptz NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security

ALTER TABLE validation_levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_council_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE contextual_prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE caption_rewrites ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_appreciation_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE ambassador_endorsements ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_bridge_awards ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_rank_boosts ENABLE ROW LEVEL SECURITY;

-- RLS Policies for validation_levels

CREATE POLICY "Creators can view own validation status"
  ON validation_levels FOR SELECT
  TO authenticated
  USING (auth.uid() = creator_id);

CREATE POLICY "Ambassadors can view validations under review"
  ON validation_levels FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.user_id = auth.uid()
      AND cultural_ambassadors.verification_status = 'verified'
    )
  );

-- RLS Policies for community_votes

CREATE POLICY "Users can view votes on content"
  ON community_votes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create votes"
  ON community_votes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = voter_id);

-- RLS Policies for cultural_council_reviews

CREATE POLICY "Ambassadors can view council reviews"
  ON cultural_council_reviews FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cultural_ambassadors
      WHERE cultural_ambassadors.user_id = auth.uid()
      AND cultural_ambassadors.verification_status = 'verified'
    )
  );

-- RLS Policies for contextual_prompts

CREATE POLICY "Users can view own prompts"
  ON contextual_prompts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own prompts"
  ON contextual_prompts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for caption_rewrites

CREATE POLICY "Users can view own rewrites"
  ON caption_rewrites FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own rewrites"
  ON caption_rewrites FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for cultural_appreciation_badges

CREATE POLICY "Anyone can view active badges"
  ON cultural_appreciation_badges FOR SELECT
  TO authenticated
  USING (is_active = true);

-- RLS Policies for user_badges

CREATE POLICY "Users can view own badges"
  ON user_badges FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Public can view public badges"
  ON user_badges FOR SELECT
  TO authenticated
  USING (public_display = true);

-- RLS Policies for ambassador_endorsements

CREATE POLICY "Anyone can view endorsements"
  ON ambassador_endorsements FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for cultural_bridge_awards

CREATE POLICY "Anyone can view awards"
  ON cultural_bridge_awards FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for taste_rank_boosts

CREATE POLICY "Anyone can view active boosts"
  ON taste_rank_boosts FOR SELECT
  TO authenticated
  USING (boost_expires_at > now());

-- Create Indexes

CREATE INDEX IF NOT EXISTS idx_validation_levels_pov ON validation_levels(pov_id);
CREATE INDEX IF NOT EXISTS idx_validation_levels_creator ON validation_levels(creator_id);
CREATE INDEX IF NOT EXISTS idx_validation_levels_current ON validation_levels(current_level);
CREATE INDEX IF NOT EXISTS idx_validation_levels_decision ON validation_levels(final_decision);

CREATE INDEX IF NOT EXISTS idx_community_votes_pov ON community_votes(pov_id);
CREATE INDEX IF NOT EXISTS idx_community_votes_voter ON community_votes(voter_id);
CREATE INDEX IF NOT EXISTS idx_community_votes_created ON community_votes(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_council_reviews_pov ON cultural_council_reviews(pov_id);
CREATE INDEX IF NOT EXISTS idx_council_reviews_severity ON cultural_council_reviews(case_severity);
CREATE INDEX IF NOT EXISTS idx_council_reviews_completed ON cultural_council_reviews(completed_at);

CREATE INDEX IF NOT EXISTS idx_contextual_prompts_user ON contextual_prompts(user_id);
CREATE INDEX IF NOT EXISTS idx_contextual_prompts_pov ON contextual_prompts(pov_id);
CREATE INDEX IF NOT EXISTS idx_contextual_prompts_type ON contextual_prompts(prompt_type);

CREATE INDEX IF NOT EXISTS idx_caption_rewrites_user ON caption_rewrites(user_id);
CREATE INDEX IF NOT EXISTS idx_caption_rewrites_pov ON caption_rewrites(pov_id);

CREATE INDEX IF NOT EXISTS idx_badges_tier ON cultural_appreciation_badges(badge_tier);
CREATE INDEX IF NOT EXISTS idx_badges_rarity ON cultural_appreciation_badges(rarity);
CREATE INDEX IF NOT EXISTS idx_badges_active ON cultural_appreciation_badges(is_active);

CREATE INDEX IF NOT EXISTS idx_user_badges_user ON user_badges(user_id);
CREATE INDEX IF NOT EXISTS idx_user_badges_badge ON user_badges(badge_id);
CREATE INDEX IF NOT EXISTS idx_user_badges_earned ON user_badges(earned_at DESC);

CREATE INDEX IF NOT EXISTS idx_endorsements_pov ON ambassador_endorsements(pov_id);
CREATE INDEX IF NOT EXISTS idx_endorsements_ambassador ON ambassador_endorsements(ambassador_id);
CREATE INDEX IF NOT EXISTS idx_endorsements_type ON ambassador_endorsements(endorsement_type);

CREATE INDEX IF NOT EXISTS idx_awards_year ON cultural_bridge_awards(award_year DESC);
CREATE INDEX IF NOT EXISTS idx_awards_category ON cultural_bridge_awards(award_category);
CREATE INDEX IF NOT EXISTS idx_awards_recipient ON cultural_bridge_awards(recipient_id);

CREATE INDEX IF NOT EXISTS idx_boosts_pov ON taste_rank_boosts(pov_id);
CREATE INDEX IF NOT EXISTS idx_boosts_expires ON taste_rank_boosts(boost_expires_at);
CREATE INDEX IF NOT EXISTS idx_boosts_reason ON taste_rank_boosts(boost_reason);