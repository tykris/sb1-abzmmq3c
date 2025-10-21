import React, { useState } from 'react';
import { ArrowLeft, Music, Wifi, Share2, BarChart, Play } from 'lucide-react';
import MusicLibrary from '../components/MusicLibrary';
import NetworkStatusIndicator from '../components/NetworkStatusIndicator';
import SharePopup from '../components/SharePopup';
import WardrobeStats from '../components/WardrobeStats';

interface ComponentShowcasePageProps {
  onBack?: () => void;
}

export const ComponentShowcasePage: React.FC<ComponentShowcasePageProps> = ({ onBack }) => {
  const [activeDemo, setActiveDemo] = useState<'music' | 'network' | 'share' | 'stats' | null>(null);
  const [showSharePopup, setShowSharePopup] = useState(false);

  // Mock data for MusicLibrary
  const mockTracks = [
    {
      id: 'track1',
      title: 'Sunset Boulevard',
      artist: 'The Vibes',
      duration: 215,
      url: '/music/track1.mp3',
      coverArt: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
      usageCount: 1523,
      totalViews: 45230,
      uniqueCreators: 234
    },
    {
      id: 'track2',
      title: 'Neon Lights',
      artist: 'Electric Dreams',
      duration: 198,
      url: '/music/track2.mp3',
      coverArt: 'https://images.pexels.com/photos/1694900/pexels-photo-1694900.jpeg',
      usageCount: 2847,
      totalViews: 89450,
      uniqueCreators: 456
    },
    {
      id: 'track3',
      title: 'Ocean Waves',
      artist: 'Coastal Sounds',
      duration: 243,
      url: '/music/track3.mp3',
      coverArt: 'https://images.pexels.com/photos/1757272/pexels-photo-1757272.jpeg',
      usageCount: 1124,
      totalViews: 34560,
      uniqueCreators: 189
    },
    {
      id: 'track4',
      title: 'City Nights',
      artist: 'Urban Echo',
      duration: 187,
      url: '/music/track4.mp3',
      coverArt: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
      usageCount: 3456,
      totalViews: 123400,
      uniqueCreators: 678
    },
    {
      id: 'track5',
      title: 'Mountain High',
      artist: 'Peak Performance',
      duration: 231,
      url: '/music/track5.mp3',
      coverArt: 'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg',
      usageCount: 892,
      totalViews: 28900,
      uniqueCreators: 145
    }
  ];

  const mockPlaylists = [
    {
      id: 'playlist1',
      title: 'Summer Vibes',
      coverImage: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
      tracks: mockTracks.slice(0, 3)
    },
    {
      id: 'playlist2',
      title: 'Night Drive',
      coverImage: 'https://images.pexels.com/photos/1694900/pexels-photo-1694900.jpeg',
      tracks: mockTracks.slice(1, 4)
    },
    {
      id: 'playlist3',
      title: 'Workout Energy',
      coverImage: 'https://images.pexels.com/photos/1757272/pexels-photo-1757272.jpeg',
      tracks: mockTracks.slice(2, 5)
    }
  ];

  // Mock data for WardrobeStats
  const mockWardrobeStats = {
    totalItems: 48,
    totalValue: 12500,
    mostWornItems: [],
    leastWornItems: [],
    styleBreakdown: {
      casual: 40,
      formal: 20,
      business: 25,
      party: 15
    },
    seasonalUsage: {
      spring: 25,
      summer: 35,
      fall: 25,
      winter: 15
    },
    occasionBreakdown: {
      everyday: 50,
      work: 30,
      special: 20
    },
    seasonalBalance: 85,
    occasionCoverage: 75
  };

  const mockMostWornItems = [
    {
      id: 'item1',
      name: 'Black Blazer',
      brand: 'Saint Laurent',
      category: 'outerwear',
      price: 2500,
      images: ['https://images.pexels.com/photos/1375736/pexels-photo-1375736.jpeg'],
      variants: [],
      tags: [],
      metadata: {
        style: ['formal'],
        occasion: ['work', 'business'],
        season: ['all'],
        timesWorn: 24
      },
      analytics: {
        views: 0,
        saves: 0,
        purchases: 0,
        highlightAppearances: 24
      }
    },
    {
      id: 'item2',
      name: 'White Sneakers',
      brand: 'Common Projects',
      category: 'shoes',
      price: 450,
      images: ['https://images.pexels.com/photos/1456705/pexels-photo-1456705.jpeg'],
      variants: [],
      tags: [],
      metadata: {
        style: ['casual'],
        occasion: ['everyday'],
        season: ['all'],
        timesWorn: 32
      },
      analytics: {
        views: 0,
        saves: 0,
        purchases: 0,
        highlightAppearances: 32
      }
    },
    {
      id: 'item3',
      name: 'Blue Jeans',
      brand: 'Levis',
      category: 'bottoms',
      price: 120,
      images: ['https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg'],
      variants: [],
      tags: [],
      metadata: {
        style: ['casual'],
        occasion: ['everyday'],
        season: ['all'],
        timesWorn: 28
      },
      analytics: {
        views: 0,
        saves: 0,
        purchases: 0,
        highlightAppearances: 28
      }
    },
    {
      id: 'item4',
      name: 'Silk Blouse',
      brand: 'Equipment',
      category: 'tops',
      price: 320,
      images: ['https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg'],
      variants: [],
      tags: [],
      metadata: {
        style: ['business'],
        occasion: ['work'],
        season: ['spring', 'summer'],
        timesWorn: 18
      },
      analytics: {
        views: 0,
        saves: 0,
        purchases: 0,
        highlightAppearances: 18
      }
    }
  ];

  const demoCards = [
    {
      id: 'music',
      title: 'Music Library',
      description: 'Browse and manage music tracks with search, playlists, and favorites',
      icon: Music,
      color: 'from-purple-500 to-blue-500'
    },
    {
      id: 'network',
      title: 'Network Status',
      description: 'Real-time network connectivity indicator with low bandwidth detection',
      icon: Wifi,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'share',
      title: 'Share Popup',
      description: 'Multi-platform sharing with copy link and social media integration',
      icon: Share2,
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'stats',
      title: 'Wardrobe Stats',
      description: 'Comprehensive wardrobe analytics with style and seasonal breakdowns',
      icon: BarChart,
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <NetworkStatusIndicator />

      {/* Header */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-lg z-20 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {onBack && (
              <button
                onClick={onBack}
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </button>
            )}
            <h1 className="text-2xl font-bold text-white">Component Showcase</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {!activeDemo ? (
          <>
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-8 mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">
                Component Library Demo
              </h2>
              <p className="text-gray-300 text-lg max-w-3xl">
                Explore interactive demonstrations of key components including music browsing,
                network status monitoring, social sharing, and wardrobe analytics.
              </p>
            </div>

            {/* Demo Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {demoCards.map(card => (
                <button
                  key={card.id}
                  onClick={() => setActiveDemo(card.id as any)}
                  className="bg-white/95 rounded-xl p-6 hover:bg-gray-800/80 transition-all duration-300 transform hover:scale-[1.02] text-left group"
                >
                  <div className={`inline-flex p-4 rounded-lg bg-gradient-to-r ${card.color} mb-4 group-hover:scale-110 transition-transform`}>
                    <card.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                  <p className="text-gray-400">{card.description}</p>
                  <div className="flex items-center text-blue-500 mt-4 group-hover:translate-x-2 transition-transform">
                    <span className="font-medium">View Demo</span>
                    <Play className="h-4 w-4 ml-2" />
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Back Button */}
            <button
              onClick={() => setActiveDemo(null)}
              className="flex items-center text-gray-400 hover:text-white transition-colors mb-6"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Showcase
            </button>

            {/* Active Demo */}
            <div className="bg-white/95 rounded-xl overflow-hidden">
              {activeDemo === 'music' && (
                <div>
                  <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 p-6 border-b border-gray-800">
                    <h2 className="text-2xl font-bold text-white mb-2">Music Library</h2>
                    <p className="text-gray-300">
                      Browse tracks, create playlists, and manage your music collection
                    </p>
                  </div>
                  <MusicLibrary
                    tracks={mockTracks}
                    playlists={mockPlaylists}
                    onSelectTrack={(track) => console.log('Selected track:', track)}
                  />
                </div>
              )}

              {activeDemo === 'network' && (
                <div className="p-8">
                  <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 p-6 rounded-xl mb-6">
                    <h2 className="text-2xl font-bold text-white mb-2">Network Status Indicator</h2>
                    <p className="text-gray-300 mb-4">
                      Monitors your internet connection and displays alerts when connectivity changes
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-gray-800/50 rounded-lg p-6">
                      <h3 className="text-white font-medium mb-3">Features:</h3>
                      <ul className="space-y-2 text-gray-300">
                        <li className="flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          <span>Real-time online/offline detection</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          <span>Low bandwidth detection using Network Information API</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          <span>Animated slide-in notifications</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          <span>Auto-hide after 3 seconds</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-blue-500/10 rounded-lg p-6 border border-blue-500/20">
                      <p className="text-blue-400 mb-2">
                        <strong>Try it:</strong> The indicator appears at the top when your connection changes.
                        To test, try disabling your network connection or switching networks.
                      </p>
                      <p className="text-gray-400 text-sm">
                        The component is already active at the top of this page!
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeDemo === 'share' && (
                <div className="p-8">
                  <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 p-6 rounded-xl mb-6">
                    <h2 className="text-2xl font-bold text-white mb-2">Share Popup</h2>
                    <p className="text-gray-300 mb-4">
                      Share content across multiple platforms with a beautiful popup interface
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-gray-800/50 rounded-lg p-6">
                      <h3 className="text-white font-medium mb-3">Features:</h3>
                      <ul className="space-y-2 text-gray-300">
                        <li className="flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          <span>Multi-platform support (Twitter, Facebook, Instagram, Messages, Email)</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          <span>Copy link with visual confirmation</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          <span>Dynamic shareable link generation</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          <span>Click outside to close</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          <span>Haptic feedback integration</span>
                        </li>
                      </ul>
                    </div>

                    <div className="flex justify-center py-12">
                      <div className="relative">
                        <button
                          onClick={() => setShowSharePopup(!showSharePopup)}
                          className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-4 rounded-full font-medium flex items-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                        >
                          <Share2 className="h-5 w-5 mr-2" />
                          Click to See Share Popup
                        </button>
                        {showSharePopup && (
                          <SharePopup
                            contentId="demo-content-123"
                            contentType="highlight"
                            position="bottom"
                            onClose={() => setShowSharePopup(false)}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeDemo === 'stats' && (
                <div>
                  <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 p-6 border-b border-gray-800">
                    <h2 className="text-2xl font-bold text-white mb-2">Wardrobe Analytics</h2>
                    <p className="text-gray-300">
                      Comprehensive statistics and insights about your wardrobe
                    </p>
                  </div>
                  <div className="p-6">
                    <WardrobeStats
                      stats={mockWardrobeStats}
                      mostWornItems={mockMostWornItems}
                      leastWornItems={[]}
                    />
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* File Locations Section */}
        <div className="mt-12 bg-white/95 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Component Locations</h2>
          <div className="space-y-4">
            <div className="bg-gray-800/50 rounded-lg p-4">
              <h3 className="text-blue-500 font-medium mb-2">MusicLibrary.tsx</h3>
              <code className="text-gray-300 text-sm">
                /tmp/cc-agent/57712004/project/src/components/MusicLibrary.tsx
              </code>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <h3 className="text-blue-500 font-medium mb-2">MusicTrack.d.ts</h3>
              <code className="text-gray-300 text-sm">
                /tmp/cc-agent/57712004/project/src/components/MusicTrack.d.ts
              </code>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <h3 className="text-blue-500 font-medium mb-2">NetworkStatusIndicator.tsx</h3>
              <code className="text-gray-300 text-sm">
                /tmp/cc-agent/57712004/project/src/components/NetworkStatusIndicator.tsx
              </code>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <h3 className="text-blue-500 font-medium mb-2">SharePopup.tsx</h3>
              <code className="text-gray-300 text-sm">
                /tmp/cc-agent/57712004/project/src/components/SharePopup.tsx
              </code>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <h3 className="text-blue-500 font-medium mb-2">WardrobeStats.tsx</h3>
              <code className="text-gray-300 text-sm">
                /tmp/cc-agent/57712004/project/src/components/WardrobeStats.tsx
              </code>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <h3 className="text-blue-500 font-medium mb-2">useNetworkStatus Hook</h3>
              <code className="text-gray-300 text-sm">
                /tmp/cc-agent/57712004/project/src/hooks/useNetworkStatus.ts
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
