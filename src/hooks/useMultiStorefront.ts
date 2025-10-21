import { useState, useCallback, useEffect } from 'react';
import { Storefront, StorefrontDashboard, StorefrontProduct, StorefrontService, StorefrontExperience, StorefrontTeamMember, CloneTree, StorefrontMessage } from '../types/storefront';
import { useAppContext } from '../context/AppContext';
import { useInteractionTracker } from './useInteractionTracker';

interface UseMultiStorefrontReturn {
  // Storefronts
  storefronts: Storefront[];
  activeStorefront: Storefront | null;
  dashboard: StorefrontDashboard | null;
  universalProfile: UniversalCulturalProfile | null;
  
  // Storefront Management
  createStorefront: (data: Omit<Storefront, 'id' | 'createdAt' | 'updatedAt' | 'metrics' | 'team' | 'wallet'>) => Promise<Storefront>;
  updateStorefront: (storefrontId: string, updates: Partial<Storefront>) => Promise<void>;
  deleteStorefront: (storefrontId: string) => Promise<void>;
  switchStorefront: (storefrontId: string) => void;
  
  // TASTE AI Brand Identity
  updateStorefrontTasteProfile: (storefrontId: string, updates: Partial<StorefrontTasteProfile>) => Promise<void>;
  getStorefrontRecommendations: (storefrontId: string, contentType: string) => Promise<any[]>;
  trainStorefrontAI: (storefrontId: string) => Promise<void>;
  
  // Content Flow Management
  contentCreationFlow: ContentCreationFlow | null;
  startContentCreation: (contentType: string) => Promise<ContentCreationFlow>;
  selectStorefrontForContent: (flowId: string, storefrontId: string) => Promise<void>;
  togglePublishMode: (flowId: string, mode: 'creator' | 'brand') => Promise<void>;
  
  // Cross-Storefront Operations
  crossStorefrontClones: CrossStorefrontClone[];
  cloneToAnotherStorefront: (contentId: string, fromStorefront: string, toStorefront: string, customizations: any) => Promise<CrossStorefrontClone>;
  getCrossPromotionOpportunities: () => Promise<any[]>;
  
  // Products & Services
  addProduct: (storefrontId: string, product: Omit<StorefrontProduct, 'id' | 'storefrontId'>) => Promise<void>;
  updateProduct: (productId: string, updates: Partial<StorefrontProduct>) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  
  addService: (storefrontId: string, service: Omit<StorefrontService, 'id' | 'storefrontId'>) => Promise<void>;
  updateService: (serviceId: string, updates: Partial<StorefrontService>) => Promise<void>;
  deleteService: (serviceId: string) => Promise<void>;
  
  addExperience: (storefrontId: string, experience: Omit<StorefrontExperience, 'id' | 'storefrontId'>) => Promise<void>;
  updateExperience: (experienceId: string, updates: Partial<StorefrontExperience>) => Promise<void>;
  deleteExperience: (experienceId: string) => Promise<void>;
  
  // Team Management
  inviteTeamMember: (storefrontId: string, email: string, role: StorefrontTeamMember['role']) => Promise<void>;
  updateTeamMember: (memberId: string, updates: Partial<StorefrontTeamMember>) => Promise<void>;
  removeTeamMember: (memberId: string) => Promise<void>;
  
  // Clone System
  cloneTrees: CloneTree[];
  createClone: (productId: string, customizations?: any) => Promise<Clone>;
  getCloneTree: (productId: string) => CloneTree | null;
  
  // Messaging
  conversations: StorefrontConversation[];
  sendMessage: (storefrontId: string, recipientId: string, content: string, type?: StorefrontMessage['type']) => Promise<void>;
  markMessageRead: (messageId: string) => Promise<void>;
  
  // Analytics
  getStorefrontAnalytics: (storefrontId: string, timeframe: 'week' | 'month' | 'quarter' | 'year') => Promise<any>;
  getUnifiedAnalytics: (timeframe: 'week' | 'month' | 'quarter' | 'year') => Promise<any>;
  
  isLoading: boolean;
  error: string | null;
}

export const useMultiStorefront = (): UseMultiStorefrontReturn => {
  const [storefronts, setStorefronts] = useState<Storefront[]>([]);
  const [activeStorefront, setActiveStorefront] = useState<Storefront | null>(null);
  const [dashboard, setDashboard] = useState<StorefrontDashboard | null>(null);
  const [universalProfile, setUniversalProfile] = useState<UniversalCulturalProfile | null>(null);
  const [contentCreationFlow, setContentCreationFlow] = useState<ContentCreationFlow | null>(null);
  const [crossStorefrontClones, setCrossStorefrontClones] = useState<CrossStorefrontClone[]>([]);
  const [cloneTrees, setCloneTrees] = useState<CloneTree[]>([]);
  const [conversations, setConversations] = useState<StorefrontConversation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { state, addCultureTokens } = useAppContext();
  const { trackInteraction } = useInteractionTracker();

  // Load storefronts on mount
  useEffect(() => {
    if (state.user) {
      loadStorefronts();
    }
  }, [state.user]);

  const loadStorefronts = async () => {
    setIsLoading(true);
    try {
      // Load from localStorage for demo - in production this would be from backend
      const savedStorefronts = localStorage.getItem(`storefronts_${state.user?.id}`);
      const savedDashboard = localStorage.getItem(`storefront_dashboard_${state.user?.id}`);
      const savedCloneTrees = localStorage.getItem(`clone_trees_${state.user?.id}`);
      const savedConversations = localStorage.getItem(`storefront_conversations_${state.user?.id}`);
      const savedUniversalProfile = localStorage.getItem(`universal_profile_${state.user?.id}`);
      const savedCrossClones = localStorage.getItem(`cross_clones_${state.user?.id}`);

      if (savedStorefronts) {
        const parsedStorefronts = JSON.parse(savedStorefronts);
        setStorefronts(parsedStorefronts);
        if (parsedStorefronts.length > 0) {
          setActiveStorefront(parsedStorefronts[0]);
        }
      } else {
        // Generate demo storefronts
        generateDemoStorefronts();
      }

      if (savedDashboard) {
        const parsedDashboard = JSON.parse(savedDashboard);
        // Convert timestamp strings back to Date objects
        if (parsedDashboard.recentActivity) {
          parsedDashboard.recentActivity = parsedDashboard.recentActivity.map((activity: any) => ({
            ...activity,
            timestamp: new Date(activity.timestamp)
          }));
        }
        setDashboard(parsedDashboard);
      } else {
        generateDashboard();
      }

      if (savedUniversalProfile) {
        setUniversalProfile(JSON.parse(savedUniversalProfile));
      } else {
        generateUniversalProfile();
      }

      if (savedCloneTrees) setCloneTrees(JSON.parse(savedCloneTrees));
      if (savedConversations) setConversations(JSON.parse(savedConversations));
      if (savedCrossClones) setCrossStorefrontClones(JSON.parse(savedCrossClones));

    } catch (error) {
      console.error('Failed to load storefronts:', error);
      setError('Failed to load storefronts');
    } finally {
      setIsLoading(false);
    }
  };

  const generateDemoStorefronts = () => {
    const demoStorefronts: Storefront[] = [
      {
        id: 'storefront_1',
        ownerId: state.user?.id || '',
        handle: '@StudioByTasha',
        name: 'Studio by Tasha',
        description: 'Minimalist fashion and lifestyle curation',
        category: 'fashion',
        profileImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
        coverImage: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        branding: {
          primaryColor: '#8B5CF6',
          secondaryColor: '#EC4899'
        },
        subscriptionTier: 'creator',
        isActive: true,
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date(),
        tasteProfile: {
          id: 'taste_storefront_1',
          storefrontId: 'storefront_1',
          brandAesthetic: {
            dominantStyles: ['minimalist', 'luxury', 'sustainable'],
            colorPalette: ['neutral', 'black', 'white', 'beige'],
            materials: ['silk', 'cashmere', 'organic cotton'],
            priceRange: { min: 100, max: 800 },
            sophisticationLevel: 8,
            boldnessLevel: 4,
            culturalInfluences: ['scandinavian', 'japanese', 'italian']
          },
          targetAudience: {
            demographics: {
              ageRange: [25, 40],
              locations: ['New York', 'Los Angeles', 'London', 'Milan'],
              interests: ['sustainable fashion', 'minimalism', 'quality craftsmanship']
            },
            psychographics: {
              values: ['sustainability', 'quality', 'authenticity'],
              lifestyle: ['professional', 'conscious consumer', 'urban'],
              spendingHabits: ['quality over quantity', 'investment pieces']
            },
            culturalAlignment: ['scandinavian minimalism', 'japanese aesthetics']
          },
          brandPersonality: {
            traits: ['sophisticated', 'authentic', 'mindful'],
            tone: 'professional',
            values: ['sustainability', 'craftsmanship', 'cultural respect'],
            mission: 'Curating timeless, sustainable fashion with cultural appreciation'
          },
          contentStrategy: {
            preferredFormats: ['styled lookbooks', 'behind-the-scenes', 'cultural stories'],
            postingFrequency: 'daily',
            engagementStyle: 'educational and inspiring',
            collaborationPreferences: ['sustainable brands', 'cultural artisans']
          },
          aiTrainingData: {
            totalInteractions: 15420,
            successfulRecommendations: 1340,
            accuracyScore: 0.87,
            lastTrainingUpdate: new Date(),
            trainingStatus: 'optimized'
          },
          trendMapFilters: {
            primaryCategories: ['fashion', 'sustainability', 'minimalism'],
            excludedCategories: ['fast fashion', 'overconsumption'],
            geographicFocus: ['Europe', 'North America', 'Japan'],
            culturalSensitivity: 'maximum'
          },
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date()
        },
        products: [],
        services: [],
        experiences: [],
        contentSettings: {
          defaultPublishAs: 'brand',
          autoTagging: true,
          crossStorefrontCloning: {
            enabled: true,
            autoApprove: false,
            royaltyPercentage: 15
          },
          contentApproval: {
            requireApproval: true,
            approvers: [],
            autoApproveTypes: ['product_updates']
          },
          brandConsistency: {
            enforceGuidelines: true,
            guidelines: [],
            aiModeration: true
          }
        },
        settings: {
          visibility: 'public',
          allowCloning: true,
          requireApproval: false,
          autoAcceptCollabs: true,
          messagingEnabled: true,
          culturalSensitivityLevel: 'high',
          contentModeration: 'auto'
        },
        metrics: {
          totalViews: 12450,
          totalSales: 89,
          totalRevenue: 15670,
          conversionRate: 0.12,
          averageOrderValue: 176,
          customerSatisfaction: 4.8,
          clonesGenerated: 234,
          affiliateEarnings: 3240,
          tokenEarnings: 890,
          culturalImpactScore: 8.7,
          monthlyGrowth: 23,
          topProducts: ['minimalist-chain', 'linen-dress'],
          topRegions: ['North America', 'Europe']
        },
        team: [],
        facePinSettings: {
          enabled: true,
          registeredFaces: [],
          approvalRequired: true,
          autoTagging: false,
          teamCanApprove: false,
          culturalSensitivityCheck: true
        },
        wallet: {
          isUnified: false,
          balance: {
            USD: 2340,
            tokens: 890,
            pendingPayouts: 450
          },
          payoutSchedule: 'weekly',
          minimumPayout: 50
        },
        revenueStreams: []
      },
      {
        id: 'storefront_2',
        ownerId: state.user?.id || '',
        handle: '@GlowSZN',
        name: 'Glow Season',
        description: 'Holistic beauty and wellness services',
        category: 'beauty',
        profileImage: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
        coverImage: 'https://images.pexels.com/photos/4210782/pexels-photo-4210782.jpeg',
        branding: {
          primaryColor: '#10B981',
          secondaryColor: '#F59E0B'
        },
        subscriptionTier: 'premium',
        isActive: true,
        createdAt: new Date('2024-02-01'),
        updatedAt: new Date(),
        products: [],
        services: [],
        experiences: [],
        settings: {
          visibility: 'public',
          allowCloning: false,
          requireApproval: true,
          autoAcceptCollabs: false,
          messagingEnabled: true,
          culturalSensitivityLevel: 'maximum',
          contentModeration: 'manual'
        },
        metrics: {
          totalViews: 8920,
          totalSales: 156,
          totalRevenue: 23400,
          conversionRate: 0.18,
          averageOrderValue: 150,
          customerSatisfaction: 4.9,
          clonesGenerated: 0,
          affiliateEarnings: 0,
          tokenEarnings: 1240,
          culturalImpactScore: 9.2,
          monthlyGrowth: 34,
          topProducts: ['glow-facial', 'wellness-consultation'],
          topRegions: ['North America', 'Asia']
        },
        team: [],
        facePinSettings: {
          enabled: true,
          registeredFaces: [],
          approvalRequired: true,
          autoTagging: false,
          teamCanApprove: true,
          culturalSensitivityCheck: true
        },
        wallet: {
          isUnified: true,
          balance: {
            USD: 4560,
            tokens: 1240,
            pendingPayouts: 890
          },
          payoutSchedule: 'monthly',
          minimumPayout: 100
        },
        revenueStreams: []
      },
      {
        id: 'storefront_3',
        ownerId: state.user?.id || '',
        handle: '@TashaTravels',
        name: 'Tasha Travels',
        description: 'Cultural immersion experiences and retreats',
        category: 'travel',
        profileImage: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
        coverImage: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
        branding: {
          primaryColor: '#3B82F6',
          secondaryColor: '#06B6D4'
        },
        subscriptionTier: 'starter',
        isActive: true,
        createdAt: new Date('2024-03-01'),
        updatedAt: new Date(),
        products: [],
        services: [],
        experiences: [],
        settings: {
          visibility: 'public',
          allowCloning: false,
          requireApproval: true,
          autoAcceptCollabs: true,
          messagingEnabled: true,
          culturalSensitivityLevel: 'maximum',
          contentModeration: 'community'
        },
        metrics: {
          totalViews: 5670,
          totalSales: 23,
          totalRevenue: 34500,
          conversionRate: 0.08,
          averageOrderValue: 1500,
          customerSatisfaction: 4.7,
          clonesGenerated: 0,
          affiliateEarnings: 2340,
          tokenEarnings: 560,
          culturalImpactScore: 9.8,
          monthlyGrowth: 45,
          topProducts: ['bali-retreat', 'cultural-consultation'],
          topRegions: ['Global']
        },
        team: [],
        facePinSettings: {
          enabled: true,
          registeredFaces: [],
          approvalRequired: true,
          autoTagging: false,
          teamCanApprove: true,
          culturalSensitivityCheck: true
        },
        wallet: {
          isUnified: true,
          balance: {
            USD: 8900,
            tokens: 560,
            pendingPayouts: 2340
          },
          payoutSchedule: 'monthly',
          minimumPayout: 500
        },
        revenueStreams: []
      }
    ];

    setStorefronts(demoStorefronts);
    setActiveStorefront(demoStorefronts[0]);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(demoStorefronts));
  };

  const generateUniversalProfile = () => {
    const profile: UniversalCulturalProfile = {
      id: `universal_${state.user?.id}`,
      creatorId: state.user?.id || '',
      overallImpact: {
        culturalReach: ['North America', 'Europe', 'Asia'],
        totalFollowers: 45600,
        crossCulturalEngagement: 0.78,
        authenticityScore: 9.2,
        communityTrust: 8.9
      },
      storefrontSynergies: [
        {
          storefrontId: 'storefront_1',
          contributionToOverall: 0.45,
          uniqueAudience: 0.32,
          crossPromotionPotential: 0.67
        }
      ],
      culturalContributions: {
        educationalContent: 89,
        culturalBridging: 156,
        communitySupport: 23400,
        authenticRepresentation: 0.94
      },
      globalTrends: {
        trendsStarted: ['sustainable minimalism', 'cultural fusion fashion'],
        trendsAmplified: ['slow fashion', 'artisan collaboration'],
        culturalMovements: ['conscious consumption', 'cultural appreciation'],
        impactMetrics: { 'sustainable_fashion': 0.89, 'cultural_respect': 0.95 }
      },
      recommendations: {
        growthOpportunities: ['Expand to African markets', 'Partner with indigenous artisans'],
        culturalGaps: ['Limited representation in South American cultures'],
        collaborationSuggestions: ['Work with traditional textile makers', 'Cultural education series'],
        marketExpansion: ['Sustainable beauty products', 'Cultural experience curation']
      },
      lastUpdated: new Date()
    };

    setUniversalProfile(profile);
    localStorage.setItem(`universal_profile_${state.user?.id}`, JSON.stringify(profile));
  };

  const updateStorefrontTasteProfile = useCallback(async (storefrontId: string, updates: Partial<StorefrontTasteProfile>) => {
    const updatedStorefronts = storefronts.map(storefront =>
      storefront.id === storefrontId
        ? { 
            ...storefront, 
            tasteProfile: { ...storefront.tasteProfile, ...updates, updatedAt: new Date() },
            updatedAt: new Date() 
          }
        : storefront
    );

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));

    trackInteraction('storefront_taste_update', 'folder', 'save', { storefrontId });
    addCultureTokens(10);
  }, [storefronts, state.user, trackInteraction, addCultureTokens]);

  const getStorefrontRecommendations = useCallback(async (storefrontId: string, contentType: string) => {
    const storefront = storefronts.find(s => s.id === storefrontId);
    if (!storefront) return [];

    // Mock AI recommendations based on storefront taste profile
    const recommendations = [
      {
        id: 'rec_1',
        type: contentType,
        title: 'Sustainable Silk Scarf Collection',
        confidence: 0.92,
        reasoning: ['Matches minimalist aesthetic', 'Aligns with sustainability values', 'Popular with target demographic'],
        culturalContext: 'Italian silk-making tradition',
        estimatedPerformance: { engagement: 0.15, sales: 0.08 }
      }
    ];

    trackInteraction('storefront_recommendations', 'folder', 'view', { storefrontId, contentType });
    return recommendations;
  }, [storefronts, trackInteraction]);

  const trainStorefrontAI = useCallback(async (storefrontId: string) => {
    const storefront = storefronts.find(s => s.id === storefrontId);
    if (!storefront) return;

    // Simulate AI training process
    const updatedStorefronts = storefronts.map(s =>
      s.id === storefrontId
        ? {
            ...s,
            tasteProfile: {
              ...s.tasteProfile,
              aiTrainingData: {
                ...s.tasteProfile.aiTrainingData,
                lastTrainingUpdate: new Date(),
                trainingStatus: 'optimized' as const,
                accuracyScore: Math.min(s.tasteProfile.aiTrainingData.accuracyScore + 0.05, 1.0)
              }
            }
          }
        : s
    );

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));

    trackInteraction('storefront_ai_training', 'folder', 'save', { storefrontId });
    addCultureTokens(25);
  }, [storefronts, state.user, trackInteraction, addCultureTokens]);

  const startContentCreation = useCallback(async (contentType: string): Promise<ContentCreationFlow> => {
    const flow: ContentCreationFlow = {
      id: `flow_${Date.now()}`,
      creatorId: state.user?.id || '',
      selectedStorefront: null,
      publishAs: 'creator',
      contentType: contentType as any,
      targetCategories: [],
      aiSuggestions: {
        recommendedStorefront: storefronts[0]?.id || '',
        confidence: 0.85,
        reasoning: ['Best audience match', 'Highest engagement potential', 'Brand alignment']
      },
      status: 'draft',
      createdAt: new Date()
    };

    setContentCreationFlow(flow);
    trackInteraction('content_creation_start', 'folder', 'save', { contentType });
    return flow;
  }, [state.user, storefronts, trackInteraction]);

  const selectStorefrontForContent = useCallback(async (flowId: string, storefrontId: string) => {
    if (contentCreationFlow?.id === flowId) {
      const updatedFlow = {
        ...contentCreationFlow,
        selectedStorefront: storefrontId,
        publishAs: 'brand' as const
      };
      setContentCreationFlow(updatedFlow);
      trackInteraction('content_storefront_select', 'folder', 'save', { flowId, storefrontId });
    }
  }, [contentCreationFlow, trackInteraction]);

  const togglePublishMode = useCallback(async (flowId: string, mode: 'creator' | 'brand') => {
    if (contentCreationFlow?.id === flowId) {
      const updatedFlow = { ...contentCreationFlow, publishAs: mode };
      setContentCreationFlow(updatedFlow);
      trackInteraction('content_publish_mode', 'folder', 'save', { flowId, mode });
    }
  }, [contentCreationFlow, trackInteraction]);

  const cloneToAnotherStorefront = useCallback(async (
    contentId: string, 
    fromStorefront: string, 
    toStorefront: string, 
    customizations: any
  ): Promise<CrossStorefrontClone> => {
    const clone: CrossStorefrontClone = {
      id: `cross_clone_${Date.now()}`,
      originalStorefrontId: fromStorefront,
      targetStorefrontId: toStorefront,
      originalContentId: contentId,
      clonedContentId: `cloned_${contentId}_${Date.now()}`,
      cloneType: 'product',
      customizations,
      royaltySettings: {
        percentage: 15,
        duration: 12,
        minimumPayout: 50
      },
      performance: {
        views: 0,
        engagement: 0,
        revenue: 0,
        conversionRate: 0
      },
      status: 'pending',
      createdAt: new Date()
    };

    const updatedClones = [...crossStorefrontClones, clone];
    setCrossStorefrontClones(updatedClones);
    localStorage.setItem(`cross_clones_${state.user?.id}`, JSON.stringify(updatedClones));

    trackInteraction('cross_storefront_clone', 'product', 'save', {
      fromStorefront,
      toStorefront,
      contentId
    });

    addCultureTokens(20);
    return clone;
  }, [crossStorefrontClones, state.user, trackInteraction, addCultureTokens]);

  const getCrossPromotionOpportunities = useCallback(async () => {
    // Analyze storefronts for cross-promotion potential
    const opportunities = storefronts.map(storefront => ({
      storefrontId: storefront.id,
      name: storefront.name,
      audienceOverlap: Math.random() * 0.5 + 0.3, // Mock overlap calculation
      synergies: ['shared aesthetic', 'complementary products'],
      potentialRevenue: Math.floor(Math.random() * 5000) + 1000
    }));

    return opportunities;
  }, [storefronts]);

  const generateDashboard = () => {
    const dashboardData: StorefrontDashboard = {
      overview: {
        totalStorefronts: 3,
        totalRevenue: 73570,
        totalOrders: 268,
        averageRating: 4.8
      },
      recentActivity: [
        {
          id: 'activity_1',
          storefrontId: 'storefront_1',
          storefrontName: 'Studio by Tasha',
          type: 'sale',
          description: 'Minimalist chain necklace sold',
          amount: 280,
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
        },
        {
          id: 'activity_2',
          storefrontId: 'storefront_2',
          storefrontName: 'Glow Season',
          type: 'booking',
          description: 'Glow facial session booked',
          amount: 150,
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000)
        }
      ],
      topPerformingStorefront: 'storefront_3',
      pendingActions: [
        {
          id: 'pending_1',
          storefrontId: 'storefront_2',
          type: 'content_review',
          description: 'New skincare routine video needs approval',
          priority: 'medium'
        }
      ],
      unifiedMetrics: {
        totalRevenue: 73570,
        revenueByStorefront: [
          { storefrontId: 'storefront_3', revenue: 34500 },
          { storefrontId: 'storefront_2', revenue: 23400 },
          { storefrontId: 'storefront_1', revenue: 15670 }
        ],
        revenueByStream: [
          { stream: 'experience_sales', revenue: 34500 },
          { stream: 'service_bookings', revenue: 23400 },
          { stream: 'product_sales', revenue: 15670 }
        ],
        customerSatisfaction: 4.8,
        culturalImpactScore: 9.2,
        growthRate: 34
      }
    };

    setDashboard(dashboardData);
    localStorage.setItem(`storefront_dashboard_${state.user?.id}`, JSON.stringify(dashboardData));
  };

  const createStorefront = useCallback(async (data: Omit<Storefront, 'id' | 'createdAt' | 'updatedAt' | 'metrics' | 'team' | 'wallet'>): Promise<Storefront> => {
    const newStorefront: Storefront = {
      ...data,
      id: `storefront_${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      metrics: {
        totalViews: 0,
        totalSales: 0,
        totalRevenue: 0,
        conversionRate: 0,
        averageOrderValue: 0,
        customerSatisfaction: 0,
        clonesGenerated: 0,
        affiliateEarnings: 0,
        tokenEarnings: 0,
        culturalImpactScore: 0,
        monthlyGrowth: 0,
        topProducts: [],
        topRegions: []
      },
      team: [],
      wallet: {
        isUnified: true,
        balance: { USD: 0, tokens: 0, pendingPayouts: 0 },
        payoutSchedule: 'weekly',
        minimumPayout: 50
      }
    };

    const updatedStorefronts = [...storefronts, newStorefront];
    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));

    // Track storefront creation
    trackInteraction('storefront_create', 'folder', 'save', {
      category: data.category,
      tier: data.subscriptionTier
    });

    // Award tokens for creating storefront
    addCultureTokens(100);

    return newStorefront;
  }, [storefronts, state.user, trackInteraction, addCultureTokens]);

  const updateStorefront = useCallback(async (storefrontId: string, updates: Partial<Storefront>) => {
    const updatedStorefronts = storefronts.map(storefront =>
      storefront.id === storefrontId
        ? { ...storefront, ...updates, updatedAt: new Date() }
        : storefront
    );

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));

    // Update active storefront if it's the one being updated
    if (activeStorefront?.id === storefrontId) {
      setActiveStorefront(updatedStorefronts.find(s => s.id === storefrontId) || null);
    }
  }, [storefronts, activeStorefront, state.user]);

  const deleteStorefront = useCallback(async (storefrontId: string) => {
    const updatedStorefronts = storefronts.filter(storefront => storefront.id !== storefrontId);
    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));

    // If deleted storefront was active, switch to first available
    if (activeStorefront?.id === storefrontId) {
      setActiveStorefront(updatedStorefronts[0] || null);
    }

    trackInteraction('storefront_delete', 'folder', 'save', { storefrontId });
  }, [storefronts, activeStorefront, state.user, trackInteraction]);

  const switchStorefront = useCallback((storefrontId: string) => {
    const storefront = storefronts.find(s => s.id === storefrontId);
    if (storefront) {
      setActiveStorefront(storefront);
      trackInteraction('storefront_switch', 'folder', 'view', { 
        fromStorefront: activeStorefront?.id,
        toStorefront: storefrontId 
      });
    }
  }, [storefronts, activeStorefront, trackInteraction]);

  const addProduct = useCallback(async (storefrontId: string, productData: Omit<StorefrontProduct, 'id' | 'storefrontId'>) => {
    const newProduct: StorefrontProduct = {
      ...productData,
      id: `product_${Date.now()}`,
      storefrontId
    };

    const updatedStorefronts = storefronts.map(storefront =>
      storefront.id === storefrontId
        ? { ...storefront, products: [...storefront.products, newProduct], updatedAt: new Date() }
        : storefront
    );

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));

    trackInteraction('product_add', 'product', 'save', {
      storefrontId,
      category: productData.category,
      price: productData.price
    });

    addCultureTokens(25);
  }, [storefronts, state.user, trackInteraction, addCultureTokens]);

  const addService = useCallback(async (storefrontId: string, serviceData: Omit<StorefrontService, 'id' | 'storefrontId'>) => {
    const newService: StorefrontService = {
      ...serviceData,
      id: `service_${Date.now()}`,
      storefrontId
    };

    const updatedStorefronts = storefronts.map(storefront =>
      storefront.id === storefrontId
        ? { ...storefront, services: [...storefront.services, newService], updatedAt: new Date() }
        : storefront
    );

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));

    trackInteraction('service_add', 'folder', 'save', {
      storefrontId,
      category: serviceData.category,
      price: serviceData.price
    });

    addCultureTokens(30);
  }, [storefronts, state.user, trackInteraction, addCultureTokens]);

  const addExperience = useCallback(async (storefrontId: string, experienceData: Omit<StorefrontExperience, 'id' | 'storefrontId'>) => {
    const newExperience: StorefrontExperience = {
      ...experienceData,
      id: `experience_${Date.now()}`,
      storefrontId
    };

    const updatedStorefronts = storefronts.map(storefront =>
      storefront.id === storefrontId
        ? { ...storefront, experiences: [...storefront.experiences, newExperience], updatedAt: new Date() }
        : storefront
    );

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));

    trackInteraction('experience_add', 'folder', 'save', {
      storefrontId,
      category: experienceData.category,
      price: experienceData.price
    });

    addCultureTokens(50);
  }, [storefronts, state.user, trackInteraction, addCultureTokens]);

  const updateProduct = useCallback(async (productId: string, updates: Partial<StorefrontProduct>) => {
    const updatedStorefronts = storefronts.map(storefront => ({
      ...storefront,
      products: storefront.products.map(product =>
        product.id === productId ? { ...product, ...updates } : product
      ),
      updatedAt: new Date()
    }));

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));
  }, [storefronts, state.user]);

  const deleteProduct = useCallback(async (productId: string) => {
    const updatedStorefronts = storefronts.map(storefront => ({
      ...storefront,
      products: storefront.products.filter(product => product.id !== productId),
      updatedAt: new Date()
    }));

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));

    trackInteraction('product_delete', 'product', 'save', { productId });
  }, [storefronts, state.user, trackInteraction]);

  const updateService = useCallback(async (serviceId: string, updates: Partial<StorefrontService>) => {
    const updatedStorefronts = storefronts.map(storefront => ({
      ...storefront,
      services: storefront.services.map(service =>
        service.id === serviceId ? { ...service, ...updates } : service
      ),
      updatedAt: new Date()
    }));

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));
  }, [storefronts, state.user]);

  const deleteService = useCallback(async (serviceId: string) => {
    const updatedStorefronts = storefronts.map(storefront => ({
      ...storefront,
      services: storefront.services.filter(service => service.id !== serviceId),
      updatedAt: new Date()
    }));

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));

    trackInteraction('service_delete', 'folder', 'save', { serviceId });
  }, [storefronts, state.user, trackInteraction]);

  const updateExperience = useCallback(async (experienceId: string, updates: Partial<StorefrontExperience>) => {
    const updatedStorefronts = storefronts.map(storefront => ({
      ...storefront,
      experiences: storefront.experiences.map(experience =>
        experience.id === experienceId ? { ...experience, ...updates } : experience
      ),
      updatedAt: new Date()
    }));

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));
  }, [storefronts, state.user]);

  const deleteExperience = useCallback(async (experienceId: string) => {
    const updatedStorefronts = storefronts.map(storefront => ({
      ...storefront,
      experiences: storefront.experiences.filter(experience => experience.id !== experienceId),
      updatedAt: new Date()
    }));

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));

    trackInteraction('experience_delete', 'folder', 'save', { experienceId });
  }, [storefronts, state.user, trackInteraction]);

  const inviteTeamMember = useCallback(async (storefrontId: string, email: string, role: StorefrontTeamMember['role']) => {
    // In production, this would send an invitation email
    const newMember: StorefrontTeamMember = {
      id: `member_${Date.now()}`,
      userId: `user_${email}`, // Would be actual user ID after invitation acceptance
      username: email.split('@')[0],
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      role,
      permissions: getDefaultPermissions(role),
      addedAt: new Date(),
      lastActiveAt: new Date()
    };

    const updatedStorefronts = storefronts.map(storefront =>
      storefront.id === storefrontId
        ? { ...storefront, team: [...storefront.team, newMember], updatedAt: new Date() }
        : storefront
    );

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));

    trackInteraction('team_invite', 'folder', 'share', { storefrontId, role });
  }, [storefronts, state.user, trackInteraction]);

  const updateTeamMember = useCallback(async (memberId: string, updates: Partial<StorefrontTeamMember>) => {
    const updatedStorefronts = storefronts.map(storefront => ({
      ...storefront,
      team: storefront.team.map(member =>
        member.id === memberId ? { ...member, ...updates } : member
      ),
      updatedAt: new Date()
    }));

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));
  }, [storefronts, state.user]);

  const removeTeamMember = useCallback(async (memberId: string) => {
    const updatedStorefronts = storefronts.map(storefront => ({
      ...storefront,
      team: storefront.team.filter(member => member.id !== memberId),
      updatedAt: new Date()
    }));

    setStorefronts(updatedStorefronts);
    localStorage.setItem(`storefronts_${state.user?.id}`, JSON.stringify(updatedStorefronts));

    trackInteraction('team_remove', 'folder', 'save', { memberId });
  }, [storefronts, state.user, trackInteraction]);

  const createClone = useCallback(async (productId: string, customizations?: any): Promise<Clone> => {
    // Find the product across all storefronts
    let product: StorefrontProduct | null = null;
    let storefrontId = '';

    for (const storefront of storefronts) {
      const foundProduct = storefront.products.find(p => p.id === productId);
      if (foundProduct) {
        product = foundProduct;
        storefrontId = storefront.id;
        break;
      }
    }

    if (!product) throw new Error('Product not found');

    const newClone: Clone = {
      id: `clone_${Date.now()}`,
      clonedBy: state.user?.id || '',
      clonedAt: new Date(),
      price: product.price * (1 - (product.cloneSettings.priceDecay / 100)),
      generation: 1, // Would calculate based on parent clone
      childClones: [],
      revenue: 0,
      isActive: true
    };

    // Update clone tree
    const existingTree = cloneTrees.find(tree => tree.originalProductId === productId);
    if (existingTree) {
      existingTree.clones.push(newClone);
      existingTree.totalClones++;
    } else {
      const newTree: CloneTree = {
        originalProductId: productId,
        storefrontId,
        clones: [newClone],
        totalClones: 1,
        totalRevenue: 0,
        viralityScore: 0
      };
      setCloneTrees(prev => [...prev, newTree]);
    }

    trackInteraction('product_clone', 'product', 'save', {
      productId,
      storefrontId,
      clonePrice: newClone.price
    });

    addCultureTokens(15);

    return newClone;
  }, [storefronts, cloneTrees, state.user, trackInteraction, addCultureTokens]);

  const getCloneTree = useCallback((productId: string): CloneTree | null => {
    return cloneTrees.find(tree => tree.originalProductId === productId) || null;
  }, [cloneTrees]);

  const sendMessage = useCallback(async (storefrontId: string, recipientId: string, content: string, type: StorefrontMessage['type'] = 'text') => {
    const newMessage: StorefrontMessage = {
      id: `message_${Date.now()}`,
      storefrontId,
      conversationId: `conv_${storefrontId}_${recipientId}`,
      senderId: state.user?.id || '',
      recipientId,
      content,
      type,
      timestamp: new Date(),
      isRead: false
    };

    // In production, this would send via real-time messaging system
    trackInteraction('message_send', 'folder', 'share', {
      storefrontId,
      messageType: type
    });
  }, [state.user, trackInteraction]);

  const markMessageRead = useCallback(async (messageId: string) => {
    // In production, this would update message read status
    trackInteraction('message_read', 'folder', 'view', { messageId });
  }, [trackInteraction]);

  const getStorefrontAnalytics = useCallback(async (storefrontId: string, timeframe: 'week' | 'month' | 'quarter' | 'year') => {
    // Mock analytics data
    return {
      revenue: 15670,
      orders: 89,
      views: 12450,
      conversionRate: 0.12,
      topProducts: ['minimalist-chain', 'linen-dress'],
      customerSatisfaction: 4.8
    };
  }, []);

  const getUnifiedAnalytics = useCallback(async (timeframe: 'week' | 'month' | 'quarter' | 'year') => {
    return dashboard?.unifiedMetrics || null;
  }, [dashboard]);

  return {
    storefronts,
    activeStorefront,
    dashboard,
    universalProfile,
    createStorefront,
    updateStorefront,
    deleteStorefront,
    switchStorefront,
    updateStorefrontTasteProfile,
    getStorefrontRecommendations,
    trainStorefrontAI,
    contentCreationFlow,
    startContentCreation,
    selectStorefrontForContent,
    togglePublishMode,
    crossStorefrontClones,
    cloneToAnotherStorefront,
    getCrossPromotionOpportunities,
    addProduct,
    updateProduct,
    deleteProduct,
    addService,
    updateService,
    deleteService,
    addExperience,
    updateExperience,
    deleteExperience,
    inviteTeamMember,
    updateTeamMember,
    removeTeamMember,
    cloneTrees,
    createClone,
    getCloneTree,
    conversations,
    sendMessage,
    markMessageRead,
    getStorefrontAnalytics,
    getUnifiedAnalytics,
    isLoading,
    error
  };
};

// Helper function for default permissions
function getDefaultPermissions(role: StorefrontTeamMember['role']): TeamPermission[] {
  const allPermissions: TeamPermission['action'][] = [
    'create_content',
    'edit_products',
    'manage_orders',
    'view_analytics',
    'manage_team',
    'approve_facepin'
  ];

  const rolePermissions = {
    admin: allPermissions,
    editor: ['create_content', 'edit_products', 'manage_orders', 'view_analytics', 'approve_facepin'],
    contributor: ['create_content', 'view_analytics'],
    viewer: ['view_analytics']
  };

  return allPermissions.map(action => ({
    action,
    granted: rolePermissions[role].includes(action)
  }));
}