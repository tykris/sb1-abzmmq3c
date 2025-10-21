import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface UserSimilarity {
  userId: string;
  similarityScore: number;
  sharedPreferences: number;
}

export interface CollaborativeRecommendation {
  nodeId: string;
  score: number;
  source: 'similar_users' | 'trending' | 'peer_group';
  count: number;
}

interface UseCollaborativeFilteringReturn {
  similarUsers: UserSimilarity[];
  recommendations: CollaborativeRecommendation[];
  loading: boolean;
  refreshRecommendations: () => Promise<void>;
}

export function useCollaborativeFiltering(
  userId: string | null,
  userEvents: any[],
  userPins: string[]
): UseCollaborativeFilteringReturn {
  const [similarUsers, setSimilarUsers] = useState<UserSimilarity[]>([]);
  const [recommendations, setRecommendations] = useState<CollaborativeRecommendation[]>([]);
  const [loading, setLoading] = useState(false);

  const computeSimilarity = useCallback(
    async (otherUserId: string, otherEvents: any[], otherPins: string[]): Promise<number> => {
      const myNodes = new Set(userEvents.map((e: any) => e.nodeId));
      const otherNodes = new Set(otherEvents.map((e: any) => e.nodeId));

      const myPinsSet = new Set(userPins);
      const otherPinsSet = new Set(otherPins);

      const intersectionSize = new Set([...myNodes].filter(x => otherNodes.has(x))).size;
      const unionSize = new Set([...myNodes, ...otherNodes]).size;

      const jaccardSimilarity = unionSize > 0 ? intersectionSize / unionSize : 0;

      const pinIntersection = new Set([...myPinsSet].filter(x => otherPinsSet.has(x))).size;
      const pinUnion = new Set([...myPinsSet, ...otherPinsSet]).size;
      const pinSimilarity = pinUnion > 0 ? pinIntersection / pinUnion : 0;

      return 0.7 * jaccardSimilarity + 0.3 * pinSimilarity;
    },
    [userEvents, userPins]
  );

  const findSimilarUsers = useCallback(async (): Promise<UserSimilarity[]> => {
    if (!userId) return [];

    try {
      const { data: otherUsers, error } = await supabase
        .from('menu_events')
        .select('user_id')
        .neq('user_id', userId)
        .limit(100);

      if (error || !otherUsers) return [];

      const uniqueUserIds = [...new Set(otherUsers.map(u => u.user_id))];

      const similarities: UserSimilarity[] = [];

      for (const otherUserId of uniqueUserIds) {
        const [{ data: otherEvents }, { data: otherPins }] = await Promise.all([
          supabase
            .from('menu_events')
            .select('node_id')
            .eq('user_id', otherUserId)
            .limit(500),
          supabase
            .from('menu_pins')
            .select('node_id')
            .eq('user_id', otherUserId),
        ]);

        if (!otherEvents || !otherPins) continue;

        const otherEventData = otherEvents.map(e => ({ nodeId: e.node_id }));
        const otherPinData = otherPins.map(p => p.node_id);

        const similarity = await computeSimilarity(otherUserId, otherEventData, otherPinData);

        if (similarity > 0.3) {
          similarities.push({
            userId: otherUserId,
            similarityScore: similarity,
            sharedPreferences: otherEventData.filter((e: any) =>
              userEvents.some(ue => ue.nodeId === e.nodeId)
            ).length,
          });
        }
      }

      return similarities.sort((a, b) => b.similarityScore - a.similarityScore).slice(0, 10);
    } catch (error) {
      console.error('Error finding similar users:', error);
      return [];
    }
  }, [userId, userEvents, userPins, computeSimilarity]);

  const generateRecommendations = useCallback(
    async (similarUsers: UserSimilarity[]): Promise<CollaborativeRecommendation[]> => {
      if (!userId || similarUsers.length === 0) return [];

      try {
        const nodeCounts: Record<string, { count: number; totalSimilarity: number }> = {};

        for (const similarUser of similarUsers) {
          const { data: theirEvents } = await supabase
            .from('menu_events')
            .select('node_id')
            .eq('user_id', similarUser.userId)
            .limit(500);

          if (!theirEvents) continue;

          for (const event of theirEvents) {
            const nodeId = event.node_id;

            const alreadyUsed = userEvents.some(e => e.nodeId === nodeId);
            if (alreadyUsed) continue;

            if (!nodeCounts[nodeId]) {
              nodeCounts[nodeId] = { count: 0, totalSimilarity: 0 };
            }

            nodeCounts[nodeId].count += 1;
            nodeCounts[nodeId].totalSimilarity += similarUser.similarityScore;
          }
        }

        const recommendations = Object.entries(nodeCounts).map(([nodeId, data]) => ({
          nodeId,
          score: data.totalSimilarity / data.count,
          source: 'similar_users' as const,
          count: data.count,
        }));

        return recommendations.sort((a, b) => b.score - a.score).slice(0, 10);
      } catch (error) {
        console.error('Error generating recommendations:', error);
        return [];
      }
    },
    [userId, userEvents]
  );

  const refreshRecommendations = useCallback(async () => {
    if (!userId) return;

    setLoading(true);
    try {
      const similar = await findSimilarUsers();
      setSimilarUsers(similar);

      const recs = await generateRecommendations(similar);
      setRecommendations(recs);
    } finally {
      setLoading(false);
    }
  }, [userId, findSimilarUsers, generateRecommendations]);

  useEffect(() => {
    if (userId && userEvents.length > 10) {
      refreshRecommendations();
    }
  }, [userId, userEvents.length]);

  return {
    similarUsers,
    recommendations,
    loading,
    refreshRecommendations,
  };
}
