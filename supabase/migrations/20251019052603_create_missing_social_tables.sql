/*
  # Create Missing Social Actions Tables

  1. New Tables (if not exists)
    - `content_likes` - Track likes on content
    - `content_comments` - User comments
    - `content_saves` - Saved content
    - `product_likes` - Product likes

  2. Security
    - Enable RLS on all new tables
    - Users can manage their own interactions
*/

-- Content Likes Table
CREATE TABLE IF NOT EXISTS content_likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  content_id uuid NOT NULL,
  content_type text NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  UNIQUE(user_id, content_id)
);

-- Content Comments Table
CREATE TABLE IF NOT EXISTS content_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  content_id uuid NOT NULL,
  content_type text NOT NULL,
  comment_text text NOT NULL,
  parent_comment_id uuid REFERENCES content_comments(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- Content Saves Table
CREATE TABLE IF NOT EXISTS content_saves (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  content_id uuid NOT NULL,
  content_type text NOT NULL,
  collection_name text DEFAULT 'default',
  created_at timestamptz DEFAULT now() NOT NULL,
  UNIQUE(user_id, content_id, collection_name)
);

-- Product Likes Table
CREATE TABLE IF NOT EXISTS product_likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  UNIQUE(user_id, product_id)
);

-- Enable RLS (safe to run multiple times)
ALTER TABLE content_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_saves ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_likes ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist to avoid conflicts
DROP POLICY IF EXISTS "Anyone can view likes" ON content_likes;
DROP POLICY IF EXISTS "Users can create their own likes" ON content_likes;
DROP POLICY IF EXISTS "Users can delete their own likes" ON content_likes;
DROP POLICY IF EXISTS "Anyone can view comments" ON content_comments;
DROP POLICY IF EXISTS "Users can create comments" ON content_comments;
DROP POLICY IF EXISTS "Users can update their own comments" ON content_comments;
DROP POLICY IF EXISTS "Users can delete their own comments" ON content_comments;
DROP POLICY IF EXISTS "Users can view their own saves" ON content_saves;
DROP POLICY IF EXISTS "Users can create saves" ON content_saves;
DROP POLICY IF EXISTS "Users can delete their own saves" ON content_saves;
DROP POLICY IF EXISTS "Anyone can view product likes" ON product_likes;
DROP POLICY IF EXISTS "Users can like products" ON product_likes;
DROP POLICY IF EXISTS "Users can unlike products" ON product_likes;

-- Create policies for content_likes
CREATE POLICY "Anyone can view likes"
  ON content_likes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create their own likes"
  ON content_likes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own likes"
  ON content_likes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create policies for content_comments
CREATE POLICY "Anyone can view comments"
  ON content_comments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create comments"
  ON content_comments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own comments"
  ON content_comments FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own comments"
  ON content_comments FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create policies for content_saves
CREATE POLICY "Users can view their own saves"
  ON content_saves FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create saves"
  ON content_saves FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own saves"
  ON content_saves FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create policies for product_likes
CREATE POLICY "Anyone can view product likes"
  ON product_likes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can like products"
  ON product_likes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unlike products"
  ON product_likes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_content_likes_user ON content_likes(user_id);
CREATE INDEX IF NOT EXISTS idx_content_likes_content ON content_likes(content_id);
CREATE INDEX IF NOT EXISTS idx_content_comments_content ON content_comments(content_id);
CREATE INDEX IF NOT EXISTS idx_content_comments_user ON content_comments(user_id);
CREATE INDEX IF NOT EXISTS idx_content_saves_user ON content_saves(user_id);
CREATE INDEX IF NOT EXISTS idx_content_saves_content ON content_saves(content_id);
CREATE INDEX IF NOT EXISTS idx_product_likes_user ON product_likes(user_id);
CREATE INDEX IF NOT EXISTS idx_product_likes_product ON product_likes(product_id);
