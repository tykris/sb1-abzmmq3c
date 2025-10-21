/*
  # Add Edit Requests Tracking for Face Pin

  ## Updates
  1. New Table: `appearance_edit_requests`
     - Tracks user requests to blur or crop their face
     - Links to appearance approvals
     - Stores edit type, notes, and status

  2. Update: `appearance_approvals`
     - Add `edit_requested` boolean field
     - Add `edit_type` field for blur/crop

  3. Security
     - RLS policies for edit requests
     - Users can view/create their own requests
     - Uploaders can view requests for their content
*/

-- Create edit requests table
CREATE TABLE IF NOT EXISTS appearance_edit_requests (
  request_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  approval_id uuid NOT NULL REFERENCES appearance_approvals(approval_id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  uploader_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content_id uuid NOT NULL,
  edit_type text NOT NULL CHECK (edit_type IN ('blur', 'crop')),
  edit_notes text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'rejected', 'cancelled')),
  completed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Add edit request fields to appearance_approvals
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'appearance_approvals' AND column_name = 'edit_requested'
  ) THEN
    ALTER TABLE appearance_approvals ADD COLUMN edit_requested boolean DEFAULT false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'appearance_approvals' AND column_name = 'edit_type'
  ) THEN
    ALTER TABLE appearance_approvals ADD COLUMN edit_type text CHECK (edit_type IN ('blur', 'crop'));
  END IF;
END $$;

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_edit_requests_user ON appearance_edit_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_edit_requests_uploader ON appearance_edit_requests(uploader_id);
CREATE INDEX IF NOT EXISTS idx_edit_requests_status ON appearance_edit_requests(status);
CREATE INDEX IF NOT EXISTS idx_edit_requests_approval ON appearance_edit_requests(approval_id);

-- Enable RLS
ALTER TABLE appearance_edit_requests ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Users can view their own edit requests
CREATE POLICY "Users can view own edit requests"
  ON appearance_edit_requests FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Uploaders can view edit requests for their content
CREATE POLICY "Uploaders can view edit requests for their content"
  ON appearance_edit_requests FOR SELECT
  TO authenticated
  USING (auth.uid() = uploader_id);

-- Users can create edit requests
CREATE POLICY "Users can create edit requests"
  ON appearance_edit_requests FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own edit requests
CREATE POLICY "Users can update own edit requests"
  ON appearance_edit_requests FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Uploaders can update edit requests status
CREATE POLICY "Uploaders can update edit request status"
  ON appearance_edit_requests FOR UPDATE
  TO authenticated
  USING (auth.uid() = uploader_id)
  WITH CHECK (auth.uid() = uploader_id);

-- Function: Create edit request and update approval
CREATE OR REPLACE FUNCTION create_edit_request(
  p_approval_id uuid,
  p_edit_type text,
  p_edit_notes text
)
RETURNS uuid AS $$
DECLARE
  approval_record RECORD;
  new_request_id uuid;
BEGIN
  -- Get approval details
  SELECT * INTO approval_record
  FROM appearance_approvals
  WHERE approval_id = p_approval_id
  AND status = 'pending';

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Approval not found or already processed';
  END IF;

  -- Create edit request
  INSERT INTO appearance_edit_requests (
    approval_id,
    user_id,
    uploader_id,
    content_id,
    edit_type,
    edit_notes
  ) VALUES (
    p_approval_id,
    approval_record.user_id,
    approval_record.uploader_id,
    approval_record.content_id,
    p_edit_type,
    p_edit_notes
  ) RETURNING request_id INTO new_request_id;

  -- Update approval to mark edit requested
  UPDATE appearance_approvals
  SET
    edit_requested = true,
    edit_type = p_edit_type
  WHERE approval_id = p_approval_id;

  RETURN new_request_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
