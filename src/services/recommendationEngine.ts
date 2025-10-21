import { supabase } from '../lib/supabase';

interface RecommendationScore {
  content_id: string;
  score: number;
  reasons: string[];
}

interface UserProfile {
  id: string;
  interactions: {
    liked: string[];
    saved: string[];
    commented: string[];
    viewed: string[];
  };
  preferences: {
    categories: string[];
    creators: string[];
    styles: string[];
  };
  taste_score: number;
}

export class RecommendationEngine {
  /**
   * Get personalized content recommendations for user
   */
  static async getRecommendations(
    userId: string,
    limit: number = 20,
    excludeIds: string[] = []
  ): Promise<any[]> {
    try {
      // Build user profile from interactions
      const profile = await this.buildUserProfile(userId);

      // Get candidate content (trending + relevant categories)
      const candidates = await this.getCandidateContent(profile, excludeIds);

      // Score each candidate
      const scored = candidates.map(content => ({
        content,
        score: this.calculateRecommendationScore(content, profile),
      }));

      // Sort by score and return top N
      const topRecommendations = scored
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map(item => item.content);

      return topRecommendations;
    } catch (error) {
      console.error('Error getting recommendations:', error);
      // Fallback to trending content
      return this.getFallbackContent(limit, excludeIds);
    }
  }

  /**
   * Build user profile from interaction history
   */
  private static async buildUserProfile(userId: string): Promise<UserProfile> {
    // Get user's likes
    const { data: likes } = await supabase
      .from('likes')
      .select('content_id')
      .eq('user_id', userId)
      .limit(100);

    // Get user's saves
    const { data: saves } = await supabase
      .from('saves')
      .select('content_id')
      .eq('user_id', userId)
      .limit(100);

    // Get user's comments
    const { data: comments } = await supabase
      .from('comments')
      .select('content_id')
      .eq('user_id', userId)
      .limit(100);

    // Get user preferences
    const { data: prefs } = await supabase
      .from('taste_feed_personalization')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    return {
      id: userId,
      interactions: {
        liked: likes?.map(l => l.content_id) || [],
        saved: saves?.map(s => s.content_id) || [],
        commented: comments?.map(c => c.content_id) || [],
        viewed: [],
      },
      preferences: {
        categories: prefs?.preferred_feeds || [],
        creators: [],
        styles: [],
      },
      taste_score: prefs?.taste_rank || 500,
    };
  }

  /**
   * Get candidate content for recommendations
   */
  private static async getCandidateContent(
    profile: UserProfile,
    excludeIds: string[]
  ): Promise<any[]> {
    let query = supabase
      .from('taste_feed_content')
      .select('*')
      .not('id', 'in', `(${excludeIds.join(',') || 'null'})`)
      .gte('ai_confidence_score', 0.6)
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(100);

    // Prefer user's favorite categories if available
    if (profile.preferences.categories.length > 0) {
      query = query.in('primary_feed_id', profile.preferences.categories);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching candidates:', error);
      return [];
    }

    return data || [];
  }

  /**
   * Calculate recommendation score for content
   */
  private static calculateRecommendationScore(
    content: any,
    profile: UserProfile
  ): number {
    let score = 0;

    // Base score from content quality
    score += content.taste_rank || 0;
    score += (content.ai_confidence_score || 0) * 100;

    // Engagement signals
    score += Math.log(content.likes_count + 1) * 10;
    score += Math.log(content.comments_count + 1) * 15;
    score += Math.log(content.saves_count + 1) * 20;
    score += Math.log(content.views_count + 1) * 5;

    // Category match
    if (profile.preferences.categories.includes(content.primary_feed_id)) {
      score += 100;
    }

    // Trending boost
    if (content.is_trending) {
      score += 50;
    }

    // Verified creator boost
    if (content.creator_verified) {
      score += 30;
    }

    // Freshness factor (decay over time)
    const ageInDays =
      (Date.now() - new Date(content.created_at).getTime()) / (1000 * 60 * 60 * 24);
    const freshness = Math.exp(-ageInDays / 7); // 7-day half-life
    score *= 0.5 + 0.5 * freshness;

    // Diversity penalty (avoid showing too similar content)
    // This would check against recently shown items in production

    return score;
  }

  /**
   * Collaborative filtering: Find similar users and their preferences
   */
  static async findSimilarUsers(userId: string, limit: number = 10): Promise<string[]> {
    try {
      // Get user's liked content
      const { data: userLikes } = await supabase
        .from('likes')
        .select('content_id')
        .eq('user_id', userId);

      if (!userLikes || userLikes.length === 0) return [];

      const likedIds = userLikes.map(l => l.content_id);

      // Find users who liked similar content
      const { data: similarLikes } = await supabase
        .from('likes')
        .select('user_id, content_id')
        .in('content_id', likedIds)
        .neq('user_id', userId)
        .limit(1000);

      if (!similarLikes) return [];

      // Count overlap per user
      const userOverlap = similarLikes.reduce((acc, like) => {
        acc[like.user_id] = (acc[like.user_id] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      // Sort by overlap and return top N
      return Object.entries(userOverlap)
        .sort(([, a], [, b]) => b - a)
        .slice(0, limit)
        .map(([uid]) => uid);
    } catch (error) {
      console.error('Error finding similar users:', error);
      return [];
    }
  }

  /**
   * Get content liked by similar users
   */
  static async getCollaborativeRecommendations(
    userId: string,
    limit: number = 20
  ): Promise<any[]> {
    try {
      const similarUsers = await this.findSimilarUsers(userId);

      if (similarUsers.length === 0) {
        return this.getFallbackContent(limit);
      }

      // Get content liked by similar users but not by current user
      const { data: userLikes } = await supabase
        .from('likes')
        .select('content_id')
        .eq('user_id', userId);

      const excludeIds = userLikes?.map(l => l.content_id) || [];

      const { data: recommendations } = await supabase
        .from('likes')
        .select('content_id, taste_feed_content(*)')
        .in('user_id', similarUsers)
        .not('content_id', 'in', `(${excludeIds.join(',') || 'null'})`)
        .limit(limit * 2);

      if (!recommendations) return [];

      // Count frequency and return most popular
      const contentCounts = recommendations.reduce((acc, rec) => {
        const id = rec.content_id;
        acc[id] = {
          count: (acc[id]?.count || 0) + 1,
          content: rec.taste_feed_content,
        };
        return acc;
      }, {} as Record<string, { count: number; content: any }>);

      return Object.values(contentCounts)
        .sort((a, b) => b.count - a.count)
        .slice(0, limit)
        .map(item => item.content);
    } catch (error) {
      console.error('Error getting collaborative recommendations:', error);
      return this.getFallbackContent(limit);
    }
  }

  /**
   * Fallback to trending content
   */
  private static async getFallbackContent(
    limit: number = 20,
    excludeIds: string[] = []
  ): Promise<any[]> {
    try {
      const { data } = await supabase
        .from('taste_feed_content')
        .select('*')
        .not('id', 'in', `(${excludeIds.join(',') || 'null'})`)
        .eq('is_active', true)
        .order('taste_rank', { ascending: false })
        .order('likes_count', { ascending: false })
        .limit(limit);

      return data || [];
    } catch (error) {
      console.error('Error getting fallback content:', error);
      return [];
    }
  }

  /**
   * Update user's taste profile based on interaction
   */
  static async updateTasteProfile(
    userId: string,
    contentId: string,
    interactionType: 'like' | 'save' | 'comment' | 'share'
  ): Promise<void> {
    try {
      // Get content details
      const { data: content } = await supabase
        .from('taste_feed_content')
        .select('primary_feed_id, ai_tags')
        .eq('id', contentId)
        .maybeSingle();

      if (!content) return;

      // Get or create personalization record
      const { data: existing } = await supabase
        .from('taste_feed_personalization')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (existing) {
        // Update existing preferences
        const preferredFeeds = existing.preferred_feeds || [];
        if (!preferredFeeds.includes(content.primary_feed_id)) {
          preferredFeeds.push(content.primary_feed_id);
        }

        await supabase
          .from('taste_feed_personalization')
          .update({
            preferred_feeds: preferredFeeds,
            last_interaction_at: new Date().toISOString(),
          })
          .eq('user_id', userId);
      } else {
        // Create new personalization record
        await supabase.from('taste_feed_personalization').insert({
          user_id: userId,
          preferred_feeds: [content.primary_feed_id],
          last_interaction_at: new Date().toISOString(),
        });
      }
    } catch (error) {
      console.error('Error updating taste profile:', error);
    }
  }

  /**
   * Get trending content in specific category
   */
  static async getTrendingInCategory(
    category: string,
    limit: number = 20
  ): Promise<any[]> {
    try {
      const { data } = await supabase
        .from('taste_feed_content')
        .select('*')
        .eq('primary_feed_id', category)
        .eq('is_trending', true)
        .eq('is_active', true)
        .order('taste_rank', { ascending: false })
        .limit(limit);

      return data || [];
    } catch (error) {
      console.error('Error getting trending content:', error);
      return [];
    }
  }
}
