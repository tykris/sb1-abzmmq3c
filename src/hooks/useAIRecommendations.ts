import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface AIRecommendation {
  id: string;
  type: 'content' | 'product' | 'experience';
  title: string;
  description: string;
  imageUrl?: string;
  confidence: number;
  reasoning: string;
  tags: string[];
}

export interface PersonaMatch {
  userId: string;
  username: string;
  avatar: string;
  matchScore: number;
  sharedInterests: string[];
  tasteAlignment: number;
}

export interface TrendingInsight {
  id: string;
  trend: string;
  category: string;
  momentum: number;
  description: string;
  relevanceScore: number;
}

export interface StyleAssistResponse {
  message: string;
  suggestions: AIRecommendation[];
  followUpQuestions: string[];
}

export interface PersonaCluster {
  id: string;
  name: string;
  description: string;
  characteristics: string[];
  memberCount: number;
  averageEngagement: number;
}

export const useAIRecommendations = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getContentRecommendations = useCallback(async (userId: string, limit: number = 10): Promise<AIRecommendation[]> => {
    setIsLoading(true);
    setError(null);

    try {
      const { data: scores, error: scoresError } = await supabase
        .from('ai_content_scores')
        .select(`
          *,
          content:taste_feed_content(*)
        `)
        .eq('user_id', userId)
        .gte('match_score', 60)
        .order('match_score', { ascending: false })
        .limit(limit);

      if (scoresError) throw scoresError;

      if (!scores || scores.length === 0) {
        const { data: topContent } = await supabase
          .from('taste_feed_content')
          .select('*')
          .order('taste_rank', { ascending: false })
          .limit(limit);

        return (topContent || []).map((content: any) => ({
          id: content.id,
          type: 'content' as const,
          title: content.title || 'Trending Content',
          description: content.description || 'Popular content based on community engagement',
          imageUrl: content.media_url,
          confidence: 0.75,
          reasoning: 'Top trending content in your feeds',
          tags: content.primary_feed_id ? [content.primary_feed_id] : []
        }));
      }

      return scores.map((score: any) => ({
        id: score.content_id,
        type: 'content' as const,
        title: score.content?.title || 'Recommended Content',
        description: score.content?.description || '',
        imageUrl: score.content?.media_url,
        confidence: score.match_score / 100,
        reasoning: score.reasoning || `${score.match_score}% match based on your preferences`,
        tags: score.content?.primary_feed_id ? [score.content.primary_feed_id] : []
      }));
    } catch (err) {
      console.error('Error fetching content recommendations:', err);
      setError('Failed to fetch content recommendations');
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getProductRecommendations = useCallback(async (userId: string, limit: number = 10): Promise<AIRecommendation[]> => {
    setIsLoading(true);
    setError(null);

    try {
      const { data: scores, error: scoresError } = await supabase
        .from('ai_product_scores')
        .select(`
          *,
          product:products(*)
        `)
        .eq('user_id', userId)
        .gte('match_score', 60)
        .order('match_score', { ascending: false })
        .limit(limit);

      if (scoresError) throw scoresError;

      if (!scores || scores.length === 0) {
        const { data: topProducts } = await supabase
          .from('products')
          .select('*')
          .eq('is_published', true)
          .order('rating', { ascending: false })
          .limit(limit);

        return (topProducts || []).map((product: any) => ({
          id: product.id,
          type: 'product' as const,
          title: product.name,
          description: product.description || '',
          imageUrl: product.images?.[0]?.url || product.images?.[0],
          confidence: 0.70,
          reasoning: 'Top rated product',
          tags: [product.category, product.subcategory].filter(Boolean)
        }));
      }

      return scores.map((score: any) => ({
        id: score.product_id,
        type: 'product' as const,
        title: score.product?.name || 'Recommended Product',
        description: score.product?.description || '',
        imageUrl: score.product?.images?.[0]?.url || score.product?.images?.[0],
        confidence: score.match_score / 100,
        reasoning: score.reasoning || `${score.match_score}% match based on your taste profile`,
        tags: [score.product?.category, score.product?.subcategory].filter(Boolean)
      }));
    } catch (err) {
      console.error('Error fetching product recommendations:', err);
      setError('Failed to fetch product recommendations');
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const findPersonaMatches = useCallback(async (userId: string): Promise<PersonaMatch[]> => {
    setIsLoading(true);
    setError(null);

    try {
      const { data: myVector } = await supabase
        .from('user_taste_vectors')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (!myVector) {
        return [];
      }

      const { data: otherUsers } = await supabase
        .from('user_taste_vectors')
        .select(`
          *,
          user:users(*)
        `)
        .neq('user_id', userId)
        .limit(20);

      if (!otherUsers) return [];

      const matches = otherUsers
        .map((other: any) => {
          const styleOverlap = calculateArrayOverlap(
            myVector.style_preferences || [],
            other.style_preferences || []
          );
          const colorOverlap = calculateArrayOverlap(
            myVector.color_preferences || [],
            other.color_preferences || []
          );

          const matchScore = (styleOverlap + colorOverlap) / 2;

          return {
            userId: other.user_id,
            username: other.user?.display_name || 'User',
            avatar: other.user?.avatar_url || 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
            matchScore,
            sharedInterests: [...(myVector.style_preferences || [])].filter((pref: any) =>
              (other.style_preferences || []).includes(pref)
            ),
            tasteAlignment: matchScore
          };
        })
        .filter(match => match.matchScore > 0.5)
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 10);

      return matches;
    } catch (err) {
      console.error('Error finding persona matches:', err);
      setError('Failed to find persona matches');
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getTrendingInsights = useCallback(async (category?: string): Promise<TrendingInsight[]> => {
    setIsLoading(true);
    setError(null);

    try {
      let query = supabase
        .from('trending_insights')
        .select('*')
        .order('momentum', { ascending: false })
        .limit(10);

      if (category) {
        query = query.eq('category', category);
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      if (!data || data.length === 0) {
        const { data: trendingContent } = await supabase
          .from('taste_feed_content')
          .select('primary_feed_id')
          .order('views', { ascending: false })
          .limit(5);

        const categories = [...new Set((trendingContent || []).map((c: any) => c.primary_feed_id))];

        return categories.slice(0, 5).map((cat, idx) => ({
          id: `trend-${idx}`,
          trend: cat?.replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()) || 'Trending',
          category: cat || 'general',
          momentum: 0.8 - (idx * 0.1),
          description: `Rising trend in ${cat} category`,
          relevanceScore: 0.75
        }));
      }

      return data.map((insight: any) => ({
        id: insight.id,
        trend: insight.trend_name,
        category: insight.category,
        momentum: insight.momentum,
        description: insight.description || '',
        relevanceScore: insight.momentum
      }));
    } catch (err) {
      console.error('Error fetching trending insights:', err);
      setError('Failed to fetch trending insights');
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getStyleAssist = useCallback(async (query: string, userId?: string): Promise<StyleAssistResponse> => {
    setIsLoading(true);
    setError(null);

    try {
      const recommendations: AIRecommendation[] = [];

      if (userId) {
        const contentRecs = await getContentRecommendations(userId, 3);
        const productRecs = await getProductRecommendations(userId, 3);
        recommendations.push(...contentRecs, ...productRecs);
      }

      const message = query.toLowerCase().includes('budget')
        ? 'I found some budget-friendly options that match your style preferences.'
        : query.toLowerCase().includes('occasion')
        ? 'Here are some recommendations perfect for your upcoming occasion.'
        : query.toLowerCase().includes('sustainable')
        ? 'I found sustainable options that align with your values.'
        : `Based on "${query}", here are personalized recommendations for you.`;

      return {
        message,
        suggestions: recommendations.slice(0, 5),
        followUpQuestions: [
          'Would you like to see more options in this category?',
          'Are you looking for a specific price range?',
          'What occasion is this for?'
        ]
      };
    } catch (err) {
      console.error('Error getting style assist:', err);
      setError('Failed to get style assistance');
      return {
        message: 'Sorry, I encountered an error. Please try again.',
        suggestions: [],
        followUpQuestions: []
      };
    } finally {
      setIsLoading(false);
    }
  }, [getContentRecommendations, getProductRecommendations]);

  const identifyPersonaCluster = useCallback(async (userId: string): Promise<PersonaCluster | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const { data: userVector } = await supabase
        .from('user_taste_vectors')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (!userVector) return null;

      const stylePrefs = userVector.style_preferences || [];
      const hasMinimalist = stylePrefs.includes('minimalist') || stylePrefs.includes('clean');
      const hasBold = stylePrefs.includes('bold') || stylePrefs.includes('vibrant');
      const hasSustainable = stylePrefs.includes('sustainable') || stylePrefs.includes('eco-friendly');

      if (hasMinimalist) {
        return {
          id: 'cluster-minimalist',
          name: 'Minimalist Enthusiasts',
          description: 'Users who prefer clean, simple aesthetics with quality over quantity',
          characteristics: ['Values sustainability', 'Prefers neutral colors', 'Invests in quality pieces'],
          memberCount: 2847,
          averageEngagement: 0.73
        };
      } else if (hasBold) {
        return {
          id: 'cluster-bold',
          name: 'Bold Expressionists',
          description: 'Users who love vibrant colors and making statements',
          characteristics: ['Embraces color', 'Trend-forward', 'Unique style'],
          memberCount: 3201,
          averageEngagement: 0.81
        };
      } else if (hasSustainable) {
        return {
          id: 'cluster-sustainable',
          name: 'Conscious Consumers',
          description: 'Users focused on ethical and sustainable choices',
          characteristics: ['Eco-conscious', 'Values transparency', 'Long-term thinking'],
          memberCount: 1923,
          averageEngagement: 0.79
        };
      }

      return {
        id: 'cluster-general',
        name: 'Style Explorers',
        description: 'Users exploring diverse styles and trends',
        characteristics: ['Open to new trends', 'Versatile taste', 'Curious mindset'],
        memberCount: 5432,
        averageEngagement: 0.68
      };
    } catch (err) {
      console.error('Error identifying persona cluster:', err);
      setError('Failed to identify persona cluster');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    isLoading,
    error,
    getContentRecommendations,
    getProductRecommendations,
    findPersonaMatches,
    getTrendingInsights,
    getStyleAssist,
    identifyPersonaCluster
  };
};

function calculateArrayOverlap(arr1: any[], arr2: any[]): number {
  if (arr1.length === 0 && arr2.length === 0) return 0;
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);
  const intersection = new Set([...set1].filter(x => set2.has(x)));
  const union = new Set([...set1, ...set2]);
  return union.size > 0 ? intersection.size / union.size : 0;
}
