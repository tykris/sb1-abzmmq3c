import React, { useState } from 'react';
import { Play, Users, Copy, ShoppingBag, RefreshCw, Film, DollarSign, TrendingUp, Award, Clock, MapPin, Sparkles, CheckCircle, Eye, Share2, Heart } from 'lucide-react';

interface Creator {
  id: string;
  name: string;
  role: 'origin' | 'costar' | 'peer-reviewer';
  facePinId: string;
  avatar: string;
  earnings: number;
  sharePercentage: number;
}

interface RevenueStream {
  id: string;
  type: 'clone' | 'purchase' | 'resale' | 'brand-license';
  amount: number;
  timestamp: string;
  details: string;
}

interface CloneActivity {
  id: string;
  clonerId: string;
  clonerName: string;
  timestamp: string;
  purchases: number;
  engagement: number;
}

export const FestivalFitsEarningsExample: React.FC = () => {
  const [activeView, setActiveView] = useState<'overview' | 'breakdown' | 'timeline' | 'contracts'>('overview');
  const [dayFilter, setDayFilter] = useState<number>(90);

  // Original clip metadata
  const clipData = {
    title: "Festival Fits - Coachella 2024",
    creator: "StyleQueen",
    duration: "45 seconds",
    posted: "2024-04-15",
    location: "Coachella Valley, CA",
    views: 847000,
    likes: 124500,
    shares: 18900,
    facePinsInClip: 3
  };

  // Creators and their earnings
  const creators: Creator[] = [
    {
      id: 'c1',
      name: 'StyleQueen',
      role: 'origin',
      facePinId: 'fp_001',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      earnings: 18750,
      sharePercentage: 50
    },
    {
      id: 'c2',
      name: 'FashionMaven',
      role: 'costar',
      facePinId: 'fp_002',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
      earnings: 9375,
      sharePercentage: 25
    },
    {
      id: 'c3',
      name: 'TrendSetter',
      role: 'costar',
      facePinId: 'fp_003',
      avatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg',
      earnings: 5625,
      sharePercentage: 15
    },
    {
      id: 'c4',
      name: 'TrustValidators Pool',
      role: 'peer-reviewer',
      facePinId: 'trust_pool',
      avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
      earnings: 3750,
      sharePercentage: 10
    }
  ];

  // Platform cut
  const platformEarnings = 7500;
  const platformShare = 20;

  // Total earnings
  const totalEarnings = creators.reduce((sum, c) => sum + c.earnings, 0) + platformEarnings;

  // Revenue streams
  const revenueStreams: RevenueStream[] = [
    {
      id: 'r1',
      type: 'clone',
      amount: 12500,
      timestamp: '2024-04-15 to 2024-07-15',
      details: '250 clones created (avg $50 attribution fee each)'
    },
    {
      id: 'r2',
      type: 'purchase',
      amount: 16000,
      timestamp: '2024-04-15 to 2024-07-15',
      details: '40 new purchases (avg $400 cart, 10% royalty)'
    },
    {
      id: 'r3',
      type: 'resale',
      amount: 3600,
      timestamp: '2024-04-15 to 2024-07-15',
      details: '8 resales (avg $450, 10% royalty on resale)'
    },
    {
      id: 'r4',
      type: 'brand-license',
      amount: 12900,
      timestamp: '2024-06-01',
      details: 'Brand licensed 10-second segment for regional ad campaign'
    }
  ];

  // Clone activity
  const cloneActivity: CloneActivity[] = [
    { id: 'cl1', clonerId: 'u101', clonerName: 'FestivalLover22', timestamp: '2024-04-15', purchases: 2, engagement: 4500 },
    { id: 'cl2', clonerId: 'u102', clonerName: 'BohoVibes', timestamp: '2024-04-16', purchases: 1, engagement: 3200 },
    { id: 'cl3', clonerId: 'u103', clonerName: 'MusicFashion', timestamp: '2024-04-17', purchases: 3, engagement: 6800 },
    { id: 'cl4', clonerId: 'u104', clonerName: 'CoachellaBound', timestamp: '2024-04-18', purchases: 0, engagement: 2100 },
    { id: 'cl5', clonerId: 'u105', clonerName: 'DesertVibesOnly', timestamp: '2024-04-19', purchases: 1, engagement: 3900 }
  ];

  const getRevenueIcon = (type: string) => {
    switch (type) {
      case 'clone': return Copy;
      case 'purchase': return ShoppingBag;
      case 'resale': return RefreshCw;
      case 'brand-license': return Film;
      default: return DollarSign;
    }
  };

  const getRevenueColor = (type: string) => {
    switch (type) {
      case 'clone': return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'purchase': return 'text-green-600 bg-green-50 border-green-200';
      case 'resale': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'brand-license': return 'text-orange-600 bg-orange-50 border-orange-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-3xl font-bold mb-2">One Clip, Many Earnings</h2>
            <p className="text-purple-100">
              Real-world example: How a single Festival Fits highlight generates multiple revenue streams
            </p>
          </div>
          <div className="text-right">
            <div className="text-purple-100 text-sm">Total Earnings (90 days)</div>
            <div className="text-4xl font-bold">${totalEarnings.toLocaleString()}</div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-5 gap-4">
          <div className="bg-white/10 backdrop-blur rounded-lg p-3">
            <Copy className="h-5 w-5 mb-1" />
            <div className="text-2xl font-bold">250</div>
            <div className="text-xs text-purple-100">Clones</div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-3">
            <ShoppingBag className="h-5 w-5 mb-1" />
            <div className="text-2xl font-bold">40</div>
            <div className="text-xs text-purple-100">Purchases</div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-3">
            <RefreshCw className="h-5 w-5 mb-1" />
            <div className="text-2xl font-bold">8</div>
            <div className="text-xs text-purple-100">Resales</div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-3">
            <Film className="h-5 w-5 mb-1" />
            <div className="text-2xl font-bold">1</div>
            <div className="text-xs text-purple-100">Brand License</div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-3">
            <Users className="h-5 w-5 mb-1" />
            <div className="text-2xl font-bold">3</div>
            <div className="text-xs text-purple-100">Face Pins</div>
          </div>
        </div>
      </div>

      {/* Original Clip Info */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex items-start space-x-4">
          <div className="relative w-48 h-72 bg-gradient-to-br from-purple-400 to-blue-400 rounded-lg flex items-center justify-center flex-shrink-0">
            <Play className="h-16 w-16 text-white" />
            <div className="absolute bottom-2 left-2 right-2 bg-black/50 backdrop-blur text-white text-xs px-2 py-1 rounded">
              {clipData.duration}
            </div>
          </div>

          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{clipData.title}</h3>
            <div className="flex items-center text-gray-600 text-sm space-x-4 mb-4">
              <span className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                by {clipData.creator}
              </span>
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {clipData.posted}
              </span>
              <span className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                {clipData.location}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <Eye className="h-4 w-4 text-gray-600" />
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">{(clipData.views / 1000).toFixed(0)}K</div>
                    <div className="text-xs text-gray-600">Views</div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <Heart className="h-4 w-4 text-red-600" />
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">{(clipData.likes / 1000).toFixed(1)}K</div>
                    <div className="text-xs text-gray-600">Likes</div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <Share2 className="h-4 w-4 text-blue-600" />
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">{(clipData.shares / 1000).toFixed(1)}K</div>
                    <div className="text-xs text-gray-600">Shares</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-900">Face Pins in Clip:</span>
              {creators.filter(c => c.role !== 'peer-reviewer').map((creator) => (
                <img
                  key={creator.id}
                  src={creator.avatar}
                  alt={creator.name}
                  className="w-10 h-10 rounded-full border-2 border-white shadow"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveView('overview')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'overview'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveView('breakdown')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'breakdown'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Revenue Breakdown
          </button>
          <button
            onClick={() => setActiveView('timeline')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'timeline'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Clone Activity
          </button>
          <button
            onClick={() => setActiveView('contracts')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'contracts'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Smart Contracts
          </button>
        </div>
      </div>

      {/* Overview View */}
      {activeView === 'overview' && (
        <div className="space-y-4">
          {/* Earnings Distribution */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Earnings Distribution</h3>

            <div className="space-y-3">
              {creators.map((creator) => (
                <div key={creator.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <img
                        src={creator.avatar}
                        alt={creator.name}
                        className="w-12 h-12 rounded-full border-2 border-white shadow"
                      />
                      <div>
                        <div className="font-bold text-gray-900">{creator.name}</div>
                        <div className="text-sm text-gray-600 capitalize">
                          {creator.role === 'peer-reviewer' ? 'Trust Validators' : creator.role}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">${creator.earnings.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">{creator.sharePercentage}% share</div>
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${creator.sharePercentage}%` }}
                    />
                  </div>
                </div>
              ))}

              {/* Platform Cut */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                      <Sparkles className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">POSEY Platform</div>
                      <div className="text-sm text-gray-600">Infrastructure & Services</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">${platformEarnings.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">{platformShare}% fixed fee</div>
                  </div>
                </div>

                <div className="w-full bg-blue-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${platformShare}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Key Insights */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Key Insights</h3>

            <div className="space-y-3">
              <div className="flex items-start p-3 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-gray-900">Origin Creator Earns Most</div>
                  <div className="text-sm text-gray-600">
                    StyleQueen posted the original clip and receives 50% of all earnings ($18,750)
                  </div>
                </div>
              </div>

              <div className="flex items-start p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <CheckCircle className="h-5 w-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-gray-900">Co-Stars Pro-Rated by Screen Time</div>
                  <div className="text-sm text-gray-600">
                    FashionMaven (25% share) and TrendSetter (15% share) earn based on Face Pin presence duration
                  </div>
                </div>
              </div>

              <div className="flex items-start p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <CheckCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-gray-900">Peer Reviewers Trust Pool</div>
                  <div className="text-sm text-gray-600">
                    Validators who verified Face Pins and content authenticity earn 10% ($3,750)
                  </div>
                </div>
              </div>

              <div className="flex items-start p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <CheckCircle className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-gray-900">Multiple Revenue Streams</div>
                  <div className="text-sm text-gray-600">
                    Clones ($12.5K), purchases ($16K), resales ($3.6K), and brand licensing ($12.9K) all contribute
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Revenue Breakdown View */}
      {activeView === 'breakdown' && (
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Revenue Streams Breakdown</h3>

            <div className="space-y-3">
              {revenueStreams.map((stream) => {
                const Icon = getRevenueIcon(stream.type);
                return (
                  <div key={stream.id} className={`border rounded-lg p-4 ${getRevenueColor(stream.type)}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <Icon className="h-6 w-6" />
                        <div>
                          <div className="font-bold text-gray-900 capitalize">
                            {stream.type.replace('-', ' ')}
                          </div>
                          <div className="text-sm text-gray-600">{stream.timestamp}</div>
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-gray-900">
                        ${stream.amount.toLocaleString()}
                      </div>
                    </div>
                    <div className="text-sm text-gray-700">{stream.details}</div>
                  </div>
                );
              })}
            </div>

            {/* Total */}
            <div className="mt-4 pt-4 border-t border-gray-300">
              <div className="flex items-center justify-between">
                <div className="font-bold text-xl text-gray-900">Total Revenue</div>
                <div className="text-3xl font-bold text-green-600">${totalEarnings.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Timeline View */}
      {activeView === 'timeline' && (
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Clone Activity Timeline (First 5)</h3>

            <div className="space-y-3">
              {cloneActivity.map((clone) => (
                <div key={clone.id} className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-gray-900">{clone.clonerName}</div>
                      <div className="text-sm text-gray-600">{clone.timestamp}</div>
                    </div>
                    <div className="text-right">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-xs text-gray-600">Purchases</div>
                          <div className="text-lg font-bold text-green-600">{clone.purchases}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-600">Engagement</div>
                          <div className="text-lg font-bold text-blue-600">{clone.engagement}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 text-center text-sm text-gray-600">
              Showing 5 of 250 clones. Each clone generates attribution fees and downstream purchase royalties.
            </div>
          </div>
        </div>
      )}

      {/* Smart Contracts View */}
      {activeView === 'contracts' && (
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Automated Smart Contracts</h3>

            <div className="space-y-3">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-bold text-gray-900">LOOP Memory Logged</span>
                  </div>
                  <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">ACTIVE</span>
                </div>
                <div className="text-sm text-gray-600">
                  Clip indexed in LOOP system for future memory recall and contextual reconnection
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-purple-600" />
                    <span className="font-bold text-gray-900">Clone Tree Ancestry</span>
                  </div>
                  <span className="text-xs bg-purple-600 text-white px-2 py-1 rounded-full">TRACKED</span>
                </div>
                <div className="text-sm text-gray-600">
                  All 250 clones recorded in Clone Tree with full attribution chain and earnings distribution
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <span className="font-bold text-gray-900">Automatic Payouts</span>
                  </div>
                  <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full">PROCESSING</span>
                </div>
                <div className="text-sm text-gray-600">
                  Smart contracts distribute earnings every 24 hours to all Face Pin holders based on share percentages
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-orange-600" />
                    <span className="font-bold text-gray-900">Brand License Contract</span>
                  </div>
                  <span className="text-xs bg-orange-600 text-white px-2 py-1 rounded-full">EXECUTED</span>
                </div>
                <div className="text-sm text-gray-600">
                  10-second segment licensed for $12,900. Contract terms: 6-month regional exclusivity, automatic renewal option
                </div>
              </div>
            </div>
          </div>

          {/* Contract Details */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Payout Schedule</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Next Payout Date:</span>
                <span className="font-semibold text-gray-900">Tomorrow, 12:00 AM UTC</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Payout Frequency:</span>
                <span className="font-semibold text-gray-900">Every 24 hours (automatic)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Contract Type:</span>
                <span className="font-semibold text-gray-900">Multi-party earnings split</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Blockchain Network:</span>
                <span className="font-semibold text-gray-900">Ethereum (Layer 2)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
