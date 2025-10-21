/*
  # Payout System Helper Functions
  
  1. generate_payout_request_number() - Auto-generate request numbers
  2. calculate_platform_fee() - Calculate 20% platform fee
  3. calculate_network_fees() - Calculate destination-specific fees
  4. requires_hold() - Determine if hold is needed
  5. update_updated_at_column() - Trigger for timestamps
*/

-- Function to auto-generate request numbers
CREATE OR REPLACE FUNCTION generate_payout_request_number()
RETURNS text
LANGUAGE plpgsql
AS $$
DECLARE
  new_number text;
BEGIN
  new_number := 'PAY-' || to_char(now(), 'YYYYMMDD') || '-' || lpad(floor(random() * 10000)::text, 4, '0');
  RETURN new_number;
END;
$$;

-- Function to calculate platform fee (20%)
CREATE OR REPLACE FUNCTION calculate_platform_fee(gross_amount numeric)
RETURNS numeric
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN ROUND(gross_amount * 0.20, 2);
END;
$$;

-- Function to calculate network fees based on destination
CREATE OR REPLACE FUNCTION calculate_network_fees(amount numeric, destination_type text)
RETURNS numeric
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN CASE destination_type
    WHEN 'card' THEN ROUND(amount * 0.015, 2)
    WHEN 'bank_au' THEN 0.50
    WHEN 'crypto' THEN ROUND(amount * 0.01, 2)
    WHEN 'paypal' THEN ROUND(amount * 0.029 + 0.30, 2)
    WHEN 'stripe' THEN ROUND(amount * 0.029 + 0.30, 2)
    WHEN 'fp_wallet' THEN 0
    ELSE 0
  END;
END;
$$;

-- Function to check if hold is required
CREATE OR REPLACE FUNCTION requires_hold(
  selected_sources text[],
  is_first_payout boolean,
  amount numeric
)
RETURNS boolean
LANGUAGE plpgsql
AS $$
BEGIN
  -- Hold for affiliate/resale sources (7-day chargeback window)
  IF 'affiliate' = ANY(selected_sources) OR 'resale' = ANY(selected_sources) THEN
    RETURN true;
  END IF;
  
  -- Hold for first payout (verification)
  IF is_first_payout THEN
    RETURN true;
  END IF;
  
  -- Hold for high-value transactions (over $5000)
  IF amount > 5000 THEN
    RETURN true;
  END IF;
  
  RETURN false;
END;
$$;

-- Trigger function to update updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply update triggers to all payout tables
DO $$
BEGIN
  -- payout_destinations
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'update_payout_destinations_updated_at'
  ) THEN
    CREATE TRIGGER update_payout_destinations_updated_at 
      BEFORE UPDATE ON payout_destinations
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;

  -- payout_requests
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'update_payout_requests_updated_at'
  ) THEN
    CREATE TRIGGER update_payout_requests_updated_at 
      BEFORE UPDATE ON payout_requests
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;

  -- payout_splits
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'update_payout_splits_updated_at'
  ) THEN
    CREATE TRIGGER update_payout_splits_updated_at 
      BEFORE UPDATE ON payout_splits
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;

  -- payout_transactions
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'update_payout_transactions_updated_at'
  ) THEN
    CREATE TRIGGER update_payout_transactions_updated_at 
      BEFORE UPDATE ON payout_transactions
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;

  -- payout_invoices
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'update_payout_invoices_updated_at'
  ) THEN
    CREATE TRIGGER update_payout_invoices_updated_at 
      BEFORE UPDATE ON payout_invoices
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;

  -- payout_hold_tracking
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'update_payout_hold_tracking_updated_at'
  ) THEN
    CREATE TRIGGER update_payout_hold_tracking_updated_at 
      BEFORE UPDATE ON payout_hold_tracking
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
END;
$$;
