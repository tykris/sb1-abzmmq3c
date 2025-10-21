import { useState } from 'react';
import { RefreshCw, Heart, TrendingUp, Users, ArrowRight, Clock } from 'lucide-react';

interface FeedReEntryItem {
  id: string;
  type: 'past_favorite' | 'clone_resurface' | 'peer_review' | 'stylist_update';
  title: string;
  description: string;
  creator: {
    name: string;
    avatar: string;
  };
  context: string;
  originalInteraction: Date;
  thumbnail: string;
  stats?: {
    clones?: number;
    reviews?: number;
    views?: number;
  };
}

export default function LOOPFeedReEntry() {
  const [reEntryItems] = useState<FeedReEntryItem[]>([
    {
      id: '1',
      type: 'stylist_update',
      title: 'Clean Girl Lagos',
      description: 'Nia just uploaded "Clean Girl Lagos". You loved her last folder.',
      creator: {
        name: 'Nia Okonkwo',
        avatar: '👩🏾',
      },
      context: 'You saved 3 of her folders and cloned 8 items last month',
      originalInteraction: new Date('2025-09-15'),
      thumbnail: '✨',
      stats: {
        clones: 47,
        reviews: 23,
        views: 892,
      },
    },
    {
      id: '2',
      type: 'clone_resurface',
      title: 'Vintage Ankara Blazer',
      description: '12 new peer reviews on this item you cloned 3 weeks ago',
      creator: {
        name: 'Studio Lagos',
        avatar: '🏢',
      },
      context: 'You cloned this with high confidence (4.8/5)',
      originalInteraction: new Date('2025-09-10'),
      thumbnail: '👔',
      stats: {
        reviews: 12,
        views: 234,
      },
    },
    {
      id: '3',
      type: 'past_favorite',
      title: 'Minimalist Naija',
      description: 'Folder similar to "Minimalist Naija" you loved 2 months ago',
      creator: {
        name: 'Zara Designs',
        avatar: '👩🏽',
      },
      context: 'You spent 8 minutes exploring this folder type',
      originalInteraction: new Date('2025-08-01'),
      thumbnail: '🎨',
      stats: {
        clones: 156,
        views: 1240,
      },
    },
    {
      id: '4',
      type: 'peer_review',
      title: 'Sustainable Fashion Thread',
      description: 'Your review is now trending with 45 responses',
      creator: {
        name: 'EcoStyle Community',
        avatar: '🌿',
      },
      context: 'You wrote a detailed review 1 week ago',
      originalInteraction: new Date('2025-09-28'),
      thumbnail: '💬',
      stats: {
        reviews: 45,
      },
    },
  ]);

  const getTypeConfig = (type: FeedReEntryItem['type']) => {
    switch (type) {
      case 'past_favorite':
        return {
          icon: Heart,
          color: 'from-blue-500 to-red-500',
          bgColor: 'bg-blue-50',
          label: 'Past Favorite',
        };
      case 'clone_resurface':
        return {
          icon: RefreshCw,
          color: 'from-blue-500 to-cyan-500',
          bgColor: 'bg-blue-50',
          label: 'Clone Update',
        };
      case 'peer_review':
        return {
          icon: Users,
          color: 'from-purple-500 to-indigo-500',
          bgColor: 'bg-purple-50',
          label: 'Review Trending',
        };
      case 'stylist_update':
        return {
          icon: TrendingUp,
          color: 'from-green-500 to-emerald-500',
          bgColor: 'bg-green-50',
          label: 'Stylist Update',
        };
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Feed Re-Entry</h1>
            <p className="text-white/90">Taste AI recommends past favorites & updates</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">{reEntryItems.length}</p>
            <p className="text-xs text-white/80">re-entry points</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">89%</p>
            <p className="text-xs text-white/80">relevance</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">3.2x</p>
            <p className="text-xs text-white/80">engagement</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">247</p>
            <p className="text-xs text-white/80">saved items</p>
          </div>
        </div>
      </div>

      {/* What is Feed Re-Entry */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">🔁 What is Feed Re-Entry?</h2>
        <p className="text-gray-700 mb-4">
          Feed Re-Entry uses <span className="font-semibold">Taste AI</span> to bring back content you loved,
          show updates on items you cloned, and reconnect you with creators you followed. It's your personalized
          cultural catch-up.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3">
            <Heart className="w-5 h-5 text-blue-600 mb-2" />
            <p className="font-semibold text-blue-900 text-sm">Past Favorites</p>
            <p className="text-xs text-blue-700">Similar content you loved</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3">
            <RefreshCw className="w-5 h-5 text-blue-600 mb-2" />
            <p className="font-semibold text-blue-900 text-sm">Clone Updates</p>
            <p className="text-xs text-blue-700">New reviews & activity</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3">
            <Users className="w-5 h-5 text-purple-600 mb-2" />
            <p className="font-semibold text-purple-900 text-sm">Review Trends</p>
            <p className="text-xs text-purple-700">Your reviews trending</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-3">
            <TrendingUp className="w-5 h-5 text-green-600 mb-2" />
            <p className="font-semibold text-green-900 text-sm">Stylist Updates</p>
            <p className="text-xs text-green-700">New drops you'll love</p>
          </div>
        </div>
      </div>

      {/* Re-Entry Items */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-gray-900">Recommended Re-Entry Points</h2>
        {reEntryItems.map((item) => {
          const config = getTypeConfig(item.type);
          const Icon = config.icon;
          const timeSince = Math.floor((Date.now() - item.originalInteraction.getTime()) / (1000 * 60 * 60 * 24));

          return (
            <div
              key={item.id}
              className={`rounded-xl border-2 border-gray-200 p-6 hover:border-blue-300 transition-all bg-gradient-to-r from-white to-${config.bgColor}`}
            >
              <div className="flex items-start gap-4">
                {/* Thumbnail */}
                <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-4xl flex-shrink-0">
                  {item.thumbnail}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`w-6 h-6 bg-gradient-to-br ${config.color} rounded-lg flex items-center justify-center`}>
                          <Icon className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-xs font-semibold text-gray-600">{config.label}</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-700 mb-2">{item.description}</p>
                    </div>
                  </div>

                  {/* Creator */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl">{item.creator.avatar}</span>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.creator.name}</p>
                      <p className="text-xs text-gray-600">{item.context}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  {item.stats && (
                    <div className="flex items-center gap-4 mb-3">
                      {item.stats.clones !== undefined && (
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <RefreshCw className="w-3 h-3" />
                          <span>{item.stats.clones} clones</span>
                        </div>
                      )}
                      {item.stats.reviews !== undefined && (
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <Users className="w-3 h-3" />
                          <span>{item.stats.reviews} reviews</span>
                        </div>
                      )}
                      {item.stats.views !== undefined && (
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <TrendingUp className="w-3 h-3" />
                          <span>{item.stats.views} views</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>Last interaction {timeSince} days ago</span>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all">
                      <span>Catch-Up</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border border-purple-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-3">🤖 Taste AI Insights</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Your engagement pattern</p>
              <p className="text-sm text-gray-700">You're 3.2x more likely to engage with re-entry content vs. random content</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Best re-entry time</p>
              <p className="text-sm text-gray-700">You typically revisit content 14-21 days after first interaction</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <RefreshCw className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Clone success rate</p>
              <p className="text-sm text-gray-700">Items you cloned have 89% positive review rate after 30 days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
