import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Sparkles } from 'lucide-react';
import TasteFeedSwitcher, { FeedCategory } from '../components/TasteFeedSwitcher';
import TasteFeedContentEnhanced, { FeedContentItem, TrendingCreator, LiveConversation } from '../components/TasteFeedContentEnhanced';
import TrendingCreatorsSidebar from '../components/TrendingCreatorsSidebar';
import LiveConversationsSection from '../components/LiveConversationsSection';
import CoShoppingPrompt from '../components/CoShoppingPrompt';
import UpcomingEventsWidget from '../components/UpcomingEventsWidget';
import { WalletEarningsWidget } from '../components/WalletEarningsWidget';

const HighlightFolderViewer = lazy(() => import('../components/HighlightFolderViewer').then(m => ({ default: m.HighlightFolderViewer })));
import { Navigation } from '../components/Navigation';
import { FloatingActionMenu } from '../components/FloatingActionMenu';
import CustomFeedCreator, { CustomFeedData } from '../components/CustomFeedCreator';
import { PageHeader } from '../components/PageHeader';
import { SearchHeader } from '../components/SearchHeader';
import { useFeedCache } from '../hooks/useFeedCache';
import { POVStories } from '../components/POVStories';
import { TasteRankHighlights } from '../components/TasteRankHighlights';
import { POVIntelligenceWidget } from '../components/POVIntelligenceWidget';
import DailyRewards from '../components/DailyRewards';
import { PeerPicks } from '../components/PeerPicks';
import { CloneCapsule } from '../components/CloneCapsule';
import { TasteTrials } from '../components/TasteTrials';
import { TrendMapSnapshots } from '../components/TrendMapSnapshots';
import { WardrobeCapsules } from '../components/WardrobeCapsules';
import { HighlightFolders } from '../components/HighlightFolders';
import { PeerReviews } from '../components/PeerReviews';
import { Conversations } from '../components/Conversations';
import { CloneTreeHighlights } from '../components/CloneTreeHighlights';
import { BrandSpotlights } from '../components/BrandSpotlights';
import { TasteSearchSpotlight } from '../components/TasteSearchSpotlight';
import { StyleNodeShowcase } from '../components/StyleNodeShowcase';
import { CliqueCollabsCard } from '../components/CliqueCollabsCard';
import { TopClonersLeaderboard } from '../components/TopClonersLeaderboard';
import { TasteLabCard } from '../components/TasteLabCard';
import { TasteAIPersonalizationWidget } from '../components/TasteAIPersonalizationWidget';
import { SeasonalModulesCarousel } from '../components/SeasonalModulesCarousel';
import { SeasonalModuleHeader } from '../components/SeasonalModuleHeader';
import { StyleClusterSelector } from '../components/StyleClusterSelector';
import { TrendChallengeCard } from '../components/TrendChallengeCard';
import { PostOfTheDayBanner } from '../components/PostOfTheDayBanner';
import { CulturalMomentBanner } from '../components/CulturalMomentBanner';

interface TasteFeedsPageProps {
  onBack?: () => void;
  onPageChange?: (page: string) => void;
  initialFeed?: string;
  seasonalModuleId?: string;
}

// Helper functions for feed metadata
const getFeedTitle = (feedId: string): string => {
  const titles: Record<string, string> = {
    'fashion': 'Fashion & Style',
    'travel': 'Travel & Experiences',
    'home-decor': 'Home & Decor',
    'wellness': 'Wellness & Fitness',
    'beauty': 'Beauty & Skincare',
    'food': 'Food & Dining',
    'parenting': 'Parenting & Family',
    'events': 'Events & Lifestyle',
    'culture': 'Arts & Culture',
    'music': 'Music & Performance',
    'tech': 'Tech & Innovation',
    'sports': 'Sports & Movement',
    'education': 'Learning & Growth',
    'sustainable': 'Sustainable Living'
  };
  return titles[feedId] || 'Taste Feeds';
};

const getFeedDescription = (feedId: string): string => {
  const descriptions: Record<string, string> = {
    'fashion': 'Your runway, your rules',
    'travel': 'Explore your world',
    'home-decor': 'Design your sanctuary',
    'wellness': 'Move with intention',
    'beauty': 'Your best self',
    'food': 'Savor every bite',
    'parenting': 'Raise your tribe',
    'events': 'Live your moments',
    'culture': 'Feed your mind',
    'music': 'Feel the rhythm',
    'tech': 'Stay ahead',
    'sports': 'Play your game',
    'education': 'Never stop learning',
    'sustainable': 'Live sustainably'
  };
  return descriptions[feedId] || 'Scroll your style. Shop your world.';
};

// Generate content for immersive viewer
const generateCategoryContent = (category: string): FeedContentItem[] => {
  const contentTemplates = {
    fashion: [
      { title: 'Summer Capsule Wardrobe', desc: '15 essential pieces for effortless summer style', img: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'GRWM: Coffee Run Aesthetic', desc: 'Quick morning routine + my go-to cafe look', img: 'https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Vintage Market Finds', desc: 'Score: 90s leather jacket + silk scarf combo', img: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Minimalist Work Outfit Ideas', desc: '5 office-ready looks that work anywhere', img: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Sneaker Collection Tour', desc: 'My top 10 sneakers and how I style them', img: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    travel: [
      { title: 'Tokyo Street Food Guide', desc: 'Hidden gems in Shibuya and Harajuku', img: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Bali Villa Tour', desc: 'Our private infinity pool oasis in Ubud', img: 'https://images.pexels.com/photos/1320686/pexels-photo-1320686.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'European Train Travel Tips', desc: 'How to plan the perfect Eurail adventure', img: 'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Safari Photography Diary', desc: 'Capturing wildlife in Tanzania', img: 'https://images.pexels.com/photos/1320686/pexels-photo-1320686.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Digital Nomad Setup in Lisbon', desc: 'Best cafes and co-working spaces', img: 'https://images.pexels.com/photos/2549018/pexels-photo-2549018.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    'home-decor': [
      { title: 'Scandinavian Living Room Makeover', desc: 'Budget-friendly transformation under $500', img: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Plant Parent Essentials', desc: 'My 20+ indoor plant collection tour', img: 'https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'DIY Gallery Wall Tutorial', desc: 'How to create the perfect art display', img: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Kitchen Organization Hacks', desc: 'Small space solutions that actually work', img: 'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Cozy Reading Nook Ideas', desc: 'Transform any corner into your sanctuary', img: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    beauty: [
      { title: 'Glass Skin Routine', desc: 'Korean skincare secrets for glowing skin', img: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'No-Makeup Makeup Tutorial', desc: 'Natural everyday look in 10 minutes', img: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Affordable Dupes Review', desc: 'Testing viral TikTok beauty products', img: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Hair Care Transformation', desc: '6-month journey to healthy hair', img: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Evening Glam Routine', desc: 'Date night makeup step by step', img: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    food: [
      { title: 'Sourdough Starter Guide', desc: 'From scratch to first loaf', img: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Michelin Star at Home', desc: 'Recreating fine dining experiences', img: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Meal Prep Mastery', desc: '5 lunches in 1 hour', img: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Coffee Brewing Techniques', desc: 'Barista skills for home brewing', img: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Vegan Recipe Collection', desc: 'Plant-based meals everyone will love', img: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    wellness: [
      { title: '5AM Morning Routine', desc: 'How I transformed my mornings', img: 'https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Yoga Flow for Beginners', desc: '20-minute daily practice', img: 'https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Mental Health Check-ins', desc: 'Journaling prompts that help', img: 'https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Home Gym Setup', desc: 'Essential equipment under $200', img: 'https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Sleep Optimization', desc: 'Better rest through science', img: 'https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    parenting: [
      { title: 'Montessori at Home', desc: 'Setting up learning spaces for toddlers', img: 'https://images.pexels.com/photos/1620653/pexels-photo-1620653.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Family Movie Night Ideas', desc: 'Creating magical memories at home', img: 'https://images.pexels.com/photos/4545208/pexels-photo-4545208.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Meal Planning for Picky Eaters', desc: 'Strategies that actually work', img: 'https://images.pexels.com/photos/1620653/pexels-photo-1620653.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Bedtime Routine Success', desc: 'From chaos to peaceful nights', img: 'https://images.pexels.com/photos/4473622/pexels-photo-4473622.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Educational Toys Review', desc: 'Worth it or skip it?', img: 'https://images.pexels.com/photos/1620653/pexels-photo-1620653.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    events: [
      { title: 'Festival Season Essentials', desc: 'What to pack for Coachella vibes', img: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Birthday Party Planning', desc: 'DIY decor on a budget', img: 'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Concert Photography Tips', desc: 'Capturing the perfect moment', img: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Wedding Guest Style Guide', desc: 'Dress code decoded', img: 'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Networking Event Success', desc: 'Make lasting connections', img: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    culture: [
      { title: 'Museum Must-Sees', desc: 'Hidden gems in NYC galleries', img: 'https://images.pexels.com/photos/1579708/pexels-photo-1579708.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Independent Film Reviews', desc: 'This month\'s best indie cinema', img: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Art Exhibition Tour', desc: 'Contemporary art explained simply', img: 'https://images.pexels.com/photos/1579708/pexels-photo-1579708.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Theater Review Series', desc: 'Broadway and beyond', img: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Poetry Reading Night', desc: 'Discovering spoken word', img: 'https://images.pexels.com/photos/1579708/pexels-photo-1579708.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    music: [
      { title: 'Underground Concert Series', desc: 'Finding the best local venues', img: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Vinyl Collection Tour', desc: 'My top 50 records and why', img: 'https://images.pexels.com/photos/3973335/pexels-photo-3973335.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Festival Survival Guide', desc: 'From camping to stages', img: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Music Production Setup', desc: 'Beginner home studio tour', img: 'https://images.pexels.com/photos/3973335/pexels-photo-3973335.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Artist Discovery Playlist', desc: 'Hidden gems you need to hear', img: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    tech: [
      { title: 'Smart Home Setup Guide', desc: 'Automating your space', img: 'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Productivity App Review', desc: 'Tools that changed my workflow', img: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Gaming Setup Tour', desc: 'PC build and accessories', img: 'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Gadget Unboxing', desc: 'Latest tech worth buying', img: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Digital Nomad Tech Stack', desc: 'Work from anywhere essentials', img: 'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    sports: [
      { title: 'Marathon Training Diary', desc: 'From couch to 26.2 miles', img: 'https://images.pexels.com/photos/2803158/pexels-photo-2803158.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Basketball Drills', desc: 'Level up your game', img: 'https://images.pexels.com/photos/1080882/pexels-photo-1080882.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Hiking Gear Essentials', desc: 'What to pack for any trail', img: 'https://images.pexels.com/photos/2803158/pexels-photo-2803158.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Cycling Routes Review', desc: 'Best rides in the city', img: 'https://images.pexels.com/photos/1080882/pexels-photo-1080882.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Game Day Highlights', desc: 'Behind the scenes access', img: 'https://images.pexels.com/photos/2803158/pexels-photo-2803158.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    learning: [
      { title: 'Learn Python in 30 Days', desc: 'Complete coding bootcamp journey', img: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Public Speaking Mastery', desc: 'From fear to confidence', img: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Language Learning Hacks', desc: 'Fluent in French in 6 months', img: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Career Pivot Stories', desc: 'How I changed industries at 35', img: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Online Course Reviews', desc: 'Worth the investment?', img: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    sustainable: [
      { title: 'Zero Waste Living Guide', desc: 'One year without plastic', img: 'https://images.pexels.com/photos/3850512/pexels-photo-3850512.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Thrift Flip Challenge', desc: 'Transforming secondhand finds', img: 'https://images.pexels.com/photos/3850512/pexels-photo-3850512.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Urban Gardening Tips', desc: 'Growing food in small spaces', img: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Eco-Friendly Product Swaps', desc: 'Sustainable alternatives that work', img: 'https://images.pexels.com/photos/3850512/pexels-photo-3850512.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { title: 'Climate Action Daily', desc: 'Small changes, big impact', img: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
  };

  const templates = contentTemplates[category as keyof typeof contentTemplates] || contentTemplates.fashion;
  const cloneTypes = ['product', 'outfit', 'service', 'experience', 'resale', 'affiliate', 'guide'];

  return templates.map((template, index) => ({
    id: `${category}-${index + 1}`,
    type: ['folder', 'pov', 'highlight'][index % 3] as 'folder' | 'pov' | 'highlight',
    title: template.title,
    description: template.desc,
    creator: {
      id: `u${index + 1}`,
      name: ['Emma Chen', 'Maya Rodriguez', 'Jordan Lee', 'Alex Kim', 'Sofia Martinez'][index % 5],
      avatar: '',
      isVerified: index % 2 === 0,
      tasteRank: 600 + Math.floor(Math.random() * 400)
    },
    media: {
      type: index % 3 === 1 ? 'video' : index % 3 === 0 ? 'carousel' : 'image',
      thumbnailUrl: template.img,
      duration: index % 3 === 1 ? 180 : undefined,
      itemCount: index % 3 === 0 ? 12 + index : undefined
    } as any,
    engagement: {
      views: 10000 + Math.floor(Math.random() * 40000),
      likes: 1000 + Math.floor(Math.random() * 3000),
      comments: 50 + Math.floor(Math.random() * 300),
      clones: 20 + Math.floor(Math.random() * 150),
      saves: 100 + Math.floor(Math.random() * 800)
    },
    commerce: {
      productCount: 5 + Math.floor(Math.random() * 10),
      priceRange: { min: 20 + index * 5, max: 100 + index * 20 },
      hasAffiliate: true
    },
    metadata: {
      location: ['Los Angeles, CA', 'New York, NY', 'London, UK', 'Tokyo, Japan', 'Paris, France'][index % 5],
      timestamp: ['2h ago', '5h ago', '1d ago', '3d ago', '1w ago'][index % 5],
      isTrending: index === 0 || index === 2,
      isFeatured: index === 1,
      isSponsored: false,
      cloneType: cloneTypes[index % cloneTypes.length] as any,
      cloneCount: 20 + Math.floor(Math.random() * 150),
      isCloneable: true
    }
  }));
};

export default function TasteFeedsPage({
  onBack,
  onPageChange,
  initialFeed = 'fashion',
  seasonalModuleId
}: TasteFeedsPageProps) {
  const [activeFeed, setActiveFeed] = useState(initialFeed);
  const [sortMode, setSortMode] = useState<'taste_ranked' | 'trending' | 'newest' | 'peer_picks' | 'ai_personalized'>('ai_personalized');
  const [viewerOpen, setViewerOpen] = useState(false);
  const [selectedContentIndex, setSelectedContentIndex] = useState(0);
  const [selectedFolder, setSelectedFolder] = useState<any>(null);
  const [selectedPOVChain, setSelectedPOVChain] = useState<any>(null);
  const [showFeedCreator, setShowFeedCreator] = useState(false);
  const [customFeeds, setCustomFeeds] = useState<CustomFeedData[]>([]);
  const [showModuleHeader, setShowModuleHeader] = useState(!!seasonalModuleId);

  // Track previous feed for navigation pattern learning
  const previousFeed = useRef<string>(activeFeed);

  // Initialize feed cache with behavioral learning
  const cache = useFeedCache({
    maxMemoryEntries: 10,
    localStorageTTL: 30 * 60 * 1000,
    memoryCacheTTL: 15 * 60 * 1000,
    enablePrefetch: true
  });

  // Update active feed when initialFeed prop changes
  useEffect(() => {
    console.log('🔄 TasteFeedsPage: initialFeed changed to:', initialFeed);
    setActiveFeed(initialFeed);
  }, [initialFeed]);

  const handleFeedChange = (feedId: string) => {
    console.log('🎯 TasteFeedsPage: Feed switch requested:', { from: activeFeed, to: feedId });

    // Record navigation pattern for predictive prefetching
    cache.recordNavigation(activeFeed, feedId);
    previousFeed.current = activeFeed;

    setActiveFeed(feedId);

    // Show cache stats in console (development only)
    const stats = cache.getStats();
    console.log('📊 Cache Performance:', stats);
  };

  const categoryContent = generateCategoryContent(activeFeed);

  const handleContentClick = (item: FeedContentItem) => {
    const folder = {
      id: item.metadata?.folderData?.id || `folder-${item.id}`,
      name: item.metadata?.folderData?.title || item.title,
      title: item.metadata?.folderData?.title || item.title,
      description: item.description,
      coverImage: item.media.thumbnailUrl,
      creatorId: item.creator.id,
      creatorName: item.creator.name,
      creatorAvatar: item.creator.avatar,
      highlightCount: item.metadata?.folderData?.highlightCount || 1,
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
        shoppableItems: [],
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

    setSelectedFolder(folder);
    setSelectedPOVChain(povChain);
    setViewerOpen(true);
  };

  const handleCreatorClick = (creatorId: string) => {
    console.log('Creator clicked:', creatorId);
    // Navigate to creator profile
    if (onPageChange) {
      onPageChange('profile');
    }
  };

  const handleConversationJoin = (conversationId: string) => {
    console.log('Joining conversation:', conversationId);
    // Open conversation modal or navigate
  };

  const handleCulturalMomentClick = (moment: any) => {
    console.log('Cultural moment clicked:', moment);
    if (onPageChange) {
      onPageChange('cultural-sensitivity');
    }
  };

  const handleFacePin = () => {
    onPageChange?.('facepin');
  };

  const handleWardrobe = () => {
    onPageChange?.('storefronts');
  };

  const handleStyleAssist = () => {
    console.log('Style Assist clicked');
  };

  const handleLoop = () => {
    onPageChange?.('loop');
  };

  const handlePOVCamera = () => {
    console.log('POV Camera clicked');
  };

  const handleLOOPRank = () => {
    onPageChange?.('looprank');
  };

  const handleContentUpload = () => {
    onPageChange?.('content-architecture');
  };

  const handleCreateFeed = (feedData: CustomFeedData) => {
    setCustomFeeds([...customFeeds, feedData]);
    console.log('Custom feed created:', feedData);
  };

  const handleSearchResult = (result: any) => {
    console.log('Search result clicked:', result);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Search Header */}
      <SearchHeader onResultClick={handleSearchResult} onPageChange={onPageChange} />

      {/* Ambient Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gray-50 dark:bg-gray-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 gentle-pulse"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gray-100 dark:bg-gray-800 rounded-full mix-blend-multiply filter blur-3xl opacity-15 gentle-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Highlight Folder Viewer */}
      {viewerOpen && selectedFolder && selectedPOVChain && (
        <Suspense fallback={<div className="flex items-center justify-center h-screen bg-black"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div></div>}>
          <HighlightFolderViewer
            folder={selectedFolder}
            povChain={selectedPOVChain}
            onClose={() => {
              setViewerOpen(false);
              setSelectedFolder(null);
              setSelectedPOVChain(null);
            }}
          />
        </Suspense>
      )}

      {/* Custom Feed Creator Modal */}
      <CustomFeedCreator
        isOpen={showFeedCreator}
        onClose={() => setShowFeedCreator(false)}
        onCreateFeed={handleCreateFeed}
      />

      {/* Feed Switcher - Fixed at top */}
      <div className="fixed top-20 left-0 right-0 z-40 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <TasteFeedSwitcher
            activeFeed={activeFeed}
            onFeedChange={handleFeedChange}
            compact={false}
            onCreateFeed={() => setShowFeedCreator(true)}
          />
        </div>
      </div>

      {/* Scrollable Content Container */}
      <div className="h-screen overflow-y-auto pt-44">
        <div className="pb-32 relative z-10">
          <div className="max-w-2xl mx-auto px-0 sm:px-4 py-0 sm:py-8">
            {/* Seasonal Module Header - Shows when coming from module */}
            {showModuleHeader && seasonalModuleId && (
              <div className="px-4 sm:px-0 mb-8">
                <SeasonalModuleHeader
                  moduleId={seasonalModuleId}
                  onDismiss={() => setShowModuleHeader(false)}
                />
              </div>
            )}

            {/* Feed Header */}
            <div className="px-4 sm:px-0 mb-8">
              <div className="premium-card p-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {getFeedTitle(activeFeed)}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {getFeedDescription(activeFeed)}
                </p>
              </div>
            </div>

            {/* Personal Feed Toggle */}
            <div className="px-4 sm:px-0 mb-8">
              <button
                onClick={() => onPageChange?.('personal-feed')}
                className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-white">Your Personal Feed</h3>
                    <p className="text-xs text-white text-opacity-90">AI-curated content just for you</p>
                  </div>
                </div>
                <div className="text-white opacity-70 group-hover:opacity-100 transition-opacity">
                  →
                </div>
              </button>
            </div>

            {/* Taste AI Personalization Widget */}
            <div className="px-4 sm:px-0 mb-8">
              <TasteAIPersonalizationWidget feedId={activeFeed} />
            </div>

            {/* Option 3: Sticky Header Cards - Embedded in Feed */}
            <div className="px-4 sm:px-0 mb-8 space-y-4">
              {/* Trending Creators Sticky Card */}
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl p-6 border border-purple-200 dark:border-purple-800">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🌟</span>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Trending Creators</h3>
                  </div>
                  <span className="text-xs font-medium text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/40 px-3 py-1 rounded-full">
                    Top 3 This Week
                  </span>
                </div>
                <TrendingCreatorsSidebar feedId={activeFeed} />
              </div>

              {/* Live Conversations Sticky Card */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-6 border border-green-200 dark:border-green-800">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">💬</span>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Live Conversations</h3>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/40 px-3 py-1 rounded-full">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    Active Now
                  </div>
                </div>
                <LiveConversationsSection feedId={activeFeed} />
              </div>

              {/* Co-Shopping Sticky Card */}
              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-2xl p-6 border border-orange-200 dark:border-orange-800">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🛒</span>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Shop Together</h3>
                  </div>
                  <span className="text-xs font-medium text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/40 px-3 py-1 rounded-full">
                    New
                  </span>
                </div>
                <CoShoppingPrompt feedId={activeFeed} />
              </div>
            </div>

            {/* Seasonal Modules Carousel */}
            <div className="px-4 sm:px-0 mb-8">
              <SeasonalModulesCarousel
                onModuleClick={(moduleId) => console.log('Module clicked:', moduleId)}
              />
            </div>

            {/* Style Cluster Selector */}
            <div className="px-4 sm:px-0 mb-8">
              <StyleClusterSelector
                maxSelection={3}
                onSelectionChange={(clusters) => console.log('Selected clusters:', clusters)}
              />
            </div>

            {/* Cultural Moment Banner */}
            <div className="px-4 sm:px-0 mb-8">
              <CulturalMomentBanner
                onExplore={(momentId) => console.log('Explore moment:', momentId)}
              />
            </div>

            {/* Post of the Day */}
            <div className="px-4 sm:px-0 mb-8">
              <PostOfTheDayBanner
                feedId={activeFeed}
                onViewPost={(contentId) => console.log('View post:', contentId)}
              />
            </div>

            {/* TasteRank Highlights Carousel */}
            <div className="px-4 sm:px-0 mb-8">
              <TasteRankHighlights />
            </div>

            {/* POV Intelligence Widget */}
            <div className="px-4 sm:px-0">
              <POVIntelligenceWidget className="mb-8" />
            </div>

            {/* POV Stories Section */}
            <div className="px-0 sm:px-0 mb-8">
              <POVStories compact={true} />
            </div>

            {/* Daily Rewards */}
            <div className="px-4 sm:px-0 mb-8">
              <DailyRewards />
            </div>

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

            {/* Wallet Earnings Widget */}
            <div className="px-4 sm:px-0 mb-8">
              <WalletEarningsWidget onNavigate={onPageChange || (() => {})} variant="compact" />
            </div>

            {/* Upcoming Events Widget */}
            <div className="px-4 sm:px-0 mb-8">
              <UpcomingEventsWidget onNavigate={onPageChange} maxEvents={3} />
            </div>

            {/* Trending Creators Sidebar */}
            <div className="px-4 sm:px-0 mb-8">
              <TrendingCreatorsSidebar feedId={activeFeed} />
            </div>

            {/* Live Conversations Section */}
            <div className="px-4 sm:px-0 mb-8">
              <LiveConversationsSection feedId={activeFeed} />
            </div>

            {/* Co-Shopping Prompt */}
            <div className="px-4 sm:px-0 mb-8">
              <CoShoppingPrompt feedId={activeFeed} />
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
                    testUsers: 373,
                    feedbackSubmitted: 287,
                    avgRating: 4.7
                  }
                }}
                onJoinBeta={() => console.log('Join beta clicked')}
              />
            </div>

            {/* Feed-Specific Content */}
            <div className="px-4 sm:px-0">
              <TasteFeedContentEnhanced
                feedCategory={activeFeed}
                sortMode={sortMode}
                onContentClick={handleContentClick}
                onCreatorClick={handleCreatorClick}
                onConversationJoin={handleConversationJoin}
                onCulturalMomentClick={handleCulturalMomentClick}
                showCulturalMoments={true}
                showTasteAI={true}
              />
            </div>
          </div>
          {/* End of Main Feed Column */}

          {/* Option 1: Right Sidebar - Desktop/Tablet - STANDARD UI */}
          <aside className="hidden md:block md:w-72 lg:w-80 flex-shrink-0">
            <div className="sticky top-24 space-y-4">

              {/* Trending Creators */}
              <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">🌟 Trending Creators</h3>
                  <span className="text-xs text-gray-500 dark:text-gray-400">Top 3</span>
                </div>
                <TrendingCreatorsSidebar feedId={activeFeed} compact={false} />
              </div>

              {/* Live Conversations */}
              <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">💬 Live Conversations</h3>
                  <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                    Active
                  </div>
                </div>
                <LiveConversationsSection feedId={activeFeed} compact={false} />
              </div>

              {/* Co-Shopping Prompt */}
              <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">🛒 Shop Together</h3>
                  <span className="text-xs text-gray-500 dark:text-gray-400">New</span>
                </div>
                <CoShoppingPrompt feedId={activeFeed} />
              </div>

            </div>
          </aside>
          {/* End of Right Sidebar */}

        </div>
        {/* End of Flex Container */}
      </div>
      {/* End of Container */}

      {/* Option 2: Bottom-Left Floating Cards - COMPACT */}
      <div className="fixed bottom-24 left-4 z-40 space-y-3 max-w-xs hidden md:block">
        {/* Mini Trending Creators Card */}
        <div className="bg-white/95 dark:bg-gray-900/95 rounded-xl p-3 shadow-lg border border-gray-200 dark:border-gray-800 backdrop-blur-md hover:shadow-xl transition-all">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-semibold text-gray-900 dark:text-white">🌟 Trending</h3>
            <span className="text-xs text-gray-500 dark:text-gray-400">Top 3</span>
          </div>
          <TrendingCreatorsSidebar feedId={activeFeed} compact={true} />
        </div>

        {/* Mini Live Conversations Card */}
        <div className="bg-white/95 dark:bg-gray-900/95 rounded-xl p-3 shadow-lg border border-gray-200 dark:border-gray-800 backdrop-blur-md hover:shadow-xl transition-all">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-semibold text-gray-900 dark:text-white">💬 Live Chats</h3>
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
          </div>
          <LiveConversationsSection feedId={activeFeed} compact={true} />
        </div>
      </div>

      {/* Floating Action Menu */}
      {onPageChange && (
        <div className="fixed bottom-36 right-6 z-50">
          <FloatingActionMenu
            onFacePin={handleFacePin}
            onWardrobe={handleWardrobe}
            onStyleAssist={handleStyleAssist}
            onLoop={handleLoop}
            onPOVCamera={handlePOVCamera}
            onLOOPRank={handleLOOPRank}
            onContentUpload={handleContentUpload}
          />
        </div>
      )}

      {/* Bottom Navigation */}
      {onPageChange && (
        <div className="fixed bottom-0 left-0 right-0 z-50 glass-nav border-t border-gray-100 dark:border-gray-800 shadow-premium backdrop-premium">
          <Navigation
            currentPage="feeds"
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
}
