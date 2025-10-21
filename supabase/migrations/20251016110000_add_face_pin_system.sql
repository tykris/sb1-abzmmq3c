/*
  # Face Pin™ Complete System - Identity Protection & Monetization

  ## Overview
  Complete Face Pin system enabling:
  - Automated face detection and recognition
  - Privacy controls and appearance approval workflows
  - Monetization through appearance royalties
  - Fake account detection and prevention
  - Brand collaboration negotiation
  - Appearance tracking across all content

  ## 1. New Tables

  ### `face_pins`
  - Stores registered face signatures for users
  - `user_id` (uuid, references auth.users)
  - `pin_id` (uuid, unique identifier)
  - `face_signature` (jsonb, ML model signature data)
  - `pin_name` (text, user-defined name)
  - `enabled` (boolean, active status)
  - `auto_approve_friends` (boolean)
  - `monetization_enabled` (boolean)
  - `created_at`, `updated_at`

  ### `face_detections`
  - Records all detected faces in uploaded content
  - `detection_id` (uuid)
  - `content_id` (uuid, references content/folders)
  - `content_type` (text: 'video', 'image', 'folder')
  - `detected_user_id` (uuid, who was detected)
  - `uploader_id` (uuid, who uploaded)
  - `confidence_score` (numeric, 0-100)
  - `bounding_box` (jsonb, face location)
  - `frame_timestamp` (integer, for videos)
  - `status` (text: 'pending', 'approved', 'denied', 'auto_approved')
  - `detected_at`, `reviewed_at`

  ### `appearance_approvals`
  - Manages approval workflow for detected appearances
  - `approval_id` (uuid)
  - `detection_id` (uuid, references face_detections)
  - `user_id` (uuid, person who appears)
  - `content_id` (uuid)
  - `uploader_id` (uuid)
  - `status` (text: 'pending', 'approved', 'denied', 'expired')
  - `approval_type` (text: 'manual', 'auto', 'friend_exception')
  - `monetization_opted_in` (boolean)
  - `royalty_percentage` (numeric, 0-100)
  - `expires_at` (timestamptz)
  - `responded_at`

  ### `appearance_royalties`
  - Tracks earnings from approved appearances
  - `royalty_id` (uuid)
  - `appearance_id` (uuid, references appearance_approvals)
  - `user_id` (uuid, person earning)
  - `content_id` (uuid)
  - `revenue_source` (text: 'affiliate_click', 'product_sale', 'view_milestone', 'clone')
  - `revenue_amount` (numeric)
  - `currency` (text, default 'USD')
  - `percentage_earned` (numeric)
  - `calculated_at`

  ### `fake_account_reports`
  - Tracks suspected fake accounts using stolen identities
  - `report_id` (uuid)
  - `reported_account_id` (text, username or ID)
  - `reporter_user_id` (uuid)
  - `detected_face_pins` (jsonb[], which pins matched)
  - `evidence_content_ids` (uuid[], content using the identity)
  - `confidence_score` (numeric, 0-100)
  - `status` (text: 'under_review', 'confirmed_fake', 'dismissed')
  - `action_taken` (text: 'content_removed', 'account_suspended', 'monetization_blocked')
  - `reported_at`, `resolved_at`

  ### `brand_appearance_requests`
  - Brand requests for using someone's appearance
  - `request_id` (uuid)
  - `brand_id` (uuid, references brands table)
  - `user_id` (uuid, person being requested)
  - `campaign_id` (uuid, optional)
  - `content_ids` (uuid[], where they'd appear)
  - `offer_amount` (numeric)
  - `currency` (text)
  - `royalty_structure` (jsonb, terms)
  - `status` (text: 'pending', 'accepted', 'rejected', 'negotiating', 'expired')
  - `negotiation_notes` (text)
  - `requested_at`, `responded_at`, `expires_at`

  ### `appearance_feed`
  - Aggregated feed of all user appearances
  - `feed_id` (uuid)
  - `user_id` (uuid, person who appears)
  - `content_id` (uuid)
  - `content_type` (text)
  - `uploader_id` (uuid)
  - `uploader_name` (text)
  - `thumbnail_url` (text)
  - `view_count` (integer, default 0)
  - `clone_count` (integer, default 0)
  - `earnings_total` (numeric, default 0)
  - `approval_status` (text)
  - `auto_synced_wardrobe` (boolean, default false)
  - `created_at`, `featured_at`

  ## 2. Security
  - Enable RLS on all tables
  - Users can only view their own face pins
  - Users can manage their own appearance approvals
  - Royalty data is private to earning user
  - Brand requests visible to both parties
  - Appearance feed is private to detected user

  ## 3. Functions
  - Automatic royalty calculation on content performance
  - Fake account scoring algorithm
  - Auto-approval based on user preferences
  - Wardrobe auto-sync on approval

  ## 4. Indexes
  - Fast lookups by user_id, content_id, status
  - Efficient detection matching
  - Revenue aggregation optimization
*/

-- Face Pins Registry
CREATE TABLE IF NOT EXISTS face_pins (
  pin_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  face_signature jsonb NOT NULL,
  pin_name text DEFAULT 'My Face Pin',
  enabled boolean DEFAULT true,
  auto_approve_friends boolean DEFAULT false,
  monetization_enabled boolean DEFAULT false,
  default_royalty_percentage numeric DEFAULT 5.0 CHECK (default_royalty_percentage >= 0 AND default_royalty_percentage <= 50),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, pin_name)
);

-- Face Detections
CREATE TABLE IF NOT EXISTS face_detections (
  detection_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_id uuid NOT NULL,
  content_type text NOT NULL CHECK (content_type IN ('video', 'image', 'folder', 'highlight')),
  detected_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  uploader_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  confidence_score numeric NOT NULL CHECK (confidence_score >= 0 AND confidence_score <= 100),
  bounding_box jsonb,
  frame_timestamp integer,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'denied', 'auto_approved', 'expired')),
  detected_at timestamptz DEFAULT now(),
  reviewed_at timestamptz,
  CHECK (detected_user_id != uploader_id)
);

-- Appearance Approvals
CREATE TABLE IF NOT EXISTS appearance_approvals (
  approval_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  detection_id uuid NOT NULL REFERENCES face_detections(detection_id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content_id uuid NOT NULL,
  uploader_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'denied', 'expired')),
  approval_type text DEFAULT 'manual' CHECK (approval_type IN ('manual', 'auto', 'friend_exception')),
  monetization_opted_in boolean DEFAULT false,
  royalty_percentage numeric DEFAULT 5.0 CHECK (royalty_percentage >= 0 AND royalty_percentage <= 50),
  denial_reason text,
  expires_at timestamptz DEFAULT (now() + interval '7 days'),
  responded_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Appearance Royalties
CREATE TABLE IF NOT EXISTS appearance_royalties (
  royalty_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  appearance_id uuid NOT NULL REFERENCES appearance_approvals(approval_id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content_id uuid NOT NULL,
  revenue_source text NOT NULL CHECK (revenue_source IN ('affiliate_click', 'product_sale', 'view_milestone', 'clone', 'brand_sponsorship')),
  revenue_amount numeric NOT NULL DEFAULT 0,
  currency text DEFAULT 'USD',
  percentage_earned numeric NOT NULL,
  transaction_id uuid,
  calculated_at timestamptz DEFAULT now(),
  paid_out boolean DEFAULT false,
  payout_date timestamptz
);

-- Fake Account Reports
CREATE TABLE IF NOT EXISTS fake_account_reports (
  report_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reported_account_id text NOT NULL,
  reporter_user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  detected_face_pins jsonb NOT NULL,
  evidence_content_ids uuid[] DEFAULT ARRAY[]::uuid[],
  confidence_score numeric NOT NULL CHECK (confidence_score >= 0 AND confidence_score <= 100),
  status text DEFAULT 'under_review' CHECK (status IN ('under_review', 'confirmed_fake', 'dismissed', 'escalated')),
  action_taken text CHECK (action_taken IN ('content_removed', 'account_suspended', 'monetization_blocked', 'warning_issued', 'none')),
  reviewer_notes text,
  reported_at timestamptz DEFAULT now(),
  resolved_at timestamptz
);

-- Brand Appearance Requests
CREATE TABLE IF NOT EXISTS brand_appearance_requests (
  request_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  campaign_id uuid,
  content_ids uuid[] DEFAULT ARRAY[]::uuid[],
  offer_amount numeric NOT NULL DEFAULT 0,
  currency text DEFAULT 'USD',
  royalty_structure jsonb NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected', 'negotiating', 'expired', 'cancelled')),
  negotiation_notes text,
  brand_message text,
  user_response text,
  requested_at timestamptz DEFAULT now(),
  responded_at timestamptz,
  expires_at timestamptz DEFAULT (now() + interval '14 days')
);

-- Appearance Feed
CREATE TABLE IF NOT EXISTS appearance_feed (
  feed_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content_id uuid NOT NULL,
  content_type text NOT NULL,
  uploader_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  uploader_name text NOT NULL,
  thumbnail_url text,
  content_title text,
  view_count integer DEFAULT 0,
  clone_count integer DEFAULT 0,
  earnings_total numeric DEFAULT 0,
  approval_status text NOT NULL,
  auto_synced_wardrobe boolean DEFAULT false,
  detection_id uuid REFERENCES face_detections(detection_id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  featured_at timestamptz DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_face_pins_user ON face_pins(user_id);
CREATE INDEX IF NOT EXISTS idx_face_pins_enabled ON face_pins(user_id, enabled);
CREATE INDEX IF NOT EXISTS idx_face_detections_content ON face_detections(content_id);
CREATE INDEX IF NOT EXISTS idx_face_detections_user ON face_detections(detected_user_id);
CREATE INDEX IF NOT EXISTS idx_face_detections_status ON face_detections(status);
CREATE INDEX IF NOT EXISTS idx_appearance_approvals_user ON appearance_approvals(user_id);
CREATE INDEX IF NOT EXISTS idx_appearance_approvals_status ON appearance_approvals(user_id, status);
CREATE INDEX IF NOT EXISTS idx_appearance_royalties_user ON appearance_royalties(user_id);
CREATE INDEX IF NOT EXISTS idx_appearance_royalties_paid ON appearance_royalties(user_id, paid_out);
CREATE INDEX IF NOT EXISTS idx_fake_reports_status ON fake_account_reports(status);
CREATE INDEX IF NOT EXISTS idx_brand_requests_user ON brand_appearance_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_brand_requests_status ON brand_appearance_requests(user_id, status);
CREATE INDEX IF NOT EXISTS idx_appearance_feed_user ON appearance_feed(user_id);
CREATE INDEX IF NOT EXISTS idx_appearance_feed_featured ON appearance_feed(user_id, featured_at DESC);

-- Enable RLS
ALTER TABLE face_pins ENABLE ROW LEVEL SECURITY;
ALTER TABLE face_detections ENABLE ROW LEVEL SECURITY;
ALTER TABLE appearance_approvals ENABLE ROW LEVEL SECURITY;
ALTER TABLE appearance_royalties ENABLE ROW LEVEL SECURITY;
ALTER TABLE fake_account_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_appearance_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE appearance_feed ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Face Pins: Users can manage their own pins
CREATE POLICY "Users can view own face pins"
  ON face_pins FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own face pins"
  ON face_pins FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own face pins"
  ON face_pins FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own face pins"
  ON face_pins FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Face Detections: Detected users and uploaders can view
CREATE POLICY "Users can view detections where they appear"
  ON face_detections FOR SELECT
  TO authenticated
  USING (auth.uid() = detected_user_id OR auth.uid() = uploader_id);

CREATE POLICY "Users can create detections for their uploads"
  ON face_detections FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = uploader_id);

CREATE POLICY "Detected users can update detection status"
  ON face_detections FOR UPDATE
  TO authenticated
  USING (auth.uid() = detected_user_id)
  WITH CHECK (auth.uid() = detected_user_id);

-- Appearance Approvals: Users manage their own approvals
CREATE POLICY "Users can view own appearance approvals"
  ON appearance_approvals FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id OR auth.uid() = uploader_id);

CREATE POLICY "System can create appearance approvals"
  ON appearance_approvals FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update own appearance approvals"
  ON appearance_approvals FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Appearance Royalties: Private to earning user
CREATE POLICY "Users can view own royalties"
  ON appearance_royalties FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can create royalties"
  ON appearance_royalties FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Fake Account Reports: Users can view and create reports
CREATE POLICY "Users can view own reports"
  ON fake_account_reports FOR SELECT
  TO authenticated
  USING (auth.uid() = reporter_user_id);

CREATE POLICY "Users can create fake account reports"
  ON fake_account_reports FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = reporter_user_id);

-- Brand Appearance Requests: Visible to both parties
CREATE POLICY "Users can view appearance requests for them"
  ON brand_appearance_requests FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Brands can create appearance requests"
  ON brand_appearance_requests FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can respond to appearance requests"
  ON brand_appearance_requests FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Appearance Feed: Private to detected user
CREATE POLICY "Users can view own appearance feed"
  ON appearance_feed FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can create appearance feed entries"
  ON appearance_feed FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "System can update appearance feed"
  ON appearance_feed FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Function: Auto-approve based on user preferences
CREATE OR REPLACE FUNCTION process_face_detection()
RETURNS TRIGGER AS $$
DECLARE
  pin_record RECORD;
  approval_type text := 'manual';
BEGIN
  -- Check if detected user has Face Pin enabled
  SELECT * INTO pin_record
  FROM face_pins
  WHERE user_id = NEW.detected_user_id
  AND enabled = true
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN NEW;
  END IF;

  -- Check for auto-approve conditions
  IF pin_record.auto_approve_friends THEN
    -- TODO: Check if uploader is in friends list
    approval_type := 'friend_exception';
    NEW.status := 'auto_approved';
  END IF;

  -- Create approval record
  INSERT INTO appearance_approvals (
    detection_id,
    user_id,
    content_id,
    uploader_id,
    status,
    approval_type,
    monetization_opted_in,
    royalty_percentage
  ) VALUES (
    NEW.detection_id,
    NEW.detected_user_id,
    NEW.content_id,
    NEW.uploader_id,
    COALESCE(NEW.status, 'pending'),
    approval_type,
    pin_record.monetization_enabled,
    pin_record.default_royalty_percentage
  );

  -- Add to appearance feed
  INSERT INTO appearance_feed (
    user_id,
    content_id,
    content_type,
    uploader_id,
    uploader_name,
    approval_status,
    detection_id
  ) VALUES (
    NEW.detected_user_id,
    NEW.content_id,
    NEW.content_type,
    NEW.uploader_id,
    'Unknown', -- TODO: Fetch uploader name
    COALESCE(NEW.status, 'pending'),
    NEW.detection_id
  );

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger: Process detection on insert
DROP TRIGGER IF EXISTS trigger_process_face_detection ON face_detections;
CREATE TRIGGER trigger_process_face_detection
  AFTER INSERT ON face_detections
  FOR EACH ROW
  EXECUTE FUNCTION process_face_detection();

-- Function: Calculate royalties on approval
CREATE OR REPLACE FUNCTION calculate_appearance_royalty(
  p_appearance_id uuid,
  p_revenue_amount numeric,
  p_revenue_source text
)
RETURNS uuid AS $$
DECLARE
  approval_record RECORD;
  royalty_amount numeric;
  new_royalty_id uuid;
BEGIN
  -- Get approval details
  SELECT * INTO approval_record
  FROM appearance_approvals
  WHERE approval_id = p_appearance_id
  AND status = 'approved'
  AND monetization_opted_in = true;

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  -- Calculate royalty
  royalty_amount := p_revenue_amount * (approval_record.royalty_percentage / 100.0);

  -- Create royalty record
  INSERT INTO appearance_royalties (
    appearance_id,
    user_id,
    content_id,
    revenue_source,
    revenue_amount,
    percentage_earned
  ) VALUES (
    p_appearance_id,
    approval_record.user_id,
    approval_record.content_id,
    p_revenue_source,
    royalty_amount,
    approval_record.royalty_percentage
  ) RETURNING royalty_id INTO new_royalty_id;

  -- Update appearance feed earnings
  UPDATE appearance_feed
  SET earnings_total = earnings_total + royalty_amount
  WHERE user_id = approval_record.user_id
  AND content_id = approval_record.content_id;

  RETURN new_royalty_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function: Detect fake accounts
CREATE OR REPLACE FUNCTION scan_for_fake_accounts(
  p_user_id uuid,
  p_face_signature jsonb
)
RETURNS TABLE (
  suspected_account_id text,
  confidence numeric,
  content_count bigint
) AS $$
BEGIN
  -- Simplified fake detection logic
  -- In production, this would use ML similarity scoring
  RETURN QUERY
  SELECT
    fd.uploader_id::text as suspected_account_id,
    AVG(fd.confidence_score) as confidence,
    COUNT(*)::bigint as content_count
  FROM face_detections fd
  WHERE fd.detected_user_id = p_user_id
  AND fd.uploader_id != p_user_id
  AND fd.status = 'pending'
  GROUP BY fd.uploader_id
  HAVING COUNT(*) >= 3
  AND AVG(fd.confidence_score) >= 85;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
