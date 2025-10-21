/*
  # Calendar Hold Tracking System

  ## Overview
  Extends the FinePOSEY Calendar Engine™ with vendor hold request capabilities.
  Vendors can request holds on dates, operators review and approve/reject.

  ## Philosophy
  - Vendors need to "hold" dates before events are confirmed
  - Holds expire after a set time period (default: 48 hours)
  - Operators review and approve holds based on availability
  - Multiple vendors can request same date (first approved wins)
  - Real-time countdown timers for expiring holds

  ## New Tables

  ### `calendar_hold_requests`
  Vendor requests to hold a date for potential event
  - Request details (date range, event type, budget estimate)
  - Operator workflow (pending, reviewing, approved, rejected, expired)
  - Hold duration & expiration
  - Priority scoring
  - Notes & rejection reasons

  ### `calendar_availability_blocks`
  Operator-defined availability windows
  - Date ranges where events can/cannot be scheduled
  - Capacity limits per day/week/month
  - Block types (available, blocked, limited)
  - Reasons for blocks

  ## Enhancements to calendar_events

  ### New Fields
  - `hold_request_id` - Link to the hold request that created this event
  - `is_from_hold` - Boolean flag indicating event came from approved hold
  - `availability_verified_at` - When operator verified availability
  - `availability_verified_by` - Which operator verified

  ## Hold States
  - `pending` - Submitted, awaiting operator review
  - `reviewing` - Operator is actively reviewing
  - `approved` - Hold approved, date is reserved
  - `rejected` - Hold rejected, date not available
  - `expired` - Hold expired before approval
  - `converted` - Hold converted to confirmed event
  - `cancelled` - Vendor cancelled the hold

  ## Security
  - Vendors can only view/manage their own hold requests
  - Operators can view/manage all hold requests
  - RLS policies enforce data access rules
*/

-- Add hold tracking fields to calendar_events
ALTER TABLE calendar_events
  ADD COLUMN IF NOT EXISTS hold_request_id uuid,
  ADD COLUMN IF NOT EXISTS is_from_hold boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS availability_verified_at timestamptz,
  ADD COLUMN IF NOT EXISTS availability_verified_by uuid REFERENCES auth.users(id);

-- Calendar Hold Requests
CREATE TABLE IF NOT EXISTS calendar_hold_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Request Basics
  requested_by uuid REFERENCES auth.users(id) NOT NULL,
  vendor_id uuid REFERENCES vendors(id),

  -- Date & Time Request
  preferred_start_date timestamptz NOT NULL,
  preferred_end_date timestamptz NOT NULL,
  is_flexible boolean DEFAULT false,
  flexible_range_days integer DEFAULT 0, -- +/- N days flexibility

  -- Event Details
  event_type text NOT NULL CHECK (event_type IN (
    'personal', 'social', 'cultural', 'travel', 'wedding',
    'business', 'content', 'seasonal'
  )),
  event_title text NOT NULL,
  event_description text,
  expected_attendance integer,
  estimated_budget decimal(10,2),

  -- Location Preferences
  preferred_location_type text CHECK (preferred_location_type IN (
    'indoor', 'outdoor', 'virtual', 'hybrid'
  )),
  preferred_venue_name text,

  -- Hold Management
  hold_status text DEFAULT 'pending' CHECK (hold_status IN (
    'pending', 'reviewing', 'approved', 'rejected',
    'expired', 'converted', 'cancelled'
  )),
  hold_duration_hours integer DEFAULT 48, -- How long hold lasts once approved
  hold_approved_at timestamptz,
  hold_expires_at timestamptz,

  -- Priority
  priority_score integer DEFAULT 50, -- 0-100, higher = more important
  is_urgent boolean DEFAULT false,
  urgency_reason text,

  -- Operator Workflow
  assigned_operator_id uuid REFERENCES auth.users(id),
  operator_notes text,
  review_started_at timestamptz,
  review_completed_at timestamptz,

  -- Approval/Rejection
  approved_by uuid REFERENCES auth.users(id),
  approved_at timestamptz,
  rejection_reason text,
  rejected_by uuid REFERENCES auth.users(id),
  rejected_at timestamptz,

  -- Alternative Dates (if rejected)
  suggested_alternative_dates jsonb DEFAULT '[]'::jsonb, -- Array of date ranges

  -- Conversion to Event
  converted_event_id uuid REFERENCES calendar_events(id),
  converted_at timestamptz,

  -- Communication
  vendor_notified_at timestamptz,
  notification_method text, -- 'email', 'push', 'sms', 'in-app'

  -- Metadata
  request_source text DEFAULT 'vendor_portal' CHECK (request_source IN (
    'vendor_portal', 'rfp_response', 'direct_inquiry', 'api'
  )),
  custom_fields jsonb DEFAULT '{}'::jsonb,

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),

  -- Constraints
  CHECK (preferred_end_date >= preferred_start_date),
  CHECK (hold_duration_hours > 0 AND hold_duration_hours <= 168) -- Max 7 days
);

-- Calendar Availability Blocks
CREATE TABLE IF NOT EXISTS calendar_availability_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Date Range
  start_date date NOT NULL,
  end_date date NOT NULL,

  -- Block Type
  block_type text NOT NULL CHECK (block_type IN (
    'available', 'blocked', 'limited', 'preferred'
  )),

  -- Capacity Management
  max_events_per_day integer,
  max_events_total integer,
  current_events_count integer DEFAULT 0,

  -- Event Type Restrictions
  allowed_event_types text[] DEFAULT '{}', -- Empty = all allowed
  blocked_event_types text[] DEFAULT '{}',

  -- Reason & Notes
  block_reason text,
  operator_notes text,
  is_internal_note boolean DEFAULT false, -- Hidden from vendors

  -- Recurrence (for recurring blocks)
  is_recurring boolean DEFAULT false,
  recurrence_pattern text, -- 'weekly', 'monthly', 'yearly'
  recurrence_end_date date,

  -- Management
  created_by uuid REFERENCES auth.users(id) NOT NULL,
  is_active boolean DEFAULT true,

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),

  -- Constraints
  CHECK (end_date >= start_date)
);

-- Hold Request History (for audit trail)
CREATE TABLE IF NOT EXISTS calendar_hold_request_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  hold_request_id uuid REFERENCES calendar_hold_requests(id) ON DELETE CASCADE NOT NULL,

  -- State Change
  previous_status text,
  new_status text NOT NULL,

  -- Actor
  changed_by uuid REFERENCES auth.users(id),
  change_reason text,

  -- Metadata
  changed_at timestamptz DEFAULT now(),
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Enable RLS
ALTER TABLE calendar_hold_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_availability_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_hold_request_history ENABLE ROW LEVEL SECURITY;

-- RLS Policies for calendar_hold_requests

-- Vendors can create hold requests
CREATE POLICY "Vendors can create hold requests"
  ON calendar_hold_requests FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = requested_by AND
    vendor_id IN (
      SELECT id FROM vendors WHERE created_by = auth.uid()
    )
  );

-- Vendors can view their own hold requests
CREATE POLICY "Vendors can view their own hold requests"
  ON calendar_hold_requests FOR SELECT
  TO authenticated
  USING (
    requested_by = auth.uid() OR
    vendor_id IN (
      SELECT id FROM vendors WHERE created_by = auth.uid()
    )
  );

-- Vendors can update their pending/reviewing holds
CREATE POLICY "Vendors can update their own pending holds"
  ON calendar_hold_requests FOR UPDATE
  TO authenticated
  USING (
    requested_by = auth.uid() AND
    hold_status IN ('pending', 'reviewing')
  )
  WITH CHECK (
    requested_by = auth.uid() AND
    hold_status IN ('pending', 'reviewing', 'cancelled')
  );

-- Operators can view all hold requests
CREATE POLICY "Operators can view all hold requests"
  ON calendar_hold_requests FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role IN ('operator', 'admin')
    )
  );

-- Operators can update hold requests
CREATE POLICY "Operators can update hold requests"
  ON calendar_hold_requests FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role IN ('operator', 'admin')
    )
  );

-- RLS Policies for calendar_availability_blocks

-- Operators can manage availability blocks
CREATE POLICY "Operators can manage availability blocks"
  ON calendar_availability_blocks FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role IN ('operator', 'admin')
    )
  );

-- Vendors can view non-internal availability blocks
CREATE POLICY "Vendors can view availability blocks"
  ON calendar_availability_blocks FOR SELECT
  TO authenticated
  USING (
    is_active = true AND
    (is_internal_note = false OR
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role IN ('operator', 'admin')
    ))
  );

-- RLS Policies for calendar_hold_request_history

-- Only operators can view history
CREATE POLICY "Operators can view hold request history"
  ON calendar_hold_request_history FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role IN ('operator', 'admin')
    )
  );

-- System can insert history (no user restriction)
CREATE POLICY "System can insert hold request history"
  ON calendar_hold_request_history FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Indexes for Performance
CREATE INDEX idx_hold_requests_status ON calendar_hold_requests(hold_status);
CREATE INDEX idx_hold_requests_requested_by ON calendar_hold_requests(requested_by);
CREATE INDEX idx_hold_requests_vendor ON calendar_hold_requests(vendor_id);
CREATE INDEX idx_hold_requests_dates ON calendar_hold_requests(preferred_start_date, preferred_end_date);
CREATE INDEX idx_hold_requests_expires ON calendar_hold_requests(hold_expires_at) WHERE hold_status = 'approved';
CREATE INDEX idx_hold_requests_assigned ON calendar_hold_requests(assigned_operator_id) WHERE hold_status IN ('pending', 'reviewing');
CREATE INDEX idx_availability_blocks_dates ON calendar_availability_blocks(start_date, end_date);
CREATE INDEX idx_availability_blocks_active ON calendar_availability_blocks(is_active) WHERE is_active = true;
CREATE INDEX idx_hold_history_request ON calendar_hold_request_history(hold_request_id);

-- Function to auto-expire holds
CREATE OR REPLACE FUNCTION expire_old_holds()
RETURNS void AS $$
BEGIN
  UPDATE calendar_hold_requests
  SET
    hold_status = 'expired',
    updated_at = now()
  WHERE
    hold_status = 'approved' AND
    hold_expires_at < now() AND
    converted_event_id IS NULL;
END;
$$ LANGUAGE plpgsql;

-- Function to calculate priority score
CREATE OR REPLACE FUNCTION calculate_hold_priority(
  p_estimated_budget decimal,
  p_is_urgent boolean,
  p_expected_attendance integer
)
RETURNS integer AS $$
DECLARE
  v_score integer := 50; -- Base score
BEGIN
  -- Budget impact (0-30 points)
  IF p_estimated_budget > 100000 THEN
    v_score := v_score + 30;
  ELSIF p_estimated_budget > 50000 THEN
    v_score := v_score + 20;
  ELSIF p_estimated_budget > 10000 THEN
    v_score := v_score + 10;
  END IF;

  -- Urgency impact (0-20 points)
  IF p_is_urgent THEN
    v_score := v_score + 20;
  END IF;

  -- Attendance impact (0-10 points)
  IF p_expected_attendance > 500 THEN
    v_score := v_score + 10;
  ELSIF p_expected_attendance > 100 THEN
    v_score := v_score + 5;
  END IF;

  -- Cap at 100
  IF v_score > 100 THEN
    v_score := 100;
  END IF;

  RETURN v_score;
END;
$$ LANGUAGE plpgsql;

-- Trigger to log status changes
CREATE OR REPLACE FUNCTION log_hold_request_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF OLD.hold_status IS DISTINCT FROM NEW.hold_status THEN
    INSERT INTO calendar_hold_request_history (
      hold_request_id,
      previous_status,
      new_status,
      changed_by,
      changed_at
    ) VALUES (
      NEW.id,
      OLD.hold_status,
      NEW.hold_status,
      NEW.assigned_operator_id,
      now()
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER log_hold_status_changes
  AFTER UPDATE ON calendar_hold_requests
  FOR EACH ROW
  EXECUTE FUNCTION log_hold_request_status_change();

-- Trigger to set hold expiration time
CREATE OR REPLACE FUNCTION set_hold_expiration()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.hold_status = 'approved' AND NEW.hold_expires_at IS NULL THEN
    NEW.hold_expires_at := now() + (NEW.hold_duration_hours || ' hours')::interval;
    NEW.hold_approved_at := now();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_hold_expiration_trigger
  BEFORE UPDATE ON calendar_hold_requests
  FOR EACH ROW
  WHEN (NEW.hold_status = 'approved' AND OLD.hold_status != 'approved')
  EXECUTE FUNCTION set_hold_expiration();

-- Trigger for updated_at
CREATE TRIGGER update_hold_requests_updated_at
  BEFORE UPDATE ON calendar_hold_requests
  FOR EACH ROW
  EXECUTE FUNCTION update_calendar_updated_at();

CREATE TRIGGER update_availability_blocks_updated_at
  BEFORE UPDATE ON calendar_availability_blocks
  FOR EACH ROW
  EXECUTE FUNCTION update_calendar_updated_at();

-- Function to check date availability
CREATE OR REPLACE FUNCTION check_date_availability(
  p_start_date timestamptz,
  p_end_date timestamptz,
  p_event_type text DEFAULT NULL
)
RETURNS jsonb AS $$
DECLARE
  v_result jsonb;
  v_blocked_count integer;
  v_existing_events integer;
  v_approved_holds integer;
  v_capacity_limits jsonb;
BEGIN
  -- Check for blocked dates
  SELECT COUNT(*) INTO v_blocked_count
  FROM calendar_availability_blocks
  WHERE
    is_active = true AND
    block_type = 'blocked' AND
    start_date <= p_end_date::date AND
    end_date >= p_start_date::date AND
    (
      p_event_type IS NULL OR
      p_event_type = ANY(blocked_event_types) OR
      array_length(blocked_event_types, 1) IS NULL
    );

  -- Check existing confirmed events
  SELECT COUNT(*) INTO v_existing_events
  FROM calendar_events
  WHERE
    status IN ('confirmed', 'in_progress') AND
    start_date <= p_end_date AND
    end_date >= p_start_date;

  -- Check approved holds (not yet converted)
  SELECT COUNT(*) INTO v_approved_holds
  FROM calendar_hold_requests
  WHERE
    hold_status = 'approved' AND
    converted_event_id IS NULL AND
    preferred_start_date <= p_end_date AND
    preferred_end_date >= p_start_date;

  -- Check capacity limits
  SELECT jsonb_build_object(
    'max_events_per_day', max_events_per_day,
    'max_events_total', max_events_total,
    'current_events_count', current_events_count
  ) INTO v_capacity_limits
  FROM calendar_availability_blocks
  WHERE
    is_active = true AND
    block_type = 'limited' AND
    start_date <= p_end_date::date AND
    end_date >= p_start_date::date
  LIMIT 1;

  -- Build result
  v_result := jsonb_build_object(
    'is_available', (v_blocked_count = 0),
    'is_blocked', (v_blocked_count > 0),
    'existing_events_count', v_existing_events,
    'approved_holds_count', v_approved_holds,
    'capacity_limits', COALESCE(v_capacity_limits, '{}'::jsonb),
    'checked_at', now()
  );

  RETURN v_result;
END;
$$ LANGUAGE plpgsql;

-- Create user_roles table if it doesn't exist (for operator permissions)
CREATE TABLE IF NOT EXISTS user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  role text NOT NULL CHECK (role IN ('user', 'vendor', 'operator', 'admin')),
  granted_at timestamptz DEFAULT now(),
  granted_by uuid REFERENCES auth.users(id),
  UNIQUE(user_id, role)
);

ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own roles"
  ON user_roles FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Admins can manage roles"
  ON user_roles FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );
