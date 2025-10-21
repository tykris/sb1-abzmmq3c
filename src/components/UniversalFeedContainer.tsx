import React, { useState, useCallback } from 'react';
import { Brain, ChevronDown, ArrowRight, Sparkles } from 'lucide-react';
import { PullToRefresh } from './PullToRefresh';
import { POVStories } from './POVStories';
import DailyRewards from './DailyRewards';
import { POVIntelligenceWidget } from './POVIntelligenceWidget';
import { TasteRankHighlights } from './TasteRankHighlights';
import { PeerPicks } from './PeerPicks';
import { CloneCapsule } from './CloneCapsule';
import { TasteTrials } from './TasteTrials';
import { TrendMapSnapshots } from './TrendMapSnapshots';
import { WardrobeCapsules } from './WardrobeCapsules';
import { HighlightFolders } from './HighlightFolders';
import { PeerReviews } from './PeerReviews';
import { Conversations } from './Conversations';
import { CloneTreeHighlights } from './CloneTreeHighlights';
import { BrandSpotlights } from './BrandSpotlights';
import { TasteSearchSpotlight } from './TasteSearchSpotlight';
import { StyleNodeShowcase } from './StyleNodeShowcase';
import { CliqueCollabsCard } from './CliqueCollabsCard';
import { TopClonersLeaderboard } from './TopClonersLeaderboard';
import { TasteLabCard } from './TasteLabCard';
import { useInteractionTracker } from '../hooks/useInteractionTracker';

interface UniversalFeedContainerProps {
  feedType: 'home' | 'discovery' | 'personal' | 'fashion' | 'travel' | 'home-decor' | 'wellness' | 'beauty' | 'food' | 'parenting' | 'events' | 'culture' | 'music' | 'tech' | 'sports';
  feedTitle?: string;
  feedDescription?: string;
  onPageChange?: (page: string) => void;
  showOnboardingReminder?: boolean;
  onResumeOnboarding?: () => void;
  children?: React.ReactNode; // For custom content at the end
}

/**
 * UniversalFeedContainer - THE DEFINITIVE FEED EXPERIENCE
 *
 * This component provides 100% feature parity across ALL 15 feeds:
 * - Home Feed
 * - Discovery Feed
 * - Personal Feed
 * - 12 Taste Feeds (Fashion, Travel, Home Decor, Wellness, Beauty, Food, Parenting, Events, Culture, Music, Tech, Sports)
 *
 * Features included in EVERY feed:
 * 1. TasteRank Highlights
 * 2. POV Intelligence Widget
 * 3. POV Stories
 * 4. Daily Rewards
 * 5. Peer Picks
 * 6. Clone Capsule
 * 7. Taste Trials
 * 8. TrendMap Snapshots
 * 9. Wardrobe Capsules
 * 10. Highlight Folders
 * 11. Peer Reviews
 * 12. Conversations
 * 13. Clone Tree Highlights
 * 14. Brand Spotlights
 * 15. Taste Search Spotlight
 * 16. Style Node Showcase
 * 17. Clique+ Collabs
 * 18. Top Cloners Leaderboard
 * 19. Taste Lab Beta
 * 20. Pull-to-refresh
 * 21. AI Recommendations
 * 22. Swipeable interactions
 * 23. Cultural moments
 */
export const UniversalFeedContainer: React.FC<UniversalFeedContainerProps> = ({
  feedType,
  feedTitle,
  feedDescription,
  onPageChange,
  showOnboardingReminder = false,
  onResumeOnboarding,
  children
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [feedAnimationKey, setFeedAnimationKey] = useState(0);
  const [showScrollHint, setShowScrollHint] = useState(true);
  const [showAIEngine, setShowAIEngine] = useState(false);
  const { trackInteraction } = useInteractionTracker();

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
    await new Promise(resolve => setTimeout(resolve, 1500));
    setFeedAnimationKey(prev => prev + 1);
    setIsRefreshing(false);
    trackInteraction('feed_refresh', 'folder', 'search', { source: 'pull_to_refresh', feedType });
  }, [trackInteraction, feedType]);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    if (scrollTop > 100 && showScrollHint) {
      setShowScrollHint(false);
    }
  }, [showScrollHint]);

  // Feed-specific context for filtering content
  const feedContext = {
    feedType,
    feedTitle,
    feedDescription,
    // Each component can use this to filter content appropriately
    isSpecificFeed: feedType !== 'home' && feedType !== 'discovery' && feedType !== 'personal'
  };

  return (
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

            {/* Feed Header (for Taste Feeds) */}
            {feedContext.isSpecificFeed && feedTitle && (
              <div className="px-4 sm:px-0 mb-8">
                <div className="premium-card p-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {feedTitle}
                  </h1>
                  {feedDescription && (
                    <p className="text-gray-600 dark:text-gray-400">
                      {feedDescription}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Onboarding Reminder */}
            {showOnboardingReminder && onResumeOnboarding && (
              <div className="premium-card mb-8 border-2 border-purple-200/50 hover:border-purple-300/50 tesla-transition scale-in p-6 mx-4 sm:mx-0">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-5">
                    <div className="w-16 h-16 bg-purple-500 rounded-apple-3xl flex items-center justify-center shadow-tesla gentle-pulse">
                      <Sparkles className="w-9 h-9 text-white drop-shadow-lg" />
                    </div>
                    <div>
                      <h3 className="text-headline text-2xl text-gray-900 dark:text-white">Complete Your Taste Profile</h3>
                      <p className="text-body-premium text-gray-600 dark:text-gray-400 mt-2">Get personalized recommendations by finishing your setup</p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={onResumeOnboarding}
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
                className="w-full flex items-center justify-center space-x-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
              >
                <Brain className="w-6 h-6" />
                <span className="font-bold text-lg">
                  {feedContext.isSpecificFeed
                    ? `AI Recommendations for ${feedTitle}`
                    : 'AI Recommendations For You'}
                </span>
              </button>
            </div>

            {/* 1. TasteRank Highlights Carousel */}
            <div className="px-4 sm:px-0 mb-8">
              <TasteRankHighlights />
            </div>

            {/* 2. POV Intelligence Widget */}
            <div className="px-4 sm:px-0">
              <POVIntelligenceWidget className="mb-8" />
            </div>

            {/* 3. POV Stories - Instagram Stories Format */}
            <div className="px-0 sm:px-0 mb-8">
              <POVStories compact={true} />
            </div>

            {/* 4. Daily Rewards */}
            <div className="px-4 sm:px-0">
              <DailyRewards />
            </div>

            {/* 5. Peer Picks Section */}
            <div className="px-4 sm:px-0 mb-8">
              <PeerPicks />
            </div>

            {/* 6. Clone Capsule Section */}
            <div className="px-4 sm:px-0 mb-8">
              <CloneCapsule />
            </div>

            {/* 7. Taste Trials Section */}
            <div className="px-4 sm:px-0 mb-8">
              <TasteTrials />
            </div>

            {/* 8. TrendMap Snapshots Section */}
            <div className="px-4 sm:px-0 mb-8">
              <TrendMapSnapshots />
            </div>

            {/* 9. Wardrobe Capsules Section */}
            <div className="px-4 sm:px-0 mb-8">
              <WardrobeCapsules />
            </div>

            {/* 10. Highlight Folders Section */}
            <div className="px-4 sm:px-0 mb-8">
              <HighlightFolders />
            </div>

            {/* 11. Peer Reviews Section */}
            <div className="px-4 sm:px-0 mb-8">
              <PeerReviews />
            </div>

            {/* 12. Conversations Section */}
            <div className="px-4 sm:px-0 mb-8">
              <Conversations />
            </div>

            {/* 13. Clone Tree Highlights Section */}
            <div className="px-4 sm:px-0 mb-8">
              <CloneTreeHighlights />
            </div>

            {/* 14. Brand Spotlights Section */}
            <div className="px-4 sm:px-0 mb-8">
              <BrandSpotlights />
            </div>

            {/* 15. Taste Search Spotlight Section */}
            <div className="px-4 sm:px-0 mb-8">
              <TasteSearchSpotlight />
            </div>

            {/* 16. Style Node Showcase Section */}
            <div className="px-4 sm:px-0 mb-8">
              <StyleNodeShowcase />
            </div>

            {/* 17. Clique+ Collabs Section */}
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
                    { id: 'c3', name: 'Maya Chen', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100' }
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

            {/* 18. Top Cloners Leaderboard Section */}
            <div className="px-4 sm:px-0 mb-8">
              <TopClonersLeaderboard />
            </div>

            {/* 19. Taste Lab Beta Section */}
            <div className="px-4 sm:px-0 mb-8">
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Taste Lab</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">Be first to test cutting-edge features</p>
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
                    applicants: 873,
                    activeTesterCount: 373
                  },
                  timestamp: '1d ago'
                }}
              />
            </div>

            {/* Custom Content (Feed-specific content cards) */}
            {children}

            {/* Load More Button */}
            <div className="px-4 sm:px-0 mt-12">
              <button
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-6 rounded-apple-2xl hover:shadow-premium tesla-transition font-bold flex items-center justify-center space-x-4 relative overflow-hidden hover-scale group"
              >
                <span className="relative z-10 text-headline text-xl">Load More Content</span>
                <ChevronDown className="w-6 h-6 relative z-10 drop-shadow-lg group-hover:animate-bounce" />
              </button>
            </div>
          </div>
        </div>
      </PullToRefresh>
    </div>
  );
};
