/*
  # Add Video-Specific Features

  1. Updates
    - Add video duration field
    - Add aspect ratio field
    - Add thumbnail URL field
    - Add user_id reference for content ownership

  2. Security
    - Users can only update/delete their own content
*/

-- Add video-specific fields to taste_feed_content if they don't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'duration'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN duration integer;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'aspect_ratio'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN aspect_ratio text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'thumbnail_url'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN thumbnail_url text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'user_id'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN user_id uuid REFERENCES users(id) ON DELETE CASCADE;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'category'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN category text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'tags'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN tags text[] DEFAULT '{}';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'location'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN location text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'is_shoppable'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN is_shoppable boolean DEFAULT false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'product_tags'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN product_tags text[] DEFAULT '{}';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'privacy_level'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN privacy_level text DEFAULT 'public' CHECK (privacy_level IN ('public', 'followers', 'private'));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'likes_count'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN likes_count integer DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'comments_count'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN comments_count integer DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'shares_count'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN shares_count integer DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'taste_feed_content' AND column_name = 'views_count'
  ) THEN
    ALTER TABLE taste_feed_content ADD COLUMN views_count integer DEFAULT 0;
  END IF;
END $$;

-- Add RLS policies for user content
CREATE POLICY IF NOT EXISTS "Users can insert own content"
  ON taste_feed_content FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY IF NOT EXISTS "Users can update own content"
  ON taste_feed_content FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY IF NOT EXISTS "Users can delete own content"
  ON taste_feed_content FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for video queries
CREATE INDEX IF NOT EXISTS idx_taste_feed_content_user_id ON taste_feed_content(user_id);
CREATE INDEX IF NOT EXISTS idx_taste_feed_content_duration ON taste_feed_content(duration) WHERE duration IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_taste_feed_content_category ON taste_feed_content(category);
