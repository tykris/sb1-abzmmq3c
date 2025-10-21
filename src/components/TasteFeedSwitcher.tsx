import React, { useState, useEffect } from 'react';
import { Plus, TrendingUp, Users, Package, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';

export type FeedCategory = 'all' | 'fashion' | 'travel' | 'home-decor' | 'wellness' | 'beauty' | 'food' | 'parenting' | 'events' | 'culture' | 'music' | 'tech' | 'sports' | 'education' | 'sustainable';

interface FeedStats {
  total_content: number;
  total_creators: number;
  total_products: number;
  trending_count: number;
  conversation_count: number;
  updated_at: string;
}

interface TasteFeedSwitcherProps {
  activeFeed: string;
  onFeedChange: (feedId: string) => void;
  compact?: boolean;
  onCreateFeed?: () => void;
  showStats?: boolean;
}

const feedCategories = [
  { id: 'all', label: 'All Channels', emoji: '🌐', gradient: 'from-gray-800 via-gray-700 to-gray-600', color: '#374151', description: 'Curated mix from every channel' },
  { id: 'fashion', label: 'Fashion & Style', emoji: '👗', gradient: 'from-pink-500 to-orange-500', color: '#EC4899', description: 'Runway looks, street style, wardrobe essentials' },
  { id: 'travel', label: 'Travel & Experiences', emoji: '✈️', gradient: 'from-blue-500 to-cyan-500', color: '#3B82F6', description: 'Destinations, guides, cultural immersion' },
  { id: 'home-decor', label: 'Home & Interiors', emoji: '🏡', gradient: 'from-green-500 to-emerald-500', color: '#10B981', description: 'Design inspiration, organization, renovations' },
  { id: 'wellness', label: 'Wellness & Fitness', emoji: '💪', gradient: 'from-purple-500 to-violet-500', color: '#8B5CF6', description: 'Workouts, mindfulness, healthy living' },
  { id: 'beauty', label: 'Beauty & Skincare', emoji: '💄', gradient: 'from-orange-500 to-amber-500', color: '#F59E0B', description: 'Makeup tutorials, skincare routines, reviews' },
  { id: 'food', label: 'Food & Dining', emoji: '🍽️', gradient: 'from-red-500 to-orange-500', color: '#EF4444', description: 'Recipes, restaurants, culinary adventures' },
  { id: 'parenting', label: 'Parenting & Family', emoji: '👶', gradient: 'from-cyan-500 to-blue-500', color: '#06B6D4', description: 'Parenting tips, family activities, life hacks' },
  { id: 'events', label: 'Events & Lifestyle', emoji: '🎉', gradient: 'from-orange-500 to-pink-500', color: '#F97316', description: 'Parties, celebrations, seasonal moments' },
  { id: 'culture', label: 'Arts & Culture', emoji: '🎨', gradient: 'from-purple-500 to-blue-500', color: '#7C3AED', description: 'Art, film, theater, cultural movements' },
  { id: 'music', label: 'Music & Performance', emoji: '🎵', gradient: 'from-pink-500 to-purple-500', color: '#EC4899', description: 'Concerts, playlists, artist discoveries' },
  { id: 'tech', label: 'Tech & Innovation', emoji: '💻', gradient: 'from-blue-500 to-green-500', color: '#3B82F6', description: 'Gadgets, apps, digital trends' },
  { id: 'sports', label: 'Sports & Movement', emoji: '⚽', gradient: 'from-green-500 to-cyan-500', color: '#10B981', description: 'Athletics, outdoor adventures, game highlights' },
  { id: 'education', label: 'Learning & Growth', emoji: '📚', gradient: 'from-purple-500 to-orange-500', color: '#F59E0B', description: 'Learning resources, career growth, book reviews' },
  { id: 'sustainable', label: 'Sustainable Living', emoji: '🌱', gradient: 'from-green-500 to-blue-500', color: '#10B981', description: 'Eco-friendly lifestyle, zero waste, conservation' }
];

const TasteFeedSwitcher: React.FC<TasteFeedSwitcherProps> = ({
  activeFeed,
  onFeedChange,
  compact = false,
  onCreateFeed,
  showStats = true
}) => {
  const [feedStats, setFeedStats] = useState<Record<string, FeedStats>>({});

  useEffect(() => {
    if (showStats) {
      loadFeedStats();
      const interval = setInterval(loadFeedStats, 30000);
      return () => clearInterval(interval);
    }
  }, [showStats]);

  const loadFeedStats = async () => {
    try {
      const { data, error } = await supabase
        .from('taste_feed_categories')
        .select('id, total_content, total_creators, total_products, trending_count, conversation_count, updated_at');

      if (error) throw error;

      const statsMap: Record<string, FeedStats> = {};
      data?.forEach((feed: any) => {
        statsMap[feed.id] = {
          total_content: feed.total_content || 0,
          total_creators: feed.total_creators || 0,
          total_products: feed.total_products || 0,
          trending_count: feed.trending_count || 0,
          conversation_count: feed.conversation_count || 0,
          updated_at: feed.updated_at
        };
      });
      setFeedStats(statsMap);
    } catch (error) {
      console.error('Error loading feed stats:', error);
    }
  };

  return (
    <div className="fixed top-20 left-0 right-0 z-40 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 shadow-sm">
      <div className="max-w-2xl mx-auto px-4 py-4">
        {/* Feed Categories - Horizontal Scrollable */}
        <div
          className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {feedCategories.map((feed) => {
            const isActive = activeFeed === feed.id;
            const stats = feedStats[feed.id];
            const hasNew = stats && stats.total_content > 0;

            return (
              <button
                key={feed.id}
                onClick={() => onFeedChange(feed.id)}
                className={`relative flex-shrink-0 flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold transition-all duration-300 ${
                  isActive
                    ? `bg-gradient-to-r ${feed.gradient} text-white shadow-lg scale-105 ring-2 ring-offset-2 ring-${feed.color}`
                    : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-105'
                }`}
              >
                {/* Emoji Icon */}
                <span className={`text-2xl transition-transform ${isActive ? 'scale-110' : ''}`}>
                  {feed.emoji}
                </span>

                {/* Label & Stats */}
                <div className="flex flex-col items-start">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold whitespace-nowrap">
                      {feed.label}
                    </span>
                    {stats && stats.trending_count > 0 && (
                      <TrendingUp className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-orange-500'}`} />
                    )}
                  </div>

                  {/* Stats Row */}
                  {showStats && stats && (
                    <div className={`flex items-center gap-2 text-xs mt-0.5 ${
                      isActive ? 'text-white/90' : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {stats.total_content > 0 && (
                        <span className="font-medium">{stats.total_content}</span>
                      )}
                      {stats.total_creators > 0 && (
                        <span className="flex items-center gap-0.5">
                          <Users className="w-3 h-3" />
                          {stats.total_creators}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* New Content Badge */}
                {!isActive && hasNew && stats.total_content > 50 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center animate-pulse">
                    <span className="text-white text-xs font-bold">{Math.min(stats.total_content, 99)}</span>
                  </div>
                )}
              </button>
            );
          })}

          {/* Create Custom Feed Button */}
          {onCreateFeed && (
            <button
              onClick={onCreateFeed}
              className="flex-shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span className="text-sm">Create</span>
            </button>
          )}
        </div>

        {/* Active Feed Description */}
        <div className="mt-3 flex items-center justify-between">
          <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
            {feedCategories.find(f => f.id === activeFeed)?.description || 'Scroll your style. Shop your world.'}
          </p>
          {feedStats[activeFeed] && (
            <div className="flex items-center gap-1 text-xs text-purple-600 dark:text-purple-400 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Live</span>
            </div>
          )}
        </div>
      </div>

      {/* Scroll Hint - only shows initially */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeOut {
          0% { opacity: 1; }
          100% { opacity: 0; }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </div>
  );
};

export default TasteFeedSwitcher;
