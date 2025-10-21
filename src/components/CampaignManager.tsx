import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Megaphone,
  Plus,
  Calendar,
  DollarSign,
  Target,
  Users,
  TrendingUp,
  Eye,
  MousePointer,
  ShoppingCart,
  Play,
  Pause,
  Edit,
  Trash2,
  BarChart3,
  Filter,
  Download
} from 'lucide-react';

interface Campaign {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'scheduled' | 'completed';
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
  impressions: number;
  clicks: number;
  conversions: number;
  reach: number;
  targetAudience: string[];
}

export default function CampaignManager() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: '1',
      name: 'Summer Collection Launch',
      status: 'active',
      budget: 50000,
      spent: 32450,
      startDate: '2025-10-01',
      endDate: '2025-10-31',
      impressions: 1250000,
      clicks: 45600,
      conversions: 3420,
      reach: 876000,
      targetAudience: ['Fashion', 'Style', 'Luxury']
    },
    {
      id: '2',
      name: 'Holiday Gift Guide',
      status: 'scheduled',
      budget: 75000,
      spent: 0,
      startDate: '2025-11-15',
      endDate: '2025-12-25',
      impressions: 0,
      clicks: 0,
      conversions: 0,
      reach: 0,
      targetAudience: ['Shopping', 'Gifts', 'Lifestyle']
    },
    {
      id: '3',
      name: 'Brand Awareness Q4',
      status: 'active',
      budget: 100000,
      spent: 67800,
      startDate: '2025-10-01',
      endDate: '2025-12-31',
      impressions: 2450000,
      clicks: 89300,
      conversions: 6750,
      reach: 1450000,
      targetAudience: ['Travel', 'Luxury', 'Style']
    }
  ]);

  const [showNewCampaign, setShowNewCampaign] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const getStatusColor = (status: Campaign['status']) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'paused': return 'bg-yellow-500';
      case 'scheduled': return 'bg-blue-500';
      case 'completed': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const calculateCTR = (clicks: number, impressions: number) => {
    if (impressions === 0) return 0;
    return ((clicks / impressions) * 100).toFixed(2);
  };

  const calculateCVR = (conversions: number, clicks: number) => {
    if (clicks === 0) return 0;
    return ((conversions / clicks) * 100).toFixed(2);
  };

  const calculateROAS = (conversions: number, spent: number) => {
    if (spent === 0) return 0;
    const revenue = conversions * 85;
    return (revenue / spent).toFixed(2);
  };

  const filteredCampaigns = filterStatus === 'all'
    ? campaigns
    : campaigns.filter(c => c.status === filterStatus);

  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
  const totalSpent = campaigns.reduce((sum, c) => sum + c.spent, 0);
  const totalImpressions = campaigns.reduce((sum, c) => sum + c.impressions, 0);
  const totalClicks = campaigns.reduce((sum, c) => sum + c.clicks, 0);
  const totalConversions = campaigns.reduce((sum, c) => sum + c.conversions, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                <Megaphone className="w-10 h-10 text-blue-600" />
                Campaign Manager
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Create and manage brand campaigns across FinePOSEY
              </p>
            </div>
            <button
              onClick={() => setShowNewCampaign(true)}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
            >
              <Plus className="w-5 h-5" />
              New Campaign
            </button>
          </div>

          {/* Overall Stats */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Budget</span>
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${(totalBudget / 1000).toFixed(0)}K
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Spent</span>
                <DollarSign className="w-5 h-5 text-red-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${(totalSpent / 1000).toFixed(0)}K
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Impressions</span>
                <Eye className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {(totalImpressions / 1000000).toFixed(1)}M
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Clicks</span>
                <MousePointer className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {(totalClicks / 1000).toFixed(0)}K
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Conversions</span>
                <ShoppingCart className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {(totalConversions / 1000).toFixed(1)}K
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-4 bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
            <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filterStatus === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterStatus('active')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filterStatus === 'active'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setFilterStatus('scheduled')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filterStatus === 'scheduled'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              Scheduled
            </button>
            <button
              onClick={() => setFilterStatus('paused')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filterStatus === 'paused'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              Paused
            </button>
            <div className="flex-1" />
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* Campaigns List */}
        <div className="space-y-4">
          {filteredCampaigns.map((campaign) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {campaign.name}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${getStatusColor(campaign.status)}`}>
                      {campaign.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {campaign.startDate} - {campaign.endDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <Target className="w-4 h-4" />
                      {campaign.targetAudience.join(', ')}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {campaign.status === 'active' ? (
                    <button className="p-2 bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400 rounded-lg hover:bg-yellow-200 dark:hover:bg-yellow-800 transition-all">
                      <Pause className="w-4 h-4" />
                    </button>
                  ) : campaign.status === 'paused' ? (
                    <button className="p-2 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 rounded-lg hover:bg-green-200 dark:hover:bg-green-800 transition-all">
                      <Play className="w-4 h-4" />
                    </button>
                  ) : null}
                  <button className="p-2 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800 transition-all">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
                    <BarChart3 className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-800 transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Campaign Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Budget</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    ${(campaign.budget / 1000).toFixed(0)}K
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Spent</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    ${(campaign.spent / 1000).toFixed(0)}K
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Impressions</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {(campaign.impressions / 1000).toFixed(0)}K
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Clicks</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {(campaign.clicks / 1000).toFixed(1)}K
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">CTR</p>
                  <p className="text-lg font-bold text-green-600">
                    {calculateCTR(campaign.clicks, campaign.impressions)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Conversions</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {campaign.conversions.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">CVR</p>
                  <p className="text-lg font-bold text-blue-600">
                    {calculateCVR(campaign.conversions, campaign.clicks)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">ROAS</p>
                  <p className="text-lg font-bold text-purple-600">
                    {calculateROAS(campaign.conversions, campaign.spent)}x
                  </p>
                </div>
              </div>

              {/* Budget Progress Bar */}
              <div>
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <span>Budget Usage</span>
                  <span>{((campaign.spent / campaign.budget) * 100).toFixed(0)}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${Math.min((campaign.spent / campaign.budget) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
