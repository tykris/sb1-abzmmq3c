import { useState, useCallback, useEffect } from 'react';
import { ResaleItem, ResaleOffer, AICommerceAgent, ResaleMarketplaceFilters, PeerTradingMatch, ResaleBundle, UserStorefront, CulturalDemandSignal } from '../types/marketplace';
import { useAppContext } from '../context/AppContext';
import { useInteractionTracker } from './useInteractionTracker';
import { useWardrobe } from './useWardrobe';
import { useAIRecommendations } from './useAIRecommendations';

interface WardrobeItem {
  id: string;
  name: string;
  category: string;
  brand: string;
  color: string[];
  style: string[];
  price: number;
  imageUrl: string;
  tags: string[];
  size: string;
  material?: string;
  season?: string;
  culturalOrigin?: string;
  addedAt: Date;
  lastWorn?: Date;
  wearCount: number;
  mood?: string;
  occasion?: string[];
}

interface UseResaleAgentReturn {
  // Resale suggestions and listings
  resaleSuggestions: WardrobeItem[];
  myResaleListings: ResaleItem[];
  marketplaceItems: ResaleItem[];
  resaleBundles: ResaleBundle[];
  userStorefront: UserStorefront | null;
  culturalDemandSignals: CulturalDemandSignal[];
  
  // AI Commerce Agent
  commerceAgent: AICommerceAgent | null;
  
  // Trading and offers
  peerTradingMatches: PeerTradingMatch[];
  receivedOffers: ResaleOffer[];
  sentOffers: ResaleOffer[];
  
  // Actions
  createResaleListing: (wardrobeItemId: string, customPrice?: number) => Promise<ResaleItem>;
  createResaleBundle: (bundleData: Omit<ResaleBundle, 'id' | 'createdAt' | 'views' | 'likes'>) => Promise<ResaleBundle>;
  updateResaleListing: (listingId: string, updates: Partial<ResaleItem>) => Promise<void>;
  deleteResaleListing: (listingId: string) => Promise<void>;
  purchaseResaleItem: (itemId: string) => Promise<void>;
  makeOffer: (itemId: string, offerPrice: number, message?: string) => Promise<ResaleOffer>;
  respondToOffer: (offerId: string, action: 'accept' | 'decline' | 'counter', counterPrice?: number) => Promise<void>;
  updateResaleReputation: (userId: string, scoreChange: number) => Promise<void>;
  createUserStorefront: (storefrontData: Omit<UserStorefront, 'id' | 'createdAt' | 'lastActiveAt'>) => Promise<void>;
  
  // AI Agent management
  createCommerceAgent: (type: AICommerceAgent['type'], settings: AICommerceAgent['settings']) => Promise<void>;
  updateAgentSettings: (settings: Partial<AICommerceAgent['settings']>) => Promise<void>;
  toggleAgent: (active: boolean) => Promise<void>;
  
  // Marketplace functions
  searchMarketplace: (filters: ResaleMarketplaceFilters) => ResaleItem[];
  getPersonalizedResaleRecommendations: () => Promise<ResaleItem[]>;
  findPeerTradingMatches: () => Promise<PeerTradingMatch[]>;
  getCulturalDemandSignals: (location?: string) => Promise<CulturalDemandSignal[]>;
  
  isLoading: boolean;
  error: string | null;
}

export const useResaleAgent = (): UseResaleAgentReturn => {
  const [resaleSuggestions, setResaleSuggestions] = useState<WardrobeItem[]>([]);
  const [myResaleListings, setMyResaleListings] = useState<ResaleItem[]>([]);
  const [marketplaceItems, setMarketplaceItems] = useState<ResaleItem[]>([]);
  const [resaleBundles, setResaleBundles] = useState<ResaleBundle[]>([]);
  const [userStorefront, setUserStorefront] = useState<UserStorefront | null>(null);
  const [culturalDemandSignals, setCulturalDemandSignals] = useState<CulturalDemandSignal[]>([]);
  const [commerceAgent, setCommerceAgent] = useState<AICommerceAgent | null>(null);
  const [peerTradingMatches, setPeerTradingMatches] = useState<PeerTradingMatch[]>([]);
  const [receivedOffers, setReceivedOffers] = useState<ResaleOffer[]>([]);
  const [sentOffers, setSentOffers] = useState<ResaleOffer[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { state, addCultureTokens } = useAppContext();
  const { trackInteraction } = useInteractionTracker();
  const { items: wardrobeItems, getResaleSuggestions } = useWardrobe();
  const { findPersonaMatches } = useAIRecommendations();

  // Load resale data on mount
  useEffect(() => {
    loadResaleData();
  }, []);

  // Update resale suggestions when wardrobe changes
  useEffect(() => {
    if (wardrobeItems.length > 0) {
      const suggestions = getResaleSuggestions();
      setResaleSuggestions(suggestions);
    }
  }, [wardrobeItems, getResaleSuggestions]);

  const loadResaleData = async () => {
    setIsLoading(true);
    try {
      // Load from localStorage for demo
      const savedListings = localStorage.getItem(`resale_listings_${state.user?.id}`);
      const savedAgent = localStorage.getItem(`commerce_agent_${state.user?.id}`);
      const savedMarketplace = localStorage.getItem('resale_marketplace');
      const savedOffers = localStorage.getItem(`resale_offers_${state.user?.id}`);
      const savedBundles = localStorage.getItem(`resale_bundles_${state.user?.id}`);
      const savedStorefront = localStorage.getItem(`user_storefront_${state.user?.id}`);
      const savedDemandSignals = localStorage.getItem('cultural_demand_signals');

      if (savedListings) setMyResaleListings(JSON.parse(savedListings));
      if (savedAgent) {
        const agent = JSON.parse(savedAgent);
        // Convert date strings back to Date objects
        if (agent.createdAt) agent.createdAt = new Date(agent.createdAt);
        if (agent.lastActiveAt) agent.lastActiveAt = new Date(agent.lastActiveAt);
        setCommerceAgent(agent);
      }
      if (savedMarketplace) setMarketplaceItems(JSON.parse(savedMarketplace));
      if (savedBundles) setResaleBundles(JSON.parse(savedBundles));
      if (savedStorefront) setUserStorefront(JSON.parse(savedStorefront));
      if (savedDemandSignals) setCulturalDemandSignals(JSON.parse(savedDemandSignals));
      if (savedOffers) {
        const offers = JSON.parse(savedOffers);
        setReceivedOffers(offers.received || []);
        setSentOffers(offers.sent || []);
      }

      // Generate mock marketplace data if none exists
      if (!savedMarketplace) {
        generateMockMarketplaceItems();
      }
      
      // Generate cultural demand signals if none exist
      if (!savedDemandSignals) {
        generateCulturalDemandSignals();
      }
    } catch (error) {
      console.error('Failed to load resale data:', error);
      setError('Failed to load resale data');
    } finally {
      setIsLoading(false);
    }
  };

  const generateMockMarketplaceItems = () => {
    const mockItems: ResaleItem[] = [
      {
        id: 'resale_1',
        userId: 'user_zara_capetown',
        wardrobeItemId: 'wardrobe_1',
        name: 'Jacquemus White Linen Wide-Leg Pants',
        description: 'Worn once in Tulum. Perfect for coastal vacation vibes.',
        imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        originalPrice: 420,
        resalePrice: 280,
        suggestedPrice: 280,
        status: 'listed',
        condition: 'like_new',
        brand: 'Jacquemus',
        category: 'pants',
        size: 'M',
        color: ['white'],
        style: ['minimalist', 'coastal'],
        tags: ['linen', 'wide-leg', 'vacation', 'coastal'],
        listedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        suggestedBuyerIds: ['user_santorini', 'user_bali'],
        tasteMatchScore: 0.94,
        aiRecommendationReason: [
          'Perfect for coastal vacation aesthetic',
          'Matches minimalist style preference',
          'High-quality linen trending for summer'
        ],
        lastWornDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
        wearCount: 1,
        trendingScore: 0.87,
        location: 'Cape Town, South Africa',
        shippingOptions: ['standard', 'express'],
        negotiable: true,
        sellerReputationScore: 92,
        culturalRelevanceScore: 0.89,
        seasonalDemandScore: 0.95
      },
      {
        id: 'resale_2',
        userId: 'user_milan_sofia',
        wardrobeItemId: 'wardrobe_2',
        name: 'Bottega Veneta Mini Jodie Bag',
        description: 'Iconic woven leather bag in butter yellow. Barely used.',
        imageUrl: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
        originalPrice: 1800,
        resalePrice: 1350,
        suggestedPrice: 1350,
        status: 'listed',
        condition: 'like_new',
        brand: 'Bottega Veneta',
        category: 'bags',
        size: 'Mini',
        color: ['yellow', 'butter'],
        style: ['luxury', 'minimalist'],
        tags: ['woven', 'leather', 'iconic', 'investment'],
        listedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        suggestedBuyerIds: ['user_luxury_lover', 'user_yellow_enthusiast'],
        tasteMatchScore: 0.91,
        aiRecommendationReason: [
          'Luxury investment piece',
          'Trending butter yellow color',
          'Matches sophisticated taste profile'
        ],
        lastWornDate: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000),
        wearCount: 3,
        trendingScore: 0.92,
        location: 'Milan, Italy',
        shippingOptions: ['standard', 'express', 'white_glove'],
        negotiable: false,
        sellerReputationScore: 98,
        culturalRelevanceScore: 0.93,
        seasonalDemandScore: 0.78
      },
      {
        id: 'resale_3',
        userId: 'user_tokyo_yuki',
        wardrobeItemId: 'wardrobe_3',
        name: 'Issey Miyake Pleated Midi Skirt',
        description: 'Avant-garde pleated design. Perfect for creative professionals.',
        imageUrl: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
        originalPrice: 650,
        resalePrice: 420,
        suggestedPrice: 420,
        status: 'listed',
        condition: 'good',
        brand: 'Issey Miyake',
        category: 'skirts',
        size: 'S',
        color: ['black'],
        style: ['avant-garde', 'minimalist', 'japanese'],
        tags: ['pleated', 'midi', 'creative', 'architectural'],
        listedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        suggestedBuyerIds: ['user_creative_berlin', 'user_architect_nyc'],
        tasteMatchScore: 0.88,
        aiRecommendationReason: [
          'Matches avant-garde aesthetic preference',
          'Japanese design philosophy alignment',
          'Perfect for creative professional settings'
        ],
        lastWornDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
        wearCount: 5,
        trendingScore: 0.85,
        location: 'Tokyo, Japan',
        shippingOptions: ['standard', 'express'],
        negotiable: true,
        sellerReputationScore: 95,
        culturalRelevanceScore: 0.91,
        seasonalDemandScore: 0.82
      }
    ];

    setMarketplaceItems(mockItems);
    localStorage.setItem('resale_marketplace', JSON.stringify(mockItems));
  };

  const generateCulturalDemandSignals = () => {
    const signals: CulturalDemandSignal[] = [
      {
        id: 'demand_1',
        location: 'Berlin, Germany',
        category: 'accessories',
        style: ['metallic', 'industrial', 'avant-garde'],
        colors: ['silver', 'chrome', 'gunmetal'],
        materials: ['metal', 'leather', 'synthetic'],
        demandScore: 0.92,
        trendingReason: [
          'Berlin Fashion Week influence',
          'Industrial aesthetic revival',
          'Techno culture crossover'
        ],
        timeframe: 'peak',
        culturalContext: 'Berlin underground fashion scene',
        influencingFactors: ['Music festivals', 'Art exhibitions', 'Club culture'],
        createdAt: new Date()
      },
      {
        id: 'demand_2',
        location: 'Lagos, Nigeria',
        category: 'traditional',
        style: ['afrofuturism', 'traditional', 'bold'],
        colors: ['gold', 'emerald', 'royal-blue'],
        materials: ['ankara', 'silk', 'beads'],
        demandScore: 0.88,
        trendingReason: [
          'Afrobeats global influence',
          'Cultural pride movement',
          'International fashion recognition'
        ],
        timeframe: 'rising',
        culturalContext: 'Nigerian cultural renaissance',
        influencingFactors: ['Music industry', 'Diaspora influence', 'Fashion weeks'],
        createdAt: new Date()
      },
      {
        id: 'demand_3',
        location: 'Santorini, Greece',
        category: 'vacation',
        style: ['coastal', 'minimalist', 'romantic'],
        colors: ['white', 'blue', 'cream'],
        materials: ['linen', 'cotton', 'silk'],
        demandScore: 0.85,
        trendingReason: [
          'Summer vacation season',
          'Instagram aesthetic demand',
          'Mediterranean lifestyle trend'
        ],
        timeframe: 'peak',
        culturalContext: 'Greek island vacation culture',
        influencingFactors: ['Tourism season', 'Social media', 'Destination weddings'],
        createdAt: new Date()
      }
    ];

    setCulturalDemandSignals(signals);
    localStorage.setItem('cultural_demand_signals', JSON.stringify(signals));
  };

  const simulateAIPrice = useCallback((wardrobeItem: WardrobeItem): number => {
    let resalePrice = wardrobeItem.price;
    
    // Condition factor
    const conditionFactor = wardrobeItem.wearCount === 0 ? 0.85 : 
                           wardrobeItem.wearCount <= 3 ? 0.75 : 
                           wardrobeItem.wearCount <= 10 ? 0.65 : 0.5;
    
    // Brand factor
    const luxuryBrands = ['Jacquemus', 'Bottega Veneta', 'Prada', 'Hermès', 'Chanel'];
    const brandFactor = luxuryBrands.includes(wardrobeItem.brand) ? 1.1 : 0.9;
    
    // Trending factor (simplified)
    const trendingStyles = ['minimalist', 'coastal', 'luxury'];
    const trendingFactor = wardrobeItem.style.some(style => trendingStyles.includes(style)) ? 1.05 : 0.95;
    
    // Cultural demand factor
    const culturalDemandFactor = getCulturalDemandFactor(wardrobeItem);
    
    // Seasonal factor
    const seasonalFactor = getSeasonalFactor(wardrobeItem);
    
    resalePrice = resalePrice * conditionFactor * brandFactor * trendingFactor * culturalDemandFactor * seasonalFactor;
    
    return Math.round(resalePrice);
  }, []);

  const getCulturalDemandFactor = (item: WardrobeItem): number => {
    // Check if item matches any current cultural demand signals
    const matchingSignals = culturalDemandSignals.filter(signal => 
      signal.category === item.category ||
      signal.style.some(style => item.style.includes(style)) ||
      signal.colors.some(color => item.color.includes(color))
    );
    
    if (matchingSignals.length === 0) return 1.0;
    
    const avgDemandScore = matchingSignals.reduce((sum, signal) => sum + signal.demandScore, 0) / matchingSignals.length;
    return 0.8 + (avgDemandScore * 0.4); // Range: 0.8 - 1.2
  };

  const getSeasonalFactor = (item: WardrobeItem): number => {
    if (!item.season) return 1.0;
    
    const currentMonth = new Date().getMonth();
    const isInSeason = 
      (item.season === 'summer' && [5, 6, 7, 8].includes(currentMonth)) ||
      (item.season === 'winter' && [11, 0, 1, 2].includes(currentMonth)) ||
      (item.season === 'spring' && [2, 3, 4].includes(currentMonth)) ||
      (item.season === 'fall' && [8, 9, 10].includes(currentMonth));
    
    return isInSeason ? 1.1 : 0.9;
  };

  const suggestIdealBuyers = useCallback(async (resaleItem: ResaleItem): Promise<string[]> => {
    try {
      // Use persona matching to find users with similar taste
      const matches = await findPersonaMatches(5);
      
      // Filter matches based on item characteristics
      const idealBuyers = matches
        .filter(match => {
          // Check if they have similar style preferences
          const styleOverlap = match.sharedInterests.some(interest => 
            resaleItem.style.some(style => interest.toLowerCase().includes(style))
          );
          
          // Check cultural alignment for location-based items
          const locationMatch = match.culturalAlignment > 0.7;
          
          return styleOverlap && locationMatch;
        })
        .map(match => match.userId);

      return idealBuyers;
    } catch (error) {
      console.error('Failed to suggest ideal buyers:', error);
      return [];
    }
  }, [findPersonaMatches]);

  const createResaleListing = useCallback(async (
    wardrobeItemId: string, 
    customPrice?: number
  ): Promise<ResaleItem> => {
    const wardrobeItem = wardrobeItems.find(item => item.id === wardrobeItemId);
    if (!wardrobeItem) throw new Error('Wardrobe item not found');

    const suggestedPrice = customPrice || simulateAIPrice(wardrobeItem);
    const suggestedBuyers = await suggestIdealBuyers({
      style: wardrobeItem.style,
      color: wardrobeItem.color,
      brand: wardrobeItem.brand
    } as ResaleItem);

    const resaleItem: ResaleItem = {
      id: `resale_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId: state.user?.id || '',
      wardrobeItemId,
      name: wardrobeItem.name,
      description: `${wardrobeItem.brand} ${wardrobeItem.name} in excellent condition.`,
      imageUrl: wardrobeItem.imageUrl,
      originalPrice: wardrobeItem.price,
      resalePrice: suggestedPrice,
      suggestedPrice,
      status: 'listed',
      condition: wardrobeItem.wearCount === 0 ? 'new' : 
                wardrobeItem.wearCount <= 3 ? 'like_new' : 'good',
      brand: wardrobeItem.brand,
      category: wardrobeItem.category,
      size: 'M', // Would come from wardrobe item
      color: wardrobeItem.color,
      style: wardrobeItem.style,
      tags: wardrobeItem.tags,
      listedAt: new Date(),
      suggestedBuyerIds: suggestedBuyers,
      tasteMatchScore: 0.85,
      aiRecommendationReason: [
        'Item not worn recently - perfect for resale',
        'High demand for this brand and style',
        'Matches current market trends'
      ],
      lastWornDate: wardrobeItem.lastWorn,
      wearCount: wardrobeItem.wearCount,
      trendingScore: 0.8,
      location: 'User Location', // Would come from user profile
      shippingOptions: ['standard', 'express'],
      negotiable: true,
      sellerReputationScore: 85, // Would come from user's reputation
      culturalRelevanceScore: getCulturalRelevanceScore(wardrobeItem),
      seasonalDemandScore: getSeasonalDemandScore(wardrobeItem)
    };

    const updatedListings = [...myResaleListings, resaleItem];
    setMyResaleListings(updatedListings);
    localStorage.setItem(`resale_listings_${state.user?.id}`, JSON.stringify(updatedListings));

    // Add to marketplace
    const updatedMarketplace = [...marketplaceItems, resaleItem];
    setMarketplaceItems(updatedMarketplace);
    localStorage.setItem('resale_marketplace', JSON.stringify(updatedMarketplace));

    // Track listing creation
    trackInteraction('resale_listing_create', 'product', 'save', {
      brand: wardrobeItem.brand,
      category: wardrobeItem.category,
      originalPrice: wardrobeItem.price,
      resalePrice: suggestedPrice
    });

    // Award tokens for listing
    addCultureTokens(15);

    return resaleItem;
  }, [wardrobeItems, myResaleListings, marketplaceItems, state.user, simulateAIPrice, suggestIdealBuyers, trackInteraction, addCultureTokens]);

  const getCulturalRelevanceScore = (item: WardrobeItem): number => {
    // Calculate how culturally relevant the item is based on current signals
    const relevantSignals = culturalDemandSignals.filter(signal =>
      signal.style.some(style => item.style.includes(style)) ||
      signal.colors.some(color => item.color.includes(color)) ||
      (item.culturalOrigin && signal.culturalContext.toLowerCase().includes(item.culturalOrigin.toLowerCase()))
    );
    
    if (relevantSignals.length === 0) return 0.5;
    
    return relevantSignals.reduce((sum, signal) => sum + signal.demandScore, 0) / relevantSignals.length;
  };

  const getSeasonalDemandScore = (item: WardrobeItem): number => {
    if (!item.season) return 0.7;
    
    const currentMonth = new Date().getMonth();
    const isInSeason = 
      (item.season === 'summer' && [5, 6, 7, 8].includes(currentMonth)) ||
      (item.season === 'winter' && [11, 0, 1, 2].includes(currentMonth)) ||
      (item.season === 'spring' && [2, 3, 4].includes(currentMonth)) ||
      (item.season === 'fall' && [8, 9, 10].includes(currentMonth));
    
    return isInSeason ? 0.9 : 0.4;
  };

  const createResaleBundle = useCallback(async (
    bundleData: Omit<ResaleBundle, 'id' | 'createdAt' | 'views' | 'likes'>
  ): Promise<ResaleBundle> => {
    const newBundle: ResaleBundle = {
      ...bundleData,
      id: `bundle_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      views: 0,
      likes: 0
    };

    const updatedBundles = [...resaleBundles, newBundle];
    setResaleBundles(updatedBundles);
    localStorage.setItem(`resale_bundles_${state.user?.id}`, JSON.stringify(updatedBundles));

    // Track bundle creation
    trackInteraction('resale_bundle_create', 'folder', 'save', {
      theme: bundleData.theme,
      itemCount: bundleData.items.length,
      bundlePrice: bundleData.bundlePrice
    });

    // Award tokens for bundle creation
    addCultureTokens(25);

    return newBundle;
  }, [resaleBundles, state.user, trackInteraction, addCultureTokens]);

  const updateResaleReputation = useCallback(async (userId: string, scoreChange: number) => {
    // This would update the user's reputation score in the tastemaker profile
    // For now, we'll just track the interaction
    trackInteraction('reputation_update', 'folder', 'rate', {
      userId,
      scoreChange,
      newScore: Math.max(0, Math.min(100, 85 + scoreChange)) // Mock current score of 85
    });
  }, [trackInteraction]);

  const createUserStorefront = useCallback(async (
    storefrontData: Omit<UserStorefront, 'id' | 'createdAt' | 'lastActiveAt'>
  ) => {
    const newStorefront: UserStorefront = {
      ...storefrontData,
      id: `storefront_${Date.now()}`,
      createdAt: new Date(),
      lastActiveAt: new Date()
    };

    setUserStorefront(newStorefront);
    localStorage.setItem(`user_storefront_${state.user?.id}`, JSON.stringify(newStorefront));

    // Track storefront creation
    trackInteraction('storefront_create', 'folder', 'save', {
      storeName: storefrontData.storeName,
      categories: storefrontData.categories
    });

    // Award tokens for storefront creation
    addCultureTokens(50);
  }, [state.user, trackInteraction, addCultureTokens]);

  const getCulturalDemandSignals = useCallback(async (location?: string): Promise<CulturalDemandSignal[]> => {
    if (location) {
      return culturalDemandSignals.filter(signal => 
        signal.location.toLowerCase().includes(location.toLowerCase())
      );
    }
    return culturalDemandSignals;
  }, [culturalDemandSignals]);

  const updateResaleListing = useCallback(async (listingId: string, updates: Partial<ResaleItem>) => {
    const updatedListings = myResaleListings.map(listing => 
      listing.id === listingId ? { ...listing, ...updates } : listing
    );
    setMyResaleListings(updatedListings);
    localStorage.setItem(`resale_listings_${state.user?.id}`, JSON.stringify(updatedListings));

    // Update marketplace
    const updatedMarketplace = marketplaceItems.map(item =>
      item.id === listingId ? { ...item, ...updates } : item
    );
    setMarketplaceItems(updatedMarketplace);
    localStorage.setItem('resale_marketplace', JSON.stringify(updatedMarketplace));
  }, [myResaleListings, marketplaceItems, state.user]);

  const deleteResaleListing = useCallback(async (listingId: string) => {
    const updatedListings = myResaleListings.filter(listing => listing.id !== listingId);
    setMyResaleListings(updatedListings);
    localStorage.setItem(`resale_listings_${state.user?.id}`, JSON.stringify(updatedListings));

    // Remove from marketplace
    const updatedMarketplace = marketplaceItems.filter(item => item.id !== listingId);
    setMarketplaceItems(updatedMarketplace);
    localStorage.setItem('resale_marketplace', JSON.stringify(updatedMarketplace));

    trackInteraction('resale_listing_delete', 'product', 'save', { listingId });
  }, [myResaleListings, marketplaceItems, state.user, trackInteraction]);

  const purchaseResaleItem = useCallback(async (itemId: string) => {
    const item = marketplaceItems.find(i => i.id === itemId);
    if (!item) return;

    // Update item status
    await updateResaleListing(itemId, { status: 'sold', soldAt: new Date() });

    // Award tokens to buyer
    addCultureTokens(5);

    // Track purchase
    trackInteraction(itemId, 'product', 'purchase', {
      brand: item.brand,
      price: item.resalePrice,
      isResale: true
    });
  }, [marketplaceItems, updateResaleListing, addCultureTokens, trackInteraction]);

  const makeOffer = useCallback(async (
    itemId: string, 
    offerPrice: number, 
    message?: string
  ): Promise<ResaleOffer> => {
    const item = marketplaceItems.find(i => i.id === itemId);
    if (!item) throw new Error('Item not found');

    const offer: ResaleOffer = {
      id: `offer_${Date.now()}`,
      resaleItemId: itemId,
      buyerId: state.user?.id || '',
      sellerId: item.userId,
      offerPrice,
      message,
      status: 'pending',
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
    };

    const updatedSentOffers = [...sentOffers, offer];
    setSentOffers(updatedSentOffers);
    
    // Save offers
    const offersData = { received: receivedOffers, sent: updatedSentOffers };
    localStorage.setItem(`resale_offers_${state.user?.id}`, JSON.stringify(offersData));

    trackInteraction(itemId, 'product', 'save', { 
      action: 'make_offer',
      offerPrice,
      originalPrice: item.resalePrice
    });

    return offer;
  }, [marketplaceItems, sentOffers, receivedOffers, state.user, trackInteraction]);

  const respondToOffer = useCallback(async (
    offerId: string, 
    action: 'accept' | 'decline' | 'counter', 
    counterPrice?: number
  ) => {
    const updatedReceivedOffers = receivedOffers.map(offer => {
      if (offer.id === offerId) {
        if (action === 'counter' && counterPrice) {
          return {
            ...offer,
            status: 'countered' as const,
            counterOffer: {
              price: counterPrice,
              message: 'Counter offer',
              createdAt: new Date()
            }
          };
        }
        return { ...offer, status: action === 'accept' ? 'accepted' as const : 'declined' as const };
      }
      return offer;
    });

    setReceivedOffers(updatedReceivedOffers);
    
    const offersData = { received: updatedReceivedOffers, sent: sentOffers };
    localStorage.setItem(`resale_offers_${state.user?.id}`, JSON.stringify(offersData));

    // If accepted, complete the sale
    if (action === 'accept') {
      const offer = receivedOffers.find(o => o.id === offerId);
      if (offer) {
        await updateResaleListing(offer.resaleItemId, { 
          status: 'sold', 
          soldAt: new Date(),
          resalePrice: offer.offerPrice
        });
        addCultureTokens(25); // Reward for successful sale
      }
    }

    trackInteraction(offerId, 'product', 'save', { action });
  }, [receivedOffers, sentOffers, updateResaleListing, addCultureTokens, trackInteraction]);

  const createCommerceAgent = useCallback(async (
    type: AICommerceAgent['type'], 
    settings: AICommerceAgent['settings']
  ) => {
    const agent: AICommerceAgent = {
      id: `agent_${Date.now()}`,
      userId: state.user?.id || '',
      name: `${type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())} Agent`,
      type,
      isActive: true,
      settings,
      performance: {
        totalRecommendations: 0,
        successfulPurchases: 0,
        totalResales: 0,
        averageResaleTime: 0,
        totalEarnings: 0,
        satisfactionScore: 0
      },
      createdAt: new Date(),
      lastActiveAt: new Date()
    };

    setCommerceAgent(agent);
    localStorage.setItem(`commerce_agent_${state.user?.id}`, JSON.stringify(agent));

    // Award tokens for creating agent
    addCultureTokens(50);

    trackInteraction('commerce_agent_create', 'folder', 'save', { type });
  }, [state.user, addCultureTokens, trackInteraction]);

  const updateAgentSettings = useCallback(async (settings: Partial<AICommerceAgent['settings']>) => {
    if (!commerceAgent) return;

    const updatedAgent = {
      ...commerceAgent,
      settings: { ...commerceAgent.settings, ...settings },
      lastActiveAt: new Date()
    };

    setCommerceAgent(updatedAgent);
    localStorage.setItem(`commerce_agent_${state.user?.id}`, JSON.stringify(updatedAgent));
  }, [commerceAgent, state.user]);

  const toggleAgent = useCallback(async (active: boolean) => {
    if (!commerceAgent) return;

    const updatedAgent = { ...commerceAgent, isActive: active, lastActiveAt: new Date() };
    setCommerceAgent(updatedAgent);
    localStorage.setItem(`commerce_agent_${state.user?.id}`, JSON.stringify(updatedAgent));

    trackInteraction('commerce_agent_toggle', 'folder', 'save', { active });
  }, [commerceAgent, state.user, trackInteraction]);

  const searchMarketplace = useCallback((filters: ResaleMarketplaceFilters): ResaleItem[] => {
    return marketplaceItems.filter(item => {
      if (filters.category && item.category !== filters.category) return false;
      if (filters.brand && item.brand !== filters.brand) return false;
      if (filters.priceRange) {
        if (item.resalePrice < filters.priceRange.min || item.resalePrice > filters.priceRange.max) return false;
      }
      if (filters.size && item.size !== filters.size) return false;
      if (filters.condition && item.condition !== filters.condition) return false;
      if (filters.location && !item.location.includes(filters.location)) return false;
      if (filters.tasteMatchThreshold && item.tasteMatchScore < filters.tasteMatchThreshold) return false;
      if (filters.reputationThreshold && (item.sellerReputationScore || 0) < filters.reputationThreshold) return false;
      if (filters.culturalRelevance && (item.culturalRelevanceScore || 0) < 0.7) return false;
      if (filters.seasonalDemand) {
        const demandThreshold = filters.seasonalDemand === 'high' ? 0.8 : filters.seasonalDemand === 'medium' ? 0.5 : 0.2;
        if ((item.seasonalDemandScore || 0) < demandThreshold) return false;
      }
      
      return item.status === 'listed';
    }).sort((a, b) => {
      switch (filters.sortBy) {
        case 'price_low': return a.resalePrice - b.resalePrice;
        case 'price_high': return b.resalePrice - a.resalePrice;
        case 'newest': return b.listedAt.getTime() - a.listedAt.getTime();
        case 'taste_match': return b.tasteMatchScore - a.tasteMatchScore;
        case 'trending': return b.trendingScore - a.trendingScore;
        case 'reputation': return (b.sellerReputationScore || 0) - (a.sellerReputationScore || 0);
        default: return b.listedAt.getTime() - a.listedAt.getTime();
      }
    });
  }, [marketplaceItems]);

  const getPersonalizedResaleRecommendations = useCallback(async (): Promise<ResaleItem[]> => {
    // Filter marketplace items based on user's taste profile
    const userTasteProfile = state.user?.tasteProfile;
    if (!userTasteProfile) return marketplaceItems.slice(0, 10);

    const recommendations = marketplaceItems
      .filter(item => item.status === 'listed')
      .map(item => {
        let score = 0;
        
        // Style alignment
        if (userTasteProfile.stylePreferences?.aesthetics) {
          const styleMatch = item.style.some(style => 
            userTasteProfile.stylePreferences.aesthetics.includes(style)
          );
          if (styleMatch) score += 0.3;
        }
        
        // Color preferences
        if (userTasteProfile.stylePreferences?.colors) {
          const colorMatch = item.color.some(color =>
            userTasteProfile.stylePreferences.colors.some(pref => pref.color === color)
          );
          if (colorMatch) score += 0.2;
        }
        
        // Brand preferences
        if (userTasteProfile.stylePreferences?.brands) {
          const brandMatch = userTasteProfile.stylePreferences.brands.some(brand => 
            brand.name === item.brand
          );
          if (brandMatch) score += 0.25;
        }

        return { ...item, personalizedScore: score };
      })
      .sort((a, b) => (b.personalizedScore || 0) - (a.personalizedScore || 0))
      .slice(0, 20);

    trackInteraction('resale_recommendations', 'folder', 'search', {
      recommendationCount: recommendations.length
    });

    return recommendations;
  }, [marketplaceItems, state.user, trackInteraction]);

  const findPeerTradingMatches = useCallback(async (): Promise<PeerTradingMatch[]> => {
    // Simplified peer trading logic
    const matches: PeerTradingMatch[] = [];
    
    // Find users with complementary items
    const myItems = myResaleListings.filter(item => item.status === 'listed');
    
    if (myItems.length === 0) return matches;

    // Mock peer trading match
    const mockMatch: PeerTradingMatch = {
      id: `trade_${Date.now()}`,
      user1Id: state.user?.id || '',
      user2Id: 'user_peer_trader',
      user1Items: myItems.slice(0, 2),
      user2Items: marketplaceItems.slice(0, 2),
      matchScore: 0.87,
      tradingReason: [
        'Both users love minimalist aesthetics',
        'Complementary color palettes',
        'Similar price ranges'
      ],
      status: 'suggested',
      createdAt: new Date()
    };

    matches.push(mockMatch);
    return matches;
  }, [myResaleListings, marketplaceItems, state.user]);

  return {
    resaleSuggestions,
    myResaleListings,
    marketplaceItems,
    resaleBundles,
    userStorefront,
    culturalDemandSignals,
    commerceAgent,
    peerTradingMatches,
    receivedOffers,
    sentOffers,
    createResaleListing,
    createResaleBundle,
    updateResaleListing,
    deleteResaleListing,
    purchaseResaleItem,
    makeOffer,
    respondToOffer,
    updateResaleReputation,
    createUserStorefront,
    createCommerceAgent,
    updateAgentSettings,
    toggleAgent,
    searchMarketplace,
    getPersonalizedResaleRecommendations,
    findPeerTradingMatches,
    getCulturalDemandSignals,
    isLoading,
    error
  };
};