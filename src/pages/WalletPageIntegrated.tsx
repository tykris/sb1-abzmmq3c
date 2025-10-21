import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Wallet,
  TrendingUp,
  Download,
  CreditCard,
  Repeat,
  Key,
  Pin,
  ShoppingBag,
  Package,
  Settings,
  Shield,
  Users,
  Coins,
  ExternalLink,
  Apple,
  Plus,
  CheckCircle,
  Clock,
  AlertCircle,
  Zap,
  FileText,
  Handshake,
  Lock,
  Timer,
  XCircle,
  Send,
} from 'lucide-react';
import { WalletService } from '../services/walletService';
import { ApplePayService } from '../services/applePayService';
import { PayoutService } from '../services/payoutService';
import { RemoteInvoiceService } from '../services/remoteInvoiceService';
import type { WalletAccount, LedgerEntry, RoyaltyTracking, PaymentMethod } from '../services/walletService';
import type { PayoutRequest } from '../services/payoutService';
import type { RemoteInvoice, RemoteInvoiceSplit } from '../services/remoteInvoiceService';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Navigation } from '../components/Navigation';
import { ApplePayButton } from '../components/ApplePayButton';
import { AddPaymentMethodModal } from '../components/AddPaymentMethodModal';
import { FinePOSEYCardButton } from '../components/FinePOSEYCardButton';
import { PayoutModal } from '../components/PayoutModal';
import { PaymentSplitRequestModal } from '../components/PaymentSplitRequestModal';
import { RemoteInvoiceModal } from '../components/RemoteInvoiceModal';

export const WalletPageIntegrated: React.FC = () => {
  const [wallet, setWallet] = useState<WalletAccount | null>(null);
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const [royalties, setRoyalties] = useState<RoyaltyTracking[]>([]);
  const [payouts, setPayouts] = useState<PayoutRequest[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [sentInvoices, setSentInvoices] = useState<RemoteInvoice[]>([]);
  const [receivedInvoices, setReceivedInvoices] = useState<RemoteInvoice[]>([]);
  const [pendingAcceptances, setPendingAcceptances] = useState<any[]>([]);
  const [escrowHolds, setEscrowHolds] = useState<any[]>([]);
  const [cliqueContracts, setCliqueContracts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showApiDashboard, setShowApiDashboard] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'royalties' | 'payouts' | 'invoices' | 'contracts' | 'escrow'>('overview');
  const [showAddPaymentModal, setShowAddPaymentModal] = useState(false);
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [showSplitModal, setShowSplitModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  const userId = 'demo-user';

  useEffect(() => {
    loadWalletData();
  }, []);

  const loadWalletData = async () => {
    setLoading(true);

    try {
      const [
        walletData,
        ledgerData,
        royaltiesData,
        payoutsData,
        methodsData,
        sentInvoicesData,
        receivedInvoicesData,
      ] = await Promise.all([
        WalletService.getOrCreateWallet(userId),
        WalletService.getLedgerEntries(userId, 20),
        WalletService.getRoyalties(userId),
        PayoutService.getUserPayoutRequests(userId, 20),
        WalletService.getPaymentMethods(userId),
        RemoteInvoiceService.getUserSentInvoices(userId, 20),
        RemoteInvoiceService.getUserReceivedInvoices(userId, 20),
      ]);

      setWallet(walletData);
      setLedger(ledgerData);
      setRoyalties(royaltiesData);
      setPayouts(payoutsData);
      setPaymentMethods(methodsData);
      setSentInvoices(sentInvoicesData);
      setReceivedInvoices(receivedInvoicesData);
    } catch (error) {
      console.error('Error loading wallet data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRequestPayout = () => {
    if (!wallet || wallet.available_balance_usd < 10) {
      alert('Minimum payout is $10');
      return;
    }
    setShowPayoutModal(true);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'processing':
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'failed':
      case 'cancelled':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const earningsSources = [
    {
      name: 'Clone Royalties',
      amount: royalties.filter((r) => r.content_type === 'clone').reduce((sum, r) => sum + r.pending_royalties_usd, 0),
      icon: Repeat,
      color: 'bg-blue-600',
    },
    {
      name: 'LOOP Licensing',
      amount: royalties
        .filter((r) => r.content_type === 'loop_memory')
        .reduce((sum, r) => sum + r.pending_royalties_usd, 0),
      icon: Key,
      color: 'bg-purple-600',
    },
    {
      name: 'Licensing',
      amount: royalties.filter((r) => r.content_type === 'licensing').reduce((sum, r) => sum + r.pending_royalties_usd, 0),
      icon: Shield,
      color: 'bg-indigo-600',
    },
    {
      name: 'Affiliate Sales',
      amount: royalties.filter((r) => r.content_type === 'affiliate').reduce((sum, r) => sum + r.pending_royalties_usd, 0),
      icon: ShoppingBag,
      color: 'bg-green-600',
    },
    {
      name: 'Resale',
      amount: royalties.filter((r) => r.content_type === 'resale').reduce((sum, r) => sum + r.pending_royalties_usd, 0),
      icon: Package,
      color: 'bg-orange-600',
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 pt-20 pb-32">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                <Wallet className="w-8 h-8 text-white" />
              </div>
              FinePOSEY Wallet
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Powered by FinePOSEY Wallet API™ with multi-party revenue splits
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => (window.location.href = '?page=wallet-api')}
              variant="outline"
              className="gap-2"
            >
              <Shield className="w-4 h-4" />
              View API Dashboard
              <ExternalLink className="w-4 h-4" />
            </Button>
            <Button variant="outline" className="gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </Button>
          </div>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-blue-100">Available</span>
              <Wallet className="w-5 h-5 text-blue-100" />
            </div>
            <div className="text-3xl font-bold mb-1">{formatCurrency(wallet?.available_balance_usd || 0)}</div>
            <div className="text-blue-100 text-sm">Ready to withdraw</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-purple-100">Pending</span>
              <Clock className="w-5 h-5 text-purple-100" />
            </div>
            <div className="text-3xl font-bold mb-1">{formatCurrency(wallet?.pending_balance_usd || 0)}</div>
            <div className="text-purple-100 text-sm">Processing</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-green-100">Lifetime</span>
              <TrendingUp className="w-5 h-5 text-green-100" />
            </div>
            <div className="text-3xl font-bold mb-1">{formatCurrency(wallet?.lifetime_earnings_usd || 0)}</div>
            <div className="text-green-100 text-sm">{wallet?.lifetime_transactions_count || 0} transactions</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-orange-100">Culture Tokens</span>
              <Coins className="w-5 h-5 text-orange-100" />
            </div>
            <div className="text-3xl font-bold mb-1">{wallet?.culture_tokens_balance.toLocaleString() || 0}</div>
            <div className="text-orange-100 text-sm">{wallet?.clone_credits_balance || 0} Clone Credits</div>
          </motion.div>
        </div>

        {/* Main Content Tabs */}
        <div className="flex space-x-1 mb-6 bg-white dark:bg-gray-800 rounded-xl p-1 shadow-lg">
          {[
            { id: 'overview', label: 'Overview', icon: Wallet },
            { id: 'transactions', label: 'Transactions', icon: Shield },
            { id: 'royalties', label: 'Royalties', icon: TrendingUp },
            { id: 'payouts', label: 'Payouts', icon: Download },
            { id: 'invoices', label: 'Invoices', icon: FileText },
            { id: 'contracts', label: 'Contracts', icon: Handshake },
            { id: 'escrow', label: 'Escrow', icon: Lock },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {activeTab === 'overview' && (
              <>
                {/* Earnings Breakdown */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Earnings Breakdown</h2>
                  <div className="space-y-3">
                    {earningsSources.map((source) => (
                      <div key={source.name} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 ${source.color} rounded-lg`}>
                            <source.icon className="w-5 h-5 text-white" />
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white">{source.name}</span>
                        </div>
                        <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency(source.amount)}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Quick Actions */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
                  <div className="grid grid-cols-2 gap-3">
                    <Button onClick={handleRequestPayout} variant="primary" className="w-full">
                      <Download className="w-4 h-4 mr-2" />
                      Request Payout
                    </Button>
                    <Button onClick={() => setShowAddPaymentModal(true)} variant="outline" className="w-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Payment
                    </Button>
                    <Button onClick={() => setShowSplitModal(true)} variant="outline" className="w-full">
                      <Users className="w-4 h-4 mr-2" />
                      Split Payment
                    </Button>
                    <Button onClick={() => setShowInvoiceModal(true)} variant="outline" className="w-full">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Send Invoice
                    </Button>
                  </div>
                </Card>

                {/* Payment Methods with Apple Pay */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Payment Methods</h2>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {paymentMethods.length} method{paymentMethods.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {/* FinePOSEY Card - Always first */}
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border-2 border-blue-200 dark:border-blue-800">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                            <Wallet className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="font-bold text-gray-900 dark:text-white">FinePOSEY Card</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              Pay directly from your balance
                            </div>
                          </div>
                        </div>
                        <div className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-xs font-bold">
                          Primary
                        </div>
                      </div>
                    </div>

                    {ApplePayService.isApplePayAvailable() && (
                      <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-black rounded-lg">
                            <Apple className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">Apple Pay</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Available for quick checkout</div>
                          </div>
                        </div>
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                    )}
                    {paymentMethods.map((method) => (
                      <div
                        key={method.id}
                        className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                            <CreditCard className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">
                              {method.brand} •••• {method.last_four}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{method.nickname || method.method_type}</div>
                          </div>
                        </div>
                        {method.is_default && <span className="text-xs text-blue-600 font-medium">Default</span>}
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Try FinePOSEY Card Demo */}
                <Card className="p-6 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-pink-900/20 border-2 border-blue-200 dark:border-blue-800">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Try FinePOSEY Card</h2>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Experience instant wallet payments
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FinePOSEYCardButton
                      amount={9.99}
                      onSuccess={(id) => {
                        alert('Demo payment successful! Transaction ID: ' + id);
                        loadWalletData();
                      }}
                      onError={(err) => alert('Payment failed: ' + err)}
                      variant="inline"
                    />
                    <FinePOSEYCardButton
                      amount={24.99}
                      onSuccess={(id) => {
                        alert('Demo payment successful! Transaction ID: ' + id);
                        loadWalletData();
                      }}
                      onError={(err) => alert('Payment failed: ' + err)}
                      variant="inline"
                    />
                    <FinePOSEYCardButton
                      amount={49.99}
                      onSuccess={(id) => {
                        alert('Demo payment successful! Transaction ID: ' + id);
                        loadWalletData();
                      }}
                      onError={(err) => alert('Payment failed: ' + err)}
                      variant="inline"
                    />
                  </div>
                  <p className="mt-4 text-xs text-gray-500 dark:text-gray-400 text-center">
                    Demo payments will be deducted from your wallet balance
                  </p>
                </Card>
              </>
            )}

            {activeTab === 'transactions' && (
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Shield className="w-6 h-6 text-blue-600" />
                  Smart Contract Ledger
                </h2>
                <div className="space-y-3">
                  {ledger.length === 0 ? (
                    <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                      <Shield className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>No transactions yet</p>
                    </div>
                  ) : (
                    ledger.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{entry.description}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            #{entry.ledger_index} • {formatDate(entry.recorded_at)}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {formatCurrency(entry.amount_usd)}
                          </div>
                          <div className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            Verified
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            )}

            {activeTab === 'royalties' && (
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Active Royalties</h2>
                <div className="space-y-4">
                  {royalties.length === 0 ? (
                    <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                      <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>No active royalties</p>
                    </div>
                  ) : (
                    royalties.map((royalty) => (
                      <div key={royalty.id} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">{royalty.content_type}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {royalty.royalty_percentage}% royalty rate
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-gray-900 dark:text-white">
                              {formatCurrency(royalty.pending_royalties_usd)}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Pending</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-center text-sm">
                          <div>
                            <div className="text-gray-600 dark:text-gray-400">Generated</div>
                            <div className="font-semibold text-gray-900 dark:text-white">
                              {formatCurrency(royalty.total_generated_usd)}
                            </div>
                          </div>
                          <div>
                            <div className="text-gray-600 dark:text-gray-400">Paid</div>
                            <div className="font-semibold text-gray-900 dark:text-white">
                              {formatCurrency(royalty.total_paid_usd)}
                            </div>
                          </div>
                          <div>
                            <div className="text-gray-600 dark:text-gray-400">Transactions</div>
                            <div className="font-semibold text-gray-900 dark:text-white">{royalty.transaction_count}</div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            )}

            {activeTab === 'payouts' && (
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Payout Requests</h2>
                  <Button onClick={handleRequestPayout} size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    New Request
                  </Button>
                </div>
                <div className="space-y-3">
                  {payouts.length === 0 ? (
                    <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                      <Download className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>No payout requests</p>
                    </div>
                  ) : (
                    payouts.map((payout) => (
                      <div
                        key={payout.id}
                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="font-medium text-gray-900 dark:text-white">
                              {formatCurrency(payout.net_amount)} {payout.currency}
                            </div>
                            {payout.hold_until && (
                              <Clock className="w-4 h-4 text-orange-500" title={payout.hold_reason || 'On hold'} />
                            )}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {payout.request_number} • {payout.destination_type || 'N/A'} • {formatDate(payout.created_at)}
                          </div>
                          {payout.enable_split && (
                            <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                              Split payout ({payout.split_method})
                            </div>
                          )}
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(payout.status)}`}>
                          {payout.status}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            )}

            {activeTab === 'invoices' && (
              <div className="space-y-6">
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sent Invoices</h2>
                    <Button onClick={() => setShowInvoiceModal(true)} size="sm">
                      <Send className="w-4 h-4 mr-2" />
                      New Invoice
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {sentInvoices.length === 0 ? (
                      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                        <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No sent invoices</p>
                      </div>
                    ) : (
                      sentInvoices.map((invoice) => (
                        <div
                          key={invoice.id}
                          className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                        >
                          <div className="flex-1">
                            <div className="font-medium text-gray-900 dark:text-white">
                              {invoice.currency} {invoice.amount.toFixed(2)}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {invoice.invoice_number} • To: {invoice.recipient_identifier}
                            </div>
                            {invoice.memo && (
                              <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">{invoice.memo}</div>
                            )}
                          </div>
                          <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                            {invoice.status}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </Card>

                <Card className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Received Invoices</h2>
                  <div className="space-y-3">
                    {receivedInvoices.length === 0 ? (
                      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                        <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No received invoices</p>
                      </div>
                    ) : (
                      receivedInvoices.map((invoice) => (
                        <div
                          key={invoice.id}
                          className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                        >
                          <div className="flex-1">
                            <div className="font-medium text-gray-900 dark:text-white">
                              {invoice.currency} {invoice.amount.toFixed(2)}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {invoice.invoice_number} • From: {invoice.sender_name}
                            </div>
                            {invoice.memo && (
                              <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">{invoice.memo}</div>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                              {invoice.status}
                            </div>
                            {invoice.status === 'sent' || invoice.status === 'viewed' ? (
                              <Button size="sm" onClick={() => window.open(invoice.payment_link, '_blank')}>
                                Pay Now
                              </Button>
                            ) : null}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'contracts' && (
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Clique+ Contracts</h2>
                  <Button size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    New Contract
                  </Button>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-xl border border-purple-200 dark:border-purple-800">
                    <div className="flex items-center gap-2 mb-2">
                      <Handshake className="w-5 h-5 text-purple-600" />
                      <span className="font-semibold text-gray-900 dark:text-white">Pre-Consented Revenue Sharing</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      Set up standing agreements with frequent collaborators. No acceptance needed for each payout.
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-green-600" />
                        <span className="text-gray-600 dark:text-gray-400">Auto-split enabled</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-green-600" />
                        <span className="text-gray-600 dark:text-gray-400">No manual approvals</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-green-600" />
                        <span className="text-gray-600 dark:text-gray-400">Percentage or flat fee</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-green-600" />
                        <span className="text-gray-600 dark:text-gray-400">Source filtering</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    <Handshake className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No active contracts yet</p>
                    <p className="text-sm mt-1">Create your first Clique+ contract to automate revenue sharing</p>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'escrow' && (
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Lock className="w-6 h-6 text-orange-600" />
                  Escrow Holds
                </h2>
                <div className="mb-6 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-200 dark:border-orange-800">
                  <div className="flex items-start gap-2">
                    <Timer className="w-5 h-5 text-orange-600 mt-0.5" />
                    <div>
                      <div className="font-semibold text-orange-900 dark:text-orange-100 mb-1">Acceptance Timers</div>
                      <p className="text-sm text-orange-800 dark:text-orange-200">
                        • T+72h: Non-accepted splits move to escrow<br />
                        • T+14d: Escrowed funds auto-revert to origin<br />
                        • Late acceptance releases escrow immediately
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                    <Lock className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No escrow holds</p>
                    <p className="text-sm mt-1">Funds held pending acceptance will appear here</p>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* API Features */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Wallet API Features
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <span className="text-gray-600 dark:text-gray-400">Multi-party revenue splits</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <span className="text-gray-600 dark:text-gray-400">Smart contract ledger</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <span className="text-gray-600 dark:text-gray-400">Apple Pay integration</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <span className="text-gray-600 dark:text-gray-400">Automatic royalty tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <span className="text-gray-600 dark:text-gray-400">Secure payout processing</span>
                </li>
              </ul>
            </Card>

            {/* Payout Schedule */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Payout Settings</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Auto-payout</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {wallet?.auto_payout_enabled ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Threshold</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatCurrency(wallet?.auto_payout_threshold_usd || 100)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Method</span>
                  <span className="font-medium text-gray-900 dark:text-white">{wallet?.preferred_payout_method}</span>
                </div>
              </div>
            </Card>

            {/* Stats */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Statistics</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Total Earned</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatCurrency(wallet?.lifetime_earnings_usd || 0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Total Withdrawn</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatCurrency(wallet?.lifetime_payouts_usd || 0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Transactions</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {wallet?.lifetime_transactions_count || 0}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Navigation />

      {/* Add Payment Method Modal */}
      <AddPaymentMethodModal
        isOpen={showAddPaymentModal}
        onClose={() => setShowAddPaymentModal(false)}
        onSuccess={loadWalletData}
        userId={userId}
      />

      {/* Payout Modal */}
      <PayoutModal
        isOpen={showPayoutModal}
        onClose={() => setShowPayoutModal(false)}
        onSuccess={loadWalletData}
        availableBalance={wallet?.available_balance_usd || 0}
        userId={userId}
      />

      {/* Payment Split Request Modal */}
      <PaymentSplitRequestModal
        isOpen={showSplitModal}
        onClose={() => setShowSplitModal(false)}
        totalAmount={100}
        purpose="Shopping together"
        onSubmit={(recipients) => {
          console.log('Split request:', recipients);
          alert(`Split request sent to ${recipients.length} members`);
          setShowSplitModal(false);
        }}
      />

      {/* Remote Invoice Modal */}
      <RemoteInvoiceModal
        isOpen={showInvoiceModal}
        onClose={() => setShowInvoiceModal(false)}
        onSuccess={loadWalletData}
        userId={userId}
        userName="Demo User"
        userHandle="@demouser"
      />
    </div>
  );
};

export default WalletPageIntegrated;
