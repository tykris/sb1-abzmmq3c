import { useState, useEffect, useCallback, useRef } from 'react';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  accessCount: number;
  lastAccess: number;
}

interface CacheConfig {
  maxMemoryEntries?: number;
  localStorageTTL?: number;
  memoryCacheTTL?: number;
  enablePrefetch?: boolean;
  enableCompression?: boolean;
}

interface FeedCacheStats {
  memoryHits: number;
  localStorageHits: number;
  misses: number;
  prefetches: number;
}

const DEFAULT_CONFIG: Required<CacheConfig> = {
  maxMemoryEntries: 10,
  localStorageTTL: 30 * 60 * 1000, // 30 minutes
  memoryCacheTTL: 15 * 60 * 1000, // 15 minutes
  enablePrefetch: true,
  enableCompression: false
};

export function useFeedCache<T = any>(config: CacheConfig = {}) {
  const finalConfig = { ...DEFAULT_CONFIG, ...config };

  // Memory cache (Tier 1 - Hot)
  const memoryCache = useRef<Map<string, CacheEntry<T>>>(new Map());

  // Prefetch queue
  const prefetchQueue = useRef<Set<string>>(new Set());

  // Stats tracking
  const [stats, setStats] = useState<FeedCacheStats>({
    memoryHits: 0,
    localStorageHits: 0,
    misses: 0,
    prefetches: 0
  });

  // Behavioral learning (tracks feed navigation patterns)
  const navigationPatterns = useRef<Map<string, Map<string, number>>>(new Map());

  // Clean expired memory cache entries
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const entries = Array.from(memoryCache.current.entries());

      entries.forEach(([key, entry]) => {
        if (now - entry.timestamp > finalConfig.memoryCacheTTL) {
          memoryCache.current.delete(key);
        }
      });

      // Enforce max entries limit (LRU eviction)
      if (memoryCache.current.size > finalConfig.maxMemoryEntries) {
        const sortedEntries = entries.sort((a, b) => a[1].lastAccess - b[1].lastAccess);
        const toRemove = sortedEntries.slice(0, memoryCache.current.size - finalConfig.maxMemoryEntries);
        toRemove.forEach(([key]) => memoryCache.current.delete(key));
      }
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [finalConfig.memoryCacheTTL, finalConfig.maxMemoryEntries]);

  // Get from cache (memory → localStorage → null)
  const get = useCallback((key: string): T | null => {
    // Try memory cache first (fastest)
    const memEntry = memoryCache.current.get(key);
    if (memEntry) {
      const age = Date.now() - memEntry.timestamp;
      if (age < finalConfig.memoryCacheTTL) {
        memEntry.lastAccess = Date.now();
        memEntry.accessCount++;
        setStats(prev => ({ ...prev, memoryHits: prev.memoryHits + 1 }));
        return memEntry.data;
      } else {
        memoryCache.current.delete(key);
      }
    }

    // Try localStorage (slower but persistent)
    try {
      const stored = localStorage.getItem(`feed_cache_${key}`);
      if (stored) {
        const parsed = JSON.parse(stored);
        const age = Date.now() - parsed.timestamp;

        if (age < finalConfig.localStorageTTL) {
          // Promote to memory cache
          memoryCache.current.set(key, {
            data: parsed.data,
            timestamp: parsed.timestamp,
            accessCount: 1,
            lastAccess: Date.now()
          });

          setStats(prev => ({ ...prev, localStorageHits: prev.localStorageHits + 1 }));
          return parsed.data;
        } else {
          localStorage.removeItem(`feed_cache_${key}`);
        }
      }
    } catch (error) {
      console.warn('Cache read error:', error);
    }

    setStats(prev => ({ ...prev, misses: prev.misses + 1 }));
    return null;
  }, [finalConfig.memoryCacheTTL, finalConfig.localStorageTTL]);

  // Set in cache (memory + localStorage)
  const set = useCallback((key: string, data: T) => {
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
      accessCount: 1,
      lastAccess: Date.now()
    };

    // Store in memory
    memoryCache.current.set(key, entry);

    // Store in localStorage
    try {
      localStorage.setItem(`feed_cache_${key}`, JSON.stringify({
        data,
        timestamp: entry.timestamp
      }));
    } catch (error) {
      console.warn('Cache write error:', error);
      // Quota exceeded - clear old entries
      clearOldestLocalStorageEntries();
    }
  }, []);

  // Clear oldest localStorage entries when quota exceeded
  const clearOldestLocalStorageEntries = useCallback(() => {
    try {
      const entries: [string, number][] = [];

      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith('feed_cache_')) {
          const stored = localStorage.getItem(key);
          if (stored) {
            const parsed = JSON.parse(stored);
            entries.push([key, parsed.timestamp]);
          }
        }
      }

      // Sort by timestamp and remove oldest 30%
      entries.sort((a, b) => a[1] - b[1]);
      const toRemove = Math.ceil(entries.length * 0.3);
      entries.slice(0, toRemove).forEach(([key]) => localStorage.removeItem(key));
    } catch (error) {
      console.warn('Cache cleanup error:', error);
    }
  }, []);

  // Invalidate specific key
  const invalidate = useCallback((key: string) => {
    memoryCache.current.delete(key);
    try {
      localStorage.removeItem(`feed_cache_${key}`);
    } catch (error) {
      console.warn('Cache invalidation error:', error);
    }
  }, []);

  // Invalidate all cache
  const invalidateAll = useCallback(() => {
    memoryCache.current.clear();
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith('feed_cache_')) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(key => localStorage.removeItem(key));
    } catch (error) {
      console.warn('Cache clear error:', error);
    }
  }, []);

  // Check if key exists and is fresh
  const has = useCallback((key: string): boolean => {
    return get(key) !== null;
  }, [get]);

  // Prefetch data in background
  const prefetch = useCallback(async (key: string, fetcher: () => Promise<T>) => {
    if (prefetchQueue.current.has(key) || has(key)) {
      return; // Already prefetching or cached
    }

    if (!finalConfig.enablePrefetch) {
      return;
    }

    prefetchQueue.current.add(key);
    setStats(prev => ({ ...prev, prefetches: prev.prefetches + 1 }));

    try {
      const data = await fetcher();
      set(key, data);
    } catch (error) {
      console.warn('Prefetch error:', error);
    } finally {
      prefetchQueue.current.delete(key);
    }
  }, [has, set, finalConfig.enablePrefetch]);

  // Record navigation pattern for predictive prefetching
  const recordNavigation = useCallback((fromFeed: string, toFeed: string) => {
    if (!navigationPatterns.current.has(fromFeed)) {
      navigationPatterns.current.set(fromFeed, new Map());
    }

    const transitions = navigationPatterns.current.get(fromFeed)!;
    transitions.set(toFeed, (transitions.get(toFeed) || 0) + 1);

    // Store in localStorage for persistence
    try {
      const patterns: Record<string, Record<string, number>> = {};
      navigationPatterns.current.forEach((transitions, from) => {
        patterns[from] = Object.fromEntries(transitions);
      });
      localStorage.setItem('feed_navigation_patterns', JSON.stringify(patterns));
    } catch (error) {
      console.warn('Pattern storage error:', error);
    }
  }, []);

  // Get likely next feeds based on patterns
  const getLikelyNextFeeds = useCallback((currentFeed: string, limit = 3): string[] => {
    const transitions = navigationPatterns.current.get(currentFeed);
    if (!transitions) return [];

    return Array.from(transitions.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([feed]) => feed);
  }, []);

  // Load navigation patterns from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('feed_navigation_patterns');
      if (stored) {
        const patterns = JSON.parse(stored);
        Object.entries(patterns).forEach(([from, transitions]) => {
          navigationPatterns.current.set(from, new Map(Object.entries(transitions as Record<string, number>)));
        });
      }
    } catch (error) {
      console.warn('Pattern load error:', error);
    }
  }, []);

  // Get cache stats
  const getStats = useCallback(() => {
    const hitRate = stats.memoryHits + stats.localStorageHits + stats.misses > 0
      ? ((stats.memoryHits + stats.localStorageHits) / (stats.memoryHits + stats.localStorageHits + stats.misses)) * 100
      : 0;

    return {
      ...stats,
      hitRate: hitRate.toFixed(1),
      memoryCacheSize: memoryCache.current.size,
      prefetchQueueSize: prefetchQueue.current.size
    };
  }, [stats]);

  return {
    get,
    set,
    has,
    invalidate,
    invalidateAll,
    prefetch,
    recordNavigation,
    getLikelyNextFeeds,
    getStats
  };
}
