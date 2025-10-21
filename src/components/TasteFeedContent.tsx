import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, Share2, ShoppingBag, Clock, MapPin, TrendingUp, Users, Bookmark } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useInteractions } from '../hooks/useInteractions';
import { useInteractionTracker } from '../hooks/useInteractionTracker';

export interface FeedContentItem {
  id: string;
  type: 'folder' | 'pov' | 'highlight';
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
  };
  commerce: {
    productCount: number;
    priceRange: { min: number; max: number };
    hasAffiliate: boolean;
  };
  metadata: {
    location?: string;
    timestamp: string;
    isTrending: boolean;
    isFeatured: boolean;
    isSponsored: boolean;
    cloneType?: 'product' | 'outfit' | 'service' | 'experience' | 'resale' | 'affiliate' | 'guide';
    cloneCount?: number;
    isCloneable: boolean;
  };
}

export interface TrendingCreator {
  id: string;
  name: string;
  avatar: string;
  tasteRank: number;
  followersGained: number;
}

export interface LiveConversation {
  id: string;
  title: string;
  participantCount: number;
  topics: string[];
}

interface TasteFeedContentProps {
  feedCategory: string;
  sortMode: 'taste_ranked' | 'trending' | 'newest' | 'peer_picks';
  onContentClick: (item: FeedContentItem) => void;
  onCreatorClick: (creatorId: string) => void;
  onConversationJoin?: (conversationId: string) => void;
  onCulturalMomentClick?: (moment: any) => void;
  showCulturalMoments?: boolean;
  showTasteAI?: boolean;
}

const TasteFeedContent: React.FC<TasteFeedContentProps> = ({
  feedCategory,
  sortMode,
  onContentClick,
  onCreatorClick,
  showCulturalMoments = false,
  showTasteAI = false
}) => {
  const [content, setContent] = useState<FeedContentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadContent();
  }, [feedCategory, sortMode]);

  const loadContent = async () => {
    setIsLoading(true);
    try {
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

      const { data, error } = await query.limit(20);

      if (error) throw error;

      // Transform database data to FeedContentItem format
      const transformedContent: FeedContentItem[] = (data || []).map(item => ({
        id: item.id,
        type: item.content_type as 'folder' | 'pov' | 'highlight',
        title: item.title,
        description: item.description || '',
        creator: {
          id: item.creator_id,
          name: item.creator_name,
          avatar: item.creator_avatar || '',
          isVerified: item.creator_verified || false,
          tasteRank: item.taste_rank || 500
        },
        media: {
          type: item.media_type as 'image' | 'video' | 'carousel',
          thumbnailUrl: item.media_url || '',
          duration: 0,
          itemCount: 0
        },
        engagement: {
          views: item.views || 0,
          likes: item.likes || 0,
          comments: item.comments || 0,
          clones: item.clones || 0,
          saves: item.saves || 0
        },
        commerce: {
          productCount: item.product_count || 0,
          priceRange: { min: 0, max: 0 },
          hasAffiliate: item.has_affiliate || false
        },
        metadata: {
          location: item.location,
          timestamp: formatTimestamp(item.created_at),
          isTrending: item.is_trending || false,
          isFeatured: item.is_featured || false,
          isSponsored: false,
          cloneType: undefined,
          cloneCount: 0,
          isCloneable: true
        }
      }));

      setContent(transformedContent);
    } catch (error) {
      console.error('Error loading taste feed content:', error);
      setContent([]);
    } finally {
      setIsLoading(false);
    }
  };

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

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Sort Mode Indicator */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-cyan-500" />
          <span className="text-sm font-medium text-gray-700">
            {sortMode === 'taste_ranked' && 'AI Taste Ranked'}
            {sortMode === 'trending' && 'Trending Now'}
            {sortMode === 'newest' && 'Latest Posts'}
            {sortMode === 'peer_picks' && 'Peer Recommendations'}
          </span>
        </div>
        <span className="text-sm text-gray-500">{feedCategory} feed • {content.length} posts</span>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="col-span-full text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading {feedCategory} content...</p>
        </div>
      )}

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {!isLoading && content.length === 0 && (
          <div className="col-span-full text-center py-12">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No content yet</h3>
            <p className="text-gray-600">
              Be the first to share in the {feedCategory} feed!
            </p>
          </div>
        )}

        {content.map((item) => (
          <ContentCard
            key={item.id}
            item={item}
            onClick={() => onContentClick(item)}
            onCreatorClick={() => onCreatorClick(item.creator.id)}
          />
        ))}
      </div>
    </div>
  );
};

// Separate ContentCard component with database interactions
interface ContentCardProps {
  item: FeedContentItem;
  onClick: () => void;
  onCreatorClick: () => void;
}

const ContentCard: React.FC<ContentCardProps> = ({ item, onClick, onCreatorClick }) => {
  const interactions = useInteractions(item.id, item.type);
  const { trackLike, trackSave, trackShare, trackInteraction } = useInteractionTracker();
  const [showSharePopup, setShowSharePopup] = useState(false);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await interactions.toggleLike();
    trackLike(item.id, item.type, { title: item.title });
  };

  const handleSave = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await interactions.toggleSave({
      title: item.title,
      description: item.description,
      thumbnailUrl: item.media.thumbnailUrl,
      creator: item.creator,
      engagement: item.engagement
    });
    trackSave(item.id, item.type, { title: item.title });
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await interactions.recordShare('internal');
    trackShare(item.id, item.type, 'share_popup');
    setShowSharePopup(true);
  };

  const handleCreatorClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onCreatorClick();
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
    >
      {/* Media */}
      <div className="relative aspect-[4/5] bg-gray-100">
        <img
          src={item.media.thumbnailUrl}
          alt={item.title}
          className="w-full h-full object-cover"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {item.metadata.isTrending && (
            <span className="px-2 py-1 bg-red-500 text-white text-xs font-medium rounded-full flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              Trending
            </span>
          )}
          {item.metadata.isSponsored && (
            <span className="px-2 py-1 bg-blue-500 text-white text-xs font-medium rounded-full">
              Sponsored
            </span>
          )}
        </div>

        {/* Media Type Indicator */}
        <div className="absolute top-3 right-3">
          {item.media.type === 'video' && item.media.duration && (
            <div className="px-2 py-1 bg-black/70 text-white text-xs font-medium rounded-full flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {Math.floor(item.media.duration / 60)}:{String(item.media.duration % 60).padStart(2, '0')}
            </div>
          )}
          {item.media.type === 'carousel' && (
            <div className="px-2 py-1 bg-black/70 text-white text-xs font-medium rounded-full">
              1/{item.media.itemCount}
            </div>
          )}
        </div>

        {/* Commerce Indicator */}
        {item.commerce.productCount > 0 && (
          <div className="absolute bottom-3 right-3">
            <div className="px-2 py-1 bg-white/95 rounded-full flex items-center gap-1 shadow-lg">
              <ShoppingBag className="w-3 h-3 text-green-600" />
              <span className="text-xs font-medium text-gray-900">{item.commerce.productCount}</span>
            </div>
          </div>
        )}

        {/* Interaction Buttons Overlay */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            onClick={handleLike}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-transform"
          >
            <Heart
              className={`w-4 h-4 ${
                interactions.liked ? 'fill-red-500 text-red-500' : 'text-gray-700'
              }`}
              strokeWidth={2.5}
            />
          </button>
          <button
            onClick={handleSave}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-transform"
          >
            <Bookmark
              className={`w-4 h-4 ${
                interactions.saved ? 'fill-blue-500 text-blue-500' : 'text-gray-700'
              }`}
              strokeWidth={2.5}
            />
          </button>
        </div>
      </div>

      {/* Content Info */}
      <div className="p-4">
        {/* Creator */}
        <div
          className="flex items-center gap-2 mb-3 hover:opacity-80 transition-opacity"
          onClick={handleCreatorClick}
        >
          <img
            src={item.creator.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${item.creator.id}`}
            alt={item.creator.name}
            className="w-8 h-8 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-sm font-medium text-gray-900 truncate">
                {item.creator.name}
              </span>
              {item.creator.isVerified && (
                <span className="text-blue-500">✓</span>
              )}
            </div>
            <span className="text-xs text-gray-500">Rank {item.creator.tasteRank}</span>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
          {item.title}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {item.description}
        </p>

        {/* Location */}
        {item.metadata.location && (
          <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
            <MapPin className="w-3 h-3" />
            {item.metadata.location}
          </div>
        )}

        {/* Engagement */}
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center gap-3">
            <button onClick={handleLike} className="flex items-center gap-1 hover:text-red-500 transition-colors">
              <Heart className={`w-4 h-4 ${interactions.liked ? 'fill-red-500 text-red-500' : ''}`} />
              <span className="text-xs">{formatNumber(interactions.likeCount || item.engagement.likes)}</span>
            </button>
            <span className="flex items-center gap-1">
              <MessageCircle className="w-4 h-4" />
              <span className="text-xs">{formatNumber(interactions.commentCount || item.engagement.comments)}</span>
            </span>
            <button onClick={handleShare} className="flex items-center gap-1 hover:text-blue-500 transition-colors">
              <Share2 className="w-4 h-4" />
              <span className="text-xs">{formatNumber(interactions.shareCount || item.engagement.clones)}</span>
            </button>
          </div>
          <span className="text-xs text-gray-500">{item.metadata.timestamp}</span>
        </div>
      </div>
    </div>
  );
};

export default TasteFeedContent;
