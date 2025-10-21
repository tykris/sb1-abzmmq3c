/*
  # Global Scaling & Cultural Authenticity Systems

  1. New Tables
    - `trendmap_layers`
      - `id` (uuid, primary key)
      - `layer_type` (text) - local, regional, global
      - `location_name` (text)
      - `location_code` (text) - city/region code
      - `culture_zone` (text) - e.g., West African, East Asian
      - `authenticity_score` (decimal)
      - `active_trends_count` (integer)
      - `created_at` (timestamptz)

    - `trend_promotions`
      - `id` (uuid, primary key)
      - `pov_id` (uuid)
      - `from_layer` (text)
      - `to_layer` (text)
      - `promotion_score` (decimal)
      - `views_at_promotion` (bigint)
      - `authenticity_at_promotion` (decimal)
      - `promoted_at` (timestamptz)

    - `contextual_overlays`
      - `id` (uuid, primary key)
      - `pov_id` (uuid)
      - `overlay_type` (text) - cultural_note, language_translation, audio_narration, visual_annotation
      - `content` (text)
      - `language_code` (text)
      - `position_data` (jsonb) - for visual annotations
      - `ai_confidence` (decimal)
      - `validated_by_community` (boolean)
      - `created_at` (timestamptz)

    - `translation_quality`
      - `id` (uuid, primary key)
      - `overlay_id` (uuid, references contextual_overlays)
      - `source_language` (text)
      - `target_language` (text)
      - `accuracy_score` (decimal)
      - `validated_by` (uuid, references users)
      - `validation_count` (integer)
      - `last_validated` (timestamptz)

    - `validation_tiers`
      - `id` (uuid, primary key)
      - `pov_id` (uuid)
      - `tier_level` (integer) - 1: AI, 2: Community, 3: Ambassador, 4: Council
      - `ai_confidence_score` (decimal)
      - `routing_reason` (text)
      - `processing_time_seconds` (integer)
      - `routed_at` (timestamptz)
      - `completed_at` (timestamptz)

    - `culture_zones`
      - `id` (uuid, primary key)
      - `zone_name` (text)
      - `zone_code` (text)
      - `countries` (jsonb) - array of country codes
      - `languages` (jsonb) - array of language codes
      - `authenticity_threshold` (decimal)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Public can view trendmap layers and trends
    - Authenticated users can contribute to translations
    - Validators can manage validation tiers
*/

-- TrendMap Layers
CREATE TABLE IF NOT EXISTS trendmap_layers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  layer_type text NOT NULL CHECK (layer_type IN ('local', 'regional', 'global')),
  location_name text NOT NULL,
  location_code text NOT NULL,
  culture_zone text,
  authenticity_score decimal(5,2) DEFAULT 0,
  active_trends_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Trend Promotions
CREATE TABLE IF NOT EXISTS trend_promotions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid NOT NULL,
  from_layer text NOT NULL,
  to_layer text NOT NULL,
  promotion_score decimal(5,2) NOT NULL,
  views_at_promotion bigint DEFAULT 0,
  authenticity_at_promotion decimal(5,2) DEFAULT 0,
  promoted_at timestamptz DEFAULT now()
);

-- Contextual Overlays
CREATE TABLE IF NOT EXISTS contextual_overlays (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid NOT NULL,
  overlay_type text NOT NULL CHECK (overlay_type IN ('cultural_note', 'language_translation', 'audio_narration', 'visual_annotation')),
  content text NOT NULL,
  language_code text DEFAULT 'en',
  position_data jsonb DEFAULT '{}'::jsonb,
  ai_confidence decimal(5,2) DEFAULT 0,
  validated_by_community boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Translation Quality
CREATE TABLE IF NOT EXISTS translation_quality (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  overlay_id uuid REFERENCES contextual_overlays(id) ON DELETE CASCADE NOT NULL,
  source_language text NOT NULL,
  target_language text NOT NULL,
  accuracy_score decimal(5,2) DEFAULT 0,
  validated_by uuid REFERENCES auth.users(id),
  validation_count integer DEFAULT 0,
  last_validated timestamptz DEFAULT now()
);

-- Validation Tiers
CREATE TABLE IF NOT EXISTS validation_tiers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pov_id uuid NOT NULL,
  tier_level integer NOT NULL CHECK (tier_level BETWEEN 1 AND 4),
  ai_confidence_score decimal(5,2) NOT NULL,
  routing_reason text NOT NULL,
  processing_time_seconds integer,
  routed_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

-- Culture Zones
CREATE TABLE IF NOT EXISTS culture_zones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  zone_name text NOT NULL UNIQUE,
  zone_code text NOT NULL UNIQUE,
  countries jsonb DEFAULT '[]'::jsonb,
  languages jsonb DEFAULT '[]'::jsonb,
  authenticity_threshold decimal(5,2) DEFAULT 80,
  created_at timestamptz DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_trendmap_layers_type ON trendmap_layers(layer_type);
CREATE INDEX IF NOT EXISTS idx_trendmap_layers_location ON trendmap_layers(location_code);
CREATE INDEX IF NOT EXISTS idx_trend_promotions_pov_id ON trend_promotions(pov_id);
CREATE INDEX IF NOT EXISTS idx_trend_promotions_layers ON trend_promotions(from_layer, to_layer);
CREATE INDEX IF NOT EXISTS idx_contextual_overlays_pov_id ON contextual_overlays(pov_id);
CREATE INDEX IF NOT EXISTS idx_contextual_overlays_type ON contextual_overlays(overlay_type);
CREATE INDEX IF NOT EXISTS idx_contextual_overlays_language ON contextual_overlays(language_code);
CREATE INDEX IF NOT EXISTS idx_translation_quality_overlay_id ON translation_quality(overlay_id);
CREATE INDEX IF NOT EXISTS idx_validation_tiers_pov_id ON validation_tiers(pov_id);
CREATE INDEX IF NOT EXISTS idx_validation_tiers_tier_level ON validation_tiers(tier_level);

-- Enable RLS
ALTER TABLE trendmap_layers ENABLE ROW LEVEL SECURITY;
ALTER TABLE trend_promotions ENABLE ROW LEVEL SECURITY;
ALTER TABLE contextual_overlays ENABLE ROW LEVEL SECURITY;
ALTER TABLE translation_quality ENABLE ROW LEVEL SECURITY;
ALTER TABLE validation_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE culture_zones ENABLE ROW LEVEL SECURITY;

-- RLS Policies for trendmap_layers
CREATE POLICY "Public can view all trendmap layers"
  ON trendmap_layers
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "System can manage trendmap layers"
  ON trendmap_layers
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for trend_promotions
CREATE POLICY "Public can view trend promotions"
  ON trend_promotions
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "System can manage trend promotions"
  ON trend_promotions
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for contextual_overlays
CREATE POLICY "Public can view contextual overlays"
  ON contextual_overlays
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can create overlays"
  ON contextual_overlays
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- RLS Policies for translation_quality
CREATE POLICY "Public can view translation quality"
  ON translation_quality
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can validate translations"
  ON translation_quality
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for validation_tiers
CREATE POLICY "Authenticated users can view validation tiers"
  ON validation_tiers
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "System can manage validation tiers"
  ON validation_tiers
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for culture_zones
CREATE POLICY "Public can view culture zones"
  ON culture_zones
  FOR SELECT
  TO public
  USING (true);

-- Function to determine validation tier based on AI confidence
CREATE OR REPLACE FUNCTION determine_validation_tier(
  p_ai_confidence decimal,
  p_cultural_flags jsonb
)
RETURNS integer AS $$
DECLARE
  tier integer;
  flag_count integer;
  sacred_flag boolean;
BEGIN
  -- Count cultural flags
  flag_count := jsonb_array_length(COALESCE(p_cultural_flags, '[]'::jsonb));

  -- Check for sacred content flag
  sacred_flag := (p_cultural_flags ? 'sacred_spaces') OR (p_cultural_flags ? 'religious_context');

  -- Tier 4: Council (sacred content or very low confidence)
  IF sacred_flag OR p_ai_confidence < 50 THEN
    tier := 4;
  -- Tier 3: Ambassador (medium confidence or multiple flags)
  ELSIF p_ai_confidence < 70 OR flag_count > 2 THEN
    tier := 3;
  -- Tier 2: Community (some cultural elements)
  ELSIF p_ai_confidence < 95 OR flag_count > 0 THEN
    tier := 2;
  -- Tier 1: AI Auto-approve (high confidence, no flags)
  ELSE
    tier := 1;
  END IF;

  RETURN tier;
END;
$$ LANGUAGE plpgsql;

-- Function to check if POV qualifies for promotion
CREATE OR REPLACE FUNCTION check_promotion_eligibility(
  p_pov_id uuid,
  p_current_layer text
)
RETURNS jsonb AS $$
DECLARE
  pov_views bigint;
  pov_authenticity decimal;
  eligible boolean := false;
  target_layer text;
  result jsonb;
BEGIN
  -- Get POV metrics (would come from actual POV table)
  -- Placeholder values for demo
  pov_views := 150000;
  pov_authenticity := 85;

  -- Check promotion criteria based on current layer
  IF p_current_layer = 'local' THEN
    IF pov_authenticity >= 70 AND pov_views >= 100000 THEN
      eligible := true;
      target_layer := 'regional';
    END IF;
  ELSIF p_current_layer = 'regional' THEN
    IF pov_authenticity >= 80 AND pov_views >= 500000 THEN
      eligible := true;
      target_layer := 'global';
    END IF;
  END IF;

  result := jsonb_build_object(
    'eligible', eligible,
    'current_layer', p_current_layer,
    'target_layer', target_layer,
    'views', pov_views,
    'authenticity', pov_authenticity
  );

  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Function to auto-generate contextual overlays
CREATE OR REPLACE FUNCTION generate_contextual_overlays(
  p_pov_id uuid,
  p_cultural_elements jsonb,
  p_original_language text
)
RETURNS void AS $$
DECLARE
  element jsonb;
  overlay_content text;
BEGIN
  -- Generate cultural note overlays for each detected element
  FOR element IN SELECT * FROM jsonb_array_elements(p_cultural_elements)
  LOOP
    overlay_content := element->>'description';

    INSERT INTO contextual_overlays (
      pov_id,
      overlay_type,
      content,
      language_code,
      ai_confidence
    ) VALUES (
      p_pov_id,
      'cultural_note',
      overlay_content,
      'en',
      (element->>'confidence')::decimal
    );
  END LOOP;

  -- Generate language translation overlay if not English
  IF p_original_language != 'en' THEN
    INSERT INTO contextual_overlays (
      pov_id,
      overlay_type,
      content,
      language_code,
      ai_confidence
    ) VALUES (
      p_pov_id,
      'language_translation',
      'Auto-translation from ' || p_original_language || ' to English',
      'en',
      95
    );
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Seed culture zones
INSERT INTO culture_zones (zone_name, zone_code, countries, languages, authenticity_threshold) VALUES
  ('West African Culture Zone', 'WAFR', '["NG", "GH", "SN", "CI", "BJ"]', '["yo", "ig", "ha", "tw", "wo", "fr"]', 80),
  ('East Asian Culture Zone', 'EASI', '["JP", "KR", "CN", "TW"]', '["ja", "ko", "zh", "zh-TW"]', 85),
  ('South Asian Culture Zone', 'SASI', '["IN", "PK", "BD", "LK"]', '["hi", "ur", "bn", "ta", "te"]', 82),
  ('Latin American Culture Zone', 'LATM', '["MX", "BR", "AR", "CO", "PE"]', '["es", "pt"]', 78),
  ('Middle Eastern Culture Zone', 'MIDE', '["SA", "AE", "EG", "TR", "IR"]', '["ar", "tr", "fa"]', 88),
  ('European Culture Zone', 'EURO', '["FR", "IT", "ES", "DE", "UK"]', '["fr", "it", "es", "de", "en"]', 75)
ON CONFLICT (zone_code) DO NOTHING;

-- View for trendmap analytics
CREATE OR REPLACE VIEW trendmap_analytics AS
SELECT
  tl.layer_type,
  tl.location_name,
  tl.culture_zone,
  tl.authenticity_score,
  COUNT(tp.id) as total_promotions,
  AVG(tp.authenticity_at_promotion) as avg_promotion_authenticity
FROM trendmap_layers tl
LEFT JOIN trend_promotions tp ON tl.location_code = tp.from_layer
GROUP BY tl.id;

-- View for translation quality dashboard
CREATE OR REPLACE VIEW translation_quality_dashboard AS
SELECT
  tq.source_language,
  tq.target_language,
  AVG(tq.accuracy_score) as avg_accuracy,
  COUNT(*) as total_translations,
  SUM(tq.validation_count) as total_validations
FROM translation_quality tq
GROUP BY tq.source_language, tq.target_language;
