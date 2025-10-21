import React, { useState, lazy, Suspense } from 'react';
import { Sparkles, Brain, ChevronDown, TrendingUp, Users, Globe, Sliders } from 'lucide-react';
import { StyleAssistant } from '../components/StyleAssistant';
import { AIRecommendationEngine } from '../components/AIRecommendationEngine';
import { DiscoveryModeSelector } from '../components/DiscoveryModeSelector';
import { useInteractionTracker } from '../hooks/useInteractionTracker';
import TasteFeedContentEnhanced from '../components/TasteFeedContentEnhanced';
import { SearchHeader } from '../components/SearchHeader';
import { FeedSidebar } from '../components/FeedSidebar';
import { PullToRefresh } from '../components/PullToRefresh';
import TrendingCreatorsSidebar from '../components/TrendingCreatorsSidebar';
import LiveConversationsSection from '../components/LiveConversationsSection';
import CoShoppingPrompt from '../components/CoShoppingPrompt';
import UpcomingEventsWidget from '../components/UpcomingEventsWidget';
import { WalletEarningsWidget } from '../components/WalletEarningsWidget';

const HighlightFolderViewer = lazy(() => import('../components/HighlightFolderViewer').then(m => ({ default: m.HighlightFolderViewer })));

interface DiscoveryPageProps {
  onPageChange?: (page: string) => void;
}

export const DiscoveryPage: React.FC<DiscoveryPageProps> = ({ onPageChange }) => {
  const [showStyleAssistant, setShowStyleAssistant] = useState(false);
  const [showAIEngine, setShowAIEngine] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'trending' | 'people' | 'cultural'>('all');
  const [showScrollHint, setShowScrollHint] = useState(true);
  const [feedAnimationKey, setFeedAnimationKey] = useState(0);
  const [showDiscoveryModes, setShowDiscoveryModes] = useState(false);
  const [sortMode, setSortMode] = useState<'taste_ranked' | 'trending' | 'newest' | 'peer_picks'>('trending');
  const [selectedFolder, setSelectedFolder] = useState<any>(null);
  const [selectedPOVChain, setSelectedPOVChain] = useState<any>(null);
  const [showHighlightFolderViewer, setShowHighlightFolderViewer] = useState(false);

  const { trackInteraction } = useInteractionTracker();

  const handleRefresh = async () => {
    setFeedAnimationKey(prev => prev + 1);
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (e.currentTarget.scrollTop > 100) {
      setShowScrollHint(false);
    }
  };

  const handleModeSelect = (options: any) => {
    setShowDiscoveryModes(false);
    setFeedAnimationKey(prev => prev + 1);
  };

  const handleSearchResult = (result: any) => {
    console.log('Search result clicked:', result);
    trackInteraction('global_search_result', result.type, 'view', { resultId: result.id });
  };

  const handleContentClick = (item: any) => {
    trackInteraction('discovery_content', item.id, 'view', { type: item.type });

    // FinePOSEY: Open HighlightFolderViewer for ALL content types
    const folder = {
      id: item.metadata?.folderData?.id || `folder-${item.id}`,
      title: item.metadata?.folderData?.title || item.title,
      description: item.description,
      creatorId: item.creator?.id || 'creator-1',
      creatorName: item.creator?.name || 'Creator',
      creatorAvatar: item.creator?.avatar || '',
      highlightCount: item.metadata?.folderData?.highlightCount || 1,
      totalViews: item.engagement?.views || 0,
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
        videoUrl: item.media?.url || item.media?.thumbnailUrl,
        thumbnailUrl: item.media?.thumbnailUrl,
        duration: item.media?.duration || 30,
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

  const handleCreatorClick = (creatorId: string) => {
    console.log('Creator clicked:', creatorId);
    trackInteraction('discovery_creator', creatorId, 'view', {});
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <SearchHeader onResultClick={handleSearchResult} onPageChange={onPageChange} />

      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gray-50 dark:bg-gray-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 gentle-pulse"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gray-100 dark:bg-gray-800 rounded-full mix-blend-multiply filter blur-3xl opacity-15 gentle-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="h-screen overflow-y-auto pt-20" onScroll={handleScroll}>
        {showScrollHint && (
          <div className="fixed bottom-40 left-1/2 transform -translate-x-1/2 z-30 premium-float">
            <div className="glass-apple text-gray-900 dark:text-white px-6 py-4 rounded-apple-xl text-apple-body font-bold flex items-center space-x-3 shadow-tesla">
              <span>Scroll to discover</span>
              <ChevronDown className="w-5 h-5" />
            </div>
          </div>
        )}

        <PullToRefresh onRefresh={handleRefresh}>
          <div className="pb-32 relative z-10 pt-20">
            <div className="grid grid-cols-12 gap-8 max-w-7xl mx-auto px-4">
              <div className="col-span-12 lg:col-span-8">
                <div className="mb-8 space-y-4">
                  <button
                    onClick={() => setShowStyleAssistant(true)}
                    className="w-full flex items-center justify-center space-x-3 bg-gradient-to-r from-purple-600 to-purple-400 text-white px-6 py-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] shadow-tesla"
                  >
                    <Sparkles className="w-6 h-6" />
                    <span className="font-bold text-lg">Style Assistant</span>
                  </button>

                  <button
                    onClick={() => setShowAIEngine(true)}
                    className="w-full flex items-center justify-center space-x-3 bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 text-white px-6 py-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] shadow-tesla"
                  >
                    <Brain className="w-6 h-6" />
                    <span className="font-bold text-lg">AI-Powered Discovery</span>
                  </button>

                  <button
                    onClick={() => setShowDiscoveryModes(true)}
                    className="w-full flex items-center justify-center space-x-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] shadow-tesla"
                  >
                    <Sliders className="w-6 h-6" />
                    <span className="font-bold text-lg">Discovery Modes</span>
                  </button>

                  <button
                    onClick={() => onPageChange?.('seasonal-hub')}
                    className="w-full flex items-center justify-center space-x-3 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 text-white px-6 py-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] shadow-tesla"
                  >
                    <Sparkles className="w-6 h-6" />
                    <span className="font-bold text-lg">Seasonal Hub™ - Plan Events</span>
                  </button>
                </div>

                <div className="mb-8 premium-card p-2 flex space-x-2 overflow-x-auto scrollbar-hide">
                  {[
                    { id: 'all', label: 'All', icon: Sparkles },
                    { id: 'trending', label: 'Trending', icon: TrendingUp },
                    { id: 'people', label: 'People', icon: Users },
                    { id: 'cultural', label: 'Cultural', icon: Globe }
                  ].map((filter) => {
                    const FilterIcon = filter.icon;
                    const isActive = activeFilter === filter.id;

                    return (
                      <button
                        key={filter.id}
                        onClick={() => setActiveFilter(filter.id as any)}
                        className={`flex items-center space-x-2 px-6 py-3 rounded-apple-xl tesla-transition font-bold whitespace-nowrap ${
                          isActive
                            ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <FilterIcon className="w-5 h-5" />
                        <span>{filter.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div key={feedAnimationKey}>
                  <TasteFeedContentEnhanced
                    feedCategory="fashion"
                    sortMode={sortMode}
                    onContentClick={handleContentClick}
                    onCreatorClick={handleCreatorClick}
                    showCulturalMoments={true}
                    showTasteAI={true}
                  />
                </div>

                {/* Wallet Earnings Widget */}
                <div className="mb-8">
                  <WalletEarningsWidget onNavigate={onPageChange || (() => {})} variant="compact" />
                </div>

                {/* Upcoming Events Widget */}
                <div className="mb-8">
                  <UpcomingEventsWidget onNavigate={onPageChange || (() => {})} maxEvents={3} />
                </div>

                {/* Trending Creators Sidebar */}
                <div className="mb-8">
                  <TrendingCreatorsSidebar feedId="discovery" />
                </div>

                {/* Live Conversations Section */}
                <div className="mb-8">
                  <LiveConversationsSection feedId="discovery" />
                </div>

                {/* Co-Shopping Prompt */}
                <div className="mb-8">
                  <CoShoppingPrompt feedId="discovery" />
                </div>

                <div className="text-center py-12">
                  <button className="bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 text-white px-12 py-4 rounded-apple-2xl hover:from-purple-700 hover:to-blue-700 tesla-transition font-bold shadow-tesla hover:shadow-premium hover-scale flex items-center space-x-3 mx-auto relative overflow-hidden gradient-overlay">
                    <span className="relative z-10 text-headline text-xl">Discover More</span>
                    <ChevronDown className="w-6 h-6 relative z-10 drop-shadow-lg" />
                  </button>
                </div>
              </div>

              <FeedSidebar feedId="discovery" />
            </div>
          </div>
        </PullToRefresh>
      </div>

      {showStyleAssistant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-lg">
          <div className="w-full max-w-4xl h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden">
            <StyleAssistant onClose={() => setShowStyleAssistant(false)} />
          </div>
        </div>
      )}

      {showAIEngine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-lg">
          <div className="w-full max-w-6xl h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden">
            <AIRecommendationEngine onClose={() => setShowAIEngine(false)} />
          </div>
        </div>
      )}

      {showDiscoveryModes && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-lg">
          <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden">
            <DiscoveryModeSelector
              onClose={() => setShowDiscoveryModes(false)}
              onModeSelect={handleModeSelect}
            />
          </div>
        </div>
      )}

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
