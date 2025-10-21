import React, { useState, useCallback, useEffect, lazy, Suspense, useMemo } from 'react';
import { X, ChevronDown, Sparkles, ArrowRight, Brain } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { FloatingActionMenu } from '../components/FloatingActionMenu';
import { PullToRefresh } from '../components/PullToRefresh';
import { SwipeableCard } from '../components/SwipeableCard';
import { VideoUploadModal } from '../components/VideoUploadModal';
import { useFeedCache } from '../hooks/useFeedCache';
import {
  VerticalFolderCard,
  VerticalPOVCard,
  VerticalHighlightCard,
  VerticalShoppableCard,
  VerticalConversationCard,
  VerticalReviewCard,
  VerticalCloneCard
} from '../components/VerticalFeedCardsEnhanced';
// All content types now use video cards (FinePOSEY is a strict video platform)
import type { FeedContentItem } from '../components/TasteFeedContentEnhanced';
import { useInteractionTracker } from '../hooks/useInteractionTracker';
import { useAppContext } from '../context/AppContext';
import { useCollaborativePOV } from '../hooks/useCollaborativePOV';
import { RecommendationEngine } from '../services/recommendationEngine';
// Lazy load ALL heavy components for performance
const SmartPOVPrompts = lazy(() => import('../components/SmartPOVPrompts').then(m => ({ default: m.SmartPOVPrompts })));
const SearchHeader = lazy(() => import('../components/SearchHeader').then(m => ({ default: m.SearchHeader })));
const TasteRankHighlights = lazy(() => import('../components/TasteRankHighlights').then(m => ({ default: m.TasteRankHighlights })));
const POVIntelligenceWidget = lazy(() => import('../components/POVIntelligenceWidget').then(m => ({ default: m.POVIntelligenceWidget })));
const DailyRewards = lazy(() => import('../components/DailyRewards'));
const POVStories = lazy(() => import('../components/POVStories').then(m => ({ default: m.POVStories })));
const PeerPicks = lazy(() => import('../components/PeerPicks').then(m => ({ default: m.PeerPicks })));
const CloneCapsule = lazy(() => import('../components/CloneCapsule').then(m => ({ default: m.CloneCapsule })));
const TasteTrials = lazy(() => import('../components/TasteTrials').then(m => ({ default: m.TasteTrials })));
const TrendMapSnapshots = lazy(() => import('../components/TrendMapSnapshots').then(m => ({ default: m.TrendMapSnapshots })));
const WardrobeCapsules = lazy(() => import('../components/WardrobeCapsules').then(m => ({ default: m.WardrobeCapsules })));
const HighlightFolders = lazy(() => import('../components/HighlightFolders').then(m => ({ default: m.HighlightFolders })));
const PeerReviews = lazy(() => import('../components/PeerReviews').then(m => ({ default: m.PeerReviews })));
const Conversations = lazy(() => import('../components/Conversations').then(m => ({ default: m.Conversations })));
const CloneTreeHighlights = lazy(() => import('../components/CloneTreeHighlights').then(m => ({ default: m.CloneTreeHighlights })));
const BrandSpotlights = lazy(() => import('../components/BrandSpotlights').then(m => ({ default: m.BrandSpotlights })));
const TasteSearchSpotlight = lazy(() => import('../components/TasteSearchSpotlight').then(m => ({ default: m.TasteSearchSpotlight })));
const StyleNodeShowcase = lazy(() => import('../components/StyleNodeShowcase').then(m => ({ default: m.StyleNodeShowcase })));
const CulturalMomentBanner = lazy(() => import('../components/CulturalMomentBanner').then(m => ({ default: m.CulturalMomentBanner })));
const PostOfTheDayBanner = lazy(() => import('../components/PostOfTheDayBanner').then(m => ({ default: m.PostOfTheDayBanner })));
const SeasonalModulesCarousel = lazy(() => import('../components/SeasonalModulesCarousel').then(m => ({ default: m.SeasonalModulesCarousel })));
const CliqueCollabsCard = lazy(() => import('../components/CliqueCollabsCard').then(m => ({ default: m.CliqueCollabsCard })));
const TopClonersLeaderboard = lazy(() => import('../components/TopClonersLeaderboard').then(m => ({ default: m.TopClonersLeaderboard })));
const TasteLabCard = lazy(() => import('../components/TasteLabCard').then(m => ({ default: m.TasteLabCard })));
const TrendingCreatorsSidebar = lazy(() => import('../components/TrendingCreatorsSidebar'));
const LiveConversationsSection = lazy(() => import('../components/LiveConversationsSection'));
const CoShoppingPrompt = lazy(() => import('../components/CoShoppingPrompt'));
const UpcomingEventsWidget = lazy(() => import('../components/UpcomingEventsWidget').then(m => ({ default: m.default })));
const WalletEarningsWidget = lazy(() => import('../components/WalletEarningsWidget').then(m => ({ default: m.WalletEarningsWidget })));

// Lazy load heavy components
const StyleAssistant = lazy(() => import('../components/StyleAssistant').then(m => ({ default: m.StyleAssistant })));
const AIRecommendationEngine = lazy(() => import('../components/AIRecommendationEngine').then(m => ({ default: m.AIRecommendationEngine })));
const POVCreator = lazy(() => import('../components/POVCreator').then(m => ({ default: m.POVCreator })));
const POVCameraInterface = lazy(() => import('../components/POVCameraInterface').then(m => ({ default: m.POVCameraInterface })));
const POVPostEditor = lazy(() => import('../components/POVPostEditor').then(m => ({ default: m.POVPostEditor })));
const HighlightFolderViewer = lazy(() => import('../components/HighlightFolderViewer').then(m => ({ default: m.HighlightFolderViewer })));
const ImmersiveHighlightViewer = lazy(() => import('../components/ImmersiveHighlightViewer').then(m => ({ default: m.ImmersiveHighlightViewer })));
const POVMemoryPalace = lazy(() => import('../components/POVMemoryPalace').then(m => ({ default: m.POVMemoryPalace })));
const UserJourneySimulation = lazy(() => import('../components/UserJourneySimulation').then(m => ({ default: m.UserJourneySimulation })));

interface HomePageProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ currentPage, onPageChange }) => {
  const [showStyleAssistant, setShowStyleAssistant] = useState(false);
  const [showAIEngine, setShowAIEngine] = useState(false);
  const [showPOVCreator, setShowPOVCreator] = useState(false);
  const [shouldShowOnboardingReminder, setShouldShowOnboardingReminder] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [feedAnimationKey, setFeedAnimationKey] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollHint, setShowScrollHint] = useState(true);
  const [showPOVCamera, setShowPOVCamera] = useState(false);
  const [showVideoUpload, setShowVideoUpload] = useState(false);
  const [capturedPOVData, setCapturedPOVData] = useState(null);
  const [showPOVEditor, setShowPOVEditor] = useState(false);
  const [showHighlightFolderViewer, setShowHighlightFolderViewer] = useState(false);
  const [selectedHighlightFolder, setSelectedHighlightFolder] = useState(null);
  const [selectedPOVChain, setSelectedPOVChain] = useState(null);
  const [showImmersiveViewer, setShowImmersiveViewer] = useState(false);
  const [selectedSingleVideo, setSelectedSingleVideo] = useState(null);
  const [showMemoryPalace, setShowMemoryPalace] = useState(false);
  const [selectedMemoryPalace, setSelectedMemoryPalace] = useState(null);
  const [showLicenseDeliveryModal, setShowLicenseDeliveryModal] = useState(false);
  const [licenseDeliveryData, setLicenseDeliveryData] = useState(null);
  const [activeContentTab, setActiveContentTab] = useState('all');
  const { state, addCultureTokens } = useAppContext();
  const { povChains, highlightFolders } = useCollaborativePOV();

  // Initialize feed cache for Home feed
  const cache = useFeedCache<FeedContentItem[]>({
    maxMemoryEntries: 10,
    localStorageTTL: 30 * 60 * 1000,
    memoryCacheTTL: 15 * 60 * 1000,
    enablePrefetch: true
  });
  const [feedContent, setFeedContent] = useState<FeedContentItem[]>([]);
  const [isLoadingContent, setIsLoadingContent] = useState(true);
  const [visibleCount, setVisibleCount] = useState(5);
  const [showBelowFold, setShowBelowFold] = useState(false);

  // Load content from Supabase on mount
  useEffect(() => {
    loadHomeFeedContent();

    // Load below-the-fold components after 2 seconds to prioritize initial render
    const timer = setTimeout(() => {
      setShowBelowFold(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const loadHomeFeedContent = async () => {
    setIsLoadingContent(true);

    // Check cache first
    const cached = cache.get('home_feed');
    if (cached) {
      console.log('Using cached home feed content:', cached.length, 'items');
      setFeedContent(cached);
      setIsLoadingContent(false);
      return;
    }

    try {
      const { supabase } = await import('../lib/supabase');
      const userId = state?.user?.id || 'demo-user';

      let data;

      // Try AI Recommendation Engine
      try {
        data = await RecommendationEngine.getRecommendations(userId, 50);
        console.log('AI Recommendations loaded:', data?.length || 0, 'items');
      } catch (recError) {
        console.warn('AI Recommendations failed, using fallback:', recError);
        data = null;
      }

      // If no recommendations (new user or error), fallback to trending
      if (!data || data.length === 0) {
        console.log('Fetching fallback data from taste_feed_content...');
        const { data: fallbackData, error } = await supabase
          .from('taste_feed_content')
          .select('*')
          .order('taste_rank', { ascending: false })
          .limit(50);

        if (error) {
          console.error('Fallback query error:', error);
          throw error;
        }
        data = fallbackData || [];
        console.log('Fallback data loaded:', data.length, 'items');
      }

      const transformedContent: FeedContentItem[] = (data || []).map(item => {
        // Generate realistic product data for each content item
        const productCount = item.product_count || Math.floor(Math.random() * 3) + 1;
        const products = Array.from({ length: productCount }, (_, idx) => ({
          id: `product_${item.id}_${idx}`,
          name: ['Designer Dress', 'Leather Jacket', 'Silk Scarf', 'Vintage Handbag', 'Statement Earrings'][Math.floor(Math.random() * 5)],
          brand: ['Prada', 'Gucci', 'Dior', 'Chanel', 'Versace'][Math.floor(Math.random() * 5)],
          price: Math.floor(Math.random() * 500) + 100,
          currency: '$',
          imageUrl: item.thumbnail_url || 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
          affiliateLink: `https://example.com/product/${item.id}_${idx}`,
          isAvailable: true,
          cloneEnabled: true,
          culturalOrigin: ['Italian', 'French', 'Japanese', 'American'][Math.floor(Math.random() * 4)],
          productId: `prod_${item.id}_${idx}`
        }));

        return {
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
          commerce: productCount > 0 ? {
            productCount,
            priceRange: { min: 25, max: 299 },
            hasAffiliate: item.has_affiliate || true
          } : undefined,
          products,
          metadata: {
            location: item.location,
            timestamp: formatTimestamp(item.created_at),
            isTrending: item.is_trending || false,
            isFeatured: item.is_featured || false,
            isSponsored: false,
            isCloneable: true
          }
        };
      });

      console.log('Transformed content:', transformedContent.length, 'items');
      cache.set('home_feed', transformedContent);
      setFeedContent(transformedContent);
    } catch (error) {
      console.error('Error loading home feed:', error);
      setFeedContent([]);
    } finally {
      console.log('Setting isLoadingContent to false');
      setIsLoadingContent(false);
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

  const { trackInteraction } = useInteractionTracker();

  // Listen for user journey demo trigger
  useEffect(() => {
    const handleOpenHighlightFolder = (event: any) => {
      const { povChainId } = event.detail;
      handlePOVHandoff(povChainId);
    };

    window.addEventListener('openHighlightFolder', handleOpenHighlightFolder);

    return () => window.removeEventListener('openHighlightFolder', handleOpenHighlightFolder);
  }, []);
  const handlePOVHandoff = (povChainId: string) => {
    // Find the POV chain and highlight folder
    const povChain = povChains.find(chain => chain.id === povChainId);
    const folder = highlightFolders.find(f => f.povChainId === povChainId);
    
    if (povChain && folder) {
      setSelectedPOVChain(povChain);
      setSelectedHighlightFolder(folder);
      setShowHighlightFolderViewer(true);
    }
    trackInteraction('pov_handoff', 'folder', 'view', { povChainId });
  };

  const handleCloseLicenseDeliveryModal = () => {
    setShowLicenseDeliveryModal(false);
    setLicenseDeliveryData(null);
  };

  const handleCloseHighlightFolderViewer = () => {
    setShowHighlightFolderViewer(false);
    setSelectedHighlightFolder(null);
    setSelectedPOVChain(null);
  };

  const handleOpenMemoryPalace = (memoryPalaceId: string) => {
    // In production, this would fetch the actual memory palace data
    const mockMemoryPalace = {
      id: memoryPalaceId,
      title: 'Cultural Memory Palace',
      description: 'Immersive cultural experience',
      originalPOVId: 'pov_1',
      creatorId: 'demo-user',
      creatorName: 'Demo User',
      spatialLayout: [],
      culturalArtifacts: [],
      memoryAnchors: [],
      visitHistory: [],
      userContributions: [],
      evolutionTimeline: [],
      collaborativeSpaces: [],
      guestContributions: [],
      culturalDialogue: [],
      shoppableMemories: [],
      experienceBookings: [],
      culturalLicensing: [],
      aiNarrator: {
        narratorId: 'narrator_1',
        voiceProfile: 'cultural_elder',
        culturalBackground: 'Global cultural heritage',
        languageSupport: ['English'],
        narrativeStyle: 'storytelling',
        personalizedInsights: []
      },
      contextualLayers: [],
      culturalEducation: [],
      totalVisits: 0,
      averageStayTime: 0,
      returnVisitRate: 0,
      culturalImpactScore: 0,
      memoryRetentionScore: 0,
      createdAt: new Date(),
      lastUpdated: new Date(),
      isPublic: true,
      cliqueAccess: []
    };
    
    setSelectedMemoryPalace(mockMemoryPalace);
    setShowMemoryPalace(true);
    trackInteraction('memory_palace_open', 'folder', 'view', { memoryPalaceId });
  };

  const handleCloseMemoryPalace = () => {
    setShowMemoryPalace(false);
    setSelectedMemoryPalace(null);
  };

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    // Add haptic feedback simulation
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
    await new Promise(resolve => setTimeout(resolve, 1500));
    setFeedAnimationKey(prev => prev + 1);
    setIsRefreshing(false);
    trackInteraction('feed_refresh', 'folder', 'search', { source: 'pull_to_refresh' });
  }, [trackInteraction]);

  const handleContentTabChange = (tab: string) => {
    setActiveContentTab(tab);
    setFeedAnimationKey(prev => prev + 1);
    trackInteraction('content_tab_change', 'folder', 'filter_apply', { tab });
  };

  const handleSwipeRight = useCallback((contentId: string) => {
    trackInteraction(contentId, 'image', 'like', { source: 'swipe' });
    // Update AI recommendation profile
    const userId = state?.user?.id || 'demo-user';
    RecommendationEngine.updateTasteProfile(userId, contentId, 'like').catch(console.error);
  }, [trackInteraction, state]);

  const handleSwipeLeft = useCallback((contentId: string) => {
    trackInteraction(contentId, 'image', 'save', { source: 'swipe' });
    // Update AI recommendation profile
    const userId = state?.user?.id || 'demo-user';
    RecommendationEngine.updateTasteProfile(userId, contentId, 'save').catch(console.error);
  }, [trackInteraction, state]);

  const handleDoubleTap = useCallback((contentId: string) => {
    trackInteraction(contentId, 'image', 'like', { source: 'double_tap' });
    // Update AI recommendation profile
    const userId = state?.user?.id || 'demo-user';
    RecommendationEngine.updateTasteProfile(userId, contentId, 'like').catch(console.error);
  }, [trackInteraction, state]);

  const handleFacePin = () => {
    trackInteraction('face_pin', 'folder', 'try_on', { source: 'floating_menu' });
    onPageChange('face-pin');
  };

  const handleWardrobe = () => {
    trackInteraction('wardrobe_access', 'folder', 'view', { source: 'floating_menu' });
    onPageChange('storefronts');
  };

  const handleLoop = () => {
    trackInteraction('loop_feature', 'folder', 'view', { source: 'floating_menu' });
    onPageChange('loop');
  };

  const handleLOOPRank = () => {
    trackInteraction('looprank_feature', 'folder', 'view', { source: 'floating_menu' });
    onPageChange('loop');
  };

  const handlePersonalFeed = () => {
    trackInteraction('personal_feed', 'folder', 'view', { source: 'floating_menu' });
    onPageChange('personal-feed');
  };

  const handlePOVCamera = () => {
    setShowPOVCamera(true);
    trackInteraction('pov_camera_open', 'folder', 'view', { source: 'floating_menu' });
  };

  const handlePOVCaptured = (povData: any) => {
    setCapturedPOVData(povData);
    setShowPOVCamera(false);
    setShowPOVEditor(true);
    trackInteraction('pov_captured', 'folder', 'save', { source: 'pov_camera' });
  };

  const handlePOVPublished = (povData: any) => {
    console.log('POV Published:', povData);
    setShowPOVEditor(false);
    setCapturedPOVData(null);
    // In production, this would add the POV to the feed and refresh
    trackInteraction('pov_published', 'folder', 'save', { source: 'pov_editor' });
  };

  const handleCreateStory = () => {
    trackInteraction('story_create', 'folder', 'save', { source: 'story_bar' });
  };

  const handleCreatePOV = () => {
    trackInteraction('pov_create', 'folder', 'save', { source: 'pov_bar', mode: 'authentic_experience' });
    setShowPOVCreator(true);
  };

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    setIsScrolled(scrollTop > 20);
    if (scrollTop > 100 && showScrollHint) {
      setShowScrollHint(false);
    }
  }, [showScrollHint]);

  const handleResumeOnboarding = () => {
    onPageChange('onboarding');
    setShouldShowOnboardingReminder(false);
    trackInteraction('onboarding_resume', 'folder', 'view', { source: 'homepage_reminder' });
  };

  if (currentPage !== 'feed') return null;

  const handleSearchResult = (result: any) => {
    console.log('Search result clicked:', result);
    trackInteraction('global_search_result', result.type, 'view', { resultId: result.id });
  };

  // Helper function to get the right card component for content type
  // All content types use video cards (FinePOSEY is a strict video platform)
  const getCardComponent = (type: FeedContentItem['type']) => {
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
        return VerticalHighlightCard; // Events shown as highlight videos
      case 'recipe':
        return VerticalShoppableCard; // Recipes shown as shoppable videos
      case 'travel':
        return VerticalPOVCard; // Travel shown as POV videos
      case 'wellness':
        return VerticalReviewCard; // Wellness shown as review videos
      case 'media':
        return VerticalPOVCard; // Media shown as POV videos
      case 'local':
        return VerticalShoppableCard; // Local spots shown as shoppable videos
      case 'challenge':
        return VerticalCloneCard; // Challenges shown as clone videos
      case 'transformation':
        return VerticalHighlightCard; // Transformations shown as highlight videos
      case 'collab':
        return VerticalConversationCard; // Collabs shown as conversation videos
      case 'cultural':
        return VerticalPOVCard; // Cultural content shown as POV videos
      default:
        return VerticalFolderCard;
    }
  };

  // Handle content click - Route to correct viewer based on content type
  const handleContentClick = (item: FeedContentItem) => {
    console.log('🎯 CONTENT CLICKED:', item.title, item.type);
    trackInteraction(item.id, 'content', 'view', { type: item.type });

    // Check if this is a FOLDER (multiple videos) or SINGLE video
    const isFolder = item.type === 'folder' || (item.metadata.folderData?.highlightCount && item.metadata.folderData.highlightCount > 1);

    if (isFolder) {
      // FOLDER: Multiple videos - Open HighlightFolderViewer with swipeable videos
      console.log('📂 Opening FOLDER viewer for multiple videos');
      const folder = {
        id: item.metadata.folderData?.id || `folder-${item.id}`,
        name: item.metadata.folderData?.title || item.title,
        title: item.metadata.folderData?.title || item.title,
        description: item.description,
        coverImage: item.media.thumbnailUrl,
        creatorId: item.creator.id,
        creatorName: item.creator.name,
        creatorAvatar: item.creator.avatar,
        highlightCount: item.metadata.folderData?.highlightCount || 1,
        totalViews: item.engagement.views,
        isPublic: true,
        createdAt: new Date().toISOString(),
        povChainId: `pov-chain-${item.id}`
      };

      const povChain = {
        id: `pov-chain-${item.id}`,
        folderId: folder.id,
        culturalContext: {
          event: item.title,
          location: item.metadata.location || 'Unknown Location',
          culturalSignificance: item.description
        },
        povSegments: [{
          id: item.id,
          chainId: `pov-chain-${item.id}`,
          sequenceNumber: 0,
          creatorId: item.creator.id,
          creatorName: item.creator.name,
          creatorAvatar: item.creator.avatar,
          mediaType: 'video' as const,
          mediaUrl: item.media.url || item.media.thumbnailUrl,
          thumbnailUrl: item.media.thumbnailUrl,
          caption: item.description,
          duration: item.media.duration || 30,
          timestamp: new Date(),
          culturalElements: item.metadata.location ? [item.metadata.location] : [],
          shoppableItems: (item.products || []).map(product => ({
            id: product.id,
            productId: product.productId,
            name: product.name,
            brand: product.brand,
            price: product.price,
            currency: product.currency,
            imageUrl: product.imageUrl,
            affiliateLink: product.affiliateLink,
            isAvailable: product.isAvailable,
            cloneEnabled: product.cloneEnabled,
            culturalOrigin: product.culturalOrigin
          })),
          locationData: item.metadata.location ? {
            city: item.metadata.location,
            coordinates: { lat: 0, lng: 0 }
          } : undefined,
          tags: [],
          permissions: {
            canClone: true,
            canRemix: true,
            canLicense: true
          }
        }]
      };

      setSelectedHighlightFolder(folder);
      setSelectedPOVChain(povChain);
      setShowHighlightFolderViewer(true);
    } else {
      // SINGLE VIDEO: pov/highlight/shoppable - Open ImmersiveHighlightViewer with discovery
      console.log('🎬 Opening SINGLE VIDEO immersive viewer');
      setSelectedSingleVideo({
        videoUrl: item.media.url || item.media.thumbnailUrl,
        title: item.title,
        creatorName: item.creator.name,
        creatorAvatar: item.creator.avatar,
        creatorId: item.creator.id,
        products: (item.products || []).map(product => ({
          id: product.id,
          name: product.name,
          brand: product.brand,
          price: product.price,
          currency: product.currency,
          imageUrl: product.imageUrl,
          position: { x: 50, y: 50 },
          timestamp: 5,
          cloneCount: 0,
          peerHighlights: 0,
          averageRating: 4.5,
          culturalOrigin: product.culturalOrigin
        }))
      });
      setShowImmersiveViewer(true);
    }

    console.log('✅ Viewer state set to TRUE');
  };

  // TEST BUTTON: Force open viewer with test data
  const handleTestViewerOpen = () => {
    console.log('🧪 TEST BUTTON CLICKED - FORCING VIEWER OPEN');
    const testFolder = {
      id: 'test-folder',
      name: 'Test Folder',
      title: 'Test Video',
      description: 'Testing if viewer opens',
      coverImage: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
      creatorId: 'test',
      creatorName: 'Test User',
      creatorAvatar: 'https://ui-avatars.com/api/?name=Test',
      highlightCount: 1,
      totalViews: 100,
      isPublic: true,
      createdAt: new Date().toISOString(),
      povChainId: 'test-chain'
    };

    const testPOVChain = {
      id: 'test-chain',
      folderId: 'test-folder',
      culturalContext: {
        event: 'Test Event',
        location: 'Test Location',
        culturalSignificance: 'Testing viewer'
      },
      povSegments: [{
        id: 'test-segment',
        chainId: 'test-chain',
        sequenceNumber: 0,
        creatorId: 'test',
        creatorName: 'Test User',
        creatorAvatar: 'https://ui-avatars.com/api/?name=Test',
        mediaType: 'video' as const,
        mediaUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        thumbnailUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        caption: 'Test video',
        duration: 30,
        timestamp: new Date(),
        culturalElements: [],
        shoppableItems: [],
        tags: [],
        permissions: {
          canClone: true,
          canRemix: true,
          canLicense: true
        }
      }]
    };

    console.log('🧪 Setting test folder and chain');
    setSelectedHighlightFolder(testFolder);
    setSelectedPOVChain(testPOVChain);
    setShowHighlightFolderViewer(true);
    console.log('🧪 Test viewer state set - should render now');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* TEST BUTTON - REMOVE AFTER DEBUGGING */}
      <button
        onClick={handleTestViewerOpen}
        className="fixed top-24 right-4 z-[60] bg-red-600 text-white px-4 py-2 rounded-lg font-bold shadow-lg hover:bg-red-700 transition-colors"
        style={{ fontSize: '12px' }}
      >
        TEST VIEWER
      </button>

      {/* Search Header */}
      <SearchHeader onResultClick={handleSearchResult} onPageChange={onPageChange} />

      {/* Ambient Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gray-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20 gentle-pulse"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gray-100 rounded-full mix-blend-multiply filter blur-3xl opacity-15 gentle-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Scrollable Content Container */}
      <div className="h-screen overflow-y-auto pt-20" onScroll={handleScroll}>

        {/* Scroll Hint */}
        {showScrollHint && (
          <div className="fixed bottom-40 left-1/2 transform -translate-x-1/2 z-30 premium-float">
            <div className="glass-apple text-gray-900 px-6 py-4 rounded-apple-xl text-apple-body font-bold flex items-center space-x-3 shadow-tesla">
              <span>Scroll to explore</span>
              <ChevronDown className="w-5 h-5" />
            </div>
          </div>
        )}

        {/* Main Feed Content */}
        <PullToRefresh onRefresh={handleRefresh}>
          <div className="pb-32 relative z-10">
            <div className="max-w-2xl mx-auto px-0 sm:px-4 py-0 sm:py-8">
            {/* Onboarding Reminder */}
            {shouldShowOnboardingReminder && !state.user?.onboardingCompleted && (
              <div className="premium-card mb-8 border-2 border-purple-200/50 hover:border-purple-300/50 tesla-transition scale-in p-6 mx-4 sm:mx-0">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-5">
                    <div className="w-16 h-16 bg-purple-500 rounded-apple-3xl flex items-center justify-center shadow-tesla gentle-pulse">
                      <Sparkles className="w-9 h-9 text-white drop-shadow-lg" />
                    </div>
                    <div>
                      <h3 className="text-headline text-2xl text-gray-900">Complete Your Taste Profile</h3>
                      <p className="text-body-premium text-gray-600 mt-2">Get personalized recommendations by finishing your setup</p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleResumeOnboarding}
                  className="w-full bg-purple-600 text-white py-6 rounded-apple-2xl hover:bg-purple-700 tesla-transition font-bold shadow-tesla hover:shadow-premium hover-scale flex items-center justify-center space-x-4 relative overflow-hidden"
                >
                  <span className="relative z-10 text-headline text-xl">Continue Setup</span>
                  <ArrowRight className="w-6 h-6 relative z-10 drop-shadow-lg" />
                </button>
              </div>
            )}

            {/* AI Recommendations Button */}
            <div className="mb-8 px-4 sm:px-0">
              <button
                onClick={() => setShowAIEngine(true)}
                className="w-full flex items-center justify-center space-x-3 bg-blue-500 text-white px-6 py-4 rounded-apple-xl shadow-tesla hover:shadow-premium tesla-transition hover-scale"
              >
                <Brain className="w-6 h-6" />
                <span className="font-bold text-lg">AI Recommendations For You</span>
              </button>
            </div>

            {/* Seasonal Hub Banner */}
            <div className="mb-8 px-4 sm:px-0">
              <button
                onClick={() => onPageChange('seasonal-hub')}
                className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-6 py-6 rounded-apple-2xl shadow-tesla hover:shadow-premium tesla-transition hover-scale relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Sparkles className="w-7 h-7" />
                    <div className="text-left">
                      <div className="font-bold text-xl">Seasonal Hub</div>
                      <div className="text-sm text-white/90">Shop curated collections for every moment</div>
                    </div>
                  </div>
                  <ArrowRight className="w-6 h-6" />
                </div>
              </button>
            </div>

            {/* Cultural Moment Banner - Taste Feeds Feature */}
            <Suspense fallback={<div className="px-4 sm:px-0 mb-8 h-64 bg-gray-100 dark:bg-gray-800 rounded-apple-2xl animate-pulse" />}>
              <div className="px-4 sm:px-0 mb-8">
                <CulturalMomentBanner
                  onExplore={(momentId) => {
                    console.log('Explore cultural moment:', momentId);
                    onPageChange?.('feeds');
                  }}
                />
              </div>
            </Suspense>

            {/* Seasonal Modules Carousel - Vacation Season, Wedding Week, etc. */}
            <Suspense fallback={<div className="px-4 sm:px-0 mb-8 h-64 bg-gray-100 dark:bg-gray-800 rounded-apple-2xl animate-pulse" />}>
              <div className="px-4 sm:px-0 mb-8">
                <SeasonalModulesCarousel
                  onModuleClick={(moduleId) => {
                    console.log('🎬 Seasonal module clicked:', moduleId);
                    trackInteraction('seasonal_module_click', 'module', 'view', { moduleId });
                    // Navigate to TasteFeedsPage with module filter
                    // Module determines which feed category to show
                    const feedCategory = moduleId.includes('vacation') ? 'travel' :
                                       moduleId.includes('wedding') ? 'events' :
                                       moduleId.includes('festival') ? 'fashion' :
                                       moduleId.includes('school') ? 'fashion' :
                                       moduleId.includes('holiday') ? 'events' :
                                       moduleId.includes('sustainable') ? 'fashion' : 'fashion';
                    onPageChange?.('feeds', feedCategory, moduleId);
                  }}
                />
              </div>
            </Suspense>

            {/* Post of the Day - Taste Feeds Feature */}
            <Suspense fallback={<div className="px-4 sm:px-0 mb-8 h-48 bg-gray-100 dark:bg-gray-800 rounded-apple-2xl animate-pulse" />}>
              <div className="px-4 sm:px-0 mb-8">
                <PostOfTheDayBanner
                  feedId="fashion"
                  onViewPost={(contentId) => {
                    console.log('View featured post:', contentId);
                    trackInteraction('pod_view_click', 'content', 'view', { contentId });
                    onPageChange?.('feeds');
                  }}
                />
              </div>
            </Suspense>

            {/* TasteRank Highlights Carousel */}
            <Suspense fallback={<div className="px-4 sm:px-0 mb-8 h-40 bg-gray-100 dark:bg-gray-800 rounded-apple-2xl animate-pulse" />}>
              <div className="px-4 sm:px-0 mb-8">
                <TasteRankHighlights />
              </div>
            </Suspense>

            {/* POV Intelligence Widget */}
            <Suspense fallback={<div className="px-4 sm:px-0 mb-8 h-32 bg-gray-100 dark:bg-gray-800 rounded-apple-2xl animate-pulse" />}>
              <div className="px-4 sm:px-0">
                <POVIntelligenceWidget className="mb-8" />
              </div>
            </Suspense>

            {/* POV Stories - Instagram Stories Format */}
            <Suspense fallback={<div className="px-0 sm:px-0 mb-8 h-28 bg-gray-100 dark:bg-gray-800 rounded-apple-2xl animate-pulse" />}>
              <div className="px-0 sm:px-0 mb-8">
                <POVStories compact={true} />
              </div>
            </Suspense>

            {/* Wallet Earnings Widget */}
            <Suspense fallback={<div className="px-4 sm:px-0 mb-8 h-32 bg-gray-100 dark:bg-gray-800 rounded-2xl animate-pulse" />}>
              <div className="px-4 sm:px-0 mb-8">
                <WalletEarningsWidget onNavigate={onPageChange} variant="full" />
              </div>
            </Suspense>

            {/* Daily Rewards */}
            <Suspense fallback={<div className="px-4 sm:px-0 mb-8 h-56 bg-gray-100 dark:bg-gray-800 rounded-xl animate-pulse" />}>
              <div className="px-4 sm:px-0">
                <DailyRewards />
              </div>
            </Suspense>

            {/* Taste Feeds Access Banner */}
            <div className="px-4 sm:px-0 mb-8">
              <button
                onClick={() => onPageChange?.('feeds')}
                className="w-full p-6 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl hover:shadow-2xl transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      <span className="text-gray-900 dark:text-white text-2xl font-bold">Taste Feeds</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      14 personalized feeds • AI-powered • Shop, challenge, discover
                    </p>
                  </div>
                  <ArrowRight className="w-8 h-8 text-gray-900 dark:text-white group-hover:translate-x-2 transition-transform" />
                </div>
              </button>
            </div>

            {/* Below-the-fold content - loads after initial render */}
            {showBelowFold && (
              <Suspense fallback={<div className="px-4 sm:px-0 mb-8 h-96 bg-gray-100 dark:bg-gray-800 rounded-2xl animate-pulse" />}>
                <>
                  {/* Peer Picks Section */}
                  <div className="px-4 sm:px-0 mb-8">
                    <PeerPicks />
                  </div>

                  {/* Clone Capsule Section */}
                  <div className="px-4 sm:px-0 mb-8">
                    <CloneCapsule />
                  </div>

                  {/* Taste Trials Section */}
                  <div className="px-4 sm:px-0 mb-8">
                    <TasteTrials />
                  </div>

                  {/* TrendMap Snapshots Section */}
                  <div className="px-4 sm:px-0 mb-8">
                    <TrendMapSnapshots />
                  </div>

                  {/* Wardrobe Capsules Section */}
                  <div className="px-4 sm:px-0 mb-8">
                    <WardrobeCapsules />
                  </div>

                  {/* Highlight Folders Section */}
                  <div className="px-4 sm:px-0 mb-8">
                    <HighlightFolders />
                  </div>

                  {/* Peer Reviews Section */}
                  <div className="px-4 sm:px-0 mb-8">
                    <PeerReviews />
                  </div>

                  {/* Conversations Section */}
                  <div className="px-4 sm:px-0 mb-8">
                    <Conversations />
                  </div>

                  {/* Clone Tree Highlights Section */}
                  <div className="px-4 sm:px-0 mb-8">
                    <CloneTreeHighlights />
                  </div>

                  {/* Brand Spotlights Section */}
                  <div className="px-4 sm:px-0 mb-8">
                    <BrandSpotlights />
                  </div>

                  {/* Taste Search Spotlight Section */}
                  <div className="px-4 sm:px-0 mb-8">
                    <TasteSearchSpotlight />
                  </div>

                  {/* Style Node Showcase Section */}
                  <div className="px-4 sm:px-0 mb-8">
                    <StyleNodeShowcase />
                  </div>

                  {/* Upcoming Events Widget */}
                  <div className="px-4 sm:px-0 mb-8">
                    <UpcomingEventsWidget onNavigate={onPageChange} maxEvents={3} />
                  </div>

                  {/* Trending Creators Sidebar */}
                  <div className="px-4 sm:px-0 mb-8">
                    <TrendingCreatorsSidebar feedId="home" />
                  </div>

                  {/* Live Conversations Section */}
                  <div className="px-4 sm:px-0 mb-8">
                    <LiveConversationsSection feedId="home" />
                  </div>

                  {/* Co-Shopping Prompt */}
                  <div className="px-4 sm:px-0 mb-8">
                    <CoShoppingPrompt feedId="home" />
                  </div>

                  {/* Clique+ Collabs Section */}
                  <div className="px-4 sm:px-0 mb-8">
                  <div className="mb-4">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Clique+ Collabs</h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Collaborative projects from premium creator groups</p>
                  </div>
                  <CliqueCollabsCard
                collab={{
                  id: 'collab_1',
                  title: 'Global Supper Club: Mediterranean Edition',
                  description: 'A collaborative recipe collection featuring authentic Mediterranean dishes from 8 food creators across 5 countries',
                  clique: {
                    id: 'clique_1',
                    name: 'Global Gastronomy',
                    avatar: 'https://images.pexels.com/photos/1126728/pexels-photo-1126728.jpeg?auto=compress&cs=tinysrgb&w=100',
                    memberCount: 12,
                    isPremium: true
                  },
                  collaborators: [
                    { id: 'c1', name: 'Sofia Milano', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100' },
                    { id: 'c2', name: 'Alex Rivera', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100' },
                    { id: 'c3', name: 'Maya Chen', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100' },
                    { id: 'c4', name: 'James Park', avatar: 'https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=100' },
                    { id: 'c5', name: 'Elena Costa', avatar: 'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=100' },
                    { id: 'c6', name: 'Omar Hassan', avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100' }
                  ],
                  content: {
                    type: 'recipe',
                    thumbnailUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
                    itemCount: 24
                  },
                  engagement: {
                    views: 45678,
                    likes: 8934,
                    saves: 5432,
                    clones: 2187
                  },
                  peerReviews: {
                    averageRating: 4.8,
                    count: 342
                  },
                  tags: ['Mediterranean', 'CollaborativeRecipe', 'GlobalCuisine'],
                  timestamp: '2h ago'
                }}
              />
            </div>

            {/* Top Cloners Leaderboard Section */}
            <div className="px-4 sm:px-0 mb-8">
              <TopClonersLeaderboard />
            </div>

            {/* Taste Lab Beta Section */}
            <div className="px-4 sm:px-0 mb-8">
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Taste Lab</h2>
                <p className="text-sm text-gray-600">Be first to test cutting-edge features</p>
              </div>
              <TasteLabCard
                experiment={{
                  id: 'experiment_1',
                  title: 'AR Virtual Try-On 2.0',
                  description: 'Next-generation augmented reality try-on with real-time fabric simulation and lighting adjustments. Test luxury fashion pieces before global launch.',
                  category: 'ar_tryOn',
                  status: 'open',
                  brand: {
                    name: 'Dior',
                    logo: 'https://images.pexels.com/photos/291762/pexels-photo-291762.jpeg?auto=compress&cs=tinysrgb&w=100'
                  },
                  preview: {
                    thumbnailUrl: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=800'
                  },
                  betaInfo: {
                    slotsAvailable: 127,
                    totalSlots: 500,
                    earlyAdopters: 373,
                    endsIn: '5 days left'
                  },
                  perks: [
                    'Early access to Dior 2025 collection',
                    'Exclusive beta tester badge',
                    '20% discount on first purchase'
                  ],
                  requirements: {
                    tasteRank: 500,
                    culturalScore: 75
                  },
                  engagement: {
                    testUsers: 373,
                    feedbackSubmitted: 287,
                    avgRating: 4.7
                  }
                }}
              />
            </div>
                </>
              </Suspense>
            )}

            {/* Feed Content - Vertical Instagram/TikTok Style */}
            {isLoadingContent ? (
              <div className="space-y-4 px-4 sm:px-0">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="premium-card animate-pulse">
                    <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-t-2xl" />
                    <div className="p-6 space-y-3">
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : feedContent.length === 0 ? (
              <div className="text-center py-16 px-4">
                <div className="text-6xl mb-4">🎨</div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No content yet</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">Check back soon for amazing content!</p>
                <button
                  onClick={loadHomeFeedContent}
                  className="bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition-colors"
                >
                  Refresh Feed
                </button>
              </div>
            ) : (
              <div className="space-y-4 px-4 sm:px-0" key={feedAnimationKey}>
                {feedContent.slice(0, visibleCount).map((item, index) => {
                const CardComponent = getCardComponent(item.type);
                return (
                  <div
                    key={item.id}
                    className="fade-in-up gpu-accelerated"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <CardComponent
                      item={item}
                      onClick={() => handleContentClick(item)}
                    />
                  </div>
                );
                })}
              </div>
            )}

            {/* Load More */}
            {!isLoadingContent && visibleCount < feedContent.length && (
              <div className="text-center py-12 px-4 sm:px-0">
                <button
                  onClick={() => setVisibleCount(prev => Math.min(prev + 5, feedContent.length))}
                  className="bg-purple-600 text-white px-12 py-4 rounded-apple-2xl hover:bg-purple-700 tesla-transition font-bold shadow-tesla hover:shadow-premium hover-scale flex items-center space-x-3 mx-auto relative overflow-hidden"
                >
                  <span className="relative z-10 text-headline text-xl">Load More Content</span>
                  <ChevronDown className="w-6 h-6 relative z-10 drop-shadow-lg" />
                </button>
                <p className="text-sm text-gray-500 mt-3">
                  Showing {visibleCount} of {feedContent.length}
                </p>
              </div>
            )}
            </div>
          </div>
        </PullToRefresh>
      </div>

      {/* Floating Action Menu */}
      <div className="fixed bottom-36 right-4 z-50 max-w-[calc(100vw-2rem)]">
        <FloatingActionMenu
          onFacePin={handleFacePin}
          onWardrobe={handleWardrobe}
          onStyleAssist={() => setShowStyleAssistant(true)}
          onLoop={handleLoop}
          onPOVCamera={handlePOVCamera}
          onLOOPRank={handleLOOPRank}
          onPersonalFeed={handlePersonalFeed}
          onTasteFeeds={() => onPageChange('feeds')}
          onEarnings={() => onPageChange('earnings')}
          onWallet={() => onPageChange('wallet')}
          onSeasonalHub={() => onPageChange('seasonal-hub')}
        />
      </div>

      {/* Video Upload Modal */}
      <VideoUploadModal
        isOpen={showVideoUpload}
        onClose={() => setShowVideoUpload(false)}
        onSuccess={() => {
          setShowVideoUpload(false);
          handleRefresh();
        }}
      />

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50 glass-nav border-t border-gray-100 shadow-premium backdrop-premium">
        <Navigation
          currentPage={currentPage}
          onPageChange={onPageChange}
          className="bg-transparent"
        />
      </div>

      {/* Style Assistant Modal */}
      <div className="relative z-50">
        {showStyleAssistant && (
          <Suspense fallback={null}>
            <StyleAssistant
              isOpen={showStyleAssistant}
              onClose={() => setShowStyleAssistant(false)}
            />
          </Suspense>
        )}
      </div>

      {/* Smart POV Prompts */}
      <SmartPOVPrompts
        onCreatePOV={(suggestion) => {
          console.log('Smart POV suggestion accepted:', suggestion);
          setShowPOVCreator(true);
        }}
      />

      {/* POV Creator Modal */}
      {showPOVCreator && (
        <Suspense fallback={null}>
          <POVCreator
            isOpen={showPOVCreator}
            onClose={() => setShowPOVCreator(false)}
            onCreatePOV={(povData) => {
              console.log('POV Created:', povData);
              setShowPOVCreator(false);
            }}
          />
        </Suspense>
      )}

      {/* POV Camera Interface */}
      {showPOVCamera && (
        <Suspense fallback={null}>
          <POVCameraInterface
            isOpen={showPOVCamera}
            onClose={() => setShowPOVCamera(false)}
            onPOVCreated={handlePOVCaptured}
          />
        </Suspense>
      )}

      {/* POV Post Editor */}
      {capturedPOVData && (
        <Suspense fallback={null}>
          <POVPostEditor
            povData={capturedPOVData}
            isOpen={showPOVEditor}
            onClose={() => {
              setShowPOVEditor(false);
              setCapturedPOVData(null);
            }}
            onPublish={handlePOVPublished}
          />
        </Suspense>
      )}

      {/* Highlight Folder Viewer */}
      {(() => {
        console.log('🔍 Render check - folder:', !!selectedHighlightFolder, 'chain:', !!selectedPOVChain);
        return selectedHighlightFolder && selectedPOVChain && (
          <Suspense fallback={null}>
            <HighlightFolderViewer
              folder={selectedHighlightFolder}
              povChain={selectedPOVChain}
              onClose={handleCloseHighlightFolderViewer}
            />
          </Suspense>
        );
      })()}

      {/* Immersive Single Video Viewer */}
      {showImmersiveViewer && selectedSingleVideo && (
        <Suspense fallback={null}>
          <ImmersiveHighlightViewer
            videoUrl={selectedSingleVideo.videoUrl}
            title={selectedSingleVideo.title}
            creatorName={selectedSingleVideo.creatorName}
            creatorAvatar={selectedSingleVideo.creatorAvatar}
            creatorId={selectedSingleVideo.creatorId}
            products={selectedSingleVideo.products}
            onClose={() => setShowImmersiveViewer(false)}
          />
        </Suspense>
      )}

      {/* POV Memory Palace */}
      {selectedMemoryPalace && (
        <Suspense fallback={null}>
          <POVMemoryPalace
            palace={selectedMemoryPalace}
            isOpen={showMemoryPalace}
            onClose={handleCloseMemoryPalace}
            onContribute={(contribution) => {
              console.log('Memory contribution:', contribution);
              addCultureTokens(15);
            }}
            onShopMemory={(memoryId) => {
              console.log('Shopping memory:', memoryId);
              trackInteraction('memory_shop', 'product', 'view', { memoryId });
            }}
            onBookExperience={(experienceId) => {
              console.log('Booking experience:', experienceId);
              trackInteraction('experience_book', 'folder', 'purchase', { experienceId });
            }}
          />
        </Suspense>
      )}

      {/* AI Recommendation Engine Modal */}
      {showAIEngine && (
        <Suspense fallback={null}>
          <AIRecommendationEngine
            onClose={() => setShowAIEngine(false)}
            onSelectHighlight={(id) => {
              console.log('Selected highlight:', id);
              setShowAIEngine(false);
            }}
            onSelectProduct={(id) => {
            console.log('Selected product:', id);
            setShowAIEngine(false);
          }}
          onSelectCreator={(id) => {
            console.log('Selected creator:', id);
            setShowAIEngine(false);
          }}
        />
        </Suspense>
      )}
    </div>
  );
};