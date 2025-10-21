import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Wallet,
  CreditCard,
  TrendingUp,
  DollarSign,
  Users,
  Shield,
  Download,
  ArrowRight,
  Clock,
  CheckCircle,
  AlertCircle,
  Coins,
  Receipt,
  Lock,
} from 'lucide-react';
import { WalletService } from '../services/walletService';
import type { WalletAccount, PaymentSplit, LedgerEntry, RoyaltyTracking, PayoutRequest } from '../services/walletService';

export default function WalletAPIDashboard() {
  const [wallet, setWallet] = useState<WalletAccount | null>(null);
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const [royalties, setRoyalties] = useState<RoyaltyTracking[]>([]);
  const [payoutRequests, setPayoutRequests] = useState<PayoutRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'ledger' | 'royalties' | 'payouts'>('overview');

  useEffect(() => {
    loadWalletData();
  }, []);

  const loadWalletData = async () => {
    setLoading(true);
    const userId = 'demo-user';

    const [walletData, ledgerData, royaltiesData, payoutsData] = await Promise.all([
      WalletService.getOrCreateWallet(userId),
      WalletService.getLedgerEntries(userId, 10),
      WalletService.getRoyalties(userId),
      WalletService.getPayoutRequests(userId),
    ]);

    setWallet(walletData);
    setLedger(ledgerData);
    setRoyalties(royaltiesData);
    setPayoutRequests(payoutsData);
    setLoading(false);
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
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'payment':
        return <CreditCard className="w-4 h-4" />;
      case 'split':
        return <Users className="w-4 h-4" />;
      case 'royalty':
        return <TrendingUp className="w-4 h-4" />;
      case 'payout':
        return <Download className="w-4 h-4" />;
      case 'refund':
        return <AlertCircle className="w-4 h-4" />;
      case 'bonus':
        return <Coins className="w-4 h-4" />;
      default:
        return <Receipt className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30';
      case 'processing':
        return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30';
      case 'pending':
        return 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30';
      case 'failed':
      case 'cancelled':
        return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30';
      default:
        return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/30';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          FinePOSEY Wallet API™
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Unified payment infrastructure with multi-party splits and smart contract ledger
        </p>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-100">Available Balance</span>
            <DollarSign className="w-5 h-5 text-blue-100" />
          </div>
          <div className="text-3xl font-bold mb-1">
            {formatCurrency(wallet?.available_balance_usd || 0)}
          </div>
          <div className="text-blue-100 text-sm">Ready to withdraw</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-purple-100">Pending</span>
            <Clock className="w-5 h-5 text-purple-100" />
          </div>
          <div className="text-3xl font-bold mb-1">
            {formatCurrency(wallet?.pending_balance_usd || 0)}
          </div>
          <div className="text-purple-100 text-sm">In processing</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-100">Lifetime Earnings</span>
            <TrendingUp className="w-5 h-5 text-green-100" />
          </div>
          <div className="text-3xl font-bold mb-1">
            {formatCurrency(wallet?.lifetime_earnings_usd || 0)}
          </div>
          <div className="text-green-100 text-sm">{wallet?.lifetime_transactions_count || 0} transactions</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-orange-100">Culture Tokens</span>
            <Coins className="w-5 h-5 text-orange-100" />
          </div>
          <div className="text-3xl font-bold mb-1">{wallet?.culture_tokens_balance.toLocaleString() || 0}</div>
          <div className="text-orange-100 text-sm">{wallet?.clone_credits_balance || 0} Clone Credits</div>
        </motion.div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 mb-6 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
        {[
          { id: 'overview', label: 'Overview', icon: Wallet },
          { id: 'ledger', label: 'Smart Ledger', icon: Shield },
          { id: 'royalties', label: 'Royalties', icon: TrendingUp },
          { id: 'payouts', label: 'Payouts', icon: Download },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
        {activeTab === 'overview' && (
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Payment Infrastructure</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Multi-Party Splits */}
              <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Multi-Party Splits</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Automatic revenue distribution</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Creator shares (40-70%)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Cloner attribution (10-15%)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    FacePin royalties (2-5%)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Platform fee (15%)
                  </li>
                </ul>
              </div>

              {/* Smart Contract Ledger */}
              <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Smart Contract Ledger</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Immutable transaction records</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-purple-600" />
                    Cryptographic hashing
                  </li>
                  <li className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-purple-600" />
                    Audit trail for all splits
                  </li>
                  <li className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-purple-600" />
                    Full transparency
                  </li>
                  <li className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-purple-600" />
                    Blockchain-ready
                  </li>
                </ul>
              </div>

              {/* Payment Rails */}
              <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <CreditCard className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Payment Rails</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Multiple payment options</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Stripe (cards, wallets)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Apple Pay
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Google Pay
                  </li>
                  <li className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                    Crypto (coming soon)
                  </li>
                </ul>
              </div>

              {/* Future Features */}
              <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                    <Coins className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Future Integration</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Coming soon</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-orange-600" />
                    Culture Tokens
                  </li>
                  <li className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-orange-600" />
                    Clone Credits
                  </li>
                  <li className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-orange-600" />
                    Blockchain rails
                  </li>
                  <li className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-orange-600" />
                    Smart contracts
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ledger' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Smart Contract Ledger</h2>
              <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                <CheckCircle className="w-4 h-4" />
                Verified & Secure
              </div>
            </div>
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
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-white dark:bg-gray-800 rounded-lg">{getTransactionIcon(entry.transaction_type)}</div>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{entry.description}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          #{entry.ledger_index} • {formatDate(entry.recorded_at)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(entry.amount_usd)}
                      </div>
                      <div className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        Verified
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'royalties' && (
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Recurring Royalties</h2>
            <div className="space-y-4">
              {royalties.length === 0 ? (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No active royalties</p>
                </div>
              ) : (
                royalties.map((royalty) => (
                  <div key={royalty.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-white">{royalty.content_type}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {royalty.royalty_percentage}% royalty rate
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {formatCurrency(royalty.pending_royalties_usd)}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Pending</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Total Generated</div>
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(royalty.total_generated_usd)}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Total Paid</div>
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(royalty.total_paid_usd)}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Transactions</div>
                        <div className="font-semibold text-gray-900 dark:text-white">{royalty.transaction_count}</div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'payouts' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Payout Requests</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4" />
                Request Payout
              </button>
            </div>
            <div className="space-y-3">
              {payoutRequests.length === 0 ? (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <Download className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No payout requests</p>
                </div>
              ) : (
                payoutRequests.map((payout) => (
                  <div
                    key={payout.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-white dark:bg-gray-800 rounded-lg">
                        <Download className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{formatCurrency(payout.amount_usd)}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {payout.payout_method} • {formatDate(payout.created_at)}
                        </div>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(payout.status)}`}>
                      {payout.status}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
