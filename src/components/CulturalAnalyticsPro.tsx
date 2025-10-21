import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, TrendingUp, Users, MapPin, BarChart3, Award, Eye, Target, Calendar, Download } from 'lucide-react';

export default function CulturalAnalyticsPro() {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('30d');

  const culturalMetrics = [
    { region: 'North America', engagement: 2.4, growth: 12.5, culturalScore: 87, topTrend: 'Coastal Style' },
    { region: 'Europe', engagement: 3.1, growth: 18.3, culturalScore: 92, topTrend: 'Minimalism' },
    { region: 'Asia Pacific', engagement: 4.2, growth: 25.7, culturalScore: 89, topTrend: 'K-Fashion' },
    { region: 'Latin America', engagement: 2.8, growth: 15.4, culturalScore: 85, topTrend: 'Bold Colors' },
    { region: 'Middle East', engagement: 2.1, growth: 22.1, culturalScore: 88, topTrend: 'Modest Fashion' }
  ];

  const culturalMoments = [
    { name: 'Diwali', region: 'India', impact: 'High', reach: '450M', revenue: '$2.3M', date: 'Nov 2025' },
    { name: 'Fashion Week Paris', region: 'France', impact: 'Very High', reach: '680M', revenue: '$5.1M', date: 'Oct 2025' },
    { name: 'Lunar New Year', region: 'Asia', impact: 'Very High', reach: '1.2B', revenue: '$8.7M', date: 'Feb 2026' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                <Globe className="w-10 h-10 text-purple-600" />
                Cultural Analytics Pro
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Advanced cultural insights for brands and agencies
              </p>
            </div>
            <span className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-bold">
              PRO
            </span>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Global Reach</span>
              <Globe className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">2.8B</p>
            <p className="text-xs text-green-600">+15.3% from last month</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Cultural Score</span>
              <Award className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">88</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Platform average</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Active Regions</span>
              <MapPin className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">127</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Countries & territories</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Revenue Impact</span>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-600 mb-1">$16.1M</p>
            <p className="text-xs text-green-600">Cultural campaigns</p>
          </div>
        </div>

        {/* Timeframe Filter */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg mb-6">
          <div className="flex items-center gap-4">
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
              Export Report
            </button>
          </div>
        </div>

        {/* Regional Performance */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <MapPin className="w-6 h-6 text-red-600" />
            Regional Performance
          </h2>

          <div className="space-y-4">
            {culturalMetrics.map((metric, idx) => (
              <motion.div
                key={metric.region}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="border border-gray-200 dark:border-gray-700 rounded-xl p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{metric.region}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Top Trend: {metric.topTrend}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-purple-600">{metric.culturalScore}</div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Cultural Score</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Avg Engagement</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{metric.engagement}M</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Growth Rate</p>
                    <p className="text-lg font-bold text-green-600">+{metric.growth}%</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
                      style={{ width: `${metric.culturalScore}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Upcoming Cultural Moments */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-600" />
            Upcoming Cultural Moments
          </h2>

          <div className="space-y-4">
            {culturalMoments.map((moment, idx) => (
              <motion.div
                key={moment.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border border-blue-200 dark:border-blue-800"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{moment.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{moment.region} • {moment.date}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    moment.impact === 'Very High'
                      ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                      : 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
                  }`}>
                    {moment.impact} Impact
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Potential Reach</p>
                    <p className="text-lg font-bold text-blue-600 flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {moment.reach}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Est. Revenue</p>
                    <p className="text-lg font-bold text-green-600 flex items-center gap-1">
                      <Target className="w-4 h-4" />
                      {moment.revenue}
                    </p>
                  </div>
                </div>

                <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition-all">
                  Plan Campaign
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Pro Features */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-6">Pro Features</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <BarChart3 className="w-10 h-10 mb-3" />
              <h3 className="text-xl font-bold mb-2">Advanced Analytics</h3>
              <p className="text-sm text-white/80">Deep cultural insights and trend forecasting</p>
            </div>
            <div>
              <Users className="w-10 h-10 mb-3" />
              <h3 className="text-xl font-bold mb-2">Ambassador Network</h3>
              <p className="text-sm text-white/80">Connect with cultural ambassadors worldwide</p>
            </div>
            <div>
              <Target className="w-10 h-10 mb-3" />
              <h3 className="text-xl font-bold mb-2">Campaign Planning</h3>
              <p className="text-sm text-white/80">AI-powered cultural moment targeting</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
