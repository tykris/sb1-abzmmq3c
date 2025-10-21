/*
  # Remote Invoice Checkout Integration & Enhanced Flow
  
  Two paths to invoice creation:
  A) Wallet → Send Invoice (general purpose)
  B) Checkout → Send to Friend/Clique+ (cart-based)
  
  Enhanced features:
  - Cart item embedding
  - Auto-release toggle
  - Payment method selection
  - Clique+ contact integration
  - Auto-reconcile on payment
*/

-- Update remote_invoices table with new fields
DO $$
BEGIN
  -- Source tracking
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'source_type'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN source_type text DEFAULT 'wallet' CHECK (
      source_type IN ('wallet', 'checkout', 'marketplace', 'storefront')
    );
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'source_id'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN source_id uuid;
  END IF;
  
  -- Cart/items
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'cart_items'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN cart_items jsonb DEFAULT '[]';
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'cart_summary'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN cart_summary text;
  END IF;
  
  -- Auto-release
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'auto_release'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN auto_release boolean DEFAULT true;
  END IF;
  
  -- Payment methods
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'allowed_payment_methods'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN allowed_payment_methods text[] DEFAULT ARRAY['card', 'bank', 'apple_pay', 'google_pay', 'wallet'];
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'payment_method_used'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN payment_method_used text;
  END IF;
  
  -- Due date
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'due_date'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN due_date timestamptz;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'due_preset'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN due_preset text CHECK (
      due_preset IN ('today', '3_days', '7_days', 'custom', null)
    );
  END IF;
  
  -- Clique+ contact
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'recipient_is_clique_member'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN recipient_is_clique_member boolean DEFAULT false;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'recipient_clique_id'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN recipient_clique_id uuid;
  END IF;
  
  -- Payment reconciliation
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'reconciled_at'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN reconciled_at timestamptz;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'reconciliation_status'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN reconciliation_status text DEFAULT 'pending' CHECK (
      reconciliation_status IN ('pending', 'processing', 'completed', 'failed', 'partial')
    );
  END IF;
  
  -- Notifications
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'notification_sent_at'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN notification_sent_at timestamptz;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'remote_invoices' AND column_name = 'notification_channels'
  ) THEN
    ALTER TABLE remote_invoices ADD COLUMN notification_channels text[] DEFAULT ARRAY['in_app'];
  END IF;
END $$;

-- Clique+ Contacts (for quick selection)
CREATE TABLE IF NOT EXISTS clique_contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  
  -- Contact details
  contact_user_id uuid,
  contact_handle text,
  contact_name text,
  contact_email text,
  contact_phone text,
  
  -- Relationship
  relationship_type text DEFAULT 'friend' CHECK (
    relationship_type IN ('friend', 'collaborator', 'vendor', 'client', 'family', 'other')
  ),
  has_active_contract boolean DEFAULT false,
  contract_id uuid REFERENCES clique_contracts(id),
  
  -- Frequency
  invoice_count int DEFAULT 0,
  last_invoice_sent_at timestamptz,
  total_invoiced_amount numeric(12,2) DEFAULT 0,
  
  -- Quick access
  is_favorite boolean DEFAULT false,
  is_frequent boolean DEFAULT false,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  
  UNIQUE(user_id, contact_user_id),
  UNIQUE(user_id, contact_handle)
);

CREATE INDEX IF NOT EXISTS idx_clique_contacts_user ON clique_contacts(user_id);
CREATE INDEX IF NOT EXISTS idx_clique_contacts_favorite ON clique_contacts(user_id, is_favorite) WHERE is_favorite = true;
CREATE INDEX IF NOT EXISTS idx_clique_contacts_frequent ON clique_contacts(user_id, is_frequent) WHERE is_frequent = true;

-- Invoice Payment Events (for notifications)
CREATE TABLE IF NOT EXISTS invoice_payment_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id uuid NOT NULL REFERENCES remote_invoices(id) ON DELETE CASCADE,
  
  -- Event type
  event_type text NOT NULL CHECK (
    event_type IN ('created', 'sent', 'viewed', 'payment_attempted', 'payment_succeeded', 'payment_failed', 'reconciled', 'expired', 'cancelled')
  ),
  event_data jsonb DEFAULT '{}',
  
  -- Notification
  notification_sent boolean DEFAULT false,
  notification_sent_at timestamptz,
  notification_channel text,
  
  -- Metadata
  triggered_by text DEFAULT 'system',
  ip_address inet,
  user_agent text,
  
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_invoice_payment_events_invoice ON invoice_payment_events(invoice_id);
CREATE INDEX IF NOT EXISTS idx_invoice_payment_events_type ON invoice_payment_events(event_type);
CREATE INDEX IF NOT EXISTS idx_invoice_payment_events_created ON invoice_payment_events(created_at);

-- Enable RLS
ALTER TABLE clique_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_payment_events ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can manage own contacts"
  ON clique_contacts FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view invoice events they're involved in"
  ON invoice_payment_events FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM remote_invoices ri
      WHERE ri.id = invoice_id
      AND (ri.sender_user_id = auth.uid() OR ri.recipient_user_id = auth.uid())
    )
  );

-- Triggers
CREATE TRIGGER update_clique_contacts_updated_at 
  BEFORE UPDATE ON clique_contacts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Helper function: Create invoice from checkout
CREATE OR REPLACE FUNCTION create_invoice_from_checkout(
  p_sender_user_id uuid,
  p_recipient_identifier text,
  p_cart_items jsonb,
  p_total_amount numeric,
  p_currency text,
  p_memo text DEFAULT NULL,
  p_due_preset text DEFAULT '3_days',
  p_split_config jsonb DEFAULT NULL,
  p_auto_release boolean DEFAULT true
)
RETURNS uuid
LANGUAGE plpgsql
AS $$
DECLARE
  invoice_id uuid;
  invoice_number text;
  payment_token text;
  due_date_calc timestamptz;
  cart_summary_text text;
BEGIN
  invoice_number := 'FP-' || to_char(now(), 'YYYYMMDD') || '-' || substring(gen_random_uuid()::text, 1, 8);
  payment_token := encode(gen_random_bytes(32), 'hex');
  
  -- Calculate due date
  CASE p_due_preset
    WHEN 'today' THEN due_date_calc := now() + interval '23 hours';
    WHEN '3_days' THEN due_date_calc := now() + interval '3 days';
    WHEN '7_days' THEN due_date_calc := now() + interval '7 days';
    ELSE due_date_calc := now() + interval '3 days';
  END CASE;
  
  -- Generate cart summary
  SELECT string_agg(
    (item->>'name')::text || ' x' || (item->>'quantity')::text,
    ', '
  ) INTO cart_summary_text
  FROM jsonb_array_elements(p_cart_items) item;
  
  -- Create invoice
  INSERT INTO remote_invoices (
    invoice_number,
    sender_user_id,
    recipient_identifier,
    amount,
    currency,
    memo,
    source_type,
    cart_items,
    cart_summary,
    due_date,
    due_preset,
    auto_release,
    payment_token,
    payment_link,
    payment_link_expires_at,
    status
  )
  VALUES (
    invoice_number,
    p_sender_user_id,
    p_recipient_identifier,
    p_total_amount,
    p_currency,
    COALESCE(p_memo, 'Checkout from FinePOSEY'),
    'checkout',
    p_cart_items,
    cart_summary_text,
    due_date_calc,
    p_due_preset,
    p_auto_release,
    payment_token,
    'https://fineposey.app/pay/' || payment_token,
    now() + interval '30 days',
    'draft'
  )
  RETURNING id INTO invoice_id;
  
  -- Create splits if provided
  IF p_split_config IS NOT NULL THEN
    INSERT INTO remote_invoice_splits (
      invoice_id,
      participant_user_id,
      participant_identifier,
      participant_role,
      split_method,
      share_percentage,
      calculated_amount,
      requires_acceptance,
      clique_contract_id
    )
    SELECT
      invoice_id,
      (split->>'participant_user_id')::uuid,
      split->>'participant_identifier',
      split->>'participant_role',
      COALESCE(split->>'split_method', 'percentage'),
      (split->>'share_percentage')::numeric,
      (p_total_amount * (split->>'share_percentage')::numeric / 100),
      COALESCE((split->>'requires_acceptance')::boolean, true),
      (split->>'clique_contract_id')::uuid
    FROM jsonb_array_elements(p_split_config) split;
  END IF;
  
  -- Log event
  INSERT INTO invoice_payment_events (
    invoice_id,
    event_type,
    event_data
  )
  VALUES (
    invoice_id,
    'created',
    jsonb_build_object('source', 'checkout', 'cart_items_count', jsonb_array_length(p_cart_items))
  );
  
  RETURN invoice_id;
END;
$$;

-- Helper function: Auto-reconcile payment
CREATE OR REPLACE FUNCTION auto_reconcile_invoice_payment(p_invoice_id uuid)
RETURNS void
LANGUAGE plpgsql
AS $$
DECLARE
  invoice_rec record;
  split_rec record;
  platform_share numeric;
  net_amount numeric;
BEGIN
  SELECT * INTO invoice_rec FROM remote_invoices WHERE id = p_invoice_id;
  
  IF invoice_rec.id IS NULL OR invoice_rec.status != 'paid' THEN
    RETURN;
  END IF;
  
  -- Calculate shares
  platform_share := invoice_rec.amount * 0.20; -- 20% platform
  net_amount := invoice_rec.amount - platform_share;
  
  -- Update invoice
  UPDATE remote_invoices
  SET 
    reconciliation_status = 'processing',
    updated_at = now()
  WHERE id = p_invoice_id;
  
  -- Process splits
  IF invoice_rec.enable_split THEN
    FOR split_rec IN 
      SELECT * FROM remote_invoice_splits 
      WHERE invoice_id = p_invoice_id
    LOOP
      IF NOT split_rec.requires_acceptance OR split_rec.acceptance_status = 'accepted' THEN
        -- Release to wallet immediately
        INSERT INTO wallet_ledger_entries (
          wallet_id,
          entry_type,
          amount_usd,
          currency,
          description,
          reference_id,
          reference_type,
          created_at
        )
        SELECT 
          w.id,
          'credit',
          split_rec.calculated_amount,
          invoice_rec.currency,
          'Payment from invoice ' || invoice_rec.invoice_number,
          p_invoice_id::text,
          'remote_invoice',
          now()
        FROM wallet_accounts w
        WHERE w.user_id = split_rec.participant_user_id;
        
        UPDATE wallet_accounts
        SET 
          available_balance_usd = available_balance_usd + split_rec.calculated_amount,
          updated_at = now()
        WHERE user_id = split_rec.participant_user_id;
        
        UPDATE remote_invoice_splits
        SET 
          paid_at = now(),
          paid_amount = split_rec.calculated_amount
        WHERE id = split_rec.id;
      ELSE
        -- Move to escrow
        INSERT INTO payout_escrow_holds (
          payout_request_id,
          split_id,
          held_user_id,
          held_amount,
          currency,
          hold_reason,
          hold_type,
          status
        )
        VALUES (
          p_invoice_id,
          split_rec.id,
          split_rec.participant_user_id,
          split_rec.calculated_amount,
          invoice_rec.currency,
          'Awaiting split acceptance',
          'acceptance_pending',
          'held'
        );
      END IF;
    END LOOP;
  ELSE
    -- No splits, credit full net amount to sender
    INSERT INTO wallet_ledger_entries (
      wallet_id,
      entry_type,
      amount_usd,
      currency,
      description,
      reference_id,
      reference_type,
      created_at
    )
    SELECT 
      w.id,
      'credit',
      net_amount,
      invoice_rec.currency,
      'Payment received from invoice ' || invoice_rec.invoice_number,
      p_invoice_id::text,
      'remote_invoice',
      now()
    FROM wallet_accounts w
    WHERE w.user_id = invoice_rec.sender_user_id;
    
    UPDATE wallet_accounts
    SET 
      available_balance_usd = available_balance_usd + net_amount,
      updated_at = now()
    WHERE user_id = invoice_rec.sender_user_id;
  END IF;
  
  -- Mark reconciled
  UPDATE remote_invoices
  SET 
    reconciliation_status = 'completed',
    reconciled_at = now(),
    status = 'settled',
    updated_at = now()
  WHERE id = p_invoice_id;
  
  -- Log event
  INSERT INTO invoice_payment_events (
    invoice_id,
    event_type,
    event_data
  )
  VALUES (
    p_invoice_id,
    'reconciled',
    jsonb_build_object('net_amount', net_amount, 'platform_share', platform_share)
  );
END;
$$;

-- Helper function: Get Clique+ contacts for autocomplete
CREATE OR REPLACE FUNCTION get_clique_contacts(
  p_user_id uuid,
  p_search_term text DEFAULT NULL,
  p_limit int DEFAULT 10
)
RETURNS TABLE(
  contact_id uuid,
  contact_handle text,
  contact_name text,
  has_contract boolean,
  is_favorite boolean,
  is_frequent boolean,
  last_invoice_date timestamptz
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    cc.id,
    cc.contact_handle,
    cc.contact_name,
    cc.has_active_contract,
    cc.is_favorite,
    cc.is_frequent,
    cc.last_invoice_sent_at
  FROM clique_contacts cc
  WHERE cc.user_id = p_user_id
  AND (
    p_search_term IS NULL OR
    cc.contact_handle ILIKE '%' || p_search_term || '%' OR
    cc.contact_name ILIKE '%' || p_search_term || '%'
  )
  ORDER BY 
    cc.is_favorite DESC,
    cc.is_frequent DESC,
    cc.last_invoice_sent_at DESC NULLS LAST
  LIMIT p_limit;
END;
$$;
