import React, { useState, useEffect } from 'react';
import { Brain, Sparkles, TrendingUp, Eye, Zap, Target, Lightbulb, BarChart3, Crown, DollarSign, Users, Globe, Camera, Play, Star, Gift, Download, Plus, Calendar, Clock, MapPin, Palette, Heart, ShoppingBag, Layers, Database, Cpu, Wifi, FileText, Search, GitBranch, Shield, Check, Copy, Award, Castle, GraduationCap } from 'lucide-react';
import { useWardrobe } from '../hooks/useWardrobe';
import { useTasteLab } from '../hooks/useTasteLab';
import { useAppContext } from '../context/AppContext';
import { useInteractionTracker } from '../hooks/useInteractionTracker';
import { usePOVMemoryPalace } from '../hooks/usePOVMemoryPalace';
import { POVIdeasTab } from './POVIdeasTab';
import { POVMemoryPalace } from './POVMemoryPalace';

interface POVConcept {
  id: string;
  title: string;
  description: string;
  visualMockup: string;
  textPrompt: string;
  emoji: string;
  difficulty: 'easy' | 'medium' | 'advanced';
  uniquenessScore: number;
  estimatedEngagement: number;
  itemId: string;
  itemName: string;
  itemBrand: string;
  itemCategory: string;
  culturalContext?: string;
  monetizationPotential: {
    brandSponsorship: number;
    creatorRoyalties: number;
    premiumPacks: number;
  };
}

interface TrendingPOVPack {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  conceptCount: number;
  price: number;
  currency: 'USD' | 'tokens';
  category: string;
  trending: boolean;
  examples: string[];
  type: 'ai_curated' | 'seasonal' | 'premium';
  features?: string[];
  includes?: {
    storyboards?: number;
    lightingGuides?: number;
    shotLists?: number;
    referenceShots?: number;
  };
}

interface BrandChallenge {
  id: string;
  brandName: string;
  brandLogo: string;
  challengeTitle: string;
  description: string;
  reward: number;
  currency: 'USD' | 'tokens';
  deadline: Date;
  participantCount: number;
  isActive: boolean;
  requirements: string[];
}

interface WardrobeItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  imageUrl: string;
  style: string[];
  colors: string[];
  culturalOrigin?: string;
  price: number;
}

interface POVGalleryItem {
  id: string;
  creatorName: string;
  creatorAvatar: string;
  thumbnailUrl: string;
  approach: string;
  views: number;
  cloneCount: number;
  isOriginator: boolean;
  isRemix: boolean;
  originalPOVId?: string;
}

export const POVAIHub: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'home' | 'generate' | 'inspiration' | 'differentiate' | 'memory-palaces'>('home');
  const [activeTab, setActiveTab] = useState<'brand-toolkit' | 'clique-intelligence'>('brand-toolkit');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterCategory, setFilterCategory] = useState<'all' | 'wardrobe' | 'wishlist' | 'trending'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [povConcepts, setPovConcepts] = useState<POVConcept[]>([]);
  const [trendingPacks, setTrendingPacks] = useState<TrendingPOVPack[]>([]);
  const [brandChallenges, setBrandChallenges] = useState<BrandChallenge[]>([]);
  const [povGallery, setPovGallery] = useState<POVGalleryItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<WardrobeItem | null>(null);
  const [showPOVIdeas, setShowPOVIdeas] = useState(false);
  const [showMemoryPalace, setShowMemoryPalace] = useState(false);
  const [selectedMemoryPalace, setSelectedMemoryPalace] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [sortBy, setSortBy] = useState<'newest' | 'engagement' | 'uniqueness' | 'monetization'>('engagement');
  const [generateContext, setGenerateContext] = useState({
    selectedProduct: '',
    occasion: '',
    mood: '',
    location: '',
    styleKeywords: ''
  });

  const { items: wardrobeItems } = useWardrobe();
  const { styleDecks } = useTasteLab();
  const { state, addCultureTokens } = useAppContext();
  const { trackInteraction } = useInteractionTracker();
  
  const {
    memoryPalaces,
    createMemoryPalace,
    analyzeMemoryResonance,
    getVisitAnalytics,
    getCulturalImpactMetrics
  } = usePOVMemoryPalace();

  useEffect(() => {
    loadPOVAIData();
  }, []);

  const loadPOVAIData = async () => {
    setIsGenerating(true);
    
    // Load trending POV packs
    const mockTrendingPacks: TrendingPOVPack[] = [
      {
        id: 'pack_festival',
        name: 'Festival POV Pack',
        description: 'Creative concepts for music festivals and cultural events',
        coverImage: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
        conceptCount: 12,
        price: 19.99,
        currency: 'USD',
        category: 'events',
        trending: true,
        examples: ['Sunset stage POV', 'Backstage artist meet', 'Crowd energy capture'],
        type: 'ai_curated'
      },
      {
        id: 'pack_luxury_street',
        name: 'Luxury Street POV Pack',
        description: 'High-end fashion meets authentic street culture',
        coverImage: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        conceptCount: 8,
        price: 24.99,
        currency: 'USD',
        category: 'fashion',
        trending: true,
        examples: ['Designer meets graffiti', 'Luxury in local markets', 'Street art backdrop'],
        type: 'premium'
      },
      {
        id: 'pack_cultural_fusion',
        name: 'Cultural Fusion POV Pack',
        description: 'Respectful cross-cultural style exploration',
        coverImage: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
        conceptCount: 15,
        price: 29.99,
        currency: 'USD',
        category: 'culture',
        trending: false,
        examples: ['Traditional meets modern', 'Cultural appreciation', 'Heritage storytelling'],
        type: 'seasonal'
      }
    ];

    // Load brand challenges
    const mockBrandChallenges: BrandChallenge[] = [
      {
        id: 'challenge_prada',
        brandName: 'Prada',
        brandLogo: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        challengeTitle: 'Prada POV Week: Try the rooftop spin!',
        description: 'Show your Prada pieces in unexpected rooftop settings. Best POVs win exclusive Milan Fashion Week access.',
        reward: 5000,
        currency: 'USD',
        deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        participantCount: 234,
        isActive: true,
        requirements: ['Own Prada item', 'Rooftop location', 'Original concept']
      },
      {
        id: 'challenge_mejuri',
        brandName: 'Mejuri',
        brandLogo: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
        challengeTitle: 'Everyday Luxury Challenge',
        description: 'Show how Mejuri jewelry elevates your daily moments. Focus on authentic, unposed lifestyle.',
        reward: 1500,
        currency: 'USD',
        deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
        participantCount: 156,
        isActive: true,
        requirements: ['Mejuri jewelry', 'Everyday setting', 'Natural lighting']
      }
    ];

    // Load POV gallery
    const mockPOVGallery: POVGalleryItem[] = [
      {
        id: 'gallery_1',
        creatorName: 'Sofia Milano',
        creatorAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        approach: 'Mirror Transformation',
        views: 45600,
        cloneCount: 234,
        isOriginator: true,
        isRemix: false
      },
      {
        id: 'gallery_2',
        creatorName: 'Street Style Maven',
        creatorAvatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
        approach: 'Urban Contrast',
        views: 23100,
        cloneCount: 89,
        isOriginator: false,
        isRemix: true,
        originalPOVId: 'gallery_1'
      }
    ];

    setTrendingPacks(mockTrendingPacks);
    setBrandChallenges(mockBrandChallenges);
    setPovGallery(mockPOVGallery);
    
    await generatePOVConcepts();
    setIsGenerating(false);
  };

  const generatePOVConcepts = async () => {
    // Generate concepts for wardrobe items
    const mockConcepts: POVConcept[] = wardrobeItems.slice(0, 6).map((item, index) => ({
      id: `concept_${item.id}`,
      title: `${['Mirror', 'Rooftop', 'Cultural', 'Urban', 'Heritage', 'Confidence'][index]} POV`,
      description: `AI-generated concept for your ${item.name}`,
      visualMockup: item.imageUrl,
      textPrompt: `POV: You're showcasing your ${item.name} in a ${['mirror transformation', 'rooftop setting', 'cultural moment', 'urban environment', 'heritage context', 'confidence-building'][index]} scene.`,
      emoji: ['🔥', '🌅', '🎭', '🏙️', '🇮🇹', '✨'][index],
      difficulty: ['easy', 'medium', 'advanced'][index % 3] as 'easy' | 'medium' | 'advanced',
      uniquenessScore: 0.7 + Math.random() * 0.3,
      estimatedEngagement: 0.8 + Math.random() * 0.2,
      itemId: item.id,
      itemName: item.name,
      itemBrand: item.brand,
      itemCategory: item.category,
      culturalContext: item.culturalOrigin,
      monetizationPotential: {
        brandSponsorship: Math.floor(Math.random() * 4000) + 1000,
        creatorRoyalties: Math.floor(Math.random() * 20) + 5,
        premiumPacks: Math.floor(Math.random() * 20) + 9.99
      }
    }));

    setPovConcepts(mockConcepts);
  };

  const generateNewPOV = async () => {
    if (!generateContext.selectedProduct) return;

    setIsGenerating(true);
    
    // Simulate AI generation based on context
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const selectedItem = wardrobeItems.find(item => item.id === generateContext.selectedProduct);
    if (selectedItem) {
      const newConcepts: POVConcept[] = [
        {
          id: `generated_1_${Date.now()}`,
          title: '💃 Dance POV',
          description: 'Slow-motion twirl on rooftop balcony',
          visualMockup: selectedItem.imageUrl,
          textPrompt: `POV: You're on a rooftop balcony as the sun sets. You do a slow-motion twirl in your ${selectedItem.name}, the fabric flowing perfectly in the evening breeze.`,
          emoji: '💃',
          difficulty: 'medium',
          uniquenessScore: 0.89,
          estimatedEngagement: 0.94,
          itemId: selectedItem.id,
          itemName: selectedItem.name,
          itemBrand: selectedItem.brand,
          itemCategory: selectedItem.category,
          monetizationPotential: {
            brandSponsorship: 2500,
            creatorRoyalties: 15,
            premiumPacks: 19.99
          }
        },
        {
          id: `generated_2_${Date.now()}`,
          title: '🎥 Cinematic POV',
          description: 'Pan-up shot in dimly lit cocktail lounge',
          visualMockup: selectedItem.imageUrl,
          textPrompt: `POV: You're in a dimly lit cocktail lounge. The camera slowly pans up from your ${selectedItem.name} as jazz music plays in the background.`,
          emoji: '🎥',
          difficulty: 'advanced',
          uniquenessScore: 0.92,
          estimatedEngagement: 0.91,
          itemId: selectedItem.id,
          itemName: selectedItem.name,
          itemBrand: selectedItem.brand,
          itemCategory: selectedItem.category,
          monetizationPotential: {
            brandSponsorship: 3200,
            creatorRoyalties: 18,
            premiumPacks: 24.99
          }
        },
        {
          id: `generated_3_${Date.now()}`,
          title: '🌸 Soft POV',
          description: 'Candid laugh at a Paris café, daylight glow',
          visualMockup: selectedItem.imageUrl,
          textPrompt: `POV: You're at a charming Paris café. Natural daylight creates a soft glow as you share a genuine laugh with friends, your ${selectedItem.name} catching the light beautifully.`,
          emoji: '🌸',
          difficulty: 'easy',
          uniquenessScore: 0.85,
          estimatedEngagement: 0.88,
          itemId: selectedItem.id,
          itemName: selectedItem.name,
          itemBrand: selectedItem.brand,
          itemCategory: selectedItem.category,
          monetizationPotential: {
            brandSponsorship: 1800,
            creatorRoyalties: 12,
            premiumPacks: 16.99
          }
        }
      ];

      setPovConcepts(prev => [...newConcepts, ...prev]);
      setActiveSection('home');
    }
    
    setIsGenerating(false);
    addCultureTokens(15);
  };

  const renderHomeScreen = () => (
    <div className="space-y-8">
      {/* Your Wardrobe POVs */}
      <div className="glass-card p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-headline text-2xl text-gray-900">Your Wardrobe POVs</h2>
            <p className="text-body-premium text-gray-600">AI POV ideas for items you already cloned or bought</p>
          </div>
          <button
            onClick={() => setActiveSection('generate')}
            className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-apple-xl hover:from-purple-700 hover:to-blue-700 tesla-transition font-medium shadow-floating hover:shadow-tesla"
          >
            <Plus className="w-4 h-4" />
            <span>Generate New</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {povConcepts.slice(0, 6).map((concept) => (
            <div key={concept.id} className="glass-apple overflow-hidden hover-lift cursor-pointer">
              <div className="relative h-48">
                <img
                  src={concept.visualMockup}
                  alt={concept.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                <div className="absolute top-3 left-3">
                  <div className="bg-black/60 backdrop-blur-sm text-white px-3 py-2 rounded-full flex items-center space-x-2">
                    <span className="text-lg">{concept.emoji}</span>
                    <span className="font-bold text-sm">{concept.title}</span>
                  </div>
                </div>
                
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="bg-black/60 backdrop-blur-sm text-white p-3 rounded-xl">
                    <div className="font-medium text-sm">{concept.itemName}</div>
                    <div className="text-xs text-white/80">{concept.itemBrand}</div>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <p className="text-gray-600 text-sm mb-3">{concept.description}</p>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-purple-600">
                    {Math.round(concept.estimatedEngagement * 100)}% engagement
                  </div>
                  <button className="bg-purple-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                    Create POV
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trending POV Packs */}
      <div className="glass-card p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-headline text-2xl text-gray-900">Trending POV Packs</h2>
            <p className="text-body-premium text-gray-600">Curated by Taste AI from community trends</p>
          </div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <span className="text-sm font-medium text-green-600">Live Trending</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trendingPacks.map((pack) => (
            <div key={pack.id} className="glass-apple overflow-hidden hover-lift">
              <div className="relative h-40">
                <img
                  src={pack.coverImage}
                  alt={pack.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {pack.trending && (
                  <div className="absolute top-3 right-3">
                    <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                      <TrendingUp className="w-3 h-3" />
                      <span>Trending</span>
                    </div>
                  </div>
                )}
                
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="bg-black/60 backdrop-blur-sm text-white p-3 rounded-xl">
                    <h3 className="font-bold text-sm">{pack.name}</h3>
                    <p className="text-xs text-white/80">{pack.conceptCount} concepts</p>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <p className="text-gray-600 text-sm mb-3">{pack.description}</p>
                
                <div className="space-y-2 mb-4">
                  {pack.examples.slice(0, 2).map((example, index) => (
                    <div key={index} className="text-xs text-gray-500 flex items-center space-x-2">
                      <div className="w-1 h-1 bg-purple-500 rounded-full"></div>
                      <span>{example}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-purple-600">
                    ${pack.price}
                  </div>
                  <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-purple-700 hover:to-blue-700 transition-colors">
                    Get Pack
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Brand-Sponsored POV Challenges */}
      <div className="glass-card p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-headline text-2xl text-gray-900">Brand-Sponsored POV Challenges</h2>
            <p className="text-body-premium text-gray-600">Exclusive challenges with real rewards</p>
          </div>
          <div className="flex items-center space-x-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            <span className="text-sm font-medium text-yellow-600">Sponsored</span>
          </div>
        </div>
        
        <div className="space-y-6">
          {brandChallenges.map((challenge) => (
            <div key={challenge.id} className="glass-apple p-6 hover-lift">
              <div className="flex items-start space-x-4">
                <img
                  src={challenge.brandLogo}
                  alt={challenge.brandName}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="text-headline text-xl text-gray-900">{challenge.challengeTitle}</h3>
                      <p className="text-sm text-gray-600">by {challenge.brandName}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">${challenge.reward.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Reward</div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4">{challenge.description}</p>
                  
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">{challenge.participantCount}</div>
                      <div className="text-xs text-gray-600">Participants</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">
                        {Math.ceil((challenge.deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24))}
                      </div>
                      <div className="text-xs text-gray-600">Days Left</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-orange-600">{challenge.requirements.length}</div>
                      <div className="text-xs text-gray-600">Requirements</div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {challenge.requirements.map((req, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                        {req}
                      </span>
                    ))}
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-colors font-medium">
                    Join Challenge
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderGenerateSection = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-display text-3xl text-gray-900 mb-4">Generate New POV</h2>
        <p className="text-body-premium text-xl text-gray-600">AI-powered creative concepts for any item</p>
      </div>
      
      {/* Input Form */}
      <div className="glass-card p-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Product/Item/Experience *
            </label>
            <select
              value={generateContext.selectedProduct}
              onChange={(e) => setGenerateContext(prev => ({ ...prev, selectedProduct: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-apple-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Select from Closet, Catalog, or Wishlist</option>
              <optgroup label="Your Wardrobe">
                {wardrobeItems.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} by {item.brand}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Occasion (optional)</label>
              <input
                type="text"
                value={generateContext.occasion}
                onChange={(e) => setGenerateContext(prev => ({ ...prev, occasion: e.target.value }))}
                placeholder="Date night, work meeting, party..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mood (optional)</label>
              <input
                type="text"
                value={generateContext.mood}
                onChange={(e) => setGenerateContext(prev => ({ ...prev, mood: e.target.value }))}
                placeholder="Confident, playful, sophisticated..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location (optional)</label>
              <input
                type="text"
                value={generateContext.location}
                onChange={(e) => setGenerateContext(prev => ({ ...prev, location: e.target.value }))}
                placeholder="Rooftop, café, museum..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Style Keywords (optional)</label>
              <input
                type="text"
                value={generateContext.styleKeywords}
                onChange={(e) => setGenerateContext(prev => ({ ...prev, styleKeywords: e.target.value }))}
                placeholder="Minimalist, bold, cultural..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <button
            onClick={generateNewPOV}
            disabled={!generateContext.selectedProduct || isGenerating}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-apple-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed tesla-transition font-medium shadow-floating hover:shadow-tesla flex items-center justify-center space-x-2"
          >
            {isGenerating ? (
              <>
                <Brain className="w-5 h-5 animate-spin" />
                <span>AI Generating 3-5 Concepts...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate POV Concepts (+15 tokens)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Concepts Preview */}
      {povConcepts.length > 0 && (
        <div className="glass-card p-8">
          <h3 className="text-headline text-xl text-gray-900 mb-6">Latest Generated Concepts</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {povConcepts.slice(0, 3).map((concept) => (
              <div key={concept.id} className="border border-gray-200 rounded-xl p-4 hover:border-purple-300 transition-colors">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-2xl">{concept.emoji}</span>
                  <div>
                    <h4 className="font-bold text-gray-900">{concept.title}</h4>
                    <p className="text-sm text-gray-600">{concept.itemName}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-3">{concept.textPrompt}</p>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-purple-600">
                    {Math.round(concept.uniquenessScore * 100)}% unique
                  </div>
                  <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Style Node Registry™ */}
      {activeSection === 'generate' && selectedItem && povConcepts.length > 0 && (
        <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-apple-3xl p-6 border border-indigo-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
              <Database className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-headline text-lg text-gray-900">Style Node Registry™</h3>
              <p className="text-sm text-gray-600">Register trending POV concepts as cultural IP</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {povConcepts.slice(0, 2).map((concept) => (
              <div key={concept.id} className="bg-white rounded-apple-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900">{concept.title}</h4>
                    <p className="text-sm text-gray-600">Trending potential: {Math.round(concept.uniquenessScore * 100)}%</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-indigo-600">
                      {Math.floor(Math.random() * 50) + 20} similar POVs
                    </div>
                    <div className="text-xs text-gray-500">in network</div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-3 mb-3">
                  <div className="flex items-center space-x-2 mb-1">
                    <Star className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm font-medium text-yellow-900">AI Suggestion:</span>
                  </div>
                  <p className="text-sm text-yellow-800">
                    "This POV is trending. Do you want to register it as a Style Node™?"
                  </p>
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      console.log('Registering Style Node™:', concept.title);
                      // Track Style Node™ registration
                      trackInteraction('style_node_register', 'folder', 'save', {
                        conceptId: concept.id,
                        conceptTitle: concept.title,
                        uniquenessScore: concept.uniquenessScore
                      });
                      addCultureTokens(100); // Reward for IP creation
                    }}
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 font-medium text-sm"
                  >
                    Register Style Node™ (+100 tokens)
                  </button>
                  <button className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm">
                    Maybe Later
                  </button>
                </div>
                
                <div className="mt-3 text-xs text-indigo-700">
                  ✓ Ownership protection • ✓ Remix royalties • ✓ Brand licensing opportunities
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Smart Folder Contract™ */}
      {activeSection === 'generate' && selectedItem && (
        <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-3xl p-6 border border-green-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-headline text-lg text-gray-900">Smart Folder Contract™</h3>
              <p className="text-sm text-gray-600">Legal & monetary protection for your POV</p>
            </div>
          </div>
          
          <div className="bg-white rounded-apple-xl p-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Originator Credit:</span>
                <div className="flex items-center space-x-1">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-600">Auto-attributed</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Brand Sponsorship Royalties:</span>
                <div className="flex items-center space-x-1">
                  <DollarSign className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-600">5-15% auto-distributed</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Remix Rights:</span>
                <div className="flex items-center space-x-1">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-medium text-blue-600">Clear attribution required</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Brand Ad Usage:</span>
                <div className="flex items-center space-x-1">
                  <Crown className="w-4 h-4 text-purple-500" />
                  <span className="text-sm font-medium text-purple-600">Licensing fees secured</span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-3 border-t border-gray-200">
              <div className="text-xs text-gray-500 text-center">
                Smart contracts ensure POVs are legally and monetarily protected in FinePOSEY
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Why This Is Powerful - Ecosystem Benefits */}
      <div className="mt-8 bg-gradient-to-r from-indigo-50 via-purple-50 to-blue-50 rounded-apple-3xl p-8 border border-indigo-200">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-apple-2xl flex items-center justify-center shadow-floating premium-float">
            <Zap className="w-6 h-6 text-white drop-shadow-lg" />
          </div>
          <div>
            <h3 className="text-display text-2xl text-gray-900">Why This Is Powerful</h3>
            <p className="text-body-premium text-gray-600">Closed-loop ecosystem value creation</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* For Users */}
          <div className="glass-card p-6 hover-lift">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-apple-2xl flex items-center justify-center mb-4 shadow-floating">
              <Users className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-headline text-lg text-gray-900 mb-3">For Users</h4>
            <div className="space-y-2 text-sm text-gray-700">
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-purple-500 rounded-full mt-2"></div>
                <span><strong>Personalized:</strong> Clique POVs feel identity-driven</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-purple-500 rounded-full mt-2"></div>
                <span><strong>Exclusive:</strong> Access to community-specific concepts</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-purple-500 rounded-full mt-2"></div>
                <span><strong>Cultural Belonging:</strong> POVs match community aesthetic</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-purple-50 rounded-apple-xl">
              <div className="text-xs font-medium text-purple-900">Example Impact:</div>
              <div className="text-xs text-purple-800">Minimalist Clique → 94% aesthetic alignment vs 67% global POVs</div>
            </div>
          </div>

          {/* For Creators */}
          <div className="glass-card p-6 hover-lift">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-apple-2xl flex items-center justify-center mb-4 shadow-floating">
              <Star className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-headline text-lg text-gray-900 mb-3">For Creators</h4>
            <div className="space-y-2 text-sm text-gray-700">
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-blue-500 rounded-full mt-2"></div>
                <span><strong>IP Incubation:</strong> Cliques test POV concepts safely</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-blue-500 rounded-full mt-2"></div>
                <span><strong>Monetization:</strong> Style Node Registry™ protects concepts</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-blue-500 rounded-full mt-2"></div>
                <span><strong>Community Validation:</strong> Pre-viral testing ground</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-blue-50 rounded-apple-xl">
              <div className="text-xs font-medium text-blue-900">Revenue Example:</div>
              <div className="text-xs text-blue-800">Mirror Spin POV → $3,900 from 156 licensed uses</div>
            </div>
          </div>

          {/* For Brands */}
          <div className="glass-card p-6 hover-lift">
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-apple-2xl flex items-center justify-center mb-4 shadow-floating">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-headline text-lg text-gray-900 mb-3">For Brands</h4>
            <div className="space-y-2 text-sm text-gray-700">
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-green-500 rounded-full mt-2"></div>
                <span><strong>Controlled Testing:</strong> Clique+™ POV campaign environment</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-green-500 rounded-full mt-2"></div>
                <span><strong>Trend Velocity:</strong> Measure micro-community adoption</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-green-500 rounded-full mt-2"></div>
                <span><strong>Global Scaling:</strong> Push successful POVs to main feeds</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-green-50 rounded-apple-xl">
              <div className="text-xs font-medium text-green-900">COS Campaign:</div>
              <div className="text-xs text-green-800">89% brand alignment • +67% catalog conversion</div>
            </div>
          </div>

          {/* For FinePOSEY */}
          <div className="glass-card p-6 hover-lift">
            <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-apple-2xl flex items-center justify-center mb-4 shadow-floating">
              <Target className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-headline text-lg text-gray-900 mb-3">For FinePOSEY</h4>
            <div className="space-y-2 text-sm text-gray-700">
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-orange-500 rounded-full mt-2"></div>
                <span><strong>Closed-Loop:</strong> POV AI → Clique → Brand → Commerce</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-orange-500 rounded-full mt-2"></div>
                <span><strong>Network Effects:</strong> Creative + Social + Commercial</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-orange-500 rounded-full mt-2"></div>
                <span><strong>Defensibility:</strong> Impossible to replicate ecosystem</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-orange-50 rounded-apple-xl">
              <div className="text-xs font-medium text-orange-900">Platform Revenue:</div>
              <div className="text-xs text-orange-800">20% of all POV IP + Clone Tree™ royalties</div>
            </div>
          </div>
        </div>

        {/* Closed-Loop Cycle Visualization */}
        <div className="mt-8 bg-white rounded-apple-3xl p-6 shadow-floating">
          <h4 className="text-headline text-xl text-gray-900 mb-6 text-center">Closed-Loop Value Creation</h4>
          
          <div className="flex items-center justify-between">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-apple-3xl flex items-center justify-center mb-3 shadow-floating">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div className="text-sm font-bold text-gray-900">POV AI</div>
              <div className="text-xs text-gray-600">Creative Generation</div>
            </div>
            
            <ArrowRight className="w-6 h-6 text-gray-400" />
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-apple-3xl flex items-center justify-center mb-3 shadow-floating">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-sm font-bold text-gray-900">Clique IP</div>
              <div className="text-xs text-gray-600">Community Incubation</div>
            </div>
            
            <ArrowRight className="w-6 h-6 text-gray-400" />
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-apple-3xl flex items-center justify-center mb-3 shadow-floating">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <div className="text-sm font-bold text-gray-900">Brand Sponsorship</div>
              <div className="text-xs text-gray-600">Commercial Validation</div>
            </div>
            
            <ArrowRight className="w-6 h-6 text-gray-400" />
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-apple-3xl flex items-center justify-center mb-3 shadow-floating">
                <ShoppingBag className="w-8 h-8 text-white" />
              </div>
              <div className="text-sm font-bold text-gray-900">Catalog Commerce</div>
              <div className="text-xs text-gray-600">Frictionless Shopping</div>
            </div>
            
            <ArrowRight className="w-6 h-6 text-gray-400" />
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-apple-3xl flex items-center justify-center mb-3 shadow-floating">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <div className="text-sm font-bold text-gray-900">Clone Tree™</div>
              <div className="text-xs text-gray-600">Royalty Distribution</div>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-blue-100 px-4 py-2 rounded-apple-xl">
              <Repeat className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-bold text-purple-900">Self-Reinforcing Ecosystem</span>
            </div>
          </div>
        </div>
      </div>

      {/* IP Protection Status Dashboard */}
      <div className="mt-8 bg-white rounded-apple-3xl p-6 shadow-floating">
        <h4 className="text-headline text-xl text-gray-900 mb-6">IP Protection Status</h4>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-xl">
            <div className="text-2xl font-bold text-purple-600">{ipProtectionStatus.styleNodesRegistered}</div>
            <div className="text-sm text-gray-600">Style Nodes™</div>
            <div className="text-xs text-purple-700">Registered & Protected</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-apple-xl">
            <div className="text-2xl font-bold text-blue-600">{ipProtectionStatus.smartContractsActive}</div>
            <div className="text-sm text-gray-600">Smart Contracts</div>
            <div className="text-xs text-blue-700">Auto-Royalty Active</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-xl">
            <div className="text-2xl font-bold text-green-600">{ipProtectionStatus.facePinVerifications}</div>
            <div className="text-sm text-gray-600">Face Pin™</div>
            <div className="text-xs text-green-700">Verified Creators</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-apple-xl">
            <div className="text-2xl font-bold text-orange-600">{Math.round(ipProtectionStatus.catalogIntegrationRate * 100)}%</div>
            <div className="text-sm text-gray-600">Catalog™ Integration</div>
            <div className="text-xs text-orange-700">Shoppable POVs</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-green-900">Total IP Revenue Generated</span>
            <span className="text-2xl font-bold text-green-600">${ipProtectionStatus.totalIPRevenue.toLocaleString()}</span>
          </div>
          <div className="text-sm text-green-800">
            From Style Node™ licensing, Smart Folder Contracts™, and Clone Tree™ royalties
          </div>
        </div>
      </div>

      {/* POV IP Monetization Breakdown */}
      <div className="mt-8 bg-white rounded-apple-3xl p-6 shadow-floating">
        <h4 className="text-headline text-xl text-gray-900 mb-6">POV IP™ Monetization</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-purple-50 rounded-apple-xl">
              <span className="text-purple-900 font-medium">Style Node™ Licensing</span>
              <span className="text-purple-600 font-bold">${povIPMonetization.revenueBySource.styleNodeLicensing.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-apple-xl">
              <span className="text-blue-900 font-medium">Brand POV Challenges</span>
              <span className="text-blue-600 font-bold">${povIPMonetization.revenueBySource.brandChallenges.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-apple-xl">
              <span className="text-green-900 font-medium">Clique Royalties</span>
              <span className="text-green-600 font-bold">${povIPMonetization.revenueBySource.cliqueRoyalties.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-orange-50 rounded-apple-xl">
              <span className="text-orange-900 font-medium">Cross-Clique Adoption</span>
              <span className="text-orange-600 font-bold">${povIPMonetization.revenueBySource.crossCliqueAdoption.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-xl">
              <div className="text-3xl font-bold text-purple-600">${povIPMonetization.totalRevenue.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Total POV IP™ Revenue</div>
              <div className="text-xs text-purple-700">+{povIPMonetization.monthlyGrowth}% monthly growth</div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-3 bg-blue-50 rounded-apple-xl">
                <div className="text-lg font-bold text-blue-600">{povIPMonetization.activeLicenses}</div>
                <div className="text-xs text-gray-600">Active Licenses</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-apple-xl">
                <div className="text-lg font-bold text-green-600">${povIPMonetization.pendingPayouts.toLocaleString()}</div>
                <div className="text-xs text-gray-600">Pending Payouts</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInspirationSection = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-display text-3xl text-gray-900 mb-4">Community Inspiration</h2>
        <p className="text-body-premium text-xl text-gray-600">POV Galleries with Clone Tree™ overlay</p>
      </div>
      
      {/* POV Galleries */}
      <div className="glass-card p-8">
        <h3 className="text-headline text-xl text-gray-900 mb-6">Curated Highlight Folders</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {povGallery.map((item) => (
            <div key={item.id} className="glass-apple overflow-hidden hover-lift">
              <div className="relative h-48">
                <img
                  src={item.thumbnailUrl}
                  alt={item.approach}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Clone Tree Indicators */}
                <div className="absolute top-3 left-3">
                  {item.isOriginator ? (
                    <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                      <Star className="w-3 h-3" />
                      <span>Originator</span>
                    </div>
                  ) : (
                    <div className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                      <Copy className="w-3 h-3" />
                      <span>Remix</span>
                    </div>
                  )}
                </div>
                
                <div className="absolute top-3 right-3">
                  <div className="bg-black/60 text-white px-2 py-1 rounded-full text-xs">
                    {item.views > 1000 ? `${(item.views / 1000).toFixed(1)}K` : item.views} views
                  </div>
                </div>
                
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="bg-black/60 backdrop-blur-sm text-white p-3 rounded-xl">
                    <div className="flex items-center space-x-2 mb-1">
                      <img
                        src={item.creatorAvatar}
                        alt={item.creatorName}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="font-medium text-sm">{item.creatorName}</span>
                    </div>
                    <div className="text-xs text-white/80">{item.approach}</div>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Eye className="w-3 h-3" />
                      <span>{item.views.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-3 h-3" />
                      <span>{item.cloneCount}</span>
                    </div>
                  </div>
                  {item.isOriginator && (
                    <div className="flex items-center space-x-1 text-xs text-green-600">
                      <Award className="w-3 h-3" />
                      <span>Earning royalties</span>
                    </div>
                  )}
                </div>
                
                <button className="w-full bg-purple-100 hover:bg-purple-200 text-purple-700 py-2 rounded-lg transition-colors font-medium text-sm">
                  Get Remix Ideas
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderDifferentiateSection = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-display text-3xl text-gray-900 mb-4">Differentiate Your POVs</h2>
        <p className="text-body-premium text-xl text-gray-600">AI highlights underused contexts and fresh angles</p>
      </div>
      
      {/* What Hasn't Been Done Yet */}
      <div className="glass-card p-8">
        <div className="flex items-center space-x-3 mb-6">
          <Lightbulb className="w-8 h-8 text-yellow-600" />
          <h3 className="text-headline text-2xl text-gray-900">What Hasn't Been Done Yet?</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-green-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-900 mb-3">🚀 Underdone Opportunities</h4>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-3">
                <div className="font-medium text-green-900">Natural Daylight Settings</div>
                <div className="text-sm text-green-700">Only 2% used natural daylight - huge opportunity</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-medium text-green-900">Cultural Workshop POVs</div>
                <div className="text-sm text-green-700">Zero POVs in artisan workshops - educational potential</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-medium text-green-900">Meditation/Wellness Fusion</div>
                <div className="text-sm text-green-700">8% use contemplative settings - wellness trend rising</div>
              </div>
            </div>
          </div>
          
          <div className="bg-red-50 rounded-xl p-6 border border-red-200">
            <h4 className="font-bold text-red-900 mb-3">⚠️ Oversaturated Approaches</h4>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-3">
                <div className="font-medium text-red-900">Luxury Store Try-Ons</div>
                <div className="text-sm text-red-700">67% filmed in boutiques - avoid this approach</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-medium text-red-900">Basic Mirror Reveals</div>
                <div className="text-sm text-red-700">45% use standard mirror shots - too common</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-medium text-red-900">Static Outfit Displays</div>
                <div className="text-sm text-red-700">38% show flat lays - no human connection</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Try This New Angle */}
      <div className="glass-card p-8">
        <div className="flex items-center space-x-3 mb-6">
          <Target className="w-8 h-8 text-purple-600" />
          <h3 className="text-headline text-2xl text-gray-900">Try This New Angle</h3>
        </div>
        
        {/* What Hasn't Been Done Yet */}
        <div className="mb-8 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6">
          <h4 className="font-bold text-yellow-900 mb-4">🔍 What Hasn't Been Done Yet?</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4">
              <div className="font-medium text-gray-900 mb-2">Natural Daylight Settings</div>
              <div className="text-sm text-gray-600 mb-2">Only 2% used natural daylight</div>
              <div className="text-xs text-green-600 bg-green-100 rounded px-2 py-1">🚀 Huge opportunity</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="font-medium text-gray-900 mb-2">Cultural Workshop POVs</div>
              <div className="text-sm text-gray-600 mb-2">Zero POVs in artisan workshops</div>
              <div className="text-xs text-blue-600 bg-blue-100 rounded px-2 py-1">📚 Educational potential</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="font-medium text-gray-900 mb-2">Meditation/Wellness Fusion</div>
              <div className="text-sm text-gray-600 mb-2">8% use contemplative settings</div>
              <div className="text-xs text-purple-600 bg-purple-100 rounded px-2 py-1">🧘 Wellness trend rising</div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Cultural Heritage Focus',
              description: 'Connect your item to its cultural origins and craftsmanship traditions',
              opportunity: '+89% engagement for heritage content',
              example: 'Show respect for Italian leather craftsmanship while wearing your Prada bag',
              color: 'from-blue-500 to-cyan-500'
            },
            {
              title: 'Emotional Transformation',
              description: 'Document how wearing the item changes your energy and confidence',
              opportunity: '+67% engagement for transformation content',
              example: 'Before/during/after confidence journey with your power blazer',
              color: 'from-purple-500 to-blue-500'
            },
            {
              title: 'Unexpected Urban Contrast',
              description: 'Create contrast between luxury items and authentic street culture',
              opportunity: 'Only 12% use authentic urban settings',
              example: 'Luxury dress against street art backdrop in local cultural district',
              color: 'from-orange-500 to-red-500'
            }
          ].map((angle, index) => (
            <div key={index} className={`bg-gradient-to-br ${angle.color} rounded-xl p-6 text-white hover-lift`}>
              <h4 className="font-bold text-lg mb-3">{angle.title}</h4>
              <p className="text-white/90 text-sm mb-4">{angle.description}</p>
              
              <div className="bg-white/20 rounded-lg p-3 mb-4">
                <div className="text-xs font-medium mb-1">Opportunity:</div>
                <div className="text-sm">{angle.opportunity}</div>
              </div>
              
              <div className="bg-white/20 rounded-lg p-3 mb-4">
                <div className="text-xs font-medium mb-1">Example:</div>
                <div className="text-sm">{angle.example}</div>
              </div>
              
              <button className="w-full bg-white/20 hover:bg-white/30 py-2 rounded-lg font-medium transition-colors">
                Try This Angle
              </button>
            </div>
          ))}
        </div>
        
        {/* Enhanced Monetization Section */}
        <div className="mt-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
          <h4 className="font-bold text-green-900 mb-4">💰 Enhanced Monetization Opportunities</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Crown className="w-5 h-5 text-yellow-600" />
                <span className="font-medium text-gray-900">Brand Sponsorship</span>
              </div>
              <div className="text-sm text-gray-700 mb-2">
                Brands pay to seed POV challenges like "Show us your 'Afterparty POV' in the Prada dress"
              </div>
              <div className="text-xs text-green-600 bg-green-100 rounded px-2 py-1">$500-5,000 per campaign</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-5 h-5 text-purple-600" />
                <span className="font-medium text-gray-900">Creator Royalties</span>
              </div>
              <div className="text-sm text-gray-700 mb-2">
                If POV format goes viral, originators get credit + royalties via Clone Tree™
              </div>
              <div className="text-xs text-purple-600 bg-purple-100 rounded px-2 py-1">5-15% ongoing revenue</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Gift className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-gray-900">Premium POV Packs</span>
              </div>
              <div className="text-sm text-gray-700 mb-2">
                Subscription or microtransactions for shot moodboards, lighting guides, AI B-roll suggestions
              </div>
              <div className="text-xs text-blue-600 bg-blue-100 rounded px-2 py-1">$9.99-49.99 per pack</div>
            </div>
          </div>
        </div>
        
        {/* POV AI IP Integration */}
        <div className="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
              <Database className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-bold text-indigo-900">🔗 FinePOSEY IP Layer Integration</h4>
          </div>
          
          <div className="bg-white rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2 mb-3">
              <Copy className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-900">Clone Tree™ Integration</span>
            </div>
            <div className="space-y-2 text-sm text-purple-800">
              <div>• Every POV idea logged as Clone Tree™ origin point</div>
              <div>• If you invent "rooftop champagne spin" → others replicate → lineage maps back to you</div>
              <div>• POV creators get ownership + royalties (not just product owners)</div>
              <div>• ✅ IP Layer: Protects POV as creative asset, not ephemeral trend</div>
            </div>
          </div>
          
          <div className="text-center text-sm text-indigo-700">
            POV AI isn't just a "fun generator" - it's core IP infrastructure connecting to Style Node™, Smart Folder Contracts™, Face Pin™
          </div>
        </div>

        {/* POV IP - New Asset Class */}
        <div className="mt-8 bg-gradient-to-r from-amber-50 via-orange-50 to-red-50 rounded-apple-3xl p-8 border-2 border-amber-200">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 rounded-apple-3xl flex items-center justify-center shadow-tesla premium-float">
              <Crown className="w-9 h-9 text-white drop-shadow-lg" />
            </div>
            <div>
              <h3 className="text-display text-2xl text-gray-900 tracking-tight">Introducing: POV IP™</h3>
              <p className="text-body-premium text-gray-700 mt-2">A revolutionary new asset class for the creator economy</p>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-apple-2xl p-6 mb-6">
            <div className="text-center mb-6">
              <h4 className="text-headline text-xl text-gray-900 mb-3">🎯 Big Picture: Beyond "Helping Creators Make Content"</h4>
              <p className="text-body-premium text-gray-700 leading-relaxed">
                POV AI creates a new IP class: <strong>"POV IP"</strong> — a blend of shot concepts, cultural aesthetics, and clone lineage.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-xl p-4 mb-4">
              <div className="text-center">
                <div className="text-headline text-lg text-purple-900 mb-2">🏆 Only Platform Where Ideas Are Assets</div>
                <p className="text-sm text-purple-800">
                  FinePOSEY is the only platform where <strong>ideas for how you film something</strong> are themselves assets you can own, protect, and monetize.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-apple-xl">
                <div className="w-12 h-12 bg-blue-100 rounded-apple-2xl flex items-center justify-center mx-auto mb-3">
                  <Lightbulb className="w-6 h-6 text-blue-600" />
                </div>
                <h5 className="font-bold text-blue-900 mb-2">Own Creative Concepts</h5>
                <p className="text-sm text-blue-800">Register your POV innovations as intellectual property</p>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-xl">
                <div className="w-12 h-12 bg-green-100 rounded-apple-2xl flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <h5 className="font-bold text-green-900 mb-2">Protect Your Ideas</h5>
                <p className="text-sm text-green-800">Smart contracts ensure attribution and prevent unauthorized use</p>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-xl">
                <div className="w-12 h-12 bg-purple-100 rounded-apple-2xl flex items-center justify-center mx-auto mb-3">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                </div>
                <h5 className="font-bold text-purple-900 mb-2">Monetize Creativity</h5>
                <p className="text-sm text-purple-800">Earn ongoing royalties when others use your POV concepts</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="bg-white/80 backdrop-blur-sm rounded-apple-xl p-4">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-apple-lg flex items-center justify-center">
                  <Database className="w-4 h-4 text-white" />
                </div>
                <h5 className="font-bold text-gray-900">Style Node Registry™</h5>
              </div>
              <div className="space-y-2 text-sm text-gray-700">
                <div>• When POV consistently emerges → Register as Style Node™ (e.g., "Mirror Spin POV," "Café Chic POV")</div>
                <div>• Users can name, register, and own their POV style nodes</div>
                <div>• AI suggests: "This POV is trending. Register as Style Node™?"</div>
                <div className="text-xs text-blue-600 mt-2">✅ IP Layer: Turns POVs into cultural IP that users can protect & monetize</div>
              </div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-apple-xl p-4">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-apple-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-white" />
                </div>
                <h5 className="font-bold text-gray-900">Smart Folder Contract™</h5>
              </div>
              <div className="space-y-2 text-sm text-gray-700">
                <div>• POV folder carries Smart Contract for automatic attribution</div>
                <div>• Brand-sponsored POV challenges auto-distribute royalties to participants</div>
                <div>• Clear remix rights if POV used in brand ads</div>
                <div className="text-xs text-green-600 mt-2">✅ IP Layer: POVs legally & monetarily protected in FinePOSEY</div>
              </div>
            </div>
          </div>
        </div>

        {/* IP Layer Integration Status */}
        <div className="mt-8 bg-gradient-to-r from-slate-50 to-gray-50 rounded-apple-3xl p-6 border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-slate-500 to-gray-600 rounded-apple-2xl flex items-center justify-center shadow-floating">
              <Database className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-headline text-lg text-gray-900">FinePOSEY IP Layer Integration</h3>
              <p className="text-sm text-gray-600">POV AI connects to all core IP systems</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Face Pin Integration */}
            <div className="bg-white rounded-apple-xl p-4 border border-orange-200">
              <div className="flex items-center space-x-2 mb-3">
                <Eye className="w-5 h-5 text-orange-600" />
                <span className="font-medium text-orange-900">Face Pin™</span>
              </div>
              <div className="space-y-2 text-sm text-orange-800">
                <div>• Consent required for multi-person POVs</div>
                <div>• Faces can't be monetized without approval</div>
                <div>• Privacy protection + POV virality balance</div>
                <div>• Auto-detection of people in POV concepts</div>
              </div>
              <div className="mt-3 text-xs text-orange-700 bg-orange-100 rounded-lg p-2">
                ✅ IP Layer: Protects user privacy while enabling POV virality
              </div>
            </div>
            
            {/* TasteGraph Integration */}
            <div className="bg-white rounded-apple-xl p-4 border border-purple-200">
              <div className="flex items-center space-x-2 mb-3">
                <Brain className="w-5 h-5 text-purple-600" />
                <span className="font-medium text-purple-900">TasteGraph™ + TasteRank™</span>
              </div>
              <div className="space-y-2 text-sm text-purple-800">
                <div>• Personal TasteGraph™ (closet + aesthetic + history)</div>
                <div>• Community TasteRank™ (trending vs oversaturated)</div>
                <div>• Non-random suggestions based on Taste AI</div>
                <div>• POVs become rankable cultural knowledge units</div>
              </div>
              <div className="mt-3 text-xs text-purple-700 bg-purple-100 rounded-lg p-2">
                ✅ IP Layer: POVs tied to Taste AI as cultural knowledge assets
              </div>
            </div>
            
            {/* Style Node Registry */}
            <div className="bg-white rounded-apple-xl p-4 border border-blue-200">
              <div className="flex items-center space-x-2 mb-3">
                <Target className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-900">Style Node Registry™</span>
              </div>
              <div className="space-y-2 text-sm text-blue-800">
                <div>• Register trending POVs as Style Nodes™</div>
                <div>• Name, register, and own POV concepts</div>
                <div>• AI suggests: "Register this as Style Node™?"</div>
                <div>• Cultural IP protection + monetization</div>
              </div>
              <div className="mt-3 text-xs text-blue-700 bg-blue-100 rounded-lg p-2">
                ✅ IP Layer: POVs become protected cultural IP assets
              </div>
            </div>
            
            {/* Smart Folder Contracts */}
            <div className="bg-white rounded-apple-xl p-4 border border-green-200">
              <div className="flex items-center space-x-2 mb-3">
                <Shield className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-900">Smart Folder Contracts™</span>
              </div>
              <div className="space-y-2 text-sm text-green-800">
                <div>• Originator gets credit if POV reused</div>
                <div>• Brand-sponsored challenges auto-distribute royalties</div>
                <div>• Clear remix rights for brand ad usage</div>
                <div>• Legal + monetary protection built-in</div>
              </div>
              <div className="mt-3 text-xs text-green-700 bg-green-100 rounded-lg p-2">
                ✅ IP Layer: Legal & monetary protection for all POVs
              </div>
            </div>
            
            {/* Clone Tree Integration */}
            <div className="bg-white rounded-apple-xl p-4 border border-blue-200">
              <div className="flex items-center space-x-2 mb-3">
                <Copy className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-900">Clone Tree™</span>
              </div>
              <div className="space-y-2 text-sm text-blue-800">
                <div>• POV ideas logged as origin points</div>
                <div>• Lineage tracking for viral POV concepts</div>
                <div>• Royalties for POV creators (not just products)</div>
                <div>• Creative asset ownership protection</div>
              </div>
              <div className="mt-3 text-xs text-blue-700 bg-blue-100 rounded-lg p-2">
                ✅ IP Layer: POV concepts become owned creative assets
              </div>
            </div>
            
            {/* LOOP Memory Integration */}
            <div className="bg-white rounded-apple-xl p-4 border border-indigo-200">
              <div className="flex items-center space-x-2 mb-3">
                <Zap className="w-5 h-5 text-indigo-600" />
                <span className="font-medium text-indigo-900">LOOP™ Memory</span>
              </div>
              <div className="space-y-2 text-sm text-indigo-800">
                <div>• POV concepts indexed for discoverability</div>
                <div>• Cultural context preservation</div>
                <div>• Cross-reference with similar POVs</div>
                <div>• Licensing-ready cultural assets</div>
              </div>
              <div className="mt-3 text-xs text-indigo-700 bg-indigo-100 rounded-lg p-2">
                ✅ IP Layer: POVs become searchable cultural knowledge
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMemoryPalaces = () => (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Castle className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">POV Memory Palace™</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Transform ephemeral POVs into persistent, explorable cultural experiences that users can revisit, modify, and build upon over time.
        </p>
      </div>

      {/* Revolutionary Concept */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">The Game-Changing Innovation</h3>
            <p className="text-gray-600">POVs become persistent cultural spaces, not ephemeral content</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-indigo-900">❌ Current Problem</h4>
            <div className="space-y-2 text-indigo-800">
              <div>• POVs are ephemeral - watch once, forget</div>
              <div>• No way to "live inside" cultural moments</div>
              <div>• Cultural context gets lost over time</div>
              <div>• No persistent community building around experiences</div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-purple-900">✨ Memory Palace™ Solution</h4>
            <div className="space-y-2 text-purple-800">
              <div>• Persistent, explorable cultural spaces</div>
              <div>• Revisit and build upon memories over time</div>
              <div>• Collaborative cultural storytelling</div>
              <div>• Shoppable memories with cultural context</div>
            </div>
          </div>
        </div>
      </div>

      {/* Memory Palace Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Spatial Memory System</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <div>• 3D explorable rooms with cultural artifacts</div>
            <div>• Memory anchors trigger emotional connections</div>
            <div>• Ambient audio and lighting recreate atmosphere</div>
            <div>• Interactive elements for deep engagement</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Collaborative Spaces</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <div>• Users add memory layers and cultural context</div>
            <div>• Cultural dialogue between community members</div>
            <div>• Guest contributions from cultural experts</div>
            <div>• Collaborative cultural research projects</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Shoppable Memories</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <div>• Recreate cultural moments through products</div>
            <div>• Book immersive cultural experiences</div>
            <div>• Support artisans and cultural preservation</div>
            <div>• License cultural stories for brands</div>
          </div>
        </div>
      </div>

      {/* Existing Memory Palaces */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-900">Your Memory Palaces</h3>
        
        {memoryPalaces.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {memoryPalaces.map((palace) => (
              <div key={palace.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-200">
                <div className="h-48 bg-gradient-to-br from-purple-400 via-purple-400 to-indigo-400 relative">
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h4 className="text-lg font-bold">{palace.title}</h4>
                    <p className="text-sm text-white/90">{palace.description}</p>
                  </div>
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-white text-sm">{palace.totalVisits} visits</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">{palace.culturalArtifacts.length}</div>
                      <div className="text-xs text-gray-600">Artifacts</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">{Math.round(palace.averageStayTime / 60)}m</div>
                      <div className="text-xs text-gray-600">Avg Stay</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">{palace.culturalImpactScore}</div>
                      <div className="text-xs text-gray-600">Impact</div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => {
                      setSelectedMemoryPalace(palace);
                      setShowMemoryPalace(true);
                    }}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium"
                  >
                    Enter Memory Palace
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
            <Castle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-gray-600 mb-2">No Memory Palaces Yet</h4>
            <p className="text-gray-500 mb-6">Create your first Memory Palace from a POV to build persistent cultural experiences</p>
            <button
              onClick={() => {
                // Demo: Create a memory palace from existing POV
                createMemoryPalace({
                  id: 'demo_pov',
                  title: 'Milan Fashion Week Backstage',
                  description: 'Behind the scenes preparation experience',
                  culturalContext: 'Italian fashion heritage',
                  detectedOutfits: ['prada-dress', 'minimalist-jewelry']
                });
              }}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium"
            >
              Create Demo Memory Palace
            </button>
          </div>
        )}
      </div>

      {/* Why This Is Revolutionary */}
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-3xl p-8 border border-yellow-200">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
            <Star className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Why This Changes Everything</h3>
            <p className="text-gray-600">The missing piece that makes POV AI truly revolutionary</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-900">🎭 Cultural Persistence</h4>
            <div className="space-y-2 text-orange-800">
              <div>• POVs become living cultural museums</div>
              <div>• Users return to deepen cultural understanding</div>
              <div>• Memories compound and evolve over time</div>
              <div>• Cultural knowledge becomes explorable asset</div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-yellow-900">💎 Unprecedented Defensibility</h4>
            <div className="space-y-2 text-yellow-800">
              <div>• No platform offers persistent cultural experiences</div>
              <div>• Creates emotional attachment impossible to replicate</div>
              <div>• Users invest time building cultural memories</div>
              <div>• Network effects through collaborative storytelling</div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-white/50 rounded-xl">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900 mb-2">🚀 The Result</div>
            <p className="text-gray-700">
              FinePOSEY becomes the only platform where cultural moments become persistent, explorable, 
              collaborative spaces that users emotionally invest in - creating unprecedented user retention 
              and cultural value that's impossible for competitors to replicate.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-apple-3xl flex items-center justify-center shadow-tesla premium-float">
            <Camera className="w-9 h-9 text-white drop-shadow-lg" />
          </div>
        </div>
        <h1 className="text-display text-4xl text-gray-900 mb-4 tracking-tight">🎥 POV AI: The Creative Engine</h1>
        <p className="text-body-premium text-xl text-gray-600 leading-relaxed">
          Your personal UGC Creative Studio - solve "What should I film?" daily
        </p>
        
        {/* Value Proposition */}
        <div className="mt-8 glass-card p-8">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
              <Star className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-headline text-2xl text-gray-900">Why POV AI Changes Everything</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* UGC Creative Studio */}
            <div className="glass-apple p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-apple-2xl flex items-center justify-center mx-auto mb-4 shadow-floating">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-headline text-lg text-gray-900 mb-3">UGC Creative Studio</h3>
              <p className="text-body-premium text-gray-600 mb-4">
                FinePOSEY isn't just social commerce - it's your personal creative studio for cultural content
              </p>
              <div className="bg-purple-50 rounded-apple-xl p-3">
                <div className="text-sm font-medium text-purple-900">vs. Traditional Platforms:</div>
                <div className="text-xs text-purple-700 mt-1">
                  TikTok/IG give you trends after they emerge. We fuel trends before they peak.
                </div>
              </div>
            </div>
            
            {/* Proactive Trend Creation */}
            <div className="glass-apple p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-apple-2xl flex items-center justify-center mx-auto mb-4 shadow-floating">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-headline text-lg text-gray-900 mb-3">Proactive Trend Creation</h3>
              <p className="text-body-premium text-gray-600 mb-4">
                Unlike reactive platforms, POV AI predicts and creates trends before they peak
              </p>
              <div className="bg-blue-50 rounded-apple-xl p-3">
                <div className="text-sm font-medium text-blue-900">TasteGraph™ Powered:</div>
                <div className="text-xs text-blue-700 mt-1">
                  Cultural intelligence + trend prediction = first-mover advantage
                </div>
              </div>
            </div>
            
            {/* Daily Creator Solution */}
            <div className="glass-apple p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-apple-2xl flex items-center justify-center mx-auto mb-4 shadow-floating">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-headline text-lg text-gray-900 mb-3">Solves Creator Block</h3>
              <p className="text-body-premium text-gray-600 mb-4">
                Never wonder "What should I film?" again - AI generates fresh concepts daily
              </p>
              <div className="bg-green-50 rounded-apple-xl p-3">
                <div className="text-sm font-medium text-green-900">Daily Problem Solved:</div>
                <div className="text-xs text-green-700 mt-1">
                  Personalized concepts tied to your actual purchases and cultural moments
                </div>
              </div>
            </div>
          </div>

          {/* Catalog™ & Commerce Integration */}
          <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-apple-3xl p-6 border border-emerald-200">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-green-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-headline text-lg text-gray-900">Catalog™ & Commerce</h4>
                <p className="text-sm text-gray-600">Commerce-enabled cultural artifacts</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="bg-white rounded-apple-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-4 h-4 bg-emerald-100 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-2 h-2 text-emerald-600" />
                  </div>
                  <span className="font-medium text-emerald-900">Direct Commerce Connection</span>
                </div>
                <div className="text-sm text-emerald-800 space-y-1">
                  <div>• Every POV recommendation links to Catalog™ items</div>
                  <div>• Brand-sponsored POVs auto-connect to product pages</div>
                  <div>• Shoppable entry points for products, services, experiences</div>
                </div>
              </div>
              
              <div className="bg-white rounded-apple-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center">
                    <Crown className="w-2 h-2 text-green-600" />
                  </div>
                  <span className="font-medium text-green-900">Brand Integration Example</span>
                </div>
                <div className="text-sm text-green-800">
                  "Prada Afterparty POV Week" → All user POVs link to Prada catalog → 
                  Instant shopping from cultural moments
                </div>
              </div>
              
              <div className="bg-white rounded-apple-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center">
                    <Zap className="w-2 h-2 text-blue-600" />
                  </div>
                  <span className="font-medium text-blue-900">Cultural Artifacts</span>
                </div>
                <div className="text-sm text-blue-800">
                  POVs aren't just content → Commerce-enabled cultural artifacts with 
                  embedded shopping, attribution, and monetization
                </div>
              </div>
            </div>
            
            <div className="mt-4 text-xs text-emerald-700 text-center">
              ✅ IP Layer: POVs as commerce-enabled cultural artifacts, not just content
            </div>
          </div>
          
          {/* Competitive Advantage */}
          <div className="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-apple-3xl p-6">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Crown className="w-6 h-6 text-indigo-600" />
              <h3 className="text-headline text-xl text-gray-900">The FinePOSEY Advantage</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-apple-xl p-4 text-center">
                <div className="font-bold text-indigo-900 mb-1">🎯 Personalized</div>
                <div className="text-sm text-gray-700">Tied to your specific purchases</div>
                <div className="text-xs text-indigo-600 mt-1">vs. TikTok's generic "trending sounds"</div>
              </div>
              <div className="bg-white rounded-apple-xl p-4 text-center">
                <div className="font-bold text-purple-900 mb-1">🌍 Cultural</div>
                <div className="text-sm text-gray-700">TasteGraph™ + TrendMap™ powered</div>
                <div className="text-xs text-purple-600 mt-1">vs. Instagram's vague "inspo"</div>
              </div>
              <div className="bg-white rounded-apple-xl p-4 text-center">
                <div className="font-bold text-green-900 mb-1">💰 Monetizable</div>
                <div className="text-sm text-gray-700">POV ideas feed Clone Tree™ commerce loop</div>
                <div className="text-xs text-green-600 mt-1">Direct revenue from creative content</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="glass-nav rounded-apple-3xl p-2">
        <div className="flex space-x-2">
          {[
            { id: 'home', label: 'Home Screen', icon: ShoppingBag, description: 'Wardrobe POVs • Trending Packs • Brand Challenges' },
            { id: 'generate', label: 'Generate New POV', icon: Sparkles, description: 'AI concepts for any item with context' },
            { id: 'inspiration', label: 'Community Inspiration', icon: Eye, description: 'POV Galleries • Clone Tree overlay' },
            { id: 'differentiate', label: 'Differentiate', icon: Target, description: 'Underused contexts • Fresh angles' },
            { id: 'memory-palaces', label: 'Memory Palaces™', icon: Castle, description: 'Persistent cultural experiences' }
          ].map(({ id, label, icon: Icon, description }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id as typeof activeSection)}
              className={`flex-1 flex flex-col items-center justify-center py-4 px-6 rounded-apple-2xl tesla-transition ${
                activeSection === id
                  ? 'bg-white text-purple-600 shadow-floating'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              <Icon className="w-6 h-6 mb-2" />
              <span className="font-bold text-sm">{label}</span>
              <span className="text-xs text-gray-500 mt-1 text-center">{description}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content Sections */}
      {activeSection === 'home' && renderHomeScreen()}
      {activeSection === 'generate' && renderGenerateSection()}
      {activeSection === 'inspiration' && renderInspirationSection()}
      {activeSection === 'differentiate' && renderDifferentiateSection()}
      {activeSection === 'memory-palaces' && renderMemoryPalaces()}

      {/* POV Ideas Modal */}
      {selectedItem && (
        <POVIdeasTab
          purchasedItem={selectedItem}
          isOpen={showPOVIdeas}
          onClose={() => {
            setShowPOVIdeas(false);
            setSelectedItem(null);
          }}
          onCreatePOV={(povData) => {
            console.log('Creating POV from AI Hub:', povData);
            setShowPOVIdeas(false);
            setSelectedItem(null);
            addCultureTokens(25);
          }}
        />
      )}
      
      {/* POV Memory Palace Modal */}
      {selectedMemoryPalace && (
        <POVMemoryPalace
          palace={selectedMemoryPalace}
          isOpen={showMemoryPalace}
          onClose={() => {
            setShowMemoryPalace(false);
            setSelectedMemoryPalace(null);
          }}
          onContribute={(contribution) => {
            console.log('Memory contribution:', contribution);
          }}
          onShopMemory={(memoryId) => {
            console.log('Shop memory:', memoryId);
          }}
          onBookExperience={(experienceId) => {
            console.log('Book experience:', experienceId);
          }}
        />
      )}

      {/* How POV AI Fits the Stack */}
      <div className="mt-8 bg-gradient-to-r from-slate-50 to-gray-50 rounded-apple-3xl p-8 border border-gray-200">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-slate-600 to-gray-700 rounded-apple-2xl flex items-center justify-center shadow-floating">
            <Database className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-display text-2xl text-gray-900">How POV AI Fits the Stack</h3>
            <p className="text-body-premium text-gray-600">Complete integration with FinePOSEY IP infrastructure</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Discovery OS */}
          <div className="glass-card p-6 hover-lift">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <Search className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-headline text-lg text-gray-900">Discovery OS</h4>
                <p className="text-sm text-gray-600">Creative discovery engine</p>
              </div>
            </div>
            <div className="bg-blue-50 rounded-apple-xl p-4">
              <div className="text-sm font-medium text-blue-900 mb-2">POV AI Integration:</div>
              <div className="text-sm text-blue-800">
                How creators discover how to shoot differently - beyond generic trends
              </div>
            </div>
          </div>

          {/* Clone Tree */}
          <div className="glass-card p-6 hover-lift">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <GitBranch className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-headline text-lg text-gray-900">Clone Tree™</h4>
                <p className="text-sm text-gray-600">Creative lineage tracking</p>
              </div>
            </div>
            <div className="bg-purple-50 rounded-apple-xl p-4">
              <div className="text-sm font-medium text-purple-900 mb-2">POV Integration:</div>
              <div className="text-sm text-purple-800">
                POV originality is traceable and rewarded - creative concepts have ownership
              </div>
            </div>
          </div>

          {/* Style Node Registry */}
          <div className="glass-card p-6 hover-lift">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <Crown className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-headline text-lg text-gray-900">Style Node™</h4>
                <p className="text-sm text-gray-600">Cultural IP ownership</p>
              </div>
            </div>
            <div className="bg-green-50 rounded-apple-xl p-4">
              <div className="text-sm font-medium text-green-900 mb-2">POV Integration:</div>
              <div className="text-sm text-green-800">
                POVs can be named and owned as intellectual property assets
              </div>
            </div>
          </div>

          {/* Smart Folder Contracts */}
          <div className="glass-card p-6 hover-lift">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-headline text-lg text-gray-900">Smart Folder Contract™</h4>
                <p className="text-sm text-gray-600">Legal protection layer</p>
              </div>
            </div>
            <div className="bg-orange-50 rounded-apple-xl p-4">
              <div className="text-sm font-medium text-orange-900 mb-2">POV Integration:</div>
              <div className="text-sm text-orange-800">
                POVs carry legal + royalty rights with automated attribution
              </div>
            </div>
          </div>

          {/* Face Pin */}
          <div className="glass-card p-6 hover-lift">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <Eye className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-headline text-lg text-gray-900">Face Pin™</h4>
                <p className="text-sm text-gray-600">Identity consent system</p>
              </div>
            </div>
            <div className="bg-indigo-50 rounded-apple-xl p-4">
              <div className="text-sm font-medium text-indigo-900 mb-2">POV Integration:</div>
              <div className="text-sm text-indigo-800">
                Ensures identity consent inside POVs - privacy + virality balance
              </div>
            </div>
          </div>

          {/* Catalog Commerce */}
          <div className="glass-card p-6 hover-lift">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-red-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-headline text-lg text-gray-900">Catalog™</h4>
                <p className="text-sm text-gray-600">Commerce integration</p>
              </div>
            </div>
            <div className="bg-blue-50 rounded-apple-xl p-4">
              <div className="text-sm font-medium text-blue-900 mb-2">POV Integration:</div>
              <div className="text-sm text-blue-800">
                POVs connect content → commerce seamlessly with embedded shopping
              </div>
            </div>
          </div>
        </div>

        {/* Stack Integration Summary */}
        <div className="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-apple-3xl p-6 border border-indigo-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="text-headline text-xl text-gray-900">Complete Stack Integration</h4>
              <p className="text-body-premium text-gray-600">POV AI as core infrastructure layer</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-700"><strong>Discovery OS</strong> → Creative discovery engine</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-sm text-gray-700"><strong>Clone Tree™</strong> → POV originality tracking</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700"><strong>Style Node™</strong> → POV IP ownership</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-sm text-gray-700"><strong>Smart Contracts™</strong> → Legal protection</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                <span className="text-sm text-gray-700"><strong>Face Pin™</strong> → Identity consent</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-700"><strong>Catalog™</strong> → Commerce integration</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-indigo-200">
            <div className="text-center">
              <div className="text-sm font-medium text-indigo-900 mb-2">
                🎯 Result: POV AI isn't just a "fun generator"
              </div>
              <div className="text-sm text-indigo-800">
                It's the core creative engine that powers FinePOSEY's entire cultural commerce ecosystem
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Collaboration Toolkit */}
      {activeTab === 'brand-toolkit' && (
        <div className="space-y-8">
          {/* Brand POV Seeding */}
          <div className="glass-card p-8">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-headline text-2xl text-gray-900">Brand POV Seeding</h3>
                <p className="text-body-premium text-gray-600">Seed POV IP directly into target Cliques</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Active POV Packs */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-3xl p-6 border border-purple-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">🎭</div>
                    <div>
                      <h4 className="text-headline text-xl text-purple-900">Prada Afterparty POV Pack</h4>
                      <p className="text-sm text-purple-700">Exclusive to Luxury Clique+™ members</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-purple-600">Live</div>
                    <div className="text-sm text-purple-700">234 members accessed</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-white rounded-apple-xl p-4">
                    <div className="font-medium text-gray-900 mb-2">Nightclub Elegance POV</div>
                    <div className="text-sm text-gray-600 mb-3">Red dress + club lighting + confidence energy</div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-xs text-green-600">89 POVs created</span>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-apple-xl p-4">
                    <div className="font-medium text-gray-900 mb-2">Rooftop Sophistication POV</div>
                    <div className="text-sm text-gray-600 mb-3">City skyline + golden hour + champagne moment</div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-xs text-blue-600">67 POVs created</span>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-apple-xl p-4">
                    <div className="font-medium text-gray-900 mb-2">Cultural Dinner POV</div>
                    <div className="text-sm text-gray-600 mb-3">Fine dining + cultural appreciation + intimate setting</div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-xs text-purple-600">45 POVs created</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-purple-100 rounded-apple-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-purple-900">Campaign Performance</div>
                      <div className="text-sm text-purple-800">201 total POVs • $45,670 in clone sales • 89% brand alignment</div>
                    </div>
                    <button className="bg-purple-600 text-white px-4 py-2 rounded-apple-xl hover:bg-purple-700 tesla-transition">
                      View Analytics
                    </button>
                  </div>
                </div>
              </div>

              {/* POV Challenge Framework */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-apple-3xl p-6 border border-blue-200">
                <div className="flex items-center space-x-3 mb-4">
                  <Target className="w-8 h-8 text-blue-600" />
                  <div>
                    <h4 className="text-headline text-xl text-blue-900">Sponsored POV Challenges</h4>
                    <p className="text-sm text-blue-700">Clique+™ brand partnerships unlock exclusive POV AI Packs</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white rounded-apple-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="font-medium text-gray-900">Challenge: "3 Nightlife POVs"</div>
                        <div className="text-sm text-gray-600">Shoot the Prada dress in 3 different nightlife settings</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">$2,500</div>
                        <div className="text-xs text-gray-600">Prize pool</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div className="text-center p-2 bg-gray-50 rounded-lg">
                        <div className="text-sm font-bold text-gray-900">45</div>
                        <div className="text-xs text-gray-600">Submissions</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded-lg">
                        <div className="text-sm font-bold text-blue-600">12</div>
                        <div className="text-xs text-gray-600">Cliques</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded-lg">
                        <div className="text-sm font-bold text-purple-600">89%</div>
                        <div className="text-xs text-gray-600">Brand alignment</div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 tesla-transition text-sm font-medium">
                        Join Challenge
                      </button>
                      <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 tesla-transition text-sm">
                        View Submissions
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* POV Intelligence Harvesting */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-3xl p-6 border border-green-200">
                <div className="flex items-center space-x-3 mb-4">
                  <BarChart3 className="w-8 h-8 text-green-600" />
                  <div>
                    <h4 className="text-headline text-xl text-green-900">POV Intelligence Harvesting</h4>
                    <p className="text-sm text-green-700">Brands see which POVs resonate in cultural micro-groups</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white rounded-apple-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="font-medium text-gray-900">Clique Performance Analytics</div>
                        <div className="text-sm text-gray-600">Real-time POV resonance across cultural micro-groups</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs text-green-600">Live Data</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600 mb-2">Top Performing Cliques:</div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-700">Minimalist Luxury</span>
                            <span className="font-medium text-green-600">94% resonance</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-700">Cultural Curators</span>
                            <span className="font-medium text-blue-600">87% resonance</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-700">Festival Collective</span>
                            <span className="font-medium text-purple-600">78% resonance</span>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm text-gray-600 mb-2">Emerging POV Trends:</div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-700">Heritage Storytelling</span>
                            <span className="font-medium text-orange-600">+89% growth</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-700">Sustainable Luxury</span>
                            <span className="font-medium text-green-600">+67% growth</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-700">Cultural Fusion</span>
                            <span className="font-medium text-blue-600">+45% growth</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-green-100 rounded-apple-xl p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Lightbulb className="w-4 h-4 text-green-600" />
                      <span className="font-medium text-green-900">Marketing Intelligence</span>
                    </div>
                    <div className="text-sm text-green-800 space-y-1">
                      <div>• Minimalist Clique prefers architectural backdrops (+34% engagement)</div>
                      <div>• Festival Clique responds to kinetic energy POVs (+67% clone rate)</div>
                      <div>• Cultural Clique values heritage storytelling (+89% cultural resonance)</div>
                      <div>• Cross-clique POVs bridge communities (+156% viral potential)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clique POV Intelligence */}
      {activeTab === 'clique-intelligence' && (
        <div className="space-y-8">
          {/* Clique-Specific POV Generation */}
          <div className="glass-card p-8">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-headline text-2xl text-gray-900">Clique POV Generation</h3>
                <p className="text-body-premium text-gray-600">AI adapts to your community's aesthetic DNA</p>
              </div>
            </div>

            {/* Example: Same Item, Different Clique Aesthetics */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-apple-3xl p-6 mb-6">
              <h4 className="text-headline text-lg text-gray-900 mb-4">Same Item → Different POV Suggestions</h4>
              <div className="text-sm text-gray-600 mb-4">Example: Prada Red Dress purchased by members of different Cliques</div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Minimalist Luxury Clique */}
                <div className="bg-white rounded-apple-2xl p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <span className="text-lg">⚪</span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Minimalist Luxury Clique</div>
                      <div className="text-xs text-gray-600">1,247 members</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="font-medium text-gray-900 text-sm">POV: Architectural Elegance</div>
                      <div className="text-xs text-gray-600 mb-2">Clean lines + muted lighting + minimal backdrop</div>
                      <div className="flex flex-wrap gap-1">
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">architectural</span>
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">muted-tones</span>
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">clean-composition</span>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="font-medium text-gray-900 text-sm">POV: Natural Light Serenity</div>
                      <div className="text-xs text-gray-600 mb-2">Floor-to-ceiling windows + soft shadows + contemplative mood</div>
                      <div className="flex flex-wrap gap-1">
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">natural-light</span>
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">contemplative</span>
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">serene</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Festival Clique */}
                <div className="bg-white rounded-apple-2xl p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                      <span className="text-lg">🎉</span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Festival Clique</div>
                      <div className="text-xs text-gray-600">892 members</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="bg-orange-50 rounded-lg p-3">
                      <div className="font-medium text-gray-900 text-sm">POV: Dance Floor Energy</div>
                      <div className="text-xs text-gray-600 mb-2">Kinetic movement + crowd energy + glitter lighting</div>
                      <div className="flex flex-wrap gap-1">
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">kinetic</span>
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">crowd-energy</span>
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">glitter-lighting</span>
                      </div>
                    </div>
                    
                    <div className="bg-orange-50 rounded-lg p-3">
                      <div className="font-medium text-gray-900 text-sm">POV: Festival Backstage</div>
                      <div className="text-xs text-gray-600 mb-2">Behind-scenes energy + artist interactions + authentic moments</div>
                      <div className="flex flex-wrap gap-1">
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">backstage</span>
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">authentic</span>
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">high-energy</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Micro-Community Incubation */}
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-apple-3xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Zap className="w-8 h-8 text-yellow-600" />
                <div>
                  <h4 className="text-headline text-xl text-yellow-900">Micro-Community Incubation</h4>
                  <p className="text-sm text-yellow-700">POV trends start inside Cliques, not just global level</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-apple-xl p-4">
                  <div className="font-medium text-gray-900 mb-2">Trend Incubation</div>
                  <div className="text-sm text-gray-600 mb-3">
                    POV concepts born in Cliques before global adoption
                  </div>
                  <div className="text-xs text-yellow-700">
                    "Mirror Spin POV" started in Minimalist Clique → now global trend
                  </div>
                </div>
                
                <div className="bg-white rounded-apple-xl p-4">
                  <div className="font-medium text-gray-900 mb-2">Cultural Belonging</div>
                  <div className="text-sm text-gray-600 mb-3">
                    Clique-curated POV IP vs generic global POVs
                  </div>
                  <div className="text-xs text-yellow-700">
                    Users see community-specific POV concepts → deeper connection
                  </div>
                </div>
                
                <div className="bg-white rounded-apple-xl p-4">
                  <div className="font-medium text-gray-900 mb-2">Social Validation</div>
                  <div className="text-sm text-gray-600 mb-3">
                    POV concepts pre-validated by cultural community
                  </div>
                  <div className="text-xs text-yellow-700">
                    Higher success rate: 78% vs 34% for generic POVs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* IP Integration Systems */}
      <div className="mt-8 bg-gradient-to-r from-slate-50 to-gray-50 rounded-apple-3xl p-8 border border-gray-200">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-slate-600 to-gray-700 rounded-apple-2xl flex items-center justify-center shadow-floating">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-display text-2xl text-gray-900">IP Integration Systems</h3>
            <p className="text-body-premium text-gray-600">Comprehensive intellectual property protection</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Style Node Registry */}
          <div className="glass-card p-6 hover-lift">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <Database className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-headline text-lg text-gray-900">Style Node Registry™</h4>
                <p className="text-sm text-gray-600">Register POV concepts as cultural IP</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="bg-purple-50 rounded-apple-xl p-3">
                <div className="font-medium text-purple-900 mb-1">Clique-Originated POVs</div>
                <div className="text-sm text-purple-800">Register trending concepts before mainstream adoption</div>
                <div className="flex items-center space-x-2 mt-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-xs text-purple-700">3 concepts ready for registration</span>
                </div>
              </div>
              
              <div className="bg-blue-50 rounded-apple-xl p-3">
                <div className="font-medium text-blue-900 mb-1">IP Protection Level</div>
                <div className="text-sm text-blue-800">Premium blockchain protection active</div>
                <div className="flex items-center space-x-2 mt-2">
                  <Cpu className="w-3 h-3 text-blue-600" />
                  <span className="text-xs text-blue-700">Polygon smart contracts deployed</span>
                </div>
              </div>
              
              <div className="bg-green-50 rounded-apple-xl p-3">
                <div className="font-medium text-green-900 mb-1">Revenue Generated</div>
                <div className="text-sm text-green-800">$3,900 from Style Node licensing</div>
                <div className="flex items-center space-x-2 mt-2">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-700">156 total usages across cliques</span>
                </div>
              </div>
            </div>
          </div>

          {/* Smart Folder Contracts */}
          <div className="glass-card p-6 hover-lift">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-headline text-lg text-gray-900">Smart Folder Contracts™</h4>
                <p className="text-sm text-gray-600">Auto-handle royalty distribution</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="bg-blue-50 rounded-apple-xl p-3">
                <div className="font-medium text-blue-900 mb-1">Brand POV Challenges</div>
                <div className="text-sm text-blue-800">Automatic royalty splits for Clique+™ campaigns</div>
                <div className="flex items-center space-x-2 mt-2">
                  <Zap className="w-3 h-3 text-blue-600" />
                  <span className="text-xs text-blue-700">COS challenge: $2,500 distributed</span>
                </div>
              </div>
              
              <div className="bg-green-50 rounded-apple-xl p-3">
                <div className="font-medium text-green-900 mb-1">Revenue Distribution</div>
                <div className="text-sm text-green-800">40% Originator • 20% Adopters • 20% Clique • 20% Platform</div>
                <div className="flex items-center space-x-2 mt-2">
                  <DollarSign className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-700">Instant payouts via smart contract</span>
                </div>
              </div>
              
              <div className="bg-purple-50 rounded-apple-xl p-3">
                <div className="font-medium text-purple-900 mb-1">Legal Protection</div>
                <div className="text-sm text-purple-800">IP rights + attribution automatically enforced</div>
                <div className="flex items-center space-x-2 mt-2">
                  <Shield className="w-3 h-3 text-purple-600" />
                  <span className="text-xs text-purple-700">Blockchain-verified ownership</span>
                </div>
              </div>
            </div>
          </div>

          {/* Face Pin Protection */}
          <div className="glass-card p-6 hover-lift">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <Eye className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-headline text-lg text-gray-900">Face Pin™ Protection</h4>
                <p className="text-sm text-gray-600">Consent protection for POV remixes</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="bg-green-50 rounded-apple-xl p-3">
                <div className="font-medium text-green-900 mb-1">Individual Protection</div>
                <div className="text-sm text-green-800">Face Pin™ protects people in remixed POV content</div>
                <div className="flex items-center space-x-2 mt-2">
                  <Users className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-700">23 verified faces in Clique POVs</span>
                </div>
              </div>
              
              <div className="bg-blue-50 rounded-apple-xl p-3">
                <div className="font-medium text-blue-900 mb-1">Consent Management</div>
                <div className="text-sm text-blue-800">Automatic consent checks for POV remixes</div>
                <div className="flex items-center space-x-2 mt-2">
                  <CheckCircle className="w-3 h-3 text-blue-600" />
                  <span className="text-xs text-blue-700">100% consent compliance rate</span>
                </div>
              </div>
              
              <div className="bg-orange-50 rounded-apple-xl p-3">
                <div className="font-medium text-orange-900 mb-1">Privacy Controls</div>
                <div className="text-sm text-orange-800">Granular control over POV usage rights</div>
                <div className="flex items-center space-x-2 mt-2">
                  <Lock className="w-3 h-3 text-orange-600" />
                  <span className="text-xs text-orange-700">Individual privacy settings respected</span>
                </div>
              </div>
            </div>
          </div>

          {/* Catalog Integration */}
          <div className="glass-card p-6 hover-lift">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-headline text-lg text-gray-900">Catalog™ Integration</h4>
                <p className="text-sm text-gray-600">Every POV prompt links to shoppable items</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="bg-orange-50 rounded-apple-xl p-3">
                <div className="font-medium text-orange-900 mb-1">Direct Commerce Links</div>
                <div className="text-sm text-orange-800">POV AI ensures every prompt connects to products</div>
                <div className="flex items-center space-x-2 mt-2">
                  <Link className="w-3 h-3 text-orange-600" />
                  <span className="text-xs text-orange-700">100% shoppable POV concepts</span>
                </div>
              </div>
              
              <div className="bg-purple-50 rounded-apple-xl p-3">
                <div className="font-medium text-purple-900 mb-1">Clone Commerce Ready</div>
                <div className="text-sm text-purple-800">Instant cloning from POV moments</div>
                <div className="flex items-center space-x-2 mt-2">
                  <Copy className="w-3 h-3 text-purple-600" />
                  <span className="text-xs text-purple-700">234 items auto-tagged for cloning</span>
                </div>
              </div>
              
              <div className="bg-green-50 rounded-apple-xl p-3">
                <div className="font-medium text-green-900 mb-1">Conversion Tracking</div>
                <div className="text-sm text-green-800">POV → Purchase analytics for brands</div>
                <div className="flex items-center space-x-2 mt-2">
                  <BarChart3 className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-700">12.4% POV-to-purchase rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Monetization Flow Visualization */}
        <div className="mt-8 bg-white rounded-apple-3xl p-6 shadow-floating">
          <h4 className="text-headline text-xl text-gray-900 mb-6">POV IP™ Monetization Flow</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-xl">
              <div className="w-12 h-12 bg-purple-100 rounded-apple-2xl flex items-center justify-center mx-auto mb-3">
                <Lightbulb className="w-6 h-6 text-purple-600" />
              </div>
              <div className="font-bold text-purple-900">1. POV Creation</div>
              <div className="text-sm text-purple-700">Clique member creates POV</div>
              <div className="text-xs text-purple-600 mt-1">Original concept registered</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-apple-xl">
              <div className="w-12 h-12 bg-blue-100 rounded-apple-2xl flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div className="font-bold text-blue-900">2. Clique Adoption</div>
              <div className="text-sm text-blue-700">Members adopt & remix</div>
              <div className="text-xs text-blue-600 mt-1">Clone Tree™ tracks lineage</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-xl">
              <div className="w-12 h-12 bg-green-100 rounded-apple-2xl flex items-center justify-center mx-auto mb-3">
                <Crown className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-bold text-green-900">3. Brand Sponsorship</div>
              <div className="text-sm text-green-700">Brands sponsor trending POVs</div>
              <div className="text-xs text-green-600 mt-1">Smart contracts activate</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-apple-xl">
              <div className="w-12 h-12 bg-orange-100 rounded-apple-2xl flex items-center justify-center mx-auto mb-3">
                <DollarSign className="w-6 h-6 text-orange-600" />
              </div>
              <div className="font-bold text-orange-900">4. Revenue Split</div>
              <div className="text-sm text-orange-700">Automatic royalty distribution</div>
              <div className="text-xs text-orange-600 mt-1">40% Originator • 20% Adopters • 20% Clique • 20% Platform</div>
            </div>
          </div>
        </div>

        {/* Live IP Protection Status */}
        <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-apple-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-indigo-600" />
              <span className="font-medium text-indigo-900">Live IP Protection Status</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-600">All Systems Active</span>
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white rounded-apple-lg p-3 text-center">
              <div className="text-sm font-medium text-indigo-800">Style Nodes™</div>
              <div className="text-xs text-indigo-600">3 registered</div>
              <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mt-1"></div>
            </div>
            <div className="bg-white rounded-apple-lg p-3 text-center">
              <div className="text-sm font-medium text-blue-800">Smart Contracts</div>
              <div className="text-xs text-blue-600">2 active</div>
              <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mt-1"></div>
            </div>
            <div className="bg-white rounded-apple-lg p-3 text-center">
              <div className="text-sm font-medium text-green-800">Face Pin™</div>
              <div className="text-xs text-green-600">23 verified</div>
              <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mt-1"></div>
            </div>
            <div className="bg-white rounded-apple-lg p-3 text-center">
              <div className="text-sm font-medium text-orange-800">Catalog™</div>
              <div className="text-xs text-orange-600">100% linked</div>
              <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mt-1"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};