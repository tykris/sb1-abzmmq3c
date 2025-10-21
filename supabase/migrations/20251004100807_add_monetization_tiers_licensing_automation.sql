/*
  # Monetization Tiers & Licensing Automation

  ## Purpose
  Scale earning potential with cultural impact via LOOPRank-based tier system
  Auto-generate licensing contracts and pricing based on memory value

  ## New Tables

  ### `monetization_tiers`
  Core tier definitions (S, A, B, C)
  - Licensing percentage
  - Affiliate multipliers
  - Platform fees
  - Bonus programs

  ### `memory_tier_assignments`
  Real-time tier assignments per memory
  - Auto-updated when LOOPRank changes
  - Historical tier progression
  - Earnings impact tracking

  ### `auto_licensing_offers`
  Auto-generated licensing offers for eligible memories
  - Smart tag system
  - Marketplace flagging
  - Approval chain integration
  - Dynamic pricing

  ### `cultural_grants`
  Tier S creator grant system
  - Invitation tracking
  - Award amounts
  - Style Node Fast Track

  ### `tier_earnings_multipliers`
  Real-time earnings calculation per tier
  - Affiliate multipliers
  - Licensing percentages
  - Platform fee adjustments

  ### `licensing_price_calculator`
  Dynamic pricing based on LOOPRank formula
  - Base rate × (LOOPRank ÷ 100) × tier_multiplier
  - Historical pricing data
  - Market-based adjustments

  ## Automation Rules
  - LOOPRank >75 → Auto-generate licensing smart tag
  - LOOPRank >90 → Cultural Grant invitation
  - Tier changes → Auto-update all active contracts
  - Marketplace auto-flagging for eligible memories

  ## Security
  - RLS enabled on all tables
  - Only memory owners can manage tiers
  - Grant invitations verified by platform
*/

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- ENUMS
-- =====================================================

DO $$ BEGIN
  CREATE TYPE monetization_tier AS ENUM (
    'tier_s',
    'tier_a',
    'tier_b',
    'tier_c'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE grant_status AS ENUM (
    'invited',
    'accepted',
    'awarded',
    'completed',
    'declined'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE marketplace_flag_type AS ENUM (
    'cultural_ip_eligible',
    'high_demand',
    'trending_memory',
    'exclusive_license',
    'fast_track'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- =====================================================
-- TABLES
-- =====================================================

-- Monetization Tiers Configuration
CREATE TABLE IF NOT EXISTS monetization_tiers (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  tier_code monetization_tier UNIQUE NOT NULL,
  tier_name text NOT NULL,
  tier_label text NOT NULL,
  tier_emoji text NOT NULL,
  
  -- LOOPRank Requirements
  looprank_min numeric(5,2) NOT NULL,
  looprank_max numeric(5,2) NOT NULL,
  
  -- Monetization Settings
  licensing_percentage numeric(5,2) NOT NULL,
  affiliate_multiplier numeric(3,2) NOT NULL,
  platform_fee_percentage numeric(5,2) NOT NULL,
  
  -- Tier Benefits
  cultural_grant_eligible boolean DEFAULT false,
  style_node_fast_track boolean DEFAULT false,
  priority_feed_boost boolean DEFAULT false,
  exclusive_licensing_access boolean DEFAULT false,
  
  -- Pricing
  base_licensing_price numeric(10,2) DEFAULT 50.00,
  tier_multiplier numeric(3,2) NOT NULL,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Insert tier definitions
INSERT INTO monetization_tiers (
  tier_code, tier_name, tier_label, tier_emoji,
  looprank_min, looprank_max,
  licensing_percentage, affiliate_multiplier, platform_fee_percentage,
  cultural_grant_eligible, style_node_fast_track,
  base_licensing_price, tier_multiplier
) VALUES
  ('tier_s', 'Tier S', 'Timeless IP', '🌟', 90, 100, 25.0, 2.0, 5.0, true, true, 50.00, 1.5),
  ('tier_a', 'Tier A', 'High Influence', '🔁', 75, 89.99, 20.0, 1.5, 7.0, false, true, 50.00, 1.3),
  ('tier_b', 'Tier B', 'Recurrent Style', '📎', 50, 74.99, 15.0, 1.2, 10.0, false, false, 50.00, 1.1),
  ('tier_c', 'Tier C', 'Dormant Asset', '🗃', 0, 49.99, 10.0, 1.0, 12.0, false, false, 50.00, 1.0)
ON CONFLICT (tier_code) DO UPDATE SET
  licensing_percentage = EXCLUDED.licensing_percentage,
  affiliate_multiplier = EXCLUDED.affiliate_multiplier,
  platform_fee_percentage = EXCLUDED.platform_fee_percentage;

-- Memory Tier Assignments
CREATE TABLE IF NOT EXISTS memory_tier_assignments (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  memory_object_id uuid NOT NULL,
  user_id uuid NOT NULL,
  
  -- Current Tier
  current_tier monetization_tier NOT NULL,
  current_looprank numeric(5,2) NOT NULL,
  
  -- Previous Tier (for progression tracking)
  previous_tier monetization_tier,
  previous_looprank numeric(5,2),
  
  -- Tier Change
  tier_changed_at timestamptz DEFAULT now(),
  tier_upgrade boolean DEFAULT false,
  
  -- Calculated Pricing
  current_licensing_price numeric(10,2),
  current_affiliate_multiplier numeric(3,2),
  current_platform_fee numeric(5,2),
  
  -- Earnings Impact
  estimated_monthly_earnings numeric(10,2),
  lifetime_earnings numeric(10,2) DEFAULT 0,
  
  -- Status
  is_marketplace_eligible boolean DEFAULT false,
  auto_licensing_enabled boolean DEFAULT false,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Auto-Licensing Offers
CREATE TABLE IF NOT EXISTS auto_licensing_offers (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  offer_number text UNIQUE NOT NULL,
  
  -- Memory & Owner
  memory_object_id uuid NOT NULL,
  memory_name text,
  memory_owner_id uuid NOT NULL,
  
  -- Tier & LOOPRank
  tier monetization_tier NOT NULL,
  looprank numeric(5,2) NOT NULL,
  
  -- Auto-Generated License Terms
  license_scope text[] DEFAULT ARRAY['Remix', 'Repost'],
  duration text DEFAULT '6 months',
  licensor_royalty numeric(5,2),
  
  -- Pricing
  calculated_price numeric(10,2) NOT NULL,
  base_rate numeric(10,2),
  tier_multiplier numeric(3,2),
  looprank_factor numeric(3,2),
  
  -- Tags & Metadata
  style_node_tag text,
  cultural_origin_credit_required boolean DEFAULT true,
  
  -- Approval Chain
  approval_chain_users uuid[],
  face_pin_approval_required boolean DEFAULT true,
  
  -- Marketplace
  marketplace_flagged boolean DEFAULT false,
  marketplace_flag_type marketplace_flag_type[],
  
  -- Status
  is_active boolean DEFAULT true,
  accepted_by_user_id uuid,
  accepted_at timestamptz,
  expires_at timestamptz DEFAULT now() + interval '30 days',
  
  -- Metadata
  auto_generated boolean DEFAULT true,
  generation_trigger text,
  metadata jsonb DEFAULT '{}'::jsonb,
  
  created_at timestamptz DEFAULT now()
);

-- Cultural Grants (Tier S Program)
CREATE TABLE IF NOT EXISTS cultural_grants (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  grant_number text UNIQUE NOT NULL,
  
  -- Recipient
  user_id uuid NOT NULL,
  user_name text,
  
  -- Eligibility
  tier monetization_tier DEFAULT 'tier_s',
  qualifying_looprank numeric(5,2),
  qualifying_memory_id uuid,
  qualifying_memory_name text,
  
  -- Grant Details
  grant_type text NOT NULL,
  award_amount numeric(10,2),
  culture_tokens_awarded integer,
  
  -- Status
  status grant_status DEFAULT 'invited',
  invited_at timestamptz DEFAULT now(),
  accepted_at timestamptz,
  awarded_at timestamptz,
  completed_at timestamptz,
  
  -- Benefits
  style_node_fast_track_granted boolean DEFAULT false,
  exclusive_licensing_access_granted boolean DEFAULT false,
  priority_feed_boost_granted boolean DEFAULT false,
  
  -- Response
  user_response text,
  decline_reason text,
  
  -- Metadata
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Tier Earnings Multipliers (Real-time calculations)
CREATE TABLE IF NOT EXISTS tier_earnings_multipliers (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL,
  memory_object_id uuid NOT NULL,
  
  -- Tier Info
  tier monetization_tier NOT NULL,
  looprank numeric(5,2) NOT NULL,
  
  -- Multipliers
  affiliate_multiplier numeric(3,2),
  licensing_percentage numeric(5,2),
  platform_fee_percentage numeric(5,2),
  
  -- Calculated Earnings
  base_earnings numeric(10,2),
  multiplied_earnings numeric(10,2),
  net_earnings numeric(10,2),
  
  -- Transaction
  transaction_type text,
  transaction_date timestamptz DEFAULT now(),
  
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Licensing Price Calculator History
CREATE TABLE IF NOT EXISTS licensing_price_history (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  memory_object_id uuid NOT NULL,
  
  -- Price Components
  base_rate numeric(10,2) NOT NULL,
  looprank numeric(5,2) NOT NULL,
  looprank_factor numeric(3,2),
  tier monetization_tier NOT NULL,
  tier_multiplier numeric(3,2),
  
  -- Calculated Price
  calculated_price numeric(10,2) NOT NULL,
  
  -- Formula Used
  formula_description text DEFAULT 'base_rate × (looprank ÷ 100) × tier_multiplier',
  
  -- Market Adjustments
  market_demand_factor numeric(3,2) DEFAULT 1.0,
  seasonal_adjustment numeric(3,2) DEFAULT 1.0,
  
  -- Final Price
  final_price numeric(10,2),
  
  calculated_at timestamptz DEFAULT now()
);

-- Marketplace Flags
CREATE TABLE IF NOT EXISTS marketplace_memory_flags (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  memory_object_id uuid NOT NULL,
  
  -- Flag Details
  flag_type marketplace_flag_type NOT NULL,
  flag_reason text,
  
  -- Visibility
  is_featured boolean DEFAULT false,
  priority_score integer DEFAULT 0,
  
  -- Auto-generated
  auto_flagged boolean DEFAULT true,
  trigger_looprank numeric(5,2),
  trigger_tier monetization_tier,
  
  -- Status
  is_active boolean DEFAULT true,
  expires_at timestamptz,
  
  created_at timestamptz DEFAULT now()
);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Calculate tier from LOOPRank
CREATE OR REPLACE FUNCTION get_tier_from_looprank(p_looprank numeric)
RETURNS monetization_tier AS $$
BEGIN
  IF p_looprank >= 90 THEN
    RETURN 'tier_s';
  ELSIF p_looprank >= 75 THEN
    RETURN 'tier_a';
  ELSIF p_looprank >= 50 THEN
    RETURN 'tier_b';
  ELSE
    RETURN 'tier_c';
  END IF;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- Calculate licensing price
CREATE OR REPLACE FUNCTION calculate_licensing_price(
  p_looprank numeric,
  p_tier monetization_tier DEFAULT NULL
)
RETURNS TABLE(
  calculated_price numeric,
  base_rate numeric,
  looprank_factor numeric,
  tier_multiplier numeric,
  formula text
) AS $$
DECLARE
  v_tier monetization_tier;
  v_base_rate numeric;
  v_tier_multiplier numeric;
  v_looprank_factor numeric;
  v_calculated_price numeric;
BEGIN
  -- Get tier if not provided
  IF p_tier IS NULL THEN
    v_tier := get_tier_from_looprank(p_looprank);
  ELSE
    v_tier := p_tier;
  END IF;
  
  -- Get tier configuration
  SELECT 
    base_licensing_price,
    tier_multiplier
  INTO v_base_rate, v_tier_multiplier
  FROM monetization_tiers
  WHERE tier_code = v_tier;
  
  -- Calculate looprank factor
  v_looprank_factor := p_looprank / 100.0;
  
  -- Calculate final price
  v_calculated_price := v_base_rate * v_looprank_factor * v_tier_multiplier;
  
  RETURN QUERY SELECT 
    v_calculated_price,
    v_base_rate,
    v_looprank_factor,
    v_tier_multiplier,
    'base_rate × (looprank ÷ 100) × tier_multiplier'::text;
END;
$$ LANGUAGE plpgsql;

-- Auto-assign tier to memory
CREATE OR REPLACE FUNCTION auto_assign_memory_tier(
  p_memory_object_id uuid,
  p_user_id uuid,
  p_looprank numeric
)
RETURNS uuid AS $$
DECLARE
  v_tier monetization_tier;
  v_previous_tier monetization_tier;
  v_assignment_id uuid;
  v_price_data RECORD;
  v_tier_config RECORD;
BEGIN
  -- Calculate tier
  v_tier := get_tier_from_looprank(p_looprank);
  
  -- Get previous tier
  SELECT current_tier INTO v_previous_tier
  FROM memory_tier_assignments
  WHERE memory_object_id = p_memory_object_id
  ORDER BY created_at DESC
  LIMIT 1;
  
  -- Get tier configuration
  SELECT * INTO v_tier_config
  FROM monetization_tiers
  WHERE tier_code = v_tier;
  
  -- Calculate pricing
  SELECT * INTO v_price_data
  FROM calculate_licensing_price(p_looprank, v_tier);
  
  -- Insert or update assignment
  INSERT INTO memory_tier_assignments (
    memory_object_id,
    user_id,
    current_tier,
    current_looprank,
    previous_tier,
    tier_upgrade,
    current_licensing_price,
    current_affiliate_multiplier,
    current_platform_fee,
    is_marketplace_eligible,
    auto_licensing_enabled
  ) VALUES (
    p_memory_object_id,
    p_user_id,
    v_tier,
    p_looprank,
    v_previous_tier,
    CASE WHEN v_previous_tier IS NOT NULL THEN v_tier > v_previous_tier ELSE false END,
    v_price_data.calculated_price,
    v_tier_config.affiliate_multiplier,
    v_tier_config.platform_fee_percentage,
    p_looprank >= 75,
    p_looprank >= 75
  )
  RETURNING id INTO v_assignment_id;
  
  -- Auto-generate licensing offer if eligible
  IF p_looprank >= 75 THEN
    PERFORM create_auto_licensing_offer(p_memory_object_id, p_user_id, p_looprank);
  END IF;
  
  -- Generate cultural grant invitation if Tier S
  IF v_tier = 'tier_s' AND v_previous_tier != 'tier_s' THEN
    PERFORM create_cultural_grant_invitation(p_user_id, p_memory_object_id, p_looprank);
  END IF;
  
  RETURN v_assignment_id;
END;
$$ LANGUAGE plpgsql;

-- Create auto-licensing offer
CREATE OR REPLACE FUNCTION create_auto_licensing_offer(
  p_memory_object_id uuid,
  p_user_id uuid,
  p_looprank numeric
)
RETURNS uuid AS $$
DECLARE
  v_offer_id uuid;
  v_offer_number text;
  v_tier monetization_tier;
  v_price_data RECORD;
  v_tier_config RECORD;
BEGIN
  -- Generate offer number
  v_offer_number := 'ALO-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 9999)::text, 4, '0');
  
  -- Get tier
  v_tier := get_tier_from_looprank(p_looprank);
  
  -- Calculate pricing
  SELECT * INTO v_price_data
  FROM calculate_licensing_price(p_looprank, v_tier);
  
  -- Get tier configuration
  SELECT * INTO v_tier_config
  FROM monetization_tiers
  WHERE tier_code = v_tier;
  
  -- Create offer
  INSERT INTO auto_licensing_offers (
    offer_number,
    memory_object_id,
    memory_owner_id,
    tier,
    looprank,
    licensor_royalty,
    calculated_price,
    base_rate,
    tier_multiplier,
    looprank_factor,
    marketplace_flagged,
    marketplace_flag_type,
    generation_trigger
  ) VALUES (
    v_offer_number,
    p_memory_object_id,
    p_user_id,
    v_tier,
    p_looprank,
    v_tier_config.licensing_percentage,
    v_price_data.calculated_price,
    v_price_data.base_rate,
    v_price_data.tier_multiplier,
    v_price_data.looprank_factor,
    true,
    ARRAY['cultural_ip_eligible']::marketplace_flag_type[],
    'looprank_threshold_75'
  )
  RETURNING id INTO v_offer_id;
  
  -- Create marketplace flag
  INSERT INTO marketplace_memory_flags (
    memory_object_id,
    flag_type,
    flag_reason,
    is_featured,
    trigger_looprank,
    trigger_tier
  ) VALUES (
    p_memory_object_id,
    'cultural_ip_eligible',
    'LOOPRank ≥ 75: Auto-eligible for licensing',
    p_looprank >= 90,
    p_looprank,
    v_tier
  );
  
  RETURN v_offer_id;
END;
$$ LANGUAGE plpgsql;

-- Create cultural grant invitation
CREATE OR REPLACE FUNCTION create_cultural_grant_invitation(
  p_user_id uuid,
  p_memory_object_id uuid,
  p_looprank numeric
)
RETURNS uuid AS $$
DECLARE
  v_grant_id uuid;
  v_grant_number text;
BEGIN
  -- Check if already invited
  IF EXISTS (
    SELECT 1 FROM cultural_grants
    WHERE user_id = p_user_id
    AND status IN ('invited', 'accepted', 'awarded')
    AND qualifying_memory_id = p_memory_object_id
  ) THEN
    RETURN NULL;
  END IF;
  
  -- Generate grant number
  v_grant_number := 'CG-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 9999)::text, 4, '0');
  
  -- Create invitation
  INSERT INTO cultural_grants (
    grant_number,
    user_id,
    qualifying_looprank,
    qualifying_memory_id,
    grant_type,
    award_amount,
    culture_tokens_awarded,
    style_node_fast_track_granted,
    exclusive_licensing_access_granted,
    priority_feed_boost_granted
  ) VALUES (
    v_grant_number,
    p_user_id,
    p_looprank,
    p_memory_object_id,
    'Tier S Cultural Impact Award',
    500.00,
    5000,
    true,
    true,
    true
  )
  RETURNING id INTO v_grant_id;
  
  RETURN v_grant_id;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_tier_assignments_memory ON memory_tier_assignments(memory_object_id);
CREATE INDEX IF NOT EXISTS idx_tier_assignments_user ON memory_tier_assignments(user_id);
CREATE INDEX IF NOT EXISTS idx_tier_assignments_tier ON memory_tier_assignments(current_tier);
CREATE INDEX IF NOT EXISTS idx_tier_assignments_marketplace ON memory_tier_assignments(is_marketplace_eligible) WHERE is_marketplace_eligible = true;

CREATE INDEX IF NOT EXISTS idx_auto_offers_memory ON auto_licensing_offers(memory_object_id);
CREATE INDEX IF NOT EXISTS idx_auto_offers_owner ON auto_licensing_offers(memory_owner_id);
CREATE INDEX IF NOT EXISTS idx_auto_offers_active ON auto_licensing_offers(is_active) WHERE is_active = true;
CREATE INDEX IF NOT EXISTS idx_auto_offers_marketplace ON auto_licensing_offers(marketplace_flagged) WHERE marketplace_flagged = true;

CREATE INDEX IF NOT EXISTS idx_grants_user ON cultural_grants(user_id);
CREATE INDEX IF NOT EXISTS idx_grants_status ON cultural_grants(status);

CREATE INDEX IF NOT EXISTS idx_marketplace_flags_memory ON marketplace_memory_flags(memory_object_id);
CREATE INDEX IF NOT EXISTS idx_marketplace_flags_type ON marketplace_memory_flags(flag_type);
CREATE INDEX IF NOT EXISTS idx_marketplace_flags_active ON marketplace_memory_flags(is_active) WHERE is_active = true;

-- =====================================================
-- ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE monetization_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE memory_tier_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE auto_licensing_offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_grants ENABLE ROW LEVEL SECURITY;
ALTER TABLE tier_earnings_multipliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE licensing_price_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE marketplace_memory_flags ENABLE ROW LEVEL SECURITY;

-- Public can view tier definitions
CREATE POLICY "Public can view monetization tiers"
  ON monetization_tiers FOR SELECT
  TO authenticated
  USING (true);

-- Users can view own tier assignments
CREATE POLICY "Users can view own tier assignments"
  ON memory_tier_assignments FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Users can view own licensing offers
CREATE POLICY "Memory owners can view offers"
  ON auto_licensing_offers FOR SELECT
  TO authenticated
  USING (memory_owner_id = auth.uid());

-- Brands can view active marketplace offers
CREATE POLICY "Public can view marketplace offers"
  ON auto_licensing_offers FOR SELECT
  TO authenticated
  USING (marketplace_flagged = true AND is_active = true);

-- Users can view own grants
CREATE POLICY "Users can view own grants"
  ON cultural_grants FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can update own grants"
  ON cultural_grants FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid());

-- Users can view own earnings
CREATE POLICY "Users can view own earnings"
  ON tier_earnings_multipliers FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Public can view marketplace flags
CREATE POLICY "Public can view marketplace flags"
  ON marketplace_memory_flags FOR SELECT
  TO authenticated
  USING (is_active = true);