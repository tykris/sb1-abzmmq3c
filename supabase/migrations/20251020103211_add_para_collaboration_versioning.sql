/*
  # PARA Plan Canvas Collaboration & Versioning System

  1. New Tables
    - `para_plan_collaborators`
      - Links users to plan canvases with permissions
      - Tracks cost-split rules per collaborator
      - Manages invitation status
    
    - `para_plan_versions`
      - Stores different versions/drafts of plans
      - Enables A/B comparison and revert functionality
      - Tracks version history
    
    - `para_notification_portal`
      - Smart reminders for travel prep (passport, visas, shots, etc.)
      - Sale windows and booking deadlines
      - Contextual to plan details

  2. Security
    - Enable RLS on all new tables
    - Collaborators can only see plans they're invited to
    - Only plan owner can invite/remove collaborators
    - Notifications are private to each user
*/

-- Collaborators table
CREATE TABLE IF NOT EXISTS para_plan_collaborators (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_canvas_id text NOT NULL,
  user_id uuid NOT NULL REFERENCES auth.users(id),
  invited_by uuid NOT NULL REFERENCES auth.users(id),
  role text NOT NULL CHECK (role IN ('owner', 'editor', 'viewer')),
  permissions jsonb DEFAULT '{"can_edit": true, "can_invite": false, "can_delete": false}'::jsonb,
  cost_split_rules jsonb DEFAULT '{}'::jsonb,
  invitation_status text DEFAULT 'pending' CHECK (invitation_status IN ('pending', 'accepted', 'declined')),
  invited_at timestamptz DEFAULT now(),
  accepted_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Plan versions table
CREATE TABLE IF NOT EXISTS para_plan_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_canvas_id text NOT NULL,
  version_number int NOT NULL,
  version_name text,
  version_type text DEFAULT 'draft' CHECK (version_type IN ('draft', 'a', 'b', 'final')),
  plan_data jsonb NOT NULL,
  total_cost numeric(10,2),
  feasibility_score numeric(3,2),
  created_by uuid REFERENCES auth.users(id),
  is_active boolean DEFAULT false,
  parent_version_id uuid REFERENCES para_plan_versions(id),
  notes text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(plan_canvas_id, version_number)
);

-- Notification portal table
CREATE TABLE IF NOT EXISTS para_notification_portal (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_canvas_id text NOT NULL,
  user_id uuid NOT NULL REFERENCES auth.users(id),
  notification_type text NOT NULL CHECK (notification_type IN (
    'passport_expiry',
    'visa_required',
    'vaccination_required',
    'booking_deadline',
    'sale_window',
    'weather_alert',
    'price_drop',
    'pack_reminder',
    'check_in_reminder'
  )),
  title text NOT NULL,
  message text NOT NULL,
  action_url text,
  priority text DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  trigger_date timestamptz NOT NULL,
  is_dismissed boolean DEFAULT false,
  dismissed_at timestamptz,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_para_collaborators_plan ON para_plan_collaborators(plan_canvas_id);
CREATE INDEX IF NOT EXISTS idx_para_collaborators_user ON para_plan_collaborators(user_id);
CREATE INDEX IF NOT EXISTS idx_para_versions_plan ON para_plan_versions(plan_canvas_id);
CREATE INDEX IF NOT EXISTS idx_para_versions_active ON para_plan_versions(plan_canvas_id, is_active) WHERE is_active = true;
CREATE INDEX IF NOT EXISTS idx_para_notifications_user_trigger ON para_notification_portal(user_id, trigger_date) WHERE is_dismissed = false;

-- Enable RLS
ALTER TABLE para_plan_collaborators ENABLE ROW LEVEL SECURITY;
ALTER TABLE para_plan_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE para_notification_portal ENABLE ROW LEVEL SECURITY;

-- RLS Policies for collaborators
CREATE POLICY "Users can view plans they collaborate on"
  ON para_plan_collaborators FOR SELECT
  TO authenticated
  USING (user_id = auth.uid() OR invited_by = auth.uid());

CREATE POLICY "Plan owners can invite collaborators"
  ON para_plan_collaborators FOR INSERT
  TO authenticated
  WITH CHECK (
    invited_by = auth.uid() AND
    EXISTS (
      SELECT 1 FROM para_plan_collaborators
      WHERE plan_canvas_id = para_plan_collaborators.plan_canvas_id
      AND user_id = auth.uid()
      AND role = 'owner'
    )
  );

CREATE POLICY "Users can update their own collaboration status"
  ON para_plan_collaborators FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Plan owners can remove collaborators"
  ON para_plan_collaborators FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_collaborators pc
      WHERE pc.plan_canvas_id = para_plan_collaborators.plan_canvas_id
      AND pc.user_id = auth.uid()
      AND pc.role = 'owner'
    )
  );

-- RLS Policies for versions
CREATE POLICY "Collaborators can view plan versions"
  ON para_plan_versions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_collaborators
      WHERE plan_canvas_id = para_plan_versions.plan_canvas_id
      AND user_id = auth.uid()
      AND invitation_status = 'accepted'
    )
  );

CREATE POLICY "Editors can create plan versions"
  ON para_plan_versions FOR INSERT
  TO authenticated
  WITH CHECK (
    created_by = auth.uid() AND
    EXISTS (
      SELECT 1 FROM para_plan_collaborators
      WHERE plan_canvas_id = para_plan_versions.plan_canvas_id
      AND user_id = auth.uid()
      AND role IN ('owner', 'editor')
      AND invitation_status = 'accepted'
    )
  );

CREATE POLICY "Editors can update plan versions"
  ON para_plan_versions FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_collaborators
      WHERE plan_canvas_id = para_plan_versions.plan_canvas_id
      AND user_id = auth.uid()
      AND role IN ('owner', 'editor')
      AND invitation_status = 'accepted'
    )
  );

-- RLS Policies for notifications
CREATE POLICY "Users can view their own notifications"
  ON para_notification_portal FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "System can create notifications"
  ON para_notification_portal FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update their own notifications"
  ON para_notification_portal FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Helper function to get active version
CREATE OR REPLACE FUNCTION get_active_plan_version(canvas_id text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  result jsonb;
BEGIN
  SELECT plan_data INTO result
  FROM para_plan_versions
  WHERE plan_canvas_id = canvas_id
  AND is_active = true
  LIMIT 1;
  
  RETURN COALESCE(result, '{}'::jsonb);
END;
$$;

-- Function to create new version and deactivate old ones
CREATE OR REPLACE FUNCTION create_plan_version(
  canvas_id text,
  version_data jsonb,
  version_name text DEFAULT NULL,
  version_type text DEFAULT 'draft'
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  new_version_id uuid;
  next_version_number int;
BEGIN
  -- Get next version number
  SELECT COALESCE(MAX(version_number), 0) + 1 INTO next_version_number
  FROM para_plan_versions
  WHERE plan_canvas_id = canvas_id;
  
  -- Deactivate all current versions
  UPDATE para_plan_versions
  SET is_active = false
  WHERE plan_canvas_id = canvas_id;
  
  -- Create new version
  INSERT INTO para_plan_versions (
    plan_canvas_id,
    version_number,
    version_name,
    version_type,
    plan_data,
    created_by,
    is_active
  ) VALUES (
    canvas_id,
    next_version_number,
    version_name,
    version_type,
    version_data,
    auth.uid(),
    true
  )
  RETURNING id INTO new_version_id;
  
  RETURN new_version_id;
END;
$$;