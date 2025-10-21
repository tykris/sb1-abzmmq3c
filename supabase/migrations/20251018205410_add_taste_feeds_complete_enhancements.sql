/*
  # TASTE FEEDS™ Complete Enhancement System

  ## Overview
  This migration adds ALL missing enhancement tables for shopping, community, and brand features
  to complete the Taste Feeds system as specified.

  ## New Tables (9 Tables)

  ### Shopping Enhancements (2 tables)
  1. `taste_feed_shoppable_items` - Complete product/service catalog with multi-source attribution
  2. `taste_feed_shopping_carts` - Advanced cart tracking with royalty distribution

  ### Community Enhancements (4 tables)
  3. `taste_feed_conversation_messages` - Rich message types for conversations
  4. `taste_feed_trend_challenges` - Contest framework with prizes
  5. `taste_feed_challenge_submissions` - User submissions and voting
  6. `taste_feed_post_of_the_day` - Daily featured content

  ### Brand Enhancements (3 tables)
  7. `taste_feed_cultural_moments` - Brand partnerships and sponsored content
  8. `taste_feed_user_taste_profile` - Extended user profiles per feed
  9. `taste_feed_personalized_rankings` - Cached personalized rankings

  ## Security
  - Row Level Security enabled on all tables
  - Users can only access their own data
  - Public data visible to authenticated users
  - Service role access for system operations
*/

-- =============================================================================
-- SHOPPING ENHANCEMENTS
-- =============================================================================

-- 1. Shoppable Items Catalog
CREATE TABLE IF NOT EXISTS taste_feed_shoppable_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Item Identity
  item_name text NOT NULL,
  item_description text,
  item_type text NOT NULL, -- 'product' | 'service' | 'experience' | 'venue'
  
  -- Content Association
  content_id uuid REFERENCES taste_feed_content(id) ON DELETE CASCADE,
  feed_id text REFERENCES taste_feed_categories(id),
  
  -- Pricing
  price decimal(10,2) NOT NULL,
  currency text DEFAULT 'USD',
  original_price decimal(10,2),
  discount_percentage decimal(5,2) DEFAULT 0,
  
  -- Source Attribution
  source_type text NOT NULL, -- 'clone_tree' | 'wardrobe_ai' | 'service_marketplace' | 'direct'
  original_content_id uuid,
  clone_tree_depth integer DEFAULT 0,
  
  -- Clone Tree Royalty Distribution
  clone_tree_royalty_split jsonb DEFAULT '{}',
  original_creator_id uuid,
  clone_chain jsonb DEFAULT '[]',
  
  -- Wardrobe AI Integration
  wardrobe_ai_tagged boolean DEFAULT false,
  outfit_breakdown jsonb DEFAULT '{}',
  wardrobe_compatibility_score decimal(5,2),
  
  -- Service Marketplace (Airbnb, OpenTable, etc.)
  is_bookable boolean DEFAULT false,
  booking_url text,
  booking_platform text, -- 'airbnb' | 'opentable' | 'mindbody' | 'eventbrite' | 'other'
  availability_status text DEFAULT 'available',
  
  -- Shopping Pathways
  shopping_pathways jsonb DEFAULT '{
    "direct_purchase_url": null,
    "affiliate_link": null,
    "affiliate_commission_rate": 0
  }',
  
  -- Social Proof
  purchased_by_peers uuid[] DEFAULT '{}',
  peer_review_count integer DEFAULT 0,
  peer_review_avg_rating decimal(3,2) DEFAULT 0,
  influencer_featured_by uuid[] DEFAULT '{}',
  
  -- Product Details
  brand_name text,
  category text,
  subcategory text,
  tags text[] DEFAULT '{}',
  color text,
  size_options text[] DEFAULT '{}',
  material text,
  
  -- Images
  image_urls text[] DEFAULT '{}',
  thumbnail_url text,
  
  -- Inventory
  in_stock boolean DEFAULT true,
  stock_count integer,
  low_stock_threshold integer DEFAULT 5,
  
  -- Metadata
  view_count integer DEFAULT 0,
  add_to_cart_count integer DEFAULT 0,
  purchase_count integer DEFAULT 0,
  conversion_rate decimal(5,2) DEFAULT 0,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE taste_feed_shoppable_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Shoppable items are visible to authenticated users"
  ON taste_feed_shoppable_items FOR SELECT
  TO authenticated
  USING (true);

CREATE INDEX idx_shoppable_items_content ON taste_feed_shoppable_items(content_id);
CREATE INDEX idx_shoppable_items_feed ON taste_feed_shoppable_items(feed_id);
CREATE INDEX idx_shoppable_items_source ON taste_feed_shoppable_items(source_type);
CREATE INDEX idx_shoppable_items_creator ON taste_feed_shoppable_items(original_creator_id);

-- 2. Shopping Carts
CREATE TABLE IF NOT EXISTS taste_feed_shopping_carts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  feed_id text REFERENCES taste_feed_categories(id),
  
  -- Cart Items
  cart_items jsonb DEFAULT '[]',
  total_items integer DEFAULT 0,
  total_value decimal(10,2) DEFAULT 0,
  
  -- Royalty Tracking
  estimated_royalties decimal(10,2) DEFAULT 0,
  royalty_distribution jsonb DEFAULT '{}',
  
  -- Attribution Tracking
  items_by_source jsonb DEFAULT '{
    "direct": 0,
    "clone": 0,
    "peer_review": 0,
    "influencer_folder": 0
  }',
  
  -- Session Info
  session_id text,
  last_activity_at timestamptz DEFAULT now(),
  is_active boolean DEFAULT true,
  
  -- Co-shopping
  co_shopping_session_id uuid,
  shared_with_users uuid[] DEFAULT '{}',
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  
  UNIQUE(user_id, feed_id)
);

ALTER TABLE taste_feed_shopping_carts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own shopping carts"
  ON taste_feed_shopping_carts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own shopping carts"
  ON taste_feed_shopping_carts FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_shopping_carts_user ON taste_feed_shopping_carts(user_id);
CREATE INDEX idx_shopping_carts_feed ON taste_feed_shopping_carts(feed_id);
CREATE INDEX idx_shopping_carts_session ON taste_feed_shopping_carts(session_id);

-- =============================================================================
-- COMMUNITY ENHANCEMENTS
-- =============================================================================

-- 3. Conversation Messages
CREATE TABLE IF NOT EXISTS taste_feed_conversation_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid REFERENCES taste_feed_conversations(id) ON DELETE CASCADE,
  
  -- Message Identity
  user_id uuid NOT NULL,
  parent_message_id uuid REFERENCES taste_feed_conversation_messages(id),
  
  -- Message Type
  message_type text NOT NULL, -- 'text' | 'recommendation' | 'question' | 'answer' | 'image' | 'product_link' | 'folder_share'
  
  -- Content
  message_text text,
  message_data jsonb DEFAULT '{}',
  
  -- Recommendations
  recommended_item_id uuid,
  recommended_content_id uuid,
  recommendation_reason text,
  
  -- Questions & Answers
  is_question boolean DEFAULT false,
  is_answer boolean DEFAULT false,
  answered_question_id uuid,
  is_best_answer boolean DEFAULT false,
  
  -- Rich Content
  attached_images text[] DEFAULT '{}',
  attached_products uuid[] DEFAULT '{}',
  attached_folders uuid[] DEFAULT '{}',
  
  -- Engagement
  upvote_count integer DEFAULT 0,
  reply_count integer DEFAULT 0,
  upvoted_by_users uuid[] DEFAULT '{}',
  
  -- Moderation
  is_flagged boolean DEFAULT false,
  is_hidden boolean DEFAULT false,
  moderation_reason text,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE taste_feed_conversation_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Messages are visible in their conversation"
  ON taste_feed_conversation_messages FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can post messages"
  ON taste_feed_conversation_messages FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can edit own messages"
  ON taste_feed_conversation_messages FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_conversation_messages_conv ON taste_feed_conversation_messages(conversation_id);
CREATE INDEX idx_conversation_messages_user ON taste_feed_conversation_messages(user_id);
CREATE INDEX idx_conversation_messages_type ON taste_feed_conversation_messages(message_type);
CREATE INDEX idx_conversation_messages_parent ON taste_feed_conversation_messages(parent_message_id);

-- 4. Trend Challenges
CREATE TABLE IF NOT EXISTS taste_feed_trend_challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Challenge Identity
  title text NOT NULL,
  description text NOT NULL,
  challenge_type text NOT NULL, -- 'style_challenge' | 'outfit_recreation' | 'budget_challenge' | 'sustainable_swap' | 'trend_prediction'
  
  -- Feed Association
  feed_id text REFERENCES taste_feed_categories(id),
  category_tags text[] DEFAULT '{}',
  
  -- Timing
  start_date timestamptz NOT NULL,
  end_date timestamptz NOT NULL,
  is_active boolean DEFAULT true,
  
  -- Requirements
  submission_requirements jsonb DEFAULT '{
    "required_tags": [],
    "min_items": 1,
    "max_budget": null,
    "must_include": [],
    "content_types": ["folder", "pov", "highlight"]
  }',
  
  -- Prizes
  has_prizes boolean DEFAULT false,
  prize_pool decimal(10,2) DEFAULT 0,
  winner_count integer DEFAULT 3,
  prizes jsonb DEFAULT '[]',
  
  -- Brand Sponsorship
  is_sponsored boolean DEFAULT false,
  sponsor_brand_id text,
  sponsor_brand_name text,
  sponsor_logo_url text,
  
  -- Contest Rules
  voting_method text DEFAULT 'community', -- 'community' | 'judges' | 'algorithm' | 'hybrid'
  judges uuid[] DEFAULT '{}',
  voting_start_date timestamptz,
  voting_end_date timestamptz,
  
  -- Engagement
  submission_count integer DEFAULT 0,
  participant_count integer DEFAULT 0,
  total_votes integer DEFAULT 0,
  view_count integer DEFAULT 0,
  
  -- Winners
  winners_announced boolean DEFAULT false,
  winners_announced_at timestamptz,
  winner_ids uuid[] DEFAULT '{}',
  
  -- Visuals
  banner_image_url text,
  thumbnail_url text,
  gradient text,
  emoji text,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE taste_feed_trend_challenges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Active challenges are visible to all"
  ON taste_feed_trend_challenges FOR SELECT
  TO authenticated
  USING (is_active = true);

CREATE INDEX idx_trend_challenges_feed ON taste_feed_trend_challenges(feed_id);
CREATE INDEX idx_trend_challenges_active ON taste_feed_trend_challenges(is_active, start_date, end_date);
CREATE INDEX idx_trend_challenges_sponsor ON taste_feed_trend_challenges(sponsor_brand_id);

-- 5. Challenge Submissions
CREATE TABLE IF NOT EXISTS taste_feed_challenge_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_id uuid REFERENCES taste_feed_trend_challenges(id) ON DELETE CASCADE,
  
  -- Submission Identity
  user_id uuid NOT NULL,
  content_id uuid REFERENCES taste_feed_content(id),
  
  -- Submission Details
  submission_title text NOT NULL,
  submission_description text,
  submission_url text,
  
  -- Content
  submission_images text[] DEFAULT '{}',
  submission_video_url text,
  submission_data jsonb DEFAULT '{}',
  
  -- Requirements Compliance
  meets_requirements boolean DEFAULT false,
  requirement_checks jsonb DEFAULT '{}',
  
  -- Voting & Scoring
  vote_count integer DEFAULT 0,
  score decimal(10,2) DEFAULT 0,
  algorithm_score decimal(10,2) DEFAULT 0,
  judge_scores jsonb DEFAULT '{}',
  community_score decimal(10,2) DEFAULT 0,
  
  -- Ranking
  current_rank integer,
  peak_rank integer,
  is_winner boolean DEFAULT false,
  prize_awarded decimal(10,2),
  
  -- Engagement
  view_count integer DEFAULT 0,
  share_count integer DEFAULT 0,
  clone_count integer DEFAULT 0,
  
  -- Status
  submission_status text DEFAULT 'pending', -- 'pending' | 'approved' | 'rejected' | 'winner' | 'finalist'
  is_featured boolean DEFAULT false,
  featured_at timestamptz,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  
  UNIQUE(challenge_id, user_id)
);

ALTER TABLE taste_feed_challenge_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Submissions are visible to all"
  ON taste_feed_challenge_submissions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can submit to challenges"
  ON taste_feed_challenge_submissions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own submissions"
  ON taste_feed_challenge_submissions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_challenge_submissions_challenge ON taste_feed_challenge_submissions(challenge_id);
CREATE INDEX idx_challenge_submissions_user ON taste_feed_challenge_submissions(user_id);
CREATE INDEX idx_challenge_submissions_rank ON taste_feed_challenge_submissions(challenge_id, current_rank);
CREATE INDEX idx_challenge_submissions_winner ON taste_feed_challenge_submissions(is_winner);

-- 6. Post of the Day
CREATE TABLE IF NOT EXISTS taste_feed_post_of_the_day (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Post Identity
  feed_id text REFERENCES taste_feed_categories(id),
  content_id uuid REFERENCES taste_feed_content(id),
  featured_date date NOT NULL,
  
  -- Selection Method
  selection_method text NOT NULL, -- 'algorithm' | 'community_vote' | 'editorial' | 'brand_featured'
  
  -- Scoring (if algorithm)
  taste_ai_score decimal(10,2),
  engagement_score decimal(10,2),
  quality_score decimal(10,2),
  overall_score decimal(10,2),
  
  -- Community Vote (if community_vote)
  vote_count integer DEFAULT 0,
  nomination_count integer DEFAULT 0,
  
  -- Editorial (if editorial)
  editor_id uuid,
  editor_note text,
  
  -- Brand Featured (if brand_featured)
  sponsor_brand_id text,
  sponsor_brand_name text,
  sponsor_payment decimal(10,2),
  
  -- Creator Recognition
  creator_id uuid NOT NULL,
  creator_reward decimal(10,2) DEFAULT 0,
  creator_boost_multiplier decimal(3,2) DEFAULT 1.5,
  
  -- Performance
  impressions integer DEFAULT 0,
  clicks integer DEFAULT 0,
  engagement_rate decimal(5,2) DEFAULT 0,
  clone_increase integer DEFAULT 0,
  follower_increase integer DEFAULT 0,
  
  -- Visibility
  is_featured boolean DEFAULT true,
  featured_until timestamptz,
  
  created_at timestamptz DEFAULT now(),
  
  UNIQUE(feed_id, featured_date)
);

ALTER TABLE taste_feed_post_of_the_day ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Post of the day is visible to all"
  ON taste_feed_post_of_the_day FOR SELECT
  TO authenticated
  USING (is_featured = true);

CREATE INDEX idx_post_of_day_feed ON taste_feed_post_of_the_day(feed_id);
CREATE INDEX idx_post_of_day_date ON taste_feed_post_of_the_day(featured_date);
CREATE INDEX idx_post_of_day_creator ON taste_feed_post_of_the_day(creator_id);
CREATE INDEX idx_post_of_day_content ON taste_feed_post_of_the_day(content_id);

-- =============================================================================
-- BRAND ENHANCEMENTS
-- =============================================================================

-- 7. Cultural Moments
CREATE TABLE IF NOT EXISTS taste_feed_cultural_moments (
  id text PRIMARY KEY,
  
  -- Moment Identity
  name text NOT NULL,
  description text,
  emoji text,
  
  -- Timing
  start_date timestamptz NOT NULL,
  end_date timestamptz NOT NULL,
  is_active boolean DEFAULT true,
  
  -- Moment Type
  moment_type text NOT NULL, -- 'vacation' | 'wedding' | 'festival' | 'awareness' | 'holiday' | 'cultural_event'
  
  -- Feed Association
  relevant_feeds text[] DEFAULT '{}',
  category_affinity jsonb DEFAULT '{}',
  
  -- Brand Sponsorship
  is_brand_sponsored boolean DEFAULT false,
  sponsor_brands jsonb DEFAULT '[]',
  primary_sponsor_id text,
  sponsorship_budget decimal(10,2),
  
  -- Sponsorship Tiers
  platinum_sponsors text[] DEFAULT '{}',
  gold_sponsors text[] DEFAULT '{}',
  silver_sponsors text[] DEFAULT '{}',
  bronze_sponsors text[] DEFAULT '{}',
  
  -- Creator Curation
  is_creator_curated boolean DEFAULT false,
  curator_ids uuid[] DEFAULT '{}',
  featured_creators uuid[] DEFAULT '{}',
  
  -- Content
  curated_content_pool text[] DEFAULT '{}',
  featured_products uuid[] DEFAULT '{}',
  featured_services uuid[] DEFAULT '{}',
  
  -- Contest Integration
  has_contest boolean DEFAULT false,
  contest_id uuid,
  prize_pool decimal(10,2),
  
  -- Visual Identity
  gradient text,
  banner_image_url text,
  icon_url text,
  brand_color text,
  
  -- Performance
  view_count integer DEFAULT 0,
  engagement_count integer DEFAULT 0,
  engagement_rate decimal(5,2) DEFAULT 0,
  conversion_count integer DEFAULT 0,
  conversion_rate decimal(5,2) DEFAULT 0,
  sponsor_roi decimal(5,2) DEFAULT 0,
  
  -- Budget Tracking
  budget_allocated decimal(10,2) DEFAULT 0,
  budget_spent decimal(10,2) DEFAULT 0,
  creator_payments decimal(10,2) DEFAULT 0,
  prize_payments decimal(10,2) DEFAULT 0,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE taste_feed_cultural_moments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Active cultural moments are visible to all"
  ON taste_feed_cultural_moments FOR SELECT
  TO authenticated
  USING (is_active = true);

CREATE INDEX idx_cultural_moments_active ON taste_feed_cultural_moments(is_active, start_date, end_date);
CREATE INDEX idx_cultural_moments_type ON taste_feed_cultural_moments(moment_type);
CREATE INDEX idx_cultural_moments_sponsor ON taste_feed_cultural_moments(primary_sponsor_id);

-- 8. User Taste Profile (Extended)
CREATE TABLE IF NOT EXISTS taste_feed_user_taste_profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  feed_id text REFERENCES taste_feed_categories(id),
  
  -- Taste Profile per Feed
  taste_fingerprint jsonb DEFAULT '{}',
  
  -- Wardrobe Data (Fashion)
  wardrobe_items jsonb DEFAULT '[]',
  wardrobe_color_palette text[] DEFAULT '{}',
  wardrobe_brands text[] DEFAULT '{}',
  wardrobe_price_range jsonb DEFAULT '{"min": 0, "max": 1000}',
  
  -- Travel Preferences (Travel)
  favorite_destinations text[] DEFAULT '{}',
  travel_style text[] DEFAULT '{}',
  budget_preference text,
  
  -- Home Style (Home Decor)
  home_style_preferences text[] DEFAULT '{}',
  color_scheme_preferences text[] DEFAULT '{}',
  
  -- Beauty Preferences (Beauty)
  skin_type text,
  skin_concerns text[] DEFAULT '{}',
  preferred_brands text[] DEFAULT '{}',
  
  -- Food Preferences (Food)
  dietary_restrictions text[] DEFAULT '{}',
  cuisine_preferences text[] DEFAULT '{}',
  dining_style text[] DEFAULT '{}',
  
  -- Interaction History
  viewed_content_ids text[] DEFAULT '{}',
  liked_content_ids text[] DEFAULT '{}',
  saved_content_ids text[] DEFAULT '{}',
  cloned_content_ids text[] DEFAULT '{}',
  purchased_from_content_ids text[] DEFAULT '{}',
  
  -- Peer Influence
  influential_peers uuid[] DEFAULT '{}',
  clique_alignment_score decimal(5,2) DEFAULT 50.0,
  
  -- Cultural Context
  location_preferences jsonb DEFAULT '{}',
  time_preferences jsonb DEFAULT '{}',
  seasonal_preferences text[] DEFAULT '{}',
  
  -- AI Learning
  last_updated_at timestamptz DEFAULT now(),
  profile_confidence decimal(5,2) DEFAULT 50.0,
  
  created_at timestamptz DEFAULT now(),
  
  UNIQUE(user_id, feed_id)
);

ALTER TABLE taste_feed_user_taste_profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own taste profiles"
  ON taste_feed_user_taste_profile FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own taste profiles"
  ON taste_feed_user_taste_profile FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_user_taste_profile_user ON taste_feed_user_taste_profile(user_id);
CREATE INDEX idx_user_taste_profile_feed ON taste_feed_user_taste_profile(feed_id);

-- 9. Personalized Rankings Cache
CREATE TABLE IF NOT EXISTS taste_feed_personalized_rankings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  feed_id text REFERENCES taste_feed_categories(id),
  
  -- Ranked Content
  ranked_content_ids text[] DEFAULT '{}',
  content_scores jsonb DEFAULT '[]',
  
  -- Ranking Metadata
  ranking_algorithm text DEFAULT 'taste_ai_v1',
  ranking_factors jsonb DEFAULT '{}',
  
  -- Cache Info
  calculated_at timestamptz DEFAULT now(),
  expires_at timestamptz DEFAULT (now() + interval '30 minutes'),
  cache_hit_count integer DEFAULT 0,
  
  -- Performance
  calculation_time_ms integer,
  content_count integer DEFAULT 0,
  
  UNIQUE(user_id, feed_id)
);

ALTER TABLE taste_feed_personalized_rankings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own rankings"
  ON taste_feed_personalized_rankings FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX idx_personalized_rankings_user ON taste_feed_personalized_rankings(user_id);
CREATE INDEX idx_personalized_rankings_feed ON taste_feed_personalized_rankings(feed_id);
CREATE INDEX idx_personalized_rankings_expiry ON taste_feed_personalized_rankings(expires_at);

-- =============================================================================
-- HELPER FUNCTIONS
-- =============================================================================

-- Update cultural moments in seasonal modules
UPDATE taste_ai_seasonal_modules
SET 
  sponsor_brand_id = CASE id
    WHEN 'vacation-season' THEN 'airbnb'
    WHEN 'wedding-week' THEN 'vera-wang'
    WHEN 'festival-fits' THEN 'coachella'
    WHEN 'modest-style-month' THEN 'modest-collective'
    ELSE NULL
  END,
  sponsor_tier = CASE id
    WHEN 'vacation-season' THEN 'platinum'
    WHEN 'wedding-week' THEN 'gold'
    WHEN 'festival-fits' THEN 'platinum'
    WHEN 'modest-style-month' THEN 'silver'
    ELSE NULL
  END
WHERE id IN ('vacation-season', 'wedding-week', 'festival-fits', 'modest-style-month');

-- Insert cultural moments matching seasonal modules
INSERT INTO taste_feed_cultural_moments (id, name, description, emoji, start_date, end_date, moment_type, relevant_feeds, is_brand_sponsored, primary_sponsor_id, gradient) VALUES
  ('vacation-season', 'Vacation Season', 'Jet-set style for your next getaway', '🏝️', now(), now() + interval '90 days', 'vacation', ARRAY['fashion', 'travel', 'beauty'], true, 'airbnb', 'from-blue-400 to-cyan-300'),
  ('wedding-week', 'Wedding Week', 'Celebrate love in style', '💍', now(), now() + interval '30 days', 'wedding', ARRAY['fashion', 'beauty', 'home', 'events'], true, 'vera-wang', 'from-pink-300 to-rose-400'),
  ('festival-fits', 'Festival Fits', 'Stand out at every festival', '🎡', now(), now() + interval '120 days', 'festival', ARRAY['fashion', 'beauty', 'music', 'events'], true, 'coachella', 'from-purple-500 to-pink-500'),
  ('modest-style-month', 'Modest Style Month', 'Elegance meets modesty', '🧕🏽', now(), now() + interval '30 days', 'awareness', ARRAY['fashion', 'culture'], true, 'modest-collective', 'from-emerald-400 to-teal-500')
ON CONFLICT (id) DO NOTHING;

-- Cleanup function for expired rankings
CREATE OR REPLACE FUNCTION cleanup_expired_rankings()
RETURNS void AS $$
BEGIN
  DELETE FROM taste_feed_personalized_rankings
  WHERE expires_at < now();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
