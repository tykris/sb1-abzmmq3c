import { supabase } from '../lib/supabase';

export interface CheckoutSession {
  sessionId: string;
  url: string;
}

export interface PaymentResult {
  success: boolean;
  message: string;
  sessionId?: string;
  error?: string;
}

export interface OrderItem {
  product_id: string;
  variant_id?: string;
  quantity: number;
  price: number;
}

export class PaymentService {
  private static STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

  /**
   * Create Stripe checkout session
   */
  static async createCheckoutSession(
    items: OrderItem[],
    userId: string,
    metadata?: Record<string, string>
  ): Promise<CheckoutSession | null> {
    try {
      // Call Supabase edge function to create Stripe checkout session
      const { data, error } = await supabase.functions.invoke('create-checkout-session', {
        body: {
          items,
          userId,
          metadata,
          successUrl: `${window.location.origin}/order-success?session_id={CHECKOUT_SESSION_ID}`,
          cancelUrl: `${window.location.origin}/checkout?canceled=true`,
        },
      });

      if (error) {
        console.error('Error creating checkout session:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('Payment service error:', error);
      return null;
    }
  }

  /**
   * Process order after successful payment
   */
  static async processOrder(
    sessionId: string,
    userId: string,
    items: OrderItem[],
    totalAmount: number
  ): Promise<boolean> {
    try {
      // Calculate subtotal, tax, and shipping
      const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const tax = subtotal * 0.0; // Configure tax calculation
      const shipping = 0; // Configure shipping calculation

      // Create order record
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: userId,
          status: 'processing',
          payment_status: 'paid',
          payment_method: 'stripe',
          stripe_session_id: sessionId,
          subtotal,
          tax,
          shipping,
          total: totalAmount,
        })
        .select()
        .single();

      if (orderError || !order) {
        console.error('Error creating order:', orderError);
        return false;
      }

      // Create order items
      const orderItems = items.map((item) => ({
        order_id: order.id,
        product_id: item.product_id,
        variant_id: item.variant_id,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity,
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(orderItems);

      if (itemsError) {
        console.error('Error creating order items:', itemsError);
        return false;
      }

      // Clear user's cart
      await supabase.from('cart_items').delete().eq('user_id', userId);

      return true;
    } catch (error) {
      console.error('Error processing order:', error);
      return false;
    }
  }

  /**
   * Verify Stripe payment session
   */
  static async verifyPayment(sessionId: string): Promise<boolean> {
    try {
      const { data, error } = await supabase.functions.invoke('verify-payment', {
        body: { sessionId },
      });

      if (error) {
        console.error('Error verifying payment:', error);
        return false;
      }

      return data?.verified === true;
    } catch (error) {
      console.error('Payment verification error:', error);
      return false;
    }
  }

  /**
   * Get order details
   */
  static async getOrder(orderId: string) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(
          `
          *,
          order_items (
            *,
            product:products (*)
          )
        `
        )
        .eq('id', orderId)
        .single();

      if (error) {
        console.error('Error fetching order:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('Error getting order:', error);
      return null;
    }
  }

  /**
   * Get user's order history
   */
  static async getUserOrders(userId: string) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(
          `
          *,
          order_items (
            *,
            product:products (*)
          )
        `
        )
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching orders:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Error getting user orders:', error);
      return [];
    }
  }

  /**
   * Update order status
   */
  static async updateOrderStatus(orderId: string, status: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', orderId);

      return !error;
    } catch (error) {
      console.error('Error updating order status:', error);
      return false;
    }
  }

  /**
   * Process refund
   */
  static async processRefund(orderId: string, amount?: number): Promise<boolean> {
    try {
      const { data, error } = await supabase.functions.invoke('process-refund', {
        body: { orderId, amount },
      });

      if (error) {
        console.error('Error processing refund:', error);
        return false;
      }

      return data?.success === true;
    } catch (error) {
      console.error('Refund processing error:', error);
      return false;
    }
  }

  /**
   * Calculate creator earnings from order
   */
  static async distributeEarnings(orderId: string): Promise<boolean> {
    try {
      // Get order with items
      const order = await this.getOrder(orderId);
      if (!order) return false;

      // Calculate platform fee (e.g., 15%)
      const PLATFORM_FEE = 0.15;

      // For each order item, distribute earnings to creators
      for (const item of order.order_items) {
        const itemTotal = item.total;
        const platformFee = itemTotal * PLATFORM_FEE;
        const creatorEarnings = itemTotal - platformFee;

        // Record earnings in user wallet
        const { error } = await supabase.rpc('add_wallet_balance', {
          p_user_id: item.product.vendor_id,
          p_amount: creatorEarnings,
          p_transaction_type: 'sale',
          p_reference_id: orderId,
        });

        if (error) {
          console.error('Error distributing earnings:', error);
        }
      }

      return true;
    } catch (error) {
      console.error('Error in earnings distribution:', error);
      return false;
    }
  }
}
