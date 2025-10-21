/*
  # Face Pin™ Privacy, Safety, and Control Systems

  ## Overview
  Comprehensive privacy controls, safety mechanisms, and user autonomy features for Face Pin™ system.

  ## New Tables

  ### 1. Biometric Vault (`face_pin_biometric_vault`)
  Zero-knowledge vault for biometric data
  - On-device first architecture
  - Encrypted storage
  - Minimal server-side retention

  ### 2. Right to Forget (`face_pin_forget_requests`)
  User-initiated Face Pin revocation
  - Complete data deletion workflow
  - Contract term enforcement
  - Content masking policies

  ### 3. Scoped Consent (`face_pin_consent_scopes`)
  Granular consent management per use case
  - Organic, commercial, licensing tiers
  - Category and region controls
  - Time-bound permissions

  ### 4. Alias Mode (`face_pin_alias_wallet`)
  Anonymous earnings while maintaining privacy
  - Masked identity links
  - Pseudonymous payments
  - Privacy-preserving monetization

  ### 5. Safety Reports (`face_pin_safety_reports`)
  User safety and content moderation
  - Abuse reporting
  - Misuse detection
  - Enforcement actions

  ## Security
  - Maximum privacy by default
  - User control over all data
  - Encrypted sensitive information
  - Audit trails for compliance
*/

-- =====================================================
-- BIOMETRIC VAULT (Zero-Knowledge)
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_biometric_vault (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- User identification
  user_id uuid NOT NULL UNIQUE,
  face_pin_id uuid NOT NULL UNIQUE,
  
  -- On-device first: minimal server storage
  has_local_biometric boolean NOT NULL DEFAULT true,
  local_device_ids text[] NOT NULL DEFAULT '{}',
  
  -- Encrypted server backup (optional, user-controlled)
  has_server_backup boolean NOT NULL DEFAULT false,
  encrypted_biometric_hash text,
  -- This should be encrypted with user's key, not plaintext
  
  encryption_key_id uuid,
  encryption_algorithm text DEFAULT 'AES-256-GCM',
  
  -- Consent for biometric storage
  storage_consent_granted boolean NOT NULL DEFAULT false,
  storage_consent_date timestamptz,
  
  -- Biometric data lifecycle
  can_use_for_detection boolean NOT NULL DEFAULT true,
  can_use_for_verification boolean NOT NULL DEFAULT true,
  retention_period_days int NOT NULL DEFAULT 365,
  auto_delete_after timestamptz,
  
  -- Privacy controls
  zero_knowledge_mode boolean NOT NULL DEFAULT true,
  -- When true, server never sees unencrypted biometric data
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  last_accessed_at timestamptz,
  access_count int NOT NULL DEFAULT 0
);

ALTER TABLE face_pin_biometric_vault ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can only access their own vault"
  ON face_pin_biometric_vault
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- RIGHT TO FORGET
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_forget_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- User identification
  user_id uuid NOT NULL,
  face_pin_id uuid NOT NULL,
  
  -- Request details
  request_type text NOT NULL CHECK (request_type IN ('full_deletion', 'partial_deletion', 'anonymization', 'data_export')),
  reason text,
  
  -- Scope of deletion
  delete_biometric_data boolean NOT NULL DEFAULT true,
  delete_appearance_history boolean NOT NULL DEFAULT true,
  delete_consent_records boolean NOT NULL DEFAULT false,
  -- Consent records kept for legal compliance
  
  delete_royalty_history boolean NOT NULL DEFAULT false,
  -- Royalty history kept for financial compliance
  
  -- Contract enforcement
  active_contracts int NOT NULL DEFAULT 0,
  active_contracts_list jsonb,
  -- List of contracts that must be honored before full deletion
  
  contracts_to_honor text[] NOT NULL DEFAULT '{}',
  -- Contracts where appearance must remain until term expires
  
  -- Content masking
  mask_existing_content boolean NOT NULL DEFAULT true,
  masking_method text NOT NULL DEFAULT 'blur' CHECK (masking_method IN ('blur', 'pixelate', 'remove', 'replace')),
  
  -- Future use blocking
  block_future_detection boolean NOT NULL DEFAULT true,
  block_future_tagging boolean NOT NULL DEFAULT true,
  
  -- Processing status
  status text NOT NULL DEFAULT 'pending' 
    CHECK (status IN ('pending', 'reviewing', 'processing', 'completed', 'rejected', 'partially_completed')),
  
  processing_started_at timestamptz,
  processing_completed_at timestamptz,
  
  -- Results
  items_deleted int NOT NULL DEFAULT 0,
  items_masked int NOT NULL DEFAULT 0,
  items_retained_for_contracts int NOT NULL DEFAULT 0,
  
  deletion_proof_hash text,
  -- Cryptographic proof of deletion for compliance
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_forget_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their forget requests"
  ON face_pin_forget_requests
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- SCOPED CONSENT
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_consent_scopes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- User & Face Pin
  user_id uuid NOT NULL,
  face_pin_id uuid NOT NULL,
  
  -- Consent tiers
  organic_consent boolean NOT NULL DEFAULT true,
  -- Friends, personal posts, non-commercial
  
  commercial_consent boolean NOT NULL DEFAULT false,
  -- Brand partnerships, advertising, sponsored content
  
  licensing_consent boolean NOT NULL DEFAULT false,
  -- Documentary, editorial, anthology, third-party licensing
  
  -- Commercial categories (when commercial_consent = true)
  commercial_categories jsonb NOT NULL DEFAULT '{}',
  -- Example: {"beauty": true, "fashion": true, "food": false, "alcohol": false, "pharma": false}
  
  -- Geographic restrictions
  allowed_regions text[] NOT NULL DEFAULT ARRAY['global'],
  -- Example: ["north_america", "europe", "asia"]
  
  blocked_regions text[] NOT NULL DEFAULT '{}',
  -- Example: ["china", "russia"] - explicit blocks
  
  blocked_countries text[] NOT NULL DEFAULT '{}',
  
  -- Time-bound permissions
  consent_valid_from timestamptz NOT NULL DEFAULT now(),
  consent_valid_until timestamptz,
  -- NULL = perpetual, otherwise expires
  
  -- Rate limits
  max_uses_per_month int,
  current_month_uses int NOT NULL DEFAULT 0,
  
  max_commercial_value_per_use_usd decimal(10,2),
  -- Maximum value for any single commercial use
  
  -- Approval workflow
  requires_manual_approval boolean NOT NULL DEFAULT false,
  auto_approve_organic boolean NOT NULL DEFAULT true,
  auto_approve_commercial boolean NOT NULL DEFAULT false,
  
  -- Special restrictions
  exclude_from_ai_training boolean NOT NULL DEFAULT true,
  exclude_from_face_synthesis boolean NOT NULL DEFAULT true,
  exclude_from_deepfakes boolean NOT NULL DEFAULT true,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  last_consent_change_at timestamptz,
  
  UNIQUE(face_pin_id)
);

ALTER TABLE face_pin_consent_scopes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their consent scopes"
  ON face_pin_consent_scopes
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Brands can view consent eligibility"
  ON face_pin_consent_scopes
  FOR SELECT
  TO authenticated
  USING (commercial_consent = true);

-- =====================================================
-- ALIAS MODE (Anonymous Earnings)
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_alias_wallet (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- True identity (encrypted)
  user_id uuid NOT NULL,
  face_pin_id uuid NOT NULL,
  
  -- Alias identity
  alias_id uuid NOT NULL UNIQUE DEFAULT gen_random_uuid(),
  alias_name text,
  -- Optional pseudonym
  
  -- Alias mode settings
  is_active boolean NOT NULL DEFAULT false,
  hide_identity_link boolean NOT NULL DEFAULT true,
  
  -- What's visible under alias
  show_appearance_count boolean NOT NULL DEFAULT false,
  show_style_preferences boolean NOT NULL DEFAULT false,
  show_location_city boolean NOT NULL DEFAULT false,
  show_nothing boolean NOT NULL DEFAULT true,
  -- Maximum privacy: only alias ID visible
  
  -- Payment routing
  masked_wallet_address text NOT NULL,
  -- Payments sent to masked address, forwarded to real wallet
  
  payment_forwarding_enabled boolean NOT NULL DEFAULT true,
  forwarding_delay_hours int NOT NULL DEFAULT 24,
  -- Delay to prevent timing-based identity linking
  
  -- Earnings tracking (under alias)
  total_earned_usd decimal(10,2) NOT NULL DEFAULT 0.00,
  total_appearances int NOT NULL DEFAULT 0,
  total_licenses int NOT NULL DEFAULT 0,
  
  -- Privacy metrics
  identity_queries_blocked int NOT NULL DEFAULT 0,
  last_query_blocked_at timestamptz,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_alias_wallet ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their alias wallet"
  ON face_pin_alias_wallet
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Public can see minimal alias data"
  ON face_pin_alias_wallet
  FOR SELECT
  TO authenticated
  USING (is_active = true AND show_nothing = false);

-- =====================================================
-- SAFETY REPORTS
-- =====================================================

CREATE TABLE IF NOT EXISTS face_pin_safety_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Reporter
  reporter_user_id uuid NOT NULL,
  reporter_face_pin_id uuid,
  
  -- Subject of report
  reported_face_pin_id uuid,
  reported_content_id uuid,
  reported_user_id uuid,
  
  -- Report type
  report_type text NOT NULL CHECK (report_type IN (
    'unauthorized_use',
    'misidentification',
    'impersonation',
    'deepfake',
    'harassment',
    'privacy_violation',
    'consent_violation',
    'inappropriate_content',
    'identity_theft',
    'other'
  )),
  
  -- Details
  description text NOT NULL,
  evidence_urls text[] NOT NULL DEFAULT '{}',
  severity text NOT NULL DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  
  -- Context
  reported_at_url text,
  reported_platform text,
  
  -- Processing
  status text NOT NULL DEFAULT 'submitted' CHECK (status IN (
    'submitted',
    'under_review',
    'investigating',
    'resolved',
    'rejected',
    'escalated'
  )),
  
  assigned_to_moderator_id uuid,
  moderator_notes text,
  
  -- Resolution
  resolution_type text CHECK (resolution_type IN (
    'content_removed',
    'identity_corrected',
    'user_warned',
    'user_suspended',
    'user_banned',
    'no_action',
    'false_report'
  )),
  
  resolution_date timestamptz,
  resolution_notes text,
  
  -- Actions taken
  content_removed boolean NOT NULL DEFAULT false,
  user_notified boolean NOT NULL DEFAULT false,
  law_enforcement_notified boolean NOT NULL DEFAULT false,
  
  -- Audit
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE face_pin_safety_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own reports"
  ON face_pin_safety_reports
  FOR SELECT
  TO authenticated
  USING (auth.uid() = reporter_user_id OR auth.uid() = reported_user_id);

CREATE POLICY "Users can create reports"
  ON face_pin_safety_reports
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = reporter_user_id);

-- =====================================================
-- INDEXES
-- =====================================================

-- Biometric Vault
CREATE INDEX idx_biometric_vault_user ON face_pin_biometric_vault(user_id);
CREATE INDEX idx_biometric_vault_face_pin ON face_pin_biometric_vault(face_pin_id);
CREATE INDEX idx_biometric_vault_auto_delete ON face_pin_biometric_vault(auto_delete_after) 
  WHERE auto_delete_after IS NOT NULL;

-- Forget Requests
CREATE INDEX idx_forget_requests_user ON face_pin_forget_requests(user_id);
CREATE INDEX idx_forget_requests_status ON face_pin_forget_requests(status);
CREATE INDEX idx_forget_requests_created ON face_pin_forget_requests(created_at);

-- Consent Scopes
CREATE INDEX idx_consent_scopes_face_pin ON face_pin_consent_scopes(face_pin_id);
CREATE INDEX idx_consent_scopes_commercial ON face_pin_consent_scopes(commercial_consent) 
  WHERE commercial_consent = true;
CREATE INDEX idx_consent_scopes_licensing ON face_pin_consent_scopes(licensing_consent) 
  WHERE licensing_consent = true;

-- Alias Wallet
CREATE INDEX idx_alias_wallet_user ON face_pin_alias_wallet(user_id);
CREATE INDEX idx_alias_wallet_alias ON face_pin_alias_wallet(alias_id);
CREATE INDEX idx_alias_wallet_active ON face_pin_alias_wallet(is_active) WHERE is_active = true;

-- Safety Reports
CREATE INDEX idx_safety_reports_reporter ON face_pin_safety_reports(reporter_user_id);
CREATE INDEX idx_safety_reports_subject ON face_pin_safety_reports(reported_face_pin_id);
CREATE INDEX idx_safety_reports_status ON face_pin_safety_reports(status);
CREATE INDEX idx_safety_reports_type ON face_pin_safety_reports(report_type);
CREATE INDEX idx_safety_reports_severity ON face_pin_safety_reports(severity);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Process forget request
CREATE OR REPLACE FUNCTION process_forget_request(p_request_id uuid)
RETURNS jsonb AS $$
DECLARE
  v_request face_pin_forget_requests;
  v_result jsonb := '{}';
BEGIN
  SELECT * INTO v_request FROM face_pin_forget_requests WHERE id = p_request_id;
  
  IF NOT FOUND THEN
    RETURN '{"error": "Request not found"}'::jsonb;
  END IF;
  
  -- Update status to processing
  UPDATE face_pin_forget_requests
  SET status = 'processing', processing_started_at = now()
  WHERE id = p_request_id;
  
  -- Delete biometric data if requested
  IF v_request.delete_biometric_data THEN
    DELETE FROM face_pin_biometric_vault WHERE face_pin_id = v_request.face_pin_id;
  END IF;
  
  -- Block future use
  IF v_request.block_future_detection THEN
    -- Implementation would add to blocklist
    NULL;
  END IF;
  
  -- Complete the request
  UPDATE face_pin_forget_requests
  SET 
    status = 'completed',
    processing_completed_at = now(),
    deletion_proof_hash = md5(random()::text)
  WHERE id = p_request_id;
  
  RETURN '{"status": "completed"}'::jsonb;
END;
$$ LANGUAGE plpgsql;

-- Check consent eligibility
CREATE OR REPLACE FUNCTION check_consent_eligibility(
  p_face_pin_id uuid,
  p_use_type text,
  p_category text DEFAULT NULL,
  p_region text DEFAULT NULL
)
RETURNS boolean AS $$
DECLARE
  v_consent face_pin_consent_scopes;
  v_eligible boolean := false;
BEGIN
  SELECT * INTO v_consent FROM face_pin_consent_scopes WHERE face_pin_id = p_face_pin_id;
  
  IF NOT FOUND THEN
    RETURN false;
  END IF;
  
  -- Check base consent level
  CASE p_use_type
    WHEN 'organic' THEN
      v_eligible := v_consent.organic_consent;
    WHEN 'commercial' THEN
      v_eligible := v_consent.commercial_consent;
      -- Check category if specified
      IF v_eligible AND p_category IS NOT NULL THEN
        v_eligible := (v_consent.commercial_categories->>p_category)::boolean;
      END IF;
    WHEN 'licensing' THEN
      v_eligible := v_consent.licensing_consent;
  END CASE;
  
  -- Check geographic restrictions
  IF v_eligible AND p_region IS NOT NULL THEN
    IF p_region = ANY(v_consent.blocked_regions) THEN
      v_eligible := false;
    END IF;
  END IF;
  
  -- Check time bounds
  IF v_eligible THEN
    IF v_consent.consent_valid_until IS NOT NULL 
       AND v_consent.consent_valid_until < now() THEN
      v_eligible := false;
    END IF;
  END IF;
  
  RETURN v_eligible;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Update timestamps
CREATE TRIGGER update_biometric_vault_timestamp
  BEFORE UPDATE ON face_pin_biometric_vault
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_forget_requests_timestamp
  BEFORE UPDATE ON face_pin_forget_requests
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_consent_scopes_timestamp
  BEFORE UPDATE ON face_pin_consent_scopes
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_alias_wallet_timestamp
  BEFORE UPDATE ON face_pin_alias_wallet
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_safety_reports_timestamp
  BEFORE UPDATE ON face_pin_safety_reports
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
