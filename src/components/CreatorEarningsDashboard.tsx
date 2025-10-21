import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  TrendingUp,
  Eye,
  Heart,
  ShoppingBag,
  Download,
  Calendar,
  Users,
  Zap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { Button } from './Button';

interface EarningsData {
  total_earned: number;
  pending_payout: number;
  available_balance: number;
  this_month: number;
  last_month: number;
  growth_percentage: number;
}

interface Transaction {
  id: string;
  amount: number;
  transaction_type: string;
  description: string;
  created_at: string;
  status: string;
}

interface ContentPerformance {
  content_id: string;
  title: string;
  thumbnail_url: string;
  views: number;
  likes: number;
  earnings: number;
  created_at: string;
}

export const CreatorEarningsDashboard: React.FC = () => {
  const { user } = useAuth();
  const [earnings, setEarnings] = useState<EarningsData | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [topContent, setTopContent] = useState<ContentPerformance[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingPayout, setProcessingPayout] = useState(false);

  useEffect(() => {
    if (user) {
      fetchEarningsData();
      fetchTransactions();
      fetchTopContent();
    }
  }, [user]);

  const fetchEarningsData = async () => {
    if (!user) return;

    try {
      // Get user wallet data
      const { data: userData } = await supabase
        .from('users')
        .select('wallet_balance_usd, wallet_pending_payouts')
        .eq('id', user.id)
        .single();

      // Calculate total earned from transactions
      const { data: salesData } = await supabase
        .from('wallet_transactions')
        .select('amount')
        .eq('user_id', user.id)
        .eq('transaction_type', 'sale');

      const totalEarned = salesData?.reduce((sum, t) => sum + Number(t.amount), 0) || 0;

      // Calculate this month's earnings
      const startOfMonth = new Date();
      startOfMonth.setDate(1);
      startOfMonth.setHours(0, 0, 0, 0);

      const { data: thisMonthData } = await supabase
        .from('wallet_transactions')
        .select('amount')
        .eq('user_id', user.id)
        .eq('transaction_type', 'sale')
        .gte('created_at', startOfMonth.toISOString());

      const thisMonth = thisMonthData?.reduce((sum, t) => sum + Number(t.amount), 0) || 0;

      // Calculate last month's earnings
      const startOfLastMonth = new Date(startOfMonth);
      startOfLastMonth.setMonth(startOfLastMonth.getMonth() - 1);
      const endOfLastMonth = new Date(startOfMonth);

      const { data: lastMonthData } = await supabase
        .from('wallet_transactions')
        .select('amount')
        .eq('user_id', user.id)
        .eq('transaction_type', 'sale')
        .gte('created_at', startOfLastMonth.toISOString())
        .lt('created_at', endOfLastMonth.toISOString());

      const lastMonth = lastMonthData?.reduce((sum, t) => sum + Number(t.amount), 0) || 0;

      const growthPercentage =
        lastMonth > 0 ? ((thisMonth - lastMonth) / lastMonth) * 100 : 0;

      setEarnings({
        total_earned: totalEarned,
        pending_payout: userData?.wallet_pending_payouts || 0,
        available_balance: userData?.wallet_balance_usd || 0,
        this_month: thisMonth,
        last_month: lastMonth,
        growth_percentage: growthPercentage,
      });
    } catch (error) {
      console.error('Error fetching earnings:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTransactions = async () => {
    if (!user) return;

    try {
      const { data } = await supabase
        .from('wallet_transactions')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(10);

      setTransactions(data || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const fetchTopContent = async () => {
    if (!user) return;

    try {
      const { data } = await supabase
        .from('taste_feed_content')
        .select('id, title, thumbnail_url, views_count, likes_count, created_at')
        .eq('creator_id', user.id)
        .order('views_count', { ascending: false })
        .limit(5);

      // Mock earnings calculation (in production, this would come from order_items)
      const contentWithEarnings = (data || []).map(content => ({
        content_id: content.id,
        title: content.title,
        thumbnail_url: content.thumbnail_url,
        views: content.views_count || 0,
        likes: content.likes_count || 0,
        earnings: Math.floor(Math.random() * 500) + 50, // Mock data
        created_at: content.created_at,
      }));

      setTopContent(contentWithEarnings);
    } catch (error) {
      console.error('Error fetching top content:', error);
    }
  };

  const requestPayout = async () => {
    if (!user || !earnings || earnings.pending_payout < 50) {
      alert('Minimum payout amount is $50');
      return;
    }

    setProcessingPayout(true);

    try {
      const { data, error } = await supabase.rpc('process_payout', {
        p_user_id: user.id,
        p_amount: earnings.pending_payout,
        p_payout_method: 'stripe',
      });

      if (error) throw error;

      alert('Payout request submitted! Processing typically takes 3-5 business days.');
      await fetchEarningsData();
      await fetchTransactions();
    } catch (error) {
      console.error('Error requesting payout:', error);
      alert('Failed to process payout request. Please try again.');
    } finally {
      setProcessingPayout(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Creator Earnings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track your performance and manage payouts
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Earned */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              ${earnings?.total_earned.toFixed(2)}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Earned</p>
          </motion.div>

          {/* Pending Payout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl">
                <Calendar className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              ${earnings?.pending_payout.toFixed(2)}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Pending Payout</p>
          </motion.div>

          {/* This Month */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              {earnings && earnings.growth_percentage !== 0 && (
                <span
                  className={`text-sm font-semibold ${
                    earnings.growth_percentage > 0
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {earnings.growth_percentage > 0 ? '+' : ''}
                  {earnings.growth_percentage.toFixed(1)}%
                </span>
              )}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              ${earnings?.this_month.toFixed(2)}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">This Month</p>
          </motion.div>

          {/* Available Balance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl">
                <Zap className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              ${earnings?.available_balance.toFixed(2)}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Available Balance</p>
          </motion.div>
        </div>

        {/* Payout Button */}
        {earnings && earnings.pending_payout >= 50 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl p-6 mb-8 text-white"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-1">Ready to withdraw?</h3>
                <p className="text-white/80">
                  You have ${earnings.pending_payout.toFixed(2)} available for payout
                </p>
              </div>
              <Button
                onClick={requestPayout}
                disabled={processingPayout}
                className="bg-white text-pink-600 hover:bg-gray-100"
              >
                {processingPayout ? (
                  <>Processing...</>
                ) : (
                  <>
                    <Download className="w-5 h-5 mr-2" />
                    Request Payout
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Performing Content */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Top Performing Content
            </h2>
            <div className="space-y-4">
              {topContent.map((content, index) => (
                <div
                  key={content.content_id}
                  className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                    #{index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                      {content.title}
                    </h3>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-600 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {content.views.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        {content.likes.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">
                      ${content.earnings.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Recent Transactions
            </h2>
            <div className="space-y-3">
              {transactions.map(transaction => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        transaction.transaction_type === 'sale'
                          ? 'bg-green-100 dark:bg-green-900/20'
                          : 'bg-blue-100 dark:bg-blue-900/20'
                      }`}
                    >
                      {transaction.transaction_type === 'sale' ? (
                        <ShoppingBag className="w-5 h-5 text-green-600" />
                      ) : (
                        <Download className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {transaction.transaction_type === 'sale' ? 'Sale' : 'Payout'}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(transaction.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <p
                    className={`font-bold ${
                      Number(transaction.amount) > 0
                        ? 'text-green-600'
                        : 'text-gray-600'
                    }`}
                  >
                    {Number(transaction.amount) > 0 ? '+' : ''}$
                    {Math.abs(Number(transaction.amount)).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
