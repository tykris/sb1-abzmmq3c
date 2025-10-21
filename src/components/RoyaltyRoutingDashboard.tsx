/**
 * Royalty Routing Dashboard
 * LOOP Licensing Marketplace revenue distribution with dynamic splits
 */

import React, { useState } from 'react';
import {
  DollarSign,
  TrendingUp,
  Users,
  Award,
  CheckCircle,
  ShoppingBag,
  Zap,
  Eye,
  Shield,
  GitBranch,
  BarChart3,
  Clock,
  Target,
  Sparkles,
  Info,
} from 'lucide-react';

interface LicenseTransaction {
  id: string;
  transactionNumber: string;
  memoryName: string;
  licensee: string;
  totalAmount: number;
  looprank: number;
  tier: string;
  category: string;
  creatorShare: number;
  creatorPayout: number;
  contributorShare: number;
  contributorPayout: number;
  platformShare: number;
  platformPayout: number;
  licenseeValue: number;
  status: 'pending' | 'processing' | 'completed';
  contributors: number;
}

interface RevenueBreakdown {
  period: string;
  totalRevenue: number;
  totalLicenses: number;
  creatorEarnings: number;
  contributorEarnings: number;
  platformRevenue: number;
}

export default function RoyaltyRoutingDashboard() {
  const [selectedView, setSelectedView] = useState<'overview' | 'transactions' | 'analytics'>('overview');

  const revenueData: RevenueBreakdown = {
    period: 'Last 30 Days',
    totalRevenue: 12450.80,
    totalLicenses: 47,
    creatorEarnings: 2864.68,
    contributorEarnings: 872.56,
    platformRevenue: 2490.16,
  };

  const transactions: LicenseTransaction[] = [
    {
      id: '1',
      transactionNumber: 'LTX-20251004-0001',
      memoryName: 'City Core 2023',
      licensee: 'Urban Brand Co.',
      totalAmount: 185.90,
      looprank: 91,
      tier: 'tier_s',
      category: 'fashion',
      creatorShare: 28.5,
      creatorPayout: 52.98,
      contributorShare: 9.0,
      contributorPayout: 16.73,
      platformShare: 20.0,
      platformPayout: 37.18,
      licenseeValue: 79.01,
      status: 'completed',
      contributors: 2,
    },
    {
      id: '2',
      transactionNumber: 'LTX-20251004-0002',
      memoryName: 'Quiet Luxury NYE',
      licensee: 'Luxury Events Inc.',
      totalAmount: 143.50,
      looprank: 88,
      tier: 'tier_a',
      category: 'fashion',
      creatorShare: 24.0,
      creatorPayout: 34.44,
      contributorShare: 7.5,
      contributorPayout: 10.76,
      platformShare: 20.0,
      platformPayout: 28.70,
      licenseeValue: 69.60,
      status: 'completed',
      contributors: 3,
    },
    {
      id: '3',
      transactionNumber: 'LTX-20251004-0003',
      memoryName: 'Afro Tech Luxe',
      licensee: 'Global Fashion Media',
      totalAmount: 111.80,
      looprank: 86,
      tier: 'tier_a',
      category: 'fashion',
      creatorShare: 23.0,
      creatorPayout: 25.71,
      contributorShare: 7.0,
      contributorPayout: 7.83,
      platformShare: 20.0,
      platformPayout: 22.36,
      licenseeValue: 55.90,
      status: 'processing',
      contributors: 4,
    },
  ];

  const tierConfig = [
    { tier: 'S', range: '90-100', creatorShare: '25-30%', contributorShare: '8-10%', emoji: '🌟', color: 'yellow' },
    { tier: 'A', range: '75-89', creatorShare: '20-25%', contributorShare: '6-8%', emoji: '🔁', color: 'blue' },
    { tier: 'B', range: '50-74', creatorShare: '15-20%', contributorShare: '5-6%', emoji: '📎', color: 'purple' },
    { tier: 'C', range: '0-49', creatorShare: '15-18%', contributorShare: '5%', emoji: '🗃', color: 'gray' },
  ];

  const categoryMultipliers = [
    { category: 'Fashion', multiplier: '1.0×', description: 'Base rate' },
    { category: 'Music', multiplier: '1.1×', description: '+10% bonus' },
    { category: 'Travel', multiplier: '0.9×', description: '-10% adjustment' },
    { category: 'Food', multiplier: '0.85×', description: '-15% adjustment' },
    { category: 'Moments', multiplier: '0.95×', description: '-5% adjustment' },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
          <DollarSign className="w-8 h-8 text-green-600" />
          LOOP™ Royalty Distribution
        </h1>
        <p className="text-gray-600">Memory-based IP monetization with automated revenue sharing</p>
      </div>

      {/* View Toggle */}
      <div className="flex gap-2 border-b border-gray-200">
        {(['overview', 'transactions', 'analytics'] as const).map((view) => (
          <button
            key={view}
            onClick={() => setSelectedView(view)}
            className={`
              px-6 py-3 font-medium capitalize transition-all border-b-2
              ${selectedView === view
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'}
            `}
          >
            {view}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {selectedView === 'overview' && (
        <div className="space-y-6">
          {/* Revenue Summary */}
          <div className="bg-gradient-to-br from-green-600 to-emerald-600 text-white rounded-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-green-100 text-sm mb-1">{revenueData.period}</p>
                <p className="text-5xl font-bold">${revenueData.totalRevenue.toLocaleString()}</p>
                <p className="text-green-100 mt-2">{revenueData.totalLicenses} licenses sold</p>
              </div>

              <div className="text-right">
                <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg mb-2">
                  <div className="text-xs text-green-100 mb-1">Avg per License</div>
                  <div className="text-2xl font-bold">${(revenueData.totalRevenue / revenueData.totalLicenses).toFixed(2)}</div>
                </div>
                <div className="flex items-center gap-1 text-green-100 text-sm">
                  <CheckCircle className="w-4 h-4" />
                  <span>All payouts automated</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="flex items-center gap-2 text-white/80 mb-2">
                  <Users className="w-4 h-4" />
                  <span className="text-xs font-semibold">CREATORS</span>
                </div>
                <div className="text-3xl font-bold mb-1">${revenueData.creatorEarnings.toLocaleString()}</div>
                <div className="text-sm text-white/80">
                  {((revenueData.creatorEarnings / revenueData.totalRevenue) * 100).toFixed(1)}% of total
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="flex items-center gap-2 text-white/80 mb-2">
                  <Shield className="w-4 h-4" />
                  <span className="text-xs font-semibold">CONTRIBUTORS</span>
                </div>
                <div className="text-3xl font-bold mb-1">${revenueData.contributorEarnings.toLocaleString()}</div>
                <div className="text-sm text-white/80">
                  {((revenueData.contributorEarnings / revenueData.totalRevenue) * 100).toFixed(1)}% of total
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="flex items-center gap-2 text-white/80 mb-2">
                  <Zap className="w-4 h-4" />
                  <span className="text-xs font-semibold">PLATFORM</span>
                </div>
                <div className="text-3xl font-bold mb-1">${revenueData.platformRevenue.toLocaleString()}</div>
                <div className="text-sm text-white/80">20% fixed</div>
              </div>
            </div>
          </div>

          {/* Revenue Streams */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
              Revenue Streams Enabled
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: <GitBranch />, title: 'Folder Licensing', desc: 'Brands & peers license memories' },
                { icon: <Sparkles />, title: 'Style Node IP Resale', desc: 'Cross-category remix rights' },
                { icon: <Target />, title: 'Event-Based Reuse', desc: 'Cultural asset licensing' },
                { icon: <Shield />, title: 'Face Pin™ IP', desc: 'Paid appearance rights' },
              ].map((stream, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-lg border-2 border-gray-200 hover:border-blue-300 transition-all"
                >
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 text-blue-600">
                    {stream.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{stream.title}</h3>
                    <p className="text-sm text-gray-600">{stream.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payout Flow */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-2 border-blue-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Zap className="w-6 h-6 text-yellow-600" />
              Automated Payout Flow
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg p-4 border-2 border-blue-300">
                <div className="text-center mb-3">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900">Creator</h3>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-1">15-30%</div>
                  <p className="text-xs text-gray-600">Varies by LOOPRank & Tier</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border-2 border-purple-300">
                <div className="text-center mb-3">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900">Contributors</h3>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-1">5-10%</div>
                  <p className="text-xs text-gray-600">Face Pin™ approved peers</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border-2 border-gray-300">
                <div className="text-center mb-3">
                  <div className="w-12 h-12 bg-gray-500 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900">Platform</h3>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-600 mb-1">20%</div>
                  <p className="text-xs text-gray-600">Fixed platform share</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border-2 border-yellow-300">
                <div className="text-center mb-3">
                  <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-2">
                    <ShoppingBag className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900">Licensee</h3>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-600 mb-1">45-60%</div>
                  <p className="text-xs text-gray-600">Remaining value</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tier Configuration */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Award className="w-6 h-6 text-yellow-600" />
              Dynamic Share by LOOPRank Tier
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {tierConfig.map((config) => (
                <div
                  key={config.tier}
                  className={`p-4 rounded-lg border-2 border-${config.color}-200 bg-${config.color}-50`}
                >
                  <div className="text-center mb-3">
                    <div className="text-4xl mb-2">{config.emoji}</div>
                    <h3 className="font-bold text-gray-900">Tier {config.tier}</h3>
                    <p className="text-xs text-gray-600">LOOPRank {config.range}</p>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div>
                      <div className="text-gray-600 text-xs">Creator Share</div>
                      <div className="font-bold text-gray-900">{config.creatorShare}</div>
                    </div>
                    <div>
                      <div className="text-gray-600 text-xs">Contributor Share</div>
                      <div className="font-bold text-gray-900">{config.contributorShare}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Transactions Tab */}
      {selectedView === 'transactions' && (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900">
                All transactions are processed automatically via smart contracts. Revenue splits are calculated based on LOOPRank, tier, and category at the time of purchase.
              </div>
            </div>
          </div>

          {transactions.map((tx) => (
            <div key={tx.id} className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:border-blue-300 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1">{tx.memoryName}</h3>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span>TXN: {tx.transactionNumber}</span>
                    <span>•</span>
                    <span>Licensee: {tx.licensee}</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900 mb-1">${tx.totalAmount}</div>
                  <span className={`
                    px-3 py-1 rounded-full text-xs font-bold
                    ${tx.status === 'completed' ? 'bg-green-100 text-green-700' :
                      tx.status === 'processing' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'}
                  `}>
                    {tx.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <div className="text-xs text-gray-600 mb-1">LOOPRank</div>
                  <div className="font-bold text-blue-600">{tx.looprank}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Tier</div>
                  <div className="font-bold text-gray-900">{tx.tier.replace('_', ' ').toUpperCase()}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Category</div>
                  <div className="font-bold text-gray-900 capitalize">{tx.category}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Contributors</div>
                  <div className="font-bold text-gray-900">{tx.contributors}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="text-xs text-gray-600 mb-1">Creator ({tx.creatorShare}%)</div>
                  <div className="font-bold text-green-600">${tx.creatorPayout.toFixed(2)}</div>
                </div>

                <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="text-xs text-gray-600 mb-1">Contributors ({tx.contributorShare}%)</div>
                  <div className="font-bold text-purple-600">${tx.contributorPayout.toFixed(2)}</div>
                </div>

                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="text-xs text-gray-600 mb-1">Platform ({tx.platformShare}%)</div>
                  <div className="font-bold text-gray-600">${tx.platformPayout.toFixed(2)}</div>
                </div>

                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="text-xs text-gray-600 mb-1">Licensee Value</div>
                  <div className="font-bold text-yellow-600">${tx.licenseeValue.toFixed(2)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Analytics Tab */}
      {selectedView === 'analytics' && (
        <div className="space-y-6">
          {/* Category Multipliers */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-purple-600" />
              Category Value Multipliers
            </h2>

            <div className="space-y-3">
              {categoryMultipliers.map((cat, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-lg border-2 border-gray-200 hover:border-purple-300 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <span className="text-lg font-bold text-purple-600">{cat.category[0]}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{cat.category}</h3>
                      <p className="text-sm text-gray-600">{cat.description}</p>
                    </div>
                  </div>

                  <div className="text-2xl font-bold text-purple-600">{cat.multiplier}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Royalty Engine Sync */}
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-xl p-6">
            <h2 className="text-xl font-bold mb-6">Royalty Engine Synced To</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'LOOPRank Score', desc: 'Determines creator share %', icon: <Award /> },
                { title: 'Category Value', desc: 'Applies multiplier adjustments', icon: <BarChart3 /> },
                { title: 'TrendMap Velocity', desc: 'Bonus for trending memories', icon: <TrendingUp /> },
                { title: 'Peer Review Trust', desc: 'Quality boost adjustments', icon: <Shield /> },
              ].map((item, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                      {item.icon}
                    </div>
                    <h3 className="font-bold">{item.title}</h3>
                  </div>
                  <p className="text-sm text-white/80">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
