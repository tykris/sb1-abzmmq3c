/*
  # Smart Contract Ledger Hooks & Compliance System

  1. Smart Contract Hooks
    - Canonical split templates (immutable/versioned)
    - Escrow contract automation
    - Distribution function execution
    - On-chain event emissions
  
  2. Security & Compliance
    - KYC tier system with limits
    - Fraud detection checks
    - Chargeback reserves
    - Allowlisted crypto addresses
    - 2FA enforcement
    - Audit logs
  
  3. LOOP Memory Intelligence
    - Preferred amounts, days, destinations
    - Common split partners and ratios
    - Anomaly detection
    - Smart defaults
*/

-- Smart Contract Templates (Canonical Split Schedules)
CREATE TABLE IF NOT EXISTS smart_contract_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id text UNIQUE NOT NULL,
  template_name text NOT NULL,
  version int NOT NULL DEFAULT 1,
  
  -- Split schedule
  split_type text NOT NULL CHECK (split_type IN ('percentage', 'fixed', 'tiered', 'waterfall')),
  platform_share_percentage numeric(5,2) NOT NULL DEFAULT 20.00 CHECK (platform_share_percentage >= 0),
  network_fee_percentage numeric(5,2) DEFAULT 0,
  
  split_rules jsonb NOT NULL DEFAULT '[]',
  
  -- Governance
  is_immutable boolean DEFAULT true,
  supersedes_template_id uuid REFERENCES smart_contract_templates(id),
  effective_from timestamptz DEFAULT now(),
  deprecated_at timestamptz,
  
  -- Metadata
  description text,
  created_by uuid,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_smart_contract_templates_id ON smart_contract_templates(template_id);
CREATE INDEX IF NOT EXISTS idx_smart_contract_templates_version ON smart_contract_templates(template_id, version);

-- Escrow Smart Contracts
CREATE TABLE IF NOT EXISTS escrow_smart_contracts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_address text UNIQUE,
  payout_request_id uuid REFERENCES payout_requests(id) ON DELETE CASCADE,
  
  -- Contract state
  contract_status text NOT NULL DEFAULT 'pending' CHECK (
    contract_status IN ('pending', 'locked', 'released', 'reverted', 'disputed')
  ),
  total_amount numeric(12,2) NOT NULL,
  currency text NOT NULL,
  
  -- Parties
  origin_address text NOT NULL,
  participant_addresses jsonb NOT NULL DEFAULT '[]',
  
  -- Execution
  locked_at timestamptz,
  executed_at timestamptz,
  gas_used numeric(12,8),
  transaction_hash text,
  block_number bigint,
  
  -- Events emitted
  events_emitted jsonb DEFAULT '[]',
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_escrow_contracts_payout ON escrow_smart_contracts(payout_request_id);
CREATE INDEX IF NOT EXISTS idx_escrow_contracts_status ON escrow_smart_contracts(contract_status);

-- Smart Contract Events (Audit Trail)
CREATE TABLE IF NOT EXISTS smart_contract_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id uuid REFERENCES escrow_smart_contracts(id) ON DELETE CASCADE,
  
  -- Event details
  event_type text NOT NULL CHECK (
    event_type IN ('Locked', 'Paid', 'Released', 'Reverted', 'Disputed', 'Accepted', 'Rejected', 'TimedOut')
  ),
  event_data jsonb NOT NULL DEFAULT '{}',
  
  -- Blockchain
  transaction_hash text,
  block_number bigint,
  block_timestamp timestamptz,
  gas_used numeric(12,8),
  
  -- Parties
  from_address text,
  to_address text,
  amount numeric(12,2),
  
  emitted_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_smart_contract_events_contract ON smart_contract_events(contract_id);
CREATE INDEX IF NOT EXISTS idx_smart_contract_events_type ON smart_contract_events(event_type);
CREATE INDEX IF NOT EXISTS idx_smart_contract_events_timestamp ON smart_contract_events(emitted_at);

-- KYC Tiers System
CREATE TABLE IF NOT EXISTS kyc_tiers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  
  -- Tier level
  tier_level int NOT NULL DEFAULT 0 CHECK (tier_level >= 0 AND tier_level <= 3),
  tier_name text NOT NULL,
  
  -- Limits
  daily_withdrawal_limit numeric(12,2),
  monthly_withdrawal_limit numeric(12,2),
  transaction_limit numeric(12,2),
  bank_withdrawal_enabled boolean DEFAULT false,
  crypto_withdrawal_enabled boolean DEFAULT false,
  
  -- Verification
  identity_verified boolean DEFAULT false,
  identity_document_type text,
  identity_verified_at timestamptz,
  address_verified boolean DEFAULT false,
  address_verified_at timestamptz,
  phone_verified boolean DEFAULT false,
  phone_verified_at timestamptz,
  email_verified boolean DEFAULT false,
  email_verified_at timestamptz,
  
  -- Documents
  documents jsonb DEFAULT '[]',
  verification_provider text,
  verification_reference text,
  
  -- Status
  status text NOT NULL DEFAULT 'pending' CHECK (
    status IN ('pending', 'approved', 'rejected', 'suspended', 'expired')
  ),
  rejected_reason text,
  suspended_reason text,
  
  -- Dates
  approved_at timestamptz,
  expires_at timestamptz,
  last_reviewed_at timestamptz,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_kyc_tiers_user ON kyc_tiers(user_id);
CREATE INDEX IF NOT EXISTS idx_kyc_tiers_level ON kyc_tiers(tier_level);
CREATE INDEX IF NOT EXISTS idx_kyc_tiers_status ON kyc_tiers(status);

-- Fraud Detection Checks
CREATE TABLE IF NOT EXISTS fraud_checks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  check_id text UNIQUE NOT NULL,
  
  -- Subject
  user_id uuid NOT NULL,
  transaction_id uuid,
  transaction_type text,
  
  -- Check details
  check_type text NOT NULL CHECK (
    check_type IN ('new_destination', 'large_delta', 'first_time_payer', 'velocity', 'device', 'location', 'pattern')
  ),
  risk_score numeric(5,2) NOT NULL CHECK (risk_score >= 0 AND risk_score <= 100),
  risk_level text NOT NULL CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
  
  -- Flags
  flags jsonb DEFAULT '[]',
  loop_baseline_delta numeric(12,2),
  velocity_exceeded boolean DEFAULT false,
  new_device boolean DEFAULT false,
  location_mismatch boolean DEFAULT false,
  
  -- Result
  check_result text NOT NULL CHECK (check_result IN ('pass', 'review', 'block', 'pending')),
  blocked boolean DEFAULT false,
  blocked_reason text,
  requires_manual_review boolean DEFAULT false,
  
  -- Review
  reviewed_by uuid,
  reviewed_at timestamptz,
  review_notes text,
  
  checked_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_fraud_checks_user ON fraud_checks(user_id);
CREATE INDEX IF NOT EXISTS idx_fraud_checks_result ON fraud_checks(check_result);
CREATE INDEX IF NOT EXISTS idx_fraud_checks_risk_level ON fraud_checks(risk_level);
CREATE INDEX IF NOT EXISTS idx_fraud_checks_review ON fraud_checks(requires_manual_review) WHERE requires_manual_review = true;

-- Chargeback Reserves
CREATE TABLE IF NOT EXISTS chargeback_reserves (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  transaction_id uuid NOT NULL,
  
  -- Reserve details
  reserve_amount numeric(12,2) NOT NULL,
  reserve_percentage numeric(5,2),
  currency text NOT NULL,
  
  -- Status
  status text NOT NULL DEFAULT 'held' CHECK (
    status IN ('held', 'released', 'claimed', 'expired')
  ),
  
  -- Timing
  hold_until timestamptz NOT NULL,
  release_window_days int DEFAULT 30,
  
  -- Release
  released_at timestamptz,
  released_amount numeric(12,2),
  claimed_at timestamptz,
  claimed_amount numeric(12,2),
  claim_reason text,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_chargeback_reserves_user ON chargeback_reserves(user_id);
CREATE INDEX IF NOT EXISTS idx_chargeback_reserves_status ON chargeback_reserves(status);
CREATE INDEX IF NOT EXISTS idx_chargeback_reserves_hold_until ON chargeback_reserves(hold_until) WHERE status = 'held';

-- Crypto Address Allowlist
CREATE TABLE IF NOT EXISTS crypto_address_allowlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  
  -- Address details
  crypto_address text NOT NULL,
  address_type text NOT NULL CHECK (address_type IN ('bitcoin', 'ethereum', 'polygon', 'solana', 'other')),
  address_label text,
  
  -- Verification
  verification_status text NOT NULL DEFAULT 'pending' CHECK (
    verification_status IN ('pending', 'verified', 'rejected', 'suspended')
  ),
  verification_method text,
  verification_code text,
  verified_at timestamptz,
  
  -- Security
  requires_2fa boolean DEFAULT true,
  last_used_at timestamptz,
  usage_count int DEFAULT 0,
  
  -- Status
  is_active boolean DEFAULT true,
  suspended_at timestamptz,
  suspended_reason text,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  
  UNIQUE(user_id, crypto_address)
);

CREATE INDEX IF NOT EXISTS idx_crypto_allowlist_user ON crypto_address_allowlist(user_id);
CREATE INDEX IF NOT EXISTS idx_crypto_allowlist_status ON crypto_address_allowlist(verification_status);

-- Two-Factor Authentication Logs
CREATE TABLE IF NOT EXISTS two_factor_auth_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  
  -- Action details
  action_type text NOT NULL,
  action_context text,
  risk_assessment text CHECK (risk_assessment IN ('low', 'medium', 'high')),
  
  -- 2FA details
  method text NOT NULL CHECK (method IN ('totp', 'sms', 'email', 'hardware_key', 'biometric')),
  verification_code_hash text,
  
  -- Result
  verification_status text NOT NULL CHECK (verification_status IN ('pending', 'success', 'failed', 'expired', 'skipped')),
  failed_reason text,
  attempts_count int DEFAULT 1,
  
  -- Metadata
  ip_address inet,
  user_agent text,
  device_fingerprint text,
  
  verified_at timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_2fa_logs_user ON two_factor_auth_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_2fa_logs_status ON two_factor_auth_logs(verification_status);
CREATE INDEX IF NOT EXISTS idx_2fa_logs_created ON two_factor_auth_logs(created_at);

-- Comprehensive Audit Log
CREATE TABLE IF NOT EXISTS wallet_audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  log_id text UNIQUE NOT NULL,
  
  -- Subject
  user_id uuid NOT NULL,
  entity_type text NOT NULL,
  entity_id uuid,
  
  -- Action
  action text NOT NULL,
  action_category text NOT NULL CHECK (
    action_category IN ('wallet', 'payout', 'invoice', 'contract', 'escrow', 'kyc', 'fraud', 'auth', 'compliance')
  ),
  
  -- State change
  previous_state jsonb,
  new_state jsonb,
  changes jsonb,
  
  -- Context
  triggered_by text NOT NULL CHECK (triggered_by IN ('user', 'system', 'admin', 'automation', 'contract')),
  triggered_by_user_id uuid,
  ip_address inet,
  user_agent text,
  
  -- Metadata
  metadata jsonb DEFAULT '{}',
  
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_audit_log_user ON wallet_audit_log(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_log_entity ON wallet_audit_log(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_audit_log_action ON wallet_audit_log(action);
CREATE INDEX IF NOT EXISTS idx_audit_log_category ON wallet_audit_log(action_category);
CREATE INDEX IF NOT EXISTS idx_audit_log_created ON wallet_audit_log(created_at);

-- LOOP Memory Intelligence for Payments
CREATE TABLE IF NOT EXISTS loop_payment_memory (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  
  -- Learned patterns
  preferred_amounts jsonb DEFAULT '[]',
  preferred_days jsonb DEFAULT '[]',
  preferred_destinations jsonb DEFAULT '[]',
  common_split_partners jsonb DEFAULT '[]',
  usual_split_ratios jsonb DEFAULT '{}',
  
  -- Anomaly baselines
  average_transaction_amount numeric(12,2),
  median_transaction_amount numeric(12,2),
  typical_agent_cut_percentage numeric(5,2),
  typical_collaborator_count int,
  
  -- Frequency patterns
  weekly_transaction_count numeric(5,2),
  monthly_transaction_volume numeric(12,2),
  peak_activity_days text[],
  peak_activity_hours int[],
  
  -- Confidence scores
  pattern_confidence numeric(5,2) DEFAULT 0,
  anomaly_threshold numeric(5,2) DEFAULT 2.0,
  
  -- Metadata
  last_analyzed_at timestamptz,
  analysis_window_days int DEFAULT 90,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_loop_payment_memory_user ON loop_payment_memory(user_id);

-- Enable RLS
ALTER TABLE smart_contract_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE escrow_smart_contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE smart_contract_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE kyc_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE fraud_checks ENABLE ROW LEVEL SECURITY;
ALTER TABLE chargeback_reserves ENABLE ROW LEVEL SECURITY;
ALTER TABLE crypto_address_allowlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE two_factor_auth_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE wallet_audit_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_payment_memory ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own KYC tier"
  ON kyc_tiers FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own fraud checks"
  ON fraud_checks FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own chargeback reserves"
  ON chargeback_reserves FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own crypto addresses"
  ON crypto_address_allowlist FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own 2FA logs"
  ON two_factor_auth_logs FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own audit logs"
  ON wallet_audit_log FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own LOOP memory"
  ON loop_payment_memory FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Triggers
CREATE TRIGGER update_smart_contract_templates_updated_at 
  BEFORE UPDATE ON smart_contract_templates
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_escrow_smart_contracts_updated_at 
  BEFORE UPDATE ON escrow_smart_contracts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_kyc_tiers_updated_at 
  BEFORE UPDATE ON kyc_tiers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_chargeback_reserves_updated_at 
  BEFORE UPDATE ON chargeback_reserves
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_crypto_address_allowlist_updated_at 
  BEFORE UPDATE ON crypto_address_allowlist
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_loop_payment_memory_updated_at 
  BEFORE UPDATE ON loop_payment_memory
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
