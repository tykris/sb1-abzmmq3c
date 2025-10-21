/*
  # Face Pin™ KPI Tracking System

  Complete analytics and KPI tracking for Face Pin system measuring:
  - Consent turnaround time
  - Auto-approval rates by policy
  - Rights-clean coverage rate
  - Royalty yield per FacePin
  - Dispute rates and resolution time
  - Cultural carry index across TrendMap

  ## 1. New Tables

  ### `facepin_consent_metrics`
  Real-time consent workflow tracking
  - `metric_id` (uuid, primary key)
  - `consent_ticket_id` (uuid, references consent tickets)
  - `user_id` (uuid, person consenting)
  - `content_id` (uuid, content requiring consent)
  - `request_timestamp` (timestamptz, when consent requested)
  - `response_timestamp` (timestamptz, when consent given/denied)
  - `turnaround_seconds` (integer, calculated response time)
  - `approval_type` (text: 'auto', 'manual', 'policy-based', 'friend-rule')
  - `policy_rule_applied` (text, which auto-approval rule triggered)
  - `scope` (text: 'commercial', 'personal', 'editorial', 'brand')
  - `locale` (text, geographic region)

  ### `facepin_rights_coverage`
  Rights-clean coverage tracking per content
  - `coverage_id` (uuid, primary key)
  - `content_id` (uuid, the content being tracked)
  - `content_type` (text: 'pov', 'folder', 'clone', 'story')
  - `total_faces_detected` (integer)
  - `faces_consented` (integer)
  - `faces_pending` (integer)
  - `faces_denied` (integer)
  - `coverage_percentage` (numeric, consented/total * 100)
  - `is_rights_clean` (boolean, 100% coverage)
  - `eligible_for_brand_use` (boolean)
  - `last_updated` (timestamptz)

  ### `facepin_royalty_yields`
  Per-FacePin royalty performance tracking
  - `yield_id` (uuid, primary key)
  - `facepin_id` (uuid, references face_pins)
  - `user_id` (uuid, FacePin owner)
  - `period_start` (date)
  - `period_end` (date)
  - `total_appearances` (integer)
  - `commercial_uses` (integer)
  - `editorial_uses` (integer)
  - `brand_uses` (integer)
  - `total_royalties_earned` (numeric, in credits)
  - `avg_royalty_per_appearance` (numeric)
  - `role_distribution` (jsonb, breakdown by role: creator/featured/background)
  - `scope_distribution` (jsonb, breakdown by scope: commercial/editorial/brand)
  - `locale_distribution` (jsonb, breakdown by geographic region)
  - `top_earning_content` (jsonb, array of top content IDs)

  ### `facepin_dispute_tracking`
  Dispute resolution monitoring
  - `dispute_id` (uuid, primary key)
  - `facepin_id` (uuid, disputed FacePin)
  - `content_id` (uuid, disputed content)
  - `disputing_user_id` (uuid, who filed dispute)
  - `dispute_type` (text: 'misidentification', 'unauthorized-use', 'royalty-error', 'consent-revoked')
  - `dispute_reason` (text)
  - `filed_at` (timestamptz)
  - `resolved_at` (timestamptz)
  - `resolution_seconds` (integer, calculated)
  - `resolution_status` (text: 'pending', 'resolved-valid', 'resolved-invalid', 'escalated')
  - `resolution_action` (text, what was done)
  - `resolver_id` (uuid, who resolved)

  ### `facepin_cultural_carry_index`
  Measures how far FacePin moments travel across TrendMap
  - `carry_id` (uuid, primary key)
  - `facepin_id` (uuid, the FacePin being tracked)
  - `origin_content_id` (uuid, original content)
  - `origin_created_at` (timestamptz)
  - `clone_count` (integer, direct clones)
  - `remix_count` (integer, remixes/derivatives)
  - `cross_feed_appearances` (integer, appearances in different taste feeds)
  - `geographic_spread` (jsonb, array of locales reached)
  - `trendmap_velocity` (numeric, spread rate per day)
  - `cultural_impact_score` (numeric, 0-100)
  - `memory_nodes_created` (integer, LOOP memories referencing this)
  - `time_span_days` (integer, how long it's been traveling)
  - `last_sighting_at` (timestamptz)
  - `calculated_at` (timestamptz)

  ### `facepin_kpi_snapshots`
  Daily/hourly rollup of key metrics
  - `snapshot_id` (uuid, primary key)
  - `snapshot_date` (date)
  - `snapshot_hour` (integer, 0-23, null for daily)
  - `period_type` (text: 'hourly', 'daily', 'weekly', 'monthly')
  - `total_consent_requests` (integer)
  - `auto_approved_count` (integer)
  - `auto_approval_rate` (numeric, percentage)
  - `avg_turnaround_seconds` (numeric)
  - `median_turnaround_seconds` (numeric)
  - `total_content_pieces` (integer)
  - `rights_clean_count` (integer)
  - `rights_clean_rate` (numeric, percentage)
  - `total_royalties_paid` (numeric)
  - `avg_royalty_per_facepin` (numeric)
  - `active_disputes` (integer)
  - `disputes_resolved_24h` (integer)
  - `avg_dispute_resolution_hours` (numeric)
  - `cultural_carry_avg` (numeric, avg reach)

  ## 2. Indexes for Performance

  ## 3. RLS Policies

  ## 4. Functions for KPI Calculation
*/

-- =====================================================
-- 1. Create Tables
-- =====================================================

-- Consent Metrics
CREATE TABLE IF NOT EXISTS facepin_consent_metrics (
  metric_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  consent_ticket_id uuid REFERENCES appearance_approvals(approval_id),
  user_id uuid REFERENCES auth.users(id),
  content_id uuid NOT NULL,
  request_timestamp timestamptz NOT NULL DEFAULT now(),
  response_timestamp timestamptz,
  turnaround_seconds integer,
  approval_type text NOT NULL CHECK (approval_type IN ('auto', 'manual', 'policy-based', 'friend-rule')),
  policy_rule_applied text,
  scope text NOT NULL CHECK (scope IN ('commercial', 'personal', 'editorial', 'brand')),
  locale text DEFAULT 'US',
  created_at timestamptz DEFAULT now()
);

-- Rights Coverage
CREATE TABLE IF NOT EXISTS facepin_rights_coverage (
  coverage_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_id uuid NOT NULL UNIQUE,
  content_type text NOT NULL CHECK (content_type IN ('pov', 'folder', 'clone', 'story')),
  total_faces_detected integer DEFAULT 0,
  faces_consented integer DEFAULT 0,
  faces_pending integer DEFAULT 0,
  faces_denied integer DEFAULT 0,
  coverage_percentage numeric DEFAULT 0,
  is_rights_clean boolean DEFAULT false,
  eligible_for_brand_use boolean DEFAULT false,
  last_updated timestamptz DEFAULT now()
);

-- Royalty Yields
CREATE TABLE IF NOT EXISTS facepin_royalty_yields (
  yield_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  facepin_id uuid NOT NULL,
  user_id uuid REFERENCES auth.users(id),
  period_start date NOT NULL,
  period_end date NOT NULL,
  total_appearances integer DEFAULT 0,
  commercial_uses integer DEFAULT 0,
  editorial_uses integer DEFAULT 0,
  brand_uses integer DEFAULT 0,
  total_royalties_earned numeric DEFAULT 0,
  avg_royalty_per_appearance numeric DEFAULT 0,
  role_distribution jsonb DEFAULT '{}'::jsonb,
  scope_distribution jsonb DEFAULT '{}'::jsonb,
  locale_distribution jsonb DEFAULT '{}'::jsonb,
  top_earning_content jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  UNIQUE(facepin_id, period_start, period_end)
);

-- Dispute Tracking
CREATE TABLE IF NOT EXISTS facepin_dispute_tracking (
  dispute_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  facepin_id uuid NOT NULL,
  content_id uuid NOT NULL,
  disputing_user_id uuid REFERENCES auth.users(id),
  dispute_type text NOT NULL CHECK (dispute_type IN ('misidentification', 'unauthorized-use', 'royalty-error', 'consent-revoked')),
  dispute_reason text NOT NULL,
  filed_at timestamptz DEFAULT now(),
  resolved_at timestamptz,
  resolution_seconds integer,
  resolution_status text DEFAULT 'pending' CHECK (resolution_status IN ('pending', 'resolved-valid', 'resolved-invalid', 'escalated')),
  resolution_action text,
  resolver_id uuid REFERENCES auth.users(id)
);

-- Cultural Carry Index
CREATE TABLE IF NOT EXISTS facepin_cultural_carry_index (
  carry_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  facepin_id uuid NOT NULL,
  origin_content_id uuid NOT NULL,
  origin_created_at timestamptz NOT NULL,
  clone_count integer DEFAULT 0,
  remix_count integer DEFAULT 0,
  cross_feed_appearances integer DEFAULT 0,
  geographic_spread jsonb DEFAULT '[]'::jsonb,
  trendmap_velocity numeric DEFAULT 0,
  cultural_impact_score numeric DEFAULT 0,
  memory_nodes_created integer DEFAULT 0,
  time_span_days integer DEFAULT 0,
  last_sighting_at timestamptz,
  calculated_at timestamptz DEFAULT now(),
  UNIQUE(facepin_id, origin_content_id)
);

-- KPI Snapshots
CREATE TABLE IF NOT EXISTS facepin_kpi_snapshots (
  snapshot_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  snapshot_date date NOT NULL,
  snapshot_hour integer CHECK (snapshot_hour IS NULL OR (snapshot_hour >= 0 AND snapshot_hour <= 23)),
  period_type text NOT NULL CHECK (period_type IN ('hourly', 'daily', 'weekly', 'monthly')),
  total_consent_requests integer DEFAULT 0,
  auto_approved_count integer DEFAULT 0,
  auto_approval_rate numeric DEFAULT 0,
  avg_turnaround_seconds numeric DEFAULT 0,
  median_turnaround_seconds numeric DEFAULT 0,
  total_content_pieces integer DEFAULT 0,
  rights_clean_count integer DEFAULT 0,
  rights_clean_rate numeric DEFAULT 0,
  total_royalties_paid numeric DEFAULT 0,
  avg_royalty_per_facepin numeric DEFAULT 0,
  active_disputes integer DEFAULT 0,
  disputes_resolved_24h integer DEFAULT 0,
  avg_dispute_resolution_hours numeric DEFAULT 0,
  cultural_carry_avg numeric DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(snapshot_date, snapshot_hour, period_type)
);

-- =====================================================
-- 2. Performance Indexes
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_consent_metrics_user ON facepin_consent_metrics(user_id);
CREATE INDEX IF NOT EXISTS idx_consent_metrics_timestamp ON facepin_consent_metrics(request_timestamp);
CREATE INDEX IF NOT EXISTS idx_consent_metrics_approval_type ON facepin_consent_metrics(approval_type);
CREATE INDEX IF NOT EXISTS idx_consent_metrics_scope ON facepin_consent_metrics(scope);

CREATE INDEX IF NOT EXISTS idx_rights_coverage_content ON facepin_rights_coverage(content_id);
CREATE INDEX IF NOT EXISTS idx_rights_coverage_clean ON facepin_rights_coverage(is_rights_clean);
CREATE INDEX IF NOT EXISTS idx_rights_coverage_brand_eligible ON facepin_rights_coverage(eligible_for_brand_use);

CREATE INDEX IF NOT EXISTS idx_royalty_yields_facepin ON facepin_royalty_yields(facepin_id);
CREATE INDEX IF NOT EXISTS idx_royalty_yields_user ON facepin_royalty_yields(user_id);
CREATE INDEX IF NOT EXISTS idx_royalty_yields_period ON facepin_royalty_yields(period_start, period_end);

CREATE INDEX IF NOT EXISTS idx_disputes_facepin ON facepin_dispute_tracking(facepin_id);
CREATE INDEX IF NOT EXISTS idx_disputes_status ON facepin_dispute_tracking(resolution_status);
CREATE INDEX IF NOT EXISTS idx_disputes_filed ON facepin_dispute_tracking(filed_at);

CREATE INDEX IF NOT EXISTS idx_cultural_carry_facepin ON facepin_cultural_carry_index(facepin_id);
CREATE INDEX IF NOT EXISTS idx_cultural_carry_score ON facepin_cultural_carry_index(cultural_impact_score);

CREATE INDEX IF NOT EXISTS idx_kpi_snapshots_date ON facepin_kpi_snapshots(snapshot_date);
CREATE INDEX IF NOT EXISTS idx_kpi_snapshots_type ON facepin_kpi_snapshots(period_type);

-- =====================================================
-- 3. Row Level Security
-- =====================================================

ALTER TABLE facepin_consent_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE facepin_rights_coverage ENABLE ROW LEVEL SECURITY;
ALTER TABLE facepin_royalty_yields ENABLE ROW LEVEL SECURITY;
ALTER TABLE facepin_dispute_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE facepin_cultural_carry_index ENABLE ROW LEVEL SECURITY;
ALTER TABLE facepin_kpi_snapshots ENABLE ROW LEVEL SECURITY;

-- Consent Metrics: Users see their own, admins see all
CREATE POLICY "Users can view own consent metrics"
  ON facepin_consent_metrics FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert consent metrics"
  ON facepin_consent_metrics FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Rights Coverage: Public read for rights-clean check
CREATE POLICY "Anyone can view rights coverage"
  ON facepin_rights_coverage FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "System can manage rights coverage"
  ON facepin_rights_coverage FOR ALL
  TO authenticated
  USING (true);

-- Royalty Yields: Users see their own yields
CREATE POLICY "Users can view own royalty yields"
  ON facepin_royalty_yields FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can manage royalty yields"
  ON facepin_royalty_yields FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Disputes: Disputer and disputed can view
CREATE POLICY "Users can view relevant disputes"
  ON facepin_dispute_tracking FOR SELECT
  TO authenticated
  USING (
    auth.uid() = disputing_user_id OR
    EXISTS (
      SELECT 1 FROM face_pins
      WHERE face_pins.pin_id = facepin_dispute_tracking.facepin_id
      AND face_pins.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can file disputes"
  ON facepin_dispute_tracking FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = disputing_user_id);

-- Cultural Carry: Public read for discovery
CREATE POLICY "Anyone can view cultural carry index"
  ON facepin_cultural_carry_index FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "System can manage cultural carry"
  ON facepin_cultural_carry_index FOR ALL
  TO authenticated
  USING (true);

-- KPI Snapshots: Public read for transparency
CREATE POLICY "Anyone can view KPI snapshots"
  ON facepin_kpi_snapshots FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "System can insert KPI snapshots"
  ON facepin_kpi_snapshots FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- =====================================================
-- 4. Utility Functions
-- =====================================================

-- Calculate turnaround time on consent response
CREATE OR REPLACE FUNCTION calculate_consent_turnaround()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.response_timestamp IS NOT NULL AND OLD.response_timestamp IS NULL THEN
    NEW.turnaround_seconds := EXTRACT(EPOCH FROM (NEW.response_timestamp - NEW.request_timestamp))::integer;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_consent_turnaround
  BEFORE UPDATE ON facepin_consent_metrics
  FOR EACH ROW
  EXECUTE FUNCTION calculate_consent_turnaround();

-- Calculate dispute resolution time
CREATE OR REPLACE FUNCTION calculate_dispute_resolution_time()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.resolved_at IS NOT NULL AND OLD.resolved_at IS NULL THEN
    NEW.resolution_seconds := EXTRACT(EPOCH FROM (NEW.resolved_at - NEW.filed_at))::integer;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_dispute_resolution
  BEFORE UPDATE ON facepin_dispute_tracking
  FOR EACH ROW
  EXECUTE FUNCTION calculate_dispute_resolution_time();

-- Update rights coverage when consent changes
CREATE OR REPLACE FUNCTION update_rights_coverage()
RETURNS TRIGGER AS $$
DECLARE
  v_total integer;
  v_consented integer;
  v_pending integer;
  v_denied integer;
  v_percentage numeric;
BEGIN
  -- Count face detections for this content
  SELECT
    COUNT(*),
    COUNT(*) FILTER (WHERE status = 'approved' OR status = 'auto_approved'),
    COUNT(*) FILTER (WHERE status = 'pending'),
    COUNT(*) FILTER (WHERE status = 'denied')
  INTO v_total, v_consented, v_pending, v_denied
  FROM appearance_approvals
  WHERE content_id = COALESCE(NEW.content_id, OLD.content_id);

  v_percentage := CASE WHEN v_total > 0 THEN (v_consented::numeric / v_total * 100) ELSE 0 END;

  INSERT INTO facepin_rights_coverage (
    content_id,
    content_type,
    total_faces_detected,
    faces_consented,
    faces_pending,
    faces_denied,
    coverage_percentage,
    is_rights_clean,
    eligible_for_brand_use,
    last_updated
  ) VALUES (
    COALESCE(NEW.content_id, OLD.content_id),
    'pov',
    v_total,
    v_consented,
    v_pending,
    v_denied,
    v_percentage,
    v_percentage = 100,
    v_percentage = 100 AND v_denied = 0,
    now()
  )
  ON CONFLICT (content_id) DO UPDATE SET
    total_faces_detected = v_total,
    faces_consented = v_consented,
    faces_pending = v_pending,
    faces_denied = v_denied,
    coverage_percentage = v_percentage,
    is_rights_clean = v_percentage = 100,
    eligible_for_brand_use = v_percentage = 100 AND v_denied = 0,
    last_updated = now();

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_rights_coverage
  AFTER INSERT OR UPDATE ON appearance_approvals
  FOR EACH ROW
  EXECUTE FUNCTION update_rights_coverage();

-- Function to generate daily KPI snapshot
CREATE OR REPLACE FUNCTION generate_daily_kpi_snapshot(snapshot_date date DEFAULT CURRENT_DATE)
RETURNS void AS $$
DECLARE
  v_total_requests integer;
  v_auto_approved integer;
  v_auto_rate numeric;
  v_avg_turnaround numeric;
  v_median_turnaround numeric;
  v_total_content integer;
  v_rights_clean integer;
  v_rights_rate numeric;
  v_total_royalties numeric;
  v_avg_royalty numeric;
  v_active_disputes integer;
  v_resolved_24h integer;
  v_avg_resolution numeric;
  v_cultural_avg numeric;
BEGIN
  -- Consent metrics
  SELECT
    COUNT(*),
    COUNT(*) FILTER (WHERE approval_type IN ('auto', 'policy-based')),
    AVG(turnaround_seconds),
    PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY turnaround_seconds)
  INTO v_total_requests, v_auto_approved, v_avg_turnaround, v_median_turnaround
  FROM facepin_consent_metrics
  WHERE DATE(request_timestamp) = snapshot_date;

  v_auto_rate := CASE WHEN v_total_requests > 0 THEN (v_auto_approved::numeric / v_total_requests * 100) ELSE 0 END;

  -- Rights coverage
  SELECT COUNT(*), COUNT(*) FILTER (WHERE is_rights_clean)
  INTO v_total_content, v_rights_clean
  FROM facepin_rights_coverage
  WHERE DATE(last_updated) = snapshot_date;

  v_rights_rate := CASE WHEN v_total_content > 0 THEN (v_rights_clean::numeric / v_total_content * 100) ELSE 0 END;

  -- Royalties
  SELECT SUM(total_royalties_earned), AVG(avg_royalty_per_appearance)
  INTO v_total_royalties, v_avg_royalty
  FROM facepin_royalty_yields
  WHERE period_start <= snapshot_date AND period_end >= snapshot_date;

  -- Disputes
  SELECT
    COUNT(*) FILTER (WHERE resolution_status = 'pending'),
    COUNT(*) FILTER (WHERE DATE(resolved_at) = snapshot_date),
    AVG(resolution_seconds / 3600.0) FILTER (WHERE DATE(resolved_at) = snapshot_date)
  INTO v_active_disputes, v_resolved_24h, v_avg_resolution
  FROM facepin_dispute_tracking;

  -- Cultural carry
  SELECT AVG(cultural_impact_score)
  INTO v_cultural_avg
  FROM facepin_cultural_carry_index
  WHERE DATE(calculated_at) = snapshot_date;

  -- Insert snapshot
  INSERT INTO facepin_kpi_snapshots (
    snapshot_date,
    period_type,
    total_consent_requests,
    auto_approved_count,
    auto_approval_rate,
    avg_turnaround_seconds,
    median_turnaround_seconds,
    total_content_pieces,
    rights_clean_count,
    rights_clean_rate,
    total_royalties_paid,
    avg_royalty_per_facepin,
    active_disputes,
    disputes_resolved_24h,
    avg_dispute_resolution_hours,
    cultural_carry_avg
  ) VALUES (
    snapshot_date,
    'daily',
    COALESCE(v_total_requests, 0),
    COALESCE(v_auto_approved, 0),
    COALESCE(v_auto_rate, 0),
    COALESCE(v_avg_turnaround, 0),
    COALESCE(v_median_turnaround, 0),
    COALESCE(v_total_content, 0),
    COALESCE(v_rights_clean, 0),
    COALESCE(v_rights_rate, 0),
    COALESCE(v_total_royalties, 0),
    COALESCE(v_avg_royalty, 0),
    COALESCE(v_active_disputes, 0),
    COALESCE(v_resolved_24h, 0),
    COALESCE(v_avg_resolution, 0),
    COALESCE(v_cultural_avg, 0)
  )
  ON CONFLICT (snapshot_date, snapshot_hour, period_type) DO UPDATE SET
    total_consent_requests = EXCLUDED.total_consent_requests,
    auto_approved_count = EXCLUDED.auto_approved_count,
    auto_approval_rate = EXCLUDED.auto_approval_rate,
    avg_turnaround_seconds = EXCLUDED.avg_turnaround_seconds,
    median_turnaround_seconds = EXCLUDED.median_turnaround_seconds,
    total_content_pieces = EXCLUDED.total_content_pieces,
    rights_clean_count = EXCLUDED.rights_clean_count,
    rights_clean_rate = EXCLUDED.rights_clean_rate,
    total_royalties_paid = EXCLUDED.total_royalties_paid,
    avg_royalty_per_facepin = EXCLUDED.avg_royalty_per_facepin,
    active_disputes = EXCLUDED.active_disputes,
    disputes_resolved_24h = EXCLUDED.disputes_resolved_24h,
    avg_dispute_resolution_hours = EXCLUDED.avg_dispute_resolution_hours,
    cultural_carry_avg = EXCLUDED.cultural_carry_avg;
END;
$$ LANGUAGE plpgsql;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
