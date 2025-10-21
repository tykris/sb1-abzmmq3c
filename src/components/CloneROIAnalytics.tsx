import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  DollarSign,
  Copy,
  Users,
  ShoppingCart,
  Eye,
  Share2,
  BarChart3,
  LineChart,
  PieChart,
  Calendar,
  Download,
  Filter,
  ArrowUp,
  ArrowDown
} from 'lucide-react';

interface CloneData {
  id: string;
  originalCreator: string;
  contentTitle: string;
  cloneCount: number;
  totalRevenue: number;
  avgRevenuePerClone: number;
  topCloner: string;
  topClonerRevenue: number;
  trend: 'up' | 'down' | 'stable';
  period: string;
}

export default function CloneROIAnalytics() {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d' | 'all'>('30d');
  const [sortBy, setSortBy] = useState<'revenue' | 'clones' | 'roi'>('revenue');

  const cloneData: CloneData[] = [
    {
      id: '1',
      originalCreator: 'Sarah Milano',
      contentTitle: 'Parisian Street Style Guide',
      cloneCount: 2847,
      totalRevenue: 142350,
      avgRevenuePerClone: 50,
      topCloner: 'Emma Chen',
      topClonerRevenue: 8450,
      trend: 'up',
      period: '30 days'
    },
    {
      id: '2',
      originalCreator: 'Alex Rivera',
      contentTitle: 'Minimalist Home Decor',
      cloneCount: 1923,
      totalRevenue: 96150,
      avgRevenuePerClone: 50,
      topCloner: 'James Park',
      topClonerRevenue: 6720,
      trend: 'up',
      period: '30 days'
    },
    {
      id: '3',
      originalCreator: 'Maya Thompson',
      contentTitle: 'Summer Fashion Essentials',
      cloneCount: 3542,
      totalRevenue: 177100,
      avgRevenuePerClone: 50,
      topCloner: 'Sofia Costa',
      topClonerRevenue: 9890,
      trend: 'stable',
      period: '30 days'
    },
    {
      id: '4',
      originalCreator: 'David Kim',
      contentTitle: 'Tokyo Food Tour',
      cloneCount: 1456,
      totalRevenue: 72800,
      avgRevenuePerClone: 50,
      topCloner: 'Yuki Tanaka',
      topClonerRevenue: 5430,
      trend: 'down',
      period: '30 days'
    }
  ];

  const totalClones = cloneData.reduce((sum, item) => sum + item.cloneCount, 0);
  const totalRevenue = cloneData.reduce((sum, item) => sum + item.totalRevenue, 0);
  const avgROI = (totalRevenue / totalClones).toFixed(2);

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    if (trend === 'up') return <ArrowUp className="w-4 h-4 text-green-600" />;
    if (trend === 'down') return <ArrowDown className="w-4 h-4 text-red-600" />;
    return <div className="w-4 h-4" />;
  };

  const getTrendColor = (trend: 'up' | 'down' | 'stable') => {
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
            <TrendingUp className="w-10 h-10 text-green-600" />
            Clone ROI Analytics
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track revenue generated from content clones across the platform
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Total Clones</span>
              <Copy className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {totalClones.toLocaleString()}
            </p>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <ArrowUp className="w-3 h-3" />
              +12.5% from last month
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Total Revenue</span>
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              ${(totalRevenue / 1000).toFixed(1)}K
            </p>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <ArrowUp className="w-3 h-3" />
              +18.3% from last month
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Avg ROI per Clone</span>
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              ${avgROI}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Avg earnings per clone
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Active Cloners</span>
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              6,842
            </p>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <ArrowUp className="w-3 h-3" />
              +8.7% from last month
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg mb-6">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Timeframe:</span>
              <div className="flex gap-2">
                {(['7d', '30d', '90d', 'all'] as const).map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-3 py-1 rounded-lg text-sm transition-all ${
                      timeframe === tf
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {tf === 'all' ? 'All Time' : tf.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm"
              >
                <option value="revenue">Revenue</option>
                <option value="clones">Clone Count</option>
                <option value="roi">ROI</option>
              </select>
            </div>

            <div className="flex-1" />

            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
              <Download className="w-4 h-4" />
              Export Report
            </button>
          </div>
        </div>

        {/* Top Performing Content */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-blue-600" />
            Top Performing Content
          </h2>

          <div className="space-y-4">
            {cloneData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl font-bold text-gray-400">#{index + 1}</span>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          {item.contentTitle}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          by {item.originalCreator}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 ${getTrendColor(item.trend)}`}>
                    {getTrendIcon(item.trend)}
                    <span className="text-sm font-bold">{item.trend.toUpperCase()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Total Clones</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-1">
                      <Copy className="w-4 h-4 text-blue-600" />
                      {item.cloneCount.toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Total Revenue</p>
                    <p className="text-xl font-bold text-green-600 flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      ${(item.totalRevenue / 1000).toFixed(1)}K
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Avg per Clone</p>
                    <p className="text-xl font-bold text-purple-600">
                      ${item.avgRevenuePerClone}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Top Cloner</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      {item.topCloner}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Top Revenue</p>
                    <p className="text-xl font-bold text-blue-600">
                      ${item.topClonerRevenue.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Revenue Distribution Bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-2">
                    <span>Revenue Distribution</span>
                    <span>100%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <div className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full" style={{ width: '100%' }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Revenue Trends Chart Placeholder */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <LineChart className="w-6 h-6 text-purple-600" />
            Revenue Trends
          </h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-900 rounded-xl">
            <p className="text-gray-500">Chart visualization would go here</p>
          </div>
        </div>
      </div>
    </div>
  );
}
