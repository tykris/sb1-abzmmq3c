/*
  # AI Recommendations System

  1. New Tables
    - `ai_content_scores` - AI match scores for content
    - `ai_product_scores` - AI match scores for products
    - `user_taste_vectors` - User preference embeddings
    - `trending_insights` - Trending content tracking
    
  2. Security
    - Enable RLS on all tables
    - Users can view their own scores
*/

-- User taste vectors (preferences)
CREATE TABLE IF NOT EXISTS user_taste_vectors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  style_preferences jsonb DEFAULT '[]'::jsonb,
  color_preferences jsonb DEFAULT '[]'::jsonb,
  category_weights jsonb DEFAULT '{}'::jsonb,
  budget_range jsonb DEFAULT '{"min": 0, "max": 10000}'::jsonb,
  occasion_preferences jsonb DEFAULT '[]'::jsonb,
  brand_affinity jsonb DEFAULT '{}'::jsonb,
  last_updated timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

ALTER TABLE user_taste_vectors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own taste vector"
  ON user_taste_vectors FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own taste vector"
  ON user_taste_vectors FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can insert own taste vector"
  ON user_taste_vectors FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- AI Content Scores
CREATE TABLE IF NOT EXISTS ai_content_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  content_id uuid REFERENCES taste_feed_content(id) ON DELETE CASCADE NOT NULL,
  match_score numeric DEFAULT 0 CHECK (match_score >= 0 AND match_score <= 100),
  style_match numeric DEFAULT 0,
  color_match numeric DEFAULT 0,
  category_match numeric DEFAULT 0,
  engagement_score numeric DEFAULT 0,
  freshness_score numeric DEFAULT 0,
  reasoning text,
  calculated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, content_id)
);

ALTER TABLE ai_content_scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own content scores"
  ON ai_content_scores FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- AI Product Scores
CREATE TABLE IF NOT EXISTS ai_product_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  match_score numeric DEFAULT 0 CHECK (match_score >= 0 AND match_score <= 100),
  style_match numeric DEFAULT 0,
  price_match numeric DEFAULT 0,
  category_match numeric DEFAULT 0,
  brand_match numeric DEFAULT 0,
  occasion_match numeric DEFAULT 0,
  reasoning text,
  calculated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, product_id)
);

ALTER TABLE ai_product_scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own product scores"
  ON ai_product_scores FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Trending insights
CREATE TABLE IF NOT EXISTS trending_insights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trend_name text NOT NULL,
  category text NOT NULL,
  momentum numeric DEFAULT 0 CHECK (momentum >= 0 AND momentum <= 1),
  description text,
  related_content_ids uuid[],
  related_product_ids uuid[],
  started_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE trending_insights ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view trending insights"
  ON trending_insights FOR SELECT
  TO authenticated
  USING (true);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_ai_content_scores_user ON ai_content_scores(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_content_scores_match ON ai_content_scores(match_score DESC);
CREATE INDEX IF NOT EXISTS idx_ai_product_scores_user ON ai_product_scores(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_product_scores_match ON ai_product_scores(match_score DESC);
CREATE INDEX IF NOT EXISTS idx_trending_insights_category ON trending_insights(category);
CREATE INDEX IF NOT EXISTS idx_trending_insights_momentum ON trending_insights(momentum DESC);