import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  DollarSign,
  Users,
  MapPin,
  FileText,
  CheckCircle,
  Brain,
  Plus,
  Trash2,
  Lock,
  Unlock,
  Calendar,
  Clock,
  AlertCircle,
  Copy,
  Share2,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { WalletService } from '../services/walletService';
import { PayoutService } from '../services/payoutService';

type PayoutStep = 'amount' | 'split' | 'destination' | 'review' | 'confirmation';
type EarningsSource = 'affiliate' | 'resale' | 'licensing' | 'services' | 'tips';
type SplitType = 'revenue_sharing' | 'one_off';
type SplitMethod = 'percentage' | 'fixed';
type PartyRole = 'origin' | 'collaborator' | 'editor' | 'publisher' | 'agent';

interface LOOPSuggestion {
  amount: number;
  label: string;
  reason: string;
}

interface SplitParticipant {
  id: string;
  name: string;
  handle: string;
  avatar?: string;
  role: PartyRole;
  sharePercentage?: number;
  shareFixed?: number;
  destination: string;
  requireAcceptance: boolean;
  status: 'pending' | 'accepted' | 'auto' | 'locked';
}

interface PayoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  availableBalance: number;
  onSuccess?: () => void;
}

export const PayoutModal: React.FC<PayoutModalProps> = ({
  isOpen,
  onClose,
  userId,
  availableBalance,
  onSuccess,
}) => {
  const [currentStep, setCurrentStep] = useState<PayoutStep>('amount');
  const [amount, setAmount] = useState('');
  const [selectedSources, setSelectedSources] = useState<EarningsSource[]>([]);
  const [notes, setNotes] = useState('');
  const [loopSuggestions, setLoopSuggestions] = useState<LOOPSuggestion[]>([]);

  const [enableSplit, setEnableSplit] = useState(false);
  const [splitType, setSplitType] = useState<SplitType>('one_off');
  const [splitMethod, setSplitMethod] = useState<SplitMethod>('percentage');
  const [participants, setParticipants] = useState<SplitParticipant[]>([]);
  const [honorCliqueContract, setHonorCliqueContract] = useState(false);

  const [selectedDestination, setSelectedDestination] = useState('bank_au');
  const [schedule, setSchedule] = useState<'now' | 'eod' | 'weekly' | 'monthly'>('now');

  const [sendAsInvoice, setSendAsInvoice] = useState(false);
  const [invoiceRecipient, setInvoiceRecipient] = useState('');
  const [invoiceDue, setInvoiceDue] = useState<'today' | '3days' | '7days' | 'custom'>('7days');
  const [invoiceMemo, setInvoiceMemo] = useState('');
  const [autoRelease, setAutoRelease] = useState(true);

  const [payoutId, setPayoutId] = useState('');
  const [invoiceLink, setInvoiceLink] = useState('');
  const [showAddDestinationModal, setShowAddDestinationModal] = useState(false);
  const [usdBalance, setUsdBalance] = useState(0);
  const [eurBalance, setEurBalance] = useState(0);
  const [fxRate, setFxRate] = useState({ usd: 0.65, eur: 0.60 });

  const platformShare = 0.20;
  const networkFees = 2.50;

  const sources: { value: EarningsSource; label: string }[] = [
    { value: 'affiliate', label: 'Affiliate' },
    { value: 'resale', label: 'Resale' },
    { value: 'licensing', label: 'Licensing' },
    { value: 'services', label: 'Services' },
    { value: 'tips', label: 'Tips' },
  ];

  const cliqueMembers = [
    { id: '1', name: 'Sarah Chen', handle: '@sarahc', avatar: 'https://i.pravatar.cc/150?img=1', role: 'collaborator' as PartyRole },
    { id: '2', name: 'Marcus Johnson', handle: '@marcusj', avatar: 'https://i.pravatar.cc/150?img=2', role: 'editor' as PartyRole },
    { id: '3', name: 'Emily Rodriguez', handle: '@emilyrod', avatar: 'https://i.pravatar.cc/150?img=3', role: 'publisher' as PartyRole },
  ];

  useEffect(() => {
    if (isOpen) {
      loadLOOPSuggestions();
      loadMultiCurrencyBalances();
    }
  }, [isOpen]);

  const loadMultiCurrencyBalances = async () => {
    try {
      const wallet = await WalletService.getWalletAccount(userId);
      if (wallet) {
        setUsdBalance(wallet.balance_usd || 0);
        setEurBalance(wallet.balance_eur || 0);
      }
    } catch (error) {
      console.error('Error loading currency balances:', error);
    }
  };

  const loadLOOPSuggestions = async () => {
    try {
      const payouts = await WalletService.getPayoutRequests(userId);
      const completedPayouts = payouts.filter((p) => p.status === 'completed');

      const suggestions: LOOPSuggestion[] = [];

      if (completedPayouts.length > 0) {
        const lastPayout = completedPayouts[0];
        suggestions.push({
          amount: lastPayout.amount_usd,
          label: `Last payout`,
          reason: `A$${lastPayout.amount_usd.toFixed(0)}`,
        });

        const last7Days = completedPayouts.slice(0, 7);
        if (last7Days.length > 0) {
          const avg = last7Days.reduce((sum, p) => sum + p.amount_usd, 0) / last7Days.length;
          suggestions.push({
            amount: Math.round(avg),
            label: '7-day avg',
            reason: `A$${Math.round(avg)}`,
          });
        }
      }

      const monthToDate = completedPayouts
        .filter((p) => {
          const date = new Date(p.created_at);
          const now = new Date();
          return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
        })
        .reduce((sum, p) => sum + p.amount_usd, 0);

      if (monthToDate > 0) {
        suggestions.push({
          amount: monthToDate,
          label: 'Month-to-date',
          reason: `A$${Math.round(monthToDate)}`,
        });
      }

      suggestions.push({
        amount: availableBalance,
        label: 'Max available',
        reason: `A$${availableBalance.toFixed(0)}`,
      });

      setLoopSuggestions(suggestions);
    } catch (error) {
      console.error('Error loading LOOP suggestions:', error);
    }
  };

  const grossAmount = parseFloat(amount) || 0;
  const platformFee = grossAmount * platformShare;
  const netDistributable = Math.max(0, grossAmount - platformFee - networkFees);

  const toggleSource = (source: EarningsSource) => {
    setSelectedSources((prev) =>
      prev.includes(source) ? prev.filter((s) => s !== source) : [...prev, source]
    );
  };

  const toggleParticipantLock = (id: string) => {
    setParticipants(
      participants.map((p) =>
        p.id === id
          ? { ...p, status: p.status === 'locked' ? 'pending' : 'locked' }
          : p
      )
    );
  };

  const addParticipant = (member: typeof cliqueMembers[0]) => {
    const newParticipant: SplitParticipant = {
      ...member,
      sharePercentage: splitMethod === 'percentage' ? 0 : undefined,
      shareFixed: splitMethod === 'fixed' ? 0 : undefined,
      destination: 'wallet',
      requireAcceptance: splitType === 'one_off',
      status: splitType === 'revenue_sharing' && honorCliqueContract ? 'auto' : 'pending',
    };
    setParticipants([...participants, newParticipant]);
  };

  const removeParticipant = (id: string) => {
    setParticipants(participants.filter((p) => p.id !== id));
  };

  const updateParticipantShare = (id: string, value: number) => {
    setParticipants(
      participants.map((p) =>
        p.id === id
          ? {
              ...p,
              sharePercentage: splitMethod === 'percentage' ? value : p.sharePercentage,
              shareFixed: splitMethod === 'fixed' ? value : p.shareFixed,
            }
          : p
      )
    );
  };

  const totalSplitPercentage = participants.reduce((sum, p) => sum + (p.sharePercentage || 0), 0);
  const totalSplitFixed = participants.reduce((sum, p) => sum + (p.shareFixed || 0), 0);
  const isSplitValid =
    !enableSplit ||
    (splitMethod === 'percentage' && Math.abs(totalSplitPercentage - 100) < 0.01) ||
    (splitMethod === 'fixed' && Math.abs(totalSplitFixed - netDistributable) < 0.01);

  const handleNext = () => {
    if (currentStep === 'amount' && grossAmount > 0) {
      setCurrentStep(enableSplit ? 'split' : 'destination');
    } else if (currentStep === 'split' && isSplitValid) {
      setCurrentStep('destination');
    } else if (currentStep === 'destination') {
      setCurrentStep('review');
    } else if (currentStep === 'review') {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep === 'split') {
      setCurrentStep('amount');
    } else if (currentStep === 'destination') {
      setCurrentStep(enableSplit ? 'split' : 'amount');
    } else if (currentStep === 'review') {
      setCurrentStep('destination');
    }
  };

  const handleSubmit = async () => {
    try {
      const participantsData = participants.map(p => ({
        userId: p.id,
        name: p.name,
        handle: p.handle,
        avatar: p.avatar,
        role: p.role,
        percentage: p.sharePercentage,
        fixedAmount: p.shareFixed,
        isLocked: p.status === 'locked'
      }));

      const payoutRequest = await PayoutService.createPayoutRequest({
        userId,
        grossAmount,
        currency: 'USD',
        selectedSources,
        enableSplit,
        splitMethod,
        splitType,
        honorCliqueContract,
        participants: participantsData,
        destinationId: selectedDestination !== 'bank_au' && selectedDestination !== 'card' ? selectedDestination : undefined,
        destinationType: selectedDestination,
        schedule,
        sendAsInvoice,
        autoRelease,
        notes
      });

      setPayoutId(payoutRequest.id);

      if (sendAsInvoice) {
        const invoice = await PayoutService.getPayoutInvoice(payoutRequest.id);
        if (invoice) {
          setInvoiceLink(invoice.invoice_link || '');
        }
      }

      if (onSuccess) {
        await onSuccess();
      }

      setCurrentStep('confirmation');
    } catch (error) {
      console.error('Error submitting payout:', error);
      alert(`Failed to process request: ${error.message || 'Unknown error'}`);
    }
  };

  const handleClose = () => {
    setCurrentStep('amount');
    setAmount('');
    setParticipants([]);
    setEnableSplit(false);
    setSendAsInvoice(false);
    onClose();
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
          className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 tesla-transition z-10"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>

          <div className="p-8">
            {/* Header */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Request Payout</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center space-x-2">
                <Brain className="w-4 h-4" />
                <span>Loop remembers your past payout patterns and suggests fast options.</span>
              </p>
            </div>

            {/* Progress Steps */}
            <div className="mb-8 flex items-center justify-between">
              {[
                { id: 'amount', label: 'Amount' },
                { id: 'split', label: 'Split', optional: !enableSplit },
                { id: 'destination', label: 'Destination' },
                { id: 'review', label: 'Review' },
              ].map((step, index) => (
                <React.Fragment key={step.id}>
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        currentStep === step.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      {index + 1}
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        currentStep === step.id
                          ? 'text-gray-900 dark:text-white'
                          : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {step.label}
                      {step.optional && <span className="text-xs ml-1">(optional)</span>}
                    </span>
                  </div>
                  {index < 3 && (
                    <div className="flex-1 h-0.5 bg-gray-200 dark:bg-gray-700 mx-2" />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Step Content */}
            <div className="min-h-[400px]">
              {currentStep === 'amount' && (
                <div className="space-y-6">
                  {/* LOOP Suggestions */}
                  {loopSuggestions.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                        Quick chips
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {loopSuggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => setAmount(suggestion.amount.toString())}
                            className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border-2 border-blue-200 dark:border-blue-800 hover:border-blue-500 dark:hover:border-blue-400 tesla-transition text-left"
                          >
                            <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-1">
                              {suggestion.label}
                            </p>
                            <p className="text-lg font-bold text-gray-900 dark:text-white">
                              {suggestion.reason}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Amount Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Amount
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        <DollarSign className="w-6 h-6" />
                      </div>
                      <input
                        type="number"
                        min="0"
                        max={availableBalance}
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full pl-14 pr-4 py-4 text-3xl font-bold bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
                      />
                    </div>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      Available to withdraw: A${availableBalance.toFixed(2)}
                    </p>

                    {/* Multi-Currency FX Preview */}
                    {(usdBalance > 0 || eurBalance > 0) && grossAmount > 0 && (
                      <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                        <p className="text-xs font-semibold text-blue-900 dark:text-blue-100 mb-2">Multi-Currency FX Preview</p>
                        <div className="space-y-1 text-xs text-blue-800 dark:text-blue-200">
                          {usdBalance > 0 && (
                            <div className="flex justify-between">
                              <span>USD Balance: ${usdBalance.toFixed(2)}</span>
                              <span>→ A${(usdBalance * fxRate.usd).toFixed(2)}</span>
                            </div>
                          )}
                          {eurBalance > 0 && (
                            <div className="flex justify-between">
                              <span>EUR Balance: €{eurBalance.toFixed(2)}</span>
                              <span>→ A${(eurBalance * fxRate.eur).toFixed(2)}</span>
                            </div>
                          )}
                          <div className="pt-1 border-t border-blue-300 dark:border-blue-700 flex justify-between font-semibold">
                            <span>Total Available:</span>
                            <span>A${(availableBalance + (usdBalance * fxRate.usd) + (eurBalance * fxRate.eur)).toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Earnings Source Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Earnings source filter (optional)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {sources.map((source) => (
                        <button
                          key={source.value}
                          onClick={() => toggleSource(source.value)}
                          className={`px-4 py-2 rounded-lg font-medium tesla-transition ${
                            selectedSources.includes(source.value)
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                          }`}
                        >
                          {source.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Notes (optional)
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add any notes about this payout..."
                      rows={3}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white resize-none"
                    />
                  </div>

                  {/* Enable Split Toggle */}
                  <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-200 dark:border-purple-800">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">Split this payout?</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Share with Clique+ members or collaborators
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={enableSplit}
                        onChange={(e) => setEnableSplit(e.target.checked)}
                        className="w-5 h-5 text-blue-600 rounded"
                      />
                    </label>
                  </div>

                  {/* Microcopy */}
                  <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800 text-sm text-yellow-800 dark:text-yellow-200">
                    Net of the platform share (20%) and network fees will be shown on Review.
                  </div>
                </div>
              )}

              {currentStep === 'split' && (
                <div className="space-y-6">
                  {/* Split Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Split type
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { value: 'revenue_sharing', label: 'Revenue sharing (Clique+)', desc: 'Standing splits' },
                        { value: 'one_off', label: 'One-off split', desc: 'Ad-hoc sharing' },
                      ].map((type) => (
                        <button
                          key={type.value}
                          onClick={() => setSplitType(type.value as SplitType)}
                          className={`p-4 rounded-xl border-2 tesla-transition text-left ${
                            splitType === type.value
                              ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                              : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                          }`}
                        >
                          <p className="font-semibold text-gray-900 dark:text-white">{type.label}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{type.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Split Method */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Method
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { value: 'percentage', label: 'By Percentage (%)' },
                        { value: 'fixed', label: 'Fixed Amount (A$)' },
                      ].map((method) => (
                        <button
                          key={method.value}
                          onClick={() => setSplitMethod(method.value as SplitMethod)}
                          className={`p-3 rounded-xl border-2 tesla-transition ${
                            splitMethod === method.value
                              ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                              : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                          }`}
                        >
                          <p className="font-medium text-gray-900 dark:text-white text-sm">{method.label}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Clique+ Contract */}
                  {splitType === 'revenue_sharing' && (
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={honorCliqueContract}
                          onChange={(e) => setHonorCliqueContract(e.target.checked)}
                          className="w-5 h-5 text-blue-600 rounded"
                        />
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            Honor standing Clique+ contract
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Auto-loads pre-agreed shares
                          </p>
                        </div>
                      </label>
                    </div>
                  )}

                  {/* Add Participants */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Add participants (max 20)
                    </label>
                    <div className="space-y-2 mb-4">
                      {cliqueMembers
                        .filter((m) => !participants.find((p) => p.id === m.id))
                        .map((member) => (
                          <button
                            key={member.id}
                            onClick={() => addParticipant(member)}
                            className="w-full p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 tesla-transition flex items-center space-x-3"
                          >
                            <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full" />
                            <div className="flex-1 text-left">
                              <p className="font-medium text-gray-900 dark:text-white">{member.name}</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{member.handle}</p>
                            </div>
                            <Plus className="w-5 h-5 text-blue-600" />
                          </button>
                        ))}
                    </div>
                  </div>

                  {/* Participants List */}
                  {participants.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Participants ({participants.length})
                        </h3>
                        <div className="text-sm">
                          <span
                            className={`font-semibold ${
                              isSplitValid ? 'text-green-600' : 'text-red-600'
                            }`}
                          >
                            {splitMethod === 'percentage'
                              ? `${totalSplitPercentage.toFixed(1)}% / 100%`
                              : `A$${totalSplitFixed.toFixed(2)} / A$${netDistributable.toFixed(2)}`}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        {participants.map((participant) => (
                          <div
                            key={participant.id}
                            className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                          >
                            <div className="flex items-center space-x-3 mb-3">
                              <img
                                src={participant.avatar}
                                alt={participant.name}
                                className="w-12 h-12 rounded-full"
                              />
                              <div className="flex-1">
                                <p className="font-medium text-gray-900 dark:text-white">{participant.name}</p>
                                <div className="flex items-center space-x-2">
                                  <span className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-900 dark:text-purple-100 rounded-full capitalize">
                                    {participant.role}
                                  </span>
                                  <span className="text-sm text-gray-500 dark:text-gray-400">
                                    {participant.handle}
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => toggleParticipantLock(participant.id)}
                                  className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg tesla-transition"
                                  title={participant.status === 'locked' ? 'Unlock' : 'Lock'}
                                >
                                  {participant.status === 'locked' ? (
                                    <Lock className="w-4 h-4 text-yellow-600" />
                                  ) : (
                                    <Unlock className="w-4 h-4 text-gray-600" />
                                  )}
                                </button>
                                <button
                                  onClick={() => removeParticipant(participant.id)}
                                  className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg tesla-transition"
                                  disabled={participant.status === 'locked'}
                                >
                                  <Trash2 className="w-4 h-4 text-red-600" />
                                </button>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <input
                                type="number"
                                min="0"
                                max={splitMethod === 'percentage' ? 100 : netDistributable}
                                step={splitMethod === 'percentage' ? 0.1 : 0.01}
                                value={
                                  splitMethod === 'percentage'
                                    ? participant.sharePercentage
                                    : participant.shareFixed
                                }
                                onChange={(e) => updateParticipantShare(participant.id, parseFloat(e.target.value))}
                                className="flex-1 px-3 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-lg text-gray-900 dark:text-white"
                              />
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {splitMethod === 'percentage'
                                  ? `= A$${((netDistributable * (participant.sharePercentage || 0)) / 100).toFixed(2)}`
                                  : '%'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {currentStep === 'destination' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Primary payout destination
                    </label>
                    <div className="space-y-2">
                      {[
                        { value: 'bank_au', label: 'Bank Account (AU)', desc: '2-3 business days' },
                        { value: 'card', label: 'Debit Card', desc: 'Instant' },
                        { value: 'fp_wallet', label: 'FinePOSEY Wallet Card', desc: 'Instant' },
                        { value: 'crypto', label: 'Crypto Address (allowlisted)', desc: '10-30 mins' },
                        { value: 'paypal', label: 'PayPal', desc: '1 business day' },
                        { value: 'stripe', label: 'Stripe Connect', desc: '1-2 business days' },
                      ].map((dest) => (
                        <button
                          key={dest.value}
                          onClick={() => setSelectedDestination(dest.value)}
                          className={`w-full p-4 rounded-xl border-2 tesla-transition text-left ${
                            selectedDestination === dest.value
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                              : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold text-gray-900 dark:text-white">{dest.label}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{dest.desc}</p>
                            </div>
                            {selectedDestination === dest.value && (
                              <CheckCircle className="w-5 h-5 text-blue-500" />
                            )}
                          </div>
                        </button>
                      ))}
                      <button
                        onClick={() => setShowAddDestinationModal(true)}
                        className="w-full p-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 tesla-transition flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        <Plus className="w-5 h-5" />
                        <span className="font-medium">Add new destination</span>
                      </button>
                    </div>

                    {/* KYC Notice */}
                    {showAddDestinationModal && (
                      <div className="mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                        <p className="text-sm text-yellow-800 dark:text-yellow-200">
                          <AlertCircle className="w-4 h-4 inline mr-1" />
                          KYC verification required for new destinations. You'll need to complete identity verification and micro-deposits or instant verification.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Hold Rules Preview */}
                  <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-200 dark:border-orange-800">
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-orange-900 dark:text-orange-100 text-sm">Hold Rules</p>
                        <p className="text-xs text-orange-800 dark:text-orange-200 mt-1">
                          7-day hold window for high-risk categories (Affiliate, Resale). Funds released after chargeback window expires.
                        </p>
                        {selectedSources.some(s => s === 'affiliate' || s === 'resale') && (
                          <p className="text-xs text-orange-800 dark:text-orange-200 mt-1 font-semibold">
                            ⚠️ Your selected sources include high-risk categories. 7-day hold applies.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Schedule
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { value: 'now', label: 'Now', icon: Clock },
                        { value: 'eod', label: 'End of day', icon: Calendar },
                        { value: 'weekly', label: 'Weekly Friday', icon: Calendar },
                        { value: 'monthly', label: 'Monthly 1st', icon: Calendar },
                      ].map((sched) => {
                        const Icon = sched.icon;
                        return (
                          <button
                            key={sched.value}
                            onClick={() => setSchedule(sched.value as any)}
                            className={`p-3 rounded-xl border-2 tesla-transition ${
                              schedule === sched.value
                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                                : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                            }`}
                          >
                            <Icon className="w-5 h-5 mb-1 text-gray-700 dark:text-gray-300" />
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{sched.label}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 'review' && (
                <div className="space-y-6">
                  {/* Breakdown */}
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl border-2 border-blue-200 dark:border-blue-800">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Breakdown</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Gross earnings selected</span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          A${grossAmount.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Platform share (20%)</span>
                        <span className="font-semibold text-red-600">-A${platformFee.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Network fees</span>
                        <span className="font-semibold text-red-600">-A${networkFees.toFixed(2)}</span>
                      </div>
                      <div className="pt-2 border-t border-blue-200 dark:border-blue-800 flex justify-between">
                        <span className="font-bold text-gray-900 dark:text-white">Net distributable</span>
                        <span className="font-bold text-green-600">A${netDistributable.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Split Table */}
                  {participants.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Split details</h3>
                      <div className="space-y-2">
                        {participants.map((p) => {
                          const share =
                            splitMethod === 'percentage'
                              ? (netDistributable * (p.sharePercentage || 0)) / 100
                              : p.shareFixed || 0;
                          return (
                            <div
                              key={p.id}
                              className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl flex items-center justify-between text-sm"
                            >
                              <div className="flex items-center space-x-2">
                                <img src={p.avatar} alt={p.name} className="w-8 h-8 rounded-full" />
                                <span className="font-medium text-gray-900 dark:text-white">{p.name}</span>
                                <span className="text-xs px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-900 dark:text-purple-100 rounded-full capitalize">
                                  {p.role}
                                </span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className="font-semibold text-gray-900 dark:text-white">
                                  A${share.toFixed(2)}
                                </span>
                                <span className="text-gray-500">→</span>
                                <span className="text-gray-600 dark:text-gray-400">{p.destination}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Invoice Option */}
                  <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800">
                    <label className="flex items-start space-x-3 cursor-pointer mb-4">
                      <input
                        type="checkbox"
                        checked={sendAsInvoice}
                        onChange={(e) => setSendAsInvoice(e.target.checked)}
                        className="w-5 h-5 text-blue-600 rounded mt-0.5"
                      />
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          Send an invoice instead of paying now
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Request payment from someone else
                        </p>
                      </div>
                    </label>

                    {sendAsInvoice && (
                      <div className="space-y-3 mt-4">
                        <input
                          type="text"
                          value={invoiceRecipient}
                          onChange={(e) => setInvoiceRecipient(e.target.value)}
                          placeholder="Recipient @handle, email, or phone"
                          className="w-full px-3 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-lg text-gray-900 dark:text-white"
                        />
                        <select
                          value={invoiceDue}
                          onChange={(e) => setInvoiceDue(e.target.value as any)}
                          className="w-full px-3 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-lg text-gray-900 dark:text-white"
                        >
                          <option value="today">Due today</option>
                          <option value="3days">Due in 3 days</option>
                          <option value="7days">Due in 7 days</option>
                          <option value="custom">Custom date</option>
                        </select>
                        <textarea
                          value={invoiceMemo}
                          onChange={(e) => setInvoiceMemo(e.target.value)}
                          placeholder="Memo (optional)"
                          rows={2}
                          className="w-full px-3 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-lg text-gray-900 dark:text-white resize-none"
                        />
                        <div>
                          <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Payment methods allowed</p>
                          <div className="flex flex-wrap gap-2">
                            {['Card', 'Bank', 'Apple Pay', 'Google Pay', 'Crypto', 'FP Wallet'].map((method) => (
                              <span key={method} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs text-gray-700 dark:text-gray-300 rounded">
                                {method}
                              </span>
                            ))}
                          </div>
                        </div>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={autoRelease}
                            onChange={(e) => setAutoRelease(e.target.checked)}
                            className="w-4 h-4 text-blue-600 rounded"
                          />
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            Auto-release to all parties when paid
                          </span>
                        </label>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {currentStep === 'confirmation' && (
                <div className="text-center py-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="w-12 h-12 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {sendAsInvoice ? 'Invoice Sent!' : 'Payout Request Created'}
                  </h3>
                  {sendAsInvoice ? (
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      Invoice sent to {invoiceRecipient}. You'll be notified on payment.
                    </p>
                  ) : participants.length > 0 ? (
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      Waiting for {participants.filter((p) => p.requireAcceptance).length} of {participants.length}{' '}
                      partners to accept. Funds in escrow.
                    </p>
                  ) : (
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      Your payout of A${netDistributable.toFixed(2)} is being processed.
                    </p>
                  )}

                  {invoiceLink && (
                    <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Shareable link</p>
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 px-3 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-lg text-sm text-gray-700 dark:text-gray-300 font-mono truncate">
                          {invoiceLink}
                        </div>
                        <button
                          onClick={() => navigator.clipboard.writeText(invoiceLink)}
                          className="p-2 bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 rounded-lg tesla-transition"
                        >
                          <Copy className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </button>
                        <button
                          onClick={() => {
                            if (navigator.share) {
                              navigator.share({ url: invoiceLink });
                            }
                          }}
                          className="p-2 bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 rounded-lg tesla-transition"
                        >
                          <Share2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4 justify-center">
                    <button
                      onClick={() => {
                        alert(`Viewing status for ${sendAsInvoice ? 'invoice' : 'payout'}: ${payoutId}`);
                      }}
                      className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 tesla-transition"
                    >
                      View status
                    </button>
                    <button
                      onClick={() => {
                        onSuccess?.();
                        handleClose();
                      }}
                      className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 tesla-transition"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            {currentStep !== 'confirmation' && (
              <div className="mt-8 flex gap-4">
                {currentStep !== 'amount' && (
                  <button
                    onClick={handleBack}
                    className="flex-1 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 tesla-transition flex items-center justify-center space-x-2"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    <span>Back</span>
                  </button>
                )}
                <button
                  onClick={handleNext}
                  disabled={
                    (currentStep === 'amount' && grossAmount <= 0) ||
                    (currentStep === 'split' && !isSplitValid)
                  }
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 tesla-transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  <span>{currentStep === 'review' ? 'Confirm' : 'Next'}</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
