/*
  # Taste Feeds System - Complete Implementation

  ## Overview
  Creates the complete database infrastructure for the Taste Feeds system with 12 cultural interest channels.

  ## New Tables

  ### 1. `taste_feed_channels`
  - Defines the 12 category feeds (Fashion, Travel, Beauty, etc.)
  - Tracks channel metadata, engagement stats, and monetization data

  ### 2. `taste_feed_content`
  - All content posted to taste feeds
  - Supports folders, POVs, and highlights
  - Full engagement tracking and commerce integration

  ### 3. `taste_feed_subscriptions`
  - User subscriptions to specific feed channels
  - Personalization preferences

  ### 4. `taste_feed_analytics`
  - Real-time analytics for feed performance
  - Content performance tracking

  ## Security
  - Full RLS policies for all tables
  - User-specific data access
  - Public read for feed channels

  ## Performance
  - Indexes on all foreign keys
  - Composite indexes for common queries
  - Optimized for feed loading and content discovery
*/

-- =====================================================
-- TABLE 1: taste_feed_channels
-- =====================================================

CREATE TABLE IF NOT EXISTS taste_feed_channels (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  label TEXT NOT NULL,
  emoji TEXT NOT NULL,
  description TEXT,
  tagline TEXT,
  gradient_from TEXT DEFAULT '#06B6D4',
  gradient_to TEXT DEFAULT '#3B82F6',

  -- Stats
  total_content INTEGER DEFAULT 0,
  total_creators INTEGER DEFAULT 0,
  total_products INTEGER DEFAULT 0,
  trending_count INTEGER DEFAULT 0,
  conversation_count INTEGER DEFAULT 0,

  -- Engagement
  avg_engagement_rate DECIMAL(5,2) DEFAULT 0,
  total_views BIGINT DEFAULT 0,
  total_likes BIGINT DEFAULT 0,

  -- Monetization
  cpc_rate DECIMAL(10,2) DEFAULT 0.50,
  cpm_rate DECIMAL(10,2) DEFAULT 5.00,

  -- Metadata
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- =====================================================
-- TABLE 2: taste_feed_content
-- =====================================================

CREATE TABLE IF NOT EXISTS taste_feed_content (
  id TEXT PRIMARY KEY,
  channel_id TEXT NOT NULL REFERENCES taste_feed_channels(id) ON DELETE CASCADE,

  -- Content Type
  content_type TEXT NOT NULL CHECK (content_type IN ('folder', 'pov', 'highlight')),
  media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video', 'carousel')),

  -- Content Data
  title TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT,
  media_urls TEXT[], -- Array of media URLs for carousels
  duration INTEGER, -- Video duration in seconds
  item_count INTEGER, -- For carousels

  -- Creator
  creator_id TEXT NOT NULL,
  creator_name TEXT NOT NULL,
  creator_avatar TEXT,
  creator_verified BOOLEAN DEFAULT false,
  creator_taste_rank INTEGER DEFAULT 500,

  -- Engagement
  views INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  comments INTEGER DEFAULT 0,
  clones INTEGER DEFAULT 0,
  saves INTEGER DEFAULT 0,
  shares INTEGER DEFAULT 0,

  -- Commerce
  product_count INTEGER DEFAULT 0,
  price_min DECIMAL(10,2),
  price_max DECIMAL(10,2),
  has_affiliate BOOLEAN DEFAULT false,

  -- Metadata
  location TEXT,
  clone_type TEXT CHECK (clone_type IN ('product', 'outfit', 'service', 'experience', 'resale', 'affiliate', 'guide')),
  clone_count INTEGER DEFAULT 0,
  is_cloneable BOOLEAN DEFAULT false,
  is_trending BOOLEAN DEFAULT false,
  is_featured BOOLEAN DEFAULT false,
  is_sponsored BOOLEAN DEFAULT false,

  -- AI/Personalization
  taste_score DECIMAL(5,2) DEFAULT 0,
  cultural_context JSONB DEFAULT '{}',
  tags TEXT[] DEFAULT '{}',

  -- Timestamps
  published_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- =====================================================
-- TABLE 3: taste_feed_subscriptions
-- =====================================================

CREATE TABLE IF NOT EXISTS taste_feed_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  channel_id TEXT NOT NULL REFERENCES taste_feed_channels(id) ON DELETE CASCADE,

  -- Preferences
  notification_enabled BOOLEAN DEFAULT true,
  sort_preference TEXT DEFAULT 'taste_ranked' CHECK (sort_preference IN ('taste_ranked', 'trending', 'newest', 'peer_picks')),

  -- Metadata
  subscribed_at TIMESTAMPTZ DEFAULT now(),
  last_viewed_at TIMESTAMPTZ,

  UNIQUE(user_id, channel_id)
);

-- =====================================================
-- TABLE 4: taste_feed_analytics
-- =====================================================

CREATE TABLE IF NOT EXISTS taste_feed_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- References
  content_id TEXT NOT NULL REFERENCES taste_feed_content(id) ON DELETE CASCADE,
  channel_id TEXT NOT NULL REFERENCES taste_feed_channels(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,

  -- Event Data
  event_type TEXT NOT NULL CHECK (event_type IN ('view', 'like', 'comment', 'share', 'clone', 'save')),
  event_data JSONB DEFAULT '{}',

  -- Context
  view_duration INTEGER, -- Seconds
  source TEXT, -- 'feed', 'search', 'profile', etc.

  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT now()
);

-- =====================================================
-- INDEXES
-- =====================================================

-- taste_feed_content indexes
CREATE INDEX IF NOT EXISTS idx_taste_feed_content_channel ON taste_feed_content(channel_id);
CREATE INDEX IF NOT EXISTS idx_taste_feed_content_creator ON taste_feed_content(creator_id);
CREATE INDEX IF NOT EXISTS idx_taste_feed_content_published ON taste_feed_content(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_taste_feed_content_trending ON taste_feed_content(is_trending, published_at DESC) WHERE is_trending = true;
CREATE INDEX IF NOT EXISTS idx_taste_feed_content_featured ON taste_feed_content(is_featured, published_at DESC) WHERE is_featured = true;
CREATE INDEX IF NOT EXISTS idx_taste_feed_content_engagement ON taste_feed_content(channel_id, likes DESC, views DESC);

-- taste_feed_subscriptions indexes
CREATE INDEX IF NOT EXISTS idx_taste_feed_subscriptions_user ON taste_feed_subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_taste_feed_subscriptions_channel ON taste_feed_subscriptions(channel_id);

-- taste_feed_analytics indexes
CREATE INDEX IF NOT EXISTS idx_taste_feed_analytics_content ON taste_feed_analytics(content_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_taste_feed_analytics_channel ON taste_feed_analytics(channel_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_taste_feed_analytics_user ON taste_feed_analytics(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_taste_feed_analytics_event ON taste_feed_analytics(event_type, created_at DESC);

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================

-- Enable RLS
ALTER TABLE taste_feed_channels ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_analytics ENABLE ROW LEVEL SECURITY;

-- taste_feed_channels policies (public read)
CREATE POLICY "Feed channels are viewable by everyone"
  ON taste_feed_channels FOR SELECT
  TO public
  USING (is_active = true);

-- taste_feed_content policies (public read, creator write)
CREATE POLICY "Feed content is viewable by everyone"
  ON taste_feed_content FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can create their own content"
  ON taste_feed_content FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid()::text = creator_id);

CREATE POLICY "Users can update their own content"
  ON taste_feed_content FOR UPDATE
  TO authenticated
  USING (auth.uid()::text = creator_id)
  WITH CHECK (auth.uid()::text = creator_id);

CREATE POLICY "Users can delete their own content"
  ON taste_feed_content FOR DELETE
  TO authenticated
  USING (auth.uid()::text = creator_id);

-- taste_feed_subscriptions policies
CREATE POLICY "Users can view their own subscriptions"
  ON taste_feed_subscriptions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own subscriptions"
  ON taste_feed_subscriptions FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- taste_feed_analytics policies
CREATE POLICY "Users can create analytics events"
  ON taste_feed_analytics FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own analytics"
  ON taste_feed_analytics FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- SEED DATA: 12 Feed Channels
-- =====================================================

INSERT INTO taste_feed_channels (id, name, label, emoji, description, tagline, gradient_from, gradient_to, display_order) VALUES
  ('fashion', 'Fashion & Style', 'Fashion', '👗', 'Curated looks, outfit inspiration, style trends', 'Your runway, your rules', '#EC4899', '#F59E0B', 1),
  ('travel', 'Travel & Experiences', 'Travel', '✈️', 'Destination guides, cultural moments, hidden gems', 'Explore your world', '#3B82F6', '#06B6D4', 2),
  ('home-decor', 'Home & Decor', 'Home', '🏠', 'Interior design, organization hacks, cozy spaces', 'Design your sanctuary', '#10B981', '#059669', 3),
  ('wellness', 'Wellness & Fitness', 'Wellness', '🧘', 'Movement, mindfulness, nutrition, self-care', 'Move with intention', '#8B5CF6', '#EC4899', 4),
  ('beauty', 'Beauty & Skincare', 'Beauty', '💄', 'Makeup tutorials, skincare routines, product reviews', 'Your best self', '#F59E0B', '#EF4444', 5),
  ('food', 'Food & Dining', 'Food', '🍽️', 'Recipes, restaurant finds, culinary adventures', 'Savor every bite', '#EF4444', '#F97316', 6),
  ('parenting', 'Parenting & Family', 'Parenting', '👶', 'Parenting tips, family activities, kid-friendly finds', 'Raise your tribe', '#06B6D4', '#3B82F6', 7),
  ('events', 'Events & Lifestyle', 'Events', '🎉', 'Concerts, festivals, celebrations, social scenes', 'Live your moments', '#F59E0B', '#EC4899', 8),
  ('culture', 'Arts & Culture', 'Culture', '🎨', 'Art, film, theater, exhibitions, creative expression', 'Feed your mind', '#8B5CF6', '#3B82F6', 9),
  ('music', 'Music & Performance', 'Music', '🎵', 'Live shows, artist discoveries, playlists', 'Feel the rhythm', '#EC4899', '#8B5CF6', 10),
  ('tech', 'Tech & Innovation', 'Tech', '💻', 'Gadgets, apps, digital culture, future trends', 'Stay ahead', '#3B82F6', '#10B981', 11),
  ('sports', 'Sports & Movement', 'Sports', '⚽', 'Athletic culture, game highlights, training', 'Play your game', '#10B981', '#06B6D4', 12)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  label = EXCLUDED.label,
  emoji = EXCLUDED.emoji,
  description = EXCLUDED.description,
  tagline = EXCLUDED.tagline,
  gradient_from = EXCLUDED.gradient_from,
  gradient_to = EXCLUDED.gradient_to,
  display_order = EXCLUDED.display_order,
  updated_at = now();

-- =====================================================
-- SEED DATA: Sample Content for Each Feed
-- =====================================================

-- Fashion content
INSERT INTO taste_feed_content (id, channel_id, content_type, media_type, title, description, thumbnail_url, creator_id, creator_name, creator_verified, creator_taste_rank, views, likes, comments, clones, saves, product_count, price_min, price_max, has_affiliate, location, clone_type, is_cloneable, is_trending) VALUES
  ('fashion-1', 'fashion', 'folder', 'carousel', 'Summer Capsule Wardrobe', '15 essential pieces for effortless summer style', 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800', 'user_emma', 'Emma Chen', true, 850, 45820, 3420, 287, 156, 892, 8, 29.99, 189.00, true, 'Los Angeles, CA', 'outfit', true, true),
  ('fashion-2', 'fashion', 'pov', 'video', 'GRWM: Coffee Run Aesthetic', 'Quick morning routine + my go-to cafe look', 'https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=800', 'user_maya', 'Maya Rodriguez', false, 720, 28340, 2150, 178, 89, 534, 5, 19.99, 120.00, true, 'New York, NY', 'product', true, false);

-- Travel content
INSERT INTO taste_feed_content (id, channel_id, content_type, media_type, title, description, thumbnail_url, creator_id, creator_name, creator_verified, creator_taste_rank, views, likes, comments, clones, saves, product_count, price_min, price_max, has_affiliate, location, clone_type, is_cloneable, is_trending) VALUES
  ('travel-1', 'travel', 'folder', 'carousel', 'Tokyo Street Food Guide', 'Hidden gems in Shibuya and Harajuku', 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800', 'user_jordan', 'Jordan Lee', true, 920, 62450, 4890, 412, 234, 1250, 12, 5.00, 30.00, true, 'Tokyo, Japan', 'experience', true, true),
  ('travel-2', 'travel', 'pov', 'image', 'Bali Villa Tour', 'Our private infinity pool oasis in Ubud', 'https://images.pexels.com/photos/1320686/pexels-photo-1320686.jpeg?auto=compress&cs=tinysrgb&w=800', 'user_alex', 'Alex Kim', true, 780, 41230, 3120, 298, 145, 980, 3, 150.00, 400.00, true, 'Bali, Indonesia', 'service', true, false);

-- Beauty content
INSERT INTO taste_feed_content (id, channel_id, content_type, media_type, title, description, thumbnail_url, creator_id, creator_name, creator_verified, creator_taste_rank, views, likes, comments, clones, saves, product_count, price_min, price_max, has_affiliate, location, clone_type, is_cloneable) VALUES
  ('beauty-1', 'beauty', 'pov', 'video', 'Glass Skin Routine', 'Korean skincare secrets for glowing skin', 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800', 'user_sofia', 'Sofia Martinez', true, 890, 52340, 4120, 387, 198, 1120, 7, 12.99, 68.00, true, 'Seoul, South Korea', 'product', true);

-- Update channel stats with sample data
UPDATE taste_feed_channels SET
  total_content = (SELECT COUNT(*) FROM taste_feed_content WHERE channel_id = taste_feed_channels.id),
  total_creators = (SELECT COUNT(DISTINCT creator_id) FROM taste_feed_content WHERE channel_id = taste_feed_channels.id),
  trending_count = (SELECT COUNT(*) FROM taste_feed_content WHERE channel_id = taste_feed_channels.id AND is_trending = true),
  total_views = (SELECT COALESCE(SUM(views), 0) FROM taste_feed_content WHERE channel_id = taste_feed_channels.id),
  total_likes = (SELECT COALESCE(SUM(likes), 0) FROM taste_feed_content WHERE channel_id = taste_feed_channels.id),
  updated_at = now();

-- =====================================================
-- HELPER FUNCTIONS
-- =====================================================

-- Function to update channel stats
CREATE OR REPLACE FUNCTION update_channel_stats()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE taste_feed_channels SET
    total_content = (SELECT COUNT(*) FROM taste_feed_content WHERE channel_id = NEW.channel_id),
    total_views = (SELECT COALESCE(SUM(views), 0) FROM taste_feed_content WHERE channel_id = NEW.channel_id),
    total_likes = (SELECT COALESCE(SUM(likes), 0) FROM taste_feed_content WHERE channel_id = NEW.channel_id),
    trending_count = (SELECT COUNT(*) FROM taste_feed_content WHERE channel_id = NEW.channel_id AND is_trending = true),
    updated_at = now()
  WHERE id = NEW.channel_id;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update channel stats
CREATE TRIGGER update_channel_stats_trigger
  AFTER INSERT OR UPDATE ON taste_feed_content
  FOR EACH ROW
  EXECUTE FUNCTION update_channel_stats();

-- Function to track content engagement
CREATE OR REPLACE FUNCTION track_taste_feed_engagement(
  p_content_id TEXT,
  p_event_type TEXT,
  p_user_id UUID DEFAULT NULL
)
RETURNS VOID AS $$
BEGIN
  -- Insert analytics event
  INSERT INTO taste_feed_analytics (content_id, channel_id, user_id, event_type)
  SELECT p_content_id, channel_id, p_user_id, p_event_type
  FROM taste_feed_content
  WHERE id = p_content_id;

  -- Update content engagement counts
  CASE p_event_type
    WHEN 'like' THEN
      UPDATE taste_feed_content SET likes = likes + 1 WHERE id = p_content_id;
    WHEN 'comment' THEN
      UPDATE taste_feed_content SET comments = comments + 1 WHERE id = p_content_id;
    WHEN 'share' THEN
      UPDATE taste_feed_content SET shares = shares + 1 WHERE id = p_content_id;
    WHEN 'clone' THEN
      UPDATE taste_feed_content SET clones = clones + 1 WHERE id = p_content_id;
    WHEN 'save' THEN
      UPDATE taste_feed_content SET saves = saves + 1 WHERE id = p_content_id;
    WHEN 'view' THEN
      UPDATE taste_feed_content SET views = views + 1 WHERE id = p_content_id;
  END CASE;
END;
$$ LANGUAGE plpgsql;
