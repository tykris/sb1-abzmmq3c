import React, { useState } from 'react';
import { Trophy, TrendingUp, Flame, Crown, Award, Medal, Zap, ArrowUp } from 'lucide-react';

interface ClonerProfile {
  id: string;
  rank: number;
  previousRank?: number;
  name: string;
  avatar: string;
  isVerified: boolean;
  stats: {
    cloneCount: number;
    cloneVelocity: number;
    credibilityScore: number;
    weeklyGrowth: number;
  };
  topContent: {
    title: string;
    cloneCount: number;
    category: string;
  };
  badge?: {
    title: string;
    color: string;
  };
}

export const TopClonersLeaderboard: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'week' | 'month' | 'all'>('week');
  const [topCloners] = useState<ClonerProfile[]>([
    {
      id: 'cloner_1',
      rank: 1,
      previousRank: 2,
      name: 'Maya Chen',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
      isVerified: true,
      stats: {
        cloneCount: 12847,
        cloneVelocity: 89,
        credibilityScore: 976,
        weeklyGrowth: 23
      },
      topContent: {
        title: 'Minimalist Wardrobe Essentials',
        cloneCount: 3421,
        category: 'Fashion'
      },
      badge: {
        title: 'Trendsetter',
        color: 'from-yellow-400 to-orange-500'
      }
    },
    {
      id: 'cloner_2',
      rank: 2,
      previousRank: 1,
      name: 'Alex Rivera',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
      isVerified: true,
      stats: {
        cloneCount: 11923,
        cloneVelocity: 92,
        credibilityScore: 954,
        weeklyGrowth: 18
      },
      topContent: {
        title: 'Tokyo Street Style Guide',
        cloneCount: 2987,
        category: 'Travel'
      },
      badge: {
        title: 'Style Icon',
        color: 'from-purple-400 to-blue-500'
      }
    },
    {
      id: 'cloner_3',
      rank: 3,
      previousRank: 4,
      name: 'Sofia Milano',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
      isVerified: true,
      stats: {
        cloneCount: 10456,
        cloneVelocity: 95,
        credibilityScore: 932,
        weeklyGrowth: 31
      },
      topContent: {
        title: 'Italian Cooking Masterclass',
        cloneCount: 2654,
        category: 'Food'
      },
      badge: {
        title: 'Rising Star',
        color: 'from-green-400 to-teal-500'
      }
    },
    {
      id: 'cloner_4',
      rank: 4,
      previousRank: 3,
      name: 'James Park',
      avatar: 'https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=100',
      isVerified: true,
      stats: {
        cloneCount: 9834,
        cloneVelocity: 78,
        credibilityScore: 918,
        weeklyGrowth: 12
      },
      topContent: {
        title: 'Photography Composition Tips',
        cloneCount: 2341,
        category: 'Creative'
      }
    },
    {
      id: 'cloner_5',
      rank: 5,
      name: 'Amara Johnson',
      avatar: 'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=100',
      isVerified: true,
      stats: {
        cloneCount: 8765,
        cloneVelocity: 85,
        credibilityScore: 905,
        weeklyGrowth: 15
      },
      topContent: {
        title: 'Home Decor On Budget',
        cloneCount: 2198,
        category: 'Home'
      }
    }
  ]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-6 h-6 text-yellow-400 fill-yellow-400" />;
      case 2: return <Medal className="w-6 h-6 text-gray-400 fill-gray-400" />;
      case 3: return <Award className="w-6 h-6 text-orange-400 fill-orange-400" />;
      default: return <span className="text-lg font-bold text-gray-600">#{rank}</span>;
    }
  };

  const getRankBackground = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200';
      case 2: return 'bg-gradient-to-r from-gray-50 to-slate-50 border-gray-200';
      case 3: return 'bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200';
      default: return 'bg-white border-gray-100';
    }
  };

  const getRankChange = (cloner: ClonerProfile) => {
    if (!cloner.previousRank) return null;
    const change = cloner.previousRank - cloner.rank;
    if (change === 0) return null;

    return (
      <div className={`flex items-center space-x-1 ${change > 0 ? 'text-green-500' : 'text-red-500'}`}>
        <ArrowUp className={`w-3 h-3 ${change < 0 ? 'rotate-180' : ''}`} />
        <span className="text-xs font-bold">{Math.abs(change)}</span>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Trophy className="w-7 h-7 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Top Cloners</h3>
            <p className="text-sm text-gray-600">Most cloned tastemakers this week</p>
          </div>
        </div>

        {/* Timeframe Toggle */}
        <div className="flex items-center space-x-1 bg-gray-100 rounded-full p-1">
          {(['week', 'month', 'all'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setTimeframe(period)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                timeframe === period
                  ? 'bg-white text-gray-900 shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {period === 'week' ? 'Week' : period === 'month' ? 'Month' : 'All Time'}
            </button>
          ))}
        </div>
      </div>

      {/* Leaderboard */}
      <div className="space-y-3">
        {topCloners.map((cloner) => (
          <div
            key={cloner.id}
            className={`relative rounded-2xl border p-4 transition-all duration-300 hover:shadow-lg ${getRankBackground(cloner.rank)}`}
          >
            <div className="flex items-center space-x-4">
              {/* Rank */}
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
                {getRankIcon(cloner.rank)}
              </div>

              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <img
                  src={cloner.avatar}
                  alt={cloner.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-md"
                />
                {cloner.badge && (
                  <div className={`absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-gradient-to-r ${cloner.badge.color} text-white text-xs font-bold shadow-lg`}>
                    <Flame className="w-3 h-3" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-bold text-gray-900 truncate">{cloner.name}</h4>
                  {cloner.isVerified && (
                    <div className="flex-shrink-0 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                  {getRankChange(cloner)}
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-2 mb-2">
                  <div>
                    <div className="text-xs text-gray-500">Total Clones</div>
                    <div className="text-sm font-bold text-gray-900">
                      {cloner.stats.cloneCount.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Velocity</div>
                    <div className="flex items-center space-x-1">
                      <Zap className="w-3 h-3 text-orange-500" />
                      <span className="text-sm font-bold text-gray-900">{cloner.stats.cloneVelocity}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Growth</div>
                    <div className="text-sm font-bold text-green-600">+{cloner.stats.weeklyGrowth}%</div>
                  </div>
                </div>

                {/* Top Content */}
                <div className="flex items-center space-x-2 text-xs">
                  <TrendingUp className="w-3 h-3 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-600 truncate">
                    <span className="font-medium">{cloner.topContent.title}</span>
                    <span className="text-gray-400"> · {cloner.topContent.cloneCount.toLocaleString()} clones</span>
                  </span>
                </div>
              </div>

              {/* Badge */}
              {cloner.badge && (
                <div className="hidden md:block flex-shrink-0">
                  <div className={`px-3 py-1.5 rounded-full bg-gradient-to-r ${cloner.badge.color} text-white text-xs font-bold shadow-lg`}>
                    {cloner.badge.title}
                  </div>
                </div>
              )}
            </div>

            {/* Hover Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>
        ))}
      </div>

      {/* View All Button */}
      <button className="w-full mt-4 py-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl text-gray-700 font-medium text-sm hover:from-gray-100 hover:to-gray-200 transition-all duration-200 flex items-center justify-center space-x-2 border border-gray-200">
        <span>View Full Leaderboard</span>
        <TrendingUp className="w-4 h-4" />
      </button>
    </div>
  );
};
