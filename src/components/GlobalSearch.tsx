import React, { useState, useEffect, useRef } from 'react';
import { Search, X, TrendingUp, User, Tag, MapPin, Sparkles, ChevronRight, Mic, Home, Compass, Layers, Grid, UserCircle, ShoppingBag, Brain, Clock, Folder, Menu as MenuIcon, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface SearchResult {
  id: string;
  type: 'menu' | 'feature' | 'content' | 'user' | 'product' | 'folder' | 'trend' | 'brand' | 'location';
  title: string;
  subtitle?: string;
  image?: string;
  metadata?: any;
  action?: () => void;
  route?: string;
}

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onResultClick: (result: SearchResult) => void;
  onPageChange?: (page: string) => void;
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({ isOpen, onClose, onResultClick, onPageChange }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [aiSuggestions] = useState<string[]>([
    'Discover trends similar to your taste',
    'Find creators in your network',
    'Explore new fashion collections'
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const menuItems: SearchResult[] = [
    { id: 'feed', type: 'menu', title: 'Home Feed', subtitle: 'Your personalized content stream', route: 'feed' },
    { id: 'feedplus', type: 'feature', title: 'Feed+', subtitle: 'Enhanced feed experience', route: 'feed-plus' },
    { id: 'earnings', type: 'feature', title: 'Creator Earnings', subtitle: 'Track performance, earnings & payouts', route: 'earnings' },
    { id: 'upload', type: 'feature', title: 'Upload Content', subtitle: 'Upload POV videos, highlights & folders', route: 'feed' },
    { id: 'discover', type: 'menu', title: 'Discovery', subtitle: 'Explore new content and creators', route: 'discover' },
    { id: 'feeds', type: 'menu', title: 'Taste Feeds', subtitle: 'Curated category feeds', route: 'feeds' },
    { id: 'feed-fashion', type: 'feature', title: 'Fashion & Style Feed', subtitle: 'Your runway, your rules - trending looks & outfits', route: 'feeds?category=fashion' },
    { id: 'feed-travel', type: 'feature', title: 'Travel & Experiences Feed', subtitle: 'Explore your world - destinations & adventures', route: 'feeds?category=travel' },
    { id: 'feed-home', type: 'feature', title: 'Home & Decor Feed', subtitle: 'Design your sanctuary - interiors & DIY', route: 'feeds?category=home-decor' },
    { id: 'feed-wellness', type: 'feature', title: 'Wellness & Fitness Feed', subtitle: 'Move with intention - health & mindfulness', route: 'feeds?category=wellness' },
    { id: 'feed-beauty', type: 'feature', title: 'Beauty & Skincare Feed', subtitle: 'Your best self - makeup & skincare routines', route: 'feeds?category=beauty' },
    { id: 'feed-food', type: 'feature', title: 'Food & Dining Feed', subtitle: 'Savor every bite - recipes & restaurants', route: 'feeds?category=food' },
    { id: 'feed-parenting', type: 'feature', title: 'Parenting & Family Feed', subtitle: 'Raise your tribe - tips & family moments', route: 'feeds?category=parenting' },
    { id: 'feed-events', type: 'feature', title: 'Events & Lifestyle Feed', subtitle: 'Live your moments - festivals & celebrations', route: 'feeds?category=events' },
    { id: 'feed-culture', type: 'feature', title: 'Arts & Culture Feed', subtitle: 'Feed your mind - museums & exhibitions', route: 'feeds?category=culture' },
    { id: 'feed-music', type: 'feature', title: 'Music & Performance Feed', subtitle: 'Feel the rhythm - concerts & playlists', route: 'feeds?category=music' },
    { id: 'feed-tech', type: 'feature', title: 'Tech & Innovation Feed', subtitle: 'Stay ahead - gadgets & digital trends', route: 'feeds?category=tech' },
    { id: 'feed-sports', type: 'feature', title: 'Sports & Movement Feed', subtitle: 'Play your game - workouts & athletics', route: 'feeds?category=sports' },
    { id: 'feed-education', type: 'feature', title: 'Learning & Growth Feed', subtitle: 'Never stop learning - courses & career development', route: 'feeds?category=education' },
    { id: 'feed-sustainable', type: 'feature', title: 'Sustainable Living Feed', subtitle: 'Live sustainably - eco-friendly choices & zero waste', route: 'feeds?category=sustainable' },
    { id: 'taste-challenges', type: 'feature', title: 'Trend Challenges', subtitle: 'Compete in style challenges with prizes', route: 'feeds' },
    { id: 'taste-post-of-day', type: 'feature', title: 'Post of the Day', subtitle: 'Daily featured content selected by AI or community', route: 'feeds' },
    { id: 'taste-cultural-moments', type: 'feature', title: 'Cultural Moments', subtitle: 'Brand-sponsored seasonal events and partnerships', route: 'feeds' },
    { id: 'taste-shopping', type: 'feature', title: 'Taste Feeds Shopping', subtitle: 'Shop from Clone Tree, Wardrobe AI, and services', route: 'feeds' },
    { id: 'taste-ai-personalization', type: 'feature', title: 'Taste AI Personalization', subtitle: '5-factor AI scoring for your perfect feed', route: 'feeds' },
    { id: 'facepin', type: 'feature', title: 'Face Pin', subtitle: 'Identity protection & monetization', route: 'face-pin' },
    { id: 'facepin-kpi', type: 'feature', title: 'Face Pin: KPI Analytics', subtitle: 'Real-time metrics: consent, royalties, cultural carry index', route: 'facepin-kpi' },
    { id: 'facepin-consent', type: 'feature', title: 'Face Pin: Consent Tickets', subtitle: 'Manage appearance approvals with scope control', route: 'face-pin' },
    { id: 'facepin-attribution', type: 'feature', title: 'Face Pin: Attribution Graph', subtitle: 'Track your face across content lifecycle', route: 'face-pin' },
    { id: 'facepin-presence', type: 'feature', title: 'Face Pin: Presence Score', subtitle: '0-1000 influence rating for LOOPRank', route: 'face-pin' },
    { id: 'loop', type: 'feature', title: 'LOOP Memory', subtitle: 'Context and memory system', route: 'loop' },
    { id: 'looprank', type: 'feature', title: 'LOOP Rank', subtitle: 'Social scoring and influence', route: 'looprank' },
    { id: 'tastelab', type: 'feature', title: 'Taste Lab', subtitle: 'AI taste profiling and quiz', route: 'taste-lab' },
    { id: 'ai-recommendations', type: 'feature', title: 'AI Recommendations', subtitle: 'Personalized content & product suggestions', route: 'ai-recommendations' },
    { id: 'ai-persona-match', type: 'feature', title: 'AI Persona Matching', subtitle: 'Find users with similar taste profiles', route: 'ai-recommendations' },
    { id: 'ai-trending', type: 'feature', title: 'AI Trending Insights', subtitle: 'Real-time trend detection and momentum tracking', route: 'ai-recommendations' },
    { id: 'ai-style-assist', type: 'feature', title: 'AI Style Assistant', subtitle: 'Chat-based shopping and style recommendations', route: 'ai-recommendations' },
    { id: 'marketplace', type: 'menu', title: 'Marketplace', subtitle: 'Shop and discover products', route: 'marketplace' },
    { id: 'storefronts', type: 'feature', title: 'Storefronts', subtitle: 'Brand and creator stores', route: 'storefronts' },
    { id: 'wallet', type: 'feature', title: 'Digital Wallet', subtitle: 'Earnings and transactions', route: 'wallet' },
    { id: 'send-invoice', type: 'feature', title: 'Send Invoice / Pay Request', subtitle: 'Request payment from friends or Clique+', route: 'wallet' },
    { id: 'send-to-friend', type: 'feature', title: 'Send Cart to Friend', subtitle: 'Let friends pay for your cart (checkout)', route: 'marketplace' },
    { id: 'remote-invoice', type: 'feature', title: 'Remote Invoice System', subtitle: 'Split payments, auto-release, 0-20% platform share', route: 'wallet' },
    { id: 'profile', type: 'menu', title: 'Profile', subtitle: 'Your account and settings', route: 'profile' },
    { id: 'vendor-dashboard', type: 'feature', title: 'Vendor Dashboard', subtitle: 'Manage products and inventory', route: 'vendor-dashboard' },
    { id: 'data-connect', type: 'feature', title: 'Activate Platform', subtitle: 'Power up your mall with sample data', route: 'data-connect' },
    { id: 'system-test', type: 'feature', title: 'System Tests', subtitle: 'Run diagnostics and verify features', route: 'system-test' },
    { id: 'cultural', type: 'feature', title: 'Cultural Sensitivity', subtitle: 'Cultural context and education', route: 'cultural-sensitivity' },
    { id: 'povmemory', type: 'feature', title: 'POV Memory Palace', subtitle: 'Content memory and organization', route: 'pov-memory' },
    { id: 'tasterank', type: 'feature', title: 'TasteRank Highlights', subtitle: 'Top trending content by TasteRank score', route: 'feed' },
    { id: 'peerpicks', type: 'feature', title: 'Peer Picks', subtitle: 'Curated recommendations from trusted peers', route: 'feed' },
    { id: 'clonecapsule', type: 'feature', title: 'Clone Capsule', subtitle: 'Shoppable UGC bundles', route: 'feed' },
    { id: 'tastetrials', type: 'feature', title: 'Taste Trials', subtitle: 'Early access product drops', route: 'feed' },
    { id: 'trendmap', type: 'feature', title: 'TrendMap Snapshots', subtitle: 'City-specific trend intelligence', route: 'feed' },
    { id: 'wardrobe', type: 'feature', title: 'Wardrobe Capsules', subtitle: 'AI-curated digital wardrobes', route: 'feed' },
    { id: 'highlightfolders', type: 'feature', title: 'Highlight Folders', subtitle: 'Multi-angle story containers', route: 'feed' },
    { id: 'peerreviews', type: 'feature', title: 'Peer Reviews', subtitle: 'Verified reviews with credibility scoring', route: 'feed' },
    { id: 'conversations', type: 'feature', title: 'Conversations', subtitle: 'Interest-based real-time chat', route: 'feed' },
    { id: 'clonetree', type: 'feature', title: 'Clone Tree Highlights', subtitle: 'Visual viral lineage tracking', route: 'feed' },
    { id: 'brandspotlights', type: 'feature', title: 'Brand Spotlights', subtitle: 'Featured brand campaigns and events', route: 'feed' },
    { id: 'tastesearch', type: 'feature', title: 'Taste Search Spotlight', subtitle: 'Real-time search-driven trending feed', route: 'feed' },
    { id: 'povstories', type: 'feature', title: 'POV Stories', subtitle: 'First-person cultural experiences', route: 'feed' },
    { id: 'stylenode', type: 'feature', title: 'Style Node Showcase', subtitle: 'Registered cultural signatures & licensing', route: 'feed' },
    { id: 'seasonal-hub', type: 'feature', title: 'Seasonal Hub™', subtitle: 'Your living cultural calendar - plan vacations, events & experiences', route: 'seasonal-hub' },
    { id: 'living-products', type: 'feature', title: 'Living Products™', subtitle: 'Real-time product journey from POV to checkout', route: 'feed' },
    { id: 'moment-map', type: 'feature', title: 'Moment Map', subtitle: 'Track products across all POVs and contexts', route: 'feed' },
    { id: 'visual-search', type: 'feature', title: 'Visual Search', subtitle: 'Tap any product in content to shop instantly', route: 'feed' },
    { id: 'live-clones', type: 'feature', title: 'Live Clone Tracking', subtitle: 'See product popularity across remixes in real-time', route: 'feed' },
    { id: 'shop-now', type: 'feature', title: 'Shop Now Button', subtitle: 'Universal shopping from any content card', route: 'feed' },
    { id: 'seasonal-personalization', type: 'feature', title: 'Seasonal Personalization', subtitle: '4-tap smart planning: Who, When, Vibe, Budget', route: 'seasonal-hub' },
    { id: 'seasonal-budget', type: 'feature', title: 'Budget & Constraints', subtitle: 'AI-powered budget optimization with smart splits', route: 'seasonal-hub' },
    { id: 'seasonal-vacation', type: 'feature', title: 'Vacation Season', subtitle: 'Plan your perfect getaway with AI recommendations', route: 'seasonal-hub' },
    { id: 'seasonal-wedding', type: 'feature', title: 'Wedding Week', subtitle: 'Coordinate outfits for multi-day celebrations', route: 'seasonal-hub' },
    { id: 'seasonal-festival', type: 'feature', title: 'Festival Fits', subtitle: 'Coordinate group looks for music festivals', route: 'seasonal-hub' },
    { id: 'calendar', type: 'menu', title: 'FinePOSEY Calendar', subtitle: 'Cultural orchestration & time as a layer', route: 'calendar' },
    { id: 'calendar-events', type: 'feature', title: 'Calendar Events', subtitle: 'View and manage all your events', route: 'calendar' },
    { id: 'calendar-holds', type: 'feature', title: 'Hold Requests', subtitle: 'Request and manage date holds', route: 'calendar' },
    { id: 'calendar-availability', type: 'feature', title: 'Date Availability', subtitle: 'Check availability and conflicts', route: 'calendar' },
    { id: 'calendar-export', type: 'feature', title: 'Export Calendar (.ics)', subtitle: 'Sync with Google, Apple, Outlook calendars', route: 'calendar' },
  ];

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const stored = localStorage.getItem('recentSearches');
    if (stored) {
      setRecentSearches(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const searchTimeout = setTimeout(() => {
      performSearch(query);
    }, 300);

    return () => clearTimeout(searchTimeout);
  }, [query]);

  const performSearch = async (searchQuery: string) => {
    setIsSearching(true);

    try {
      const searchLower = searchQuery.toLowerCase();
      const dbResults: SearchResult[] = [];

      const [contentData, productsData, usersData] = await Promise.all([
        supabase
          .from('taste_feed_content')
          .select('*')
          .or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`)
          .limit(10),
        supabase
          .from('products')
          .select('*')
          .or(`name.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`)
          .eq('is_published', true)
          .limit(10),
        supabase
          .from('users')
          .select('*')
          .or(`display_name.ilike.%${searchQuery}%,bio.ilike.%${searchQuery}%`)
          .limit(10)
      ]);

      if (contentData.data) {
        dbResults.push(...contentData.data.map((item: any) => ({
          id: item.id,
          type: 'content' as const,
          title: item.title || 'Untitled Content',
          subtitle: `${item.creator_name || 'Creator'} • ${item.views || 0} views`,
          image: item.media_url,
          metadata: { category: item.primary_feed_id }
        })));
      }

      if (productsData.data) {
        dbResults.push(...productsData.data.map((item: any) => ({
          id: item.id,
          type: 'product' as const,
          title: item.name,
          subtitle: `$${item.base_price} • ${item.category || 'Product'}`,
          image: item.images?.[0]?.url || item.images?.[0],
        })));
      }

      if (usersData.data) {
        dbResults.push(...usersData.data.map((item: any) => ({
          id: item.id,
          type: 'user' as const,
          title: item.display_name || 'User',
          subtitle: `${item.bio || 'Creator'}`,
          image: item.avatar_url,
          metadata: { verified: item.verified || false }
        })));
      }

      const filteredMenu = menuItems.filter(result =>
        result.title.toLowerCase().includes(searchLower) ||
        result.subtitle?.toLowerCase().includes(searchLower)
      );

      setResults([...filteredMenu, ...dbResults]);
    } catch (error) {
      console.error('Search error:', error);
      const filteredMenu = menuItems.filter(result =>
        result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.subtitle?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setResults(filteredMenu);
    } finally {
      setIsSearching(false);
    }
  };

  const handleResultClick = (result: SearchResult) => {
    if (query.trim()) {
      const searches = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
      setRecentSearches(searches);
      localStorage.setItem('recentSearches', JSON.stringify(searches));
    }

    if (result.route && onPageChange) {
      onPageChange(result.route);
      onClose();
      setQuery('');
    } else if (result.action) {
      result.action();
      onClose();
      setQuery('');
    } else {
      onResultClick(result);
      setQuery('');
    }
  };

  const handleRecentSearchClick = (search: string) => {
    setQuery(search);
  };

  const handleClearRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  const handleVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();

      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQuery(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      alert('Voice search is not supported in your browser');
    }
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'menu':
        return MenuIcon;
      case 'feature':
        return Sparkles;
      case 'user':
        return User;
      case 'trend':
        return TrendingUp;
      case 'location':
        return MapPin;
      case 'brand':
        return Sparkles;
      case 'product':
        return Tag;
      case 'folder':
        return Folder;
      default:
        return Search;
    }
  };

  const getCategoryLabel = (type: string) => {
    switch (type) {
      case 'menu':
        return 'Navigation';
      case 'feature':
        return 'Feature';
      case 'content':
        return 'Content';
      case 'user':
        return 'Creator';
      case 'product':
        return 'Product';
      case 'folder':
        return 'Collection';
      case 'trend':
        return 'Trending';
      case 'brand':
        return 'Brand';
      default:
        return 'Result';
    }
  };

  const groupedResults = results.reduce((acc, result) => {
    const category = getCategoryLabel(result.type);
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(result);
    return acc;
  }, {} as Record<string, SearchResult[]>);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-0" onClick={onClose}></div>

      <div className="absolute top-0 left-0 right-0 bg-white dark:bg-gray-900 shadow-2xl animate-slide-down">
        <div className="max-w-4xl mx-auto">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search features, content, creators, products..."
                  className="w-full pl-12 pr-20 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-purple-500 dark:focus:border-purple-400 focus:outline-none text-lg transition-all duration-300"
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                  {query && (
                    <button
                      onClick={() => setQuery('')}
                      className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
                    >
                      <X className="w-4 h-4 text-gray-500" />
                    </button>
                  )}
                  <button
                    onClick={handleVoiceSearch}
                    className={`p-2 rounded-full transition-all ${
                      isListening
                        ? 'bg-red-500 text-white animate-pulse'
                        : 'hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500'
                    }`}
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-4 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-semibold transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>

          <div className="max-h-[70vh] overflow-y-auto">
            {isSearching ? (
              <div className="p-12 text-center">
                <div className="inline-block w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 text-gray-600 dark:text-gray-400">Searching...</p>
              </div>
            ) : query && results.length > 0 ? (
              <div className="p-4 space-y-6">
                {Object.entries(groupedResults).map(([category, categoryResults]) => (
                  <div key={category}>
                    <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-4 mb-3">
                      {category}
                    </h3>
                    <div className="space-y-1">
                      {categoryResults.map((result) => {
                        const Icon = getResultIcon(result.type);
                        return (
                          <button
                            key={result.id}
                            onClick={() => handleResultClick(result)}
                            className="w-full flex items-center space-x-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-colors text-left group"
                          >
                            {result.image ? (
                              <img
                                src={result.image}
                                alt={result.title}
                                className="w-12 h-12 rounded-lg object-cover"
                              />
                            ) : (
                              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                                <Icon className="w-6 h-6 text-white" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-2">
                                <h4 className="font-semibold text-gray-900 dark:text-white truncate">
                                  {result.title}
                                </h4>
                                {result.metadata?.verified && (
                                  <Sparkles className="w-4 h-4 text-blue-500 flex-shrink-0" />
                                )}
                              </div>
                              {result.subtitle && (
                                <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                                  {result.subtitle}
                                </p>
                              )}
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : query && results.length === 0 ? (
              <div className="p-12 text-center">
                <Search className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No results found for "{query}"</p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                  Try different keywords or use voice search
                </p>
              </div>
            ) : (
              <div className="p-4 space-y-6">
                {aiSuggestions.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-4 mb-3 flex items-center space-x-2">
                      <Brain className="w-4 h-4" />
                      <span>AI Suggestions (Based on LOOP Memory)</span>
                    </h3>
                    <div className="space-y-1">
                      {aiSuggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => handleRecentSearchClick(suggestion)}
                          className="w-full flex items-center space-x-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-colors text-left group"
                        >
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-white" />
                          </div>
                          <span className="flex-1 text-gray-900 dark:text-white">{suggestion}</span>
                          <ChevronRight className="w-5 h-5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {recentSearches.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between px-4 mb-3">
                      <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>Recent Searches</span>
                      </h3>
                      <button
                        onClick={handleClearRecent}
                        className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
                      >
                        Clear
                      </button>
                    </div>
                    <div className="space-y-1">
                      {recentSearches.map((search, index) => (
                        <button
                          key={index}
                          onClick={() => handleRecentSearchClick(search)}
                          className="w-full flex items-center space-x-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-colors text-left group"
                        >
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                            <Search className="w-5 h-5 text-gray-500" />
                          </div>
                          <span className="flex-1 text-gray-900 dark:text-white">{search}</span>
                          <ChevronRight className="w-5 h-5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
