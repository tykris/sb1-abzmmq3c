/*
  # Complete Ecosystem Cross-System Integration

  ## Overview
  Creates integration tables connecting ALL major FinePOSEY systems to each other,
  not just to Face Pin. This enables data flow, revenue attribution, and feature
  synergy across the entire platform.

  ## Cross-System Integration Matrix

  ### Clone Commerce Integration
  - Clone Commerce ↔ Marketplace (licensing cloned looks)
  - Clone Commerce ↔ Shopping (product attribution in clones)
  - Clone Commerce ↔ Style Node (look IP in clones)
  - Clone Commerce ↔ Analytics (clone performance)

  ### Shopping Integration
  - Shopping ↔ Wardrobe (purchased items to closet)
  - Shopping ↔ Style Node (products to looks)
  - Shopping ↔ TrendMap (purchase trends)
  - Shopping ↔ Discovery (shoppable content in feeds)

  ### Taste AI Integration
  - Taste ↔ Discovery (preference-based feed ranking)
  - Taste ↔ TrendMap (taste profiles drive trend detection)
  - Taste ↔ Marketplace (taste-based recommendations)
  - Taste ↔ Shopping (personalized product suggestions)

  ### LOOP Memory Integration
  - LOOP ↔ POV Content (memories from POVs)
  - LOOP ↔ Hangouts (hangout memories)
  - LOOP ↔ Clone Commerce (clone history memories)
  - LOOP ↔ Analytics (memory engagement metrics)

  ### Style & Content Integration
  - Style Node ↔ POV Content (looks in content)
  - Wardrobe ↔ POV Content (outfit tracking)
  - POV ↔ Analytics (content performance)
  - Hangouts ↔ Shopping (group shopping sessions)

  ## New Tables
  
  1. `ecosystem_clone_marketplace_links` - Clone Commerce ↔ Marketplace
  2. `ecosystem_shopping_wardrobe_sync` - Shopping ↔ Wardrobe
  3. `ecosystem_taste_discovery_signals` - Taste AI ↔ Discovery
  4. `ecosystem_style_clone_attribution` - Style Node ↔ Clone Commerce
  5. `ecosystem_pov_shopping_links` - POV Content ↔ Shopping
  6. `ecosystem_loop_content_memories` - LOOP ↔ All Content
  7. `ecosystem_trendmap_shopping_signals` - TrendMap ↔ Shopping
  8. `ecosystem_analytics_unified_events` - Universal analytics hub
*/

-- =====================================================
-- CLONE COMMERCE ↔ MARKETPLACE
-- =====================================================

CREATE TABLE IF NOT EXISTS ecosystem_clone_marketplace_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Clone Commerce reference
  clone_id uuid NOT NULL,
  clone_type text NOT NULL,
  clone_tree_node_id uuid,
  
  -- Marketplace reference
  marketplace_listing_id uuid,
  is_listed_for_licensing boolean NOT NULL DEFAULT false,
  
  -- Style Node reference (if applicable)
  style_node_id uuid,
  look_id uuid,
  
  -- Licensing terms
  licensing_tier text CHECK (licensing_tier IN ('standard', 'premium', 'exclusive')),
  base_license_fee_usd decimal(10,2),
  
  -- Performance
  total_views bigint NOT NULL DEFAULT 0,
  total_inquiries int NOT NULL DEFAULT 0,
  total_licenses int NOT NULL DEFAULT 0,
  total_revenue_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  -- Attribution (who gets revenue)
  original_creator_id uuid,
  clone_creator_id uuid,
  revenue_split jsonb,
  -- Example: {"original": 0.40, "cloner": 0.40, "platform": 0.20}
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE ecosystem_clone_marketplace_links ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their clone marketplace links"
  ON ecosystem_clone_marketplace_links
  FOR SELECT
  TO authenticated
  USING (
    auth.uid() = original_creator_id 
    OR auth.uid() = clone_creator_id
  );

-- =====================================================
-- SHOPPING ↔ WARDROBE SYNC
-- =====================================================

CREATE TABLE IF NOT EXISTS ecosystem_shopping_wardrobe_sync (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- User
  user_id uuid NOT NULL,
  
  -- Shopping reference
  order_id uuid,
  product_id uuid NOT NULL,
  purchase_date timestamptz NOT NULL DEFAULT now(),
  
  -- Product details
  product_name text NOT NULL,
  brand text,
  category text,
  price_usd decimal(10,2),
  
  -- Wardrobe reference
  wardrobe_item_id uuid,
  auto_added_to_wardrobe boolean NOT NULL DEFAULT false,
  
  -- Fit tracking
  size_purchased text,
  fit_rating int CHECK (fit_rating >= 1 AND fit_rating <= 5),
  
  -- Usage tracking
  times_worn int NOT NULL DEFAULT 0,
  last_worn_at timestamptz,
  still_in_rotation boolean NOT NULL DEFAULT true,
  
  -- Style tracking
  appears_in_povs int NOT NULL DEFAULT 0,
  appears_in_hangouts int NOT NULL DEFAULT 0,
  appears_in_clones int NOT NULL DEFAULT 0,
  
  -- Resale potential
  estimated_resale_value_usd decimal(10,2),
  listed_for_resale boolean NOT NULL DEFAULT false,
  resale_listing_id uuid,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE ecosystem_shopping_wardrobe_sync ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their shopping wardrobe sync"
  ON ecosystem_shopping_wardrobe_sync
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- TASTE AI ↔ DISCOVERY SIGNALS
-- =====================================================

CREATE TABLE IF NOT EXISTS ecosystem_taste_discovery_signals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- User taste profile
  user_id uuid NOT NULL,
  taste_profile_id uuid,
  
  -- Taste preferences
  taste_categories jsonb NOT NULL DEFAULT '{}',
  -- Example: {"fashion": 0.85, "travel": 0.70, "food": 0.60}
  
  style_preferences jsonb NOT NULL DEFAULT '{}',
  color_preferences text[] NOT NULL DEFAULT '{}',
  brand_affinities text[] NOT NULL DEFAULT '{}',
  
  -- Discovery signals
  discovery_feed_type text NOT NULL,
  -- Example: "for_you", "trending", "taste_feed"
  
  content_boosted uuid[] NOT NULL DEFAULT '{}',
  -- Content IDs boosted for this user
  
  content_suppressed uuid[] NOT NULL DEFAULT '{}',
  -- Content IDs hidden for this user
  
  -- Performance
  recommendation_accuracy decimal(5,2),
  -- How often user engages with recommendations (0-100)
  
  taste_evolution_score int,
  -- How much taste has changed over time
  
  -- TrendMap influence
  influences_trendmap boolean NOT NULL DEFAULT true,
  contributes_to_city_trends boolean NOT NULL DEFAULT true,
  
  -- Engagement metrics
  total_content_viewed bigint NOT NULL DEFAULT 0,
  total_content_liked bigint NOT NULL DEFAULT 0,
  total_content_shared bigint NOT NULL DEFAULT 0,
  avg_engagement_rate decimal(5,2),
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE ecosystem_taste_discovery_signals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their taste discovery signals"
  ON ecosystem_taste_discovery_signals
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- STYLE NODE ↔ CLONE COMMERCE
-- =====================================================

CREATE TABLE IF NOT EXISTS ecosystem_style_clone_attribution (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Style Node reference
  style_node_id uuid NOT NULL,
  look_id uuid,
  original_creator_id uuid NOT NULL,
  
  -- Clone reference
  clone_id uuid NOT NULL,
  clone_creator_id uuid NOT NULL,
  clone_type text NOT NULL,
  
  -- Attribution type
  attribution_level text NOT NULL CHECK (attribution_level IN (
    'exact_clone',
    'inspired_by',
    'remix',
    'derivative',
    'reference'
  )),
  
  similarity_score decimal(3,2),
  -- 0.00 to 1.00, how similar clone is to original
  
  -- IP protection
  requires_attribution boolean NOT NULL DEFAULT true,
  requires_license boolean NOT NULL DEFAULT false,
  licensed boolean NOT NULL DEFAULT false,
  license_id uuid,
  
  -- Revenue sharing
  style_node_royalty_rate decimal(5,2) NOT NULL DEFAULT 5.00,
  total_clone_revenue_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  style_node_royalties_paid_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  -- Performance
  clone_view_count bigint NOT NULL DEFAULT 0,
  clone_save_count bigint NOT NULL DEFAULT 0,
  clone_share_count bigint NOT NULL DEFAULT 0,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE ecosystem_style_clone_attribution ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their style clone attributions"
  ON ecosystem_style_clone_attribution
  FOR SELECT
  TO authenticated
  USING (
    auth.uid() = original_creator_id 
    OR auth.uid() = clone_creator_id
  );

-- =====================================================
-- POV CONTENT ↔ SHOPPING
-- =====================================================

CREATE TABLE IF NOT EXISTS ecosystem_pov_shopping_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- POV reference
  pov_content_id uuid NOT NULL,
  pov_creator_id uuid NOT NULL,
  content_type text NOT NULL,
  
  -- Shopping reference
  tagged_products uuid[] NOT NULL DEFAULT '{}',
  total_products int NOT NULL DEFAULT 0,
  
  -- Wardrobe connection
  from_wardrobe boolean NOT NULL DEFAULT false,
  wardrobe_outfit_id uuid,
  
  -- Attribution
  product_tagger_id uuid,
  -- Who tagged the products (may differ from creator)
  
  -- Commerce metrics
  total_product_views bigint NOT NULL DEFAULT 0,
  total_product_clicks int NOT NULL DEFAULT 0,
  total_add_to_carts int NOT NULL DEFAULT 0,
  total_purchases int NOT NULL DEFAULT 0,
  
  conversion_rate decimal(5,2) NOT NULL DEFAULT 0.00,
  
  -- Revenue
  total_sales_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  affiliate_commission_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  creator_share_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  tagger_share_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  -- TrendMap signals
  contributes_to_style_trends boolean NOT NULL DEFAULT true,
  geographic_location text,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE ecosystem_pov_shopping_links ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their POV shopping links"
  ON ecosystem_pov_shopping_links
  FOR SELECT
  TO authenticated
  USING (
    auth.uid() = pov_creator_id 
    OR auth.uid() = product_tagger_id
  );

-- =====================================================
-- LOOP MEMORY ↔ ALL CONTENT
-- =====================================================

CREATE TABLE IF NOT EXISTS ecosystem_loop_content_memories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- User
  user_id uuid NOT NULL,
  
  -- Memory metadata
  memory_id uuid NOT NULL,
  memory_type text NOT NULL CHECK (memory_type IN (
    'pov_moment',
    'hangout_memory',
    'shopping_moment',
    'clone_milestone',
    'discovery_moment',
    'style_achievement',
    'social_interaction'
  )),
  
  -- Content references (one or more)
  pov_content_id uuid,
  hangout_id uuid,
  clone_id uuid,
  shopping_order_id uuid,
  style_node_id uuid,
  
  -- Context
  participants uuid[] NOT NULL DEFAULT '{}',
  location_city text,
  location_country text,
  
  -- Temporal context
  occurred_at timestamptz NOT NULL,
  season text,
  occasion text,
  
  -- Memory richness
  has_photos boolean NOT NULL DEFAULT false,
  has_videos boolean NOT NULL DEFAULT false,
  has_products boolean NOT NULL DEFAULT false,
  has_conversations boolean NOT NULL DEFAULT false,
  
  -- LOOP features
  resurfacing_score int NOT NULL DEFAULT 0 CHECK (resurfacing_score >= 0 AND resurfacing_score <= 100),
  -- How likely to resurface in LOOP
  
  emotional_weight int CHECK (emotional_weight >= 1 AND emotional_weight <= 5),
  cultural_significance int CHECK (cultural_significance >= 0 AND cultural_significance <= 100),
  
  -- Licensing potential
  is_licensable boolean NOT NULL DEFAULT false,
  licensing_opportunities jsonb,
  
  -- Engagement
  times_revisited int NOT NULL DEFAULT 0,
  shared_with_others int NOT NULL DEFAULT 0,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE ecosystem_loop_content_memories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their LOOP content memories"
  ON ecosystem_loop_content_memories
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- TRENDMAP ↔ SHOPPING SIGNALS
-- =====================================================

CREATE TABLE IF NOT EXISTS ecosystem_trendmap_shopping_signals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Geographic context
  city text NOT NULL,
  country text NOT NULL,
  neighborhood text,
  
  -- Trend data
  trending_product_category text NOT NULL,
  trending_brands text[] NOT NULL DEFAULT '{}',
  trending_styles text[] NOT NULL DEFAULT '{}',
  trending_colors text[] NOT NULL DEFAULT '{}',
  
  -- Shopping metrics
  total_purchases int NOT NULL DEFAULT 0,
  total_views bigint NOT NULL DEFAULT 0,
  purchase_velocity int NOT NULL DEFAULT 0,
  -- Purchases per day
  
  -- Demographic context
  primary_age_group text,
  primary_gender text,
  
  -- Trend phase
  trend_phase text NOT NULL DEFAULT 'emerging' CHECK (trend_phase IN (
    'emerging',
    'growing',
    'mainstream',
    'declining',
    'revival'
  )),
  
  velocity_score int NOT NULL DEFAULT 0 CHECK (velocity_score >= 0 AND velocity_score <= 100),
  
  -- Source systems
  from_pov_content int NOT NULL DEFAULT 0,
  from_clone_commerce int NOT NULL DEFAULT 0,
  from_marketplace int NOT NULL DEFAULT 0,
  from_direct_purchase int NOT NULL DEFAULT 0,
  
  -- Time context
  season text,
  week_of_year int,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE ecosystem_trendmap_shopping_signals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view aggregated trendmap signals"
  ON ecosystem_trendmap_shopping_signals
  FOR SELECT
  TO authenticated
  USING (true);

-- =====================================================
-- UNIFIED ANALYTICS HUB
-- =====================================================

CREATE TABLE IF NOT EXISTS ecosystem_analytics_unified_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- User context
  user_id uuid,
  session_id uuid,
  
  -- Event identification
  event_type text NOT NULL,
  event_category text NOT NULL CHECK (event_category IN (
    'content',
    'commerce',
    'social',
    'discovery',
    'style',
    'memory',
    'system'
  )),
  
  -- Source system
  source_system text NOT NULL,
  -- Example: "clone_commerce", "shopping", "pov", "loop", "marketplace", "discovery"
  
  -- Multi-system references
  pov_content_id uuid,
  clone_id uuid,
  hangout_id uuid,
  product_id uuid,
  style_node_id uuid,
  marketplace_listing_id uuid,
  
  -- Event data
  event_data jsonb NOT NULL DEFAULT '{}',
  
  -- Cross-system metrics
  revenue_impact_usd decimal(10,2) DEFAULT 0.00,
  engagement_impact int DEFAULT 0,
  social_reach int DEFAULT 0,
  taste_signal_strength decimal(3,2),
  
  -- Geographic context
  city text,
  country text,
  
  -- Timestamp
  event_timestamp timestamptz NOT NULL DEFAULT now(),
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE ecosystem_analytics_unified_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their analytics events"
  ON ecosystem_analytics_unified_events
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- INDEXES
-- =====================================================

-- Clone Marketplace Links
CREATE INDEX idx_clone_marketplace_clone ON ecosystem_clone_marketplace_links(clone_id);
CREATE INDEX idx_clone_marketplace_listing ON ecosystem_clone_marketplace_links(marketplace_listing_id);
CREATE INDEX idx_clone_marketplace_listed ON ecosystem_clone_marketplace_links(is_listed_for_licensing) 
  WHERE is_listed_for_licensing = true;

-- Shopping Wardrobe Sync
CREATE INDEX idx_shopping_wardrobe_user ON ecosystem_shopping_wardrobe_sync(user_id);
CREATE INDEX idx_shopping_wardrobe_product ON ecosystem_shopping_wardrobe_sync(product_id);
CREATE INDEX idx_shopping_wardrobe_item ON ecosystem_shopping_wardrobe_sync(wardrobe_item_id);
CREATE INDEX idx_shopping_wardrobe_resale ON ecosystem_shopping_wardrobe_sync(listed_for_resale) 
  WHERE listed_for_resale = true;

-- Taste Discovery Signals
CREATE INDEX idx_taste_discovery_user ON ecosystem_taste_discovery_signals(user_id);
CREATE INDEX idx_taste_discovery_feed ON ecosystem_taste_discovery_signals(discovery_feed_type);
CREATE INDEX idx_taste_discovery_trendmap ON ecosystem_taste_discovery_signals(influences_trendmap) 
  WHERE influences_trendmap = true;

-- Style Clone Attribution
CREATE INDEX idx_style_clone_style_node ON ecosystem_style_clone_attribution(style_node_id);
CREATE INDEX idx_style_clone_clone ON ecosystem_style_clone_attribution(clone_id);
CREATE INDEX idx_style_clone_licensed ON ecosystem_style_clone_attribution(licensed);

-- POV Shopping Links
CREATE INDEX idx_pov_shopping_pov ON ecosystem_pov_shopping_links(pov_content_id);
CREATE INDEX idx_pov_shopping_creator ON ecosystem_pov_shopping_links(pov_creator_id);
CREATE INDEX idx_pov_shopping_products ON ecosystem_pov_shopping_links USING gin(tagged_products);

-- LOOP Content Memories
CREATE INDEX idx_loop_memories_user ON ecosystem_loop_content_memories(user_id);
CREATE INDEX idx_loop_memories_type ON ecosystem_loop_content_memories(memory_type);
CREATE INDEX idx_loop_memories_resurfacing ON ecosystem_loop_content_memories(resurfacing_score DESC);
CREATE INDEX idx_loop_memories_occurred ON ecosystem_loop_content_memories(occurred_at DESC);

-- TrendMap Shopping Signals
CREATE INDEX idx_trendmap_shopping_location ON ecosystem_trendmap_shopping_signals(city, country);
CREATE INDEX idx_trendmap_shopping_category ON ecosystem_trendmap_shopping_signals(trending_product_category);
CREATE INDEX idx_trendmap_shopping_phase ON ecosystem_trendmap_shopping_signals(trend_phase);
CREATE INDEX idx_trendmap_shopping_velocity ON ecosystem_trendmap_shopping_signals(velocity_score DESC);

-- Unified Analytics
CREATE INDEX idx_analytics_unified_user ON ecosystem_analytics_unified_events(user_id);
CREATE INDEX idx_analytics_unified_source ON ecosystem_analytics_unified_events(source_system);
CREATE INDEX idx_analytics_unified_category ON ecosystem_analytics_unified_events(event_category);
CREATE INDEX idx_analytics_unified_timestamp ON ecosystem_analytics_unified_events(event_timestamp DESC);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Sync purchase to wardrobe
CREATE OR REPLACE FUNCTION sync_purchase_to_wardrobe()
RETURNS TRIGGER AS $$
BEGIN
  -- Auto-add purchased items to wardrobe
  IF NEW.auto_added_to_wardrobe = true AND NEW.wardrobe_item_id IS NULL THEN
    -- This would create wardrobe item (simplified)
    NEW.auto_added_to_wardrobe := true;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Track cross-system analytics event
CREATE OR REPLACE FUNCTION track_ecosystem_event(
  p_user_id uuid,
  p_event_type text,
  p_event_category text,
  p_source_system text,
  p_event_data jsonb DEFAULT '{}'
)
RETURNS uuid AS $$
DECLARE
  v_event_id uuid;
BEGIN
  INSERT INTO ecosystem_analytics_unified_events (
    user_id,
    event_type,
    event_category,
    source_system,
    event_data
  )
  VALUES (
    p_user_id,
    p_event_type,
    p_event_category,
    p_source_system,
    p_event_data
  )
  RETURNING id INTO v_event_id;
  
  RETURN v_event_id;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- TRIGGERS
-- =====================================================

CREATE TRIGGER trigger_sync_purchase_to_wardrobe
  BEFORE INSERT OR UPDATE ON ecosystem_shopping_wardrobe_sync
  FOR EACH ROW
  EXECUTE FUNCTION sync_purchase_to_wardrobe();

-- Update timestamps
CREATE TRIGGER update_clone_marketplace_timestamp
  BEFORE UPDATE ON ecosystem_clone_marketplace_links
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_shopping_wardrobe_timestamp
  BEFORE UPDATE ON ecosystem_shopping_wardrobe_sync
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_taste_discovery_timestamp
  BEFORE UPDATE ON ecosystem_taste_discovery_signals
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_style_clone_timestamp
  BEFORE UPDATE ON ecosystem_style_clone_attribution
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pov_shopping_timestamp
  BEFORE UPDATE ON ecosystem_pov_shopping_links
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_loop_memories_timestamp
  BEFORE UPDATE ON ecosystem_loop_content_memories
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_trendmap_shopping_timestamp
  BEFORE UPDATE ON ecosystem_trendmap_shopping_signals
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
