import React, { useState } from 'react';
import { TrendingUp, Award, Clock, Repeat, Users, DollarSign, Heart } from 'lucide-react';

interface LOOPRankFactor {
  name: string;
  score: number;
  weight: number;
  icon: React.ReactNode;
  description: string;
}

interface Memory {
  id: string;
  title: string;
  thumbnail: string;
  loopRank: number;
  tier: 'emerging' | 'notable' | 'influential' | 'iconic' | 'legendary';
  factors: {
    peerInteraction: number;
    timeDelta: number;
    recurrence: number;
    socialRelevance: number;
    earnings: number;
    tasteAlignment: number;
  };
  stats: {
    views: number;
    clones: number;
    remixes: number;
    earnings: number;
  };
}

const LOOPRankDashboard: React.FC = () => {
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

  // Mock data - replace with actual API calls
  const topMemories: Memory[] = [
    {
      id: '1',
      title: 'Afro Luxe 2023',
      thumbnail: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
      loopRank: 87,
      tier: 'iconic',
      factors: {
        peerInteraction: 92,
        timeDelta: 75,
        recurrence: 88,
        socialRelevance: 95,
        earnings: 85,
        tasteAlignment: 78
      },
      stats: {
        views: 12400,
        clones: 354,
        remixes: 28,
        earnings: 87400
      }
    },
    {
      id: '2',
      title: 'Desert Core Collection',
      thumbnail: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
      loopRank: 73,
      tier: 'influential',
      factors: {
        peerInteraction: 78,
        timeDelta: 82,
        recurrence: 71,
        socialRelevance: 68,
        earnings: 72,
        tasteAlignment: 85
      },
      stats: {
        views: 8900,
        clones: 234,
        remixes: 15,
        earnings: 54200
      }
    }
  ];

  const getTierColor = (tier: string) => {
    const colors = {
      legendary: 'from-yellow-400 to-orange-500',
      iconic: 'from-purple-500 to-blue-500',
      influential: 'from-blue-500 to-cyan-500',
      notable: 'from-green-500 to-emerald-500',
      emerging: 'from-gray-400 to-gray-500'
    };
    return colors[tier as keyof typeof colors] || colors.emerging;
  };

  const getTierBadge = (tier: string) => {
    const badges = {
      legendary: '👑',
      iconic: '⭐',
      influential: '💫',
      notable: '✨',
      emerging: '🌱'
    };
    return badges[tier as keyof typeof badges] || badges.emerging;
  };

  const factors: LOOPRankFactor[] = selectedMemory ? [
    {
      name: 'Peer Interaction',
      score: selectedMemory.factors.peerInteraction,
      weight: 20,
      icon: <Users className="w-4 h-4" />,
      description: 'Views, clones, and reviews velocity'
    },
    {
      name: 'Time Delta',
      score: selectedMemory.factors.timeDelta,
      weight: 15,
      icon: <Clock className="w-4 h-4" />,
      description: 'Age-weighted scoring with longevity boost'
    },
    {
      name: 'Recurrence',
      score: selectedMemory.factors.recurrence,
      weight: 20,
      icon: <Repeat className="w-4 h-4" />,
      description: 'Resurface and remix frequency'
    },
    {
      name: 'Social Relevance',
      score: selectedMemory.factors.socialRelevance,
      weight: 15,
      icon: <TrendingUp className="w-4 h-4" />,
      description: 'Event participation and trend alignment'
    },
    {
      name: 'Earnings',
      score: selectedMemory.factors.earnings,
      weight: 20,
      icon: <DollarSign className="w-4 h-4" />,
      description: 'Total revenue generated'
    },
    {
      name: 'Taste Alignment',
      score: selectedMemory.factors.tasteAlignment,
      weight: 10,
      icon: <Heart className="w-4 h-4" />,
      description: 'Current taste profile match'
    }
  ] : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <Award className="w-8 h-8 text-yellow-500" />
            <h1 className="text-3xl font-bold text-gray-900">LOOPRank™ Dashboard</h1>
          </div>
          <p className="text-gray-600">
            Your memories ranked by cultural impact, engagement, and value
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column: Top Memories List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Your Top Memories</h2>

              <div className="space-y-4">
                {topMemories.map((memory) => (
                  <button
                    key={memory.id}
                    onClick={() => setSelectedMemory(memory)}
                    className={`w-full p-4 rounded-lg border-2 transition-all ${
                      selectedMemory?.id === memory.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <img
                        src={memory.thumbnail}
                        alt={memory.title}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1 text-left">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-gray-900 text-sm">
                            {memory.title}
                          </h3>
                          <span className="text-xl">{getTierBadge(memory.tier)}</span>
                        </div>

                        <div className="flex items-center space-x-2 mb-2">
                          <div className={`px-2 py-1 rounded text-xs font-bold text-white bg-gradient-to-r ${getTierColor(memory.tier)}`}>
                            {memory.loopRank}
                          </div>
                          <span className="text-xs text-gray-500 capitalize">
                            {memory.tier}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                          <div>{memory.stats.clones} clones</div>
                          <div>₦{(memory.stats.earnings / 1000).toFixed(1)}k</div>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Breakdown */}
          <div className="lg:col-span-2">
            {selectedMemory ? (
              <div className="space-y-6">
                {/* Memory Overview Card */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        {selectedMemory.title}
                      </h2>
                      <div className="flex items-center space-x-3">
                        <div className={`px-4 py-2 rounded-lg text-lg font-bold text-white bg-gradient-to-r ${getTierColor(selectedMemory.tier)}`}>
                          LOOPRank: {selectedMemory.loopRank}
                        </div>
                        <div className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-medium capitalize">
                          {getTierBadge(selectedMemory.tier)} {selectedMemory.tier}
                        </div>
                      </div>
                    </div>
                    <img
                      src={selectedMemory.thumbnail}
                      alt={selectedMemory.title}
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {selectedMemory.stats.views.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-600 mt-1">Views</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {selectedMemory.stats.clones}
                      </div>
                      <div className="text-xs text-gray-600 mt-1">Clones</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {selectedMemory.stats.remixes}
                      </div>
                      <div className="text-xs text-gray-600 mt-1">Remixes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        ₦{(selectedMemory.stats.earnings / 1000).toFixed(1)}k
                      </div>
                      <div className="text-xs text-gray-600 mt-1">Earned</div>
                    </div>
                  </div>
                </div>

                {/* Scoring Factors Breakdown */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">
                    Scoring Factors Breakdown
                  </h3>

                  <div className="space-y-4">
                    {factors.map((factor) => (
                      <div key={factor.name} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                              {factor.icon}
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 text-sm">
                                {factor.name}
                              </div>
                              <div className="text-xs text-gray-500">
                                {factor.description} • {factor.weight}% weight
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-gray-900">
                              {factor.score}
                            </div>
                            <div className="text-xs text-gray-500">/ 100</div>
                          </div>
                        </div>

                        <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                            style={{ width: `${factor.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Weighted Contribution */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-4">
                      Weighted Contribution to Final Rank
                    </h4>
                    <div className="space-y-2">
                      {factors.map((factor) => {
                        const contribution = (factor.score * factor.weight) / 100;
                        return (
                          <div key={`${factor.name}-contrib`} className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">{factor.name}</span>
                            <span className="font-semibold text-gray-900">
                              +{contribution.toFixed(1)} points
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Insights & Recommendations */}
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl shadow-lg p-6 border border-blue-100">
                  <div className="flex items-start space-x-3">
                    <TrendingUp className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        LOOPRank™ Insights
                      </h3>
                      <div className="space-y-2 text-sm text-gray-700">
                        <p>
                          <span className="font-semibold">Trending in Paris</span> —
                          Your memory is being remixed by 3 creators in Paris this week.
                        </p>
                        <p>
                          <span className="font-semibold">Earning ₦12k/week</span> —
                          Legacy content generating consistent passive income.
                        </p>
                        <p>
                          <span className="font-semibold">High taste alignment</span> —
                          Still matches your current aesthetic preferences.
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <button className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors border border-gray-200">
                          Resurface This Memory
                        </button>
                        <button className="px-4 py-2 bg-blue-600 rounded-lg text-sm font-medium text-white hover:bg-blue-700 transition-colors">
                          License to Brands
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Select a Memory
                </h3>
                <p className="text-gray-600">
                  Choose a memory from the list to see its detailed LOOPRank™ breakdown
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LOOPRankDashboard;
