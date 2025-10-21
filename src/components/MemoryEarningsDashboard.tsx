import React, { useState } from 'react';
import { DollarSign, TrendingUp, Users, Package, Eye, Calendar, Download, Filter } from 'lucide-react';

interface Memory {
  id: string;
  name: string;
  type: string;
  thumbnail: string;
  earningsToDate: number;
  peerReactions: {
    clones: number;
    reviews: number;
    shares: number;
  };
  remixers: string[];
  productsSold: {
    affiliate: number;
    resale: number;
  };
  earningsBreakdown: {
    clones: number;
    remixes: number;
    royalties: number;
    licensing: number;
    facePin: number;
    affiliate: number;
    resale: number;
  };
  creationDate: string;
  daysEarning: number;
  avgDailyEarnings: number;
  isStillEarning: boolean;
}

const MemoryEarningsDashboard: React.FC = () => {
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');

  // Mock data - replace with actual API calls
  const memories: Memory[] = [
    {
      id: '1',
      name: 'Afro Luxe 2023',
      type: 'Folder',
      thumbnail: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
      earningsToDate: 58420,
      peerReactions: {
        clones: 21,
        reviews: 4,
        shares: 8
      },
      remixers: ['Zara', 'Juno', 'Nile'],
      productsSold: {
        affiliate: 3,
        resale: 2
      },
      earningsBreakdown: {
        clones: 28400,
        remixes: 12300,
        royalties: 8900,
        licensing: 5200,
        facePin: 2100,
        affiliate: 920,
        resale: 600
      },
      creationDate: 'July 15, 2024',
      daysEarning: 112,
      avgDailyEarnings: 521,
      isStillEarning: true
    },
    {
      id: '2',
      name: 'Desert Core Collection',
      type: 'Style Node',
      thumbnail: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
      earningsToDate: 42800,
      peerReactions: {
        clones: 15,
        reviews: 2,
        shares: 5
      },
      remixers: ['Nia', 'Tokyo Street'],
      productsSold: {
        affiliate: 2,
        resale: 1
      },
      earningsBreakdown: {
        clones: 21200,
        remixes: 9800,
        royalties: 6400,
        licensing: 3200,
        facePin: 1500,
        affiliate: 500,
        resale: 200
      },
      creationDate: 'August 3, 2024',
      daysEarning: 89,
      avgDailyEarnings: 481,
      isStillEarning: true
    },
    {
      id: '3',
      name: 'Minimalist Spring',
      type: 'Folder',
      thumbnail: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
      earningsToDate: 34200,
      peerReactions: {
        clones: 12,
        reviews: 3,
        shares: 4
      },
      remixers: ['Berlin Collective'],
      productsSold: {
        affiliate: 1,
        resale: 1
      },
      earningsBreakdown: {
        clones: 18900,
        remixes: 7200,
        royalties: 4800,
        licensing: 2100,
        facePin: 800,
        affiliate: 300,
        resale: 100
      },
      creationDate: 'September 12, 2024',
      daysEarning: 53,
      avgDailyEarnings: 645,
      isStillEarning: true
    }
  ];

  const totalEarnings = memories.reduce((sum, m) => sum + m.earningsToDate, 0);
  const totalMemories = memories.length;
  const avgEarningsPerMemory = totalEarnings / totalMemories;
  const stillEarningCount = memories.filter(m => m.isStillEarning).length;

  const earningsSourceColors = {
    clones: 'bg-blue-500',
    remixes: 'bg-purple-500',
    royalties: 'bg-blue-500',
    licensing: 'bg-green-500',
    facePin: 'bg-orange-500',
    affiliate: 'bg-yellow-500',
    resale: 'bg-red-500'
  };

  const earningsSourceLabels = {
    clones: 'Clone Royalties',
    remixes: 'Remix Earnings',
    royalties: 'Ongoing Royalties',
    licensing: 'Brand Licensing',
    facePin: 'Face Pin™',
    affiliate: 'Affiliate Sales',
    resale: 'Resale Commission'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-3">
              <DollarSign className="w-8 h-8 text-green-600" />
              <h1 className="text-3xl font-bold text-gray-900">Memory Earnings Dashboard</h1>
            </div>

            <div className="flex items-center space-x-2">
              <button className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors border border-gray-200 flex items-center space-x-2">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>
              <button className="px-4 py-2 bg-green-600 rounded-lg text-sm font-medium text-white hover:bg-green-700 transition-colors flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
          <p className="text-gray-600">
            Track how your cultural moments generate recurring income
          </p>
        </div>

        {/* Time Range Selector */}
        <div className="flex space-x-2 mb-6">
          {(['7d', '30d', '90d', 'all'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                timeRange === range
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {range === '7d' && 'Last 7 Days'}
              {range === '30d' && 'Last 30 Days'}
              {range === '90d' && 'Last 90 Days'}
              {range === 'all' && 'All Time'}
            </button>
          ))}
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Total Earnings</h3>
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              ₦{(totalEarnings / 1000).toFixed(1)}k
            </div>
            <div className="text-xs text-green-600 font-medium">
              +12.5% vs last period
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Earning Memories</h3>
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {stillEarningCount}
            </div>
            <div className="text-xs text-gray-600">
              of {totalMemories} total
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Avg per Memory</h3>
              <Package className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              ₦{(avgEarningsPerMemory / 1000).toFixed(1)}k
            </div>
            <div className="text-xs text-gray-600">
              lifetime average
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Passive Income</h3>
              <Calendar className="w-5 h-5 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              ₦{((totalEarnings / memories.reduce((sum, m) => sum + m.daysEarning, 0)) * 30 / 1000).toFixed(1)}k
            </div>
            <div className="text-xs text-gray-600">
              estimated monthly
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column: Memories List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Your Memories</h2>

              <div className="space-y-3">
                {memories.map((memory) => (
                  <button
                    key={memory.id}
                    onClick={() => setSelectedMemory(memory)}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                      selectedMemory?.id === memory.id
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <img
                        src={memory.thumbnail}
                        alt={memory.name}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-sm mb-1 truncate">
                          {memory.name}
                        </h3>
                        <div className="text-xs text-gray-600 mb-2">{memory.type}</div>

                        <div className="flex items-center justify-between">
                          <div className="text-lg font-bold text-green-600">
                            ₦{(memory.earningsToDate / 1000).toFixed(1)}k
                          </div>
                          {memory.isStillEarning && (
                            <span className="px-2 py-1 bg-green-100 text-green-600 text-xs font-medium rounded">
                              Active
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Detailed View */}
          <div className="lg:col-span-2">
            {selectedMemory ? (
              <div className="space-y-6">
                {/* Memory Header */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-start space-x-4">
                      <img
                        src={selectedMemory.thumbnail}
                        alt={selectedMemory.name}
                        className="w-24 h-24 rounded-lg object-cover"
                      />
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">
                          {selectedMemory.name}
                        </h2>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Package className="w-4 h-4" />
                            <span>{selectedMemory.type}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{selectedMemory.creationDate}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-3xl font-bold text-green-600 mb-1">
                        ₦{(selectedMemory.earningsToDate / 1000).toFixed(2)}k
                      </div>
                      <div className="text-sm text-gray-600">Total Earnings</div>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {selectedMemory.daysEarning}
                      </div>
                      <div className="text-xs text-gray-600 mt-1">Days Earning</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        ₦{selectedMemory.avgDailyEarnings}
                      </div>
                      <div className="text-xs text-gray-600 mt-1">Avg Daily</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedMemory.isStillEarning ? 'Active' : 'Inactive'}
                      </div>
                      <div className="text-xs text-gray-600 mt-1">Status</div>
                    </div>
                  </div>
                </div>

                {/* Earnings Breakdown */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Earnings Breakdown</h3>

                  <div className="space-y-3">
                    {Object.entries(selectedMemory.earningsBreakdown).map(([source, amount]) => {
                      const percentage = (amount / selectedMemory.earningsToDate) * 100;
                      return (
                        <div key={source} className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-700 font-medium">
                              {earningsSourceLabels[source as keyof typeof earningsSourceLabels]}
                            </span>
                            <span className="font-bold text-gray-900">
                              ₦{(amount / 1000).toFixed(1)}k ({percentage.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ${
                                earningsSourceColors[source as keyof typeof earningsSourceColors]
                              }`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Peer Reactions */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Peer Reactions</h3>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg text-center">
                      <Users className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-blue-900">
                        {selectedMemory.peerReactions.clones}
                      </div>
                      <div className="text-xs text-blue-700 mt-1">Clones</div>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-lg text-center">
                      <Eye className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-purple-900">
                        {selectedMemory.peerReactions.reviews}
                      </div>
                      <div className="text-xs text-purple-700 mt-1">Reviews</div>
                    </div>

                    <div className="p-4 bg-green-50 rounded-lg text-center">
                      <TrendingUp className="w-6 h-6 text-green-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-green-900">
                        {selectedMemory.peerReactions.shares}
                      </div>
                      <div className="text-xs text-green-700 mt-1">Shares</div>
                    </div>
                  </div>
                </div>

                {/* Remixers & Products */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Remixers */}
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Top Remixers</h3>
                    <div className="space-y-3">
                      {selectedMemory.remixers.map((remixer, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
                            {remixer[0]}
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-gray-900">{remixer}</div>
                            <div className="text-xs text-gray-600">Contributor</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Products Sold */}
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Products Sold</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-yellow-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-yellow-700 font-medium">Affiliate Sales</span>
                          <Package className="w-5 h-5 text-yellow-600" />
                        </div>
                        <div className="text-2xl font-bold text-yellow-900">
                          {selectedMemory.productsSold.affiliate}
                        </div>
                      </div>

                      <div className="p-4 bg-red-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-red-700 font-medium">Resale Items</span>
                          <Package className="w-5 h-5 text-red-600" />
                        </div>
                        <div className="text-2xl font-bold text-red-900">
                          {selectedMemory.productsSold.resale}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Culture Token Vault Integration */}
                <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl shadow-lg p-6 border border-purple-100">
                  <div className="flex items-start space-x-3">
                    <DollarSign className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        Culture Token Vault
                      </h3>
                      <p className="text-gray-700 mb-4">
                        Your "{selectedMemory.name}" earnings are automatically deposited to your Culture Token vault.
                      </p>

                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="p-3 bg-white rounded-lg">
                          <div className="text-sm text-gray-600 mb-1">Available Balance</div>
                          <div className="text-xl font-bold text-green-600">
                            ₦{(selectedMemory.earningsToDate / 1000).toFixed(2)}k
                          </div>
                        </div>
                        <div className="p-3 bg-white rounded-lg">
                          <div className="text-sm text-gray-600 mb-1">Pending</div>
                          <div className="text-xl font-bold text-orange-600">
                            ₦0.00
                          </div>
                        </div>
                      </div>

                      <button className="w-full px-6 py-3 bg-purple-600 rounded-lg text-white font-semibold hover:bg-purple-700 transition-colors">
                        View Full Wallet
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Select a Memory
                </h3>
                <p className="text-gray-600">
                  Choose a memory from the list to see detailed earnings breakdown
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemoryEarningsDashboard;
