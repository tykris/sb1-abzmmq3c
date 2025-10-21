import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Gauge,
  TrendingUp,
  TrendingDown,
  Zap,
  Eye,
  Share2,
  Copy,
  Clock,
  MapPin,
  Filter,
  Calendar,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';

interface TrendData {
  id: string;
  name: string;
  category: string;
  velocity: number;
  velocityChange: number;
  trend: 'rising' | 'falling' | 'stable' | 'viral';
  engagement: number;
  shares: number;
  clones: number;
  timeToViral: string;
  peakTime: string;
  regions: string[];
}

export default function TrendVelocityTracker() {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'velocity' | 'engagement' | 'viral'>('velocity');

  const trends: TrendData[] = [
    {
      id: '1',
      name: 'Coastal Grandmother Aesthetic',
      category: 'Fashion',
      velocity: 92,
      velocityChange: 18,
      trend: 'viral',
      engagement: 2450000,
      shares: 145000,
      clones: 8900,
      timeToViral: '3.2 days',
      peakTime: '2-4 PM EST',
      regions: ['North America', 'Europe']
    },
    {
      id: '2',
      name: 'Tokyo Street Food Scene',
      category: 'Food',
      velocity: 85,
      velocityChange: 12,
      trend: 'rising',
      engagement: 1890000,
      shares: 98000,
      clones: 6700,
      timeToViral: '4.8 days',
      peakTime: '12-2 PM JST',
      regions: ['Asia', 'North America']
    },
    {
      id: '3',
      name: 'Minimalist Home Office',
      category: 'Home',
      velocity: 78,
      velocityChange: -5,
      trend: 'stable',
      engagement: 1560000,
      shares: 87000,
      clones: 5400,
      timeToViral: '6.1 days',
      peakTime: '9-11 AM EST',
      regions: ['North America', 'Europe']
    },
    {
      id: '4',
      name: 'Summer Festival Fits',
      category: 'Fashion',
      velocity: 95,
      velocityChange: 25,
      trend: 'viral',
      engagement: 3120000,
      shares: 198000,
      clones: 12300,
      timeToViral: '2.4 days',
      peakTime: '6-9 PM EST',
      regions: ['Global']
    },
    {
      id: '5',
      name: 'Sustainable Beauty Routine',
      category: 'Beauty',
      velocity: 68,
      velocityChange: -8,
      trend: 'falling',
      engagement: 980000,
      shares: 54000,
      clones: 3200,
      timeToViral: '8.3 days',
      peakTime: '7-9 AM EST',
      regions: ['Europe', 'North America']
    }
  ];

  const getVelocityColor = (velocity: number) => {
    if (velocity >= 90) return 'text-red-600';
    if (velocity >= 75) return 'text-orange-600';
    if (velocity >= 60) return 'text-yellow-600';
    return 'text-blue-600';
  };

  const getVelocityBgColor = (velocity: number) => {
    if (velocity >= 90) return 'bg-red-100 dark:bg-red-900/30';
    if (velocity >= 75) return 'bg-orange-100 dark:bg-orange-900/30';
    if (velocity >= 60) return 'bg-yellow-100 dark:bg-yellow-900/30';
    return 'bg-blue-100 dark:bg-blue-900/30';
  };

  const getTrendIcon = (trend: TrendData['trend']) => {
    switch (trend) {
      case 'viral':
        return <Zap className="w-5 h-5 text-red-600" />;
      case 'rising':
        return <TrendingUp className="w-5 h-5 text-green-600" />;
      case 'falling':
        return <TrendingDown className="w-5 h-5 text-red-600" />;
      case 'stable':
        return <Minus className="w-5 h-5 text-gray-600" />;
    }
  };

  const getTrendBadgeColor = (trend: TrendData['trend']) => {
    switch (trend) {
      case 'viral':
        return 'bg-red-600 text-white';
      case 'rising':
        return 'bg-green-600 text-white';
      case 'falling':
        return 'bg-orange-600 text-white';
      case 'stable':
        return 'bg-gray-600 text-white';
    }
  };

  const categories = ['all', 'Fashion', 'Food', 'Home', 'Beauty', 'Travel'];

  const filteredTrends = filterCategory === 'all'
    ? trends
    : trends.filter(t => t.category === filterCategory);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
            <Gauge className="w-10 h-10 text-purple-600" />
            Trend Velocity Tracker
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Real-time tracking of trending content velocity and viral potential
          </p>
        </div>

        {/* Velocity Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Viral Trends</span>
              <Zap className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {trends.filter(t => t.trend === 'viral').length}
            </p>
            <p className="text-xs text-red-600 flex items-center gap-1">
              <Zap className="w-3 h-3" />
              Currently trending
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Rising Fast</span>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {trends.filter(t => t.trend === 'rising').length}
            </p>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <ArrowUp className="w-3 h-3" />
              Gaining momentum
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Avg Velocity</span>
              <Gauge className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {(trends.reduce((sum, t) => sum + t.velocity, 0) / trends.length).toFixed(0)}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Platform average
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Time to Viral</span>
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              3.8
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              days (avg)
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg mb-6">
          <div className="flex items-center gap-4 flex-wrap">
            <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <div className="flex gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-sm transition-all ${
                    filterCategory === cat
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {cat === 'all' ? 'All Categories' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Trends List */}
        <div className="space-y-4">
          {filteredTrends.map((trend, index) => (
            <motion.div
              key={trend.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {trend.name}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getTrendBadgeColor(trend.trend)}`}>
                      {getTrendIcon(trend.trend)}
                      <span className="ml-1">{trend.trend.toUpperCase()}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400">
                      {trend.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Peak: {trend.peakTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {trend.regions.join(', ')}
                    </span>
                  </div>
                </div>

                {/* Velocity Gauge */}
                <div className={`flex flex-col items-center justify-center w-24 h-24 rounded-xl ${getVelocityBgColor(trend.velocity)}`}>
                  <Gauge className={`w-8 h-8 mb-1 ${getVelocityColor(trend.velocity)}`} />
                  <p className={`text-2xl font-bold ${getVelocityColor(trend.velocity)}`}>
                    {trend.velocity}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">velocity</p>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Velocity Change</p>
                  <p className={`text-lg font-bold flex items-center gap-1 ${
                    trend.velocityChange > 0 ? 'text-green-600' : trend.velocityChange < 0 ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {trend.velocityChange > 0 ? <ArrowUp className="w-4 h-4" /> : trend.velocityChange < 0 ? <ArrowDown className="w-4 h-4" /> : null}
                    {Math.abs(trend.velocityChange)}%
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Engagement</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-1">
                    <Eye className="w-4 h-4 text-blue-600" />
                    {(trend.engagement / 1000000).toFixed(1)}M
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Shares</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-1">
                    <Share2 className="w-4 h-4 text-green-600" />
                    {(trend.shares / 1000).toFixed(0)}K
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Clones</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-1">
                    <Copy className="w-4 h-4 text-purple-600" />
                    {trend.clones.toLocaleString()}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Time to Viral</p>
                  <p className="text-lg font-bold text-orange-600">
                    {trend.timeToViral}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Status</p>
                  <div className="flex items-center gap-1">
                    {getTrendIcon(trend.trend)}
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {trend.trend}
                    </p>
                  </div>
                </div>
              </div>

              {/* Velocity Progress Bar */}
              <div>
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <span>Velocity Score</span>
                  <span>{trend.velocity}/100</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all ${
                      trend.velocity >= 90
                        ? 'bg-gradient-to-r from-red-500 to-orange-500'
                        : trend.velocity >= 75
                        ? 'bg-gradient-to-r from-orange-500 to-yellow-500'
                        : trend.velocity >= 60
                        ? 'bg-gradient-to-r from-yellow-500 to-green-500'
                        : 'bg-gradient-to-r from-blue-500 to-cyan-500'
                    }`}
                    style={{ width: `${trend.velocity}%` }}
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
