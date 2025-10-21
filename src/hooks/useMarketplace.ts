import { useState, useCallback, useEffect } from 'react';
import { TasteGraphExport, VisualPortfolio, TasteGraphListing, BrandInquiry, LicenseAgreement, MarketplaceAnalytics, TasteGraphSubscription, TasteGraphNFT, TasteGraphCommerceItem, TastemakerShop } from '../types/marketplace';
import { MicroTest, MicroTestResponse, MicroTestOutcome, PersonaCluster } from '../types/marketplace';
import { useAppContext } from '../context/AppContext';
import { useInteractionTracker } from './useInteractionTracker';
import { useTasteLab } from './useTasteLab';
import { useTastemakerEngine } from './useTastemakerEngine';
import { useAIRecommendations } from './useAIRecommendations';

interface UseMarketplaceReturn {
  // Export functionality
  exportTasteGraph: (format: 'json' | 'visual' | 'api', privacy: 'private' | 'public' | 'licensed') => Promise<TasteGraphExport>;
  createVisualPortfolio: (title: string, description: string, sections: string[]) => Promise<VisualPortfolio>;
  
  // Marketplace listings
  myListings: TasteGraphListing[];
  createListing: (listing: Omit<TasteGraphListing, 'id' | 'createdAt' | 'updatedAt' | 'totalLicenses' | 'revenue'>) => Promise<void>;
  updateListing: (listingId: string, updates: Partial<TasteGraphListing>) => Promise<void>;
  deleteListing: (listingId: string) => Promise<void>;
  
  // Brand interactions
  brandInquiries: BrandInquiry[];
  respondToInquiry: (inquiryId: string, message: string) => Promise<void>;
  createLicenseAgreement: (inquiryId: string, terms: any) => Promise<void>;
  
  // Market Research & Product Testing
  microTests: MicroTest[];
  createMicroTest: (test: Omit<MicroTest, 'id' | 'createdAt' | 'updatedAt' | 'metrics'>) => Promise<void>;
  getBrandMicroTests: (brandId: string) => Promise<MicroTest[]>;
  getMicroTestResults: (testId: string) => Promise<MicroTestOutcome>;
  participateInMicroTest: (testId: string, interactions: any[]) => Promise<void>;
  
  // AI Commerce Agents & Taste Resale
  tastemakerShops: TastemakerShop[];
  mySubscriptions: TasteGraphSubscription[];
  ownedNFTs: TasteGraphNFT[];
  subscribeToTasteGraph: (tastemakerId: string) => Promise<TasteGraphSubscription>;
  getTastemakerShopContent: (tastemakerId: string, options?: any) => Promise<TasteGraphCommerceItem[]>;
  mintTasteGraphNFT: () => Promise<TasteGraphNFT>;
  getOwnedTasteGraphNFTs: () => Promise<TasteGraphNFT[]>;
  
  // Analytics
  marketplaceAnalytics: MarketplaceAnalytics | null;
  myEarnings: {
    totalRevenue: number;
    monthlyRevenue: number;
    activeLicenses: number;
    pendingPayments: number;
    resaleCommissions: number;
  };
  
  isLoading: boolean;
  error: string | null;
}

export const useMarketplace = (): UseMarketplaceReturn => {
  const [myListings, setMyListings] = useState<TasteGraphListing[]>([]);
  const [brandInquiries, setBrandInquiries] = useState<BrandInquiry[]>([]);
  const [microTests, setMicroTests] = useState<MicroTest[]>([]);
  const [tastemakerShops, setTastemakerShops] = useState<TastemakerShop[]>([]);
  const [mySubscriptions, setMySubscriptions] = useState<TasteGraphSubscription[]>([]);
  const [ownedNFTs, setOwnedNFTs] = useState<TasteGraphNFT[]>([]);
  const [marketplaceAnalytics, setMarketplaceAnalytics] = useState<MarketplaceAnalytics | null>(null);
  const [myEarnings, setMyEarnings] = useState({
    totalRevenue: 0,
    monthlyRevenue: 0,
    activeLicenses: 0,
    pendingPayments: 0,
    resaleCommissions: 0
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { state, addCultureTokens } = useAppContext();
  const { trackInteraction } = useInteractionTracker();
  const { exportTasteProfile, styleDecks, tasteInsights } = useTasteLab();
  const { tastemakerProfile } = useTastemakerEngine();
  const { identifyPersonaCluster } = useAIRecommendations();

  // Load marketplace data on mount
  useEffect(() => {
    loadMarketplaceData();
  }, []);

  const loadMarketplaceData = async () => {
    setIsLoading(true);
    try {
      // Load from localStorage for demo - in production this would be from backend
      const savedListings = localStorage.getItem(`marketplace_listings_${state.user?.id}`);
      const savedInquiries = localStorage.getItem(`brand_inquiries_${state.user?.id}`);
      const savedMicroTests = localStorage.getItem(`micro_tests_${state.user?.id}`);
      const savedAnalytics = localStorage.getItem('marketplace_analytics');
      const savedEarnings = localStorage.getItem(`marketplace_earnings_${state.user?.id}`);
      const savedShops = localStorage.getItem('tastemaker_shops');
      const savedSubscriptions = localStorage.getItem(`taste_subscriptions_${state.user?.id}`);
      const savedNFTs = localStorage.getItem(`taste_nfts_${state.user?.id}`);

      if (savedListings) setMyListings(JSON.parse(savedListings));
      if (savedInquiries) setBrandInquiries(JSON.parse(savedInquiries));
      if (savedMicroTests) setMicroTests(JSON.parse(savedMicroTests));
      if (savedAnalytics) setMarketplaceAnalytics(JSON.parse(savedAnalytics));
      if (savedEarnings) setMyEarnings(JSON.parse(savedEarnings));
      if (savedShops) setTastemakerShops(JSON.parse(savedShops));
      if (savedSubscriptions) setMySubscriptions(JSON.parse(savedSubscriptions));
      if (savedNFTs) setOwnedNFTs(JSON.parse(savedNFTs));

      // Generate mock analytics if none exist
      if (!savedAnalytics) {
        generateMockAnalytics();
      }

      // Generate mock tastemaker shops if none exist
      if (!savedShops) {
        generateMockTastemakerShops();
      }
    } catch (error) {
      console.error('Failed to load marketplace data:', error);
      setError('Failed to load marketplace data');
    } finally {
      setIsLoading(false);
    }
  };

  const generateMockAnalytics = () => {
    const analytics: MarketplaceAnalytics = {
      totalListings: 1247,
      activeListings: 892,
      totalRevenue: 2840000,
      averagePrice: 1250,
      topCategories: [
        { category: 'fashion', count: 456, revenue: 1200000 },
        { category: 'luxury', count: 234, revenue: 890000 },
        { category: 'streetwear', count: 189, revenue: 450000 }
      ],
      topCreators: [
        { userId: 'creator_1', username: 'Sofia Milano', revenue: 125000, listings: 12 },
        { userId: 'creator_2', username: 'Yuki Tanaka', revenue: 98000, listings: 8 }
      ],
      brandActivity: [
        { brandId: 'brand_1', brandName: 'Luxury Corp', inquiries: 45, licenses: 12 },
        { brandId: 'brand_2', brandName: 'Street Brand', inquiries: 32, licenses: 8 }
      ],
      trendingTags: ['minimalist', 'sustainable', 'cultural-fusion', 'gen-z'],
      marketGrowth: [
        { month: 'Jan', listings: 120, revenue: 180000 },
        { month: 'Feb', listings: 145, revenue: 220000 },
        { month: 'Mar', listings: 167, revenue: 285000 }
      ]
    };

    setMarketplaceAnalytics(analytics);
    localStorage.setItem('marketplace_analytics', JSON.stringify(analytics));
  };

  const generateMockTastemakerShops = () => {
    const shops: TastemakerShop[] = [
      {
        id: 'shop_1',
        tastemakerId: 'creator_1',
        tastemakerName: 'Sofia Milano',
        tastemakerAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
        shopName: 'Milano Minimalist',
        description: 'Curated luxury minimalism from Milan\'s fashion capital',
        coverImage: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        categories: ['fashion', 'accessories', 'lifestyle'],
        totalItems: 47,
        subscribers: 1247,
        monthlyFee: 29,
        currency: 'USD',
        isActive: true,
        createdAt: new Date('2024-01-15'),
        lastUpdated: new Date(),
        featuredItems: [],
        stats: {
          totalSales: 125000,
          conversionRate: 0.12,
          averageOrderValue: 280,
          customerSatisfaction: 4.8
        }
      },
      {
        id: 'shop_2',
        tastemakerId: 'creator_2',
        tastemakerName: 'Yuki Tanaka',
        tastemakerAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
        shopName: 'Tokyo Creative Lab',
        description: 'Avant-garde finds and creative experiences from Tokyo',
        coverImage: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
        categories: ['fashion', 'art', 'experiences'],
        totalItems: 32,
        subscribers: 892,
        monthlyFee: 25,
        currency: 'USD',
        isActive: true,
        createdAt: new Date('2024-02-01'),
        lastUpdated: new Date(),
        featuredItems: [],
        stats: {
          totalSales: 67000,
          conversionRate: 0.09,
          averageOrderValue: 195,
          customerSatisfaction: 4.6
        }
      }
    ];

    setTastemakerShops(shops);
    localStorage.setItem('tastemaker_shops', JSON.stringify(shops));
  };

  const exportTasteGraph = useCallback(async (
    format: 'json' | 'visual' | 'api',
    privacy: 'private' | 'public' | 'licensed'
  ): Promise<TasteGraphExport> => {
    setIsLoading(true);
    try {
      // Get comprehensive taste data
      const tasteProfileData = await exportTasteProfile();
      
      const exportData: TasteGraphExport = {
        id: `export_${Date.now()}`,
        userId: state.user?.id || '',
        exportDate: new Date(),
        version: '1.0',
        format,
        privacy,
        data: {
          tasteProfile: state.user?.tasteProfile,
          evolutionHistory: [], // Would be populated from taste evolution data
          interactionSummary: {
            totalInteractions: state.user?.interactionHistory?.length || 0,
            topCategories: extractTopCategories(),
            culturalInfluences: extractCulturalInfluences(),
            behaviorPatterns: state.user?.behaviorPatterns || []
          },
          tastemakerMetrics: tastemakerProfile ? {
            rank: tastemakerProfile.rank,
            score: tastemakerProfile.score,
            badges: tastemakerProfile.badges,
            achievements: tastemakerProfile.achievements
          } : undefined,
          styleDecks,
          insights: tasteInsights
        }
      };

      // Track export
      trackInteraction('taste_graph_export', 'folder', 'share', {
        format,
        privacy,
        dataSize: JSON.stringify(exportData).length
      });

      // Award tokens for export
      addCultureTokens(25);

      return exportData;
    } catch (error) {
      setError('Failed to export taste graph');
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [state.user, exportTasteProfile, tastemakerProfile, styleDecks, tasteInsights, trackInteraction, addCultureTokens]);

  const extractTopCategories = (): string[] => {
    const interactions = state.user?.interactionHistory || [];
    const categoryCount: Record<string, number> = {};
    
    interactions.forEach(interaction => {
      if (interaction.metadata?.category) {
        categoryCount[interaction.metadata.category] = (categoryCount[interaction.metadata.category] || 0) + 1;
      }
    });

    return Object.entries(categoryCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([category]) => category);
  };

  const extractCulturalInfluences = (): string[] => {
    const interactions = state.user?.interactionHistory || [];
    const influences = new Set<string>();
    
    interactions.forEach(interaction => {
      if (interaction.metadata?.tags) {
        interaction.metadata.tags.forEach(tag => {
          if (['italian', 'japanese', 'nigerian', 'french', 'korean', 'scandinavian'].includes(tag)) {
            influences.add(tag);
          }
        });
      }
    });

    return Array.from(influences);
  };

  const createVisualPortfolio = useCallback(async (
    title: string,
    description: string,
    sections: string[]
  ): Promise<VisualPortfolio> => {
    const portfolio: VisualPortfolio = {
      id: `portfolio_${Date.now()}`,
      userId: state.user?.id || '',
      title,
      description,
      coverImage: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
      sections: sections.map((sectionType, index) => ({
        id: `section_${index}`,
        type: sectionType as any,
        title: formatSectionTitle(sectionType),
        data: generateSectionData(sectionType),
        visualization: getSectionVisualization(sectionType),
        position: index
      })),
      createdAt: new Date(),
      updatedAt: new Date(),
      isPublic: true,
      shareUrl: `https://fineposey.com/portfolio/${state.user?.id}`,
      views: 0,
      likes: 0
    };

    // Track portfolio creation
    trackInteraction('visual_portfolio_create', 'folder', 'save', {
      title,
      sectionsCount: sections.length
    });

    // Award tokens
    addCultureTokens(50);

    return portfolio;
  }, [state.user, trackInteraction, addCultureTokens]);

  const formatSectionTitle = (sectionType: string): string => {
    return sectionType.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const getSectionVisualization = (sectionType: string): 'chart' | 'gallery' | 'timeline' | 'heatmap' | 'badges' => {
    const visualizationMap: Record<string, any> = {
      'taste-evolution': 'chart',
      'style-highlights': 'gallery',
      'cultural-journey': 'timeline',
      'achievements': 'badges',
      'recommendations': 'gallery'
    };
    return visualizationMap[sectionType] || 'gallery';
  };

  const generateSectionData = (sectionType: string): any => {
    // Generate appropriate data based on section type
    switch (sectionType) {
      case 'taste-evolution':
        return { evolutionPoints: [], trendData: [] };
      case 'style-highlights':
        return { topOutfits: [], favoriteColors: [] };
      case 'cultural-journey':
        return { culturalMoments: [], influences: [] };
      case 'achievements':
        return { badges: tastemakerProfile?.badges || [], achievements: [] };
      default:
        return {};
    }
  };

  const createListing = useCallback(async (
    listingData: Omit<TasteGraphListing, 'id' | 'createdAt' | 'updatedAt' | 'totalLicenses' | 'revenue'>
  ) => {
    const newListing: TasteGraphListing = {
      ...listingData,
      id: `listing_${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      totalLicenses: 0,
      revenue: 0
    };

    const updatedListings = [...myListings, newListing];
    setMyListings(updatedListings);
    localStorage.setItem(`marketplace_listings_${state.user?.id}`, JSON.stringify(updatedListings));

    // Track listing creation
    trackInteraction('marketplace_listing_create', 'folder', 'save', {
      category: newListing.category,
      pricing: newListing.pricing.basePrice
    });

    // Award tokens for listing
    addCultureTokens(100);
  }, [myListings, state.user, trackInteraction, addCultureTokens]);

  const updateListing = useCallback(async (listingId: string, updates: Partial<TasteGraphListing>) => {
    const updatedListings = myListings.map(listing => 
      listing.id === listingId 
        ? { ...listing, ...updates, updatedAt: new Date() }
        : listing
    );
    setMyListings(updatedListings);
    localStorage.setItem(`marketplace_listings_${state.user?.id}`, JSON.stringify(updatedListings));
  }, [myListings, state.user]);

  const deleteListing = useCallback(async (listingId: string) => {
    const updatedListings = myListings.filter(listing => listing.id !== listingId);
    setMyListings(updatedListings);
    localStorage.setItem(`marketplace_listings_${state.user?.id}`, JSON.stringify(updatedListings));

    trackInteraction('marketplace_listing_delete', 'folder', 'save', { listingId });
  }, [myListings, state.user, trackInteraction]);

  const respondToInquiry = useCallback(async (inquiryId: string, message: string) => {
    const updatedInquiries = brandInquiries.map(inquiry => {
      if (inquiry.id === inquiryId) {
        const newResponse = {
          id: `response_${Date.now()}`,
          fromBrand: false,
          message,
          timestamp: new Date()
        };
        return {
          ...inquiry,
          responses: [...inquiry.responses, newResponse],
          status: 'negotiating' as const
        };
      }
      return inquiry;
    });

    setBrandInquiries(updatedInquiries);
    localStorage.setItem(`brand_inquiries_${state.user?.id}`, JSON.stringify(updatedInquiries));

    trackInteraction('brand_inquiry_response', 'folder', 'share', { inquiryId });
  }, [brandInquiries, state.user, trackInteraction]);

  const createLicenseAgreement = useCallback(async (inquiryId: string, terms: any) => {
    // This would create a formal license agreement
    // For demo purposes, we'll update the inquiry status
    const updatedInquiries = brandInquiries.map(inquiry => 
      inquiry.id === inquiryId 
        ? { ...inquiry, status: 'accepted' as const }
        : inquiry
    );

    setBrandInquiries(updatedInquiries);
    localStorage.setItem(`brand_inquiries_${state.user?.id}`, JSON.stringify(updatedInquiries));

    // Award significant tokens for successful licensing
    addCultureTokens(500);

    trackInteraction('license_agreement_create', 'folder', 'purchase', { 
      inquiryId,
      terms: JSON.stringify(terms).substring(0, 100)
    });
  }, [brandInquiries, state.user, addCultureTokens, trackInteraction]);

  const createMicroTest = useCallback(async (
    testData: Omit<MicroTest, 'id' | 'createdAt' | 'updatedAt' | 'metrics'>
  ) => {
    setIsLoading(true);
    try {
      // Identify target persona cluster
      const cluster = await identifyPersonaCluster(testData.targeting);
      
      const newTest: MicroTest = {
        ...testData,
        id: `test_${Date.now()}`,
        metrics: {
          targetParticipants: cluster.size,
          actualParticipants: 0,
          optInRate: 0,
          engagementRate: 0,
          completionRate: 0
        },
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const updatedTests = [...microTests, newTest];
      setMicroTests(updatedTests);
      localStorage.setItem(`micro_tests_${state.user?.id}`, JSON.stringify(updatedTests));

      // Track test creation
      trackInteraction('micro_test_create', 'folder', 'save', {
        testType: newTest.type,
        targetSize: cluster.size,
        budget: newTest.budget.total
      });

      // Award tokens for creating test
      addCultureTokens(25);
    } catch (error) {
      setError('Failed to create micro test');
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [microTests, state.user, identifyPersonaCluster, trackInteraction, addCultureTokens]);

  const getBrandMicroTests = useCallback(async (brandId: string): Promise<MicroTest[]> => {
    return microTests.filter(test => test.brandId === brandId);
  }, [microTests]);

  const getMicroTestResults = useCallback(async (testId: string): Promise<MicroTestOutcome> => {
    const test = microTests.find(t => t.id === testId);
    if (!test) throw new Error('Test not found');

    // Mock test results - in production this would aggregate real user responses
    const outcome: MicroTestOutcome = {
      testId,
      summary: {
        totalParticipants: test.metrics.actualParticipants || Math.floor(test.metrics.targetParticipants * 0.34),
        optInRate: 0.34,
        engagementMetrics: {
          saves: Math.floor(test.metrics.targetParticipants * 0.22),
          wishlists: Math.floor(test.metrics.targetParticipants * 0.12),
          vibeVotes: Math.floor(test.metrics.targetParticipants * 0.67),
          skipVotes: Math.floor(test.metrics.targetParticipants * 0.33),
          averageRating: 7.8
        },
        demographicBreakdown: {
          ageGroups: [
            { range: '18-24', percentage: 35 },
            { range: '25-29', percentage: 45 },
            { range: '30-35', percentage: 20 }
          ],
          locations: [
            { location: 'Milan', percentage: 25 },
            { location: 'Paris', percentage: 20 },
            { location: 'New York', percentage: 30 },
            { location: 'London', percentage: 25 }
          ],
          genders: [
            { gender: 'female', percentage: 78 },
            { gender: 'male', percentage: 22 }
          ]
        },
        tasteProfileInsights: {
          dominantStyles: ['minimalist', 'luxury', 'sustainable'],
          colorPreferences: ['neutral', 'earth-tones', 'monochrome'],
          culturalAlignment: ['italian', 'scandinavian', 'japanese']
        }
      },
      qualitativeInsights: {
        sentiment: 'positive',
        keyThemes: ['Quality over quantity', 'Sustainable luxury', 'Timeless design'],
        userQuotes: [
          "Love the clean aesthetic and sustainable approach",
          "Perfect for my minimalist wardrobe",
          "Finally, luxury that aligns with my values"
        ],
        improvementSuggestions: [
          'Consider more color options',
          'Price point could be more accessible',
          'Add size inclusivity'
        ]
      },
      recommendations: {
        marketFit: 'strong',
        suggestedAdjustments: [
          'Expand color palette to include earth tones',
          'Consider limited edition drops',
          'Partner with sustainability influencers'
        ],
        nextSteps: [
          'Launch full collection',
          'Develop marketing campaign',
          'Establish retail partnerships'
        ],
        scalabilityScore: 8.5
      },
      financials: {
        totalCost: test.budget.total,
        costPerParticipant: test.budget.perParticipant,
        revenueProjection: test.budget.total * 3.2,
        roi: 2.2
      }
    };

    return outcome;
  }, [microTests]);

  const participateInMicroTest = useCallback(async (testId: string, interactions: any[]) => {
    // This would be called when users interact with micro-test content
    const test = microTests.find(t => t.id === testId);
    if (!test) return;

    // Update test metrics
    const updatedTests = microTests.map(t => 
      t.id === testId 
        ? {
            ...t,
            metrics: {
              ...t.metrics,
              actualParticipants: t.metrics.actualParticipants + 1,
              optInRate: (t.metrics.actualParticipants + 1) / t.metrics.targetParticipants
            }
          }
        : t
    );

    setMicroTests(updatedTests);
    localStorage.setItem(`micro_tests_${state.user?.id}`, JSON.stringify(updatedTests));

    // Award tokens to user for participation
    addCultureTokens(10);

    trackInteraction('micro_test_participate', 'folder', 'micro_test_opt_in', {
      testId,
      interactions: interactions.length
    });
  }, [microTests, state.user, addCultureTokens, trackInteraction]);

  const subscribeToTasteGraph = useCallback(async (tastemakerId: string): Promise<TasteGraphSubscription> => {
    const tastemaker = tastemakerShops.find(shop => shop.tastemakerId === tastemakerId);
    if (!tastemaker) throw new Error('Tastemaker not found');

    const subscription: TasteGraphSubscription = {
      id: `sub_${Date.now()}`,
      subscriberId: state.user?.id || '',
      tastemakerId,
      tastemakerName: tastemaker.tastemakerName,
      tastemakerAvatar: tastemaker.tastemakerAvatar,
      status: 'active',
      subscribedAt: new Date(),
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      lastAccessedAt: new Date(),
      monthlyFee: tastemaker.monthlyFee,
      currency: tastemaker.currency
    };

    const updatedSubscriptions = [...mySubscriptions, subscription];
    setMySubscriptions(updatedSubscriptions);
    localStorage.setItem(`taste_subscriptions_${state.user?.id}`, JSON.stringify(updatedSubscriptions));

    // Track subscription
    trackInteraction('taste_graph_subscribe', 'folder', 'purchase', {
      tastemakerId,
      monthlyFee: tastemaker.monthlyFee
    });

    return subscription;
  }, [tastemakerShops, mySubscriptions, state.user, trackInteraction]);

  const getTastemakerShopContent = useCallback(async (
    tastemakerId: string, 
    options?: any
  ): Promise<TasteGraphCommerceItem[]> => {
    // Check if user is subscribed
    const subscription = mySubscriptions.find(sub => 
      sub.tastemakerId === tastemakerId && sub.status === 'active'
    );
    if (!subscription) throw new Error('Subscription required');

    // Mock commerce items based on tastemaker's profile
    const mockItems: TasteGraphCommerceItem[] = [
      {
        id: 'item_1',
        type: 'product',
        name: 'Minimalist Gold Chain Necklace',
        description: 'Sofia\'s signature piece - elegant 14k gold chain perfect for layering',
        imageUrl: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
        price: 280,
        currency: 'USD',
        link: 'https://mejuri.com/shop/products/gold-chain-necklace',
        tastemakerId,
        tastemakerName: subscription.tastemakerName,
        category: 'jewelry',
        tags: ['minimalist', 'gold', 'layering', 'signature'],
        matchScore: 0.94,
        reasoning: ['Matches your minimalist aesthetic', 'Perfect for professional occasions', 'High-quality investment piece'],
        brand: 'Mejuri',
        availability: 'available',
        commissionRate: 15
      },
      {
        id: 'item_2',
        type: 'service',
        name: 'Milan Fashion Week VIP Experience',
        description: 'Exclusive access to private showings and designer meet-and-greets',
        imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        price: 1500,
        currency: 'USD',
        link: 'https://milanfashionweek.com/vip',
        tastemakerId,
        tastemakerName: subscription.tastemakerName,
        category: 'experience',
        tags: ['fashion-week', 'milan', 'vip', 'exclusive'],
        matchScore: 0.89,
        reasoning: ['Aligns with your luxury interests', 'Cultural experience in fashion capital', 'Networking with industry leaders'],
        location: 'Milan, Italy',
        availability: 'limited',
        commissionRate: 20,
        estimatedDelivery: 'September 2024'
      },
      {
        id: 'item_3',
        type: 'travel',
        name: 'Boutique Hotel in Tuscany',
        description: 'Handpicked luxury retreat with minimalist design and local culture',
        imageUrl: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
        price: 450,
        currency: 'USD',
        link: 'https://booking.com/tuscany-boutique',
        tastemakerId,
        tastemakerName: subscription.tastemakerName,
        category: 'accommodation',
        tags: ['tuscany', 'boutique', 'luxury', 'cultural'],
        matchScore: 0.87,
        reasoning: ['Matches your sophisticated travel style', 'Authentic cultural immersion', 'Minimalist design aesthetic'],
        location: 'Tuscany, Italy',
        availability: 'available',
        commissionRate: 12
      }
    ];

    // Update last accessed
    const updatedSubscriptions = mySubscriptions.map(sub =>
      sub.id === subscription.id ? { ...sub, lastAccessedAt: new Date() } : sub
    );
    setMySubscriptions(updatedSubscriptions);
    localStorage.setItem(`taste_subscriptions_${state.user?.id}`, JSON.stringify(updatedSubscriptions));

    return mockItems;
  }, [mySubscriptions, state.user]);

  const mintTasteGraphNFT = useCallback(async (): Promise<TasteGraphNFT> => {
    const nft: TasteGraphNFT = {
      id: `nft_${Date.now()}`,
      userId: state.user?.id || '',
      tokenId: `TG${Date.now()}`,
      mintDate: new Date(),
      metadataURI: `https://fineposey.com/nft/metadata/${state.user?.id}`,
      isDynamic: true,
      linkedTasteGraphId: state.user?.tasteProfile?.id || '',
      ownerId: state.user?.id || '',
      blockchain: 'polygon',
      contractAddress: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d4d4',
      currentValue: 0.5,
      currency: 'MATIC',
      royaltyPercentage: 10,
      interoperabilityEnabled: true,
      lastUpdated: new Date()
    };

    const updatedNFTs = [...ownedNFTs, nft];
    setOwnedNFTs(updatedNFTs);
    localStorage.setItem(`taste_nfts_${state.user?.id}`, JSON.stringify(updatedNFTs));

    // Award significant tokens for minting
    addCultureTokens(200);

    // Track minting
    trackInteraction('taste_graph_nft_mint', 'folder', 'save', {
      blockchain: nft.blockchain,
      isDynamic: nft.isDynamic
    });

    return nft;
  }, [ownedNFTs, state.user, addCultureTokens, trackInteraction]);

  const getOwnedTasteGraphNFTs = useCallback(async (): Promise<TasteGraphNFT[]> => {
    return ownedNFTs;
  }, [ownedNFTs]);

  return {
    exportTasteGraph,
    createVisualPortfolio,
    myListings,
    createListing,
    updateListing,
    deleteListing,
    brandInquiries,
    respondToInquiry,
    createLicenseAgreement,
    microTests,
    createMicroTest,
    getBrandMicroTests,
    getMicroTestResults,
    participateInMicroTest,
    tastemakerShops,
    mySubscriptions,
    ownedNFTs,
    subscribeToTasteGraph,
    getTastemakerShopContent,
    mintTasteGraphNFT,
    getOwnedTasteGraphNFTs,
    marketplaceAnalytics,
    myEarnings,
    isLoading,
    error
  };
};