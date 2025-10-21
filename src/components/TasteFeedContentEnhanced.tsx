import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Heart, MessageCircle, Share2, ShoppingBag, Clock, MapPin, TrendingUp, Users, Bookmark, Sparkles, Star, Crown, Zap, Eye, Play, Image as ImageIcon } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useInteractions } from '../hooks/useInteractions';
import { useInteractionTracker } from '../hooks/useInteractionTracker';
import { useFeedCache } from '../hooks/useFeedCache';
import { RecommendationEngine } from '../services/recommendationEngine';
import { useAppContext } from '../context/AppContext';
import {
  VerticalFolderCard,
  VerticalPOVCard,
  VerticalHighlightCard,
  VerticalShoppableCard,
  VerticalConversationCard,
  VerticalReviewCard,
  VerticalCloneCard
} from './VerticalFeedCardsEnhanced';
import { TrendChallengeCard } from './TrendChallengeCard';
import { PostOfTheDayBanner } from './PostOfTheDayBanner';
import { ShoppableItemCard } from './ShoppableItemCard';
import { CulturalMomentBanner } from './CulturalMomentBanner';

export interface FeedContentItem {
  id: string;
  type: 'folder' | 'pov' | 'highlight' | 'shoppable' | 'conversation' | 'review' | 'clone' | 'event' | 'recipe' | 'travel' | 'wellness' | 'media' | 'local' | 'challenge' | 'transformation' | 'collab' | 'cultural';
  title: string;
  description: string;
  creator: {
    id: string;
    name: string;
    avatar: string;
    isVerified: boolean;
    tasteRank: number;
  };
  media: {
    type: 'image' | 'video' | 'carousel';
    url: string; // Video URL for playback
    thumbnailUrl: string;
    duration?: number;
    itemCount?: number;
  };
  engagement: {
    views: number;
    likes: number;
    comments: number;
    clones: number;
    saves: number;
    shares?: number;
  };
  commerce?: {
    productCount: number;
    priceRange: { min: number; max: number };
    hasAffiliate: boolean;
    revenue?: number;
  };
  products?: Array<{
    id: string;
    name: string;
    brand: string;
    price: number;
    currency: string;
    imageUrl: string;
    affiliateLink?: string;
    isAvailable: boolean;
    cloneEnabled: boolean;
    culturalOrigin?: string;
    productId: string;
  }>;
  metadata: {
    location?: string;
    timestamp: string;
    isTrending: boolean;
    isFeatured: boolean;
    isSponsored: boolean;
    cloneType?: 'product' | 'outfit' | 'service' | 'experience' | 'resale' | 'affiliate' | 'guide';
    cloneCount?: number;
    isCloneable: boolean;
    conversationActive?: boolean;
    participantCount?: number;
    topics?: string[];
    folderData?: any;
  };
}

export interface TrendingCreator {
  id: string;
  name: string;
  avatar: string;
  tasteRank: number;
  followersGained: number;
  category: string;
}

export interface LiveConversation {
  id: string;
  title: string;
  participantCount: number;
  topics: string[];
  category: string;
  activeNow: boolean;
}

export interface ChannelStats {
  totalContent: number;
  totalCreators: number;
  totalProducts: number;
  avgEngagementRate: number;
  trendingCount: number;
  conversationCount: number;
}

interface TasteFeedContentEnhancedProps {
  feedCategory: string;
  sortMode: 'taste_ranked' | 'trending' | 'newest' | 'peer_picks' | 'ai_personalized';
  onContentClick: (item: FeedContentItem) => void;
  onCreatorClick: (creatorId: string) => void;
  onConversationJoin?: (conversationId: string) => void;
  onCulturalMomentClick?: (moment: any) => void;
  showCulturalMoments?: boolean;
  showTasteAI?: boolean;
}

const formatTimestamp = (timestamp: string): string => {
  const now = new Date();
  const then = new Date(timestamp);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return `${Math.floor(diffDays / 7)}w ago`;
};

const TasteFeedContentEnhanced: React.FC<TasteFeedContentEnhancedProps> = ({
  feedCategory,
  sortMode,
  onContentClick,
  onCreatorClick,
  onConversationJoin,
  showCulturalMoments = false,
  showTasteAI = false
}) => {
  const [content, setContent] = useState<FeedContentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [trendingCreators, setTrendingCreators] = useState<TrendingCreator[]>([]);
  const [liveConversations, setLiveConversations] = useState<LiveConversation[]>([]);
  const [channelStats, setChannelStats] = useState<ChannelStats | null>(null);
  const { trackInteraction } = useInteractionTracker();
  const { state } = useAppContext();

  // Initialize aggressive caching system
  const cache = useFeedCache<any>({
    maxMemoryEntries: 10,
    localStorageTTL: 30 * 60 * 1000, // 30 minutes
    memoryCacheTTL: 15 * 60 * 1000, // 15 minutes
    enablePrefetch: true
  });

  // Generate cache key
  const cacheKey = useMemo(() => `${feedCategory}_${sortMode}`, [feedCategory, sortMode]);

  const loadContent = useCallback(async () => {
    // Try cache first (instant)
    const cached = cache.get(cacheKey);
    if (cached) {
      setContent(cached);
      setIsLoading(false);
      return;
    }

    // Cache miss - load from Supabase
    setIsLoading(true);
    try {
      let data: any[] | null = null;
      let error: any = null;

      // Use AI recommendations for ai_personalized mode
      if (sortMode === 'ai_personalized') {
        const userId = state?.user?.id || 'demo-user';
        try {
          // Get AI recommendations and filter by category
          const recommendations = await RecommendationEngine.getRecommendations(userId, 50);
          data = recommendations.filter((item: any) => item.primary_feed_id === feedCategory).slice(0, 20);

          // If no personalized recommendations for this category, fall back to trending
          if (data.length === 0) {
            const fallbackQuery = supabase
              .from('taste_feed_content')
              .select('*')
              .eq('primary_feed_id', feedCategory)
              .order('taste_rank', { ascending: false })
              .limit(20);
            const fallbackResult = await fallbackQuery;
            data = fallbackResult.data;
            error = fallbackResult.error;
          }
        } catch (aiError) {
          console.error('AI recommendations failed, using fallback:', aiError);
          const fallbackQuery = supabase
            .from('taste_feed_content')
            .select('*')
            .eq('primary_feed_id', feedCategory)
            .order('taste_rank', { ascending: false })
            .limit(20);
          const fallbackResult = await fallbackQuery;
          data = fallbackResult.data;
          error = fallbackResult.error;
        }
      } else {
        // Standard sorting modes
        let query = supabase
          .from('taste_feed_content')
          .select('*')
          .eq('primary_feed_id', feedCategory);

        // Apply sorting
        switch (sortMode) {
          case 'trending':
            query = query.order('likes', { ascending: false });
            break;
          case 'newest':
            query = query.order('created_at', { ascending: false });
            break;
          case 'peer_picks':
            query = query.order('clones', { ascending: false });
            break;
          case 'taste_ranked':
          default:
            query = query.order('taste_rank', { ascending: false });
            break;
        }

        const result = await query.limit(20);
        data = result.data;
        error = result.error;
      }

      if (error) throw error;

      const transformedContent: FeedContentItem[] = (data || []).map(item => ({
        id: item.id,
        type: (item.content_type === 'highlight' ? 'highlight' : item.content_type === 'pov' ? 'pov' : 'folder') as FeedContentItem['type'],
        title: item.title,
        description: item.description || '',
        creator: {
          id: item.creator_id,
          name: item.creator_name,
          avatar: item.creator_avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(item.creator_name)}`,
          isVerified: item.creator_verified || false,
          tasteRank: item.taste_rank || 500
        },
        media: {
          type: 'video' as const, // FinePOSEY is video-only platform
          url: item.media_url || item.video_url || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
          thumbnailUrl: item.thumbnail_url || item.media_url || 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
          duration: item.duration || 30,
          itemCount: item.item_count || 1
        },
        engagement: {
          views: item.views || 0,
          likes: item.likes || 0,
          comments: item.comments || 0,
          clones: item.clones || 0,
          saves: item.saves || 0,
          shares: item.shares || 0
        },
        commerce: item.product_count > 0 ? {
          productCount: item.product_count || 3,
          priceRange: { min: 25, max: 299 },
          hasAffiliate: item.has_affiliate || true
        } : undefined,
        metadata: {
          location: item.location,
          timestamp: formatTimestamp(item.created_at),
          isTrending: item.is_trending || false,
          isFeatured: item.is_featured || false,
          isSponsored: false,
          isCloneable: true
        }
      }));

      // If no data from Supabase, use mock data
      if (transformedContent.length === 0) {
        console.log('No Supabase data, using mock content for:', feedCategory);
        const mockData = generateMockContent(feedCategory);
        cache.set(cacheKey, mockData);
        setContent(mockData);
      } else {
        cache.set(cacheKey, transformedContent);
        setContent(transformedContent);
      }
    } catch (error) {
      console.error('Error loading taste feed content:', error);
      // Fallback to mock content on error
      const mockData = generateMockContent(feedCategory);
      cache.set(cacheKey, mockData);
      setContent(mockData);
    } finally {
      setIsLoading(false);
    }
  }, [cacheKey, feedCategory, sortMode, cache]);

  const loadTrendingCreators = useCallback(async () => {
    const creatorsCacheKey = `creators_${feedCategory}`;
    const cached = cache.get(creatorsCacheKey);

    if (cached) {
      setTrendingCreators(cached);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('taste_feed_creator_rankings')
        .select('*')
        .eq('feed_id', feedCategory)
        .order('rank', { ascending: true })
        .limit(3);

      if (error) throw error;

      const creators: TrendingCreator[] = (data || []).map(c => ({
        id: c.creator_id,
        name: c.creator_name,
        avatar: c.creator_avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(c.creator_name)}`,
        tasteRank: c.taste_rank,
        followersGained: Math.floor(c.follower_count * 0.1),
        category: feedCategory
      }));

      cache.set(creatorsCacheKey, creators);
      setTrendingCreators(creators);
    } catch (error) {
      console.error('Error loading creators:', error);
      setTrendingCreators([]);
    }
  }, [feedCategory, cache]);

  const loadLiveConversations = useCallback(async () => {
    const convCacheKey = `conversations_${feedCategory}`;
    const cached = cache.get(convCacheKey);

    if (cached) {
      setLiveConversations(cached);
      return;
    }

    const categoryTopics: Record<string, string[]> = {
      fashion: ['Summer Capsule Wardrobes', 'Vintage Finds', 'Sustainable Brands'],
      travel: ['Hidden Gems in Tokyo', 'Budget Travel Tips', 'Solo Adventures'],
      food: ['Sourdough Starters', 'Meal Prep Sundays', 'Local Favorites'],
      beauty: ['Skincare Routines', 'Makeup Dupes', 'Hair Care Secrets'],
      'home-decor': ['Small Space Solutions', 'DIY Projects', 'Thrift Flips'],
      tech: ['AI Tools', 'Productivity Apps', 'Gadget Reviews'],
      all: ['Trending Moments', 'Creator Tips', 'Weekend Plans']
    };

    const topics = categoryTopics[feedCategory] || categoryTopics.all;

    const mockConversations: LiveConversation[] = topics.map((topic, index) => ({
      id: `conv_${index}`,
      title: topic,
      participantCount: 45 + Math.floor(Math.random() * 100),
      topics: [topic],
      category: feedCategory,
      activeNow: index < 2
    }));

    cache.set(convCacheKey, mockConversations);
    setLiveConversations(mockConversations);
  }, [feedCategory, cache]);

  const loadChannelStats = useCallback(async () => {
    const statsCacheKey = `stats_${feedCategory}`;
    const cached = cache.get(statsCacheKey);

    if (cached) {
      setChannelStats(cached);
      return;
    }

    const stats: ChannelStats = {
      totalContent: 1247 + Math.floor(Math.random() * 5000),
      totalCreators: 342 + Math.floor(Math.random() * 500),
      totalProducts: 8934 + Math.floor(Math.random() * 10000),
      avgEngagementRate: 4.5 + Math.random() * 3,
      trendingCount: 12 + Math.floor(Math.random() * 20),
      conversationCount: 3
    };
    cache.set(statsCacheKey, stats);
    setChannelStats(stats);
  }, [feedCategory, cache]);

  // Load content when feed category or sort mode changes
  useEffect(() => {
    loadContent();
    loadTrendingCreators();
    loadLiveConversations();
    loadChannelStats();

    // Predictive prefetch: load likely next feeds in background
    const likelyNext = cache.getLikelyNextFeeds(feedCategory, 2);
    likelyNext.forEach(nextFeed => {
      const nextKey = `${nextFeed}_${sortMode}`;
      if (!cache.has(nextKey)) {
        cache.prefetch(nextKey, async () => generateMockContent(nextFeed));
      }
    });
  }, [feedCategory, sortMode, loadContent, loadTrendingCreators, loadLiveConversations, loadChannelStats, cache]);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Channel Stats Dashboard */}
      {channelStats && (
        <div className="mb-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <StatCard icon={<Eye className="w-5 h-5" />} label="Content" value={formatNumber(channelStats.totalContent)} />
          <StatCard icon={<Users className="w-5 h-5" />} label="Creators" value={formatNumber(channelStats.totalCreators)} />
          <StatCard icon={<ShoppingBag className="w-5 h-5" />} label="Products" value={formatNumber(channelStats.totalProducts)} />
          <StatCard icon={<TrendingUp className="w-5 h-5" />} label="Trending" value={channelStats.trendingCount.toString()} />
          <StatCard icon={<MessageCircle className="w-5 h-5" />} label="Conversations" value={channelStats.conversationCount.toString()} />
          <StatCard icon={<Zap className="w-5 h-5" />} label="Engagement" value={`${channelStats.avgEngagementRate.toFixed(1)}%`} />
        </div>
      )}

      {/* Taste AI Insight (if enabled) */}
      {showTasteAI && (
        <div className="mb-8 bg-purple-50 dark:bg-purple-900 rounded-2xl p-6 border border-purple-200 dark:border-purple-700">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Taste AI™ Personalized for You
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                Based on your taste profile, we're showing you {feedCategory === 'all' ? 'content' : `${feedCategory} content`} that matches your preferences. Content is ranked by relevance to your unique style.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white dark:bg-gray-800 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600">
                  Minimalist Aesthetic
                </span>
                <span className="px-3 py-1 bg-white dark:bg-gray-800 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600">
                  Sustainable Focus
                </span>
                <span className="px-3 py-1 bg-white dark:bg-gray-800 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600">
                  Mid-Range Budget
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Live Conversations Section */}
      {liveConversations.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-cyan-500" />
              Live Conversations
            </h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {liveConversations.filter(c => c.activeNow).length} active now
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {liveConversations.slice(0, 3).map((conversation) => (
              <VerticalConversationCard
                key={conversation.id}
                item={{
                  id: conversation.id,
                  type: 'folder',
                  title: conversation.title,
                  description: `${conversation.participantCount} people discussing ${conversation.topics.join(', ')}`,
                  creator: {
                    id: 'system',
                    name: 'POSEY Community',
                    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
                    isVerified: true,
                    tasteRank: 900
                  },
                  media: {
                    type: 'video',
                    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
                    thumbnailUrl: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800',
                    duration: 30
                  },
                  engagement: {
                    views: 0,
                    likes: 0,
                    comments: conversation.participantCount,
                    clones: 0,
                    saves: 0
                  },
                  metadata: {
                    timestamp: 'now',
                    isTrending: false,
                    isFeatured: false,
                    isSponsored: false,
                    isCloneable: false,
                    conversationActive: conversation.activeNow,
                    participantCount: conversation.participantCount,
                    topics: conversation.topics
                  }
                }}
                onClick={() => onConversationJoin?.(conversation.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Trending Creators Section */}
      {trendingCreators.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              Trending Creators in {feedCategory === 'all' ? 'All Channels' : feedCategory.replace('-', ' ')}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {trendingCreators.map((creator) => (
              <CreatorCard
                key={creator.id}
                creator={creator}
                onClick={() => onCreatorClick(creator.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Sort Mode Indicator */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-cyan-500" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {sortMode === 'taste_ranked' && 'AI Taste Ranked'}
            {sortMode === 'trending' && 'Trending Now'}
            {sortMode === 'newest' && 'Latest Posts'}
            {sortMode === 'peer_picks' && 'Peer Recommendations'}
          </span>
        </div>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {feedCategory === 'all' ? 'All Channels' : feedCategory.replace('-', ' ')} • {content.length} posts
        </span>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading content...</p>
        </div>
      )}

      {/* Content Grid - Type-Specific Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {!isLoading && content.length === 0 && (
          <div className="col-span-full text-center py-12">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No content yet</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Be the first to share in the {feedCategory} feed!
            </p>
          </div>
        )}

        {content.map((item, index) => {
          const CardComponent = getCardComponent(item.type);
          return (
            <div key={item.id} className="animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
              <CardComponent item={item} onClick={() => onContentClick(item)} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Stat Card Component
const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
      {icon}
      <span className="text-xs font-medium uppercase">{label}</span>
    </div>
    <div className="text-2xl font-bold text-gray-900 dark:text-white">{value}</div>
  </div>
);

// Creator Card Component
const CreatorCard: React.FC<{ creator: TrendingCreator; onClick: () => void }> = ({ creator, onClick }) => (
  <button
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all text-left group"
  >
    <div className="flex items-center gap-3 mb-3">
      <img
        src={creator.avatar}
        alt={creator.name}
        className="w-12 h-12 rounded-full object-cover ring-2 ring-yellow-400"
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900 dark:text-white truncate group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
          {creator.name}
        </h3>
        <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
          <Crown className="w-4 h-4 text-yellow-500" />
          <span>Rank {creator.tasteRank}</span>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2 text-sm">
      <TrendingUp className="w-4 h-4 text-green-500" />
      <span className="text-gray-600 dark:text-gray-300">
        +{formatNumber(creator.followersGained)} this week
      </span>
    </div>
  </button>
);

const formatNumber = (num: number): string => {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
};

// Generate mock content for each category
function generateMockContent(category: string): FeedContentItem[] {
  const contentTemplates = generateContentTemplatesByCategory(category);
  const contentTypes: FeedContentItem['type'][] = ['folder', 'pov', 'highlight', 'shoppable', 'conversation', 'review', 'clone'];

  return contentTemplates.map((template, index) => ({
    id: `${category}_${index}`,
    type: contentTypes[index % contentTypes.length],
    title: template.title,
    description: template.description,
    creator: {
      id: `creator_${index}`,
      name: ['Emma Chen', 'Sofia Martinez', 'Jordan Lee', 'Maya Rodriguez', 'Alex Kim'][index % 5],
      avatar: [
        'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
        'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
        'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
        'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
        'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=200'
      ][index % 5],
      isVerified: index % 2 === 0,
      tasteRank: 600 + Math.floor(Math.random() * 400)
    },
    media: {
      type: 'video' as const, // FinePOSEY is video-only
      url: [
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4'
      ][index % 5],
      thumbnailUrl: template.imageUrl,
      duration: 15 + Math.floor(Math.random() * 60), // 15-75 seconds
      itemCount: 1 + Math.floor(index / 3) // Video clip count in folders
    },
    engagement: {
      views: 10000 + Math.floor(Math.random() * 50000),
      likes: 1000 + Math.floor(Math.random() * 5000),
      comments: 50 + Math.floor(Math.random() * 500),
      clones: 20 + Math.floor(Math.random() * 200),
      saves: 100 + Math.floor(Math.random() * 1000),
      shares: 50 + Math.floor(Math.random() * 300)
    },
    commerce: {
      productCount: 3 + Math.floor(Math.random() * 12),
      priceRange: { min: 20 + index * 10, max: 150 + index * 50 },
      hasAffiliate: true,
      revenue: 500 + Math.random() * 3000
    },
    metadata: {
      location: ['Los Angeles, CA', 'New York, NY', 'London, UK', 'Tokyo, Japan', 'Paris, France'][index % 5],
      timestamp: ['2h ago', '5h ago', '1d ago', '3d ago', '1w ago'][index % 5],
      isTrending: index === 0 || index === 2,
      isFeatured: index === 1,
      isSponsored: false,
      cloneType: ['product', 'outfit', 'service', 'experience', 'resale', 'affiliate', 'guide'][index % 7] as any,
      cloneCount: 20 + Math.floor(Math.random() * 150),
      isCloneable: true,
      conversationActive: index % 4 === 0,
      participantCount: index % 4 === 0 ? 45 + Math.floor(Math.random() * 100) : undefined,
      topics: index % 4 === 0 ? ['Discussion', 'Tips', 'Q&A'] : undefined
    }
  }));
}

function generateContentTemplatesByCategory(category: string) {
  const templates: Record<string, any[]> = {
    all: [
      { title: 'Top Picks Across All Channels', description: 'Curated best content from every category', imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'This Week\'s Most Saved', description: 'What everyone is bookmarking right now', imageUrl: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Creator Spotlights', description: 'Rising stars across all categories', imageUrl: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Global Trending Moments', description: 'What\'s hot around the world', imageUrl: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Weekend Vibes Collection', description: 'Perfect content for your leisure time', imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Community Favorites', description: 'Most loved by the POSEY community', imageUrl: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'New Creator Showcase', description: 'Fresh voices to discover', imageUrl: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800' }
    ],
    fashion: [
      { title: 'Summer Capsule Wardrobe 2025', description: '15 essential pieces for effortless style', imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Vintage Market Finds', description: 'Best thrift scores this month', imageUrl: 'https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Sneaker Collection Tour', description: 'My top 10 sneakers and styling tips', imageUrl: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Minimalist Style Guide', description: 'Less is more: building a timeless wardrobe', imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Designer Dupes Under $50', description: 'High fashion looks on a budget', imageUrl: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Streetwear Essentials 2025', description: 'Urban style staples you need', imageUrl: 'https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Sustainable Fashion Brands', description: 'Eco-friendly style choices', imageUrl: 'https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=800' }
    ],
    travel: [
      { title: 'Hidden Gems in Tokyo', description: 'Off-the-beaten-path neighborhoods and cafes', imageUrl: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Bali Villa Experience', description: 'Week in a private infinity pool paradise', imageUrl: 'https://images.pexels.com/photos/1320686/pexels-photo-1320686.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Solo Travel Safety Guide', description: 'Essential tips for traveling alone', imageUrl: 'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800' }
    ],
    food: [
      { title: 'Sourdough Starter Journey', description: 'From zero to perfect loaf in 30 days', imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Michelin-Star at Home', description: 'Recreating fine dining in your kitchen', imageUrl: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Weekend Meal Prep Ideas', description: '5 meals in 2 hours', imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800' }
    ],
    beauty: [
      { title: 'Glass Skin Routine 2025', description: 'Korean skincare that actually works', imageUrl: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'No-Makeup Makeup Tutorial', description: 'Natural look in 10 minutes', imageUrl: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Affordable Dupe Testing', description: 'High-end vs drugstore comparison', imageUrl: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800' }
    ],
    'home-decor': [
      { title: 'Living Room Transformation', description: 'Budget-friendly makeover under $500', imageUrl: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Plant Parent Essentials', description: '20+ indoor plants and care tips', imageUrl: 'https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Small Space Organization', description: 'Maximizing tiny apartments', imageUrl: 'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=800' }
    ],
    tech: [
      { title: 'AI Productivity Tools 2025', description: 'Apps that actually save time', imageUrl: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Smart Home Setup Guide', description: 'Building the perfect connected home', imageUrl: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Gadget Unboxing & Review', description: 'Latest tech worth your money', imageUrl: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800' }
    ],
    sports: [
      { title: 'Marathon Training Plan', description: 'Zero to 26.2 miles in 6 months', imageUrl: 'https://images.pexels.com/photos/2803158/pexels-photo-2803158.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Hiking Gear Essentials', description: 'What to pack for any trail', imageUrl: 'https://images.pexels.com/photos/2803158/pexels-photo-2803158.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Home Workout Routine', description: 'No equipment needed', imageUrl: 'https://images.pexels.com/photos/1080882/pexels-photo-1080882.jpeg?auto=compress&cs=tinysrgb&w=800' }
    ],
    education: [
      { title: 'Learn Coding in 30 Days', description: 'Complete bootcamp journey', imageUrl: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Public Speaking Mastery', description: 'From fear to confidence', imageUrl: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Language Learning Hacks', description: 'Fluent in 6 months', imageUrl: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800' }
    ],
    sustainable: [
      { title: 'Zero Waste Living Guide', description: 'One year without plastic', imageUrl: 'https://images.pexels.com/photos/3850512/pexels-photo-3850512.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Thrift Flip Challenge', description: 'Transforming secondhand finds', imageUrl: 'https://images.pexels.com/photos/3850512/pexels-photo-3850512.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Urban Gardening Tips', description: 'Growing food in small spaces', imageUrl: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=800' }
    ]
  };

  return templates[category] || templates.all;
}

// Helper to get the right card component for content type
// All feeds now use video cards (FinePOSEY is a strict video platform)
function getCardComponent(type: FeedContentItem['type']) {
  switch (type) {
    case 'folder':
      return VerticalFolderCard;
    case 'pov':
      return VerticalPOVCard;
    case 'highlight':
      return VerticalHighlightCard;
    case 'shoppable':
      return VerticalShoppableCard;
    case 'conversation':
      return VerticalConversationCard;
    case 'review':
      return VerticalReviewCard;
    case 'clone':
      return VerticalCloneCard;
    case 'event':
      return VerticalHighlightCard;
    case 'recipe':
      return VerticalShoppableCard;
    case 'travel':
      return VerticalPOVCard;
    case 'wellness':
      return VerticalReviewCard;
    case 'media':
      return VerticalPOVCard;
    case 'local':
      return VerticalShoppableCard;
    case 'challenge':
      return VerticalCloneCard;
    case 'transformation':
      return VerticalHighlightCard;
    case 'collab':
      return VerticalConversationCard;
    case 'cultural':
      return VerticalPOVCard;
    default:
      return VerticalFolderCard;
  }
}

export default TasteFeedContentEnhanced;
