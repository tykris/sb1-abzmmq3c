/*
  # Products Catalog System

  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `name` (text)
      - `brand` (text)
      - `price` (numeric)
      - `original_price` (numeric, nullable)
      - `category` (text)
      - `description` (text)
      - `image_url` (text)
      - `in_stock` (boolean)
      - `styles` (jsonb array)
      - `colors` (jsonb array)
      - `occasions` (jsonb array)
      - `metadata` (jsonb)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `product_recommendations`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key)
      - `product_id` (uuid, foreign key)
      - `match_score` (numeric)
      - `match_reasons` (jsonb array)
      - `taste_profile_id` (uuid, nullable)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Products are publicly readable
    - Recommendations are private to users

  3. Indexes
    - Index on category, brand, price for filtering
    - Index on user_id for recommendations
    - Full-text search on name and description
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  brand text NOT NULL,
  price numeric(10, 2) NOT NULL CHECK (price >= 0),
  original_price numeric(10, 2) CHECK (original_price >= price),
  category text NOT NULL,
  description text NOT NULL,
  image_url text,
  in_stock boolean DEFAULT true,
  styles jsonb DEFAULT '[]'::jsonb,
  colors jsonb DEFAULT '[]'::jsonb,
  occasions jsonb DEFAULT '[]'::jsonb,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS product_recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  match_score numeric(5, 2) NOT NULL CHECK (match_score >= 0 AND match_score <= 100),
  match_reasons jsonb DEFAULT '[]'::jsonb,
  taste_profile_id uuid,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, product_id, taste_profile_id)
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_recommendations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are publicly readable"
  ON products FOR SELECT
  TO PUBLIC
  USING (true);

CREATE POLICY "Users can view their own recommendations"
  ON product_recommendations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own recommendations"
  ON product_recommendations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);
CREATE INDEX IF NOT EXISTS idx_products_in_stock ON products(in_stock) WHERE in_stock = true;
CREATE INDEX IF NOT EXISTS idx_product_recommendations_user_id ON product_recommendations(user_id);
CREATE INDEX IF NOT EXISTS idx_product_recommendations_product_id ON product_recommendations(product_id);

CREATE OR REPLACE FUNCTION update_product_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_products_timestamp
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_product_timestamp();

INSERT INTO products (name, brand, price, original_price, category, description, image_url, in_stock, styles, colors, occasions) VALUES
  ('Premium Cotton Oxford Shirt', 'Everlane', 68.00, NULL, 'Tops', 'Classic button-down shirt in premium organic cotton. Tailored fit with clean lines.', 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c', true, '["Minimalist Contemporary", "Classic"]', '["White", "Blue", "Navy"]', '["Work", "Everyday Casual"]'),
  ('Slim Fit Raw Denim Jeans', 'Everlane', 89.00, NULL, 'Bottoms', 'Japanese selvedge denim with authentic indigo dye. Perfect fit that improves with age.', 'https://images.unsplash.com/photo-1542272604-787c3835535d', true, '["Urban Casual", "Classic"]', '["Indigo", "Black"]', '["Everyday Casual", "Social Outings"]'),
  ('Minimalist Leather Sneakers', 'Everlane', 120.00, NULL, 'Shoes', 'Clean white leather sneakers with subtle branding. Comfortable and versatile.', 'https://images.unsplash.com/photo-1549298916-b41d501d3772', true, '["Minimalist Contemporary", "Urban Casual"]', '["White", "Black"]', '["Everyday Casual", "Work", "Social Outings"]'),
  ('Cashmere Blend Sweater', 'COS', 125.00, 165.00, 'Tops', 'Luxurious cashmere blend in relaxed fit. Perfect layering piece for any season.', 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105', true, '["Minimalist Contemporary", "Classic"]', '["Grey", "Navy", "Black", "Beige"]', '["Work", "Social Outings", "Everyday Casual"]'),
  ('Structured Leather Tote', 'Uniqlo', 95.00, NULL, 'Accessories', 'Spacious leather tote with clean lines. Perfect for work or weekend.', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa', true, '["Minimalist Contemporary", "Urban Casual"]', '["Black", "Brown", "Navy"]', '["Work", "Everyday Casual"]'),
  ('Merino Wool Cardigan', 'Uniqlo', 79.00, 99.00, 'Tops', 'Soft merino wool in classic cardigan silhouette. Lightweight and breathable.', 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633', true, '["Classic", "Minimalist Contemporary"]', '["Navy", "Grey", "Beige"]', '["Work", "Everyday Casual"]'),
  ('Tailored Wool Trousers', 'COS', 135.00, NULL, 'Bottoms', 'Italian wool blend in modern tapered fit. Versatile dressy casual option.', 'https://images.unsplash.com/photo-1594633313593-bab3596b09e0', true, '["Classic", "Minimalist Contemporary"]', '["Black", "Navy", "Grey"]', '["Work", "Social Outings"]'),
  ('Classic Analog Watch', 'Everlane', 145.00, NULL, 'Accessories', 'Minimalist watch with sapphire crystal and Italian leather strap.', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30', true, '["Minimalist Contemporary", "Classic"]', '["Silver", "Gold", "Black"]', '["Work", "Social Outings", "Everyday Casual"]')
ON CONFLICT DO NOTHING;

CREATE OR REPLACE FUNCTION get_product_recommendations(
  p_user_id uuid,
  p_taste_profile_id uuid DEFAULT NULL,
  p_category text DEFAULT NULL,
  p_min_price numeric DEFAULT NULL,
  p_max_price numeric DEFAULT NULL,
  p_limit integer DEFAULT 20
)
RETURNS TABLE (
  product_id uuid,
  name text,
  brand text,
  price numeric,
  original_price numeric,
  category text,
  description text,
  image_url text,
  in_stock boolean,
  styles jsonb,
  colors jsonb,
  occasions jsonb,
  match_score numeric,
  match_reasons jsonb
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    p.id,
    p.name,
    p.brand,
    p.price,
    p.original_price,
    p.category,
    p.description,
    p.image_url,
    p.in_stock,
    p.styles,
    p.colors,
    p.occasions,
    COALESCE(pr.match_score, 50.0) as match_score,
    COALESCE(pr.match_reasons, '[]'::jsonb) as match_reasons
  FROM products p
  LEFT JOIN product_recommendations pr ON pr.product_id = p.id
    AND pr.user_id = p_user_id
    AND (p_taste_profile_id IS NULL OR pr.taste_profile_id = p_taste_profile_id)
  WHERE
    p.in_stock = true
    AND (p_category IS NULL OR p.category = p_category)
    AND (p_min_price IS NULL OR p.price >= p_min_price)
    AND (p_max_price IS NULL OR p.price <= p_max_price)
  ORDER BY
    COALESCE(pr.match_score, 50.0) DESC,
    p.created_at DESC
  LIMIT p_limit;
END;
$$ LANGUAGE plpgsql;
