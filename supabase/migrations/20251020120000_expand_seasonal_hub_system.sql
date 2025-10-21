/*
  # Expand FinePOSEY Seasonal Hub™ System

  1. Seasonal Themes Expansion
    - Add 4 new seasonal themes (Festival Fits, Modest Style Month, Home Reset Season, total 6)
    - Enhanced metadata for cultural calendar
    - Geographic trend mapping
    - Brand monetization events

  2. System Integrations
    - Taste AI curation scores
    - TrendMap geographic heatmaps
    - Clone Tree lineage tracking
    - Wardrobe AI suggestions
    - PARA booking assistance
    - LOOP Memory logging

  3. Analytics & Monetization
    - Seasonal engagement metrics
    - Brand partnership tracking
    - Revenue attribution
    - Cultural moment tracking

  4. Security
    - RLS policies for all tables
    - User-specific personalization
*/

-- Update seasonal_collections with expanded themes and metadata
ALTER TABLE seasonal_collections
  ADD COLUMN IF NOT EXISTS theme_emoji text,
  ADD COLUMN IF NOT EXISTS cultural_significance text,
  ADD COLUMN IF NOT EXISTS geographic_relevance text[],
  ADD COLUMN IF NOT EXISTS brand_partnerships jsonb DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS monetization_event boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS taste_ai_score decimal(3,2),
  ADD COLUMN IF NOT EXISTS trendmap_data jsonb DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS is_active boolean DEFAULT true,
  ADD COLUMN IF NOT EXISTS activation_start timestamptz,
  ADD COLUMN IF NOT EXISTS activation_end timestamptz,
  ADD COLUMN IF NOT EXISTS creator_featured_slots integer DEFAULT 10;

-- Seasonal Theme Geographic Trends
CREATE TABLE IF NOT EXISTS seasonal_geographic_trends (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  city text NOT NULL,
  country text NOT NULL,
  region text,
  trend_score decimal(5,2) DEFAULT 0,
  trending_items jsonb DEFAULT '[]'::jsonb,
  top_creators jsonb DEFAULT '[]'::jsonb,
  engagement_metrics jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_geographic_trends ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view geographic trends"
  ON seasonal_geographic_trends FOR SELECT
  TO authenticated, anon
  USING (true);

-- Seasonal Content Curation (Taste AI Integration)
CREATE TABLE IF NOT EXISTS seasonal_content_curation (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  content_id uuid NOT NULL,
  content_type text NOT NULL CHECK (content_type IN ('highlight', 'folder', 'pov', 'product', 'creator')),
  taste_ai_score decimal(4,2) DEFAULT 0,
  personalization_factors jsonb DEFAULT '{}'::jsonb,
  geographic_relevance decimal(3,2) DEFAULT 0,
  cultural_fit_score decimal(3,2) DEFAULT 0,
  shown_at timestamptz DEFAULT now(),
  interacted boolean DEFAULT false,
  interaction_type text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_content_curation ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own curated content"
  ON seasonal_content_curation FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert curated content"
  ON seasonal_content_curation FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Seasonal Clone Tree Tracking
CREATE TABLE IF NOT EXISTS seasonal_clone_lineage (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  product_id uuid NOT NULL,
  parent_content_id uuid,
  creator_id uuid REFERENCES auth.users(id),
  clone_generation integer DEFAULT 1,
  viral_score decimal(5,2) DEFAULT 0,
  geographic_spread jsonb DEFAULT '{}'::jsonb,
  earnings_generated decimal(10,2) DEFAULT 0,
  clone_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_clone_lineage ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view clone lineage"
  ON seasonal_clone_lineage FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Creators can track their clones"
  ON seasonal_clone_lineage FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = creator_id);

-- Seasonal Wardrobe AI Suggestions
CREATE TABLE IF NOT EXISTS seasonal_wardrobe_suggestions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  suggestion_type text NOT NULL CHECK (suggestion_type IN ('pack', 'wear', 'pair', 'style')),
  suggested_items jsonb DEFAULT '[]'::jsonb,
  occasion text,
  location text,
  weather_context jsonb DEFAULT '{}'::jsonb,
  style_reasoning text,
  ai_confidence decimal(3,2) DEFAULT 0,
  user_accepted boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_wardrobe_suggestions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own wardrobe suggestions"
  ON seasonal_wardrobe_suggestions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own suggestions"
  ON seasonal_wardrobe_suggestions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Seasonal PARA Booking & Planning
CREATE TABLE IF NOT EXISTS seasonal_para_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  booking_type text NOT NULL CHECK (booking_type IN ('photoshoot', 'experience', 'venue', 'service', 'itinerary')),
  booking_details jsonb DEFAULT '{}'::jsonb,
  scheduled_date timestamptz,
  location text,
  estimated_cost decimal(10,2),
  status text DEFAULT 'planned' CHECK (status IN ('planned', 'booked', 'completed', 'cancelled')),
  para_assistance_used boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_para_bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own bookings"
  ON seasonal_para_bookings FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Seasonal LOOP Memory Logging
CREATE TABLE IF NOT EXISTS seasonal_loop_memories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  memory_type text NOT NULL CHECK (memory_type IN ('view', 'purchase', 'interaction', 'cultural_moment', 'creation')),
  content_data jsonb DEFAULT '{}'::jsonb,
  emotional_context text,
  location text,
  participants jsonb DEFAULT '[]'::jsonb,
  memory_strength decimal(3,2) DEFAULT 0.5,
  replay_count integer DEFAULT 0,
  licensable boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_loop_memories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own memories"
  ON seasonal_loop_memories FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create memories"
  ON seasonal_loop_memories FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Seasonal Brand Monetization Events
CREATE TABLE IF NOT EXISTS seasonal_brand_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  brand_id uuid NOT NULL,
  brand_name text NOT NULL,
  event_type text NOT NULL CHECK (event_type IN ('collection_drop', 'sponsored_content', 'creator_partnership', 'exclusive_offer')),
  event_details jsonb DEFAULT '{}'::jsonb,
  budget decimal(12,2),
  impressions_target integer,
  conversion_target integer,
  actual_impressions integer DEFAULT 0,
  actual_conversions integer DEFAULT 0,
  revenue_generated decimal(12,2) DEFAULT 0,
  is_active boolean DEFAULT true,
  start_date timestamptz,
  end_date timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_brand_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active brand events"
  ON seasonal_brand_events FOR SELECT
  TO authenticated, anon
  USING (is_active = true);

-- Seasonal Engagement Analytics
CREATE TABLE IF NOT EXISTS seasonal_engagement_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  date date DEFAULT CURRENT_DATE,
  total_views integer DEFAULT 0,
  unique_users integer DEFAULT 0,
  avg_session_duration interval,
  purchases_count integer DEFAULT 0,
  total_revenue decimal(12,2) DEFAULT 0,
  top_products jsonb DEFAULT '[]'::jsonb,
  top_creators jsonb DEFAULT '[]'::jsonb,
  geographic_breakdown jsonb DEFAULT '{}'::jsonb,
  taste_ai_effectiveness decimal(3,2),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(collection_id, date)
);

ALTER TABLE seasonal_engagement_analytics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view analytics"
  ON seasonal_engagement_analytics FOR SELECT
  TO authenticated, anon
  USING (true);

-- Seasonal Cultural Calendar
CREATE TABLE IF NOT EXISTS seasonal_cultural_calendar (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  season_name text NOT NULL,
  season_emoji text,
  description text,
  cultural_significance text,
  global_regions text[],
  typical_start_month integer CHECK (typical_start_month BETWEEN 1 AND 12),
  typical_duration_days integer,
  associated_collections uuid[],
  is_recurring boolean DEFAULT true,
  next_activation_date timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_cultural_calendar ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view cultural calendar"
  ON seasonal_cultural_calendar FOR SELECT
  TO authenticated, anon
  USING (true);

-- Insert expanded seasonal themes
INSERT INTO seasonal_collections (name, slug, description, theme_emoji, cultural_significance, is_active, activation_start, activation_end)
VALUES
  ('Vacation Season', 'vacation-season', 'Resort wear, luggage & travel essentials for your perfect getaway', '🏝', 'Global travel trends, summer/winter breaks', true, now(), now() + interval '90 days'),
  ('Wedding Week', 'wedding-week', 'Elegant dresses, suits & thoughtful gifts for your special celebrations', '💍', 'Cultural wedding traditions worldwide', true, now(), now() + interval '365 days'),
  ('Festival Fits', 'festival-fits', 'Bold outfits, accessories & survival gear for music festivals and cultural celebrations', '🎡', 'Music festivals, cultural celebrations globally', true, now(), now() + interval '180 days'),
  ('Modest Style Month', 'modest-style-month', 'Elegant modest fashion celebrating diverse cultural expressions and modern modesty', '🧕🏽', 'Ramadan, modest fashion movements, cultural modesty', true, now(), now() + interval '60 days'),
  ('Home Reset Season', 'home-reset-season', 'Interior refresh, organization & wellness products for your sanctuary', '🏠', 'New Year, spring cleaning, life transitions', true, now(), now() + interval '120 days'),
  ('Back to School', 'back-to-school', 'Student essentials, dorm setup & academic style for the new semester', '📚', 'Academic year globally (Aug-Sep)', true, now(), now() + interval '60 days')
ON CONFLICT (slug) DO UPDATE SET
  description = EXCLUDED.description,
  theme_emoji = EXCLUDED.theme_emoji,
  cultural_significance = EXCLUDED.cultural_significance,
  is_active = EXCLUDED.is_active;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_seasonal_trends_collection ON seasonal_geographic_trends(collection_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_trends_location ON seasonal_geographic_trends(city, country);
CREATE INDEX IF NOT EXISTS idx_seasonal_curation_user ON seasonal_content_curation(user_id, collection_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_clone_product ON seasonal_clone_lineage(product_id, collection_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_wardrobe_user ON seasonal_wardrobe_suggestions(user_id, collection_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_bookings_user ON seasonal_para_bookings(user_id, status);
CREATE INDEX IF NOT EXISTS idx_seasonal_memories_user ON seasonal_loop_memories(user_id, collection_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_brand_events_active ON seasonal_brand_events(collection_id, is_active);
CREATE INDEX IF NOT EXISTS idx_seasonal_analytics_date ON seasonal_engagement_analytics(collection_id, date);

-- Function to update seasonal analytics
CREATE OR REPLACE FUNCTION update_seasonal_analytics()
RETURNS trigger AS $$
BEGIN
  INSERT INTO seasonal_engagement_analytics (collection_id, date, total_views, unique_users)
  VALUES (NEW.collection_id, CURRENT_DATE, 1, 1)
  ON CONFLICT (collection_id, date)
  DO UPDATE SET
    total_views = seasonal_engagement_analytics.total_views + 1,
    updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for auto-updating analytics
DROP TRIGGER IF EXISTS trigger_update_seasonal_analytics ON seasonal_content_curation;
CREATE TRIGGER trigger_update_seasonal_analytics
  AFTER INSERT ON seasonal_content_curation
  FOR EACH ROW
  EXECUTE FUNCTION update_seasonal_analytics();
