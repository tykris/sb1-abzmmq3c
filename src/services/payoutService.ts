import { supabase } from '../lib/supabase';

export interface PayoutDestination {
  id: string;
  user_id: string;
  destination_type: 'bank_au' | 'card' | 'fp_wallet' | 'crypto' | 'paypal' | 'stripe';
  nickname?: string;
  account_details: Record<string, any>;
  is_verified: boolean;
  kyc_status: 'pending' | 'in_progress' | 'verified' | 'rejected';
  kyc_verified_at?: string;
  is_default: boolean;
  last_used_at?: string;
  created_at: string;
  updated_at: string;
}

export interface PayoutRequest {
  id: string;
  user_id: string;
  request_number: string;
  gross_amount: number;
  currency: 'USD' | 'AUD' | 'EUR';
  platform_fee: number;
  network_fees: number;
  net_amount: number;
  selected_sources: string[];
  include_affiliate: boolean;
  include_resale: boolean;
  include_brand_deals: boolean;
  include_tips: boolean;
  enable_split: boolean;
  split_method?: 'percentage' | 'fixed';
  split_type?: 'revenue_sharing' | 'one_off';
  honor_clique_contract: boolean;
  destination_id?: string;
  destination_type?: string;
  schedule: 'now' | 'eod' | 'weekly' | 'monthly';
  scheduled_for?: string;
  send_as_invoice: boolean;
  invoice_id?: string;
  status: 'pending' | 'processing' | 'on_hold' | 'completed' | 'failed' | 'cancelled';
  hold_until?: string;
  hold_reason?: string;
  auto_release: boolean;
  processed_at?: string;
  completed_at?: string;
  failed_at?: string;
  failure_reason?: string;
  notes?: string;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface PayoutSplit {
  id: string;
  payout_request_id: string;
  participant_user_id: string;
  participant_name: string;
  participant_handle: string;
  participant_avatar?: string;
  role?: string;
  percentage?: number;
  fixed_amount?: number;
  calculated_amount: number;
  is_locked: boolean;
  locked_reason?: string;
  status: 'pending' | 'approved' | 'paid' | 'rejected';
  paid_at?: string;
  created_at: string;
  updated_at: string;
}

export interface PayoutInvoice {
  id: string;
  payout_request_id: string;
  invoice_number: string;
  amount: number;
  currency: string;
  recipient_email?: string;
  recipient_name?: string;
  payment_methods: string[];
  status: 'draft' | 'sent' | 'viewed' | 'paid' | 'overdue' | 'cancelled';
  sent_at?: string;
  viewed_at?: string;
  paid_at?: string;
  due_date?: string;
  invoice_link?: string;
  share_token: string;
  created_at: string;
  updated_at: string;
}

export interface PayoutHold {
  id: string;
  payout_request_id: string;
  hold_type: 'risk_based' | 'manual' | 'dispute' | 'kyc_pending';
  hold_reason: string;
  hold_until: string;
  auto_release: boolean;
  risk_category?: 'affiliate' | 'resale' | 'high_value' | 'first_payout';
  risk_score?: number;
  status: 'active' | 'released' | 'cancelled' | 'expired';
  released_at?: string;
  released_by?: string;
  release_reason?: string;
  created_at: string;
  updated_at: string;
}

export interface CreatePayoutRequestParams {
  userId: string;
  grossAmount: number;
  currency?: 'USD' | 'AUD' | 'EUR';
  selectedSources: string[];
  enableSplit: boolean;
  splitMethod?: 'percentage' | 'fixed';
  splitType?: 'revenue_sharing' | 'one_off';
  honorCliqueContract: boolean;
  participants: Array<{
    userId: string;
    name: string;
    handle: string;
    avatar?: string;
    role?: string;
    percentage?: number;
    fixedAmount?: number;
    isLocked: boolean;
  }>;
  destinationId?: string;
  destinationType: string;
  schedule: 'now' | 'eod' | 'weekly' | 'monthly';
  sendAsInvoice: boolean;
  autoRelease: boolean;
  notes?: string;
}

export class PayoutService {
  static async getUserDestinations(userId: string): Promise<PayoutDestination[]> {
    const { data, error } = await supabase
      .from('payout_destinations')
      .select('*')
      .eq('user_id', userId)
      .order('is_default', { ascending: false })
      .order('last_used_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  static async createDestination(
    userId: string,
    destinationType: string,
    accountDetails: Record<string, any>,
    nickname?: string
  ): Promise<PayoutDestination> {
    const { data, error } = await supabase
      .from('payout_destinations')
      .insert({
        user_id: userId,
        destination_type: destinationType,
        account_details: accountDetails,
        nickname,
        is_verified: false,
        kyc_status: 'pending'
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async calculateFees(
    grossAmount: number,
    destinationType: string
  ): Promise<{ platformFee: number; networkFees: number; netAmount: number }> {
    const { data: platformFeeData, error: platformError } = await supabase
      .rpc('calculate_platform_fee', { gross_amount: grossAmount });

    if (platformError) throw platformError;

    const { data: networkFeesData, error: networkError } = await supabase
      .rpc('calculate_network_fees', {
        amount: grossAmount - platformFeeData,
        destination_type: destinationType
      });

    if (networkError) throw networkError;

    const platformFee = platformFeeData;
    const networkFees = networkFeesData;
    const netAmount = grossAmount - platformFee - networkFees;

    return { platformFee, networkFees, netAmount };
  }

  static async createPayoutRequest(params: CreatePayoutRequestParams): Promise<PayoutRequest> {
    const { platformFee, networkFees, netAmount } = await this.calculateFees(
      params.grossAmount,
      params.destinationType
    );

    const { data: requestNumber, error: numberError } = await supabase
      .rpc('generate_payout_request_number');

    if (numberError) throw numberError;

    let scheduledFor: string | undefined;
    if (params.schedule === 'eod') {
      const eod = new Date();
      eod.setHours(23, 59, 59, 999);
      scheduledFor = eod.toISOString();
    } else if (params.schedule === 'weekly') {
      const nextFriday = new Date();
      const daysUntilFriday = (5 - nextFriday.getDay() + 7) % 7 || 7;
      nextFriday.setDate(nextFriday.getDate() + daysUntilFriday);
      scheduledFor = nextFriday.toISOString();
    } else if (params.schedule === 'monthly') {
      const nextMonth = new Date();
      nextMonth.setMonth(nextMonth.getMonth() + 1);
      nextMonth.setDate(1);
      scheduledFor = nextMonth.toISOString();
    }

    const includeAffiliate = params.selectedSources.includes('all') || params.selectedSources.includes('affiliate');
    const includeResale = params.selectedSources.includes('all') || params.selectedSources.includes('resale');

    const { data: previousPayouts, error: previousError } = await supabase
      .from('payout_requests')
      .select('id')
      .eq('user_id', params.userId)
      .limit(1);

    if (previousError) throw previousError;

    const isFirstPayout = !previousPayouts || previousPayouts.length === 0;

    const { data: needsHold, error: holdError } = await supabase
      .rpc('requires_hold', {
        selected_sources: params.selectedSources,
        is_first_payout: isFirstPayout,
        amount: params.grossAmount
      });

    if (holdError) throw holdError;

    let status: 'pending' | 'on_hold' = 'pending';
    let holdUntil: string | undefined;
    let holdReason: string | undefined;

    if (needsHold) {
      status = 'on_hold';
      const holdDate = new Date();
      holdDate.setDate(holdDate.getDate() + 7);
      holdUntil = holdDate.toISOString();

      if (includeAffiliate || includeResale) {
        holdReason = '7-day hold for chargeback protection (affiliate/resale earnings)';
      } else if (isFirstPayout) {
        holdReason = 'First payout - verification hold';
      } else {
        holdReason = 'High-value transaction hold';
      }
    }

    const { data: payoutRequest, error: requestError } = await supabase
      .from('payout_requests')
      .insert({
        user_id: params.userId,
        request_number: requestNumber,
        gross_amount: params.grossAmount,
        currency: params.currency || 'USD',
        platform_fee: platformFee,
        network_fees: networkFees,
        net_amount: netAmount,
        selected_sources: params.selectedSources,
        include_affiliate: includeAffiliate,
        include_resale: includeResale,
        include_brand_deals: params.selectedSources.includes('all') || params.selectedSources.includes('brand_deals'),
        include_tips: params.selectedSources.includes('all') || params.selectedSources.includes('tips'),
        enable_split: params.enableSplit,
        split_method: params.splitMethod,
        split_type: params.splitType,
        honor_clique_contract: params.honorCliqueContract,
        destination_id: params.destinationId,
        destination_type: params.destinationType,
        schedule: params.schedule,
        scheduled_for: scheduledFor,
        send_as_invoice: params.sendAsInvoice,
        status,
        hold_until: holdUntil,
        hold_reason: holdReason,
        auto_release: params.autoRelease,
        notes: params.notes,
        metadata: {}
      })
      .select()
      .single();

    if (requestError) throw requestError;

    if (params.enableSplit && params.participants.length > 0) {
      const netDistributable = netAmount;

      const splitsToInsert = params.participants.map(p => {
        let calculatedAmount = 0;
        if (params.splitMethod === 'percentage' && p.percentage) {
          calculatedAmount = (netDistributable * p.percentage) / 100;
        } else if (params.splitMethod === 'fixed' && p.fixedAmount) {
          calculatedAmount = p.fixedAmount;
        }

        return {
          payout_request_id: payoutRequest.id,
          participant_user_id: p.userId,
          participant_name: p.name,
          participant_handle: p.handle,
          participant_avatar: p.avatar,
          role: p.role,
          percentage: p.percentage,
          fixed_amount: p.fixedAmount,
          calculated_amount: calculatedAmount,
          is_locked: p.isLocked,
          status: 'pending'
        };
      });

      const { error: splitsError } = await supabase
        .from('payout_splits')
        .insert(splitsToInsert);

      if (splitsError) throw splitsError;
    }

    if (needsHold && holdUntil) {
      const holdCategory = includeAffiliate ? 'affiliate' : includeResale ? 'resale' : isFirstPayout ? 'first_payout' : 'high_value';

      const { error: holdError } = await supabase
        .from('payout_hold_tracking')
        .insert({
          payout_request_id: payoutRequest.id,
          hold_type: 'risk_based',
          hold_reason: holdReason!,
          hold_until: holdUntil,
          auto_release: params.autoRelease,
          risk_category: holdCategory,
          status: 'active'
        });

      if (holdError) throw holdError;
    }

    if (params.sendAsInvoice) {
      const invoiceNumber = `INV-${Date.now()}`;
      const invoiceLink = `https://fineposey.com/invoice/${invoiceNumber}`;

      const { data: invoice, error: invoiceError } = await supabase
        .from('payout_invoices')
        .insert({
          payout_request_id: payoutRequest.id,
          invoice_number: invoiceNumber,
          amount: netAmount,
          currency: params.currency || 'USD',
          status: 'sent',
          sent_at: new Date().toISOString(),
          invoice_link: invoiceLink,
          payment_methods: ['card', 'bank', 'apple_pay', 'google_pay', 'crypto', 'fp_wallet']
        })
        .select()
        .single();

      if (invoiceError) throw invoiceError;

      await supabase
        .from('payout_requests')
        .update({ invoice_id: invoice.id })
        .eq('id', payoutRequest.id);
    }

    return payoutRequest;
  }

  static async getUserPayoutRequests(userId: string, limit: number = 20): Promise<PayoutRequest[]> {
    const { data, error } = await supabase
      .from('payout_requests')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data || [];
  }

  static async getPayoutRequestById(id: string): Promise<PayoutRequest | null> {
    const { data, error } = await supabase
      .from('payout_requests')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  static async getPayoutSplits(payoutRequestId: string): Promise<PayoutSplit[]> {
    const { data, error } = await supabase
      .from('payout_splits')
      .select('*')
      .eq('payout_request_id', payoutRequestId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  }

  static async getPayoutInvoice(payoutRequestId: string): Promise<PayoutInvoice | null> {
    const { data, error } = await supabase
      .from('payout_invoices')
      .select('*')
      .eq('payout_request_id', payoutRequestId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  }

  static async getPayoutHolds(payoutRequestId: string): Promise<PayoutHold[]> {
    const { data, error } = await supabase
      .from('payout_hold_tracking')
      .select('*')
      .eq('payout_request_id', payoutRequestId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  static async cancelPayoutRequest(id: string, userId: string): Promise<void> {
    const { error } = await supabase
      .from('payout_requests')
      .update({ status: 'cancelled' })
      .eq('id', id)
      .eq('user_id', userId)
      .eq('status', 'pending');

    if (error) throw error;
  }
}
