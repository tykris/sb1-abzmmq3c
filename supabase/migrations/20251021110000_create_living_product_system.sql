/*
  # Living Product System - Immersive Highlight Viewer

  ## Overview
  Transforms static products into living, interactive experiences with real-time
  tracking of clones, peer interactions, and AI-powered context detection.

  ## New Tables

  ### `living_products`
  Tracks products as living entities with real-time interaction data
  - `id` (uuid, primary key)
  - `name` (text) - Product name
  - `brand` (text) - Brand name
  - `price` (numeric) - Product price
  - `currency` (text) - Currency code
  - `image_url` (text) - Product image
  - `clone_count` (integer) - Real-time clone counter
  - `peer_highlights_count` (integer) - Number of peer style examples
  - `average_rating` (numeric) - Average peer rating
  - `cultural_origin` (text) - Cultural context
  - `quick_facts` (jsonb) - Array of quick facts about the product
  - `ai_detected_contexts` (jsonb) - AI-detected styling contexts
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `product_hotspots`
  Interactive video hotspots linked to products
  - `id` (uuid, primary key)
  - `video_id` (uuid) - Reference to video/highlight
  - `product_id` (uuid) - Reference to living_products
  - `timestamp` (numeric) - When hotspot appears in video (seconds)
  - `position_x` (numeric) - Horizontal position (0-100%)
  - `position_y` (numeric) - Vertical position (0-100%)
  - `duration` (numeric) - How long hotspot is visible (seconds)
  - `interaction_count` (integer) - Number of taps/clicks
  - `created_at` (timestamptz)

  ### `product_clones`
  Tracks every purchase/resale derived from a product
  - `id` (uuid, primary key)
  - `product_id` (uuid) - Reference to living_products
  - `user_id` (uuid) - User who cloned
  - `source_video_id` (uuid) - Video that inspired the clone
  - `clone_type` (text) - 'purchase' or 'resale'
  - `price_paid` (numeric) - Amount paid
  - `size` (text) - Product size
  - `color` (text) - Product color
  - `created_at` (timestamptz)

  ### `peer_highlights`
  User-generated styling examples showing how others wore products
  - `id` (uuid, primary key)
  - `product_id` (uuid) - Reference to living_products
  - `user_id` (uuid) - User who created highlight
  - `image_url` (text) - Styling photo
  - `video_url` (text, nullable) - Optional styling video
  - `context` (text) - "Perfect for evening events", etc.
  - `rating` (integer) - 1-5 stars
  - `face_pin_verified` (boolean) - FacePin verification status
  - `likes_count` (integer) - Community engagement
  - `created_at` (timestamptz)

  ### `ai_product_detections`
  AI-detected products in video frames
  - `id` (uuid, primary key)
  - `video_id` (uuid) - Video being analyzed
  - `product_id` (uuid, nullable) - Matched product if found
  - `detected_name` (text) - AI-detected product name
  - `confidence` (numeric) - Detection confidence (0-1)
  - `timestamp` (numeric) - When detected in video
  - `bounding_box` (jsonb) - Detection coordinates
  - `created_at` (timestamptz)

  ### `moment_maps`
  Timeline breakdown of video content showing key moments
  - `id` (uuid, primary key)
  - `video_id` (uuid) - Video being mapped
  - `timestamp` (numeric) - Moment timestamp in video
  - `title` (text) - "Opening Look", "Close-up Details"
  - `description` (text) - Moment description
  - `thumbnail_url` (text) - Frame capture
  - `product_ids` (jsonb) - Array of product IDs visible
  - `created_at` (timestamptz)

  ### `smart_drawer_interactions`
  Tracks interactions with Smart Drawer product panels
  - `id` (uuid, primary key)
  - `user_id` (uuid) - User interacting
  - `product_id` (uuid) - Product viewed
  - `video_id` (uuid) - Source video
  - `action_type` (text) - 'view', 'quick_purchase', 'more_like_this', 'share'
  - `duration` (integer) - Time spent (seconds)
  - `resulted_in_purchase` (boolean) - Conversion tracking
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Users can view all living product data
  - Only authenticated users can create clones and peer highlights
  - Smart drawer interactions are tracked per user
*/

-- Living Products Table
CREATE TABLE IF NOT EXISTS living_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  brand text NOT NULL,
  price numeric NOT NULL,
  currency text DEFAULT 'USD',
  image_url text NOT NULL,
  clone_count integer DEFAULT 0,
  peer_highlights_count integer DEFAULT 0,
  average_rating numeric DEFAULT 0,
  cultural_origin text,
  quick_facts jsonb DEFAULT '[]'::jsonb,
  ai_detected_contexts jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE living_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view living products"
  ON living_products FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can create living products"
  ON living_products FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Product Hotspots Table
CREATE TABLE IF NOT EXISTS product_hotspots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid NOT NULL,
  product_id uuid REFERENCES living_products(id) ON DELETE CASCADE,
  timestamp numeric NOT NULL,
  position_x numeric NOT NULL CHECK (position_x >= 0 AND position_x <= 100),
  position_y numeric NOT NULL CHECK (position_y >= 0 AND position_y <= 100),
  duration numeric DEFAULT 3,
  interaction_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE product_hotspots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view product hotspots"
  ON product_hotspots FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can create hotspots"
  ON product_hotspots FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Product Clones Table
CREATE TABLE IF NOT EXISTS product_clones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES living_products(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  source_video_id uuid NOT NULL,
  clone_type text NOT NULL CHECK (clone_type IN ('purchase', 'resale')),
  price_paid numeric NOT NULL,
  size text,
  color text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE product_clones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own clones"
  ON product_clones FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create clones"
  ON product_clones FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Peer Highlights Table
CREATE TABLE IF NOT EXISTS peer_highlights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES living_products(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  image_url text NOT NULL,
  video_url text,
  context text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  face_pin_verified boolean DEFAULT false,
  likes_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE peer_highlights ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view peer highlights"
  ON peer_highlights FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can create peer highlights"
  ON peer_highlights FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own peer highlights"
  ON peer_highlights FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- AI Product Detections Table
CREATE TABLE IF NOT EXISTS ai_product_detections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid NOT NULL,
  product_id uuid REFERENCES living_products(id) ON DELETE SET NULL,
  detected_name text NOT NULL,
  confidence numeric NOT NULL CHECK (confidence >= 0 AND confidence <= 1),
  timestamp numeric NOT NULL,
  bounding_box jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ai_product_detections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view AI detections"
  ON ai_product_detections FOR SELECT
  TO public
  USING (true);

CREATE POLICY "System can create AI detections"
  ON ai_product_detections FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Moment Maps Table
CREATE TABLE IF NOT EXISTS moment_maps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid NOT NULL,
  timestamp numeric NOT NULL,
  title text NOT NULL,
  description text,
  thumbnail_url text NOT NULL,
  product_ids jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE moment_maps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view moment maps"
  ON moment_maps FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can create moment maps"
  ON moment_maps FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Smart Drawer Interactions Table
CREATE TABLE IF NOT EXISTS smart_drawer_interactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  product_id uuid REFERENCES living_products(id) ON DELETE CASCADE,
  video_id uuid NOT NULL,
  action_type text NOT NULL CHECK (action_type IN ('view', 'quick_purchase', 'more_like_this', 'share')),
  duration integer DEFAULT 0,
  resulted_in_purchase boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE smart_drawer_interactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own interactions"
  ON smart_drawer_interactions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create interactions"
  ON smart_drawer_interactions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Indexes for Performance
CREATE INDEX IF NOT EXISTS idx_product_hotspots_video ON product_hotspots(video_id);
CREATE INDEX IF NOT EXISTS idx_product_hotspots_product ON product_hotspots(product_id);
CREATE INDEX IF NOT EXISTS idx_product_hotspots_timestamp ON product_hotspots(timestamp);

CREATE INDEX IF NOT EXISTS idx_product_clones_product ON product_clones(product_id);
CREATE INDEX IF NOT EXISTS idx_product_clones_user ON product_clones(user_id);
CREATE INDEX IF NOT EXISTS idx_product_clones_created ON product_clones(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_peer_highlights_product ON peer_highlights(product_id);
CREATE INDEX IF NOT EXISTS idx_peer_highlights_user ON peer_highlights(user_id);
CREATE INDEX IF NOT EXISTS idx_peer_highlights_rating ON peer_highlights(rating DESC);

CREATE INDEX IF NOT EXISTS idx_ai_detections_video ON ai_product_detections(video_id);
CREATE INDEX IF NOT EXISTS idx_ai_detections_product ON ai_product_detections(product_id);
CREATE INDEX IF NOT EXISTS idx_ai_detections_timestamp ON ai_product_detections(timestamp);

CREATE INDEX IF NOT EXISTS idx_moment_maps_video ON moment_maps(video_id);
CREATE INDEX IF NOT EXISTS idx_moment_maps_timestamp ON moment_maps(timestamp);

CREATE INDEX IF NOT EXISTS idx_smart_drawer_user ON smart_drawer_interactions(user_id);
CREATE INDEX IF NOT EXISTS idx_smart_drawer_product ON smart_drawer_interactions(product_id);
CREATE INDEX IF NOT EXISTS idx_smart_drawer_created ON smart_drawer_interactions(created_at DESC);

-- Trigger to update living_products.updated_at
CREATE OR REPLACE FUNCTION update_living_product_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_living_products_timestamp
  BEFORE UPDATE ON living_products
  FOR EACH ROW
  EXECUTE FUNCTION update_living_product_timestamp();

-- Function to increment clone count
CREATE OR REPLACE FUNCTION increment_clone_count(product_uuid uuid)
RETURNS void AS $$
BEGIN
  UPDATE living_products
  SET clone_count = clone_count + 1,
      updated_at = now()
  WHERE id = product_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to update average rating
CREATE OR REPLACE FUNCTION update_product_rating(product_uuid uuid)
RETURNS void AS $$
BEGIN
  UPDATE living_products
  SET average_rating = (
    SELECT COALESCE(AVG(rating), 0)
    FROM peer_highlights
    WHERE product_id = product_uuid
  ),
  peer_highlights_count = (
    SELECT COUNT(*)
    FROM peer_highlights
    WHERE product_id = product_uuid
  ),
  updated_at = now()
  WHERE id = product_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to increment hotspot interaction count
CREATE OR REPLACE FUNCTION increment_hotspot_interaction(hotspot_uuid uuid)
RETURNS void AS $$
BEGIN
  UPDATE product_hotspots
  SET interaction_count = interaction_count + 1
  WHERE id = hotspot_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto-update clone count when clone created
CREATE OR REPLACE FUNCTION auto_increment_clone_count()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM increment_clone_count(NEW.product_id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER clone_created_trigger
  AFTER INSERT ON product_clones
  FOR EACH ROW
  EXECUTE FUNCTION auto_increment_clone_count();

-- Trigger to auto-update rating when peer highlight created
CREATE OR REPLACE FUNCTION auto_update_rating()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM update_product_rating(NEW.product_id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER peer_highlight_created_trigger
  AFTER INSERT ON peer_highlights
  FOR EACH ROW
  EXECUTE FUNCTION auto_update_rating();

CREATE TRIGGER peer_highlight_updated_trigger
  AFTER UPDATE ON peer_highlights
  FOR EACH ROW
  EXECUTE FUNCTION auto_update_rating();
