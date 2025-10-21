import { supabase } from '../lib/supabase';

export interface WalletAccount {
  id: string;
  user_id: string;
  available_balance_usd: number;
  pending_balance_usd: number;
  reserved_balance_usd: number;
  balance_usd?: number;
  balance_eur?: number;
  culture_tokens_balance: number;
  clone_credits_balance: number;
  lifetime_earnings_usd: number;
  lifetime_payouts_usd: number;
  lifetime_transactions_count: number;
  auto_payout_enabled: boolean;
  auto_payout_threshold_usd: number;
  preferred_payout_method: string;
  last_payout_at?: string;
  created_at: string;
  updated_at: string;
}

export interface PaymentSplit {
  id: string;
  source_type: 'product_sale' | 'affiliate' | 'resale' | 'licensing' | 'service' | 'clone_commerce' | 'loop_licensing';
  source_id: string;
  name: string;
  description?: string;
  total_amount_usd: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
  payment_provider: string;
  payment_session_id?: string;
  payment_completed_at?: string;
  metadata?: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface SplitRecipient {
  id: string;
  split_id: string;
  recipient_user_id?: string;
  recipient_type: 'creator' | 'cloner' | 'platform' | 'vendor' | 'licensor' | 'collaborator' | 'facepin_owner';
  recipient_name: string;
  split_percentage?: number;
  split_amount_usd: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  processed_at?: string;
  reference_type?: string;
  reference_id?: string;
  description?: string;
  created_at: string;
}

export interface LedgerEntry {
  id: string;
  ledger_index: number;
  transaction_type: 'payment' | 'split' | 'royalty' | 'payout' | 'refund' | 'bonus' | 'fee';
  amount_usd: number;
  from_user_id?: string;
  to_user_id?: string;
  from_wallet_id?: string;
  to_wallet_id?: string;
  split_id?: string;
  reference_type?: string;
  reference_id?: string;
  previous_hash?: string;
  current_hash: string;
  description: string;
  metadata?: Record<string, any>;
  recorded_at: string;
  is_verified: boolean;
}

export interface RoyaltyTracking {
  id: string;
  content_type: 'clone' | 'loop_memory' | 'licensing' | 'affiliate' | 'resale';
  content_id: string;
  creator_user_id: string;
  royalty_percentage: number;
  minimum_payout_usd: number;
  total_generated_usd: number;
  total_paid_usd: number;
  pending_royalties_usd: number;
  transaction_count: number;
  is_active: boolean;
  last_payout_at?: string;
  terms_description?: string;
  created_at: string;
  updated_at: string;
}

export interface PayoutRequest {
  id: string;
  user_id: string;
  wallet_id: string;
  amount_usd: number;
  payout_method: 'stripe' | 'paypal' | 'bank_transfer' | 'crypto';
  destination_account?: string;
  destination_email?: string;
  destination_routing?: string;
  status: 'pending' | 'reviewing' | 'approved' | 'processing' | 'completed' | 'failed' | 'cancelled';
  approved_by?: string;
  approved_at?: string;
  processed_at?: string;
  completed_at?: string;
  transaction_id?: string;
  failure_reason?: string;
  retry_count: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface PaymentMethod {
  id: string;
  user_id: string;
  method_type: 'card' | 'bank_account' | 'digital_wallet' | 'crypto';
  provider: string;
  last_four?: string;
  brand?: string;
  exp_month?: number;
  exp_year?: number;
  is_default: boolean;
  is_verified: boolean;
  provider_customer_id?: string;
  provider_method_id: string;
  nickname?: string;
  created_at: string;
  updated_at: string;
}

export class WalletService {
  static async getOrCreateWallet(userId: string): Promise<WalletAccount | null> {
    try {
      const { data, error } = await supabase.rpc('get_or_create_wallet', {
        p_user_id: userId,
      });

      if (error) throw error;

      const { data: wallet, error: fetchError } = await supabase
        .from('wallet_accounts')
        .select('*')
        .eq('id', data)
        .single();

      if (fetchError) throw fetchError;

      return wallet;
    } catch (error) {
      console.error('Error getting/creating wallet:', error);
      return null;
    }
  }

  static async getWalletBalance(userId: string) {
    try {
      const { data, error } = await supabase
        .from('wallet_accounts')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error) throw error;

      return {
        available: data.available_balance_usd,
        pending: data.pending_balance_usd,
        reserved: data.reserved_balance_usd,
        lifetime_earnings: data.lifetime_earnings_usd,
        lifetime_payouts: data.lifetime_payouts_usd,
        culture_tokens: data.culture_tokens_balance,
        clone_credits: data.clone_credits_balance,
      };
    } catch (error) {
      console.error('Error fetching wallet balance:', error);
      return null;
    }
  }

  static async createPaymentSplit(
    sourceType: PaymentSplit['source_type'],
    sourceId: string,
    totalAmount: number,
    recipients: Array<{
      userId?: string;
      type: SplitRecipient['recipient_type'];
      name: string;
      percentage?: number;
      amount: number;
      description?: string;
    }>,
    metadata?: Record<string, any>
  ): Promise<string | null> {
    try {
      const { data: split, error: splitError } = await supabase
        .from('payment_splits')
        .insert({
          source_type: sourceType,
          source_id: sourceId,
          name: `Payment split for ${sourceType}`,
          total_amount_usd: totalAmount,
          status: 'pending',
          metadata: metadata || {},
        })
        .select()
        .single();

      if (splitError) throw splitError;

      const recipientRecords = recipients.map((r) => ({
        split_id: split.id,
        recipient_user_id: r.userId,
        recipient_type: r.type,
        recipient_name: r.name,
        split_percentage: r.percentage,
        split_amount_usd: r.amount,
        description: r.description,
      }));

      const { error: recipientsError } = await supabase
        .from('split_recipients')
        .insert(recipientRecords);

      if (recipientsError) throw recipientsError;

      return split.id;
    } catch (error) {
      console.error('Error creating payment split:', error);
      return null;
    }
  }

  static async processPaymentSplit(splitId: string): Promise<boolean> {
    try {
      const { data, error } = await supabase.rpc('process_payment_split', {
        p_split_id: splitId,
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error processing payment split:', error);
      return false;
    }
  }

  static async getSplitDetails(splitId: string): Promise<PaymentSplit & { recipients: SplitRecipient[] } | null> {
    try {
      const { data: split, error: splitError } = await supabase
        .from('payment_splits')
        .select('*')
        .eq('id', splitId)
        .single();

      if (splitError) throw splitError;

      const { data: recipients, error: recipientsError } = await supabase
        .from('split_recipients')
        .select('*')
        .eq('split_id', splitId);

      if (recipientsError) throw recipientsError;

      return { ...split, recipients };
    } catch (error) {
      console.error('Error fetching split details:', error);
      return null;
    }
  }

  static async getLedgerEntries(
    userId: string,
    limit: number = 50,
    offset: number = 0
  ): Promise<LedgerEntry[]> {
    try {
      const { data, error } = await supabase
        .from('smart_contract_ledger')
        .select('*')
        .or(`from_user_id.eq.${userId},to_user_id.eq.${userId}`)
        .order('ledger_index', { ascending: false })
        .range(offset, offset + limit - 1);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching ledger entries:', error);
      return [];
    }
  }

  static async verifyLedgerIntegrity(entries: LedgerEntry[]): Promise<boolean> {
    if (entries.length === 0) return true;

    for (let i = 0; i < entries.length - 1; i++) {
      const current = entries[i];
      const next = entries[i + 1];

      if (current.previous_hash !== next.current_hash) {
        console.error('Ledger integrity check failed at index:', current.ledger_index);
        return false;
      }
    }

    return true;
  }

  static async getRoyalties(userId: string): Promise<RoyaltyTracking[]> {
    try {
      const { data, error } = await supabase
        .from('royalty_tracking')
        .select('*')
        .eq('creator_user_id', userId)
        .eq('is_active', true)
        .order('pending_royalties_usd', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching royalties:', error);
      return [];
    }
  }

  static async recordRoyaltyPayment(
    contentType: RoyaltyTracking['content_type'],
    contentId: string,
    creatorUserId: string,
    amount: number
  ): Promise<boolean> {
    try {
      const { data, error } = await supabase.rpc('record_royalty_payment', {
        p_content_type: contentType,
        p_content_id: contentId,
        p_creator_user_id: creatorUserId,
        p_amount_usd: amount,
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error recording royalty payment:', error);
      return false;
    }
  }

  static async requestPayout(
    userId: string,
    amount: number,
    method: PayoutRequest['payout_method'],
    destinationAccount?: string
  ): Promise<string | null> {
    try {
      const { data, error } = await supabase.rpc('request_payout', {
        p_user_id: userId,
        p_amount_usd: amount,
        p_payout_method: method,
        p_destination_account: destinationAccount,
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error requesting payout:', error);
      return null;
    }
  }

  static async getPayoutRequests(userId: string): Promise<PayoutRequest[]> {
    try {
      const { data, error } = await supabase
        .from('payout_requests')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching payout requests:', error);
      return [];
    }
  }

  static async getPaymentMethods(userId: string): Promise<PaymentMethod[]> {
    try {
      const { data, error } = await supabase
        .from('payment_methods')
        .select('*')
        .eq('user_id', userId)
        .order('is_default', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching payment methods:', error);
      return [];
    }
  }

  static async addPaymentMethod(
    userId: string,
    methodType: PaymentMethod['method_type'],
    provider: string,
    providerMethodId: string,
    details: Partial<PaymentMethod>
  ): Promise<string | null> {
    try {
      const { data, error } = await supabase
        .from('payment_methods')
        .insert({
          user_id: userId,
          method_type: methodType,
          provider: provider,
          provider_method_id: providerMethodId,
          ...details,
        })
        .select()
        .single();

      if (error) throw error;
      return data.id;
    } catch (error) {
      console.error('Error adding payment method:', error);
      return null;
    }
  }

  static async setDefaultPaymentMethod(userId: string, methodId: string): Promise<boolean> {
    try {
      await supabase
        .from('payment_methods')
        .update({ is_default: false })
        .eq('user_id', userId);

      const { error } = await supabase
        .from('payment_methods')
        .update({ is_default: true })
        .eq('id', methodId)
        .eq('user_id', userId);

      return !error;
    } catch (error) {
      console.error('Error setting default payment method:', error);
      return false;
    }
  }

  static calculateMultiPartySplit(
    totalAmount: number,
    config: {
      platformFee?: number;
      creatorShare?: number;
      clonerShare?: number;
      facePinShares?: Array<{ userId: string; percentage: number }>;
      loopLicensingShare?: number;
      vendorShare?: number;
    }
  ): Array<{
    type: SplitRecipient['recipient_type'];
    amount: number;
    percentage: number;
  }> {
    const splits: Array<{ type: SplitRecipient['recipient_type']; amount: number; percentage: number }> = [];

    const platformFee = config.platformFee || 15;
    splits.push({
      type: 'platform',
      percentage: platformFee,
      amount: totalAmount * (platformFee / 100),
    });

    let remainingAmount = totalAmount * ((100 - platformFee) / 100);
    let remainingPercentage = 100 - platformFee;

    if (config.creatorShare) {
      const creatorAmount = totalAmount * (config.creatorShare / 100);
      splits.push({
        type: 'creator',
        percentage: config.creatorShare,
        amount: creatorAmount,
      });
      remainingAmount -= creatorAmount;
      remainingPercentage -= config.creatorShare;
    }

    if (config.clonerShare) {
      const clonerAmount = totalAmount * (config.clonerShare / 100);
      splits.push({
        type: 'cloner',
        percentage: config.clonerShare,
        amount: clonerAmount,
      });
      remainingAmount -= clonerAmount;
      remainingPercentage -= config.clonerShare;
    }

    if (config.facePinShares) {
      config.facePinShares.forEach((facePin) => {
        const amount = totalAmount * (facePin.percentage / 100);
        splits.push({
          type: 'facepin_owner',
          percentage: facePin.percentage,
          amount: amount,
        });
        remainingAmount -= amount;
        remainingPercentage -= facePin.percentage;
      });
    }

    if (config.loopLicensingShare) {
      const loopAmount = totalAmount * (config.loopLicensingShare / 100);
      splits.push({
        type: 'licensor',
        percentage: config.loopLicensingShare,
        amount: loopAmount,
      });
      remainingAmount -= loopAmount;
      remainingPercentage -= config.loopLicensingShare;
    }

    if (config.vendorShare) {
      const vendorAmount = totalAmount * (config.vendorShare / 100);
      splits.push({
        type: 'vendor',
        percentage: config.vendorShare,
        amount: vendorAmount,
      });
      remainingAmount -= vendorAmount;
      remainingPercentage -= config.vendorShare;
    }

    return splits;
  }
}
