import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  DollarSign,
  Users,
  Send,
  FileText,
  Plus,
  Trash2,
  CheckCircle,
  Mail,
  MessageSquare,
  Link as LinkIcon,
  Copy,
  Calendar,
  CreditCard,
  Building,
  Smartphone,
  Wallet,
  Star,
  Clock,
  Zap,
  ShoppingBag,
} from 'lucide-react';
import { RemoteInvoiceService, CliqueContact } from '../services/remoteInvoiceService';
import { Button } from './Button';

type InvoiceStep = 'details' | 'split' | 'delivery' | 'confirmation';
type DeliveryMethod = 'in_app_dm' | 'sms' | 'email' | 'link_share';
type DuePreset = 'today' | '3_days' | '7_days' | 'custom';

interface SplitParticipant {
  id: string;
  name: string;
  handle: string;
  avatar?: string;
  shareType: 'percentage' | 'fixed';
  sharePercentage?: number;
  shareFixedAmount?: number;
  requiresAcceptance: boolean;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image_url?: string;
}

interface RemoteInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  userId: string;
  userName: string;
  userHandle: string;
  sourceType?: 'wallet' | 'checkout';
  cartItems?: CartItem[];
  prefilledAmount?: number;
  prefilledMemo?: string;
}

export const RemoteInvoiceModal: React.FC<RemoteInvoiceModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  userId,
  userName,
  userHandle,
  sourceType = 'wallet',
  cartItems = [],
  prefilledAmount,
  prefilledMemo,
}) => {
  const [currentStep, setCurrentStep] = useState<InvoiceStep>('details');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState<'USD' | 'AUD' | 'EUR'>('AUD');
  const [recipient, setRecipient] = useState('');
  const [memo, setMemo] = useState('');
  const [description, setDescription] = useState('');
  const [reference, setReference] = useState('');
  const [enableSplit, setEnableSplit] = useState(false);
  const [participants, setParticipants] = useState<SplitParticipant[]>([]);
  const [splitRequiresAcceptance, setSplitRequiresAcceptance] = useState(true);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('link_share');
  const [invoiceLink, setInvoiceLink] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');

  const [duePreset, setDuePreset] = useState<DuePreset>('3_days');
  const [customDueDate, setCustomDueDate] = useState('');
  const [autoRelease, setAutoRelease] = useState(true);
  const [allowedPaymentMethods, setAllowedPaymentMethods] = useState<string[]>([
    'card',
    'bank',
    'apple_pay',
    'google_pay',
    'wallet',
  ]);

  const [contactSearch, setContactSearch] = useState('');
  const [cliqueContacts, setCliqueContacts] = useState<CliqueContact[]>([]);
  const [showContactDropdown, setShowContactDropdown] = useState(false);
  const [loadingContacts, setLoadingContacts] = useState(false);
  const [invoiceType, setInvoiceType] = useState<'reimbursement' | 'earnings'>(
    sourceType === 'checkout' ? 'reimbursement' : 'earnings'
  );

  useEffect(() => {
    if (prefilledAmount) {
      setAmount(prefilledAmount.toString());
    }
    if (prefilledMemo) {
      setMemo(prefilledMemo);
    }
  }, [prefilledAmount, prefilledMemo]);

  useEffect(() => {
    if (contactSearch.length > 0) {
      loadCliqueContacts(contactSearch);
    } else {
      loadCliqueContacts();
    }
  }, [contactSearch]);

  const loadCliqueContacts = async (search?: string) => {
    try {
      setLoadingContacts(true);
      const contacts = await RemoteInvoiceService.getCliqueContacts(userId, search, 10);
      setCliqueContacts(contacts);
    } catch (error) {
      console.error('Error loading contacts:', error);
    } finally {
      setLoadingContacts(false);
    }
  };

  const selectContact = (contact: CliqueContact) => {
    setRecipient(contact.contact_handle);
    setContactSearch(contact.contact_handle);
    setShowContactDropdown(false);
    if (contact.has_active_contract) {
      setSplitRequiresAcceptance(false);
    }
  };

  const numericAmount = parseFloat(amount) || 0;
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addParticipant = () => {
    const newParticipant: SplitParticipant = {
      id: Date.now().toString(),
      name: '',
      handle: '',
      shareType: 'percentage',
      sharePercentage: 0,
      requiresAcceptance: splitRequiresAcceptance,
    };
    setParticipants([...participants, newParticipant]);
  };

  const removeParticipant = (id: string) => {
    setParticipants(participants.filter((p) => p.id !== id));
  };

  const updateParticipant = (id: string, updates: Partial<SplitParticipant>) => {
    setParticipants(
      participants.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const totalSplitPercentage = participants.reduce(
    (sum, p) => sum + (p.shareType === 'percentage' ? p.sharePercentage || 0 : 0),
    0
  );

  const totalSplitFixed = participants.reduce(
    (sum, p) => sum + (p.shareType === 'fixed' ? p.shareFixedAmount || 0 : 0),
    0
  );

  const isSplitValid =
    !enableSplit ||
    participants.length === 0 ||
    (participants.some((p) => p.shareType === 'percentage') &&
      Math.abs(totalSplitPercentage - 100) < 0.01) ||
    (participants.some((p) => p.shareType === 'fixed') &&
      Math.abs(totalSplitFixed - numericAmount) < 0.01);

  const togglePaymentMethod = (method: string) => {
    if (allowedPaymentMethods.includes(method)) {
      if (allowedPaymentMethods.length > 1) {
        setAllowedPaymentMethods(allowedPaymentMethods.filter((m) => m !== method));
      }
    } else {
      setAllowedPaymentMethods([...allowedPaymentMethods, method]);
    }
  };

  const getDueDescription = () => {
    switch (duePreset) {
      case 'today':
        return 'due in 23 hours';
      case '3_days':
        return 'due in 3 days';
      case '7_days':
        return 'due in 7 days';
      case 'custom':
        return customDueDate ? `due ${customDueDate}` : 'select date';
      default:
        return '';
    }
  };

  const handleNext = () => {
    if (currentStep === 'details' && numericAmount > 0 && recipient) {
      setCurrentStep(enableSplit ? 'split' : 'delivery');
    } else if (currentStep === 'split' && isSplitValid) {
      setCurrentStep('delivery');
    } else if (currentStep === 'delivery') {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep === 'split') {
      setCurrentStep('details');
    } else if (currentStep === 'delivery') {
      setCurrentStep(enableSplit ? 'split' : 'details');
    } else if (currentStep === 'confirmation') {
      setCurrentStep('delivery');
    }
  };

  const handleSubmit = async () => {
    try {
      const invoice = await RemoteInvoiceService.createInvoice({
        senderUserId: userId,
        senderName: userName,
        senderHandle: userHandle,
        recipientIdentifier: recipient,
        amount: numericAmount,
        currency,
        memo,
        description,
        reference,
        enableSplit,
        splitRequiresAcceptance,
        splits: participants.map((p) => ({
          recipientUserId: p.id,
          recipientName: p.name,
          recipientHandle: p.handle,
          recipientAvatar: p.avatar,
          shareType: p.shareType,
          sharePercentage: p.sharePercentage,
          shareFixedAmount: p.shareFixedAmount,
          requiresAcceptance: p.requiresAcceptance,
        })),
        deliveryMethod,
        allowedPaymentMethods,
      });

      await RemoteInvoiceService.sendInvoice(invoice.id);

      setInvoiceLink(invoice.payment_link || '');
      setInvoiceNumber(invoice.invoice_number);
      setCurrentStep('confirmation');

      if (onSuccess) {
        await onSuccess();
      }
    } catch (error: any) {
      console.error('Error creating invoice:', error);
      alert(`Failed to create invoice: ${error.message || 'Unknown error'}`);
    }
  };

  const handleClose = () => {
    setCurrentStep('details');
    setAmount('');
    setRecipient('');
    setMemo('');
    setDescription('');
    setReference('');
    setEnableSplit(false);
    setParticipants([]);
    setDuePreset('3_days');
    setAutoRelease(true);
    setAllowedPaymentMethods(['card', 'bank', 'apple_pay', 'google_pay', 'wallet']);
    onClose();
  };

  const copyLink = () => {
    navigator.clipboard.writeText(invoiceLink);
    alert('Link copied to clipboard!');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={handleClose}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 tesla-transition z-10"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>

          <div className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                {sourceType === 'checkout' ? (
                  <ShoppingBag className="w-6 h-6 text-white" />
                ) : (
                  <Send className="w-6 h-6 text-white" />
                )}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {sourceType === 'checkout' ? 'Send to Friend' : 'Send Invoice'}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {sourceType === 'checkout'
                    ? 'Send this cart to a friend or Clique+ member'
                    : 'Request payment from a friend'}
                </p>
              </div>
            </div>

            {currentStep !== 'confirmation' && (
              <div className="flex items-center gap-2 mb-8">
                {(['details', 'split', 'delivery'] as InvoiceStep[]).map((step, index) => {
                  if (step === 'split' && !enableSplit) return null;
                  const isActive = currentStep === step;
                  const isCompleted =
                    (['details', 'split', 'delivery'] as InvoiceStep[]).indexOf(currentStep) >
                    (['details', 'split', 'delivery'] as InvoiceStep[]).indexOf(step);

                  return (
                    <div key={step} className="flex items-center flex-1">
                      <div
                        className={`flex items-center justify-center w-8 h-8 rounded-full ${
                          isActive
                            ? 'bg-blue-600 text-white'
                            : isCompleted
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-400'
                        }`}
                      >
                        {isCompleted ? <CheckCircle className="w-5 h-5" /> : index + 1}
                      </div>
                      {index < 2 && (
                        <div
                          className={`flex-1 h-1 mx-2 ${
                            isCompleted ? 'bg-green-600' : 'bg-gray-200 dark:bg-gray-700'
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {currentStep === 'details' && (
              <div className="space-y-6">
                {sourceType === 'checkout' && cartItems.length > 0 && (
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700">
                    <div className="flex items-center gap-2 mb-3">
                      <ShoppingBag className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      <h4 className="font-semibold text-gray-900 dark:text-white">Cart Summary</h4>
                    </div>
                    <div className="space-y-2">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-gray-700 dark:text-gray-300">
                            {item.name} x{item.quantity}
                          </span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            ${item.price.toFixed(2)}
                          </span>
                        </div>
                      ))}
                      <div className="pt-2 border-t border-gray-200 dark:border-gray-700 flex justify-between font-semibold">
                        <span>Total</span>
                        <span>${cartTotal.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Amount
                  </label>
                  <div className="flex gap-3">
                    <div className="flex-1 relative">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        disabled={sourceType === 'checkout' && cartTotal > 0}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                      />
                    </div>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value as 'USD' | 'AUD' | 'EUR')}
                      className="px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="AUD">AUD</option>
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                    </select>
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Send to (email, phone, or @handle)
                  </label>
                  <input
                    type="text"
                    value={contactSearch}
                    onChange={(e) => {
                      setContactSearch(e.target.value);
                      setRecipient(e.target.value);
                      setShowContactDropdown(true);
                    }}
                    onFocus={() => setShowContactDropdown(true)}
                    placeholder="friend@example.com or @username"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {showContactDropdown && cliqueContacts.length > 0 && (
                    <div className="absolute z-10 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                      {cliqueContacts.map((contact) => (
                        <button
                          key={contact.id}
                          onClick={() => selectContact(contact)}
                          className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 tesla-transition"
                        >
                          <div className="flex-1 text-left">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-gray-900 dark:text-white">
                                {contact.contact_handle}
                              </span>
                              {contact.is_favorite && (
                                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                              )}
                            </div>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {contact.contact_name}
                              {contact.has_active_contract && ' • Clique+ member'}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Memo (What's this for?)
                  </label>
                  <input
                    type="text"
                    value={memo}
                    onChange={(e) => setMemo(e.target.value)}
                    placeholder="e.g., Bali outfits + dinner"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Due Date
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: 'today' as DuePreset, label: 'Today', desc: 'due in 23h' },
                      { value: '3_days' as DuePreset, label: '3 Days', desc: 'default' },
                      { value: '7_days' as DuePreset, label: '7 Days', desc: 'due in 7d' },
                      { value: 'custom' as DuePreset, label: 'Custom', desc: 'pick date' },
                    ].map((preset) => (
                      <button
                        key={preset.value}
                        onClick={() => setDuePreset(preset.value)}
                        className={`p-3 rounded-xl border-2 tesla-transition text-left ${
                          duePreset === preset.value
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-sm text-gray-900 dark:text-white">
                            {preset.label}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{preset.desc}</p>
                      </button>
                    ))}
                  </div>
                  {duePreset === 'custom' && (
                    <input
                      type="date"
                      value={customDueDate}
                      onChange={(e) => setCustomDueDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full mt-3 px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  )}
                </div>

                <div className="space-y-4">
                  {sourceType === 'checkout' && (
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                      <label className="text-sm font-medium text-gray-900 dark:text-white mb-3 block">
                        Invoice Type
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setInvoiceType('reimbursement')}
                          className={`p-3 rounded-lg border-2 tesla-transition text-left ${
                            invoiceType === 'reimbursement'
                              ? 'border-blue-600 bg-white dark:bg-gray-800'
                              : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700'
                          }`}
                        >
                          <div className="font-medium text-sm text-gray-900 dark:text-white mb-1">
                            Reimbursement
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            No platform share (0%)
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => setInvoiceType('earnings')}
                          className={`p-3 rounded-lg border-2 tesla-transition text-left ${
                            invoiceType === 'earnings'
                              ? 'border-blue-600 bg-white dark:bg-gray-800'
                              : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700'
                          }`}
                        >
                          <div className="font-medium text-sm text-gray-900 dark:text-white mb-1">
                            Earnings
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            20% platform share
                          </p>
                        </button>
                      </div>
                      <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg mt-3">
                        <p className="text-xs font-medium text-blue-900 dark:text-blue-100 mb-1">
                          Help tip:
                        </p>
                        <p className="text-xs text-blue-800 dark:text-blue-200">
                          {invoiceType === 'reimbursement'
                            ? '💡 Reimbursement = no platform share. Cart payments on your behalf (100% to you after fees).'
                            : '💰 Earnings = 20% platform share before splits. Revenue-share advance or service income (80% to you after fees).'}
                        </p>
                      </div>
                    </div>
                  )}

                  <label className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoRelease}
                      onChange={(e) => setAutoRelease(e.target.checked)}
                      className="w-5 h-5 mt-0.5 rounded border-gray-300 text-green-600 focus:ring-green-500"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Zap className="w-4 h-4 text-green-600" />
                        <span className="font-medium text-sm text-gray-900 dark:text-white">
                          Auto-release funds immediately
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        Release to all parties instantly after payment. No escrow hold.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={enableSplit}
                      onChange={(e) => setEnableSplit(e.target.checked)}
                      className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Split payment with others
                    </span>
                  </label>
                </div>
              </div>
            )}

            {currentStep === 'split' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Split Details</h3>
                  <Button onClick={addParticipant} size="sm" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Person
                  </Button>
                </div>

                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                  <p className="text-xs text-blue-800 dark:text-blue-200">
                    Collaborators must accept within 72 hours; otherwise your share stays in escrow.
                  </p>
                </div>

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={splitRequiresAcceptance}
                    onChange={(e) => setSplitRequiresAcceptance(e.target.checked)}
                    className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Require acceptance for all splits (default ON for one-offs, OFF for Clique+ contracts)
                  </span>
                </label>

                <div className="space-y-4">
                  {participants.map((participant) => (
                    <div
                      key={participant.id}
                      className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl space-y-3"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="text"
                          value={participant.handle}
                          onChange={(e) =>
                            updateParticipant(participant.id, { handle: e.target.value })
                          }
                          placeholder="@username"
                          className="flex-1 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
                        />
                        <button
                          onClick={() => removeParticipant(participant.id)}
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg tesla-transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex gap-3">
                        <select
                          value={participant.shareType}
                          onChange={(e) =>
                            updateParticipant(participant.id, {
                              shareType: e.target.value as 'percentage' | 'fixed',
                            })
                          }
                          className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
                        >
                          <option value="percentage">Percentage</option>
                          <option value="fixed">Fixed Amount</option>
                        </select>

                        <input
                          type="number"
                          value={
                            participant.shareType === 'percentage'
                              ? participant.sharePercentage || ''
                              : participant.shareFixedAmount || ''
                          }
                          onChange={(e) =>
                            updateParticipant(participant.id, {
                              [participant.shareType === 'percentage'
                                ? 'sharePercentage'
                                : 'shareFixedAmount']: parseFloat(e.target.value) || 0,
                            })
                          }
                          placeholder={participant.shareType === 'percentage' ? '0%' : '0.00'}
                          className="flex-1 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
                        />
                      </div>

                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={participant.requiresAcceptance}
                          onChange={(e) =>
                            updateParticipant(participant.id, {
                              requiresAcceptance: e.target.checked,
                            })
                          }
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Requires acceptance
                        </span>
                      </label>
                    </div>
                  ))}
                </div>

                {!isSplitValid && (
                  <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <p className="text-sm text-red-600 dark:text-red-400">
                      {participants.some((p) => p.shareType === 'percentage')
                        ? `Total split is ${totalSplitPercentage.toFixed(1)}%. Must equal 100%.`
                        : `Total exceeds net amount by ${currency}${Math.abs(totalSplitFixed - numericAmount).toFixed(2)}`}
                    </p>
                  </div>
                )}
              </div>
            )}

            {currentStep === 'delivery' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Allowed Payment Methods
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-4">
                    Select which payment methods the payer can use
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'card', icon: CreditCard, label: 'Card', desc: 'Visa, Mastercard, Amex' },
                      { id: 'bank', icon: Building, label: 'Bank Transfer', desc: '1-3 business days' },
                      { id: 'apple_pay', icon: Smartphone, label: 'Apple Pay', desc: 'Instant' },
                      { id: 'google_pay', icon: Smartphone, label: 'Google Pay', desc: 'Instant' },
                      { id: 'wallet', icon: Wallet, label: 'FP Wallet', desc: 'Instant' },
                    ].map((method) => (
                      <label
                        key={method.id}
                        className={`p-3 rounded-xl border-2 cursor-pointer tesla-transition ${
                          allowedPaymentMethods.includes(method.id)
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            checked={allowedPaymentMethods.includes(method.id)}
                            onChange={() => togglePaymentMethod(method.id)}
                            className="w-4 h-4 mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <method.icon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                              <span className="text-sm font-medium text-gray-900 dark:text-white">
                                {method.label}
                              </span>
                            </div>
                            <p className="text-xs text-gray-600 dark:text-gray-400">{method.desc}</p>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3">How to send?</h3>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: 'link_share', icon: LinkIcon, label: 'Share Link' },
                      { value: 'in_app_dm', icon: MessageSquare, label: 'In-App DM' },
                      { value: 'email', icon: Mail, label: 'Email' },
                      { value: 'sms', icon: MessageSquare, label: 'SMS' },
                    ].map((method) => (
                      <button
                        key={method.value}
                        onClick={() => setDeliveryMethod(method.value as DeliveryMethod)}
                        className={`p-4 rounded-xl border-2 tesla-transition ${
                          deliveryMethod === method.value
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                        }`}
                      >
                        <method.icon
                          className={`w-6 h-6 mx-auto mb-2 ${
                            deliveryMethod === method.value ? 'text-blue-600' : 'text-gray-400'
                          }`}
                        />
                        <p
                          className={`text-sm font-medium ${
                            deliveryMethod === method.value
                              ? 'text-blue-600'
                              : 'text-gray-600 dark:text-gray-400'
                          }`}
                        >
                          {method.label}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
                  <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Summary</h4>
                  <div className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
                    <p>
                      Amount: {currency} {numericAmount.toFixed(2)}
                    </p>
                    <p>To: {recipient}</p>
                    {memo && <p>For: {memo}</p>}
                    {sourceType === 'checkout' && (
                      <p>
                        Type: {invoiceType === 'reimbursement' ? 'Reimbursement (0% share)' : 'Earnings (20% share)'}
                      </p>
                    )}
                    <p>Due: {getDueDescription()}</p>
                    <p>Auto-release: {autoRelease ? 'Yes' : 'No'}</p>
                    <p>Payment methods: {allowedPaymentMethods.length} enabled</p>
                    {enableSplit && participants.length > 0 && (
                      <p>
                        Split with {participants.length} {participants.length === 1 ? 'person' : 'people'}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 'confirmation' && (
              <div className="space-y-6 text-center">
                <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Invoice Sent!
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    Invoice #{invoiceNumber} has been created and sent
                  </p>
                  <div className="inline-block px-4 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                    <p className="text-sm font-medium text-green-800 dark:text-green-200">
                      {autoRelease
                        ? '✨ Funds release instantly when paid'
                        : enableSplit && splitRequiresAcceptance
                        ? '⏳ Awaiting split acceptance. Auto-revert in 14 days.'
                        : '🔒 Funds will be held in escrow pending acceptance'}
                    </p>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-3">
                    We'll notify you when the invoice is viewed and paid.
                  </p>
                </div>

                {deliveryMethod === 'link_share' && invoiceLink && (
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Payment Link:</p>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={invoiceLink}
                        readOnly
                        className="flex-1 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
                      />
                      <Button onClick={copyLink} size="sm" variant="outline">
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                )}

                <Button onClick={handleClose} className="w-full">
                  Done
                </Button>
              </div>
            )}

            {currentStep !== 'confirmation' && (
              <div className="flex gap-3 mt-8">
                {currentStep !== 'details' && (
                  <Button onClick={handleBack} variant="outline" className="flex-1">
                    Back
                  </Button>
                )}
                <Button
                  onClick={handleNext}
                  disabled={
                    (currentStep === 'details' && (!numericAmount || !recipient)) ||
                    (currentStep === 'split' && !isSplitValid) ||
                    (currentStep === 'delivery' && allowedPaymentMethods.length === 0)
                  }
                  className="flex-1"
                >
                  {currentStep === 'delivery' ? 'Send Invoice' : 'Continue'}
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
