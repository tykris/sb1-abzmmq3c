/*
  # Payment Splits and Invoices System

  1. New Tables
    - `payment_split_requests`
      - `id` (uuid, primary key)
      - `requester_user_id` (text) - User who created the split
      - `total_amount_usd` (decimal)
      - `purpose` (text)
      - `split_method` (text) - equal, percentage, custom
      - `status` (text) - pending, partially_paid, completed, cancelled
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `split_request_recipients`
      - `id` (uuid, primary key)
      - `split_request_id` (uuid, foreign key)
      - `recipient_user_id` (text)
      - `recipient_name` (text)
      - `amount_usd` (decimal)
      - `percentage` (decimal)
      - `status` (text) - pending, accepted, declined, paid
      - `paid_at` (timestamptz)
      - `created_at` (timestamptz)

    - `payment_invoices`
      - `id` (uuid, primary key)
      - `invoice_number` (text, unique)
      - `sender_user_id` (text)
      - `recipient_user_id` (text)
      - `total_amount_usd` (decimal)
      - `message` (text)
      - `due_date` (timestamptz)
      - `status` (text) - pending, viewed, paid, expired, cancelled
      - `payment_link` (text)
      - `paid_at` (timestamptz)
      - `payment_transaction_id` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `invoice_items`
      - `id` (uuid, primary key)
      - `invoice_id` (uuid, foreign key)
      - `item_name` (text)
      - `item_description` (text)
      - `quantity` (integer)
      - `unit_price_usd` (decimal)
      - `total_price_usd` (decimal)
      - `product_id` (text)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their splits and invoices
*/

-- Payment Split Requests Table
CREATE TABLE IF NOT EXISTS payment_split_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_user_id text NOT NULL,
  total_amount_usd decimal(12,2) NOT NULL,
  purpose text NOT NULL,
  split_method text NOT NULL CHECK (split_method IN ('equal', 'percentage', 'custom')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'partially_paid', 'completed', 'cancelled')),
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE payment_split_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own split requests"
  ON payment_split_requests FOR SELECT
  TO authenticated
  USING (auth.uid()::text = requester_user_id);

CREATE POLICY "Users can create split requests"
  ON payment_split_requests FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid()::text = requester_user_id);

CREATE POLICY "Users can update their own split requests"
  ON payment_split_requests FOR UPDATE
  TO authenticated
  USING (auth.uid()::text = requester_user_id)
  WITH CHECK (auth.uid()::text = requester_user_id);

-- Split Request Recipients Table
CREATE TABLE IF NOT EXISTS split_request_recipients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  split_request_id uuid NOT NULL REFERENCES payment_split_requests(id) ON DELETE CASCADE,
  recipient_user_id text NOT NULL,
  recipient_name text NOT NULL,
  recipient_handle text,
  amount_usd decimal(12,2) NOT NULL,
  percentage decimal(5,2),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'paid')),
  response_message text,
  paid_at timestamptz,
  payment_transaction_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE split_request_recipients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view splits they're involved in"
  ON split_request_recipients FOR SELECT
  TO authenticated
  USING (
    auth.uid()::text = recipient_user_id OR
    EXISTS (
      SELECT 1 FROM payment_split_requests
      WHERE id = split_request_recipients.split_request_id
      AND requester_user_id = auth.uid()::text
    )
  );

CREATE POLICY "Users can respond to their split requests"
  ON split_request_recipients FOR UPDATE
  TO authenticated
  USING (auth.uid()::text = recipient_user_id)
  WITH CHECK (auth.uid()::text = recipient_user_id);

CREATE POLICY "Requesters can create recipients"
  ON split_request_recipients FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM payment_split_requests
      WHERE id = split_request_recipients.split_request_id
      AND requester_user_id = auth.uid()::text
    )
  );

-- Payment Invoices Table
CREATE TABLE IF NOT EXISTS payment_invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number text UNIQUE NOT NULL,
  sender_user_id text NOT NULL,
  sender_name text NOT NULL,
  recipient_user_id text NOT NULL,
  recipient_name text NOT NULL,
  total_amount_usd decimal(12,2) NOT NULL,
  message text,
  due_date timestamptz,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'viewed', 'paid', 'expired', 'cancelled')),
  payment_link text,
  payment_method text,
  paid_at timestamptz,
  payment_transaction_id text,
  viewed_at timestamptz,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE payment_invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their invoices"
  ON payment_invoices FOR SELECT
  TO authenticated
  USING (
    auth.uid()::text = sender_user_id OR
    auth.uid()::text = recipient_user_id
  );

CREATE POLICY "Users can create invoices"
  ON payment_invoices FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid()::text = sender_user_id);

CREATE POLICY "Users can update their sent invoices"
  ON payment_invoices FOR UPDATE
  TO authenticated
  USING (auth.uid()::text = sender_user_id)
  WITH CHECK (auth.uid()::text = sender_user_id);

CREATE POLICY "Recipients can update received invoices"
  ON payment_invoices FOR UPDATE
  TO authenticated
  USING (auth.uid()::text = recipient_user_id)
  WITH CHECK (auth.uid()::text = recipient_user_id);

-- Invoice Items Table
CREATE TABLE IF NOT EXISTS invoice_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id uuid NOT NULL REFERENCES payment_invoices(id) ON DELETE CASCADE,
  item_name text NOT NULL,
  item_description text,
  quantity integer NOT NULL DEFAULT 1,
  unit_price_usd decimal(12,2) NOT NULL,
  total_price_usd decimal(12,2) NOT NULL,
  product_id text,
  image_url text,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE invoice_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view items for their invoices"
  ON invoice_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM payment_invoices
      WHERE id = invoice_items.invoice_id
      AND (sender_user_id = auth.uid()::text OR recipient_user_id = auth.uid()::text)
    )
  );

CREATE POLICY "Senders can create invoice items"
  ON invoice_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM payment_invoices
      WHERE id = invoice_items.invoice_id
      AND sender_user_id = auth.uid()::text
    )
  );

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_split_requests_requester ON payment_split_requests(requester_user_id);
CREATE INDEX IF NOT EXISTS idx_split_requests_status ON payment_split_requests(status);
CREATE INDEX IF NOT EXISTS idx_split_recipients_user ON split_request_recipients(recipient_user_id);
CREATE INDEX IF NOT EXISTS idx_split_recipients_request ON split_request_recipients(split_request_id);
CREATE INDEX IF NOT EXISTS idx_invoices_sender ON payment_invoices(sender_user_id);
CREATE INDEX IF NOT EXISTS idx_invoices_recipient ON payment_invoices(recipient_user_id);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON payment_invoices(status);
CREATE INDEX IF NOT EXISTS idx_invoices_number ON payment_invoices(invoice_number);
CREATE INDEX IF NOT EXISTS idx_invoice_items_invoice ON invoice_items(invoice_id);

-- Function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
DROP TRIGGER IF EXISTS update_split_requests_updated_at ON payment_split_requests;
CREATE TRIGGER update_split_requests_updated_at
  BEFORE UPDATE ON payment_split_requests
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_split_recipients_updated_at ON split_request_recipients;
CREATE TRIGGER update_split_recipients_updated_at
  BEFORE UPDATE ON split_request_recipients
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_invoices_updated_at ON payment_invoices;
CREATE TRIGGER update_invoices_updated_at
  BEFORE UPDATE ON payment_invoices
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
