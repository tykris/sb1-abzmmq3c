import { supabase } from '../lib/supabase';
import { WalletService } from './walletService';
import type { ApplePayPaymentData } from '../components/ApplePayButton';

export interface ApplePayConfig {
  merchantIdentifier: string;
  merchantName: string;
  countryCode: string;
  currencyCode: string;
  supportedNetworks: string[];
}

export interface ApplePayTransaction {
  id: string;
  user_id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  payment_method: {
    displayName: string;
    network: string;
    type: string;
  };
  billing_contact?: any;
  shipping_contact?: any;
  created_at: string;
  completed_at?: string;
}

export class ApplePayService {
  private static config: ApplePayConfig = {
    merchantIdentifier: 'merchant.com.fineposey',
    merchantName: 'FinePOSEY',
    countryCode: 'US',
    currencyCode: 'USD',
    supportedNetworks: ['visa', 'masterCard', 'amex', 'discover'],
  };

  static isApplePayAvailable(): boolean {
    if (typeof window === 'undefined') return false;

    return !!(
      window.ApplePaySession &&
      window.ApplePaySession.canMakePayments()
    );
  }

  static async canMakePaymentsWithActiveCard(): Promise<boolean> {
    if (!window.ApplePaySession) return false;

    try {
      return await window.ApplePaySession.canMakePaymentsWithActiveCard(
        this.config.merchantIdentifier
      );
    } catch (error) {
      console.error('Error checking Apple Pay active card:', error);
      return false;
    }
  }

  static async validateMerchant(validationURL: string): Promise<any> {
    try {
      const { data, error } = await supabase.functions.invoke('apple-pay-validate', {
        body: {
          validationURL,
          merchantIdentifier: this.config.merchantIdentifier,
        },
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Merchant validation error:', error);
      throw new Error('Failed to validate merchant');
    }
  }

  static async processPayment(
    userId: string,
    amount: number,
    paymentData: ApplePayPaymentData,
    metadata?: {
      orderId?: string;
      sourceType?: string;
      sourceId?: string;
      splitRecipients?: Array<{
        userId?: string;
        type: string;
        name: string;
        amount: number;
      }>;
    }
  ): Promise<{ success: boolean; transactionId?: string; error?: string }> {
    try {
      const { data: transaction, error: txError } = await supabase
        .from('apple_pay_transactions')
        .insert({
          user_id: userId,
          amount,
          currency: this.config.currencyCode,
          status: 'pending',
          payment_method: paymentData.paymentMethod,
          billing_contact: paymentData.billingContact,
          shipping_contact: paymentData.shippingContact,
          payment_token: paymentData.token,
        })
        .select()
        .single();

      if (txError) throw txError;

      const { data, error } = await supabase.functions.invoke('process-apple-pay', {
        body: {
          transactionId: transaction.id,
          token: paymentData.token,
          amount,
          currency: this.config.currencyCode,
        },
      });

      if (error) throw error;

      if (data.success) {
        await supabase
          .from('apple_pay_transactions')
          .update({
            status: 'completed',
            completed_at: new Date().toISOString(),
          })
          .eq('id', transaction.id);

        const walletId = await WalletService.getOrCreateWallet(userId);

        if (metadata?.splitRecipients && metadata.splitRecipients.length > 0) {
          const splitId = await WalletService.createPaymentSplit(
            (metadata.sourceType as any) || 'product_sale',
            metadata.sourceId || transaction.id,
            amount,
            metadata.splitRecipients,
            {
              payment_method: 'apple_pay',
              transaction_id: transaction.id,
              ...metadata,
            }
          );

          if (splitId) {
            await WalletService.processPaymentSplit(splitId);
          }
        } else {
          await supabase.rpc('add_wallet_balance', {
            p_user_id: userId,
            p_amount: amount,
            p_transaction_type: 'deposit',
            p_reference_id: transaction.id,
            p_description: 'Apple Pay payment',
          });
        }

        await this.savePaymentMethod(userId, paymentData);

        return {
          success: true,
          transactionId: transaction.id,
        };
      } else {
        await supabase
          .from('apple_pay_transactions')
          .update({ status: 'failed' })
          .eq('id', transaction.id);

        return {
          success: false,
          error: data.error || 'Payment processing failed',
        };
      }
    } catch (error: any) {
      console.error('Apple Pay processing error:', error);
      return {
        success: false,
        error: error.message || 'Payment processing failed',
      };
    }
  }

  static async savePaymentMethod(
    userId: string,
    paymentData: ApplePayPaymentData
  ): Promise<void> {
    try {
      const lastFour = paymentData.paymentMethod.displayName.slice(-4);

      const { data: existing } = await supabase
        .from('payment_methods')
        .select('id')
        .eq('user_id', userId)
        .eq('provider', 'apple_pay')
        .eq('last_four', lastFour)
        .maybeSingle();

      if (!existing) {
        await supabase.from('payment_methods').insert({
          user_id: userId,
          method_type: 'digital_wallet',
          provider: 'apple_pay',
          last_four: lastFour,
          brand: paymentData.paymentMethod.network,
          provider_method_id: `apple_pay_${Date.now()}`,
          nickname: `Apple Pay (${paymentData.paymentMethod.displayName})`,
          is_verified: true,
        });
      }
    } catch (error) {
      console.error('Error saving payment method:', error);
    }
  }

  static async getTransactionHistory(
    userId: string,
    limit: number = 50
  ): Promise<ApplePayTransaction[]> {
    try {
      const { data, error } = await supabase
        .from('apple_pay_transactions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching transaction history:', error);
      return [];
    }
  }

  static async getTransaction(transactionId: string): Promise<ApplePayTransaction | null> {
    try {
      const { data, error } = await supabase
        .from('apple_pay_transactions')
        .select('*')
        .eq('id', transactionId)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching transaction:', error);
      return null;
    }
  }

  static formatAmount(amount: number, currency: string = 'USD'): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(amount);
  }

  static getNetworkIcon(network: string): string {
    const icons: Record<string, string> = {
      visa: '💳',
      masterCard: '💳',
      amex: '💳',
      discover: '💳',
    };
    return icons[network] || '💳';
  }

  static async createCheckoutSession(
    amount: number,
    items: Array<{ name: string; price: number; quantity: number }>,
    userId: string
  ): Promise<{
    success: boolean;
    sessionId?: string;
    error?: string;
  }> {
    try {
      const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

      if (Math.abs(total - amount) > 0.01) {
        throw new Error('Amount mismatch');
      }

      const { data: session, error } = await supabase
        .from('apple_pay_sessions')
        .insert({
          user_id: userId,
          amount,
          items,
          status: 'pending',
          expires_at: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
        })
        .select()
        .single();

      if (error) throw error;

      return {
        success: true,
        sessionId: session.id,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to create checkout session',
      };
    }
  }
}

export default ApplePayService;
