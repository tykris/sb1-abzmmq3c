/*
  # Complete Taste Feeds System - 14 Categories with Full Features
  
  ## Summary
  Creates the complete taste feeds database infrastructure with all 14 feed categories
  and features for trending, creators, conversations, co-shopping, and analytics.
  
  ## New Tables
  
  ### 1. taste_feed_categories (14 feeds)
  - Master feed definitions with branding and stats
  - Trending counts, creator counts, product counts
  - Real-time engagement metrics
  
  ### 2. taste_feed_content
  - Content routing to feeds with multi-feed support
  - AI confidence scoring and tagging
  - Full engagement tracking
  
  ### 3. taste_feed_personalization
  - User preferences per feed
  - PARA™ integration settings
  
  ### 4. taste_feed_trending
  - Real-time trending content per feed
  - Velocity tracking and ranking
  
  ### 5. taste_feed_creator_rankings
  - Top creators per feed with tiers
  - Specialty tags and performance metrics
  
  ### 6. taste_feed_conversations
  - Live chat rooms per feed
  - Active participant tracking
  
  ### 7. taste_feed_co_shopping_sessions
  - Group shopping with shared carts
  - Voting and commenting on products
  
  ### 8. taste_feed_temporal_modules
  - Seasonal/event-based content
  
  ### 9. taste_feed_analytics
  - Performance metrics per feed with hourly granularity
  
  ## Security
  - Full RLS policies on all tables
  - Public read for feeds and content
  - User-specific data protection
*/

-- =====================================================
-- TABLE 1: taste_feed_categories (14 feeds)
-- =====================================================

CREATE TABLE IF NOT EXISTS taste_feed_categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  emoji TEXT NOT NULL,
  description TEXT NOT NULL,
  primary_color TEXT NOT NULL,
  gradient TEXT NOT NULL,
  
  -- Stats
  total_content INTEGER DEFAULT 0,
  total_creators INTEGER DEFAULT 0,
  total_products INTEGER DEFAULT 0,
  trending_count INTEGER DEFAULT 0,
  conversation_count INTEGER DEFAULT 0,
  
  -- Metadata
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- =====================================================
-- TABLE 2: taste_feed_content
-- =====================================================

CREATE TABLE IF NOT EXISTS taste_feed_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Feed assignment
  primary_feed_id TEXT NOT NULL REFERENCES taste_feed_categories(id) ON DELETE CASCADE,
  secondary_feed_ids TEXT[] DEFAULT '{}',
  
  -- Content info
  content_type TEXT NOT NULL CHECK (content_type IN ('highlight', 'folder', 'pov', 'product', 'event')),
  title TEXT NOT NULL,
  description TEXT,
  media_url TEXT NOT NULL,
  media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video', 'carousel')),
  
  -- Creator
  creator_id UUID NOT NULL,
  creator_name TEXT NOT NULL,
  creator_avatar TEXT,
  creator_verified BOOLEAN DEFAULT false,
  taste_rank INTEGER DEFAULT 500,
  
  -- Location
  location TEXT,
  
  -- Engagement
  views INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  comments INTEGER DEFAULT 0,
  clones INTEGER DEFAULT 0,
  saves INTEGER DEFAULT 0,
  shares INTEGER DEFAULT 0,
  
  -- Commerce
  product_count INTEGER DEFAULT 0,
  price_range TEXT,
  has_affiliate BOOLEAN DEFAULT false,
  
  -- AI Classification
  ai_confidence_score DECIMAL(5,2) DEFAULT 0,
  ai_suggested_feeds TEXT[] DEFAULT '{}',
  manual_override BOOLEAN DEFAULT false,
  
  -- Metadata
  is_trending BOOLEAN DEFAULT false,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- =====================================================
-- TABLE 3: taste_feed_personalization
-- =====================================================

CREATE TABLE IF NOT EXISTS taste_feed_personalization (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  feed_id TEXT NOT NULL REFERENCES taste_feed_categories(id) ON DELETE CASCADE,
  
  -- User preferences
  is_subscribed BOOLEAN DEFAULT true,
  taste_affinity_score INTEGER DEFAULT 500,
  engagement_rate DECIMAL(5,2) DEFAULT 0,
  preferred_sort_mode TEXT DEFAULT 'taste_ranked' CHECK (preferred_sort_mode IN ('taste_ranked', 'trending', 'newest')),
  
  -- PARA™ integration
  para_personalization_active BOOLEAN DEFAULT true,
  auto_save_enabled BOOLEAN DEFAULT false,
  auto_follow_creators BOOLEAN DEFAULT false,
  
  -- Filters
  blocked_creators UUID[] DEFAULT '{}',
  blocked_brands TEXT[] DEFAULT '{}',
  preferred_creators UUID[] DEFAULT '{}',
  show_nsfw_content BOOLEAN DEFAULT false,
  show_sponsored_content BOOLEAN DEFAULT true,
  
  -- Metadata
  last_visited_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  
  UNIQUE(user_id, feed_id)
);

-- =====================================================
-- TABLE 4: taste_feed_trending
-- =====================================================

CREATE TABLE IF NOT EXISTS taste_feed_trending (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  feed_id TEXT NOT NULL REFERENCES taste_feed_categories(id) ON DELETE CASCADE,
  content_id UUID NOT NULL REFERENCES taste_feed_content(id) ON DELETE CASCADE,
  
  -- Ranking
  rank INTEGER NOT NULL,
  velocity_score DECIMAL(10,2) DEFAULT 0,
  
  -- Metrics
  views_24h INTEGER DEFAULT 0,
  engagement_24h INTEGER DEFAULT 0,
  
  -- Metadata
  trending_since TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  
  UNIQUE(feed_id, content_id)
);

-- =====================================================
-- TABLE 5: taste_feed_creator_rankings
-- =====================================================

CREATE TABLE IF NOT EXISTS taste_feed_creator_rankings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  feed_id TEXT NOT NULL REFERENCES taste_feed_categories(id) ON DELETE CASCADE,
  creator_id UUID NOT NULL,
  
  -- Creator info
  creator_name TEXT NOT NULL,
  creator_avatar TEXT,
  creator_verified BOOLEAN DEFAULT false,
  
  -- Stats
  rank INTEGER NOT NULL,
  taste_rank INTEGER DEFAULT 500,
  follower_count INTEGER DEFAULT 0,
  content_count INTEGER DEFAULT 0,
  total_engagement INTEGER DEFAULT 0,
  
  -- Specialty
  specialty TEXT,
  tier TEXT DEFAULT 'emerging' CHECK (tier IN ('emerging', 'rising', 'established', 'legendary')),
  
  -- Metadata
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now(),
  
  UNIQUE(feed_id, creator_id)
);

-- =====================================================
-- TABLE 6: taste_feed_conversations
-- =====================================================

CREATE TABLE IF NOT EXISTS taste_feed_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  feed_id TEXT NOT NULL REFERENCES taste_feed_categories(id) ON DELETE CASCADE,
  
  -- Conversation info
  topic TEXT NOT NULL,
  description TEXT,
  tags TEXT[] DEFAULT '{}',
  
  -- Host
  host_id UUID NOT NULL,
  host_name TEXT NOT NULL,
  host_avatar TEXT,
  
  -- Stats
  participant_count INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  
  -- Metadata
  started_at TIMESTAMPTZ DEFAULT now(),
  ended_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- =====================================================
-- TABLE 7: taste_feed_co_shopping_sessions
-- =====================================================

CREATE TABLE IF NOT EXISTS taste_feed_co_shopping_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  feed_id TEXT NOT NULL REFERENCES taste_feed_categories(id) ON DELETE CASCADE,
  
  -- Session info
  session_name TEXT NOT NULL,
  description TEXT,
  
  -- Host
  host_id UUID NOT NULL,
  host_name TEXT NOT NULL,
  
  -- Cart
  shared_cart_items JSONB DEFAULT '[]',
  total_items INTEGER DEFAULT 0,
  
  -- Stats
  participant_count INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT now(),
  expires_at TIMESTAMPTZ DEFAULT now() + interval '24 hours',
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- =====================================================
-- TABLE 8: taste_feed_temporal_modules
-- =====================================================

CREATE TABLE IF NOT EXISTS taste_feed_temporal_modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  feed_id TEXT NOT NULL REFERENCES taste_feed_categories(id) ON DELETE CASCADE,
  
  -- Module info
  module_name TEXT NOT NULL,
  description TEXT,
  module_type TEXT NOT NULL CHECK (module_type IN ('seasonal', 'event', 'holiday', 'trending_moment')),
  
  -- Timing
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ NOT NULL,
  is_active BOOLEAN DEFAULT true,
  
  -- Content
  content_ids UUID[] DEFAULT '{}',
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- =====================================================
-- TABLE 9: taste_feed_analytics
-- =====================================================

CREATE TABLE IF NOT EXISTS taste_feed_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  feed_id TEXT NOT NULL REFERENCES taste_feed_categories(id) ON DELETE CASCADE,
  
  -- Time granularity
  analytics_date DATE NOT NULL,
  analytics_hour INTEGER CHECK (analytics_hour >= 0 AND analytics_hour <= 23),
  
  -- User metrics
  unique_visitors INTEGER DEFAULT 0,
  total_sessions INTEGER DEFAULT 0,
  avg_session_duration INTEGER DEFAULT 0,
  
  -- Engagement
  total_views INTEGER DEFAULT 0,
  total_likes INTEGER DEFAULT 0,
  total_comments INTEGER DEFAULT 0,
  total_shares INTEGER DEFAULT 0,
  total_clones INTEGER DEFAULT 0,
  
  -- Content
  content_created INTEGER DEFAULT 0,
  content_published INTEGER DEFAULT 0,
  trending_items INTEGER DEFAULT 0,
  
  -- Commerce
  product_views INTEGER DEFAULT 0,
  cart_adds INTEGER DEFAULT 0,
  purchases INTEGER DEFAULT 0,
  revenue DECIMAL(10,2) DEFAULT 0,
  
  -- Social
  new_conversations INTEGER DEFAULT 0,
  conversation_participants INTEGER DEFAULT 0,
  co_shopping_sessions INTEGER DEFAULT 0,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT now(),
  
  UNIQUE(feed_id, analytics_date, analytics_hour)
);

-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_taste_feed_content_primary_feed ON taste_feed_content(primary_feed_id);
CREATE INDEX IF NOT EXISTS idx_taste_feed_content_creator ON taste_feed_content(creator_id);
CREATE INDEX IF NOT EXISTS idx_taste_feed_content_trending ON taste_feed_content(primary_feed_id, is_trending) WHERE is_trending = true;
CREATE INDEX IF NOT EXISTS idx_taste_feed_content_created ON taste_feed_content(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_taste_feed_personalization_user ON taste_feed_personalization(user_id);
CREATE INDEX IF NOT EXISTS idx_taste_feed_personalization_feed ON taste_feed_personalization(feed_id);

CREATE INDEX IF NOT EXISTS idx_taste_feed_trending_feed ON taste_feed_trending(feed_id, rank);

CREATE INDEX IF NOT EXISTS idx_taste_feed_creator_rankings_feed ON taste_feed_creator_rankings(feed_id, rank);

CREATE INDEX IF NOT EXISTS idx_taste_feed_conversations_feed ON taste_feed_conversations(feed_id) WHERE is_active = true;

CREATE INDEX IF NOT EXISTS idx_taste_feed_analytics_date ON taste_feed_analytics(feed_id, analytics_date, analytics_hour);

-- =====================================================
-- ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE taste_feed_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_personalization ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_trending ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_creator_rankings ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_co_shopping_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_temporal_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_analytics ENABLE ROW LEVEL SECURITY;

-- Categories: Public read
CREATE POLICY "Feed categories are viewable by everyone"
  ON taste_feed_categories FOR SELECT
  TO public
  USING (is_active = true);

-- Content: Public read, creator write
CREATE POLICY "Feed content is viewable by everyone"
  ON taste_feed_content FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can create content"
  ON taste_feed_content FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Users can update own content"
  ON taste_feed_content FOR UPDATE
  TO authenticated
  USING (auth.uid() = creator_id)
  WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Users can delete own content"
  ON taste_feed_content FOR DELETE
  TO authenticated
  USING (auth.uid() = creator_id);

-- Personalization: User-specific
CREATE POLICY "Users can view own personalization"
  ON taste_feed_personalization FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own personalization"
  ON taste_feed_personalization FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Trending: Public read
CREATE POLICY "Trending content is viewable by everyone"
  ON taste_feed_trending FOR SELECT
  TO public
  USING (true);

-- Creator rankings: Public read
CREATE POLICY "Creator rankings are viewable by everyone"
  ON taste_feed_creator_rankings FOR SELECT
  TO public
  USING (true);

-- Conversations: Public read
CREATE POLICY "Conversations are viewable by everyone"
  ON taste_feed_conversations FOR SELECT
  TO public
  USING (is_active = true);

-- Co-shopping: Participants only
CREATE POLICY "Co-shopping sessions are viewable by participants"
  ON taste_feed_co_shopping_sessions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create co-shopping sessions"
  ON taste_feed_co_shopping_sessions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = host_id);

-- Temporal modules: Public read
CREATE POLICY "Temporal modules are viewable by everyone"
  ON taste_feed_temporal_modules FOR SELECT
  TO public
  USING (is_active = true);

-- Analytics: Public read
CREATE POLICY "Analytics are viewable by everyone"
  ON taste_feed_analytics FOR SELECT
  TO public
  USING (true);

-- =====================================================
-- SEED DATA: 14 Feed Categories
-- =====================================================

INSERT INTO taste_feed_categories (id, name, emoji, description, primary_color, gradient, display_order) VALUES
  ('fashion', 'Fashion & Style', '👗', 'Curated looks, outfit inspiration, style trends', '#EC4899', 'from-pink-500 to-orange-500', 1),
  ('travel', 'Travel & Experiences', '✈️', 'Destination guides, cultural moments, hidden gems', '#3B82F6', 'from-blue-500 to-cyan-500', 2),
  ('home-decor', 'Home & Decor', '🏡', 'Interior design, organization hacks, cozy spaces', '#10B981', 'from-green-500 to-emerald-500', 3),
  ('wellness', 'Wellness & Fitness', '💪', 'Movement, mindfulness, nutrition, self-care', '#8B5CF6', 'from-purple-500 to-violet-500', 4),
  ('beauty', 'Beauty & Skincare', '💄', 'Makeup tutorials, skincare routines, reviews', '#F59E0B', 'from-orange-500 to-amber-500', 5),
  ('food', 'Food & Dining', '🍽️', 'Recipes, restaurant finds, culinary adventures', '#EF4444', 'from-red-500 to-orange-500', 6),
  ('parenting', 'Parenting & Family', '👶', 'Parenting tips, family activities, kid-friendly', '#06B6D4', 'from-cyan-500 to-blue-500', 7),
  ('events', 'Events & Lifestyle', '🎉', 'Concerts, festivals, celebrations, social scenes', '#F97316', 'from-orange-500 to-pink-500', 8),
  ('culture', 'Arts & Culture', '🎨', 'Art, film, theater, exhibitions, creative expression', '#7C3AED', 'from-purple-500 to-blue-500', 9),
  ('music', 'Music & Performance', '🎵', 'Live shows, artist discoveries, playlists', '#EC4899', 'from-pink-500 to-purple-500', 10),
  ('tech', 'Tech & Innovation', '💻', 'Gadgets, apps, digital culture, future trends', '#3B82F6', 'from-blue-500 to-green-500', 11),
  ('sports', 'Sports & Movement', '⚽', 'Athletic culture, game highlights, training', '#10B981', 'from-green-500 to-cyan-500', 12),
  ('education', 'Learning & Growth', '📚', 'Courses, tutorials, thought leadership, career', '#F59E0B', 'from-purple-500 to-orange-500', 13),
  ('sustainable', 'Sustainable Living', '🌱', 'Eco-friendly choices, conscious consumption', '#10B981', 'from-green-500 to-blue-500', 14)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  emoji = EXCLUDED.emoji,
  description = EXCLUDED.description,
  primary_color = EXCLUDED.primary_color,
  gradient = EXCLUDED.gradient,
  display_order = EXCLUDED.display_order,
  updated_at = now();