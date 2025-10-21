import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface VendorProduct {
  id: string;
  vendor_id: string;
  name: string;
  slug: string;
  description: string;
  base_price: number;
  sale_price: number | null;
  currency: string;
  category: string;
  subcategory: string | null;
  brand: string | null;
  stock_quantity: number;
  is_in_stock: boolean;
  is_featured: boolean;
  is_active: boolean;
  images: string[];
  created_at: string;
  updated_at: string;
}

export function useVendorProducts(vendorId?: string) {
  const [products, setProducts] = useState<VendorProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchProducts = useCallback(async () => {
    if (!vendorId) {
      setProducts([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('products')
        .select('*')
        .eq('vendor_id', vendorId)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      setProducts(data || []);
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching vendor products:', err);
    } finally {
      setLoading(false);
    }
  }, [vendorId]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const createProduct = useCallback(async (productData: {
    name: string;
    description: string;
    base_price: number;
    sale_price?: number;
    category: string;
    subcategory?: string;
    brand?: string;
    stock_quantity: number;
    images: string[];
  }) => {
    if (!vendorId) {
      throw new Error('Vendor ID is required to create products');
    }

    try {
      const slug = productData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

      const { data, error: insertError } = await supabase
        .from('products')
        .insert({
          vendor_id: vendorId,
          name: productData.name,
          slug,
          description: productData.description,
          base_price: productData.base_price,
          sale_price: productData.sale_price || null,
          currency: 'USD',
          category: productData.category,
          subcategory: productData.subcategory || null,
          brand: productData.brand || null,
          stock_quantity: productData.stock_quantity,
          is_in_stock: productData.stock_quantity > 0,
          is_featured: false,
          is_active: true,
          images: productData.images
        })
        .select()
        .single();

      if (insertError) throw insertError;

      setProducts(prev => [data, ...prev]);
      return data;
    } catch (err) {
      console.error('Error creating product:', err);
      throw err;
    }
  }, [vendorId]);

  const updateProduct = useCallback(async (
    productId: string,
    updates: Partial<VendorProduct>
  ) => {
    try {
      const { data, error: updateError } = await supabase
        .from('products')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', productId)
        .eq('vendor_id', vendorId)
        .select()
        .single();

      if (updateError) throw updateError;

      setProducts(prev =>
        prev.map(p => (p.id === productId ? data : p))
      );

      return data;
    } catch (err) {
      console.error('Error updating product:', err);
      throw err;
    }
  }, [vendorId]);

  const deleteProduct = useCallback(async (productId: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('products')
        .delete()
        .eq('id', productId)
        .eq('vendor_id', vendorId);

      if (deleteError) throw deleteError;

      setProducts(prev => prev.filter(p => p.id !== productId));
    } catch (err) {
      console.error('Error deleting product:', err);
      throw err;
    }
  }, [vendorId]);

  const toggleProductStatus = useCallback(async (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    return updateProduct(productId, { is_active: !product.is_active });
  }, [products, updateProduct]);

  const updateStock = useCallback(async (productId: string, quantity: number) => {
    return updateProduct(productId, {
      stock_quantity: quantity,
      is_in_stock: quantity > 0
    });
  }, [updateProduct]);

  return {
    products,
    loading,
    error,
    createProduct,
    updateProduct,
    deleteProduct,
    toggleProductStatus,
    updateStock,
    refetch: fetchProducts
  };
}
