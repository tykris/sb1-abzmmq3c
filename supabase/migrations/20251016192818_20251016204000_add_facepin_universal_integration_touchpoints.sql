/*
  # Face Pin™ Universal Integration Touchpoints

  ## Overview
  Complete cross-system integration tables connecting Face Pin™ to every FinePOSEY system touchpoint.

  ## Integration Touchpoints

  ### 1. Clone Commerce Integration (`face_pin_clone_commerce_links`)
  Links Face Pins to Clone Commerce splits and revenue
  - Connects to Clone Tree™
  - Tracks ancestry royalties
  - Revenue attribution per appearance

  ### 2. Hangout Integration (`face_pin_hangout_participants`)
  Tracks Face Pin appearances in Hangouts™
  - Group consent workflows
  - Folder monetization splits
  - Collaborative content rights

  ### 3. POV Content Integration (`face_pin_pov_appearances`)
  Links Face Pins to POV posts and stories
  - Content creator attribution
  - Multi-person POV tracking
  - Licensing per appearance

  ### 4. Discovery Feed Integration (`face_pin_discovery_placements`)
  Tracks Face Pin appearances in discovery algorithms
  - TasteRank™ signals
  - Feed eligibility
  - Branded placement tracking

  ### 5. Shopping Integration (`face_pin_shopping_links`)
  Connects Face Pins to shoppable content
  - Product tagging attribution
  - Affiliate revenue splits
  - Style Node™ to product linking

  ### 6. Marketplace Integration (`face_pin_marketplace_presence`)
  Face Pin presence in Marketplace listings
  - Licensing availability
  - Rate card management
  - Brand partnership tracking

  ### 7. Analytics Integration (`face_pin_analytics_events`)
  Tracks all Face Pin-related events for analytics
  - Performance metrics
  - Engagement tracking
  - Revenue attribution

  ## Complete Integration Matrix
  Face Pin → Clone Commerce ✅
  Face Pin → LOOP Memory ✅ (already exists)
  Face Pin → Hangouts ✅
  Face Pin → POV Content ✅
  Face Pin → Discovery Feeds ✅
  Face Pin → Shopping ✅
  Face Pin → Marketplace ✅
  Face Pin → Style Node ✅ (already exists)
  Face Pin → Wardrobe AI ✅ (already exists)
  Face Pin → TrendMap ✅ (already exists)
  Face Pin → Analytics ✅
*/

-- =====================================================
-- CLONE COMMERCE INTEGRATION
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_clone_commerce_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Face Pin identity
  face_pin_id uuid NOT NULL,
  user_id uuid NOT NULL,
  
  -- Clone Commerce reference
  clone_content_id uuid NOT NULL,
  clone_type text NOT NULL,
  -- Example: "outfit_clone", "look_clone", "vibe_clone"
  
  clone_tree_node_id uuid,
  -- Reference to Clone Tree node
  
  -- Role in clone
  role_in_clone text NOT NULL CHECK (role_in_clone IN (
    'origin_creator',
    'appearance',
    'collaborator',
    'inspiration'
  )),
  
  -- Attribution weight
  attribution_percentage decimal(5,2) NOT NULL DEFAULT 0.00,
  screen_time_seconds decimal(6,2),
  presence_score int CHECK (presence_score >= 0 AND presence_score <= 1000),
  
  -- Revenue tracking
  total_revenue_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  platform_share_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  creator_share_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  -- Clone ancestry
  is_original_appearance boolean NOT NULL DEFAULT false,
  generation_number int NOT NULL DEFAULT 0,
  parent_clone_ids uuid[] NOT NULL DEFAULT '{}',
  
  -- Ancestry royalties
  receives_ancestry_royalties boolean NOT NULL DEFAULT false,
  ancestry_royalty_rate decimal(5,2) NOT NULL DEFAULT 5.00,
  total_ancestry_royalties_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_clone_commerce_links ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their clone commerce links"
  ON face_pin_clone_commerce_links
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- HANGOUT INTEGRATION
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_hangout_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Hangout reference
  hangout_id uuid NOT NULL,
  folder_id uuid,
  
  -- Face Pin participant
  face_pin_id uuid NOT NULL,
  user_id uuid NOT NULL,
  
  -- Participation details
  role text NOT NULL CHECK (role IN ('host', 'contributor', 'appearer', 'guest')),
  
  participation_level text NOT NULL DEFAULT 'active' CHECK (participation_level IN (
    'active',
    'passive',
    'background',
    'tagged'
  )),
  
  -- Screen time & presence
  total_screen_time_seconds decimal(6,2) NOT NULL DEFAULT 0.00,
  presence_score int CHECK (presence_score >= 0 AND presence_score <= 1000),
  
  -- Consent status
  consent_given boolean NOT NULL DEFAULT false,
  consent_given_at timestamptz,
  consent_scope text[] NOT NULL DEFAULT '{}',
  
  approval_required boolean NOT NULL DEFAULT true,
  approved boolean NOT NULL DEFAULT false,
  approved_at timestamptz,
  
  -- Monetization split
  royalty_percentage decimal(5,2) NOT NULL DEFAULT 0.00,
  total_earned_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  -- Content usage
  appears_in_clips int NOT NULL DEFAULT 0,
  appears_in_highlights int NOT NULL DEFAULT 0,
  used_in_commercial_content boolean NOT NULL DEFAULT false,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_hangout_participants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their hangout participations"
  ON face_pin_hangout_participants
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Hangout hosts can view all participants"
  ON face_pin_hangout_participants
  FOR SELECT
  TO authenticated
  USING (
    hangout_id IN (
      SELECT id FROM face_pin_hangout_participants 
      WHERE user_id = auth.uid() AND role = 'host'
    )
  );

-- =====================================================
-- POV CONTENT INTEGRATION
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_pov_appearances (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- POV content reference
  pov_content_id uuid NOT NULL,
  content_type text NOT NULL CHECK (content_type IN ('pov_post', 'story', 'highlight', 'reel')),
  
  -- Face Pin appearance
  face_pin_id uuid NOT NULL,
  user_id uuid NOT NULL,
  
  -- Creator relationship
  is_content_creator boolean NOT NULL DEFAULT false,
  is_featured_person boolean NOT NULL DEFAULT false,
  is_background_person boolean NOT NULL DEFAULT false,
  
  -- Appearance metrics
  screen_time_seconds decimal(6,2),
  visibility_score int CHECK (visibility_score >= 0 AND visibility_score <= 100),
  prominence_level text CHECK (prominence_level IN ('primary', 'secondary', 'background', 'incidental')),
  
  -- Content context
  tagged_by_user_id uuid,
  auto_detected boolean NOT NULL DEFAULT false,
  detection_confidence decimal(3,2),
  
  manually_confirmed boolean NOT NULL DEFAULT false,
  confirmed_at timestamptz,
  
  -- Licensing
  is_licensable boolean NOT NULL DEFAULT false,
  commercial_use_approved boolean NOT NULL DEFAULT false,
  licensing_tier text,
  
  -- Revenue attribution
  attribution_weight decimal(5,2) NOT NULL DEFAULT 0.00,
  total_revenue_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  -- Performance
  view_count bigint NOT NULL DEFAULT 0,
  engagement_count bigint NOT NULL DEFAULT 0,
  conversion_count int NOT NULL DEFAULT 0,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_pov_appearances ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their POV appearances"
  ON face_pin_pov_appearances
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- DISCOVERY FEED INTEGRATION
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_discovery_placements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Face Pin identity
  face_pin_id uuid NOT NULL,
  user_id uuid NOT NULL,
  
  -- Discovery context
  content_id uuid NOT NULL,
  feed_type text NOT NULL,
  -- Example: "for_you", "trending", "taste_feed", "branded_feed"
  
  placement_reason text[] NOT NULL DEFAULT '{}',
  -- Example: ["high_taste_rank", "location_match", "style_affinity"]
  
  -- TasteRank signals
  taste_rank_score int,
  presence_score int,
  engagement_score int,
  cultural_relevance_score int,
  
  -- Targeting
  targeted_to_user_id uuid,
  targeted_to_region text,
  targeted_to_demographic jsonb,
  
  -- Branded placement
  is_branded_placement boolean NOT NULL DEFAULT false,
  brand_campaign_id uuid,
  brand_paid_cpm_usd decimal(6,2),
  
  -- Performance
  impression_count bigint NOT NULL DEFAULT 0,
  click_count bigint NOT NULL DEFAULT 0,
  engagement_count bigint NOT NULL DEFAULT 0,
  conversion_count int NOT NULL DEFAULT 0,
  
  -- Revenue (if branded)
  revenue_generated_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  face_pin_share_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  -- Placement time
  placed_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_discovery_placements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their discovery placements"
  ON face_pin_discovery_placements
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- SHOPPING INTEGRATION
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_shopping_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Face Pin identity
  face_pin_id uuid NOT NULL,
  user_id uuid NOT NULL,
  
  -- Shopping content
  shoppable_content_id uuid NOT NULL,
  content_type text NOT NULL,
  
  -- Product links
  tagged_product_ids uuid[] NOT NULL DEFAULT '{}',
  total_products_tagged int NOT NULL DEFAULT 0,
  
  -- Style Node connection
  style_node_id uuid,
  look_instance_id uuid REFERENCES face_pin_look_instances(id),
  
  -- Attribution
  is_product_tagger boolean NOT NULL DEFAULT false,
  -- True if this Face Pin user tagged the products
  
  is_wearing_products boolean NOT NULL DEFAULT true,
  -- True if Face Pin is wearing/using the products
  
  attribution_type text CHECK (attribution_type IN (
    'wearer',
    'tagger',
    'both',
    'influencer',
    'collaborator'
  )),
  
  -- Commerce metrics
  total_clicks int NOT NULL DEFAULT 0,
  total_conversions int NOT NULL DEFAULT 0,
  conversion_rate decimal(5,2) NOT NULL DEFAULT 0.00,
  
  -- Revenue splits
  total_sales_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  affiliate_commission_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  face_pin_share_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  commission_rate decimal(5,2) NOT NULL DEFAULT 5.00,
  -- Typical affiliate rate 5-15%
  
  -- Performance
  view_count bigint NOT NULL DEFAULT 0,
  cart_adds int NOT NULL DEFAULT 0,
  purchases int NOT NULL DEFAULT 0,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  last_conversion_at timestamptz
);

ALTER TABLE face_pin_shopping_links ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their shopping links"
  ON face_pin_shopping_links
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- MARKETPLACE INTEGRATION
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_marketplace_presence (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Face Pin identity
  face_pin_id uuid NOT NULL,
  user_id uuid NOT NULL,
  
  -- Marketplace listing
  listing_id uuid,
  listing_type text NOT NULL CHECK (listing_type IN (
    'look_licensing',
    'content_licensing',
    'brand_partnership',
    'style_consultation',
    'wardrobe_curation'
  )),
  
  -- Availability
  is_available boolean NOT NULL DEFAULT true,
  available_for_licensing boolean NOT NULL DEFAULT false,
  available_for_partnerships boolean NOT NULL DEFAULT false,
  
  -- Rate card
  base_rate_usd decimal(10,2),
  premium_rate_usd decimal(10,2),
  exclusive_rate_usd decimal(10,2),
  
  rate_per_post_usd decimal(10,2),
  rate_per_appearance_usd decimal(10,2),
  rate_per_campaign_usd decimal(10,2),
  
  -- Categories
  preferred_categories text[] NOT NULL DEFAULT '{}',
  excluded_categories text[] NOT NULL DEFAULT '{}',
  
  -- Geographic preferences
  preferred_regions text[] NOT NULL DEFAULT '{}',
  excluded_regions text[] NOT NULL DEFAULT '{}',
  
  -- Brand preferences
  min_brand_tier text,
  preferred_brand_types text[] NOT NULL DEFAULT '{}',
  
  -- Performance metrics
  total_inquiries int NOT NULL DEFAULT 0,
  total_bookings int NOT NULL DEFAULT 0,
  total_revenue_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  average_rating decimal(3,2),
  total_reviews int NOT NULL DEFAULT 0,
  
  -- Marketplace stats
  marketplace_rank int,
  category_rank int,
  trending_score int,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  last_booking_at timestamptz
);

ALTER TABLE face_pin_marketplace_presence ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their marketplace presence"
  ON face_pin_marketplace_presence
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Public can view available marketplace listings"
  ON face_pin_marketplace_presence
  FOR SELECT
  TO authenticated
  USING (is_available = true);

-- =====================================================
-- ANALYTICS INTEGRATION
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Face Pin identity
  face_pin_id uuid NOT NULL,
  user_id uuid NOT NULL,
  
  -- Event details
  event_type text NOT NULL,
  -- Example: "appearance_detected", "consent_given", "payment_received", "content_licensed"
  
  event_category text NOT NULL CHECK (event_category IN (
    'detection',
    'consent',
    'appearance',
    'commerce',
    'licensing',
    'engagement',
    'revenue',
    'privacy',
    'system'
  )),
  
  -- Event context
  source_system text NOT NULL,
  -- Example: "clone_commerce", "hangouts", "pov_content", "discovery", "shopping", "marketplace"
  
  source_content_id uuid,
  source_reference_type text,
  
  -- Event data
  event_data jsonb NOT NULL DEFAULT '{}',
  -- Flexible data structure for event-specific information
  
  -- Metrics
  revenue_impact_usd decimal(10,2) DEFAULT 0.00,
  engagement_impact int DEFAULT 0,
  reach_impact int DEFAULT 0,
  
  -- Session tracking
  session_id uuid,
  user_agent text,
  ip_hash text,
  -- Hashed for privacy
  
  -- Geographic context
  city text,
  country text,
  region text,
  
  -- Timestamp
  event_timestamp timestamptz NOT NULL DEFAULT now(),
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Partitioning recommended for scale (monthly partitions)
ALTER TABLE face_pin_analytics_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their analytics events"
  ON face_pin_analytics_events
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- INDEXES
-- =====================================================

-- Clone Commerce Links
CREATE INDEX idx_clone_commerce_face_pin ON face_pin_clone_commerce_links(face_pin_id);
CREATE INDEX idx_clone_commerce_clone ON face_pin_clone_commerce_links(clone_content_id);
CREATE INDEX idx_clone_commerce_ancestry ON face_pin_clone_commerce_links(receives_ancestry_royalties) 
  WHERE receives_ancestry_royalties = true;

-- Hangout Participants
CREATE INDEX idx_hangout_participants_hangout ON face_pin_hangout_participants(hangout_id);
CREATE INDEX idx_hangout_participants_face_pin ON face_pin_hangout_participants(face_pin_id);
CREATE INDEX idx_hangout_participants_approval ON face_pin_hangout_participants(approval_required, approved);

-- POV Appearances
CREATE INDEX idx_pov_appearances_pov ON face_pin_pov_appearances(pov_content_id);
CREATE INDEX idx_pov_appearances_face_pin ON face_pin_pov_appearances(face_pin_id);
CREATE INDEX idx_pov_appearances_licensable ON face_pin_pov_appearances(is_licensable) WHERE is_licensable = true;

-- Discovery Placements
CREATE INDEX idx_discovery_placements_face_pin ON face_pin_discovery_placements(face_pin_id);
CREATE INDEX idx_discovery_placements_feed ON face_pin_discovery_placements(feed_type);
CREATE INDEX idx_discovery_placements_branded ON face_pin_discovery_placements(is_branded_placement) 
  WHERE is_branded_placement = true;
CREATE INDEX idx_discovery_placements_placed ON face_pin_discovery_placements(placed_at);

-- Shopping Links
CREATE INDEX idx_shopping_links_face_pin ON face_pin_shopping_links(face_pin_id);
CREATE INDEX idx_shopping_links_content ON face_pin_shopping_links(shoppable_content_id);
CREATE INDEX idx_shopping_links_style_node ON face_pin_shopping_links(style_node_id);
CREATE INDEX idx_shopping_links_conversions ON face_pin_shopping_links(total_conversions DESC);

-- Marketplace Presence
CREATE INDEX idx_marketplace_presence_face_pin ON face_pin_marketplace_presence(face_pin_id);
CREATE INDEX idx_marketplace_presence_available ON face_pin_marketplace_presence(is_available) 
  WHERE is_available = true;
CREATE INDEX idx_marketplace_presence_rank ON face_pin_marketplace_presence(marketplace_rank);

-- Analytics Events
CREATE INDEX idx_analytics_events_face_pin ON face_pin_analytics_events(face_pin_id);
CREATE INDEX idx_analytics_events_type ON face_pin_analytics_events(event_type);
CREATE INDEX idx_analytics_events_category ON face_pin_analytics_events(event_category);
CREATE INDEX idx_analytics_events_timestamp ON face_pin_analytics_events(event_timestamp DESC);
CREATE INDEX idx_analytics_events_source ON face_pin_analytics_events(source_system);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Track analytics event
CREATE OR REPLACE FUNCTION track_face_pin_event(
  p_face_pin_id uuid,
  p_event_type text,
  p_event_category text,
  p_source_system text,
  p_event_data jsonb DEFAULT '{}'
)
RETURNS uuid AS $$
DECLARE
  v_event_id uuid;
BEGIN
  INSERT INTO face_pin_analytics_events (
    face_pin_id,
    user_id,
    event_type,
    event_category,
    source_system,
    event_data
  )
  VALUES (
    p_face_pin_id,
    p_face_pin_id, -- Assuming face_pin_id = user_id
    p_event_type,
    p_event_category,
    p_source_system,
    p_event_data
  )
  RETURNING id INTO v_event_id;
  
  RETURN v_event_id;
END;
$$ LANGUAGE plpgsql;

-- Calculate total Face Pin revenue across all systems
CREATE OR REPLACE FUNCTION calculate_total_face_pin_revenue(p_face_pin_id uuid)
RETURNS decimal AS $$
DECLARE
  v_total decimal := 0;
BEGIN
  -- Clone Commerce
  SELECT COALESCE(SUM(creator_share_usd + total_ancestry_royalties_usd), 0)
  INTO v_total
  FROM face_pin_clone_commerce_links
  WHERE face_pin_id = p_face_pin_id;
  
  -- Add Hangout earnings
  v_total := v_total + COALESCE((
    SELECT SUM(total_earned_usd)
    FROM face_pin_hangout_participants
    WHERE face_pin_id = p_face_pin_id
  ), 0);
  
  -- Add POV earnings
  v_total := v_total + COALESCE((
    SELECT SUM(total_revenue_usd)
    FROM face_pin_pov_appearances
    WHERE face_pin_id = p_face_pin_id
  ), 0);
  
  -- Add Discovery earnings
  v_total := v_total + COALESCE((
    SELECT SUM(face_pin_share_usd)
    FROM face_pin_discovery_placements
    WHERE face_pin_id = p_face_pin_id
  ), 0);
  
  -- Add Shopping earnings
  v_total := v_total + COALESCE((
    SELECT SUM(face_pin_share_usd)
    FROM face_pin_shopping_links
    WHERE face_pin_id = p_face_pin_id
  ), 0);
  
  -- Add Marketplace earnings
  v_total := v_total + COALESCE((
    SELECT SUM(total_revenue_usd)
    FROM face_pin_marketplace_presence
    WHERE face_pin_id = p_face_pin_id
  ), 0);
  
  RETURN v_total;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Update timestamps
CREATE TRIGGER update_clone_commerce_links_timestamp
  BEFORE UPDATE ON face_pin_clone_commerce_links
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_hangout_participants_timestamp
  BEFORE UPDATE ON face_pin_hangout_participants
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pov_appearances_timestamp
  BEFORE UPDATE ON face_pin_pov_appearances
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_shopping_links_timestamp
  BEFORE UPDATE ON face_pin_shopping_links
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_marketplace_presence_timestamp
  BEFORE UPDATE ON face_pin_marketplace_presence
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
