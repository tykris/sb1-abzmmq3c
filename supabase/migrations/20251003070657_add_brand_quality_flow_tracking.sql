/*
  # Brand Quality Control Flow Tracking System

  1. New Tables
    - `brand_campaign_flows`
      - `id` (uuid, primary key)
      - `brand_id` (uuid, references users)
      - `campaign_id` (uuid)
      - `scenario_type` (text) - dior_lagos, mcdonalds_tokyo, airbnb_morocco
      - `severity_level` (text) - none, low_medium, high, sacred
      - `current_step` (text) - upload, ai_scan, attribution, clique, ambassador, council, publish
      - `flow_status` (text) - in_progress, approved, rejected, blocked
      - `started_at` (timestamptz)
      - `completed_at` (timestamptz)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `flow_step_completions`
      - `id` (uuid, primary key)
      - `flow_id` (uuid, references brand_campaign_flows)
      - `step_name` (text)
      - `step_status` (text) - pending, in_progress, completed, skipped
      - `step_result` (jsonb) - stores step-specific data (votes, reviews, etc)
      - `completed_by` (uuid, references users)
      - `completed_at` (timestamptz)
      - `created_at` (timestamptz)

    - `severity_routing_logs`
      - `id` (uuid, primary key)
      - `flow_id` (uuid, references brand_campaign_flows)
      - `detected_elements` (jsonb) - cultural elements detected by AI
      - `severity_score` (integer) - 0-100 calculated severity
      - `routing_decision` (text) - auto_pass, attribution_required, review_required, council_required
      - `ai_confidence` (decimal)
      - `created_at` (timestamptz)

    - `flow_escalations`
      - `id` (uuid, primary key)
      - `flow_id` (uuid, references brand_campaign_flows)
      - `from_step` (text)
      - `to_step` (text)
      - `escalation_reason` (text)
      - `escalated_by` (uuid, references users)
      - `escalated_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Brands can view their own flows
    - Admins and ambassadors can view flows they're reviewing
    - Public can view published flow summaries (for transparency)
*/

-- Brand Campaign Flows
CREATE TABLE IF NOT EXISTS brand_campaign_flows (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  campaign_id uuid,
  scenario_type text NOT NULL CHECK (scenario_type IN ('dior_lagos', 'mcdonalds_tokyo', 'airbnb_morocco', 'custom')),
  severity_level text NOT NULL CHECK (severity_level IN ('none', 'low_medium', 'high', 'sacred')),
  current_step text NOT NULL CHECK (current_step IN ('upload', 'ai_scan', 'attribution', 'clique', 'ambassador', 'council', 'publish')),
  flow_status text NOT NULL DEFAULT 'in_progress' CHECK (flow_status IN ('in_progress', 'approved', 'rejected', 'blocked')),
  started_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Flow Step Completions
CREATE TABLE IF NOT EXISTS flow_step_completions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  flow_id uuid REFERENCES brand_campaign_flows(id) ON DELETE CASCADE NOT NULL,
  step_name text NOT NULL,
  step_status text NOT NULL DEFAULT 'pending' CHECK (step_status IN ('pending', 'in_progress', 'completed', 'skipped')),
  step_result jsonb DEFAULT '{}'::jsonb,
  completed_by uuid REFERENCES auth.users(id),
  completed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Severity Routing Logs
CREATE TABLE IF NOT EXISTS severity_routing_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  flow_id uuid REFERENCES brand_campaign_flows(id) ON DELETE CASCADE NOT NULL,
  detected_elements jsonb DEFAULT '[]'::jsonb,
  severity_score integer CHECK (severity_score >= 0 AND severity_score <= 100),
  routing_decision text NOT NULL CHECK (routing_decision IN ('auto_pass', 'attribution_required', 'review_required', 'council_required')),
  ai_confidence decimal(5,2) CHECK (ai_confidence >= 0 AND ai_confidence <= 1),
  created_at timestamptz DEFAULT now()
);

-- Flow Escalations
CREATE TABLE IF NOT EXISTS flow_escalations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  flow_id uuid REFERENCES brand_campaign_flows(id) ON DELETE CASCADE NOT NULL,
  from_step text NOT NULL,
  to_step text NOT NULL,
  escalation_reason text NOT NULL,
  escalated_by uuid REFERENCES auth.users(id),
  escalated_at timestamptz DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_brand_campaign_flows_brand_id ON brand_campaign_flows(brand_id);
CREATE INDEX IF NOT EXISTS idx_brand_campaign_flows_status ON brand_campaign_flows(flow_status);
CREATE INDEX IF NOT EXISTS idx_brand_campaign_flows_severity ON brand_campaign_flows(severity_level);
CREATE INDEX IF NOT EXISTS idx_flow_step_completions_flow_id ON flow_step_completions(flow_id);
CREATE INDEX IF NOT EXISTS idx_severity_routing_logs_flow_id ON severity_routing_logs(flow_id);
CREATE INDEX IF NOT EXISTS idx_flow_escalations_flow_id ON flow_escalations(flow_id);

-- Enable Row Level Security
ALTER TABLE brand_campaign_flows ENABLE ROW LEVEL SECURITY;
ALTER TABLE flow_step_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE severity_routing_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE flow_escalations ENABLE ROW LEVEL SECURITY;

-- RLS Policies for brand_campaign_flows

CREATE POLICY "Brands can view own flows"
  ON brand_campaign_flows
  FOR SELECT
  TO authenticated
  USING (auth.uid() = brand_id);

CREATE POLICY "Brands can create own flows"
  ON brand_campaign_flows
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = brand_id);

CREATE POLICY "Brands can update own flows"
  ON brand_campaign_flows
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = brand_id)
  WITH CHECK (auth.uid() = brand_id);

CREATE POLICY "Public can view approved flows"
  ON brand_campaign_flows
  FOR SELECT
  TO public
  USING (flow_status = 'approved');

-- RLS Policies for flow_step_completions

CREATE POLICY "Users can view steps for their flows"
  ON flow_step_completions
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM brand_campaign_flows
      WHERE brand_campaign_flows.id = flow_step_completions.flow_id
      AND brand_campaign_flows.brand_id = auth.uid()
    )
  );

CREATE POLICY "Users can create steps for their flows"
  ON flow_step_completions
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM brand_campaign_flows
      WHERE brand_campaign_flows.id = flow_step_completions.flow_id
      AND brand_campaign_flows.brand_id = auth.uid()
    )
  );

CREATE POLICY "Public can view completed approved steps"
  ON flow_step_completions
  FOR SELECT
  TO public
  USING (
    step_status = 'completed'
    AND EXISTS (
      SELECT 1 FROM brand_campaign_flows
      WHERE brand_campaign_flows.id = flow_step_completions.flow_id
      AND brand_campaign_flows.flow_status = 'approved'
    )
  );

-- RLS Policies for severity_routing_logs

CREATE POLICY "Users can view routing for their flows"
  ON severity_routing_logs
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM brand_campaign_flows
      WHERE brand_campaign_flows.id = severity_routing_logs.flow_id
      AND brand_campaign_flows.brand_id = auth.uid()
    )
  );

CREATE POLICY "Users can create routing logs"
  ON severity_routing_logs
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- RLS Policies for flow_escalations

CREATE POLICY "Users can view escalations for their flows"
  ON flow_escalations
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM brand_campaign_flows
      WHERE brand_campaign_flows.id = flow_escalations.flow_id
      AND brand_campaign_flows.brand_id = auth.uid()
    )
  );

CREATE POLICY "Authenticated users can create escalations"
  ON flow_escalations
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_brand_campaign_flows_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for auto-updating updated_at
DROP TRIGGER IF EXISTS trigger_update_brand_campaign_flows_updated_at ON brand_campaign_flows;
CREATE TRIGGER trigger_update_brand_campaign_flows_updated_at
  BEFORE UPDATE ON brand_campaign_flows
  FOR EACH ROW
  EXECUTE FUNCTION update_brand_campaign_flows_updated_at();

-- Function to calculate flow progress percentage
CREATE OR REPLACE FUNCTION get_flow_progress(flow_uuid uuid)
RETURNS integer AS $$
DECLARE
  total_steps integer;
  completed_steps integer;
BEGIN
  SELECT COUNT(*) INTO total_steps
  FROM flow_step_completions
  WHERE flow_id = flow_uuid
  AND step_status != 'skipped';

  SELECT COUNT(*) INTO completed_steps
  FROM flow_step_completions
  WHERE flow_id = flow_uuid
  AND step_status = 'completed';

  IF total_steps = 0 THEN
    RETURN 0;
  END IF;

  RETURN (completed_steps * 100) / total_steps;
END;
$$ LANGUAGE plpgsql;

-- View for flow analytics
CREATE OR REPLACE VIEW flow_analytics AS
SELECT
  bcf.scenario_type,
  bcf.severity_level,
  bcf.flow_status,
  COUNT(*) as total_flows,
  AVG(EXTRACT(EPOCH FROM (bcf.completed_at - bcf.started_at)) / 3600) as avg_hours_to_complete,
  COUNT(CASE WHEN bcf.flow_status = 'approved' THEN 1 END) as approved_count,
  COUNT(CASE WHEN bcf.flow_status = 'rejected' THEN 1 END) as rejected_count
FROM brand_campaign_flows bcf
WHERE bcf.completed_at IS NOT NULL
GROUP BY bcf.scenario_type, bcf.severity_level, bcf.flow_status;
