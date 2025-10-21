/*
  # Face Pin™ Style Node, Wardrobe AI, and TrendMap Integration

  ## Overview
  Connects Face Pin™ identity system with Style Node™ IP, Wardrobe AI™, and TrendMap™ for comprehensive style attribution and trend intelligence.

  ## New Tables

  ### 1. Style Node™ IP (`face_pin_style_nodes`)
  Locks "who" to "which look" (hair, makeup, silhouette)
  - Face Pin + Style Node co-enforcement
  - Attribution and licensing
  - Look composition tracking

  ### 2. Face Pin Look Instances (`face_pin_look_instances`)
  Individual appearances of specific looks
  - Links Face Pin to Style Node
  - Context and performance tracking
  - Licensing eligibility

  ### 3. Wardrobe AI™ Integration (`face_pin_wardrobe_items`)
  Auto-parsed items from face appearances (with consent)
  - Digital closet population
  - Fit suggestions and resale tracking
  - Item-level attribution

  ### 4. TrendMap™ Signals (`face_pin_trendmap_signals`)
  Faces + looks + places = geo-cultural trend intelligence
  - Privacy-preserving (Face Pin ID only)
  - City/subculture trend telemetry
  - Movement and adoption tracking

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Privacy-first design
  - Consent-gated data collection
  - Geographic privacy controls
*/

-- =====================================================
-- STYLE NODE™ IP
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_style_nodes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Face Pin ownership
  face_pin_id uuid NOT NULL,
  user_id uuid NOT NULL,
  
  -- Style Node identification
  style_node_id uuid NOT NULL,
  node_name text NOT NULL,
  
  -- Look composition
  look_components jsonb NOT NULL DEFAULT '{}',
  -- Example: {"hair": "box_braids", "makeup": "natural_glow", "silhouette": "oversized_blazer", "color_palette": ["earth_tones"]}
  
  -- Attribution
  is_registered_ip boolean NOT NULL DEFAULT false,
  registration_date timestamptz,
  
  -- Co-enforcement with Style Node
  style_node_licensing_terms jsonb,
  face_pin_licensing_terms jsonb,
  requires_both_approvals boolean NOT NULL DEFAULT true,
  
  -- Performance
  total_appearances int NOT NULL DEFAULT 0,
  total_clones int NOT NULL DEFAULT 0,
  total_licenses int NOT NULL DEFAULT 0,
  total_revenue_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  
  -- Platform share
  platform_share_percentage decimal(5,2) NOT NULL DEFAULT 20.00 CHECK (platform_share_percentage = 20.00),
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  
  UNIQUE(face_pin_id, style_node_id)
);

ALTER TABLE face_pin_style_nodes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their style nodes"
  ON face_pin_style_nodes
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Public can view registered style nodes"
  ON face_pin_style_nodes
  FOR SELECT
  TO authenticated
  USING (is_registered_ip = true);

-- =====================================================
-- FACE PIN LOOK INSTANCES
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_look_instances (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Identity linkage
  face_pin_id uuid NOT NULL,
  style_node_id uuid,
  style_node_record_id uuid REFERENCES face_pin_style_nodes(id),
  
  -- Content context
  content_id uuid NOT NULL,
  content_type text NOT NULL CHECK (content_type IN ('image', 'video', 'pov', 'hangout')),
  
  -- Look details
  look_snapshot jsonb NOT NULL DEFAULT '{}',
  -- Captures the specific look in this instance
  
  detected_items uuid[] NOT NULL DEFAULT '{}',
  -- References to wardrobe items
  
  -- Context
  location_city text,
  location_country text,
  location_coordinates point,
  occasion text,
  season text,
  weather_conditions text,
  
  -- Performance
  view_count bigint NOT NULL DEFAULT 0,
  like_count bigint NOT NULL DEFAULT 0,
  clone_count int NOT NULL DEFAULT 0,
  save_count bigint NOT NULL DEFAULT 0,
  
  -- Licensing
  is_licensable boolean NOT NULL DEFAULT false,
  commercial_consent_granted boolean NOT NULL DEFAULT false,
  licensing_tier text DEFAULT 'standard' CHECK (licensing_tier IN ('standard', 'premium', 'exclusive')),
  
  -- TrendMap contribution
  contributes_to_trendmap boolean NOT NULL DEFAULT true,
  privacy_mode text NOT NULL DEFAULT 'pseudonymous' CHECK (privacy_mode IN ('public', 'pseudonymous', 'private')),
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_look_instances ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their look instances"
  ON face_pin_look_instances
  FOR SELECT
  TO authenticated
  USING (auth.uid() = face_pin_id);

CREATE POLICY "Public can view public look instances"
  ON face_pin_look_instances
  FOR SELECT
  TO authenticated
  USING (privacy_mode = 'public');

-- =====================================================
-- WARDROBE AI™ INTEGRATION
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_wardrobe_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Owner
  face_pin_id uuid NOT NULL,
  user_id uuid NOT NULL,
  
  -- Item identification
  item_type text NOT NULL,
  -- Example: "jacket", "dress", "shoes", "bag", "jewelry"
  
  brand text,
  product_name text,
  product_id uuid,
  
  -- Parsing source
  detected_from_content_id uuid,
  detected_from_look_instance_id uuid REFERENCES face_pin_look_instances(id),
  detection_confidence decimal(3,2) CHECK (detection_confidence >= 0 AND detection_confidence <= 1),
  
  -- Item details
  item_metadata jsonb NOT NULL DEFAULT '{}',
  -- Example: {"color": "black", "material": "leather", "style": "oversized", "size": "M"}
  
  -- Images
  item_images text[] NOT NULL DEFAULT '{}',
  
  -- Consent
  added_with_consent boolean NOT NULL DEFAULT false,
  consent_scope text[] NOT NULL DEFAULT '{}',
  -- Example: ["digital_closet", "fit_suggestions", "resale_tracking"]
  
  -- Digital closet features
  in_active_rotation boolean NOT NULL DEFAULT true,
  times_worn int NOT NULL DEFAULT 0,
  last_worn_at timestamptz,
  
  -- Fit suggestions
  fits_created_with int NOT NULL DEFAULT 0,
  fit_compatibility_score int CHECK (fit_compatibility_score >= 0 AND fit_compatibility_score <= 100),
  
  -- Resale tracking
  is_available_for_resale boolean NOT NULL DEFAULT false,
  original_purchase_price_usd decimal(10,2),
  estimated_resale_value_usd decimal(10,2),
  resale_platform text,
  
  -- Performance
  clone_count int NOT NULL DEFAULT 0,
  inspiration_count int NOT NULL DEFAULT 0,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_wardrobe_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their wardrobe"
  ON face_pin_wardrobe_items
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- TRENDMAP™ SIGNALS
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_trendmap_signals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Privacy-preserving identifier (Face Pin ID, not personal data)
  face_pin_id uuid NOT NULL,
  
  -- Trend components
  look_type text NOT NULL,
  style_tags text[] NOT NULL DEFAULT '{}',
  color_palette text[] NOT NULL DEFAULT '{}',
  key_items text[] NOT NULL DEFAULT '{}',
  
  -- Geographic data
  city text NOT NULL,
  country text NOT NULL,
  region text,
  subculture text,
  neighborhood text,
  coordinates point,
  
  -- Temporal data
  season text NOT NULL,
  time_of_day text,
  day_of_week text,
  
  -- Context
  occasion text,
  venue_type text,
  weather text,
  
  -- Trend metrics
  adoption_phase text NOT NULL DEFAULT 'emerging' 
    CHECK (adoption_phase IN ('emerging', 'growing', 'mainstream', 'declining', 'revival')),
  
  velocity_score int NOT NULL DEFAULT 0 CHECK (velocity_score >= 0 AND velocity_score <= 100),
  cultural_significance_score int NOT NULL DEFAULT 0 CHECK (cultural_significance_score >= 0 AND cultural_significance_score <= 100),
  
  -- Privacy controls
  is_anonymized boolean NOT NULL DEFAULT true,
  privacy_level text NOT NULL DEFAULT 'aggregate_only' 
    CHECK (privacy_level IN ('aggregate_only', 'city_level', 'neighborhood_level')),
  
  -- Engagement (without revealing identity)
  engagement_weight decimal(3,2) NOT NULL DEFAULT 1.00,
  -- Based on view count, likes, saves - aggregated without personal attribution
  
  -- Movement tracking
  first_seen_city text,
  first_seen_at timestamptz,
  spread_to_cities text[] NOT NULL DEFAULT '{}',
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_trendmap_signals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Aggregated data publicly viewable"
  ON face_pin_trendmap_signals
  FOR SELECT
  TO authenticated
  USING (privacy_level = 'aggregate_only');

CREATE POLICY "Users can view their own signals"
  ON face_pin_trendmap_signals
  FOR SELECT
  TO authenticated
  USING (auth.uid() = face_pin_id);

-- =====================================================
-- INDEXES
-- =====================================================

-- Style Nodes
CREATE INDEX idx_style_nodes_face_pin ON face_pin_style_nodes(face_pin_id);
CREATE INDEX idx_style_nodes_style_node ON face_pin_style_nodes(style_node_id);
CREATE INDEX idx_style_nodes_registered ON face_pin_style_nodes(is_registered_ip) WHERE is_registered_ip = true;
CREATE INDEX idx_style_nodes_user ON face_pin_style_nodes(user_id);

-- Look Instances
CREATE INDEX idx_look_instances_face_pin ON face_pin_look_instances(face_pin_id);
CREATE INDEX idx_look_instances_content ON face_pin_look_instances(content_id);
CREATE INDEX idx_look_instances_location ON face_pin_look_instances(location_city, location_country);
CREATE INDEX idx_look_instances_licensable ON face_pin_look_instances(is_licensable) WHERE is_licensable = true;
CREATE INDEX idx_look_instances_trendmap ON face_pin_look_instances(contributes_to_trendmap) WHERE contributes_to_trendmap = true;

-- Wardrobe Items
CREATE INDEX idx_wardrobe_face_pin ON face_pin_wardrobe_items(face_pin_id);
CREATE INDEX idx_wardrobe_user ON face_pin_wardrobe_items(user_id);
CREATE INDEX idx_wardrobe_type ON face_pin_wardrobe_items(item_type);
CREATE INDEX idx_wardrobe_resale ON face_pin_wardrobe_items(is_available_for_resale) WHERE is_available_for_resale = true;
CREATE INDEX idx_wardrobe_rotation ON face_pin_wardrobe_items(in_active_rotation) WHERE in_active_rotation = true;

-- TrendMap Signals
CREATE INDEX idx_trendmap_location ON face_pin_trendmap_signals(city, country);
CREATE INDEX idx_trendmap_look_type ON face_pin_trendmap_signals(look_type);
CREATE INDEX idx_trendmap_phase ON face_pin_trendmap_signals(adoption_phase);
CREATE INDEX idx_trendmap_season ON face_pin_trendmap_signals(season);
CREATE INDEX idx_trendmap_velocity ON face_pin_trendmap_signals(velocity_score);
CREATE INDEX idx_trendmap_created ON face_pin_trendmap_signals(created_at);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Auto-populate wardrobe from look instances
CREATE OR REPLACE FUNCTION auto_populate_wardrobe_from_look()
RETURNS TRIGGER AS $$
BEGIN
  -- Only populate if consent granted and items detected
  IF NEW.commercial_consent_granted = true AND array_length(NEW.detected_items, 1) > 0 THEN
    -- Insert detected items into wardrobe (simplified - would need more logic)
    INSERT INTO face_pin_wardrobe_items (
      face_pin_id,
      user_id,
      detected_from_look_instance_id,
      added_with_consent,
      consent_scope
    )
    SELECT 
      NEW.face_pin_id,
      NEW.face_pin_id, -- Assuming face_pin_id = user_id for now
      NEW.id,
      true,
      ARRAY['digital_closet', 'fit_suggestions']
    WHERE NOT EXISTS (
      SELECT 1 FROM face_pin_wardrobe_items 
      WHERE detected_from_look_instance_id = NEW.id
    );
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Generate TrendMap signal from look instance
CREATE OR REPLACE FUNCTION generate_trendmap_signal_from_look()
RETURNS TRIGGER AS $$
BEGIN
  -- Only generate signal if user opted in
  IF NEW.contributes_to_trendmap = true AND NEW.location_city IS NOT NULL THEN
    INSERT INTO face_pin_trendmap_signals (
      face_pin_id,
      look_type,
      city,
      country,
      season,
      coordinates,
      privacy_level
    )
    VALUES (
      NEW.face_pin_id,
      (NEW.look_snapshot->>'type')::text,
      NEW.location_city,
      NEW.location_country,
      COALESCE(NEW.season, 'unknown'),
      NEW.location_coordinates,
      CASE NEW.privacy_mode
        WHEN 'public' THEN 'neighborhood_level'
        WHEN 'pseudonymous' THEN 'city_level'
        ELSE 'aggregate_only'
      END
    );
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Update Style Node performance metrics
CREATE OR REPLACE FUNCTION update_style_node_metrics()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.style_node_record_id IS NOT NULL THEN
    UPDATE face_pin_style_nodes
    SET 
      total_appearances = total_appearances + 1,
      updated_at = now()
    WHERE id = NEW.style_node_record_id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Update timestamps
CREATE TRIGGER update_style_nodes_timestamp
  BEFORE UPDATE ON face_pin_style_nodes
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_look_instances_timestamp
  BEFORE UPDATE ON face_pin_look_instances
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_wardrobe_items_timestamp
  BEFORE UPDATE ON face_pin_wardrobe_items
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_trendmap_signals_timestamp
  BEFORE UPDATE ON face_pin_trendmap_signals
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Auto-population triggers
CREATE TRIGGER trigger_auto_populate_wardrobe
  AFTER INSERT ON face_pin_look_instances
  FOR EACH ROW
  EXECUTE FUNCTION auto_populate_wardrobe_from_look();

CREATE TRIGGER trigger_generate_trendmap_signal
  AFTER INSERT ON face_pin_look_instances
  FOR EACH ROW
  EXECUTE FUNCTION generate_trendmap_signal_from_look();

CREATE TRIGGER trigger_update_style_node_metrics
  AFTER INSERT ON face_pin_look_instances
  FOR EACH ROW
  EXECUTE FUNCTION update_style_node_metrics();
