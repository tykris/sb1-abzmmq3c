import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { Product, ProductVariant } from './useProducts';

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  variant_id: string | null;
  quantity: number;
  added_at: string;
  product?: Product;
  variant?: ProductVariant;
}

export function useCart(userId: string | undefined) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (userId) {
      fetchCart();
    } else {
      setCartItems([]);
      setLoading(false);
    }
  }, [userId]);

  const fetchCart = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      setError(null);

      // Check if userId is a valid UUID format
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      if (!uuidRegex.test(userId)) {
        console.warn('Invalid UUID format for userId, using empty cart');
        setCartItems([]);
        setLoading(false);
        return;
      }

      const { data, error: fetchError } = await supabase
        .from('cart_items')
        .select(`
          *,
          product:products(*),
          variant:product_variants(*)
        `)
        .eq('user_id', userId)
        .order('added_at', { ascending: false });

      if (fetchError) throw fetchError;

      setCartItems(data || []);
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching cart:', err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = useCallback(async (
    productId: string,
    variantId?: string,
    quantity: number = 1
  ) => {
    if (!userId) {
      throw new Error('User must be logged in to add to cart');
    }

    try {
      const { data, error } = await supabase
        .from('cart_items')
        .upsert({
          user_id: userId,
          product_id: productId,
          variant_id: variantId || null,
          quantity
        }, {
          onConflict: 'user_id,product_id,variant_id'
        })
        .select()
        .single();

      if (error) throw error;

      await fetchCart();
      return data;
    } catch (err) {
      console.error('Error adding to cart:', err);
      throw err;
    }
  }, [userId]);

  const updateQuantity = useCallback(async (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      return removeFromCart(cartItemId);
    }

    try {
      const { error } = await supabase
        .from('cart_items')
        .update({ quantity })
        .eq('id', cartItemId)
        .eq('user_id', userId);

      if (error) throw error;

      await fetchCart();
    } catch (err) {
      console.error('Error updating quantity:', err);
      throw err;
    }
  }, [userId]);

  const removeFromCart = useCallback(async (cartItemId: string) => {
    try {
      const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('id', cartItemId)
        .eq('user_id', userId);

      if (error) throw error;

      await fetchCart();
    } catch (err) {
      console.error('Error removing from cart:', err);
      throw err;
    }
  }, [userId]);

  const clearCart = useCallback(async () => {
    if (!userId) return;

    try {
      const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('user_id', userId);

      if (error) throw error;

      setCartItems([]);
    } catch (err) {
      console.error('Error clearing cart:', err);
      throw err;
    }
  }, [userId]);

  const cartTotal = cartItems.reduce((total, item) => {
    const basePrice = item.product?.base_price || 0;
    const adjustment = item.variant?.price_adjustment || 0;
    return total + (basePrice + adjustment) * item.quantity;
  }, 0);

  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return {
    cartItems,
    loading,
    error,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    refetch: fetchCart,
    cartTotal,
    itemCount
  };
}
