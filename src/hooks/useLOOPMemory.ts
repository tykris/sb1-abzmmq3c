import { useState, useEffect, useCallback } from 'react';
import { LOOPSignalEvent, LOOPSignalType, LOOPMemoryTimeline, LOOPTasteEvolution } from '../types/loop';

export function useLOOPMemory(userId: string) {
  const [memoryTimeline, setMemoryTimeline] = useState<LOOPMemoryTimeline | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const recordSignal = useCallback(async (
    signalType: LOOPSignalType,
    contextData: Record<string, any>,
    options?: {
      locationName?: string;
      emotionTags?: string[];
      peopleInvolved?: string[];
    }
  ) => {
    try {
      const signal: Partial<LOOPSignalEvent> = {
        userId,
        signalType,
        contextData,
        eventTimestamp: new Date(),
        locationName: options?.locationName,
        emotionTags: options?.emotionTags,
        peopleInvolved: options?.peopleInvolved,
        strengthScore: 1.0,
        isArchived: false,
      };

      console.log('[LOOP™] Recording signal:', signal);
      return signal;
    } catch (err) {
      console.error('[LOOP™] Error recording signal:', err);
      throw err;
    }
  }, [userId]);

  const loadMemoryTimeline = useCallback(async (
    limit: number = 50,
    signalType?: LOOPSignalType
  ) => {
    setIsLoading(true);
    setError(null);

    try {
      const mockTimeline: LOOPMemoryTimeline = {
        signals: generateMockSignals(userId, limit),
        connections: [],
        timeRange: {
          start: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
          end: new Date(),
        },
        totalSignals: limit,
        signalBreakdown: {
          folder_memory: 15,
          human_interaction: 23,
          location_context: 8,
          comment_thread: 12,
          face_pin_moment: 6,
          clone_history: 18,
          taste_identity: 25,
          cultural_footprint: 9,
        },
      };

      setMemoryTimeline(mockTimeline);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  const getTasteEvolution = useCallback(async (
    category: string,
    monthsBack: number = 12
  ): Promise<LOOPTasteEvolution> => {
    const mockEvolution: LOOPTasteEvolution = {
      category,
      timeline: Array.from({ length: monthsBack }, (_, i) => {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        return {
          month: date.toISOString().slice(0, 7),
          tags: [
            { tagName: 'minimalist', frequencyCount: 12 + i, confidenceScore: 0.85 },
            { tagName: 'streetwear', frequencyCount: 8 + i, confidenceScore: 0.72 },
            { tagName: 'sustainable', frequencyCount: 5 + i, confidenceScore: 0.68 },
          ],
        };
      }),
    };

    return mockEvolution;
  }, []);

  const getConnectedMemories = useCallback(async (
    signalId: string,
    maxDepth: number = 2
  ) => {
    console.log(`[LOOP™] Getting connected memories for ${signalId}, depth ${maxDepth}`);
    return [];
  }, []);

  useEffect(() => {
    if (userId) {
      loadMemoryTimeline();
    }
  }, [userId, loadMemoryTimeline]);

  return {
    memoryTimeline,
    isLoading,
    error,
    recordSignal,
    loadMemoryTimeline,
    getTasteEvolution,
    getConnectedMemories,
  };
}

function generateMockSignals(userId: string, count: number): LOOPSignalEvent[] {
  const signalTypes: LOOPSignalType[] = [
    'folder_memory',
    'human_interaction',
    'location_context',
    'comment_thread',
    'face_pin_moment',
    'clone_history',
    'taste_identity',
    'cultural_footprint',
  ];

  return Array.from({ length: count }, (_, i) => {
    const daysAgo = Math.floor(Math.random() * 90);
    const timestamp = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

    return {
      id: `signal_${i}`,
      userId,
      signalType: signalTypes[Math.floor(Math.random() * signalTypes.length)],
      eventTimestamp: timestamp,
      contextData: {},
      strengthScore: Math.random() * 0.3 + 0.7,
      isArchived: false,
      createdAt: timestamp,
    };
  });
}
