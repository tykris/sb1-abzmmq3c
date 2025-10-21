import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface Product {
  id: string;
  brand_id?: string | null;
  name: string;
  slug: string;
  description: string | null;
  category: string;
  subcategory: string | null;
  base_price: number;
  currency: string | null;
  images: { primary?: string; gallery?: string[] } | null;
  features: { brand?: string; [key: string]: any } | null;
  is_cloneable: boolean | null;
  clone_type: string | null;
  stock_level: number | null;
  is_published: boolean | null;
  rating: number | null;
  review_count: number | null;
  creator_notes: string | null;
  shipping_info: string | null;
  created_at: string | null;
  updated_at: string | null;
  brand?: {
    id: string;
    name: string;
    slug: string;
    logo_url: string | null;
    tier: string;
  };
  variants?: ProductVariant[];
}

export interface ProductVariant {
  id: string;
  product_id: string;
  size: string | null;
  color: string | null;
  color_hex: string | null;
  image_url: string | null;
  stock_level: number;
  price_adjustment: number;
  sku: string | null;
  is_available: boolean;
}

export interface ProductFilters {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}

export function useProducts(filters?: ProductFilters) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      let query = supabase
        .from('products')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false })
        .limit(100);

      if (filters?.category) {
        query = query.eq('category', filters.category);
      }

      if (filters?.brand) {
        query = query.eq('brand_id', filters.brand);
      }

      if (filters?.minPrice) {
        query = query.gte('base_price', filters.minPrice);
      }

      if (filters?.maxPrice) {
        query = query.lte('base_price', filters.maxPrice);
      }

      if (filters?.search) {
        query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      setProducts(data || []);
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  return { products, loading, error, refetch: fetchProducts };
}

export function useProduct(productId: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data: productData, error: productError } = await supabase
        .from('products')
        .select('*')
        .eq('id', productId)
        .maybeSingle();

      if (productError) throw productError;

      const { data: variantsData } = await supabase
        .from('product_variants')
        .select('*')
        .eq('product_id', productId)
        .eq('is_available', true);

      setProduct({
        ...productData,
        variants: variantsData || []
      });
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);
    }
  };

  return { product, loading, error, refetch: fetchProduct };
}
