/*
  # Vendor RFP Orchestration System

  1. New Tables
    - `vendors`
      - Approved vendor profiles with categories and ratings
      - Tracks reliability scores and licensing preferences
    
    - `para_rfps` (Request for Proposals)
      - RFP packets issued by PARA for inventory needs
      - Contains party profile, dates, budget, constraints
      - Links to plan canvas cards
    
    - `vendor_offers`
      - Vendor responses to RFPs
      - Pricing, inclusions, availability, terms
      - LOOP licensing addenda and TraceIDs
    
    - `offer_negotiations`
      - Counter-offers and negotiation history
      - Auto-negotiation within guardrails
      - Final terms and acceptance
    
    - `confirmed_bookings`
      - Selected offers that became confirmed cards
      - TraceID and contract terms
      - Payment and cancellation tracking

  2. Security
    - Enable RLS on all tables
    - Vendors can only see their own RFPs and offers
    - Users can only see offers for their plans
    - Negotiation history is private

  3. Features
    - Structured RFP packets with all context
    - Vendor scoring (Fit × Price × Reliability × Cancellation)
    - One-click counter-offers
    - Auto-negotiation within budget guardrails
    - TraceID for full attribution
*/

-- Vendors table
CREATE TABLE IF NOT EXISTS vendors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_name text NOT NULL,
  vendor_type text NOT NULL CHECK (vendor_type IN (
    'accommodation',
    'yacht',
    'photographer',
    'guide',
    'dining',
    'transfers',
    'activities',
    'experiences'
  )),
  description text,
  contact_email text,
  contact_phone text,
  location jsonb DEFAULT '{}'::jsonb,
  service_areas jsonb DEFAULT '[]'::jsonb,
  
  reliability_score numeric(3,2) DEFAULT 0.85,
  response_time_hours numeric(5,2) DEFAULT 24,
  cancellation_flexibility text DEFAULT 'moderate' CHECK (cancellation_flexibility IN ('strict', 'moderate', 'flexible')),
  
  licensing_preferences jsonb DEFAULT '{
    "accepts_loop_licensing": true,
    "content_discount_percentage": 10,
    "requires_approval": true
  }'::jsonb,
  
  pricing_tiers jsonb DEFAULT '{}'::jsonb,
  amenities jsonb DEFAULT '[]'::jsonb,
  
  is_approved boolean DEFAULT false,
  is_active boolean DEFAULT true,
  
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- RFP packets table
CREATE TABLE IF NOT EXISTS para_rfps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  rfp_number text UNIQUE NOT NULL,
  plan_canvas_id text NOT NULL,
  card_id text NOT NULL,
  
  request_type text NOT NULL CHECK (request_type IN (
    'accommodation',
    'yacht',
    'photographer',
    'guide',
    'dining',
    'transfers',
    'activities',
    'experiences'
  )),
  
  party_profile jsonb NOT NULL,
  date_window jsonb NOT NULL,
  time_windows jsonb DEFAULT '[]'::jsonb,
  constraints jsonb DEFAULT '{}'::jsonb,
  budget_range jsonb NOT NULL,
  vibe_preferences jsonb DEFAULT '{}'::jsonb,
  
  accessibility_requirements jsonb DEFAULT '[]'::jsonb,
  cancellation_preferences text DEFAULT 'moderate',
  
  licensing_terms jsonb DEFAULT '{
    "content_capture_allowed": false,
    "commercial_usage": false,
    "attribution_required": true
  }'::jsonb,
  
  status text DEFAULT 'open' CHECK (status IN ('draft', 'open', 'reviewing', 'closed', 'awarded')),
  issued_at timestamptz DEFAULT now(),
  response_deadline timestamptz,
  
  target_vendors uuid[] DEFAULT ARRAY[]::uuid[],
  
  created_by uuid REFERENCES auth.users(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Vendor offers table
CREATE TABLE IF NOT EXISTS vendor_offers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  offer_number text UNIQUE NOT NULL,
  rfp_id uuid NOT NULL REFERENCES para_rfps(id),
  vendor_id uuid NOT NULL REFERENCES vendors(id),
  
  base_price numeric(10,2) NOT NULL,
  currency text DEFAULT 'USD',
  
  inclusions jsonb DEFAULT '[]'::jsonb,
  exclusions jsonb DEFAULT '[]'::jsonb,
  upsells jsonb DEFAULT '[]'::jsonb,
  
  availability jsonb NOT NULL,
  capacity jsonb DEFAULT '{}'::jsonb,
  
  cancellation_policy jsonb NOT NULL,
  deposit_required numeric(10,2),
  payment_terms text,
  
  loop_licensing_addenda jsonb DEFAULT '{
    "discount_offered": 0,
    "content_usage_rights": [],
    "approval_required": true,
    "trace_id": null
  }'::jsonb,
  
  trace_id text,
  
  fit_score numeric(3,2),
  price_score numeric(3,2),
  reliability_score numeric(3,2),
  cancellation_score numeric(3,2),
  overall_score numeric(3,2),
  
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'countered', 'accepted', 'declined', 'expired')),
  
  vendor_notes text,
  internal_notes text,
  
  submitted_at timestamptz DEFAULT now(),
  expires_at timestamptz,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Offer negotiations table
CREATE TABLE IF NOT EXISTS offer_negotiations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  offer_id uuid NOT NULL REFERENCES vendor_offers(id),
  negotiation_round int DEFAULT 1,
  
  initiated_by text NOT NULL CHECK (initiated_by IN ('user', 'para_ai', 'vendor')),
  
  counter_type text CHECK (counter_type IN (
    'price_match',
    'remove_fee',
    'upgrade',
    'better_cancellation',
    'add_inclusion',
    'extended_dates'
  )),
  
  requested_changes jsonb NOT NULL,
  current_terms jsonb NOT NULL,
  proposed_terms jsonb NOT NULL,
  
  auto_negotiation_limits jsonb DEFAULT '{
    "max_price_increase": 0,
    "min_price_decrease": 50,
    "acceptable_fee_removal": ["resort", "service"],
    "upgrade_budget": 100
  }'::jsonb,
  
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'superseded')),
  
  response_data jsonb,
  responded_at timestamptz,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Confirmed bookings table
CREATE TABLE IF NOT EXISTS confirmed_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_number text UNIQUE NOT NULL,
  
  plan_canvas_id text NOT NULL,
  card_id text NOT NULL,
  offer_id uuid NOT NULL REFERENCES vendor_offers(id),
  vendor_id uuid NOT NULL REFERENCES vendors(id),
  
  final_price numeric(10,2) NOT NULL,
  final_terms jsonb NOT NULL,
  
  trace_id text NOT NULL,
  
  booking_status text DEFAULT 'confirmed' CHECK (booking_status IN (
    'pending_payment',
    'confirmed',
    'in_progress',
    'completed',
    'cancelled',
    'refunded'
  )),
  
  payment_status text DEFAULT 'pending' CHECK (payment_status IN ('pending', 'deposit_paid', 'fully_paid', 'refunded')),
  payment_details jsonb DEFAULT '{}'::jsonb,
  
  cancellation_details jsonb,
  cancelled_at timestamptz,
  
  content_captured jsonb DEFAULT '{
    "has_content": false,
    "items": [],
    "licensing_applied": false
  }'::jsonb,
  
  user_id uuid REFERENCES auth.users(id),
  confirmed_at timestamptz DEFAULT now(),
  
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_vendors_type_active ON vendors(vendor_type, is_active) WHERE is_approved = true;
CREATE INDEX IF NOT EXISTS idx_rfps_canvas ON para_rfps(plan_canvas_id);
CREATE INDEX IF NOT EXISTS idx_rfps_status ON para_rfps(status) WHERE status IN ('open', 'reviewing');
CREATE INDEX IF NOT EXISTS idx_offers_rfp ON vendor_offers(rfp_id);
CREATE INDEX IF NOT EXISTS idx_offers_vendor ON vendor_offers(vendor_id);
CREATE INDEX IF NOT EXISTS idx_offers_score ON vendor_offers(overall_score DESC) WHERE status = 'pending';
CREATE INDEX IF NOT EXISTS idx_negotiations_offer ON offer_negotiations(offer_id);
CREATE INDEX IF NOT EXISTS idx_bookings_canvas ON confirmed_bookings(plan_canvas_id);
CREATE INDEX IF NOT EXISTS idx_bookings_trace ON confirmed_bookings(trace_id);

-- Enable RLS
ALTER TABLE vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE para_rfps ENABLE ROW LEVEL SECURITY;
ALTER TABLE vendor_offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE offer_negotiations ENABLE ROW LEVEL SECURITY;
ALTER TABLE confirmed_bookings ENABLE ROW LEVEL SECURITY;

-- RLS Policies for vendors
CREATE POLICY "Anyone can view approved active vendors"
  ON vendors FOR SELECT
  TO authenticated
  USING (is_approved = true AND is_active = true);

CREATE POLICY "Vendors can view their own profile"
  ON vendors FOR SELECT
  TO authenticated
  USING (contact_email = auth.jwt()->>'email');

-- RLS Policies for RFPs
CREATE POLICY "Plan collaborators can view RFPs"
  ON para_rfps FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_collaborators
      WHERE plan_canvas_id = para_rfps.plan_canvas_id
      AND user_id = auth.uid()
      AND invitation_status = 'accepted'
    )
  );

CREATE POLICY "Targeted vendors can view their RFPs"
  ON para_rfps FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM vendors
      WHERE id = ANY(para_rfps.target_vendors)
      AND contact_email = auth.jwt()->>'email'
    )
  );

CREATE POLICY "System can create RFPs"
  ON para_rfps FOR INSERT
  TO authenticated
  WITH CHECK (created_by = auth.uid());

-- RLS Policies for vendor offers
CREATE POLICY "Plan collaborators can view offers for their RFPs"
  ON vendor_offers FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_rfps pr
      JOIN para_plan_collaborators pc ON pc.plan_canvas_id = pr.plan_canvas_id
      WHERE pr.id = vendor_offers.rfp_id
      AND pc.user_id = auth.uid()
      AND pc.invitation_status = 'accepted'
    )
  );

CREATE POLICY "Vendors can view and create their own offers"
  ON vendor_offers FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM vendors
      WHERE id = vendor_offers.vendor_id
      AND contact_email = auth.jwt()->>'email'
    )
  );

-- RLS Policies for negotiations
CREATE POLICY "Related parties can view negotiations"
  ON offer_negotiations FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM vendor_offers vo
      JOIN para_rfps pr ON pr.id = vo.rfp_id
      JOIN para_plan_collaborators pc ON pc.plan_canvas_id = pr.plan_canvas_id
      WHERE vo.id = offer_negotiations.offer_id
      AND pc.user_id = auth.uid()
      AND pc.invitation_status = 'accepted'
    )
    OR
    EXISTS (
      SELECT 1 FROM vendor_offers vo
      JOIN vendors v ON v.id = vo.vendor_id
      WHERE vo.id = offer_negotiations.offer_id
      AND v.contact_email = auth.jwt()->>'email'
    )
  );

CREATE POLICY "Users and vendors can create negotiations"
  ON offer_negotiations FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- RLS Policies for confirmed bookings
CREATE POLICY "Users can view their confirmed bookings"
  ON confirmed_bookings FOR SELECT
  TO authenticated
  USING (
    user_id = auth.uid()
    OR
    EXISTS (
      SELECT 1 FROM para_plan_collaborators
      WHERE plan_canvas_id = confirmed_bookings.plan_canvas_id
      AND user_id = auth.uid()
      AND invitation_status = 'accepted'
    )
  );

CREATE POLICY "System can create bookings"
  ON confirmed_bookings FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update their bookings"
  ON confirmed_bookings FOR UPDATE
  TO authenticated
  USING (
    user_id = auth.uid()
    OR
    EXISTS (
      SELECT 1 FROM para_plan_collaborators
      WHERE plan_canvas_id = confirmed_bookings.plan_canvas_id
      AND user_id = auth.uid()
      AND role IN ('owner', 'editor')
      AND invitation_status = 'accepted'
    )
  );

-- Helper function to calculate offer score
CREATE OR REPLACE FUNCTION calculate_offer_score(
  offer_id_input uuid
)
RETURNS numeric
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  fit numeric := 0.85;
  price numeric := 0.75;
  reliability numeric := 0.90;
  cancellation numeric := 0.80;
  overall numeric;
BEGIN
  -- In production, this would use complex scoring logic
  -- For now, simple weighted average
  overall := (fit * 0.3) + (price * 0.3) + (reliability * 0.25) + (cancellation * 0.15);
  
  UPDATE vendor_offers
  SET 
    fit_score = fit,
    price_score = price,
    reliability_score = reliability,
    cancellation_score = cancellation,
    overall_score = overall
  WHERE id = offer_id_input;
  
  RETURN overall;
END;
$$;

-- Helper function to generate TraceID
CREATE OR REPLACE FUNCTION generate_trace_id()
RETURNS text
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN 'TRACE-' || upper(substring(gen_random_uuid()::text, 1, 8));
END;
$$;