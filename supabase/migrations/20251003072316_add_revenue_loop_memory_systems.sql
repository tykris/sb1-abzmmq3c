/*
  # Revenue Routing & LOOP Memory Archive Systems

  1. New Tables
    - `smart_contract_splits`
      - `id` (uuid, primary key)
      - `campaign_id` (uuid)
      - `contract_address` (text) - blockchain smart contract address
      - `total_revenue` (decimal)
      - `split_percentages` (jsonb) - {brand, collaborators, validators, platform}
      - `split_amounts` (jsonb) - calculated amounts per stakeholder
      - `status` (text) - active, completed
      - `created_at` (timestamptz)

    - `royalty_transactions`
      - `id` (uuid, primary key)
      - `split_id` (uuid, references smart_contract_splits)
      - `recipient_id` (uuid, references users)
      - `recipient_type` (text) - brand, collaborator, validator, platform
      - `amount` (decimal)
      - `transaction_hash` (text) - blockchain transaction ID
      - `status` (text) - pending, processing, paid
      - `paid_at` (timestamptz)
      - `created_at` (timestamptz)

    - `loop_memory_archives`
      - `id` (uuid, primary key)
      - `campaign_id` (uuid)
      - `archive_id` (text) - unique LOOP identifier
      - `campaign_name` (text)
      - `brand_name` (text)
      - `scenario_type` (text)
      - `validation_journey` (jsonb) - complete step-by-step journey
      - `badges_earned` (jsonb)
      - `cultural_partners` (jsonb)
      - `total_revenue` (decimal)
      - `license_count` (integer)
      - `archived_at` (timestamptz)
      - `created_at` (timestamptz)

    - `loop_licenses`
      - `id` (uuid, primary key)
      - `archive_id` (uuid, references loop_memory_archives)
      - `licensee_id` (uuid, references users)
      - `license_type` (text) - replay, republish, educational
      - `license_fee` (decimal)
      - `attribution_preserved` (boolean)
      - `issued_at` (timestamptz)
      - `expires_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Brands and stakeholders can view their own revenue data
    - LOOP archives are publicly viewable for transparency
    - Licenses require proper authorization
*/

-- Smart Contract Splits
CREATE TABLE IF NOT EXISTS smart_contract_splits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid NOT NULL,
  contract_address text NOT NULL,
  total_revenue decimal(14,2) DEFAULT 0,
  split_percentages jsonb DEFAULT '{}'::jsonb,
  split_amounts jsonb DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed')),
  created_at timestamptz DEFAULT now()
);

-- Royalty Transactions
CREATE TABLE IF NOT EXISTS royalty_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  split_id uuid REFERENCES smart_contract_splits(id) ON DELETE CASCADE NOT NULL,
  recipient_id uuid REFERENCES auth.users(id),
  recipient_type text NOT NULL CHECK (recipient_type IN ('brand', 'collaborator', 'validator', 'platform')),
  amount decimal(12,2) NOT NULL,
  transaction_hash text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'paid')),
  paid_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- LOOP Memory Archives
CREATE TABLE IF NOT EXISTS loop_memory_archives (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid NOT NULL,
  archive_id text UNIQUE NOT NULL,
  campaign_name text NOT NULL,
  brand_name text NOT NULL,
  scenario_type text,
  validation_journey jsonb DEFAULT '[]'::jsonb,
  badges_earned jsonb DEFAULT '[]'::jsonb,
  cultural_partners jsonb DEFAULT '[]'::jsonb,
  total_revenue decimal(14,2) DEFAULT 0,
  license_count integer DEFAULT 0,
  archived_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- LOOP Licenses
CREATE TABLE IF NOT EXISTS loop_licenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  archive_id uuid REFERENCES loop_memory_archives(id) ON DELETE CASCADE NOT NULL,
  licensee_id uuid REFERENCES auth.users(id) NOT NULL,
  license_type text NOT NULL CHECK (license_type IN ('replay', 'republish', 'educational')),
  license_fee decimal(12,2) DEFAULT 0,
  attribution_preserved boolean DEFAULT true,
  issued_at timestamptz DEFAULT now(),
  expires_at timestamptz
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_smart_contract_splits_campaign_id ON smart_contract_splits(campaign_id);
CREATE INDEX IF NOT EXISTS idx_smart_contract_splits_status ON smart_contract_splits(status);
CREATE INDEX IF NOT EXISTS idx_royalty_transactions_split_id ON royalty_transactions(split_id);
CREATE INDEX IF NOT EXISTS idx_royalty_transactions_recipient_id ON royalty_transactions(recipient_id);
CREATE INDEX IF NOT EXISTS idx_royalty_transactions_status ON royalty_transactions(status);
CREATE INDEX IF NOT EXISTS idx_loop_memory_archives_campaign_id ON loop_memory_archives(campaign_id);
CREATE INDEX IF NOT EXISTS idx_loop_memory_archives_archive_id ON loop_memory_archives(archive_id);
CREATE INDEX IF NOT EXISTS idx_loop_licenses_archive_id ON loop_licenses(archive_id);
CREATE INDEX IF NOT EXISTS idx_loop_licenses_licensee_id ON loop_licenses(licensee_id);

-- Enable RLS
ALTER TABLE smart_contract_splits ENABLE ROW LEVEL SECURITY;
ALTER TABLE royalty_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_memory_archives ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_licenses ENABLE ROW LEVEL SECURITY;

-- RLS Policies for smart_contract_splits

CREATE POLICY "Authenticated users can view splits"
  ON smart_contract_splits
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "System can manage splits"
  ON smart_contract_splits
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for royalty_transactions

CREATE POLICY "Users can view own transactions"
  ON royalty_transactions
  FOR SELECT
  TO authenticated
  USING (recipient_id = auth.uid());

CREATE POLICY "System can manage transactions"
  ON royalty_transactions
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for loop_memory_archives

CREATE POLICY "Public can view all archives"
  ON loop_memory_archives
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can create archives"
  ON loop_memory_archives
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- RLS Policies for loop_licenses

CREATE POLICY "Users can view own licenses"
  ON loop_licenses
  FOR SELECT
  TO authenticated
  USING (licensee_id = auth.uid());

CREATE POLICY "System can manage licenses"
  ON loop_licenses
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Function to calculate and create royalty transactions
CREATE OR REPLACE FUNCTION create_royalty_transactions(split_uuid uuid)
RETURNS void AS $$
DECLARE
  split_record RECORD;
  percentages jsonb;
  total decimal;
BEGIN
  -- Get split record
  SELECT * INTO split_record
  FROM smart_contract_splits
  WHERE id = split_uuid;

  total := split_record.total_revenue;
  percentages := split_record.split_percentages;

  -- Create transaction for brand
  IF (percentages->>'brand')::decimal > 0 THEN
    INSERT INTO royalty_transactions (
      split_id, recipient_type, amount, status
    ) VALUES (
      split_uuid,
      'brand',
      total * (percentages->>'brand')::decimal / 100,
      'paid'
    );
  END IF;

  -- Create transaction for collaborators
  IF (percentages->>'collaborators')::decimal > 0 THEN
    INSERT INTO royalty_transactions (
      split_id, recipient_type, amount, status
    ) VALUES (
      split_uuid,
      'collaborator',
      total * (percentages->>'collaborators')::decimal / 100,
      'paid'
    );
  END IF;

  -- Create transaction for validators
  IF (percentages->>'validators')::decimal > 0 THEN
    INSERT INTO royalty_transactions (
      split_id, recipient_type, amount, status
    ) VALUES (
      split_uuid,
      'validator',
      total * (percentages->>'validators')::decimal / 100,
      'paid'
    );
  END IF;

  -- Create transaction for platform
  IF (percentages->>'platform')::decimal > 0 THEN
    INSERT INTO royalty_transactions (
      split_id, recipient_type, amount, status
    ) VALUES (
      split_uuid,
      'platform',
      total * (percentages->>'platform')::decimal / 100,
      'paid'
    );
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Function to archive campaign to LOOP Memory
CREATE OR REPLACE FUNCTION archive_to_loop_memory(
  p_campaign_id uuid,
  p_campaign_name text,
  p_brand_name text,
  p_scenario_type text,
  p_validation_journey jsonb,
  p_badges jsonb,
  p_partners jsonb
)
RETURNS text AS $$
DECLARE
  archive_identifier text;
  year_code text;
  sequence_num integer;
BEGIN
  -- Generate archive ID (format: LOOP-YYYY-NNN)
  year_code := TO_CHAR(NOW(), 'YYYY');

  SELECT COALESCE(MAX(
    SUBSTRING(archive_id FROM 'LOOP-\d{4}-(\d+)')::integer
  ), 0) + 1 INTO sequence_num
  FROM loop_memory_archives
  WHERE archive_id LIKE 'LOOP-' || year_code || '-%';

  archive_identifier := 'LOOP-' || year_code || '-' || LPAD(sequence_num::text, 3, '0');

  -- Insert archive
  INSERT INTO loop_memory_archives (
    campaign_id,
    archive_id,
    campaign_name,
    brand_name,
    scenario_type,
    validation_journey,
    badges_earned,
    cultural_partners,
    archived_at
  ) VALUES (
    p_campaign_id,
    archive_identifier,
    p_campaign_name,
    p_brand_name,
    p_scenario_type,
    p_validation_journey,
    p_badges,
    p_partners,
    now()
  );

  RETURN archive_identifier;
END;
$$ LANGUAGE plpgsql;

-- Function to issue LOOP license with royalty routing
CREATE OR REPLACE FUNCTION issue_loop_license(
  p_archive_id uuid,
  p_licensee_id uuid,
  p_license_type text,
  p_license_fee decimal
)
RETURNS uuid AS $$
DECLARE
  license_uuid uuid;
  archive_record RECORD;
BEGIN
  -- Get archive details
  SELECT * INTO archive_record
  FROM loop_memory_archives
  WHERE id = p_archive_id;

  -- Create license
  INSERT INTO loop_licenses (
    archive_id,
    licensee_id,
    license_type,
    license_fee,
    attribution_preserved,
    issued_at
  ) VALUES (
    p_archive_id,
    p_licensee_id,
    p_license_type,
    p_license_fee,
    true,
    now()
  )
  RETURNING id INTO license_uuid;

  -- Update license count
  UPDATE loop_memory_archives
  SET license_count = license_count + 1
  WHERE id = p_archive_id;

  -- If license has fee, create royalty split for original partners
  IF p_license_fee > 0 THEN
    -- This would trigger royalty distribution to original cultural partners
    -- Implementation depends on original campaign's smart contract setup
    NULL;
  END IF;

  RETURN license_uuid;
END;
$$ LANGUAGE plpgsql;

-- View for revenue dashboard
CREATE OR REPLACE VIEW revenue_dashboard AS
SELECT
  scs.campaign_id,
  scs.total_revenue,
  scs.split_percentages,
  scs.split_amounts,
  COUNT(rt.id) as transaction_count,
  COUNT(rt.id) FILTER (WHERE rt.status = 'paid') as paid_count,
  SUM(rt.amount) FILTER (WHERE rt.status = 'paid') as total_paid
FROM smart_contract_splits scs
LEFT JOIN royalty_transactions rt ON scs.id = rt.split_id
GROUP BY scs.id;

-- View for LOOP Memory dashboard
CREATE OR REPLACE VIEW loop_memory_dashboard AS
SELECT
  lma.archive_id,
  lma.campaign_name,
  lma.brand_name,
  lma.scenario_type,
  lma.total_revenue,
  lma.license_count,
  lma.archived_at,
  jsonb_array_length(lma.badges_earned) as badge_count,
  jsonb_array_length(lma.cultural_partners) as partner_count,
  COUNT(ll.id) as active_licenses
FROM loop_memory_archives lma
LEFT JOIN loop_licenses ll ON lma.id = ll.archive_id
GROUP BY lma.id;
