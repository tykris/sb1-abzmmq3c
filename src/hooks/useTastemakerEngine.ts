import { useState, useCallback, useEffect } from 'react';
import { TastemakerProfile, TastemakerRank, TastemakerMetrics, TastemakerBadge, TastemakerAchievement, ExclusiveDeal, TastemakerLeaderboard, BrandCollaboration } from '../types/tastemaker';
import { useAppContext } from '../context/AppContext';
import { useInteractionTracker } from './useInteractionTracker';

interface UseTastemakerEngineReturn {
  tastemakerProfile: TastemakerProfile | null;
  leaderboard: TastemakerLeaderboard | null;
  exclusiveDeals: ExclusiveDeal[];
  brandCollaborations: BrandCollaboration[];
  isLoading: boolean;
  
  // Actions
  calculateTastemakerScore: () => Promise<number>;
  updateMetrics: (metrics: Partial<TastemakerMetrics>) => Promise<void>;
  claimExclusiveDeal: (dealId: string) => Promise<void>;
  checkAchievements: () => Promise<TastemakerAchievement[]>;
  getTastemakerInsights: () => Promise<any[]>;
  applyForBrandCollaboration: (brandId: string, proposal: string) => Promise<void>;
}

export const useTastemakerEngine = (): UseTastemakerEngineReturn => {
  const [tastemakerProfile, setTastemakerProfile] = useState<TastemakerProfile | null>(null);
  const [leaderboard, setLeaderboard] = useState<TastemakerLeaderboard | null>(null);
  const [exclusiveDeals, setExclusiveDeals] = useState<ExclusiveDeal[]>([]);
  const [brandCollaborations, setBrandCollaborations] = useState<BrandCollaboration[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const { state, addCultureTokens } = useAppContext();
  const { trackInteraction } = useInteractionTracker();

  // Load tastemaker data on mount
  useEffect(() => {
    if (state.user) {
      loadTastemakerData();
    }
  }, [state.user]);

  const loadTastemakerData = async () => {
    setIsLoading(true);
    try {
      // Load from localStorage for demo - in production this would be from backend
      const savedProfile = localStorage.getItem(`tastemaker_profile_${state.user?.id}`);
      const savedLeaderboard = localStorage.getItem('tastemaker_leaderboard');
      const savedDeals = localStorage.getItem('exclusive_deals');
      const savedCollabs = localStorage.getItem('brand_collaborations');

      if (savedProfile) {
        setTastemakerProfile(JSON.parse(savedProfile));
      } else {
        // Create initial profile
        await initializeTastemakerProfile();
      }

      if (savedLeaderboard) {
        setLeaderboard(JSON.parse(savedLeaderboard));
      } else {
        await generateLeaderboard();
      }

      if (savedDeals) {
        setExclusiveDeals(JSON.parse(savedDeals));
      } else {
        generateExclusiveDeals();
      }

      if (savedCollabs) {
        setBrandCollaborations(JSON.parse(savedCollabs));
      }
    } catch (error) {
      console.error('Failed to load tastemaker data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const initializeTastemakerProfile = async () => {
    if (!state.user) return;

    const initialProfile: TastemakerProfile = {
      id: `tastemaker_${state.user.id}`,
      userId: state.user.id,
      rank: 'emerging',
      score: 0,
      badges: [],
      metrics: {
        viralOutfits: 0,
        folderEngagement: 0,
        reposts: 0,
        purchases: 0,
        followers: 0,
        cultureTokensEarned: state.user.cultureTokens,
        contentViews: 0,
        averageEngagementRate: 0,
        culturalInfluenceScore: 0,
        trendPredictionAccuracy: 0
      },
      achievements: [],
      exclusiveDeals: [],
      tasteResaleEnabled: false,
      resaleCommissionRate: 15, // Default 15% commission
      reputationScore: 85, // Default reputation score
      resaleStats: {
        totalSales: 0,
        averageRating: 0,
        responseTime: 24, // 24 hours default
        shippingRating: 0,
        returnRate: 0,
        repeatCustomers: 0
      },
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true
    };

    setTastemakerProfile(initialProfile);
    localStorage.setItem(`tastemaker_profile_${state.user.id}`, JSON.stringify(initialProfile));
  };

  const calculateTastemakerScore = useCallback(async (): Promise<number> => {
    if (!tastemakerProfile) return 0;

    const metrics = tastemakerProfile.metrics;
    
    // Weighted scoring algorithm
    const score = 
      (metrics.viralOutfits * 50) +
      (metrics.folderEngagement * 0.1) +
      (metrics.reposts * 25) +
      (metrics.purchases * 10) +
      (metrics.followers * 2) +
      (metrics.cultureTokensEarned * 0.5) +
      (metrics.contentViews * 0.01) +
      (metrics.averageEngagementRate * 100) +
      (metrics.culturalInfluenceScore * 20) +
      (metrics.trendPredictionAccuracy * 30);

    return Math.round(score);
  }, [tastemakerProfile]);

  const getRankFromScore = (score: number): TastemakerRank => {
    if (score >= 5000) return 'legendary';
    if (score >= 1501) return 'influential';
    if (score >= 501) return 'established';
    if (score >= 101) return 'rising';
    return 'emerging';
  };

  const updateMetrics = useCallback(async (newMetrics: Partial<TastemakerMetrics>) => {
    if (!tastemakerProfile) return;

    const updatedMetrics = { ...tastemakerProfile.metrics, ...newMetrics };
    const newScore = await calculateTastemakerScore();
    const newRank = getRankFromScore(newScore);
    
    const updatedProfile: TastemakerProfile = {
      ...tastemakerProfile,
      metrics: updatedMetrics,
      score: newScore,
      rank: newRank,
      updatedAt: new Date()
    };

    // Check for rank promotion
    if (newRank !== tastemakerProfile.rank) {
      const promotionBonus = getRankPromotionBonus(newRank);
      addCultureTokens(promotionBonus);
      
      // Award rank badge
      const rankBadge = createRankBadge(newRank);
      updatedProfile.badges.push(rankBadge);
      
      trackInteraction('rank_promotion', 'folder', 'rate', {
        newRank,
        oldRank: tastemakerProfile.rank,
        score: newScore
      });
    }

    setTastemakerProfile(updatedProfile);
    localStorage.setItem(`tastemaker_profile_${state.user?.id}`, JSON.stringify(updatedProfile));
  }, [tastemakerProfile, calculateTastemakerScore, addCultureTokens, state.user, trackInteraction]);

  const getRankPromotionBonus = (rank: TastemakerRank): number => {
    const bonuses = {
      emerging: 0,
      rising: 100,
      established: 250,
      influential: 500,
      legendary: 1000
    };
    return bonuses[rank];
  };

  const createRankBadge = (rank: TastemakerRank): TastemakerBadge => {
    const badgeData = {
      emerging: { name: 'Emerging Tastemaker', color: 'bg-gray-500', rarity: 'common' as const },
      rising: { name: 'Rising Star', color: 'bg-blue-500', rarity: 'common' as const },
      established: { name: 'Established Tastemaker', color: 'bg-purple-500', rarity: 'rare' as const },
      influential: { name: 'Cultural Influencer', color: 'bg-blue-500', rarity: 'epic' as const },
      legendary: { name: 'Legendary Tastemaker', color: 'bg-yellow-500', rarity: 'legendary' as const }
    };

    return {
      id: `badge_${rank}_${Date.now()}`,
      type: 'style_influencer',
      name: badgeData[rank].name,
      description: `Achieved ${rank} tastemaker status`,
      icon: 'crown',
      color: badgeData[rank].color,
      earnedAt: new Date(),
      rarity: badgeData[rank].rarity
    };
  };

  const generateLeaderboard = async () => {
    // Mock leaderboard data for demonstration
    const mockLeaderboard: TastemakerLeaderboard = {
      period: 'weekly',
      category: 'overall',
      lastUpdated: new Date(),
      entries: [
        {
          rank: 1,
          userId: 'user_1',
          username: 'Sofia Milano',
          avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
          score: 4850,
          change: 2,
          badges: [createRankBadge('influential')],
          specialization: ['luxury', 'minimalist', 'italian']
        },
        {
          rank: 2,
          userId: 'user_2',
          username: 'Yuki Tanaka',
          avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
          score: 4200,
          change: -1,
          badges: [createRankBadge('influential')],
          specialization: ['avant-garde', 'japanese', 'creative']
        },
        {
          rank: 3,
          userId: 'user_3',
          username: 'Adunni Okafor',
          avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
          score: 3900,
          change: 1,
          badges: [createRankBadge('established')],
          specialization: ['traditional', 'nigerian', 'celebratory']
        }
      ]
    };

    setLeaderboard(mockLeaderboard);
    localStorage.setItem('tastemaker_leaderboard', JSON.stringify(mockLeaderboard));
  };

  const generateExclusiveDeals = () => {
    const deals: ExclusiveDeal[] = [
      {
        id: 'deal_1',
        brandId: 'brand_prada',
        brandName: 'Prada',
        title: 'Exclusive Milan Fashion Week Access',
        description: 'VIP access to Prada\'s Milan Fashion Week show and backstage experience',
        type: 'exclusive_product',
        value: 5000,
        currency: 'USD',
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        requirements: ['influential', 'legendary'],
        claimed: false
      },
      {
        id: 'deal_2',
        brandId: 'brand_mejuri',
        brandName: 'Mejuri',
        title: 'Tastemaker Commission Boost',
        description: '25% commission on all jewelry recommendations',
        type: 'commission_boost',
        value: 25,
        currency: 'percentage',
        validUntil: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
        requirements: ['established', 'influential', 'legendary'],
        claimed: false
      },
      {
        id: 'deal_3',
        brandId: 'brand_sustainable',
        brandName: 'Sustainable Collective',
        title: 'Early Access: Eco-Luxury Collection',
        description: '48-hour early access to new sustainable luxury pieces',
        type: 'early_access',
        value: 0,
        currency: 'tokens',
        validUntil: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        requirements: ['rising', 'established', 'influential', 'legendary'],
        claimed: false
      }
    ];

    setExclusiveDeals(deals);
    localStorage.setItem('exclusive_deals', JSON.stringify(deals));
  };

  const claimExclusiveDeal = useCallback(async (dealId: string) => {
    const deal = exclusiveDeals.find(d => d.id === dealId);
    if (!deal || !tastemakerProfile) return;

    // Check if user meets requirements
    if (!deal.requirements.includes(tastemakerProfile.rank)) {
      throw new Error('Insufficient tastemaker rank for this deal');
    }

    const updatedDeals = exclusiveDeals.map(d => 
      d.id === dealId ? { ...d, claimed: true, claimedAt: new Date() } : d
    );

    setExclusiveDeals(updatedDeals);
    localStorage.setItem('exclusive_deals', JSON.stringify(updatedDeals));

    // Track deal claim
    trackInteraction('exclusive_deal_claim', 'folder', 'purchase', {
      dealId,
      brandName: deal.brandName,
      dealType: deal.type,
      value: deal.value
    });

    // Award bonus tokens for claiming deals
    addCultureTokens(50);
  }, [exclusiveDeals, tastemakerProfile, trackInteraction, addCultureTokens]);

  const checkAchievements = useCallback(async (): Promise<TastemakerAchievement[]> => {
    if (!tastemakerProfile) return [];

    const newAchievements: TastemakerAchievement[] = [];
    const metrics = tastemakerProfile.metrics;

    // Define achievement criteria
    const achievementCriteria = [
      {
        id: 'first_viral',
        title: 'First Viral Moment',
        description: 'Created your first viral outfit',
        category: 'content' as const,
        pointsAwarded: 100,
        requirements: [{ metric: 'viralOutfits' as const, threshold: 1 }]
      },
      {
        id: 'engagement_master',
        title: 'Engagement Master',
        description: 'Achieved high engagement across your content',
        category: 'engagement' as const,
        pointsAwarded: 200,
        requirements: [{ metric: 'averageEngagementRate' as const, threshold: 0.1 }]
      },
      {
        id: 'culture_curator',
        title: 'Culture Curator',
        description: 'Earned significant culture tokens',
        category: 'curation' as const,
        pointsAwarded: 150,
        requirements: [{ metric: 'cultureTokensEarned' as const, threshold: 1000 }]
      },
      {
        id: 'trend_prophet',
        title: 'Trend Prophet',
        description: 'High accuracy in trend predictions',
        category: 'influence' as const,
        pointsAwarded: 300,
        requirements: [{ metric: 'trendPredictionAccuracy' as const, threshold: 0.8 }]
      }
    ];

    // Check each achievement
    achievementCriteria.forEach(criteria => {
      const alreadyEarned = tastemakerProfile.achievements.some(a => a.id === criteria.id);
      if (alreadyEarned) return;

      const meetsRequirements = criteria.requirements.every(req => 
        metrics[req.metric] >= req.threshold
      );

      if (meetsRequirements) {
        const achievement: TastemakerAchievement = {
          ...criteria,
          unlockedAt: new Date()
        };
        newAchievements.push(achievement);
      }
    });

    if (newAchievements.length > 0) {
      const updatedProfile = {
        ...tastemakerProfile,
        achievements: [...tastemakerProfile.achievements, ...newAchievements]
      };
      setTastemakerProfile(updatedProfile);
      localStorage.setItem(`tastemaker_profile_${state.user?.id}`, JSON.stringify(updatedProfile));

      // Award tokens for achievements
      const totalPoints = newAchievements.reduce((sum, ach) => sum + ach.pointsAwarded, 0);
      addCultureTokens(totalPoints);
    }

    return newAchievements;
  }, [tastemakerProfile, state.user, addCultureTokens]);

  const getTastemakerInsights = useCallback(async () => {
    // Mock insights for demonstration
    return [
      {
        id: 'insight_1',
        type: 'trend_prediction',
        title: 'Digital Lavender Rising',
        description: 'Predicted 89% increase in lavender-themed content',
        confidence: 0.92,
        impact: 'high',
        predictedBy: [state.user?.id],
        createdAt: new Date()
      }
    ];
  }, [state.user]);

  const applyForBrandCollaboration = useCallback(async (brandId: string, proposal: string) => {
    if (!tastemakerProfile) return;

    const collaboration: BrandCollaboration = {
      id: `collab_${Date.now()}`,
      brandId,
      brandName: 'Brand Name', // Would be fetched from brand data
      tastemakerIds: [state.user?.id || ''],
      type: 'sponsored_content',
      status: 'pending',
      compensation: {
        amount: 1000,
        currency: 'USD'
      },
      deliverables: ['2 sponsored posts', '1 story series'],
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    };

    const updatedCollabs = [...brandCollaborations, collaboration];
    setBrandCollaborations(updatedCollabs);
    localStorage.setItem('brand_collaborations', JSON.stringify(updatedCollabs));

    trackInteraction('brand_collab_application', 'folder', 'share', {
      brandId,
      proposal: proposal.substring(0, 100)
    });
  }, [tastemakerProfile, brandCollaborations, state.user, trackInteraction]);

  const toggleTasteResale = useCallback(async (enabled: boolean, commissionRate?: number) => {
    if (!tastemakerProfile) return;

    const updatedProfile = {
      ...tastemakerProfile,
      tasteResaleEnabled: enabled,
      resaleCommissionRate: commissionRate || tastemakerProfile.resaleCommissionRate,
      updatedAt: new Date()
    };

    setTastemakerProfile(updatedProfile);
    localStorage.setItem(`tastemaker_profile_${state.user?.id}`, JSON.stringify(updatedProfile));

    // Track toggle
    trackInteraction('taste_resale_toggle', 'folder', 'save', {
      enabled,
      commissionRate: commissionRate || tastemakerProfile.resaleCommissionRate
    });

    // Award tokens for enabling taste resale
    if (enabled && !tastemakerProfile.tasteResaleEnabled) {
      addCultureTokens(100);
    }
  }, [tastemakerProfile, state.user, trackInteraction, addCultureTokens]);

  return {
    tastemakerProfile,
    leaderboard,
    exclusiveDeals,
    brandCollaborations,
    isLoading,
    calculateTastemakerScore,
    updateMetrics,
    claimExclusiveDeal,
    checkAchievements,
    getTastemakerInsights,
    applyForBrandCollaboration,
    toggleTasteResale
  };
};