/*
  # Payout Requests Table
  
  Stores all payout requests with amounts, splits, and status tracking
*/

CREATE TABLE IF NOT EXISTS payout_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  request_number text UNIQUE NOT NULL,
  
  -- Amounts
  gross_amount numeric(12,2) NOT NULL CHECK (gross_amount > 0),
  currency text NOT NULL DEFAULT 'USD' CHECK (currency IN ('USD', 'AUD', 'EUR')),
  platform_fee numeric(12,2) NOT NULL DEFAULT 0,
  network_fees numeric(12,2) NOT NULL DEFAULT 0,
  net_amount numeric(12,2) NOT NULL CHECK (net_amount > 0),
  
  -- Source filters
  selected_sources text[] DEFAULT ARRAY['all'],
  include_affiliate boolean DEFAULT true,
  include_resale boolean DEFAULT true,
  include_brand_deals boolean DEFAULT true,
  include_tips boolean DEFAULT true,
  
  -- Split configuration
  enable_split boolean DEFAULT false,
  split_method text CHECK (split_method IN ('percentage', 'fixed', null)),
  split_type text CHECK (split_type IN ('revenue_sharing', 'one_off', null)),
  honor_clique_contract boolean DEFAULT false,
  
  -- Destination
  destination_id uuid REFERENCES payout_destinations(id),
  destination_type text,
  schedule text NOT NULL DEFAULT 'now' CHECK (schedule IN ('now', 'eod', 'weekly', 'monthly')),
  scheduled_for timestamptz,
  
  -- Invoice option
  send_as_invoice boolean DEFAULT false,
  invoice_id uuid,
  
  -- Status tracking
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'on_hold', 'completed', 'failed', 'cancelled')),
  hold_until timestamptz,
  hold_reason text,
  auto_release boolean DEFAULT false,
  
  -- Processing
  processed_at timestamptz,
  completed_at timestamptz,
  failed_at timestamptz,
  failure_reason text,
  
  -- Metadata
  notes text,
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_payout_requests_user ON payout_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_payout_requests_status ON payout_requests(status);
CREATE INDEX IF NOT EXISTS idx_payout_requests_schedule ON payout_requests(scheduled_for) WHERE status = 'pending';
CREATE INDEX IF NOT EXISTS idx_payout_requests_hold ON payout_requests(hold_until) WHERE status = 'on_hold' AND auto_release = true;

ALTER TABLE payout_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own payout requests"
  ON payout_requests FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own payout requests"
  ON payout_requests FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pending payout requests"
  ON payout_requests FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id AND status = 'pending')
  WITH CHECK (auth.uid() = user_id);
