/*
  # Shopping Mall Database System

  1. New Tables
    - `products`
      - Product catalog with brand, pricing, inventory
      - Supports variants (size, color)
      - Clone integration ready
    
    - `brands`
      - Brand directory with verification status
      - Brand profiles and metadata
    
    - `product_variants`
      - Size and color options per product
      - Stock levels per variant
      - Pricing overrides
    
    - `cart_items`
      - User shopping carts
      - Quantity and variant tracking
      - Session persistence
    
    - `orders`
      - Order history and tracking
      - Payment and shipping status
      - Clone attribution
    
    - `order_items`
      - Individual items per order
      - Variant and pricing snapshot
      - Attribution tracking

  2. Security
    - Enable RLS on all tables
    - Users can view published products
    - Users can manage own cart
    - Users can view own orders
    - Brands can manage own products

  3. Indexes
    - Product search and filtering
    - Brand lookups
    - Cart retrieval
    - Order history queries
*/

-- Brands table
CREATE TABLE IF NOT EXISTS brands (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  logo_url text,
  website_url text,
  verified boolean DEFAULT false,
  tier text CHECK (tier IN ('luxury', 'premium', 'mid_tier', 'indie')) DEFAULT 'mid_tier',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid REFERENCES brands(id) ON DELETE CASCADE,
  name text NOT NULL,
  slug text NOT NULL,
  description text,
  category text NOT NULL,
  subcategory text,
  base_price numeric(10,2) NOT NULL,
  currency text DEFAULT 'USD',
  images jsonb DEFAULT '[]'::jsonb,
  features jsonb DEFAULT '[]'::jsonb,
  is_cloneable boolean DEFAULT true,
  clone_type text CHECK (clone_type IN ('product', 'resale', 'affiliate', 'service', 'experience')),
  stock_level integer DEFAULT 0,
  is_published boolean DEFAULT false,
  rating numeric(3,2),
  review_count integer DEFAULT 0,
  creator_notes text,
  shipping_info text,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(brand_id, slug)
);

-- Product variants (sizes, colors)
CREATE TABLE IF NOT EXISTS product_variants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  size text,
  color text,
  color_hex text,
  image_url text,
  stock_level integer DEFAULT 0,
  price_adjustment numeric(10,2) DEFAULT 0,
  sku text UNIQUE,
  is_available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Shopping carts
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  variant_id uuid REFERENCES product_variants(id) ON DELETE SET NULL,
  quantity integer NOT NULL DEFAULT 1,
  added_at timestamptz DEFAULT now(),
  UNIQUE(user_id, product_id, variant_id)
);

-- Orders
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  order_number text UNIQUE NOT NULL,
  status text CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')) DEFAULT 'pending',
  payment_status text CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')) DEFAULT 'pending',
  payment_method text,
  subtotal numeric(10,2) NOT NULL,
  tax numeric(10,2) DEFAULT 0,
  shipping numeric(10,2) DEFAULT 0,
  total numeric(10,2) NOT NULL,
  currency text DEFAULT 'USD',
  shipping_address jsonb,
  tracking_number text,
  clone_source_id uuid,
  attribution jsonb,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Order items
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  variant_id uuid REFERENCES product_variants(id) ON DELETE SET NULL,
  product_snapshot jsonb NOT NULL,
  quantity integer NOT NULL,
  unit_price numeric(10,2) NOT NULL,
  subtotal numeric(10,2) NOT NULL,
  clone_attribution jsonb,
  created_at timestamptz DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand_id);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_published ON products(is_published);
CREATE INDEX IF NOT EXISTS idx_product_variants_product ON product_variants(product_id);
CREATE INDEX IF NOT EXISTS idx_cart_items_user ON cart_items(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);

-- Enable RLS
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Brands: Public read, brand owners can update
CREATE POLICY "Brands are viewable by everyone"
  ON brands FOR SELECT
  TO authenticated
  USING (true);

-- Products: Public read for published products
CREATE POLICY "Published products are viewable by everyone"
  ON products FOR SELECT
  TO authenticated
  USING (is_published = true);

-- Product variants: Public read for available variants
CREATE POLICY "Product variants are viewable by everyone"
  ON product_variants FOR SELECT
  TO authenticated
  USING (is_available = true);

-- Cart items: Users can manage their own cart
CREATE POLICY "Users can view own cart"
  ON cart_items FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert to own cart"
  ON cart_items FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own cart"
  ON cart_items FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete from own cart"
  ON cart_items FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Orders: Users can view own orders
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Order items: Users can view items from own orders
CREATE POLICY "Users can view own order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

-- Function to generate order numbers
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS text
LANGUAGE plpgsql
AS $$
DECLARE
  new_number text;
  counter integer;
BEGIN
  counter := (SELECT COUNT(*) FROM orders) + 1;
  new_number := 'ORD-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(counter::text, 6, '0');
  RETURN new_number;
END;
$$;

-- Trigger to auto-generate order numbers
CREATE OR REPLACE FUNCTION set_order_number()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.order_number IS NULL THEN
    NEW.order_number := generate_order_number();
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trigger_set_order_number
  BEFORE INSERT ON orders
  FOR EACH ROW
  EXECUTE FUNCTION set_order_number();

-- Seed some brands
INSERT INTO brands (name, slug, description, verified, tier) VALUES
  ('Nike', 'nike', 'Global athletic footwear and apparel brand', true, 'premium'),
  ('Prada', 'prada', 'Italian luxury fashion house', true, 'luxury'),
  ('Zara', 'zara', 'Spanish fast fashion retailer', true, 'mid_tier'),
  ('Glossier', 'glossier', 'Beauty and skincare brand', true, 'premium'),
  ('Patagonia', 'patagonia', 'Outdoor clothing and gear', true, 'premium')
ON CONFLICT (slug) DO NOTHING;

-- Seed some products
INSERT INTO products (brand_id, name, slug, description, category, base_price, images, stock_level, is_published, rating, review_count, creator_notes) 
SELECT 
  b.id,
  'Classic White Sneakers',
  'classic-white-sneakers',
  'Timeless white leather sneakers perfect for any occasion',
  'Fashion',
  120.00,
  '["https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg"]'::jsonb,
  50,
  true,
  4.8,
  342,
  'My go-to sneakers for everyday wear. Incredibly comfortable and versatile.'
FROM brands b WHERE b.slug = 'nike'
ON CONFLICT (brand_id, slug) DO NOTHING;

INSERT INTO products (brand_id, name, slug, description, category, base_price, images, stock_level, is_published, rating, review_count)
SELECT 
  b.id,
  'Leather Crossbody Bag',
  'leather-crossbody-bag',
  'Elegant Italian leather crossbody bag with gold hardware',
  'Fashion',
  890.00,
  '["https://images.pexels.com/photos/904350/pexels-photo-904350.jpeg"]'::jsonb,
  15,
  true,
  4.9,
  127
FROM brands b WHERE b.slug = 'prada'
ON CONFLICT (brand_id, slug) DO NOTHING;

INSERT INTO products (brand_id, name, slug, description, category, base_price, images, stock_level, is_published, rating, review_count)
SELECT 
  b.id,
  'Linen Blazer',
  'linen-blazer',
  'Lightweight linen blazer in neutral tones',
  'Fashion',
  79.99,
  '["https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg"]'::jsonb,
  100,
  true,
  4.5,
  89
FROM brands b WHERE b.slug = 'zara'
ON CONFLICT (brand_id, slug) DO NOTHING;
