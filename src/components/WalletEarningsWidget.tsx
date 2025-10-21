import React, { useEffect, useState } from 'react';
import { Wallet, TrendingUp, DollarSign, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { motion } from 'framer-motion';

interface WalletEarningsWidgetProps {
  onNavigate: (page: string) => void;
  variant?: 'compact' | 'full';
}

interface WalletData {
  balance: number;
  pendingEarnings: number;
  todayEarnings: number;
}

export const WalletEarningsWidget: React.FC<WalletEarningsWidgetProps> = ({
  onNavigate,
  variant = 'compact'
}) => {
  const [walletData, setWalletData] = useState<WalletData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWalletData();
  }, []);

  const loadWalletData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data: wallet } = await supabase
        .from('wallet_accounts')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      const todayStart = new Date();
      todayStart.setHours(0, 0, 0, 0);

      const { data: todayTransactions } = await supabase
        .from('smart_contract_ledger')
        .select('amount')
        .eq('recipient_id', user.id)
        .gte('created_at', todayStart.toISOString());

      const todayEarnings = todayTransactions?.reduce((sum, t) => sum + t.amount, 0) || 0;

      const { data: pendingPayouts } = await supabase
        .from('payout_requests')
        .select('amount')
        .eq('user_id', user.id)
        .eq('status', 'pending');

      const pendingEarnings = pendingPayouts?.reduce((sum, p) => sum + p.amount, 0) || 0;

      setWalletData({
        balance: wallet?.balance || 0,
        pendingEarnings,
        todayEarnings
      });
    } catch (error) {
      console.error('Error loading wallet data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-4 border border-emerald-100/20 dark:border-emerald-900/20"
      >
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 animate-pulse" />
          <div className="flex-1">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-2" />
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3 animate-pulse" />
          </div>
        </div>
      </motion.div>
    );
  }

  if (variant === 'compact') {
    return (
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onNavigate('wallet')}
        className="glass-card rounded-2xl p-4 border border-emerald-100/20 dark:border-emerald-900/20 hover:border-emerald-200/40 dark:hover:border-emerald-800/40 tesla-transition w-full text-left group"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Your Earnings</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${walletData?.balance.toFixed(2) || '0.00'}
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 tesla-transition" />
        </div>
        {walletData && walletData.todayEarnings > 0 && (
          <div className="mt-3 pt-3 border-t border-emerald-100/20 dark:border-emerald-900/20 flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Today</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" />
              +${walletData.todayEarnings.toFixed(2)}
            </span>
          </div>
        )}
      </motion.button>
    );
  }

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onNavigate('wallet')}
      className="glass-card rounded-3xl p-6 border border-emerald-100/20 dark:border-emerald-900/20 hover:border-emerald-200/40 dark:hover:border-emerald-800/40 tesla-transition w-full text-left group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg">
            <Wallet className="w-7 h-7 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">FinePOSEY Wallet</p>
            <p className="text-xs text-gray-400 dark:text-gray-500">Tap to view details</p>
          </div>
        </div>
        <ArrowRight className="w-6 h-6 text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 tesla-transition" />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Available Balance</span>
          <span className="text-3xl font-bold text-gray-900 dark:text-white">
            ${walletData?.balance.toFixed(2) || '0.00'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-emerald-100/20 dark:border-emerald-900/20">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Today</p>
              <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                +${walletData?.todayEarnings.toFixed(2) || '0.00'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Pending</p>
              <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">
                ${walletData?.pendingEarnings.toFixed(2) || '0.00'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.button>
  );
};
