import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  Users,
  TrendingUp,
  Heart,
  ShoppingCart,
  Sparkles,
  BarChart3,
  PieChart,
  Filter,
  Calendar,
  Download,
  CheckCircle,
  Award
} from 'lucide-react';

interface TQIMetric {
  id: string;
  campaignName: string;
  totalImpressions: number;
  qualifiedImpressions: number;
  tqiScore: number;
  tasteMatch: number;
  engagementRate: number;
  conversionRate: number;
  cost: number;
  revenue: number;
}

export default function TQIDashboard() {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('30d');

  const campaigns: TQIMetric[] = [
    {
      id: '1',
      campaignName: 'Luxury Fall Collection',
      totalImpressions: 1500000,
      qualifiedImpressions: 1125000,
      tqiScore: 75,
      tasteMatch: 82,
      engagementRate: 8.5,
      conversionRate: 4.2,
      cost: 45000,
      revenue: 189000
    },
    {
      id: '2',
      campaignName: 'Sustainable Beauty Line',
      totalImpressions: 980000,
      qualifiedImpressions: 823000,
      tqiScore: 84,
      tasteMatch: 89,
      engagementRate: 12.3,
      conversionRate: 6.8,
      cost: 32000,
      revenue: 217600
    },
    {
      id: '3',
      campaignName: 'Urban Streetwear Drop',
      totalImpressions: 2100000,
      qualifiedImpressions: 1470000,
      tqiScore: 70,
      tasteMatch: 76,
      engagementRate: 6.8,
      conversionRate: 3.5,
      cost: 58000,
      revenue: 203000
    }
  ];

  const totalImpressions = campaigns.reduce((sum, c) => sum + c.totalImpressions, 0);
  const totalQualified = campaigns.reduce((sum, c) => sum + c.qualifiedImpressions, 0);
  const avgTQI = (campaigns.reduce((sum, c) => sum + c.tqiScore, 0) / campaigns.length).toFixed(0);
  const avgTasteMatch = (campaigns.reduce((sum, c) => sum + c.tasteMatch, 0) / campaigns.length).toFixed(0);
  const totalSpend = campaigns.reduce((sum, c) => sum + c.cost, 0);
  const totalRevenue = campaigns.reduce((sum, c) => sum + c.revenue, 0);

  const getTQIColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTQIBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 dark:bg-green-900/30';
    if (score >= 60) return 'bg-yellow-100 dark:bg-yellow-900/30';
    return 'bg-red-100 dark:bg-red-900/30';
  };

  const calculateROAS = (revenue: number, cost: number) => {
    return (revenue / cost).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
            <Target className="w-10 h-10 text-purple-600" />
            TQI Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Taste-Qualified Impressions: Measure ad effectiveness through taste profile matching
          </p>
        </div>

        {/* What is TQI Info Banner */}
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl p-6 mb-8 text-white">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">What is TQI?</h3>
              <p className="text-white/90 text-sm mb-2">
                Taste-Qualified Impressions (TQI) measures how well your ads reach users whose taste profiles match your brand.
                Higher TQI scores mean your content is being served to the right audience.
              </p>
              <div className="flex items-center gap-6 text-sm">
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Better targeting
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Higher engagement
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Improved ROI
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Total Impressions</span>
              <Eye className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {(totalImpressions / 1000000).toFixed(1)}M
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">All campaigns</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Qualified</span>
              <Target className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-600 mb-1">
              {(totalQualified / 1000000).toFixed(1)}M
            </p>
            <p className="text-xs text-green-600">
              {((totalQualified / totalImpressions) * 100).toFixed(0)}% qualified
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Avg TQI Score</span>
              <Award className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-purple-600 mb-1">
              {avgTQI}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Out of 100</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Taste Match</span>
              <Sparkles className="w-5 h-5 text-yellow-600" />
            </div>
            <p className="text-3xl font-bold text-yellow-600 mb-1">
              {avgTasteMatch}%
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Profile alignment</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Total Spend</span>
              <ShoppingCart className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              ${(totalSpend / 1000).toFixed(0)}K
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Ad spend</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">ROAS</span>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-600 mb-1">
              {calculateROAS(totalRevenue, totalSpend)}x
            </p>
            <p className="text-xs text-green-600">Return on ad spend</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg mb-6">
          <div className="flex items-center gap-4 flex-wrap">
            <Calendar className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Timeframe:</span>
            <div className="flex gap-2">
              {(['7d', '30d', '90d'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1 rounded-lg text-sm transition-all ${
                    timeframe === tf
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {tf.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="flex-1" />
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* Campaign Performance */}
        <div className="space-y-4">
          {campaigns.map((campaign, index) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              {/* Campaign Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {campaign.campaignName}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <span>Last {timeframe}</span>
                  </div>
                </div>

                {/* TQI Score Badge */}
                <div className={`flex flex-col items-center justify-center w-24 h-24 rounded-xl ${getTQIBgColor(campaign.tqiScore)}`}>
                  <Target className={`w-8 h-8 mb-1 ${getTQIColor(campaign.tqiScore)}`} />
                  <p className={`text-2xl font-bold ${getTQIColor(campaign.tqiScore)}`}>
                    {campaign.tqiScore}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">TQI Score</p>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Impressions</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {(campaign.totalImpressions / 1000).toFixed(0)}K
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Qualified</p>
                  <p className="text-lg font-bold text-green-600">
                    {(campaign.qualifiedImpressions / 1000).toFixed(0)}K
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Qualification %</p>
                  <p className="text-lg font-bold text-purple-600">
                    {((campaign.qualifiedImpressions / campaign.totalImpressions) * 100).toFixed(0)}%
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Taste Match</p>
                  <p className="text-lg font-bold text-yellow-600">
                    {campaign.tasteMatch}%
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Engagement</p>
                  <p className="text-lg font-bold text-blue-600">
                    {campaign.engagementRate}%
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Conversion</p>
                  <p className="text-lg font-bold text-green-600">
                    {campaign.conversionRate}%
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Cost</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    ${(campaign.cost / 1000).toFixed(0)}K
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">ROAS</p>
                  <p className="text-lg font-bold text-green-600">
                    {calculateROAS(campaign.revenue, campaign.cost)}x
                  </p>
                </div>
              </div>

              {/* TQI Score Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <span>TQI Score</span>
                  <span>{campaign.tqiScore}/100</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all ${
                      campaign.tqiScore >= 80
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                        : campaign.tqiScore >= 60
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                        : 'bg-gradient-to-r from-red-500 to-orange-500'
                    }`}
                    style={{ width: `${campaign.tqiScore}%` }}
                  />
                </div>
              </div>

              {/* Qualification Rate Bar */}
              <div>
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <span>Qualification Rate</span>
                  <span>{((campaign.qualifiedImpressions / campaign.totalImpressions) * 100).toFixed(0)}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all"
                    style={{ width: `${(campaign.qualifiedImpressions / campaign.totalImpressions) * 100}%` }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* TQI Optimization Tips */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-600" />
            TQI Optimization Tips
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <h4 className="font-bold text-blue-900 dark:text-blue-300 mb-2">Refine Targeting</h4>
              <p className="text-sm text-blue-800 dark:text-blue-400">
                Use Taste AI to better understand your audience's preferences
              </p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <h4 className="font-bold text-green-900 dark:text-green-300 mb-2">Optimize Content</h4>
              <p className="text-sm text-green-800 dark:text-green-400">
                Create content that aligns with your target audience's taste profiles
              </p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <h4 className="font-bold text-purple-900 dark:text-purple-300 mb-2">Test & Learn</h4>
              <p className="text-sm text-purple-800 dark:text-purple-400">
                Run A/B tests to find what resonates with qualified audiences
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
