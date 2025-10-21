/*
  # Minimal Risk, Compliance & Loop Memory for Invoices

  ## Summary
  Adds essential tables for invoice risk management:
  - KYC tiers for withdrawal limits
  - Fraud detection & risk scoring
  - Payout destinations with 2FA
  - Complete audit log
  - Loop Memory AI patterns

  ## Tables Created
  1. user_kyc_status - Withdrawal limits by tier
  2. invoice_fraud_checks - Risk scoring
  3. payout_destinations_verified - Crypto/bank allowlist
  4. invoice_audit_log - All state changes
  5. loop_invoice_patterns - AI suggestions
*/

-- KYC Tiers
CREATE TABLE IF NOT EXISTS user_kyc_status (
  user_id uuid PRIMARY KEY,
  kyc_tier text NOT NULL DEFAULT 'tier0' CHECK (kyc_tier IN ('tier0', 'tier1', 'tier2', 'tier3')),
  monthly_withdrawal_limit numeric(12,2) NOT NULL DEFAULT 0,
  current_month_withdrawn numeric(12,2) NOT NULL DEFAULT 0,
  month_reset_date date NOT NULL DEFAULT date_trunc('month', now() + interval '1 month'),
  identity_verified boolean DEFAULT false,
  address_verified boolean DEFAULT false,
  business_verified boolean DEFAULT false,
  verified_at timestamptz,
  verification_provider text,
  last_updated timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_user_kyc_tier ON user_kyc_status(kyc_tier);

-- Fraud Checks
CREATE TABLE IF NOT EXISTS invoice_fraud_checks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id text NOT NULL REFERENCES invoices(id),
  new_payer_device boolean DEFAULT false,
  amount_anomaly boolean DEFAULT false,
  amount_vs_baseline_ratio numeric(5,2),
  first_time_cross_border boolean DEFAULT false,
  velocity_anomaly boolean DEFAULT false,
  risk_score integer NOT NULL DEFAULT 0 CHECK (risk_score >= 0 AND risk_score <= 100),
  risk_level text NOT NULL DEFAULT 'low' CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
  requires_review boolean DEFAULT false,
  auto_hold boolean DEFAULT false,
  requires_2fa boolean DEFAULT false,
  reviewed boolean DEFAULT false,
  reviewed_by uuid,
  reviewed_at timestamptz,
  review_decision text CHECK (review_decision IN ('approved', 'rejected', 'escalated')),
  review_notes text,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_fraud_checks_invoice ON invoice_fraud_checks(invoice_id);
CREATE INDEX IF NOT EXISTS idx_fraud_checks_risk ON invoice_fraud_checks(risk_level, reviewed) WHERE NOT reviewed;

-- Verified Payout Destinations (crypto/bank)
CREATE TABLE IF NOT EXISTS payout_destinations_verified (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  destination_type text NOT NULL CHECK (destination_type IN ('crypto_wallet', 'bank_account', 'card')),
  destination_address text NOT NULL,
  destination_network text,
  destination_label text,
  verified boolean DEFAULT false,
  verification_method text,
  verified_at timestamptz,
  requires_2fa boolean DEFAULT false,
  last_used_at timestamptz,
  usage_count integer DEFAULT 0,
  active boolean DEFAULT true,
  suspended boolean DEFAULT false,
  suspension_reason text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, destination_address, destination_type)
);

CREATE INDEX IF NOT EXISTS idx_destinations_verified_user ON payout_destinations_verified(user_id, active);
CREATE INDEX IF NOT EXISTS idx_destinations_verified_type ON payout_destinations_verified(destination_type, verified);

-- Audit Log
CREATE TABLE IF NOT EXISTS invoice_audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type text NOT NULL CHECK (entity_type IN ('invoice', 'payout', 'split', 'reserve')),
  entity_id text NOT NULL,
  event_type text NOT NULL,
  old_state jsonb,
  new_state jsonb,
  changes jsonb,
  actor_user_id uuid,
  actor_type text DEFAULT 'user' CHECK (actor_type IN ('user', 'system', 'admin', 'webhook')),
  actor_ip text,
  actor_device text,
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_audit_entity ON invoice_audit_log(entity_type, entity_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_user ON invoice_audit_log(actor_user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_event ON invoice_audit_log(event_type, created_at DESC);

-- Loop Memory Patterns
CREATE TABLE IF NOT EXISTS loop_invoice_patterns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  pattern_type text NOT NULL CHECK (pattern_type IN ('frequent_payer', 'typical_memo', 'common_amount', 'usual_due_date', 'preferred_type')),
  payer_contact text,
  memo_template text,
  typical_amount numeric(12,2),
  typical_amount_range_min numeric(12,2),
  typical_amount_range_max numeric(12,2),
  typical_due_days integer,
  preferred_invoice_type text,
  occurrence_count integer DEFAULT 1,
  last_seen_at timestamptz DEFAULT now(),
  confidence_score numeric(3,2) DEFAULT 0.5,
  context_tags text[],
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_loop_patterns_user ON loop_invoice_patterns(user_id, pattern_type);
CREATE INDEX IF NOT EXISTS idx_loop_patterns_confidence ON loop_invoice_patterns(confidence_score DESC);

-- RLS
ALTER TABLE user_kyc_status ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_fraud_checks ENABLE ROW LEVEL SECURITY;
ALTER TABLE payout_destinations_verified ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_audit_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_invoice_patterns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own KYC status"
  ON user_kyc_status FOR SELECT TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can view fraud checks for own invoices"
  ON invoice_fraud_checks FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM invoices WHERE invoices.id = invoice_fraud_checks.invoice_id AND invoices.origin_user_id = auth.uid()));

CREATE POLICY "Users can manage own destinations"
  ON payout_destinations_verified FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view audit log for own entities"
  ON invoice_audit_log FOR SELECT TO authenticated
  USING (actor_user_id = auth.uid() OR EXISTS (SELECT 1 FROM invoices WHERE invoices.id = invoice_audit_log.entity_id AND invoices.origin_user_id = auth.uid()));

CREATE POLICY "Users can view own patterns"
  ON loop_invoice_patterns FOR SELECT TO authenticated
  USING (user_id = auth.uid());
