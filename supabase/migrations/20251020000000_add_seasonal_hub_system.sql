/*
  # Seasonal Hub System

  ## Overview
  Creates a complete seasonal shopping system with themed collections, personalization,
  budget filtering, and co-shopping capabilities.

  ## New Tables

  ### `seasonal_collections`
  - `id` (uuid, primary key) - Unique collection identifier
  - `name` (text) - Collection name (e.g., "Vacation Season", "Wedding Week")
  - `slug` (text, unique) - URL-friendly identifier
  - `description` (text) - Collection description
  - `theme_color` (text) - Hex color for theme
  - `icon` (text) - Icon identifier
  - `start_date` (date) - When collection becomes active
  - `end_date` (date) - When collection expires
  - `is_active` (boolean) - Whether collection is currently active
  - `image_url` (text) - Hero image for collection
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `seasonal_products`
  - `id` (uuid, primary key) - Unique product identifier
  - `collection_id` (uuid, foreign key) - References seasonal_collections
  - `name` (text) - Product name
  - `description` (text) - Product description
  - `price` (decimal) - Product price
  - `category` (text) - Product category
  - `image_url` (text) - Product image
  - `tags` (text[]) - Searchable tags
  - `stock_quantity` (integer) - Available stock
  - `vendor_id` (uuid) - References users (vendor)
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `seasonal_personalization`
  - `id` (uuid, primary key) - Unique personalization record
  - `user_id` (uuid, foreign key) - References users
  - `collection_id` (uuid, foreign key) - References seasonal_collections
  - `who_filter` (text) - Who is shopping for (self, partner, family, etc.)
  - `date_filter` (text) - Date preference (asap, next_week, next_month, etc.)
  - `vibe_filter` (text) - Style vibe (luxury, casual, trendy, classic, etc.)
  - `budget_min` (decimal) - Minimum budget
  - `budget_max` (decimal) - Maximum budget
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `seasonal_co_shopping_sessions`
  - `id` (uuid, primary key) - Unique session identifier
  - `collection_id` (uuid, foreign key) - References seasonal_collections
  - `host_user_id` (uuid, foreign key) - User who created session
  - `session_code` (text, unique) - 6-digit join code
  - `is_active` (boolean) - Whether session is active
  - `expires_at` (timestamptz) - Session expiration
  - `created_at` (timestamptz) - Creation timestamp

  ### `seasonal_co_shopping_participants`
  - `id` (uuid, primary key) - Unique participant record
  - `session_id` (uuid, foreign key) - References seasonal_co_shopping_sessions
  - `user_id` (uuid, foreign key) - References users
  - `joined_at` (timestamptz) - When participant joined
  - `last_active_at` (timestamptz) - Last activity timestamp

  ## Security
  - Enable RLS on all tables
  - Users can view active seasonal collections
  - Users can manage their own personalization preferences
  - Users can create and join co-shopping sessions
  - Vendors can manage their seasonal products
*/

-- Create seasonal_collections table
CREATE TABLE IF NOT EXISTS seasonal_collections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  theme_color text DEFAULT '#FF69B4',
  icon text DEFAULT 'Sparkles',
  start_date date,
  end_date date,
  is_active boolean DEFAULT true,
  image_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create seasonal_products table
CREATE TABLE IF NOT EXISTS seasonal_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  price decimal(10, 2) NOT NULL,
  category text NOT NULL,
  image_url text,
  tags text[] DEFAULT '{}',
  stock_quantity integer DEFAULT 0,
  vendor_id uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create seasonal_personalization table
CREATE TABLE IF NOT EXISTS seasonal_personalization (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  who_filter text,
  date_filter text,
  vibe_filter text,
  budget_min decimal(10, 2),
  budget_max decimal(10, 2),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, collection_id)
);

-- Create seasonal_co_shopping_sessions table
CREATE TABLE IF NOT EXISTS seasonal_co_shopping_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid REFERENCES seasonal_collections(id) ON DELETE CASCADE,
  host_user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  session_code text UNIQUE NOT NULL,
  is_active boolean DEFAULT true,
  expires_at timestamptz DEFAULT (now() + interval '24 hours'),
  created_at timestamptz DEFAULT now()
);

-- Create seasonal_co_shopping_participants table
CREATE TABLE IF NOT EXISTS seasonal_co_shopping_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES seasonal_co_shopping_sessions(id) ON DELETE CASCADE,
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  joined_at timestamptz DEFAULT now(),
  last_active_at timestamptz DEFAULT now(),
  UNIQUE(session_id, user_id)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_seasonal_products_collection ON seasonal_products(collection_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_products_vendor ON seasonal_products(vendor_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_products_price ON seasonal_products(price);
CREATE INDEX IF NOT EXISTS idx_seasonal_personalization_user ON seasonal_personalization(user_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_sessions_code ON seasonal_co_shopping_sessions(session_code);
CREATE INDEX IF NOT EXISTS idx_seasonal_participants_session ON seasonal_co_shopping_participants(session_id);

-- Enable Row Level Security
ALTER TABLE seasonal_collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE seasonal_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE seasonal_personalization ENABLE ROW LEVEL SECURITY;
ALTER TABLE seasonal_co_shopping_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE seasonal_co_shopping_participants ENABLE ROW LEVEL SECURITY;

-- RLS Policies for seasonal_collections
CREATE POLICY "Anyone can view active seasonal collections"
  ON seasonal_collections FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins can manage seasonal collections"
  ON seasonal_collections FOR ALL
  TO authenticated
  USING (auth.uid() IN (SELECT id FROM users WHERE role = 'admin'))
  WITH CHECK (auth.uid() IN (SELECT id FROM users WHERE role = 'admin'));

-- RLS Policies for seasonal_products
CREATE POLICY "Anyone can view seasonal products"
  ON seasonal_products FOR SELECT
  USING (true);

CREATE POLICY "Vendors can insert their own products"
  ON seasonal_products FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = vendor_id);

CREATE POLICY "Vendors can update their own products"
  ON seasonal_products FOR UPDATE
  TO authenticated
  USING (auth.uid() = vendor_id)
  WITH CHECK (auth.uid() = vendor_id);

CREATE POLICY "Vendors can delete their own products"
  ON seasonal_products FOR DELETE
  TO authenticated
  USING (auth.uid() = vendor_id);

-- RLS Policies for seasonal_personalization
CREATE POLICY "Users can view their own personalization"
  ON seasonal_personalization FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own personalization"
  ON seasonal_personalization FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own personalization"
  ON seasonal_personalization FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own personalization"
  ON seasonal_personalization FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for seasonal_co_shopping_sessions
CREATE POLICY "Users can view sessions they're part of"
  ON seasonal_co_shopping_sessions FOR SELECT
  TO authenticated
  USING (
    auth.uid() = host_user_id OR
    EXISTS (
      SELECT 1 FROM seasonal_co_shopping_participants
      WHERE session_id = seasonal_co_shopping_sessions.id
      AND user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create their own sessions"
  ON seasonal_co_shopping_sessions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = host_user_id);

CREATE POLICY "Hosts can update their own sessions"
  ON seasonal_co_shopping_sessions FOR UPDATE
  TO authenticated
  USING (auth.uid() = host_user_id)
  WITH CHECK (auth.uid() = host_user_id);

CREATE POLICY "Hosts can delete their own sessions"
  ON seasonal_co_shopping_sessions FOR DELETE
  TO authenticated
  USING (auth.uid() = host_user_id);

-- RLS Policies for seasonal_co_shopping_participants
CREATE POLICY "Users can view participants in their sessions"
  ON seasonal_co_shopping_participants FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM seasonal_co_shopping_sessions
      WHERE id = session_id
      AND (host_user_id = auth.uid() OR id IN (
        SELECT session_id FROM seasonal_co_shopping_participants WHERE user_id = auth.uid()
      ))
    )
  );

CREATE POLICY "Users can join sessions"
  ON seasonal_co_shopping_participants FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can leave sessions"
  ON seasonal_co_shopping_participants FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Function to generate unique session codes
CREATE OR REPLACE FUNCTION generate_session_code()
RETURNS text AS $$
DECLARE
  code text;
  exists boolean;
BEGIN
  LOOP
    code := LPAD(FLOOR(RANDOM() * 1000000)::text, 6, '0');
    SELECT EXISTS(SELECT 1 FROM seasonal_co_shopping_sessions WHERE session_code = code) INTO exists;
    EXIT WHEN NOT exists;
  END LOOP;
  RETURN code;
END;
$$ LANGUAGE plpgsql;

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_seasonal_collections_updated_at
  BEFORE UPDATE ON seasonal_collections
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_seasonal_products_updated_at
  BEFORE UPDATE ON seasonal_products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_seasonal_personalization_updated_at
  BEFORE UPDATE ON seasonal_personalization
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
