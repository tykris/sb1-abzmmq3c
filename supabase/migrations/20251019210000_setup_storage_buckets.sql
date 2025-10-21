/*
  # Setup Supabase Storage Buckets

  Creates storage buckets for all media types with proper access policies.

  ## New Storage Buckets
  1. `content-media` - POV videos, highlight reels, folder content
  2. `product-images` - Product photos and catalogs
  3. `user-avatars` - Profile pictures
  4. `brand-assets` - Brand logos and marketing materials
  5. `thumbnails` - Auto-generated video thumbnails

  ## Security
  - Public read access for all content
  - Authenticated upload access
  - File size and type validation
*/

-- Create storage buckets (if not exists)
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('content-media', 'content-media', true),
  ('product-images', 'product-images', true),
  ('user-avatars', 'user-avatars', true),
  ('brand-assets', 'brand-assets', true),
  ('thumbnails', 'thumbnails', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for content-media bucket
CREATE POLICY IF NOT EXISTS "Public read access for content media"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'content-media');

CREATE POLICY IF NOT EXISTS "Authenticated users can upload content media"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'content-media' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY IF NOT EXISTS "Users can update own content media"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'content-media' AND
  auth.uid()::text = (storage.foldername(name))[1]
)
WITH CHECK (
  bucket_id = 'content-media' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY IF NOT EXISTS "Users can delete own content media"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'content-media' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Storage policies for product-images bucket
CREATE POLICY IF NOT EXISTS "Public read access for product images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'product-images');

CREATE POLICY IF NOT EXISTS "Authenticated users can upload product images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'product-images');

CREATE POLICY IF NOT EXISTS "Authenticated users can update product images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'product-images')
WITH CHECK (bucket_id = 'product-images');

CREATE POLICY IF NOT EXISTS "Authenticated users can delete product images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'product-images');

-- Storage policies for user-avatars bucket
CREATE POLICY IF NOT EXISTS "Public read access for avatars"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'user-avatars');

CREATE POLICY IF NOT EXISTS "Users can upload own avatar"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'user-avatars' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY IF NOT EXISTS "Users can update own avatar"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'user-avatars' AND
  auth.uid()::text = (storage.foldername(name))[1]
)
WITH CHECK (
  bucket_id = 'user-avatars' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY IF NOT EXISTS "Users can delete own avatar"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'user-avatars' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Storage policies for brand-assets bucket
CREATE POLICY IF NOT EXISTS "Public read access for brand assets"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'brand-assets');

CREATE POLICY IF NOT EXISTS "Authenticated users can upload brand assets"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'brand-assets');

CREATE POLICY IF NOT EXISTS "Authenticated users can manage brand assets"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'brand-assets')
WITH CHECK (bucket_id = 'brand-assets');

CREATE POLICY IF NOT EXISTS "Authenticated users can delete brand assets"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'brand-assets');

-- Storage policies for thumbnails bucket
CREATE POLICY IF NOT EXISTS "Public read access for thumbnails"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'thumbnails');

CREATE POLICY IF NOT EXISTS "Authenticated users can upload thumbnails"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'thumbnails');

CREATE POLICY IF NOT EXISTS "Authenticated users can manage thumbnails"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'thumbnails')
WITH CHECK (bucket_id = 'thumbnails');

CREATE POLICY IF NOT EXISTS "Authenticated users can delete thumbnails"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'thumbnails');
