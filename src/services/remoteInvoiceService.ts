import { supabase } from '../lib/supabase';

export interface RemoteInvoice {
  id: string;
  invoice_number: string;
  sender_user_id: string;
  sender_name: string;
  sender_handle: string;
  recipient_identifier: string;
  recipient_user_id?: string;
  recipient_name?: string;
  amount: number;
  currency: 'USD' | 'AUD' | 'EUR';
  memo?: string;
  description?: string;
  reference?: string;
  enable_split: boolean;
  split_requires_acceptance: boolean;
  payment_token: string;
  payment_link?: string;
  payment_link_expires_at: string;
  allowed_payment_methods: string[];
  status: 'draft' | 'sent' | 'viewed' | 'paid' | 'released' | 'escrow' | 'settled' | 'cancelled' | 'expired';
  created_at: string;
  sent_at?: string;
  viewed_at?: string;
  paid_at?: string;
  released_at?: string;
  settled_at?: string;
  cancelled_at?: string;
  expires_at?: string;
  delivery_method?: 'in_app_dm' | 'sms' | 'email' | 'link_share';
  delivery_status: 'pending' | 'sent' | 'delivered' | 'failed';
  delivery_error?: string;
  payment_processor?: string;
  payment_processor_id?: string;
  payment_processor_response: Record<string, any>;
  auto_released: boolean;
  distribution_completed: boolean;
  distribution_error?: string;
  metadata: Record<string, any>;
  updated_at: string;

  // NEW: Checkout integration
  source_type?: 'wallet' | 'checkout' | 'marketplace' | 'storefront';
  source_id?: string;
  cart_items?: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    image_url?: string;
  }>;
  cart_summary?: string;

  // NEW: Enhanced features
  auto_release?: boolean;
  due_date?: string;
  due_preset?: 'today' | '3_days' | '7_days' | 'custom';
  recipient_is_clique_member?: boolean;
  recipient_clique_id?: string;
  payment_method_used?: string;
  reconciled_at?: string;
  reconciliation_status?: 'pending' | 'processing' | 'completed' | 'failed' | 'partial';
  notification_sent_at?: string;
  notification_channels?: string[];
}

export interface CliqueContact {
  id: string;
  contact_user_id?: string;
  contact_handle: string;
  contact_name: string;
  contact_email?: string;
  contact_phone?: string;
  relationship_type: 'friend' | 'collaborator' | 'vendor' | 'client' | 'family' | 'other';
  has_active_contract: boolean;
  contract_id?: string;
  is_favorite: boolean;
  is_frequent: boolean;
  last_invoice_sent_at?: string;
}

export interface RemoteInvoiceSplit {
  id: string;
  remote_invoice_id: string;
  recipient_user_id: string;
  recipient_name: string;
  recipient_handle: string;
  recipient_avatar?: string;
  share_type: 'percentage' | 'fixed';
  share_percentage?: number;
  share_fixed_amount?: number;
  calculated_amount: number;
  requires_acceptance: boolean;
  acceptance_status: 'pending' | 'accepted' | 'rejected' | 'auto';
  accepted_at?: string;
  rejected_at?: string;
  rejection_reason?: string;
  distributed: boolean;
  distributed_at?: string;
  distribution_transaction_id?: string;
  created_at: string;
  updated_at: string;
}

export interface RemoteInvoicePayment {
  id: string;
  remote_invoice_id: string;
  amount: number;
  currency: string;
  payment_method: string;
  processor: string;
  processor_payment_id: string;
  processor_customer_id?: string;
  processor_status: string;
  processor_response: Record<string, any>;
  webhook_received_at?: string;
  webhook_event_id?: string;
  webhook_signature_verified: boolean;
  status: 'pending' | 'processing' | 'succeeded' | 'failed' | 'refunded';
  created_at: string;
  succeeded_at?: string;
  failed_at?: string;
  failure_reason?: string;
  refunded_at?: string;
  refund_reason?: string;
  updated_at: string;
}

export interface RemoteInvoiceNotification {
  id: string;
  remote_invoice_id: string;
  recipient_user_id: string;
  notification_type: string;
  title: string;
  message: string;
  action_url?: string;
  action_label?: string;
  status: 'pending' | 'sent' | 'read' | 'dismissed' | 'failed';
  delivery_channels: string[];
  sent_at?: string;
  read_at?: string;
  dismissed_at?: string;
  metadata: Record<string, any>;
  created_at: string;
}

export interface CreateRemoteInvoiceParams {
  senderUserId: string;
  senderName: string;
  senderHandle: string;
  recipientIdentifier: string; // email, phone, handle, user_id
  amount: number;
  currency?: 'USD' | 'AUD' | 'EUR';
  memo?: string;
  description?: string;
  reference?: string;
  enableSplit: boolean;
  splitRequiresAcceptance?: boolean;
  splits: Array<{
    recipientUserId: string;
    recipientName: string;
    recipientHandle: string;
    recipientAvatar?: string;
    shareType: 'percentage' | 'fixed';
    sharePercentage?: number;
    shareFixedAmount?: number;
    requiresAcceptance: boolean;
  }>;
  deliveryMethod: 'in_app_dm' | 'sms' | 'email' | 'link_share';
  allowedPaymentMethods?: string[];
}

export class RemoteInvoiceService {
  static async createInvoice(params: CreateRemoteInvoiceParams): Promise<RemoteInvoice> {
    const { data: invoiceNumber, error: numberError } = await supabase
      .rpc('generate_remote_invoice_number');

    if (numberError) throw numberError;

    const paymentLink = `${window.location.origin}/invoice/pay/${invoiceNumber}`;

    const { data: invoice, error: invoiceError } = await supabase
      .from('remote_invoices')
      .insert({
        invoice_number: invoiceNumber,
        sender_user_id: params.senderUserId,
        sender_name: params.senderName,
        sender_handle: params.senderHandle,
        recipient_identifier: params.recipientIdentifier,
        amount: params.amount,
        currency: params.currency || 'AUD',
        memo: params.memo,
        description: params.description,
        reference: params.reference,
        enable_split: params.enableSplit,
        split_requires_acceptance: params.splitRequiresAcceptance || false,
        payment_link: paymentLink,
        allowed_payment_methods: params.allowedPaymentMethods || [
          'card', 'bank', 'apple_pay', 'google_pay', 'fp_wallet'
        ],
        delivery_method: params.deliveryMethod,
        status: 'draft'
      })
      .select()
      .single();

    if (invoiceError) throw invoiceError;

    if (params.enableSplit && params.splits.length > 0) {
      const splitsToInsert = params.splits.map(split => {
        let calculatedAmount = 0;
        if (split.shareType === 'percentage' && split.sharePercentage) {
          calculatedAmount = (params.amount * split.sharePercentage) / 100;
        } else if (split.shareType === 'fixed' && split.shareFixedAmount) {
          calculatedAmount = split.shareFixedAmount;
        }

        return {
          remote_invoice_id: invoice.id,
          recipient_user_id: split.recipientUserId,
          recipient_name: split.recipientName,
          recipient_handle: split.recipientHandle,
          recipient_avatar: split.recipientAvatar,
          share_type: split.shareType,
          share_percentage: split.sharePercentage,
          share_fixed_amount: split.shareFixedAmount,
          calculated_amount: calculatedAmount,
          requires_acceptance: split.requiresAcceptance,
          acceptance_status: split.requiresAcceptance ? 'pending' : 'auto'
        };
      });

      const { error: splitsError } = await supabase
        .from('remote_invoice_splits')
        .insert(splitsToInsert);

      if (splitsError) throw splitsError;
    }

    return invoice;
  }

  static async sendInvoice(invoiceId: string): Promise<void> {
    const { error } = await supabase
      .from('remote_invoices')
      .update({
        status: 'sent',
        sent_at: new Date().toISOString(),
        delivery_status: 'sent'
      })
      .eq('id', invoiceId)
      .eq('status', 'draft');

    if (error) throw error;

    const { data: invoice } = await supabase
      .from('remote_invoices')
      .select('*, remote_invoice_splits(*)')
      .eq('id', invoiceId)
      .single();

    if (invoice) {
      await this.createNotification({
        invoiceId: invoice.id,
        recipientUserId: invoice.sender_user_id,
        notificationType: 'invoice_received',
        title: 'Invoice Sent',
        message: `Your invoice ${invoice.invoice_number} has been sent to ${invoice.recipient_identifier}`,
        actionUrl: `/wallet?tab=invoices`,
        actionLabel: 'View Invoice'
      });
    }
  }

  static async getInvoiceByToken(token: string): Promise<RemoteInvoice | null> {
    const { data, error } = await supabase
      .from('remote_invoices')
      .select('*')
      .eq('payment_token', token)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }

    if (data.status === 'sent' && !data.viewed_at) {
      await supabase
        .from('remote_invoices')
        .update({
          status: 'viewed',
          viewed_at: new Date().toISOString()
        })
        .eq('id', data.id);

      data.status = 'viewed';
      data.viewed_at = new Date().toISOString();
    }

    return data;
  }

  static async getInvoiceSplits(invoiceId: string): Promise<RemoteInvoiceSplit[]> {
    const { data, error } = await supabase
      .from('remote_invoice_splits')
      .select('*')
      .eq('remote_invoice_id', invoiceId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  }

  static async getUserSentInvoices(userId: string, limit: number = 20): Promise<RemoteInvoice[]> {
    const { data, error } = await supabase
      .from('remote_invoices')
      .select('*')
      .eq('sender_user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data || [];
  }

  static async getUserReceivedInvoices(userId: string, limit: number = 20): Promise<RemoteInvoice[]> {
    const { data, error } = await supabase
      .from('remote_invoices')
      .select('*')
      .eq('recipient_user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data || [];
  }

  static async processPayment(
    invoiceId: string,
    paymentMethod: string,
    paymentProcessor: string,
    processorPaymentId: string
  ): Promise<void> {
    const { data: payment, error: paymentError } = await supabase
      .from('remote_invoice_payments')
      .insert({
        remote_invoice_id: invoiceId,
        payment_method: paymentMethod,
        processor: paymentProcessor,
        processor_payment_id: processorPaymentId,
        processor_status: 'processing',
        status: 'processing',
        amount: 0, // Will be updated by webhook
        currency: 'AUD'
      })
      .select()
      .single();

    if (paymentError) throw paymentError;

    const { error: invoiceError } = await supabase
      .from('remote_invoices')
      .update({
        payment_processor: paymentProcessor,
        payment_processor_id: processorPaymentId
      })
      .eq('id', invoiceId);

    if (invoiceError) throw invoiceError;
  }

  static async handlePaymentSuccess(invoiceId: string): Promise<void> {
    const { data: invoice, error: fetchError } = await supabase
      .from('remote_invoices')
      .select('*, remote_invoice_splits(*)')
      .eq('id', invoiceId)
      .single();

    if (fetchError) throw fetchError;

    const { error: updateError } = await supabase
      .from('remote_invoices')
      .update({
        status: 'paid',
        paid_at: new Date().toISOString()
      })
      .eq('id', invoiceId);

    if (updateError) throw updateError;

    if (invoice.enable_split && invoice.split_requires_acceptance) {
      const { data: allAccepted } = await supabase
        .rpc('all_splits_accepted', { invoice_id: invoiceId });

      if (allAccepted) {
        await this.releaseInvoiceFunds(invoiceId);
      } else {
        await supabase
          .from('remote_invoices')
          .update({ status: 'escrow' })
          .eq('id', invoiceId);

        await this.createNotification({
          invoiceId,
          recipientUserId: invoice.sender_user_id,
          notificationType: 'funds_released',
          title: 'Payment Held in Escrow',
          message: `Payment for invoice ${invoice.invoice_number} is held pending split acceptances`,
          actionUrl: `/wallet?tab=invoices`,
          actionLabel: 'View Details'
        });
      }
    } else {
      await this.releaseInvoiceFunds(invoiceId);
    }
  }

  static async releaseInvoiceFunds(invoiceId: string): Promise<void> {
    const { error: releaseError } = await supabase
      .from('remote_invoices')
      .update({
        status: 'released',
        released_at: new Date().toISOString(),
        auto_released: true
      })
      .eq('id', invoiceId);

    if (releaseError) throw releaseError;

    const { data: success, error: distributeError } = await supabase
      .rpc('distribute_invoice_funds', { invoice_id: invoiceId });

    if (distributeError) throw distributeError;

    const { data: invoice } = await supabase
      .from('remote_invoices')
      .select('*, remote_invoice_splits(*)')
      .eq('id', invoiceId)
      .single();

    if (invoice) {
      await this.createNotification({
        invoiceId,
        recipientUserId: invoice.sender_user_id,
        notificationType: 'funds_released',
        title: 'Payment Released',
        message: `Paid by ${invoice.recipient_name || invoice.recipient_identifier}. Funds released.`,
        actionUrl: `/wallet?tab=invoices`,
        actionLabel: 'View Details'
      });

      for (const split of invoice.remote_invoice_splits || []) {
        await this.createNotification({
          invoiceId,
          recipientUserId: split.recipient_user_id,
          notificationType: 'funds_received',
          title: 'Payment Received',
          message: `You received ${invoice.currency}${split.calculated_amount.toFixed(2)} from Invoice ${invoice.invoice_number}`,
          actionUrl: `/wallet`,
          actionLabel: 'View Wallet'
        });
      }
    }
  }

  static async acceptSplit(splitId: string, userId: string): Promise<void> {
    const { error } = await supabase
      .from('remote_invoice_splits')
      .update({
        acceptance_status: 'accepted',
        accepted_at: new Date().toISOString()
      })
      .eq('id', splitId)
      .eq('recipient_user_id', userId)
      .eq('acceptance_status', 'pending');

    if (error) throw error;

    const { data: split } = await supabase
      .from('remote_invoice_splits')
      .select('remote_invoice_id')
      .eq('id', splitId)
      .single();

    if (split) {
      const { data: allAccepted } = await supabase
        .rpc('all_splits_accepted', { invoice_id: split.remote_invoice_id });

      if (allAccepted) {
        const { data: invoice } = await supabase
          .from('remote_invoices')
          .select('status')
          .eq('id', split.remote_invoice_id)
          .single();

        if (invoice && invoice.status === 'escrow') {
          await this.releaseInvoiceFunds(split.remote_invoice_id);
        }
      }
    }
  }

  static async cancelInvoice(invoiceId: string, userId: string): Promise<void> {
    const { error } = await supabase
      .from('remote_invoices')
      .update({
        status: 'cancelled',
        cancelled_at: new Date().toISOString()
      })
      .eq('id', invoiceId)
      .eq('sender_user_id', userId)
      .in('status', ['draft', 'sent', 'viewed']);

    if (error) throw error;
  }

  private static async createNotification(params: {
    invoiceId: string;
    recipientUserId: string;
    notificationType: string;
    title: string;
    message: string;
    actionUrl?: string;
    actionLabel?: string;
  }): Promise<void> {
    const { error } = await supabase
      .from('remote_invoice_notifications')
      .insert({
        remote_invoice_id: params.invoiceId,
        recipient_user_id: params.recipientUserId,
        notification_type: params.notificationType,
        title: params.title,
        message: params.message,
        action_url: params.actionUrl,
        action_label: params.actionLabel,
        status: 'sent',
        sent_at: new Date().toISOString()
      });

    if (error) console.error('Failed to create notification:', error);
  }

  static async getUserNotifications(userId: string, limit: number = 20): Promise<RemoteInvoiceNotification[]> {
    const { data, error } = await supabase
      .from('remote_invoice_notifications')
      .select('*')
      .eq('recipient_user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data || [];
  }

  static async markNotificationRead(notificationId: string, userId: string): Promise<void> {
    const { error } = await supabase
      .from('remote_invoice_notifications')
      .update({
        status: 'read',
        read_at: new Date().toISOString()
      })
      .eq('id', notificationId)
      .eq('recipient_user_id', userId);

    if (error) throw error;
  }

  static async createInvoiceFromCheckout(params: {
    senderUserId: string;
    recipientIdentifier: string;
    cartItems: Array<{
      id: string;
      name: string;
      price: number;
      quantity: number;
      image_url?: string;
    }>;
    totalAmount: number;
    currency: 'USD' | 'AUD' | 'EUR';
    memo?: string;
    duePreset?: 'today' | '3_days' | '7_days' | 'custom';
    splitConfig?: any[];
    autoRelease?: boolean;
  }): Promise<string> {
    const { data, error } = await supabase
      .rpc('create_invoice_from_checkout', {
        p_sender_user_id: params.senderUserId,
        p_recipient_identifier: params.recipientIdentifier,
        p_cart_items: params.cartItems,
        p_total_amount: params.totalAmount,
        p_currency: params.currency,
        p_memo: params.memo || null,
        p_due_preset: params.duePreset || '3_days',
        p_split_config: params.splitConfig || null,
        p_auto_release: params.autoRelease ?? true
      });

    if (error) throw error;
    return data as string;
  }

  static async getCliqueContacts(userId: string, searchTerm?: string, limit: number = 10): Promise<CliqueContact[]> {
    const { data, error } = await supabase
      .rpc('get_clique_contacts', {
        p_user_id: userId,
        p_search_term: searchTerm || null,
        p_limit: limit
      });

    if (error) throw error;
    return (data || []).map((row: any) => ({
      id: row.contact_id,
      contact_handle: row.contact_handle,
      contact_name: row.contact_name,
      has_active_contract: row.has_contract,
      is_favorite: row.is_favorite,
      is_frequent: row.is_frequent,
      last_invoice_sent_at: row.last_invoice_date,
      relationship_type: 'friend',
      contract_id: undefined
    }));
  }

  static async addCliqueContact(params: {
    userId: string;
    contactHandle: string;
    contactName: string;
    contactEmail?: string;
    contactPhone?: string;
    relationshipType?: 'friend' | 'collaborator' | 'vendor' | 'client' | 'family' | 'other';
    isFavorite?: boolean;
  }): Promise<CliqueContact> {
    const { data, error } = await supabase
      .from('clique_contacts')
      .insert({
        user_id: params.userId,
        contact_handle: params.contactHandle,
        contact_name: params.contactName,
        contact_email: params.contactEmail,
        contact_phone: params.contactPhone,
        relationship_type: params.relationshipType || 'friend',
        is_favorite: params.isFavorite || false
      })
      .select()
      .single();

    if (error) throw error;
    return {
      id: data.id,
      contact_handle: data.contact_handle,
      contact_name: data.contact_name,
      contact_email: data.contact_email,
      contact_phone: data.contact_phone,
      relationship_type: data.relationship_type,
      has_active_contract: data.has_active_contract,
      is_favorite: data.is_favorite,
      is_frequent: data.is_frequent,
      last_invoice_sent_at: data.last_invoice_sent_at
    };
  }

  static async autoReconcilePayment(invoiceId: string): Promise<void> {
    const { error } = await supabase
      .rpc('auto_reconcile_invoice_payment', {
        p_invoice_id: invoiceId
      });

    if (error) throw error;
  }
}
