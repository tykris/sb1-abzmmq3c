import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { ArrowLeft, Sparkles, TrendingUp, Clock, Users, Folder, ExternalLink, CheckCircle } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { SearchHeader } from '../components/SearchHeader';
import { CulturalMomentBanner } from '../components/CulturalMomentBanner';
import TrendingCreatorsSidebar from '../components/TrendingCreatorsSidebar';
import LiveConversationsSection from '../components/LiveConversationsSection';
import CoShoppingPrompt from '../components/CoShoppingPrompt';
import UpcomingEventsWidget from '../components/UpcomingEventsWidget';
import { WalletEarningsWidget } from '../components/WalletEarningsWidget';
import { RecommendationEngine } from '../services/recommendationEngine';
import { useAppContext } from '../context/AppContext';
import {
  VerticalPOVCard,
  VerticalShoppableCard,
  VerticalFolderCard,
  VerticalHighlightCard
} from '../components/VerticalFeedCardsEnhanced';
import type { FeedContentItem } from '../components/TasteFeedContentEnhanced';

const HighlightFolderViewer = lazy(() => import('../components/HighlightFolderViewer').then(m => ({ default: m.HighlightFolderViewer })));

interface PersonalTasteFeedPageProps {
  onBack?: () => void;
  onPageChange?: (page: string) => void;
}

const FOLDERS = [
  { id: 'folder1', title: 'Spring 2024 Collection', slug: 'spring-2024', desc: 'My curated spring looks and style inspiration', highlightCount: 5 },
  { id: 'folder2', title: 'Sustainable Fashion Journey', slug: 'sustainable-fashion', desc: 'Eco-conscious brands and ethical style choices', highlightCount: 5 },
  { id: 'folder3', title: 'Tokyo Street Style', slug: 'tokyo-street', desc: 'Urban fashion from my Tokyo trip', highlightCount: 5 }
];

const generatePersonalizedContent = (): FeedContentItem[] => {
  const personalizedTemplates = [
    { title: 'Minimalist Capsule Wardrobe', desc: '10 pieces, endless combinations', img: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 0 },
    { title: 'Vintage Denim Guide', desc: 'How to style vintage finds', img: 'https://images.pexels.com/photos/1631677/pexels-photo-1631677.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 0 },
    { title: 'Spring Color Palette', desc: 'Pastels and earth tones', img: 'https://images.pexels.com/photos/1545590/pexels-photo-1545590.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 0 },
    { title: 'Linen Summer Essentials', desc: 'Breathable and elegant', img: 'https://images.pexels.com/photos/1353368/pexels-photo-1353368.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 0 },
    { title: 'Statement Accessories', desc: 'Elevate any outfit', img: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 0 },
    { title: 'Eco-Friendly Brands I Love', desc: 'Sustainable fashion favorites', img: 'https://images.pexels.com/photos/4066041/pexels-photo-4066041.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 1 },
    { title: 'Thrift Flipping Tutorial', desc: 'Transform secondhand finds', img: 'https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 1 },
    { title: 'Organic Cotton Collection', desc: 'Comfort meets consciousness', img: 'https://images.pexels.com/photos/8148579/pexels-photo-8148579.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 1 },
    { title: 'Zero Waste Fashion Tips', desc: 'Reduce, reuse, restyle', img: 'https://images.pexels.com/photos/6069956/pexels-photo-6069956.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 1 },
    { title: 'Ethical Jewelry Guide', desc: 'Conscious accessories', img: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 1 },
    { title: 'Harajuku Fashion Walk', desc: 'Colorful street style', img: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 2 },
    { title: 'Shibuya Crossing Outfits', desc: 'Urban Tokyo vibes', img: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 2 },
    { title: 'Kimono Modern Styling', desc: 'Traditional meets contemporary', img: 'https://images.pexels.com/photos/4666748/pexels-photo-4666748.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 2 },
    { title: 'Tokyo Vintage Shops Tour', desc: 'Best thrift spots', img: 'https://images.pexels.com/photos/2253879/pexels-photo-2253879.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 2 },
    { title: 'Japanese Streetwear Brands', desc: 'Local designers to know', img: 'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg?auto=compress&cs=tinysrgb&w=800', folder: 2 },
  ];

  const contentTypes = ['pov', 'shoppable', 'highlight', 'folder'];
  const aiScores = [9.5, 9.2, 8.8, 8.7, 8.5, 8.3, 8.1, 7.9, 7.8, 7.6, 7.4, 7.2, 7.0, 6.8, 6.5];

  return personalizedTemplates.map((template, index) => ({
    id: `highlight-${index + 1}`,
    type: contentTypes[index % 4] as any,
    title: template.title,
    description: template.desc,
    creator: {
      id: 'creator1',
      name: 'Alex Martinez',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
      isVerified: true,
      tasteRank: 9.2
    },
    media: {
      type: index % 4 === 1 ? 'video' : 'image',
      thumbnailUrl: template.img,
      duration: index % 4 === 1 ? 45 : undefined,
      itemCount: index % 4 === 0 ? 8 : undefined
    },
    engagement: {
      views: 12000 + (index * 3000),
      likes: 2500 + (index * 400),
      comments: 180 + (index * 25),
      clones: 89 + (index * 15),
      saves: 450 + (index * 50),
      shares: 120 + (index * 12)
    },
    metadata: {
      timestamp: index < 3 ? '2h ago' : index < 7 ? '1d ago' : '3d ago',
      isTrending: index < 5,
      isFeatured: index < 3,
      isSponsored: false,
      isCloneable: true,
      aiRankingScore: aiScores[index],
      folderData: FOLDERS[template.folder]
    }
  }));
};

export const PersonalTasteFeedPage: React.FC<PersonalTasteFeedPageProps> = ({
  onBack,
  onPageChange
}) => {
  const [sortMode, setSortMode] = useState<'ai_ranked' | 'trending' | 'newest' | 'popular'>('ai_ranked');
  const [visibleCount, setVisibleCount] = useState(5);
  const [aiContent, setAiContent] = useState<FeedContentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedFolder, setSelectedFolder] = useState<any>(null);
  const [selectedPOVChain, setSelectedPOVChain] = useState<any>(null);
  const [showHighlightFolderViewer, setShowHighlightFolderViewer] = useState(false);
  const { state } = useAppContext();

  // Load AI recommendations on mount
  useEffect(() => {
    const loadAIContent = async () => {
      setIsLoading(true);
      try {
        const userId = state?.user?.id || 'demo-user';
        const recommendations = await RecommendationEngine.getRecommendations(userId, 20);

        // Transform to FeedContentItem format
        const transformedContent: FeedContentItem[] = recommendations.map((item: any, index: number) => ({
          id: item.id,
          type: (item.content_type === 'highlight' ? 'highlight' : item.content_type === 'pov' ? 'pov' : 'folder') as any,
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
            type: 'video' as const,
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
          metadata: {
            location: item.location,
            timestamp: formatTimestamp(item.created_at),
            isTrending: item.is_trending || false,
            isFeatured: item.is_featured || false,
            isSponsored: false,
            isCloneable: true
          }
        }));

        setAiContent(transformedContent);
      } catch (error) {
        console.error('Error loading AI content:', error);
        // Fallback to mock data
        setAiContent(generatePersonalizedContent());
      } finally {
        setIsLoading(false);
      }
    };

    loadAIContent();
  }, [state]);

  const personalContent = aiContent.length > 0 ? aiContent : generatePersonalizedContent();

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

  const handleHighlightClick = (item: FeedContentItem) => {
    // FinePOSEY: Open HighlightFolderViewer for ALL content types
    const folder = {
      id: item.metadata?.folderData?.id || `folder-${item.id}`,
      title: item.metadata?.folderData?.title || item.title,
      description: item.description,
      creatorId: item.creator.id,
      creatorName: item.creator.name,
      creatorAvatar: item.creator.avatar,
      highlightCount: item.metadata?.folderData?.highlightCount || 1,
      totalViews: item.engagement.views,
      isPublic: true,
      createdAt: new Date().toISOString()
    };

    const povChain = {
      id: `pov-chain-${item.id}`,
      folderId: folder.id,
      nodes: [{
        id: item.id,
        title: item.title,
        description: item.description,
        videoUrl: item.media.url || item.media.thumbnailUrl,
        thumbnailUrl: item.media.thumbnailUrl,
        duration: item.media.duration || 30,
        order: 0,
        products: [],
        locationData: item.metadata?.location ? {
          city: item.metadata.location,
          coordinates: { lat: 0, lng: 0 }
        } : undefined
      }]
    };

    setSelectedFolder(folder);
    setSelectedPOVChain(povChain);
    setShowHighlightFolderViewer(true);
  };

  const handleFolderClick = (folderId: string, folderTitle: string) => {
    console.log('View full folder:', folderId, folderTitle);
  };

  const handleClone = (contentId: string) => {
    console.log('Clone clicked:', contentId);
  };

  const sortedContent = useMemo(() => {
    const sorted = [...personalContent].sort((a, b) => {
      switch (sortMode) {
        case 'trending':
          return (b.engagement.views || 0) - (a.engagement.views || 0);
        case 'newest':
          return 0;
        case 'popular':
          return (b.engagement.likes || 0) - (a.engagement.likes || 0);
        case 'ai_ranked':
        default:
          return (b.metadata.aiRankingScore || 0) - (a.metadata.aiRankingScore || 0);
      }
    });
    return sorted.slice(0, visibleCount);
  }, [personalContent, sortMode, visibleCount]);

  const hasMore = visibleCount < personalContent.length;

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 5, personalContent.length));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <SearchHeader onResultClick={() => {}} onPageChange={onPageChange} />

      <div className="max-w-4xl mx-auto px-4 pt-24 pb-32">

        {/* Profile Header */}
        <div className="premium-card p-6 mb-8">
          <div className="flex items-start gap-6">
            <div className="w-32 h-32 rounded-full overflow-hidden shadow-xl">
              <img
                src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200"
                alt="Alex Martinez"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Alex Martinez</h1>
                <CheckCircle className="w-6 h-6 text-blue-500" />
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Fashion curator & style innovator. Powered by Taste AI™</p>
              <div className="flex gap-6 text-sm">
                <div>
                  <span className="font-bold text-gray-900 dark:text-white">15</span>
                  <span className="text-gray-600 dark:text-gray-400 ml-1">Highlights</span>
                </div>
                <div>
                  <span className="font-bold text-gray-900 dark:text-white">3</span>
                  <span className="text-gray-600 dark:text-gray-400 ml-1">Folders</span>
                </div>
                <div>
                  <span className="font-bold text-gray-900 dark:text-white">9.2</span>
                  <span className="text-gray-600 dark:text-gray-400 ml-1">Taste Score</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => onPageChange?.('taste-lab')}
              className="px-6 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-colors"
            >
              Refine
            </button>
          </div>
        </div>

        {/* Cultural Moment Banner */}
        <div className="mb-8">
          <CulturalMomentBanner
            onExplore={(momentId) => {
              console.log('Explore cultural moment:', momentId);
              onPageChange?.('feeds');
            }}
          />
        </div>

        {/* Seasonal Hub Quick Access */}
        <div className="mb-8">
          <button
            onClick={() => onPageChange?.('seasonal-hub')}
            className="w-full bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 text-white px-6 py-6 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Sparkles className="w-7 h-7" />
                <div className="text-left">
                  <div className="font-bold text-xl">Plan Your Next Experience</div>
                  <div className="text-sm text-white/90">Use Seasonal Hub™ for vacations, events & more</div>
                </div>
              </div>
              <ExternalLink className="w-6 h-6" />
            </div>
          </button>
        </div>

        {/* Sort Tabs */}
        <div className="premium-card p-2 flex gap-2 overflow-x-auto mb-8 scrollbar-hide">
          {[
            { id: 'ai_ranked', label: 'For You', icon: Sparkles },
            { id: 'trending', label: 'Trending', icon: TrendingUp },
            { id: 'newest', label: 'Latest', icon: Clock },
            { id: 'popular', label: 'Popular', icon: Users }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = sortMode === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSortMode(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                    : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Wallet Earnings Widget */}
        <div className="mb-8">
          <WalletEarningsWidget onNavigate={onPageChange || (() => {})} variant="compact" />
        </div>

        {/* Upcoming Events Widget */}
        <div className="mb-8">
          <UpcomingEventsWidget onNavigate={onPageChange} maxEvents={3} />
        </div>

        {/* Trending Creators Sidebar */}
        <div className="mb-8">
          <TrendingCreatorsSidebar feedId="personal" />
        </div>

        {/* Live Conversations Section */}
        <div className="mb-8">
          <LiveConversationsSection feedId="personal" />
        </div>

        {/* Co-Shopping Prompt */}
        <div className="mb-8">
          <CoShoppingPrompt feedId="personal" />
        </div>

        {/* Highlights Feed */}
        <div className="space-y-6">
          {sortedContent.map((item, index) => {
            const CardComponent =
              item.type === 'shoppable' ? VerticalShoppableCard :
              item.type === 'folder' ? VerticalFolderCard :
              item.type === 'highlight' ? VerticalHighlightCard :
              VerticalPOVCard;

            const folderData = item.metadata.folderData as any;

            return (
              <div key={item.id} className="space-y-3">
                <CardComponent
                  item={item}
                  onClick={() => handleHighlightClick(item)}
                />

                {/* Folder CTA - This is the key feature! */}
                {folderData && (
                  <button
                    onClick={() => handleFolderClick(folderData.id, folderData.title)}
                    className="w-full flex items-center justify-between px-6 py-4 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-xl hover:shadow-lg transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                        <Folder className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-left">
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">From folder:</p>
                        <p className="font-bold text-gray-900 dark:text-white">{folderData.title}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{folderData.highlightCount} highlights</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 group-hover:gap-3 transition-all">
                      <span className="text-sm font-bold">View Full Folder</span>
                      <ExternalLink className="w-5 h-5" />
                    </div>
                  </button>
                )}

                {/* AI Ranking Badge */}
                {item.metadata.aiRankingScore && item.metadata.aiRankingScore > 8.5 && (
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-purple-500" />
                    <span className="text-gray-600 dark:text-gray-400">
                      AI Score: <span className="font-bold text-purple-600">{item.metadata.aiRankingScore}</span>
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Load More */}
        {hasMore && (
          <div className="mt-8 text-center">
            <button
              onClick={loadMore}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
            >
              Load More Highlights
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Showing {sortedContent.length} of {personalContent.length} highlights
        </div>
      </div>

      <Navigation currentPage="profile" onPageChange={onPageChange || (() => {})} />

      {showHighlightFolderViewer && selectedFolder && selectedPOVChain && (
        <div className="fixed inset-0 z-50">
          <Suspense fallback={<div className="flex items-center justify-center h-screen bg-black"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div></div>}>
            <HighlightFolderViewer
              folder={selectedFolder}
              povChain={selectedPOVChain}
              onClose={() => setShowHighlightFolderViewer(false)}
            />
          </Suspense>
        </div>
      )}
    </div>
  );
};
