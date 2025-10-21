/*
  # Smart Memory Licensing Contract System

  ## Purpose
  Creator-owned cultural IP licensing for memory assets (folders, highlights, style nodes)
  Enables permission management, remix rights, royalty distribution, and contract enforcement

  ## New Tables

  ### `smart_memory_contracts`
  Core licensing contract registry
  - Contract metadata (scope, duration, attribution)
  - Royalty structure (15% licensor, 10% contributors, 5% remixer, 70% licensee)
  - Face Pin consent chain integration
  - Cultural sensitivity protections

  ### `contract_license_terms`
  Configurable license terms per contract
  - Reuse, Remix, Repost permissions
  - Usage rights (UGC, Ad, Product Integration)
  - Duration options (30 days, 6 months, perpetual)
  - Regional restrictions

  ### `contract_royalty_splits`
  Automatic royalty distribution rules
  - Licensor: 15%
  - Thread contributors: 10%
  - Original remixer: 5%
  - Licensee: 70%

  ### `contract_transactions`
  Transaction history for licensing payments
  - Revenue tracking per contract
  - Payout distribution logs
  - Smart Contract Vault integration

  ### `memory_licensing_requests`
  Pending licensing requests from brands/creators
  - Request status workflow
  - Auto-approval rules based on LOOPRank
  - Notification system

  ### `cultural_ip_protections`
  Protected clauses for high-value memories
  - LOOPRank > 85 = High Impact Cultural IP
  - Protected cultural tags (e.g., "Afro Tech Luxe")
  - Misclassification prevention

  ### `licensing_certificates`
  Generated certificates for cultural lineage
  - Tokenized or PDF format
  - Includes full ancestry chain
  - Earnings summary

  ## Security
  - RLS enabled on all tables
  - Only memory owners can create contracts
  - Face Pin consent required for derivative works
  - Cultural sensitivity validation
*/

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- ENUMS
-- =====================================================

DO $$ BEGIN
  CREATE TYPE license_scope_permission AS ENUM (
    'reuse',
    'remix',
    'repost',
    'commercial',
    'derivative'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE usage_rights_type AS ENUM (
    'organic_ugc',
    'paid_ad_use',
    'product_integration',
    'brand_campaign',
    'editorial_use'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE contract_duration_type AS ENUM (
    'thirty_days',
    'six_months',
    'one_year',
    'perpetual'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE contract_status AS ENUM (
    'draft',
    'active',
    'pending_approval',
    'approved',
    'rejected',
    'expired',
    'revoked',
    'terminated'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE licensing_request_status AS ENUM (
    'pending',
    'approved',
    'rejected',
    'negotiating',
    'expired'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- =====================================================
-- TABLES
-- =====================================================

-- Smart Memory Contracts
CREATE TABLE IF NOT EXISTS smart_memory_contracts (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  contract_number text UNIQUE NOT NULL,
  
  -- Memory Asset
  memory_object_id uuid NOT NULL,
  memory_type text NOT NULL,
  folder_name text,
  
  -- Parties
  licensor_id uuid NOT NULL,
  licensor_name text,
  licensee_id uuid NOT NULL,
  licensee_name text,
  
  -- Contract Terms
  license_scope license_scope_permission[] DEFAULT ARRAY['reuse', 'remix', 'repost']::license_scope_permission[],
  usage_rights usage_rights_type[] DEFAULT ARRAY['organic_ugc']::usage_rights_type[],
  duration contract_duration_type DEFAULT 'six_months',
  duration_days integer,
  
  -- Attribution & Consent
  attribution_required boolean DEFAULT true,
  face_pin_consent_required boolean DEFAULT true,
  original_context_protected boolean DEFAULT true,
  
  -- Royalties (percentages)
  royalty_licensor numeric(5,2) DEFAULT 15.0,
  royalty_contributors numeric(5,2) DEFAULT 10.0,
  royalty_remixer numeric(5,2) DEFAULT 5.0,
  royalty_licensee numeric(5,2) DEFAULT 70.0,
  
  -- Geographic
  allowed_regions text[] DEFAULT ARRAY['global'],
  restricted_regions text[],
  
  -- Editable Elements
  editable_tags text[] DEFAULT ARRAY['location', 'products', 'soundtrack'],
  
  -- Status & Dates
  status contract_status DEFAULT 'draft',
  created_at timestamptz DEFAULT now(),
  activated_at timestamptz,
  expires_at timestamptz,
  revoked_at timestamptz,
  revocation_reason text,
  
  -- Cultural Protection
  looprank_at_creation numeric(5,2),
  is_high_impact_ip boolean DEFAULT false,
  protected_cultural_tags text[],
  
  -- Legal
  legal_text text,
  licensee_signature jsonb,
  licensor_signature jsonb,
  
  -- Metadata
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Contract License Terms (detailed breakdown)
CREATE TABLE IF NOT EXISTS contract_license_terms (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  contract_id uuid REFERENCES smart_memory_contracts(id) ON DELETE CASCADE,
  
  -- Scope Permissions
  can_reuse boolean DEFAULT true,
  can_remix boolean DEFAULT true,
  can_repost boolean DEFAULT true,
  can_use_commercially boolean DEFAULT false,
  can_create_derivatives boolean DEFAULT true,
  
  -- Usage Restrictions
  organic_ugc_allowed boolean DEFAULT true,
  paid_ads_allowed boolean DEFAULT false,
  product_integration_allowed boolean DEFAULT false,
  brand_campaign_allowed boolean DEFAULT false,
  editorial_use_allowed boolean DEFAULT true,
  
  -- Attribution Rules
  attribution_format text DEFAULT 'Inspired by [Creator]',
  must_retain_folder_name boolean DEFAULT true,
  must_show_creator_profile boolean DEFAULT true,
  
  -- Face Pin Rules
  requires_face_pin_approval boolean DEFAULT true,
  auto_approve_known_peers boolean DEFAULT false,
  
  -- Content Protection
  cannot_strip_context boolean DEFAULT true,
  cannot_rename_cultural_elements boolean DEFAULT true,
  cannot_whitewash_origin boolean DEFAULT true,
  
  -- Editable Elements
  can_edit_location boolean DEFAULT true,
  can_edit_products boolean DEFAULT true,
  can_edit_soundtrack boolean DEFAULT true,
  can_edit_captions boolean DEFAULT false,
  
  created_at timestamptz DEFAULT now()
);

-- Royalty Splits Configuration
CREATE TABLE IF NOT EXISTS contract_royalty_splits (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  contract_id uuid REFERENCES smart_memory_contracts(id) ON DELETE CASCADE,
  
  -- Split Recipients
  licensor_user_id uuid NOT NULL,
  licensor_percentage numeric(5,2) DEFAULT 15.0,
  
  licensee_user_id uuid NOT NULL,
  licensee_percentage numeric(5,2) DEFAULT 70.0,
  
  -- Optional Recipients
  remixer_user_id uuid,
  remixer_percentage numeric(5,2) DEFAULT 5.0,
  
  -- Contributors (Face Pin approved peers)
  contributors_pool_percentage numeric(5,2) DEFAULT 10.0,
  contributors_user_ids uuid[],
  
  -- Validation
  total_percentage numeric(5,2) DEFAULT 100.0,
  
  created_at timestamptz DEFAULT now()
);

-- Contract Transactions
CREATE TABLE IF NOT EXISTS contract_transactions (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  contract_id uuid REFERENCES smart_memory_contracts(id) ON DELETE CASCADE,
  
  -- Transaction Details
  transaction_type text NOT NULL,
  revenue_source text,
  gross_amount numeric(10,2) NOT NULL,
  
  -- Split Distribution
  licensor_payout numeric(10,2),
  licensee_payout numeric(10,2),
  remixer_payout numeric(10,2),
  contributors_payout numeric(10,2),
  
  -- Recipients
  licensor_user_id uuid,
  licensee_user_id uuid,
  remixer_user_id uuid,
  contributor_user_ids uuid[],
  
  -- Status
  payout_status text DEFAULT 'pending',
  processed_at timestamptz,
  
  -- Metadata
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Memory Licensing Requests
CREATE TABLE IF NOT EXISTS memory_licensing_requests (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Memory & Parties
  memory_object_id uuid NOT NULL,
  memory_owner_id uuid NOT NULL,
  requester_id uuid NOT NULL,
  requester_type text,
  
  -- Request Details
  request_status licensing_request_status DEFAULT 'pending',
  requested_scope license_scope_permission[],
  requested_usage usage_rights_type[],
  requested_duration contract_duration_type,
  
  -- Offer
  offered_royalty_split jsonb,
  custom_terms text,
  use_case_description text,
  
  -- Response
  response_message text,
  counter_offer jsonb,
  
  -- Dates
  created_at timestamptz DEFAULT now(),
  responded_at timestamptz,
  expires_at timestamptz DEFAULT now() + interval '7 days',
  
  -- Notifications
  notification_sent boolean DEFAULT false,
  auto_approved boolean DEFAULT false
);

-- Cultural IP Protections
CREATE TABLE IF NOT EXISTS cultural_ip_protections (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  memory_object_id uuid NOT NULL UNIQUE,
  
  -- Protection Level
  is_high_impact_ip boolean DEFAULT false,
  looprank_score numeric(5,2),
  protection_tier text,
  
  -- Protected Elements
  protected_cultural_tags text[],
  protected_aesthetic_markers text[],
  protected_regional_context text[],
  
  -- Restrictions
  requires_enhanced_licensing boolean DEFAULT false,
  ad_campaign_tier_required text,
  minimum_royalty_percentage numeric(5,2),
  
  -- Violation Detection
  violation_alerts text[],
  misclassification_warnings text[],
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Licensing Certificates
CREATE TABLE IF NOT EXISTS licensing_certificates (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  certificate_number text UNIQUE NOT NULL,
  
  -- Subject
  memory_object_id uuid NOT NULL,
  contract_id uuid REFERENCES smart_memory_contracts(id),
  owner_user_id uuid NOT NULL,
  
  -- Certificate Type
  certificate_type text NOT NULL,
  format text DEFAULT 'pdf',
  is_tokenized boolean DEFAULT false,
  
  -- Content
  title text,
  description text,
  ancestry_chain jsonb,
  earnings_summary jsonb,
  cultural_lineage jsonb,
  
  -- Metadata
  issued_at timestamptz DEFAULT now(),
  valid_until timestamptz,
  certificate_url text,
  ipfs_hash text,
  
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Contract Auto-Approval Rules
CREATE TABLE IF NOT EXISTS contract_auto_approval_rules (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL,
  
  -- Rules
  auto_approve_organic_ugc boolean DEFAULT false,
  auto_approve_known_peers boolean DEFAULT true,
  auto_approve_below_looprank integer,
  
  -- Restrictions
  blacklist_user_ids uuid[],
  whitelist_user_ids uuid[],
  require_manual_review_for_ads boolean DEFAULT true,
  
  -- Notifications
  notify_on_request boolean DEFAULT true,
  notify_on_auto_approval boolean DEFAULT true,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Generate unique contract number
CREATE OR REPLACE FUNCTION generate_contract_number()
RETURNS text AS $$
BEGIN
  RETURN 'SMLC-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 9999)::text, 4, '0');
END;
$$ LANGUAGE plpgsql;

-- Create Smart Memory Contract
CREATE OR REPLACE FUNCTION create_smart_memory_contract(
  p_memory_object_id uuid,
  p_memory_type text,
  p_licensor_id uuid,
  p_licensee_id uuid,
  p_duration contract_duration_type,
  p_looprank numeric DEFAULT NULL
)
RETURNS uuid AS $$
DECLARE
  v_contract_id uuid;
  v_contract_number text;
  v_duration_days integer;
  v_is_high_impact boolean := false;
BEGIN
  -- Generate contract number
  v_contract_number := generate_contract_number();
  
  -- Calculate duration in days
  v_duration_days := CASE p_duration
    WHEN 'thirty_days' THEN 30
    WHEN 'six_months' THEN 180
    WHEN 'one_year' THEN 365
    WHEN 'perpetual' THEN NULL
  END;
  
  -- Check if high impact IP
  IF p_looprank IS NOT NULL AND p_looprank >= 85 THEN
    v_is_high_impact := true;
  END IF;
  
  -- Create contract
  INSERT INTO smart_memory_contracts (
    contract_number,
    memory_object_id,
    memory_type,
    licensor_id,
    licensee_id,
    duration,
    duration_days,
    expires_at,
    looprank_at_creation,
    is_high_impact_ip,
    status
  ) VALUES (
    v_contract_number,
    p_memory_object_id,
    p_memory_type,
    p_licensor_id,
    p_licensee_id,
    p_duration,
    v_duration_days,
    CASE WHEN v_duration_days IS NOT NULL THEN now() + (v_duration_days || ' days')::interval ELSE NULL END,
    p_looprank,
    v_is_high_impact,
    'draft'
  )
  RETURNING id INTO v_contract_id;
  
  -- Create default license terms
  INSERT INTO contract_license_terms (contract_id)
  VALUES (v_contract_id);
  
  -- Create royalty split
  INSERT INTO contract_royalty_splits (
    contract_id,
    licensor_user_id,
    licensee_user_id
  ) VALUES (
    v_contract_id,
    p_licensor_id,
    p_licensee_id
  );
  
  RETURN v_contract_id;
END;
$$ LANGUAGE plpgsql;

-- Calculate contract earnings
CREATE OR REPLACE FUNCTION calculate_contract_earnings(p_contract_id uuid)
RETURNS TABLE(
  total_revenue numeric,
  licensor_total numeric,
  licensee_total numeric,
  remixer_total numeric,
  contributors_total numeric
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    SUM(gross_amount),
    SUM(licensor_payout),
    SUM(licensee_payout),
    SUM(remixer_payout),
    SUM(contributors_payout)
  FROM contract_transactions
  WHERE contract_id = p_contract_id
  AND payout_status = 'completed';
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_contracts_licensor ON smart_memory_contracts(licensor_id);
CREATE INDEX IF NOT EXISTS idx_contracts_licensee ON smart_memory_contracts(licensee_id);
CREATE INDEX IF NOT EXISTS idx_contracts_memory ON smart_memory_contracts(memory_object_id);
CREATE INDEX IF NOT EXISTS idx_contracts_status ON smart_memory_contracts(status);
CREATE INDEX IF NOT EXISTS idx_contracts_expires ON smart_memory_contracts(expires_at);

CREATE INDEX IF NOT EXISTS idx_transactions_contract ON contract_transactions(contract_id);
CREATE INDEX IF NOT EXISTS idx_transactions_licensor ON contract_transactions(licensor_user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON contract_transactions(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_requests_owner ON memory_licensing_requests(memory_owner_id);
CREATE INDEX IF NOT EXISTS idx_requests_requester ON memory_licensing_requests(requester_id);
CREATE INDEX IF NOT EXISTS idx_requests_status ON memory_licensing_requests(request_status);

CREATE INDEX IF NOT EXISTS idx_certificates_owner ON licensing_certificates(owner_user_id);
CREATE INDEX IF NOT EXISTS idx_certificates_memory ON licensing_certificates(memory_object_id);

-- =====================================================
-- ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE smart_memory_contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE contract_license_terms ENABLE ROW LEVEL SECURITY;
ALTER TABLE contract_royalty_splits ENABLE ROW LEVEL SECURITY;
ALTER TABLE contract_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE memory_licensing_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_ip_protections ENABLE ROW LEVEL SECURITY;
ALTER TABLE licensing_certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE contract_auto_approval_rules ENABLE ROW LEVEL SECURITY;

-- Contracts: parties can view
CREATE POLICY "Contract parties can view contracts"
  ON smart_memory_contracts FOR SELECT
  TO authenticated
  USING (licensor_id = auth.uid() OR licensee_id = auth.uid());

CREATE POLICY "Licensors can create contracts"
  ON smart_memory_contracts FOR INSERT
  TO authenticated
  WITH CHECK (licensor_id = auth.uid());

CREATE POLICY "Contract parties can update contracts"
  ON smart_memory_contracts FOR UPDATE
  TO authenticated
  USING (licensor_id = auth.uid() OR licensee_id = auth.uid());

-- Transactions: parties can view
CREATE POLICY "Transaction parties can view"
  ON contract_transactions FOR SELECT
  TO authenticated
  USING (
    licensor_user_id = auth.uid() OR 
    licensee_user_id = auth.uid() OR 
    remixer_user_id = auth.uid() OR 
    auth.uid() = ANY(contributor_user_ids)
  );

-- Licensing requests
CREATE POLICY "Memory owners can view requests"
  ON memory_licensing_requests FOR SELECT
  TO authenticated
  USING (memory_owner_id = auth.uid() OR requester_id = auth.uid());

CREATE POLICY "Users can create requests"
  ON memory_licensing_requests FOR INSERT
  TO authenticated
  WITH CHECK (requester_id = auth.uid());

CREATE POLICY "Memory owners can update requests"
  ON memory_licensing_requests FOR UPDATE
  TO authenticated
  USING (memory_owner_id = auth.uid());

-- Certificates: owners can view
CREATE POLICY "Certificate owners can view"
  ON licensing_certificates FOR SELECT
  TO authenticated
  USING (owner_user_id = auth.uid());

-- Public can view high impact IP protections
CREATE POLICY "Public can view IP protections"
  ON cultural_ip_protections FOR SELECT
  TO authenticated
  USING (true);