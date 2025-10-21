import { useState } from 'react';
import { ChevronRight, Map, MessageSquare, Users, RefreshCw } from 'lucide-react';

interface DigestCard {
  id: string;
  type: 'clone_activity' | 'missed_reviews' | 'nearby_folder' | 'trending_thread' | 'peer_mention';
  prompt: string;
  action: string;
  icon: string;
  stats?: {
    count?: number;
    distance?: string;
    urgency?: 'high' | 'medium' | 'low';
  };
  gradient: string;
}

export default function LOOPFeedDigestCards() {
  const [cards] = useState<DigestCard[]>([
    {
      id: '1',
      type: 'clone_activity',
      prompt: 'Your folder was cloned 6x',
      action: 'Tap to view Clone Tree',
      icon: '🔄',
      stats: {
        count: 6,
        urgency: 'high',
      },
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: '2',
      type: 'missed_reviews',
      prompt: '4 missed reviews',
      action: 'Swipe to read and respond',
      icon: '💬',
      stats: {
        count: 4,
        urgency: 'medium',
      },
      gradient: 'from-purple-500 to-blue-500',
    },
    {
      id: '3',
      type: 'nearby_folder',
      prompt: 'New folder near you',
      action: 'TrendMap overlay sync',
      icon: '📍',
      stats: {
        distance: '2.3km',
        urgency: 'low',
      },
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      id: '4',
      type: 'trending_thread',
      prompt: 'Your comment is trending',
      action: 'View 23 new responses',
      icon: '🔥',
      stats: {
        count: 23,
        urgency: 'high',
      },
      gradient: 'from-orange-500 to-red-500',
    },
  ]);

  const [swipedCard, setSwipedCard] = useState<string | null>(null);

  const handleSwipe = (cardId: string, direction: 'left' | 'right') => {
    setSwipedCard(cardId);
    setTimeout(() => setSwipedCard(null), 300);
  };

  const getUrgencyColor = (urgency?: string) => {
    switch (urgency) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'low':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Feed Digest Cards</h1>
        <p className="text-white/90">Tap to explore, swipe to interact</p>
      </div>

      {/* What are Digest Cards */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">🔲 What are Feed Digest Cards?</h2>
        <p className="text-gray-700 mb-4">
          Digest Cards are <span className="font-semibold">smart, actionable summaries</span> that appear in your feed.
          Each card represents a LOOP™ memory that needs your attention — swipe to interact, tap to dive deep.
        </p>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <p className="text-2xl mb-1">👆</p>
            <p className="text-xs font-semibold text-blue-900">Tap = Deep Dive</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-3 text-center">
            <p className="text-2xl mb-1">👈</p>
            <p className="text-xs font-semibold text-purple-900">Swipe = Quick Action</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3 text-center">
            <p className="text-2xl mb-1">🗺️</p>
            <p className="text-xs font-semibold text-green-900">Sync = TrendMap</p>
          </div>
        </div>
      </div>

      {/* Digest Cards */}
      <div className="space-y-4">
        {cards.map((card) => (
          <div
            key={card.id}
            className={`relative bg-gradient-to-r ${card.gradient} rounded-2xl p-6 text-white shadow-lg transform transition-all duration-300 hover:scale-105 ${
              swipedCard === card.id ? 'opacity-50 scale-95' : ''
            }`}
          >
            {/* Urgency Badge */}
            {card.stats?.urgency && (
              <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold ${getUrgencyColor(card.stats.urgency)}`}>
                {card.stats.urgency.toUpperCase()}
              </div>
            )}

            <div className="flex items-start gap-4">
              {/* Icon */}
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-4xl flex-shrink-0">
                {card.icon}
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">{card.prompt}</h3>
                <p className="text-white/90 text-sm mb-4">{card.action}</p>

                {/* Stats */}
                {card.stats && (
                  <div className="flex items-center gap-3 mb-4">
                    {card.stats.count !== undefined && (
                      <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-bold">
                        {card.stats.count} {card.type === 'clone_activity' ? 'clones' : card.type === 'missed_reviews' ? 'reviews' : 'items'}
                      </div>
                    )}
                    {card.stats.distance && (
                      <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-bold flex items-center gap-1">
                        <Map className="w-3 h-3" />
                        {card.stats.distance} away
                      </div>
                    )}
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  <button className="flex-1 bg-white text-gray-900 px-4 py-2 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-white/90 transition-colors">
                    <span>View</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  {card.type === 'missed_reviews' && (
                    <>
                      <button
                        onClick={() => handleSwipe(card.id, 'left')}
                        className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg font-medium hover:bg-white/30 transition-colors"
                      >
                        Later
                      </button>
                      <button
                        onClick={() => handleSwipe(card.id, 'right')}
                        className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg font-medium hover:bg-white/30 transition-colors"
                      >
                        Reply
                      </button>
                    </>
                  )}
                  {card.type === 'nearby_folder' && (
                    <button className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg font-medium hover:bg-white/30 transition-colors flex items-center gap-1">
                      <Map className="w-4 h-4" />
                      Map
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Swipe Indicators */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/20">
              <div className="flex items-center gap-2 text-xs text-white/70">
                <span>←</span>
                <span>Swipe for quick actions</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/70">
                <span>Tap for details</span>
                <span>→</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action Legend */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <h3 className="text-lg font-bold mb-4">📋 Digest Card Actions</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold">Clone Activity</p>
              <p className="text-sm text-white/80">Tap → View Clone Tree™ with full lineage</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold">Missed Reviews</p>
              <p className="text-sm text-white/80">Swipe → Read & respond instantly</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <Map className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold">Nearby Folder</p>
              <p className="text-sm text-white/80">Tap → TrendMap™ overlay shows local context</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold">Trending Thread</p>
              <p className="text-sm text-white/80">Tap → See all responses & engagement velocity</p>
            </div>
          </div>
        </div>
      </div>

      {/* Customization */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-3">⚙️ Customize Your Digest</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-900">Show clone activity cards</span>
            <div className="w-10 h-6 bg-green-500 rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow"></div>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-900">Nearby folder alerts</span>
            <div className="w-10 h-6 bg-green-500 rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow"></div>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-900">Review reminders</span>
            <div className="w-10 h-6 bg-gray-300 rounded-full relative">
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
