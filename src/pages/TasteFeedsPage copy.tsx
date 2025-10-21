import React, { useState, useEffect } from 'react';
import TasteFeedSwitcher, { FeedCategory } from '../components/TasteFeedSwitcher';
import TasteFeedContent, { FeedContentItem, TrendingCreator, LiveConversation } from '../components/TasteFeedContent';
import ImmersiveContentViewer from '../components/ImmersiveContentViewer';
import { Navigation } from '../components/Navigation';
import { FloatingActionMenu } from '../components/FloatingActionMenu';
import CustomFeedCreator, { CustomFeedData } from '../components/CustomFeedCreator';

interface TasteFeedsPageProps {
  onBack?: () => void;
  onPageChange?: (page: string) => void;
  initialFeed?: string;
}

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
  initialFeed = 'fashion'
}: TasteFeedsPageProps) {
  const [activeFeed, setActiveFeed] = useState(initialFeed);
  const [sortMode, setSortMode] = useState<'taste_ranked' | 'trending' | 'newest' | 'peer_picks'>('taste_ranked');
  const [viewerOpen, setViewerOpen] = useState(false);
  const [selectedContentIndex, setSelectedContentIndex] = useState(0);
  const [showFeedCreator, setShowFeedCreator] = useState(false);
  const [customFeeds, setCustomFeeds] = useState<CustomFeedData[]>([]);

  // Update active feed when initialFeed prop changes
  useEffect(() => {
    console.log('🔄 TasteFeedsPage: initialFeed changed to:', initialFeed);
    setActiveFeed(initialFeed);
  }, [initialFeed]);

  const handleFeedChange = (feedId: string) => {
    console.log('🎯 TasteFeedsPage: Feed switch requested:', { from: activeFeed, to: feedId });
    setActiveFeed(feedId);
  };

  const categoryContent = generateCategoryContent(activeFeed);

  const handleContentClick = (item: FeedContentItem) => {
    console.log('🎬 Content clicked, opening immersive viewer:', item.title);
    const index = categoryContent.findIndex(c => c.id === item.id);
    setSelectedContentIndex(index >= 0 ? index : 0);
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
    onPageChange?.('profile');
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

  return (
    <>
      {/* Immersive Content Viewer */}
      {viewerOpen && (
        <ImmersiveContentViewer
          content={categoryContent}
          initialIndex={selectedContentIndex}
          onClose={() => setViewerOpen(false)}
        />
      )}

      {/* Custom Feed Creator Modal */}
      <CustomFeedCreator
        isOpen={showFeedCreator}
        onClose={() => setShowFeedCreator(false)}
        onCreateFeed={handleCreateFeed}
      />

      <div className="h-screen overflow-y-auto">
        <TasteFeedSwitcher
          activeFeed={activeFeed}
          onFeedChange={handleFeedChange}
          compact={false}
          onCreateFeed={() => setShowFeedCreator(true)}
        />

        <TasteFeedContent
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

      {onPageChange && (
        <>
          <Navigation currentPage="feed" onPageChange={onPageChange} />
          <div className="fixed bottom-32 right-4 z-40">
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
        </>
      )}
    </>
  );
}
