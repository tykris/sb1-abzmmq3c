/*
  # Licensing Type Toggle System & Smart Contracts

  ## Purpose
  Enable creators to choose between Organic and Commercial licensing
  Implement immutable platform share (20%) in all smart contracts

  ## Licensing Types
  
  ### Organic License
  - For remixing, reposting, re-threading by peers
  - Non-commercial use only
  - Price multiplier: 1×
  - Often free or low-cost for community
  
  ### Commercial License
  - For ad campaigns, branded content, resale bundles
  - Requires Face Pin approval
  - Price multiplier: 1.5-2.5×
  - Higher licensing fees

  ## New Tables

  ### `memory_licensing_settings`
  Per-memory licensing configuration
  - Organic enabled/disabled
  - Commercial enabled/disabled
  - Face Pin requirements
  - Custom pricing

  ### `smart_licensing_contracts`
  Immutable contract templates
  - Section 7: Fixed 20% platform share
  - Non-negotiable clause
  - Blockchain-ready metadata

  ### `licensing_type_multipliers`
  Price multipliers per type
  - Base rates
  - Tier adjustments
  - Category bonuses

  ## Smart Contract Clauses
  - Platform share: 20% (immutable)
  - Marked non-editable in UI
  - Stored in contract metadata
  - Blockchain-proof ready

  ## Security
  - RLS enabled on all tables
  - Only memory owners can configure
  - Platform share cannot be modified
*/

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- ENUMS
-- =====================================================

DO $$ BEGIN
  CREATE TYPE licensing_type AS ENUM (
    'organic',
    'commercial',
    'both'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE contract_status AS ENUM (
    'draft',
    'active',
    'suspended',
    'terminated'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- =====================================================
-- TABLES
-- =====================================================

-- Memory Licensing Settings
CREATE TABLE IF NOT EXISTS memory_licensing_settings (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  memory_object_id uuid NOT NULL UNIQUE,
  memory_name text NOT NULL,
  owner_user_id uuid NOT NULL,
  
  -- Licensing Toggles
  organic_license_enabled boolean DEFAULT true,
  commercial_license_enabled boolean DEFAULT false,
  
  -- Organic Settings
  organic_is_free boolean DEFAULT false,
  organic_base_price numeric(10,2) DEFAULT 0,
  organic_description text DEFAULT 'Free for community remixing and re-threading',
  
  -- Commercial Settings
  commercial_base_price numeric(10,2),
  commercial_requires_approval boolean DEFAULT true,
  commercial_description text DEFAULT 'For branded content, ads, and commercial use',
  
  -- Face Pin Requirements
  face_pin_verified_required boolean DEFAULT true,
  face_pin_contributors uuid[] DEFAULT ARRAY[]::uuid[],
  
  -- Pricing Multipliers
  organic_multiplier numeric(3,2) DEFAULT 1.0,
  commercial_multiplier numeric(3,2) DEFAULT 2.0,
  
  -- Restrictions
  max_uses_organic integer,
  max_uses_commercial integer,
  geographic_restrictions text[],
  
  -- Status
  is_active boolean DEFAULT true,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Smart Licensing Contracts
CREATE TABLE IF NOT EXISTS smart_licensing_contracts (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  contract_number text UNIQUE NOT NULL,
  contract_version text DEFAULT 'v1.0',
  
  -- Memory Reference
  memory_object_id uuid NOT NULL,
  memory_licensing_settings_id uuid REFERENCES memory_licensing_settings(id),
  
  -- Contract Parties
  licensor_user_id uuid NOT NULL,
  licensee_user_id uuid,
  
  -- License Type
  license_type licensing_type NOT NULL,
  license_scope text[] DEFAULT ARRAY[]::text[],
  license_duration text,
  
  -- Pricing
  base_price numeric(10,2) NOT NULL,
  price_multiplier numeric(3,2) NOT NULL,
  final_price numeric(10,2) NOT NULL,
  
  -- IMMUTABLE PLATFORM SHARE (Section 7)
  platform_share_percentage numeric(5,2) DEFAULT 20.0 NOT NULL,
  platform_share_immutable boolean DEFAULT true NOT NULL,
  platform_share_clause text DEFAULT 'SECTION 7 — PLATFORM SHARE: The FinePOSEY platform receives a fixed 20% share of all revenue generated from this license agreement. This share is non-negotiable and locked into all smart contract templates.' NOT NULL,
  
  -- Revenue Splits
  creator_share_percentage numeric(5,2) NOT NULL,
  contributor_share_percentage numeric(5,2),
  
  -- Face Pin Verification
  face_pin_verified boolean DEFAULT false,
  face_pin_approved_at timestamptz,
  face_pin_contributors_verified uuid[] DEFAULT ARRAY[]::uuid[],
  
  -- Contract Terms
  terms_accepted_at timestamptz,
  contract_hash text,
  blockchain_proof text,
  
  -- Status
  status contract_status DEFAULT 'draft',
  activated_at timestamptz,
  expires_at timestamptz,
  
  -- Metadata
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Licensing Type Multipliers
CREATE TABLE IF NOT EXISTS licensing_type_multipliers (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Configuration
  license_type licensing_type NOT NULL,
  tier monetization_tier,
  category text,
  
  -- Base Multiplier
  base_multiplier numeric(3,2) NOT NULL,
  
  -- Use Case Examples
  use_case text NOT NULL,
  example_scenario text,
  
  -- Multiplier Range
  min_multiplier numeric(3,2),
  max_multiplier numeric(3,2),
  
  -- Conditions
  requires_face_pin boolean DEFAULT false,
  requires_approval boolean DEFAULT false,
  
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Insert default multipliers
INSERT INTO licensing_type_multipliers (
  license_type, use_case, example_scenario, base_multiplier, min_multiplier, max_multiplier, requires_face_pin, requires_approval
) VALUES
  ('organic', 'Remix into Clique folder', 'Peer remixes memory into personal collection', 1.0, 1.0, 1.0, false, false),
  ('organic', 'Repost in community thread', 'Share memory in cultural discussion', 1.0, 1.0, 1.0, false, false),
  ('commercial', 'Featured in paid ad', 'Brand includes memory in advertising campaign', 2.0, 1.5, 2.5, true, true),
  ('commercial', 'Product page showcase', 'E-commerce site uses memory for product display', 1.8, 1.5, 2.5, true, true),
  ('commercial', 'Resale bundle', 'Memory packaged in commercial content bundle', 2.5, 2.0, 3.0, true, true),
  ('commercial', 'Event marketing', 'Memory used in promotional event materials', 1.5, 1.5, 2.0, true, true)
ON CONFLICT DO NOTHING;

-- License Request Queue
CREATE TABLE IF NOT EXISTS license_requests (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  request_number text UNIQUE NOT NULL,
  
  -- Request Details
  memory_object_id uuid NOT NULL,
  memory_licensing_settings_id uuid REFERENCES memory_licensing_settings(id),
  
  -- Requester
  requester_user_id uuid NOT NULL,
  requester_organization text,
  
  -- License Type Requested
  license_type_requested licensing_type NOT NULL,
  intended_use text NOT NULL,
  use_description text,
  
  -- Pricing
  quoted_price numeric(10,2),
  
  -- Approval Status
  status text DEFAULT 'pending',
  requires_face_pin_approval boolean DEFAULT false,
  face_pin_approval_status text,
  
  -- Owner Response
  approved_by uuid,
  approved_at timestamptz,
  rejected_at timestamptz,
  rejection_reason text,
  
  -- Notes
  requester_notes text,
  owner_notes text,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Contract Terms Library
CREATE TABLE IF NOT EXISTS contract_terms_library (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  section_number integer NOT NULL,
  section_name text NOT NULL,
  section_content text NOT NULL,
  
  -- Immutability
  is_immutable boolean DEFAULT false,
  is_platform_required boolean DEFAULT false,
  
  -- Applicability
  applies_to_license_type licensing_type[],
  
  -- Display
  display_order integer,
  show_in_preview boolean DEFAULT true,
  highlight_in_ui boolean DEFAULT false,
  
  created_at timestamptz DEFAULT now()
);

-- Insert required contract sections
INSERT INTO contract_terms_library (
  section_number, section_name, section_content, is_immutable, is_platform_required, applies_to_license_type, highlight_in_ui
) VALUES
  (
    7,
    'PLATFORM SHARE',
    'The FinePOSEY platform receives a fixed 20% share of all revenue generated from this license agreement, including upfront licensing fees, ongoing affiliate or resale revenue, and paid clone distribution. This share is non-negotiable and locked into all smart contract templates to preserve consistency, fairness, and platform-wide economic balance.',
    true,
    true,
    ARRAY['organic', 'commercial']::licensing_type[],
    true
  ),
  (
    1,
    'LICENSE GRANT',
    'Subject to the terms and conditions of this Agreement, Licensor hereby grants to Licensee a non-exclusive, non-transferable license to use the Memory Asset as specified in this contract.',
    false,
    true,
    ARRAY['organic', 'commercial']::licensing_type[],
    false
  ),
  (
    8,
    'FACE PIN VERIFICATION',
    'All commercial use requires Face Pin™ verification and approval from all individuals appearing in the Memory Asset. Licensee acknowledges that use without proper Face Pin consent constitutes a material breach of this Agreement.',
    true,
    true,
    ARRAY['commercial']::licensing_type[],
    true
  )
ON CONFLICT DO NOTHING;

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Calculate licensing price based on type and multiplier
CREATE OR REPLACE FUNCTION calculate_licensing_price(
  p_memory_id uuid,
  p_license_type licensing_type,
  p_looprank numeric,
  p_tier monetization_tier
)
RETURNS numeric AS $$
DECLARE
  v_settings RECORD;
  v_base_price numeric;
  v_multiplier numeric;
  v_final_price numeric;
BEGIN
  -- Get licensing settings
  SELECT * INTO v_settings
  FROM memory_licensing_settings
  WHERE memory_object_id = p_memory_id;
  
  -- Determine base price and multiplier
  IF p_license_type = 'organic' THEN
    IF v_settings.organic_is_free THEN
      RETURN 0;
    END IF;
    v_base_price := COALESCE(v_settings.organic_base_price, 0);
    v_multiplier := v_settings.organic_multiplier;
  ELSE
    v_base_price := COALESCE(v_settings.commercial_base_price, v_settings.organic_base_price * 2);
    v_multiplier := v_settings.commercial_multiplier;
  END IF;
  
  -- Apply LOOPRank bonus
  IF p_looprank >= 90 THEN
    v_multiplier := v_multiplier * 1.2;
  ELSIF p_looprank >= 75 THEN
    v_multiplier := v_multiplier * 1.1;
  END IF;
  
  -- Calculate final price
  v_final_price := v_base_price * v_multiplier;
  
  RETURN v_final_price;
END;
$$ LANGUAGE plpgsql;

-- Create smart licensing contract
CREATE OR REPLACE FUNCTION create_smart_licensing_contract(
  p_memory_id uuid,
  p_licensor_id uuid,
  p_licensee_id uuid,
  p_license_type licensing_type,
  p_final_price numeric,
  p_looprank numeric,
  p_tier monetization_tier
)
RETURNS uuid AS $$
DECLARE
  v_contract_id uuid;
  v_contract_number text;
  v_creator_share numeric;
  v_platform_share numeric := 20.0;
BEGIN
  -- Generate contract number
  v_contract_number := 'SLC-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 9999)::text, 4, '0');
  
  -- Calculate creator share
  v_creator_share := calculate_creator_share(p_looprank, p_tier, 'fashion');
  
  -- Create contract
  INSERT INTO smart_licensing_contracts (
    contract_number,
    memory_object_id,
    licensor_user_id,
    licensee_user_id,
    license_type,
    base_price,
    price_multiplier,
    final_price,
    platform_share_percentage,
    platform_share_immutable,
    creator_share_percentage,
    status
  ) VALUES (
    v_contract_number,
    p_memory_id,
    p_licensor_id,
    p_licensee_id,
    p_license_type,
    p_final_price,
    CASE WHEN p_license_type = 'organic' THEN 1.0 ELSE 2.0 END,
    p_final_price,
    v_platform_share,
    true,
    v_creator_share,
    'draft'
  )
  RETURNING id INTO v_contract_id;
  
  RETURN v_contract_id;
END;
$$ LANGUAGE plpgsql;

-- Submit license request
CREATE OR REPLACE FUNCTION submit_license_request(
  p_memory_id uuid,
  p_requester_id uuid,
  p_license_type licensing_type,
  p_intended_use text,
  p_organization text DEFAULT NULL
)
RETURNS uuid AS $$
DECLARE
  v_request_id uuid;
  v_request_number text;
  v_settings RECORD;
  v_requires_approval boolean;
BEGIN
  -- Get licensing settings
  SELECT * INTO v_settings
  FROM memory_licensing_settings
  WHERE memory_object_id = p_memory_id;
  
  -- Check if license type is enabled
  IF p_license_type = 'organic' AND NOT v_settings.organic_license_enabled THEN
    RAISE EXCEPTION 'Organic licensing is not enabled for this memory';
  END IF;
  
  IF p_license_type = 'commercial' AND NOT v_settings.commercial_license_enabled THEN
    RAISE EXCEPTION 'Commercial licensing is not enabled for this memory';
  END IF;
  
  -- Generate request number
  v_request_number := 'LR-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 9999)::text, 4, '0');
  
  -- Determine if approval required
  v_requires_approval := p_license_type = 'commercial' AND v_settings.commercial_requires_approval;
  
  -- Create request
  INSERT INTO license_requests (
    request_number,
    memory_object_id,
    memory_licensing_settings_id,
    requester_user_id,
    requester_organization,
    license_type_requested,
    intended_use,
    status,
    requires_face_pin_approval
  ) VALUES (
    v_request_number,
    p_memory_id,
    v_settings.id,
    p_requester_id,
    p_organization,
    p_license_type,
    p_intended_use,
    CASE WHEN v_requires_approval THEN 'pending' ELSE 'auto_approved' END,
    p_license_type = 'commercial' AND v_settings.face_pin_verified_required
  )
  RETURNING id INTO v_request_id;
  
  RETURN v_request_id;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_licensing_settings_memory ON memory_licensing_settings(memory_object_id);
CREATE INDEX IF NOT EXISTS idx_licensing_settings_owner ON memory_licensing_settings(owner_user_id);

CREATE INDEX IF NOT EXISTS idx_smart_contracts_memory ON smart_licensing_contracts(memory_object_id);
CREATE INDEX IF NOT EXISTS idx_smart_contracts_licensor ON smart_licensing_contracts(licensor_user_id);
CREATE INDEX IF NOT EXISTS idx_smart_contracts_licensee ON smart_licensing_contracts(licensee_user_id);
CREATE INDEX IF NOT EXISTS idx_smart_contracts_status ON smart_licensing_contracts(status);

CREATE INDEX IF NOT EXISTS idx_license_requests_memory ON license_requests(memory_object_id);
CREATE INDEX IF NOT EXISTS idx_license_requests_requester ON license_requests(requester_user_id);
CREATE INDEX IF NOT EXISTS idx_license_requests_status ON license_requests(status);

-- =====================================================
-- ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE memory_licensing_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE smart_licensing_contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE licensing_type_multipliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE license_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contract_terms_library ENABLE ROW LEVEL SECURITY;

-- Memory owners can manage their licensing settings
CREATE POLICY "Owners can manage licensing settings"
  ON memory_licensing_settings FOR ALL
  TO authenticated
  USING (owner_user_id = auth.uid());

-- Public can view active licensing settings
CREATE POLICY "Public can view active settings"
  ON memory_licensing_settings FOR SELECT
  TO authenticated
  USING (is_active = true);

-- Contract parties can view their contracts
CREATE POLICY "Parties can view contracts"
  ON smart_licensing_contracts FOR SELECT
  TO authenticated
  USING (licensor_user_id = auth.uid() OR licensee_user_id = auth.uid());

-- Public can view multipliers
CREATE POLICY "Public can view multipliers"
  ON licensing_type_multipliers FOR SELECT
  TO authenticated
  USING (true);

-- Users can view their license requests
CREATE POLICY "Users can view own requests"
  ON license_requests FOR SELECT
  TO authenticated
  USING (requester_user_id = auth.uid());

-- Users can submit license requests
CREATE POLICY "Users can submit requests"
  ON license_requests FOR INSERT
  TO authenticated
  WITH CHECK (requester_user_id = auth.uid());

-- Public can view contract terms
CREATE POLICY "Public can view terms"
  ON contract_terms_library FOR SELECT
  TO authenticated
  USING (true);