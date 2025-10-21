/*
  # Master Ecosystem Command Registry

  ## Overview
  Creates a command registry system to enforce ecosystem-wide standards and track
  cross-system integration health. This ensures all new features are deployed across
  the entire app from day 1.

  ## Master Command
  **ECOSYSTEM_WIDE_FEATURE_DEPLOYMENT**

  All new features MUST be implemented across the entire app ecosystem from day 1.
  This is essential for cross-system integration so we know what's not working.

  ## New Tables

  1. `master_ecosystem_commands` - Registry of mandatory ecosystem-wide rules
  2. `ecosystem_integration_health` - Real-time health monitoring per system
  3. `ecosystem_feature_rollout` - Feature implementation tracking across systems

  ## Purpose
  - Enforce ecosystem-wide deployment standards
  - Monitor cross-system integration health
  - Detect failures immediately
  - Track feature rollout completeness
  - Prevent silent system failures

  ## Applies To All Systems
  - Clone Commerce
  - Shopping
  - Marketplace
  - LOOP Memory
  - Face Pin
  - POV Content
  - Discovery Feeds
  - Taste AI
  - Wardrobe AI
  - Style Node
  - TrendMap
  - Analytics
  - Hangouts
  - PARA Automation
  - Brand & AdTech
*/

-- =====================================================
-- MASTER COMMAND REGISTRY
-- =====================================================

CREATE TABLE IF NOT EXISTS master_ecosystem_commands (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Command identification
  command_name text NOT NULL UNIQUE,
  command_category text NOT NULL CHECK (command_category IN (
    'integration_requirement',
    'feature_policy',
    'cross_system_rule',
    'deployment_standard',
    'monitoring_requirement'
  )),

  -- Command details
  command_description text NOT NULL,
  applies_to_systems text[] NOT NULL DEFAULT '{}',

  -- Enforcement
  is_mandatory boolean NOT NULL DEFAULT true,
  enforcement_level text NOT NULL DEFAULT 'critical' CHECK (enforcement_level IN ('critical', 'high', 'medium', 'low')),

  -- Implementation tracking
  implemented_in_systems text[] NOT NULL DEFAULT '{}',
  missing_from_systems text[] NOT NULL DEFAULT '{}',

  -- Validation
  has_validation_check boolean NOT NULL DEFAULT false,
  validation_function_name text,

  -- Metadata
  created_by text NOT NULL DEFAULT 'system',
  rationale text,

  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE master_ecosystem_commands ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view master commands"
  ON master_ecosystem_commands
  FOR SELECT
  TO authenticated
  USING (true);

-- =====================================================
-- INTEGRATION HEALTH MONITORING
-- =====================================================

CREATE TABLE IF NOT EXISTS ecosystem_integration_health (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- System identification
  system_name text NOT NULL,
  subsystem_name text,

  -- Health metrics
  health_status text NOT NULL DEFAULT 'unknown' CHECK (health_status IN (
    'healthy',
    'degraded',
    'failing',
    'down',
    'unknown'
  )),

  -- Integration checks
  connected_to_systems text[] NOT NULL DEFAULT '{}',
  failed_integrations text[] NOT NULL DEFAULT '{}',

  -- Performance metrics
  avg_response_time_ms int,
  error_rate_percent decimal(5,2),
  uptime_percent decimal(5,2),

  -- Last check
  last_health_check_at timestamptz NOT NULL DEFAULT now(),
  last_error_message text,

  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  UNIQUE(system_name, subsystem_name)
);

ALTER TABLE ecosystem_integration_health ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view integration health"
  ON ecosystem_integration_health
  FOR SELECT
  TO authenticated
  USING (true);

-- =====================================================
-- FEATURE ROLLOUT TRACKING
-- =====================================================

CREATE TABLE IF NOT EXISTS ecosystem_feature_rollout (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Feature identification
  feature_name text NOT NULL,
  feature_type text NOT NULL CHECK (feature_type IN (
    'cross_system_integration',
    'monitoring',
    'analytics',
    'security',
    'performance',
    'user_experience'
  )),

  -- Rollout requirements
  must_implement_in_systems text[] NOT NULL DEFAULT '{}',
  optional_systems text[] NOT NULL DEFAULT '{}',

  -- Implementation status
  implemented_count int NOT NULL DEFAULT 0,
  required_count int NOT NULL DEFAULT 0,
  rollout_percent decimal(5,2) NOT NULL DEFAULT 0.00,

  is_complete boolean NOT NULL DEFAULT false,

  -- Blockers
  blocked_systems text[] NOT NULL DEFAULT '{}',
  blocker_reasons jsonb,

  -- Audit
  started_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE ecosystem_feature_rollout ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view feature rollout"
  ON ecosystem_feature_rollout
  FOR SELECT
  TO authenticated
  USING (true);

-- =====================================================
-- INSERT MASTER COMMAND
-- =====================================================

INSERT INTO master_ecosystem_commands (
  command_name,
  command_category,
  command_description,
  applies_to_systems,
  is_mandatory,
  enforcement_level,
  rationale
)
VALUES (
  'ECOSYSTEM_WIDE_FEATURE_DEPLOYMENT',
  'integration_requirement',
  'All new features must be implemented across the entire app ecosystem from day 1. This ensures complete cross-system integration and immediate visibility into what is not working.',
  ARRAY[
    'clone_commerce',
    'shopping',
    'marketplace',
    'loop',
    'face_pin',
    'pov_content',
    'discovery',
    'taste_ai',
    'wardrobe',
    'style_node',
    'trendmap',
    'analytics',
    'hangouts',
    'para_automation',
    'brand_adtech'
  ],
  true,
  'critical',
  'Essential for cross-system integration monitoring. Enables immediate detection of failures, integration breaks, and system incompatibilities. Prevents silent failures and ensures data flows correctly across all touchpoints.'
)
ON CONFLICT (command_name) DO UPDATE
SET
  command_description = EXCLUDED.command_description,
  applies_to_systems = EXCLUDED.applies_to_systems,
  rationale = EXCLUDED.rationale,
  updated_at = now();

-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX idx_master_commands_category
  ON master_ecosystem_commands(command_category);
CREATE INDEX idx_master_commands_mandatory
  ON master_ecosystem_commands(is_mandatory) WHERE is_mandatory = true;

CREATE INDEX idx_integration_health_system
  ON ecosystem_integration_health(system_name);
CREATE INDEX idx_integration_health_status
  ON ecosystem_integration_health(health_status);
CREATE INDEX idx_integration_health_last_check
  ON ecosystem_integration_health(last_health_check_at DESC);

CREATE INDEX idx_feature_rollout_incomplete
  ON ecosystem_feature_rollout(is_complete) WHERE is_complete = false;
CREATE INDEX idx_feature_rollout_name
  ON ecosystem_feature_rollout(feature_name);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Check if a system meets all mandatory commands
CREATE OR REPLACE FUNCTION check_system_compliance(p_system_name text)
RETURNS TABLE(
  command_name text,
  is_compliant boolean,
  enforcement_level text
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    mec.command_name,
    p_system_name = ANY(mec.implemented_in_systems) as is_compliant,
    mec.enforcement_level
  FROM master_ecosystem_commands mec
  WHERE mec.is_mandatory = true
    AND p_system_name = ANY(mec.applies_to_systems);
END;
$$ LANGUAGE plpgsql;

-- Update feature rollout progress
CREATE OR REPLACE FUNCTION update_feature_rollout_progress(p_feature_name text)
RETURNS void AS $$
DECLARE
  v_implemented int;
  v_required int;
BEGIN
  SELECT
    COALESCE(array_length(implemented_in_systems, 1), 0),
    COALESCE(array_length(must_implement_in_systems, 1), 0)
  INTO v_implemented, v_required
  FROM ecosystem_feature_rollout
  WHERE feature_name = p_feature_name;

  UPDATE ecosystem_feature_rollout
  SET
    implemented_count = v_implemented,
    required_count = v_required,
    rollout_percent = CASE
      WHEN v_required > 0 THEN (v_implemented::decimal / v_required::decimal * 100)
      ELSE 0
    END,
    is_complete = (v_implemented >= v_required AND v_required > 0),
    updated_at = now()
  WHERE feature_name = p_feature_name;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- TRIGGERS
-- =====================================================

CREATE TRIGGER update_master_commands_timestamp
  BEFORE UPDATE ON master_ecosystem_commands
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_integration_health_timestamp
  BEFORE UPDATE ON ecosystem_integration_health
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_feature_rollout_timestamp
  BEFORE UPDATE ON ecosystem_feature_rollout
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
