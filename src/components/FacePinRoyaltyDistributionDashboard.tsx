import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Eye,
  ShoppingBag,
  Copy,
  Star,
  Calendar,
  Download,
  Filter,
  PieChart,
  BarChart3,
  ArrowUpRight
} from 'lucide-react';
import { supabase } from '../lib/supabase';

interface RoyaltyRecord {
  royalty_id: string;
  appearance_id: string;
  user_id: string;
  content_id: string;
  revenue_source: string;
  revenue_amount: number;
  currency: string;
  percentage_earned: number;
  calculated_at: string;
  paid_out: boolean;
  payout_date?: string;
}

interface FacePinRoyaltyDistributionDashboardProps {
  userId: string;
  pinId?: string;
}

export const FacePinRoyaltyDistributionDashboard: React.FC<FacePinRoyaltyDistributionDashboardProps> = ({
  userId,
  pinId
}) => {
  const [royalties, setRoyalties] = useState<RoyaltyRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');
  const [sourceFilter, setSourceFilter] = useState<string>('all');

  const loadRoyalties = async () => {
    try {
      let query = supabase
        .from('appearance_royalties')
        .select('*')
        .eq('user_id', userId)
        .order('calculated_at', { ascending: false });

      if (timeRange !== 'all') {
        const days = parseInt(timeRange);
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        query = query.gte('calculated_at', cutoffDate.toISOString());
      }

      const { data, error } = await query;

      if (error) throw error;
      setRoyalties(data || []);
    } catch (err) {
      console.error('Error loading royalties:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoyalties();
  }, [userId, timeRange]);

  const filteredRoyalties = sourceFilter === 'all'
    ? royalties
    : royalties.filter(r => r.revenue_source === sourceFilter);

  const stats = {
    totalEarnings: filteredRoyalties.reduce((sum, r) => sum + r.revenue_amount, 0),
    paidOut: filteredRoyalties.filter(r => r.paid_out).reduce((sum, r) => sum + r.revenue_amount, 0),
    pending: filteredRoyalties.filter(r => !r.paid_out).reduce((sum, r) => sum + r.revenue_amount, 0),
    transactionCount: filteredRoyalties.length,
    avgPerTransaction: filteredRoyalties.length > 0
      ? filteredRoyalties.reduce((sum, r) => sum + r.revenue_amount, 0) / filteredRoyalties.length
      : 0
  };

  const sourceBreakdown = filteredRoyalties.reduce((acc, r) => {
    if (!acc[r.revenue_source]) {
      acc[r.revenue_source] = 0;
    }
    acc[r.revenue_source] += r.revenue_amount;
    return acc;
  }, {} as Record<string, number>);

  const revenueSources = [
    { value: 'affiliate_click', label: 'Affiliate Clicks', icon: ArrowUpRight, color: 'text-cyan-500', bgColor: 'bg-cyan-500' },
    { value: 'product_sale', label: 'Product Sales', icon: ShoppingBag, color: 'text-green-500', bgColor: 'bg-green-500' },
    { value: 'view_milestone', label: 'View Milestones', icon: Eye, color: 'text-purple-500', bgColor: 'bg-purple-500' },
    { value: 'clone', label: 'Content Clones', icon: Copy, color: 'text-blue-500', bgColor: 'bg-blue-500' },
    { value: 'brand_sponsorship', label: 'Brand Sponsorships', icon: Star, color: 'text-yellow-500', bgColor: 'bg-yellow-500' }
  ];

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const getSourceIcon = (source: string) => {
    const sourceData = revenueSources.find(s => s.value === source);
    return sourceData ? sourceData.icon : DollarSign;
  };

  const getSourceColor = (source: string) => {
    const sourceData = revenueSources.find(s => s.value === source);
    return sourceData ? sourceData.color : 'text-gray-500';
  };

  const getSourceLabel = (source: string) => {
    const sourceData = revenueSources.find(s => s.value === source);
    return sourceData ? sourceData.label : source;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-green-500 via-cyan-500 to-purple-500 rounded-3xl p-6 text-white">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold mb-1">Royalty Dashboard</h3>
            <p className="text-sm opacity-90">Track your Face Pin™ earnings</p>
          </div>
          <DollarSign className="w-8 h-8 opacity-80" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
            <DollarSign className="w-5 h-5 mb-2 opacity-90" />
            <div className="text-2xl font-bold">{formatMoney(stats.totalEarnings)}</div>
            <div className="text-sm opacity-90">Total Earnings</div>
          </div>

          <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
            <TrendingUp className="w-5 h-5 mb-2 opacity-90" />
            <div className="text-2xl font-bold">{formatMoney(stats.paidOut)}</div>
            <div className="text-sm opacity-90">Paid Out</div>
          </div>

          <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
            <Clock className="w-5 h-5 mb-2 opacity-90" />
            <div className="text-2xl font-bold">{formatMoney(stats.pending)}</div>
            <div className="text-sm opacity-90">Pending</div>
          </div>

          <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
            <BarChart3 className="w-5 h-5 mb-2 opacity-90" />
            <div className="text-2xl font-bold">{stats.transactionCount}</div>
            <div className="text-sm opacity-90">Transactions</div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="all">All Time</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">All Sources</option>
            {revenueSources.map(source => (
              <option key={source.value} value={source.value}>
                {source.label}
              </option>
            ))}
          </select>
        </div>

        <button className="ml-auto px-4 py-2 rounded-xl bg-purple-500 text-white font-semibold hover:bg-purple-600 transition-colors flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      <div>
        <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <PieChart className="w-5 h-5 text-purple-500" />
          Revenue by Source
        </h4>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {revenueSources.map((source, index) => {
            const amount = sourceBreakdown[source.value] || 0;
            const percentage = stats.totalEarnings > 0
              ? (amount / stats.totalEarnings) * 100
              : 0;

            return (
              <motion.div
                key={source.value}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-xl ${source.bgColor} bg-opacity-10`}>
                    <source.icon className={`w-5 h-5 ${source.color}`} />
                  </div>
                  <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                    {percentage.toFixed(1)}%
                  </span>
                </div>

                <div className="mb-2">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatMoney(amount)}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {source.label}
                  </div>
                </div>

                <div className="bg-gray-100 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    className={`h-full ${source.bgColor} rounded-full`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div>
        <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-purple-500" />
          Recent Transactions
        </h4>

        {filteredRoyalties.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-2xl">
            <DollarSign className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">No royalty transactions yet</p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
              Earnings will appear as your content generates revenue
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredRoyalties.slice(0, 20).map((royalty, index) => {
              const SourceIcon = getSourceIcon(royalty.revenue_source);
              const sourceColor = getSourceColor(royalty.revenue_source);

              return (
                <motion.div
                  key={royalty.royalty_id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-xl ${sourceColor} bg-opacity-10`}>
                      <SourceIcon className={`w-5 h-5 ${sourceColor}`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-900 dark:text-white mb-1">
                        {getSourceLabel(royalty.revenue_source)}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(royalty.calculated_at).toLocaleDateString()} • {royalty.percentage_earned}% share
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600 dark:text-green-400">
                        {formatMoney(royalty.revenue_amount)}
                      </div>
                      {royalty.paid_out ? (
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          Paid {royalty.payout_date ? new Date(royalty.payout_date).toLocaleDateString() : ''}
                        </div>
                      ) : (
                        <div className="text-xs text-yellow-500 font-semibold">
                          Pending
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {stats.pending > 0 && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-2xl p-4 border border-yellow-200 dark:border-yellow-800">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
            <div className="flex-1">
              <h5 className="font-semibold text-gray-900 dark:text-white mb-1">
                Pending Payout
              </h5>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                You have <span className="font-bold text-yellow-600 dark:text-yellow-400">{formatMoney(stats.pending)}</span> pending payout.
                Royalties are typically processed within 7-14 business days.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
