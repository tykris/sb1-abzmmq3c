/*
  # Personal Taste Feeds System

  Creates the infrastructure for dedicated, AI-curated personal taste feeds for every user/creator/brand.

  ## New Tables

  1. `user_taste_feeds` - Dedicated feed for each user
  2. `taste_feed_folders` - Organized collections
  3. `taste_feed_highlights` - Individual posts
  4. `taste_ai_rankings` - AI-powered ranking
  5. `taste_feed_shoppable_products` - Linked products
  6. `taste_feed_folder_cta_clicks` - CTA tracking

  ## Security
  - RLS enabled on all tables
  - Public read for published content
  - Owners can manage their feeds
*/

-- User Taste Feeds
CREATE TABLE IF NOT EXISTS user_taste_feeds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  slug text UNIQUE NOT NULL,
  display_name text NOT NULL,
  bio text,
  avatar_url text,
  cover_image_url text,
  feed_type text NOT NULL DEFAULT 'personal' CHECK (feed_type IN ('personal', 'creator', 'brand')),
  is_published boolean DEFAULT true,
  is_verified boolean DEFAULT false,
  total_highlights integer DEFAULT 0,
  total_folders integer DEFAULT 0,
  total_views integer DEFAULT 0,
  total_clones integer DEFAULT 0,
  taste_score numeric(5,2) DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Taste Feed Folders
CREATE TABLE IF NOT EXISTS taste_feed_folders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  feed_id uuid NOT NULL REFERENCES user_taste_feeds(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  slug text NOT NULL,
  cover_image_url text,
  folder_type text DEFAULT 'general' CHECK (folder_type IN ('general', 'collection', 'series', 'campaign', 'event')),
  display_order integer DEFAULT 0,
  is_published boolean DEFAULT true,
  is_featured boolean DEFAULT false,
  highlight_count integer DEFAULT 0,
  total_views integer DEFAULT 0,
  total_clones integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  metadata jsonb DEFAULT '{}'::jsonb,
  UNIQUE(feed_id, slug)
);

-- Taste Feed Highlights
CREATE TABLE IF NOT EXISTS taste_feed_highlights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  folder_id uuid NOT NULL REFERENCES taste_feed_folders(id) ON DELETE CASCADE,
  feed_id uuid NOT NULL REFERENCES user_taste_feeds(id) ON DELETE CASCADE,
  content_type text NOT NULL CHECK (content_type IN ('pov', 'folder', 'highlight', 'shoppable', 'conversation', 'review', 'clone', 'event', 'recipe', 'travel', 'wellness', 'media', 'local', 'challenge', 'transformation', 'collab', 'cultural')),
  title text NOT NULL,
  description text,
  media_url text NOT NULL,
  media_type text DEFAULT 'image' CHECK (media_type IN ('image', 'video', 'carousel')),
  thumbnail_url text,
  duration integer,
  item_count integer,
  display_order integer DEFAULT 0,
  is_published boolean DEFAULT true,
  is_featured boolean DEFAULT false,
  views integer DEFAULT 0,
  likes integer DEFAULT 0,
  comments integer DEFAULT 0,
  clones integer DEFAULT 0,
  saves integer DEFAULT 0,
  shares integer DEFAULT 0,
  ai_ranking_score numeric(5,2) DEFAULT 0,
  taste_relevance_score numeric(5,2) DEFAULT 0,
  clone_traction_score numeric(5,2) DEFAULT 0,
  cultural_relevance_score numeric(5,2) DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Taste AI Rankings
CREATE TABLE IF NOT EXISTS taste_ai_rankings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  highlight_id uuid NOT NULL REFERENCES taste_feed_highlights(id) ON DELETE CASCADE,
  viewer_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  ranking_type text NOT NULL CHECK (ranking_type IN ('taste_graph', 'clone_traction', 'use_case', 'mood', 'cultural', 'combined')),
  score numeric(5,2) NOT NULL DEFAULT 0,
  factors jsonb DEFAULT '{}'::jsonb,
  context jsonb DEFAULT '{}'::jsonb,
  calculated_at timestamptz DEFAULT now(),
  expires_at timestamptz,
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Shoppable Products
CREATE TABLE IF NOT EXISTS taste_feed_shoppable_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  highlight_id uuid NOT NULL REFERENCES taste_feed_highlights(id) ON DELETE CASCADE,
  product_name text NOT NULL,
  brand text,
  price numeric(10,2),
  currency text DEFAULT 'USD',
  product_url text,
  affiliate_link text,
  image_url text,
  position_x numeric(5,2),
  position_y numeric(5,2),
  is_featured boolean DEFAULT false,
  clone_count integer DEFAULT 0,
  purchase_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Folder CTA Tracking
CREATE TABLE IF NOT EXISTS taste_feed_folder_cta_clicks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  highlight_id uuid NOT NULL REFERENCES taste_feed_highlights(id) ON DELETE CASCADE,
  folder_id uuid NOT NULL REFERENCES taste_feed_folders(id) ON DELETE CASCADE,
  viewer_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  clicked_at timestamptz DEFAULT now(),
  source text DEFAULT 'feed',
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_user_taste_feeds_slug ON user_taste_feeds(slug);
CREATE INDEX IF NOT EXISTS idx_user_taste_feeds_user_id ON user_taste_feeds(user_id);
CREATE INDEX IF NOT EXISTS idx_taste_feed_folders_feed_id ON taste_feed_folders(feed_id);
CREATE INDEX IF NOT EXISTS idx_taste_feed_highlights_folder_id ON taste_feed_highlights(folder_id);
CREATE INDEX IF NOT EXISTS idx_taste_feed_highlights_feed_id ON taste_feed_highlights(feed_id);
CREATE INDEX IF NOT EXISTS idx_taste_feed_highlights_ai_ranking ON taste_feed_highlights(ai_ranking_score DESC);
CREATE INDEX IF NOT EXISTS idx_taste_ai_rankings_highlight_id ON taste_ai_rankings(highlight_id);
CREATE INDEX IF NOT EXISTS idx_taste_ai_rankings_viewer_id ON taste_ai_rankings(viewer_id);
CREATE INDEX IF NOT EXISTS idx_taste_feed_shoppable_highlight_id ON taste_feed_shoppable_products(highlight_id);

-- Enable RLS
ALTER TABLE user_taste_feeds ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_folders ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_highlights ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_ai_rankings ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_shoppable_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE taste_feed_folder_cta_clicks ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Anyone can view published feeds"
  ON user_taste_feeds FOR SELECT
  USING (is_published = true);

CREATE POLICY "Users can manage own feed"
  ON user_taste_feeds FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Anyone can view published folders"
  ON taste_feed_folders FOR SELECT
  USING (is_published = true);

CREATE POLICY "Users can manage own folders"
  ON taste_feed_folders FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_taste_feeds
      WHERE user_taste_feeds.id = taste_feed_folders.feed_id
      AND user_taste_feeds.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_taste_feeds
      WHERE user_taste_feeds.id = taste_feed_folders.feed_id
      AND user_taste_feeds.user_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can view published highlights"
  ON taste_feed_highlights FOR SELECT
  USING (is_published = true);

CREATE POLICY "Users can manage own highlights"
  ON taste_feed_highlights FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_taste_feeds
      WHERE user_taste_feeds.id = taste_feed_highlights.feed_id
      AND user_taste_feeds.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_taste_feeds
      WHERE user_taste_feeds.id = taste_feed_highlights.feed_id
      AND user_taste_feeds.user_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can view AI rankings"
  ON taste_ai_rankings FOR SELECT
  USING (true);

CREATE POLICY "System can insert AI rankings"
  ON taste_ai_rankings FOR INSERT
  WITH CHECK (true);

CREATE POLICY "System can update AI rankings"
  ON taste_ai_rankings FOR UPDATE
  USING (true);

CREATE POLICY "Anyone can view shoppable products"
  ON taste_feed_shoppable_products FOR SELECT
  USING (true);

CREATE POLICY "Users can manage own products"
  ON taste_feed_shoppable_products FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM taste_feed_highlights h
      JOIN user_taste_feeds f ON f.id = h.feed_id
      WHERE h.id = taste_feed_shoppable_products.highlight_id
      AND f.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM taste_feed_highlights h
      JOIN user_taste_feeds f ON f.id = h.feed_id
      WHERE h.id = taste_feed_shoppable_products.highlight_id
      AND f.user_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can insert CTA clicks"
  ON taste_feed_folder_cta_clicks FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can view own CTA clicks"
  ON taste_feed_folder_cta_clicks FOR SELECT
  TO authenticated
  USING (auth.uid() = viewer_id);
