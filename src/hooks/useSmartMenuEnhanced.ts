import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface MenuNode {
  id: string;
  name: string;
  iconKey: string;
  route: string;
  group: 'Core' | 'Create' | 'Money' | 'Style' | 'Community' | 'Discovery' | 'Settings';
  metadata?: Record<string, any>;
}

export interface MenuEvent {
  id?: string;
  userId: string;
  nodeId: string;
  eventType: 'open' | 'complete' | 'purchase' | 'bounce' | 'dwell';
  context: {
    hour?: number;
    city?: string;
    deviceType?: string;
    hangoutsToday?: number;
    [key: string]: any;
  };
  createdAt?: string;
}

export interface SmartShortcut extends MenuNode {
  score: number;
  reason: string;
  isPinned: boolean;
  usageCount?: number;
  lastUsed?: string;
}

interface UseSmartMenuReturn {
  shortcuts: SmartShortcut[];
  pins: string[];
  togglePin: (nodeId: string) => Promise<void>;
  reorderPin: (nodeId: string, newPosition: number) => Promise<void>;
  logEvent: (nodeId: string, eventType: MenuEvent['eventType'], context?: Record<string, any>) => Promise<void>;
  refreshShortcuts: () => Promise<void>;
  loading: boolean;
  preferences: MenuPreferences;
  updatePreferences: (prefs: Partial<MenuPreferences>) => Promise<void>;
  analytics: AnalyticsData;
  voiceShortcut: (command: string) => Promise<MenuNode | null>;
}

export interface MenuPreferences {
  learningEnabled: boolean;
  explorationRate: number;
  accessibilityMode: boolean;
  contextScenesEnabled: boolean;
  voiceEnabled: boolean;
  syncEnabled: boolean;
}

export interface AnalyticsData {
  totalEvents: number;
  mostUsed: { nodeId: string; count: number }[];
  timeDistribution: { hour: number; count: number }[];
  conversionRate: number;
  avgSessionTime: number;
}

const STORAGE_PREFIX = 'fp_smart_menu_';

// Helper to check if userId is a valid UUID
function isValidUUID(userId: string | null): boolean {
  if (!userId) return false;
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(userId);
}

export function useSmartMenuEnhanced(userId: string | null): UseSmartMenuReturn {
  const [shortcuts, setShortcuts] = useState<SmartShortcut[]>([]);
  const [pins, setPins] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalEvents: 0,
    mostUsed: [],
    timeDistribution: [],
    conversionRate: 0,
    avgSessionTime: 0,
  });
  const [preferences, setPreferences] = useState<MenuPreferences>({
    learningEnabled: true,
    explorationRate: 0.10,
    accessibilityMode: false,
    contextScenesEnabled: true,
    voiceEnabled: true,
    syncEnabled: true,
  });

  // Load preferences from Supabase or localStorage
  const loadPreferences = useCallback(async () => {
    if (!userId) return;

    try {
      // Only query Supabase if userId is a valid UUID
      if (preferences.syncEnabled && isValidUUID(userId)) {
        const { data, error } = await supabase
          .from('menu_preferences')
          .select('*')
          .eq('user_id', userId)
          .maybeSingle();

        if (data && !error) {
          setPreferences({
            learningEnabled: data.learning_enabled,
            explorationRate: data.exploration_rate,
            accessibilityMode: data.accessibility_mode,
            contextScenesEnabled: data.context_scenes_enabled,
            voiceEnabled: data.preferences?.voiceEnabled ?? true,
            syncEnabled: data.preferences?.syncEnabled ?? true,
          });
          return;
        }
      }

      const stored = localStorage.getItem(`${STORAGE_PREFIX}prefs_${userId}`);
      if (stored) {
        setPreferences(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading preferences:', error);
    }
  }, [userId, preferences.syncEnabled]);

  // Load pins from Supabase or localStorage
  const loadPins = useCallback(async () => {
    if (!userId) return [];

    try {
      // Only query Supabase if userId is a valid UUID
      if (preferences.syncEnabled && isValidUUID(userId)) {
        const { data, error } = await supabase
          .from('menu_pins')
          .select('node_id, position')
          .eq('user_id', userId)
          .order('position', { ascending: true});

        if (data && !error) {
          const pinIds = data.map(p => p.node_id);
          setPins(pinIds);
          return pinIds;
        }
      }

      const stored = localStorage.getItem(`${STORAGE_PREFIX}pins_${userId}`);
      const pinIds = stored ? JSON.parse(stored) : [];
      setPins(pinIds);
      return pinIds;
    } catch (error) {
      console.error('Error loading pins:', error);
      return [];
    }
  }, [userId, preferences.syncEnabled]);

  // Load events from Supabase or localStorage
  const loadEvents = useCallback(async () => {
    if (!userId) return [];

    try {
      // Only query Supabase if userId is a valid UUID
      if (preferences.syncEnabled && isValidUUID(userId)) {
        const { data, error } = await supabase
          .from('menu_events')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(500);

        if (data && !error) {
          return data.map(e => ({
            userId: e.user_id,
            nodeId: e.node_id,
            eventType: e.event_type,
            context: e.context || {},
          }));
        }
      }

      const stored = localStorage.getItem(`${STORAGE_PREFIX}events_${userId}`);
      return stored ? JSON.parse(stored).slice(-500) : [];
    } catch (error) {
      console.error('Error loading events:', error);
      return [];
    }
  }, [userId, preferences.syncEnabled]);

  // Compute shortcuts with enhanced AI
  const computeShortcuts = useCallback(async (forceRefresh = false): Promise<SmartShortcut[]> => {
    if (!userId) return [];

    const hour = new Date().getHours();
    const now = new Date();

    const context = {
      hour,
      weekday: now.getDay(),
      isWeekend: now.getDay() === 0 || now.getDay() === 6,
      hangoutsToday: 0,
    };

    const recentEvents = await loadEvents();
    const userPins = await loadPins();
    const nodes = await getMenuNodes();

    const scored = nodes.map(node => {
      const score = scoreNode(node, context, recentEvents, preferences);
      const reason = explainScore(node, context, recentEvents);
      const isPinned = userPins.includes(node.id);
      const nodeEvents = recentEvents.filter((e: any) => e.nodeId === node.id);
      const usageCount = nodeEvents.length;
      const lastUsed = nodeEvents.length > 0 ? new Date().toISOString() : undefined;

      return {
        ...node,
        score: isPinned ? 1000 + score : score,
        reason,
        isPinned,
        usageCount,
        lastUsed,
      };
    });

    scored.sort((a, b) => b.score - a.score);

    const exploration = preferences.learningEnabled && Math.random() < preferences.explorationRate;
    let result = scored.slice(0, 6);

    if (exploration) {
      const unexplored = scored.filter(n =>
        !userPins.includes(n.id) &&
        !recentEvents.some((e: any) => e.nodeId === n.id)
      );
      if (unexplored.length > 0) {
        result[5] = unexplored[Math.floor(Math.random() * Math.min(10, unexplored.length))];
      }
    }

    await cacheShortcuts(userId, result, context);
    return result;
  }, [userId, preferences, loadEvents, loadPins]);

  // Compute analytics
  const computeAnalytics = useCallback(async () => {
    if (!userId) return;

    const events = await loadEvents();

    const totalEvents = events.length;

    const usageCounts: Record<string, number> = {};
    const hourCounts: Record<number, number> = {};

    events.forEach((e: any) => {
      usageCounts[e.nodeId] = (usageCounts[e.nodeId] || 0) + 1;
      const hour = e.context?.hour ?? new Date().getHours();
      hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    });

    const mostUsed = Object.entries(usageCounts)
      .map(([nodeId, count]) => ({ nodeId, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    const timeDistribution = Object.entries(hourCounts)
      .map(([hour, count]) => ({ hour: parseInt(hour), count }))
      .sort((a, b) => a.hour - b.hour);

    const completions = events.filter((e: any) => e.eventType !== 'open').length;
    const conversionRate = totalEvents > 0 ? (completions / totalEvents) * 100 : 0;

    setAnalytics({
      totalEvents,
      mostUsed,
      timeDistribution,
      conversionRate,
      avgSessionTime: 0,
    });
  }, [userId, loadEvents]);

  const refreshShortcuts = useCallback(async () => {
    setLoading(true);
    try {
      const newShortcuts = await computeShortcuts(true);
      setShortcuts(newShortcuts);
      await computeAnalytics();
    } finally {
      setLoading(false);
    }
  }, [computeShortcuts, computeAnalytics]);

  const togglePin = useCallback(async (nodeId: string) => {
    if (!userId) return;

    const currentPins = pins;
    const newPins = currentPins.includes(nodeId)
      ? currentPins.filter(id => id !== nodeId)
      : [...currentPins, nodeId];

    setPins(newPins);

    try {
      // Only query Supabase if userId is a valid UUID
      if (preferences.syncEnabled && isValidUUID(userId)) {
        if (newPins.includes(nodeId)) {
          await supabase.from('menu_pins').insert({
            user_id: userId,
            node_id: nodeId,
            position: newPins.length - 1,
          });
        } else {
          await supabase
            .from('menu_pins')
            .delete()
            .eq('user_id', userId)
            .eq('node_id', nodeId);
        }
      }

      localStorage.setItem(`${STORAGE_PREFIX}pins_${userId}`, JSON.stringify(newPins));
      await refreshShortcuts();
    } catch (error) {
      console.error('Error toggling pin:', error);
    }
  }, [userId, pins, preferences.syncEnabled, refreshShortcuts]);

  const reorderPin = useCallback(async (nodeId: string, newPosition: number) => {
    if (!userId || !pins.includes(nodeId)) return;

    const currentIndex = pins.indexOf(nodeId);
    const newPins = [...pins];
    newPins.splice(currentIndex, 1);
    newPins.splice(newPosition, 0, nodeId);

    setPins(newPins);

    try {
      // Only query Supabase if userId is a valid UUID
      if (preferences.syncEnabled && isValidUUID(userId)) {
        for (let i = 0; i < newPins.length; i++) {
          await supabase
            .from('menu_pins')
            .update({ position: i })
            .eq('user_id', userId)
            .eq('node_id', newPins[i]);
        }
      }

      localStorage.setItem(`${STORAGE_PREFIX}pins_${userId}`, JSON.stringify(newPins));
      await refreshShortcuts();
    } catch (error) {
      console.error('Error reordering pin:', error);
    }
  }, [userId, pins, preferences.syncEnabled, refreshShortcuts]);

  const logEvent = useCallback(async (nodeId: string, eventType: MenuEvent['eventType'], context: Record<string, any> = {}) => {
    if (!userId) return;

    const event: Omit<MenuEvent, 'id' | 'createdAt'> = {
      userId,
      nodeId,
      eventType,
      context: {
        hour: new Date().getHours(),
        ...context,
      },
    };

    try {
      // Only query Supabase if userId is a valid UUID
      if (preferences.syncEnabled && isValidUUID(userId)) {
        await supabase.from('menu_events').insert({
          user_id: event.userId,
          node_id: event.nodeId,
          event_type: event.eventType,
          context: event.context,
        });
      }

      const stored = localStorage.getItem(`${STORAGE_PREFIX}events_${userId}`);
      const events = stored ? JSON.parse(stored) : [];
      const updated = [...events, event].slice(-500);
      localStorage.setItem(`${STORAGE_PREFIX}events_${userId}`, JSON.stringify(updated));

      if (eventType === 'open') {
        await refreshShortcuts();
      }
    } catch (error) {
      console.error('Error logging event:', error);
    }
  }, [userId, preferences.syncEnabled, refreshShortcuts]);

  const updatePreferences = useCallback(async (prefs: Partial<MenuPreferences>) => {
    if (!userId) return;

    const newPrefs = { ...preferences, ...prefs };
    setPreferences(newPrefs);

    try {
      // Only query Supabase if userId is a valid UUID
      if (newPrefs.syncEnabled && isValidUUID(userId)) {
        await supabase
          .from('menu_preferences')
          .upsert({
            user_id: userId,
            learning_enabled: newPrefs.learningEnabled,
            exploration_rate: newPrefs.explorationRate,
            accessibility_mode: newPrefs.accessibilityMode,
            context_scenes_enabled: newPrefs.contextScenesEnabled,
            preferences: {
              voiceEnabled: newPrefs.voiceEnabled,
              syncEnabled: newPrefs.syncEnabled,
            },
            updated_at: new Date().toISOString(),
          });
      }

      localStorage.setItem(`${STORAGE_PREFIX}prefs_${userId}`, JSON.stringify(newPrefs));
      await refreshShortcuts();
    } catch (error) {
      console.error('Error updating preferences:', error);
    }
  }, [userId, preferences, refreshShortcuts]);

  const voiceShortcut = useCallback(async (command: string): Promise<MenuNode | null> => {
    if (!preferences.voiceEnabled) return null;

    const nodes = await getMenuNodes();
    const lowerCommand = command.toLowerCase();

    const matches = nodes.filter(node => {
      const lowerName = node.name.toLowerCase();
      const keywords = lowerName.split(/\s+/);
      return keywords.some(k => lowerCommand.includes(k) || k.includes(lowerCommand));
    });

    if (matches.length > 0) {
      const bestMatch = matches[0];
      await logEvent(bestMatch.id, 'open', { source: 'voice', command });
      return bestMatch;
    }

    return null;
  }, [preferences.voiceEnabled, logEvent]);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const loadData = async () => {
      setLoading(true);
      try {
        await loadPreferences();
        const [cachedShortcuts, userPins] = await Promise.all([
          getCachedShortcuts(userId),
          loadPins(),
        ]);

        if (cachedShortcuts && !isExpired(cachedShortcuts)) {
          setShortcuts(cachedShortcuts.shortcuts);
        } else {
          const newShortcuts = await computeShortcuts(true);
          setShortcuts(newShortcuts);
        }

        await computeAnalytics();
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [userId]);

  return {
    shortcuts,
    pins,
    togglePin,
    reorderPin,
    logEvent,
    refreshShortcuts,
    loading,
    preferences,
    updatePreferences,
    analytics,
    voiceShortcut,
  };
}

function scoreNode(
  node: MenuNode,
  context: { hour: number; weekday: number; isWeekend: boolean; hangoutsToday: number },
  events: any[],
  preferences: MenuPreferences
): number {
  const nodeEvents = events.filter(e => e.nodeId === node.id);

  const frequency = nodeEvents.length;

  const recency = nodeEvents.length > 0
    ? 1 / Math.max(1, (Date.now() - new Date().getTime()) / (1000 * 60 * 60))
    : 0;

  const completions = nodeEvents.filter(e => e.eventType === 'complete' || e.eventType === 'purchase').length;

  let contextBoost = 0;

  if (preferences.contextScenesEnabled) {
    if (['hangouts', 'conversations'].includes(node.id) && context.hangoutsToday > 0) {
      contextBoost += 0.4;
    }

    if (node.id === 'wallet' && (context.hour >= 20 || context.hour <= 8)) {
      contextBoost += 0.3;
    }

    if (node.group === 'Create' && context.hour >= 18) {
      contextBoost += 0.15;
    }

    if (node.group === 'Discovery' && context.isWeekend) {
      contextBoost += 0.2;
    }

    if (['inbox', 'conversations'].includes(node.id) && context.hour >= 9 && context.hour <= 17) {
      contextBoost += 0.15;
    }
  }

  const saturation = Math.min(0.4, frequency * 0.02);

  const groupOrder = ['Core', 'Create', 'Money', 'Style', 'Community', 'Discovery', 'Settings'];
  const diversityBoost = groupOrder.indexOf(node.group) * 0.02;

  return (
    0.4 * frequency +
    0.4 * recency +
    0.6 * completions +
    contextBoost -
    saturation +
    diversityBoost
  );
}

function explainScore(
  node: MenuNode,
  context: { hour: number; hangoutsToday: number },
  events: any[]
): string {
  const reasons: string[] = [];

  const nodeEvents = events.filter(e => e.nodeId === node.id);
  if (nodeEvents.length > 5) {
    reasons.push('Used frequently');
  }

  if (nodeEvents.length > 0) {
    reasons.push('Recently accessed');
  }

  if (['hangouts', 'conversations'].includes(node.id) && context.hangoutsToday > 0) {
    reasons.push(`${context.hangoutsToday} hangout${context.hangoutsToday > 1 ? 's' : ''} today`);
  }

  if (node.id === 'wallet' && (context.hour >= 20 || context.hour <= 8)) {
    reasons.push('Evening hours');
  }

  if (node.group === 'Create' && context.hour >= 18) {
    reasons.push('Creative hours');
  }

  return reasons.length > 0 ? reasons.join(' • ') : 'Recommended for you';
}

async function getCachedShortcuts(userId: string): Promise<{ shortcuts: SmartShortcut[]; expiresAt: number } | null> {
  try {
    const stored = localStorage.getItem(`${STORAGE_PREFIX}cache_${userId}`);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function isExpired(cache: { expiresAt: number }): boolean {
  return Date.now() > cache.expiresAt;
}

async function cacheShortcuts(userId: string, shortcuts: SmartShortcut[], context: Record<string, any>) {
  try {
    const cache = {
      shortcuts,
      context,
      computedAt: Date.now(),
      expiresAt: Date.now() + 15 * 60 * 1000,
    };
    localStorage.setItem(`${STORAGE_PREFIX}cache_${userId}`, JSON.stringify(cache));
  } catch {}
}

async function getMenuNodes(): Promise<MenuNode[]> {
  return [
    // CORE HUBS
    { id: 'home', name: 'Home Dashboard', iconKey: 'home', route: '/feed', group: 'Core' },
    { id: 'taste-feeds', name: 'Taste Feeds', iconKey: 'sparkles', route: '/feed', group: 'Core' },
    { id: 'feed-fashion', name: 'Fashion & Style', iconKey: 'sparkles', route: '/feed/fashion', group: 'Core' },
    { id: 'feed-travel', name: 'Travel & Experiences', iconKey: 'compass', route: '/feed/travel', group: 'Core' },
    { id: 'feed-food', name: 'Food & Dining', iconKey: 'sparkles', route: '/feed/food', group: 'Core' },
    { id: 'feed-music', name: 'Music & Performance', iconKey: 'music', route: '/feed/music', group: 'Core' },
    { id: 'feed-beauty', name: 'Beauty & Wellness', iconKey: 'heart', route: '/feed/beauty', group: 'Core' },
    { id: 'feed-home', name: 'Home & Interiors', iconKey: 'home', route: '/feed/home', group: 'Core' },
    { id: 'feed-sports', name: 'Sports & Movement', iconKey: 'activity', route: '/feed/sports', group: 'Core' },
    { id: 'feed-culture', name: 'Culture & Entertainment', iconKey: 'star', route: '/feed/culture', group: 'Core' },
    { id: 'feed-tech', name: 'Tech & Innovation', iconKey: 'sparkles', route: '/feed/tech', group: 'Core' },
    { id: 'feed-education', name: 'Education & Ideas', iconKey: 'sparkles', route: '/feed/education', group: 'Core' },
    { id: 'feed-events', name: 'Events & Lifestyle', iconKey: 'calendar', route: '/feed/events', group: 'Core' },
    { id: 'trendmap', name: 'TrendMap Explorer', iconKey: 'compass', route: '/discover', group: 'Discovery' },
    { id: 'my-genres', name: 'My Genres', iconKey: 'palette', route: '/feed/my-genres', group: 'Core' },
    { id: 'notifications', name: 'Daily Notifications', iconKey: 'bell', route: '/notifications', group: 'Core' },
    { id: 'calendar', name: 'Calendar / Hangouts', iconKey: 'calendar', route: '/calendar', group: 'Core' },
    { id: 'messages', name: 'Messages & CONVERSATIONS', iconKey: 'message-square', route: '/conversations', group: 'Core' },
    { id: 'search', name: 'Search', iconKey: 'search', route: '/search', group: 'Discovery' },

    // CREATION & FOLDER SYSTEM
    { id: 'create-highlight', name: 'Create Highlight', iconKey: 'image', route: '/create/highlight', group: 'Create' },
    { id: 'create-folder', name: 'Create Folder', iconKey: 'plus', route: '/create/folder', group: 'Create' },
    { id: 'my-folders', name: 'My Folders', iconKey: 'layers', route: '/folders', group: 'Create' },
    { id: 'drafts', name: 'Drafts', iconKey: 'layers', route: '/folders/drafts', group: 'Create' },
    { id: 'published', name: 'Published', iconKey: 'layers', route: '/folders/published', group: 'Create' },
    { id: 'evergreen', name: 'Evergreen', iconKey: 'layers', route: '/folders/evergreen', group: 'Create' },
    { id: 'clone-tree', name: 'Clone Tree View', iconKey: 'layers', route: '/clone-tree', group: 'Create' },
    { id: 'visual-ancestry', name: 'Visual Ancestry', iconKey: 'layers', route: '/clone-tree/ancestry', group: 'Create' },
    { id: 'remix-lineage', name: 'Remix Lineage', iconKey: 'layers', route: '/clone-tree/lineage', group: 'Create' },
    { id: 'memory-replay', name: 'Memory Replay', iconKey: 'clock', route: '/loop/replay', group: 'Create' },
    { id: 'folder-licensing', name: 'Folder Licensing Dashboard', iconKey: 'wallet', route: '/licensing/folders', group: 'Create' },
    { id: 'smart-folder-contract', name: 'Smart Folder Contract Manager', iconKey: 'wallet', route: '/licensing/contracts', group: 'Create' },

    // MONETIZATION & COMMERCE
    { id: 'wallet', name: 'Wallet', iconKey: 'wallet', route: '/wallet', group: 'Money' },
    { id: 'culture-tokens', name: 'Culture Tokens Tracker', iconKey: 'wallet', route: '/wallet/tokens', group: 'Money' },
    { id: 'commerce-catalogue', name: 'Commerce Catalogue', iconKey: 'shopping-bag', route: '/commerce', group: 'Money' },
    { id: 'clone-capsule', name: 'Clone Capsule', iconKey: 'shopping-bag', route: '/commerce/clone-capsule', group: 'Money' },
    { id: 'licensing-market', name: 'Licensing Marketplace', iconKey: 'wallet', route: '/marketplace', group: 'Money' },
    { id: 'brand-partnerships', name: 'Brand Partnerships', iconKey: 'store', route: '/partnerships', group: 'Money' },
    { id: 'affiliate-shopping', name: 'Affiliate Shopping', iconKey: 'shopping-bag', route: '/commerce/affiliate', group: 'Money' },
    { id: 'resale', name: 'Resale & Ownership', iconKey: 'shopping-bag', route: '/commerce/resale', group: 'Money' },
    { id: 'earnings-dashboard', name: 'Earnings Dashboard', iconKey: 'wallet', route: '/earnings', group: 'Money' },
    { id: 'monetization-summary', name: 'Monetization Summary', iconKey: 'wallet', route: '/earnings/summary', group: 'Money' },

    // STYLE & PERSONAL IDENTITY
    { id: 'wardrobe', name: 'Wardrobe AI', iconKey: 'palette', route: '/wardrobe', group: 'Style' },
    { id: 'wardrobe-closet', name: 'Closet Overview', iconKey: 'palette', route: '/wardrobe/closet', group: 'Style' },
    { id: 'outfit-matching', name: 'Outfit Matching', iconKey: 'palette', route: '/wardrobe/outfits', group: 'Style' },
    { id: 'wardrobe-recommendations', name: 'Smart Recommendations', iconKey: 'sparkles', route: '/wardrobe/recommendations', group: 'Style' },
    { id: 'style-nodes', name: 'Style Node Registry', iconKey: 'sparkles', route: '/style-nodes', group: 'Style' },
    { id: 'owned-style-nodes', name: 'Owned Style Nodes', iconKey: 'sparkles', route: '/style-nodes/owned', group: 'Style' },
    { id: 'lookbook-builder', name: 'Lookbook Builder', iconKey: 'image', route: '/lookbook', group: 'Style' },
    { id: 'style-dispute', name: 'Dispute & Licensing', iconKey: 'shield', route: '/style-nodes/dispute', group: 'Style' },
    { id: 'fit-assist', name: 'Fit Assist', iconKey: 'palette', route: '/fit-assist', group: 'Style' },
    { id: 'face-pin-privacy', name: 'Face Pin Privacy & Royalty', iconKey: 'shield', route: '/privacy/face-pin', group: 'Style' },

    // PERSONALIZATION SYSTEMS
    { id: 'taste-ai', name: 'Taste AI', iconKey: 'brain', route: '/taste-ai', group: 'Core' },
    { id: 'taste-lab', name: 'Taste Lab', iconKey: 'sparkles', route: '/taste-lab', group: 'Core' },
    { id: 'taste-profile', name: 'Taste Profile Settings', iconKey: 'sparkles', route: '/taste-lab/profile', group: 'Core' },
    { id: 'taste-feedback', name: 'Taste Feedback Loop', iconKey: 'sparkles', route: '/taste-lab/feedback', group: 'Core' },
    { id: 'peer-review-trust', name: 'Peer Review Trust Graph', iconKey: 'shield', route: '/peer-review/trust', group: 'Community' },
    { id: 'looprank', name: 'LOOPRank Dashboard', iconKey: 'award', route: '/looprank', group: 'Core' },
    { id: 'looprank-scoring', name: 'Scoring Logic', iconKey: 'award', route: '/looprank/scoring', group: 'Core' },
    { id: 'licensing-tiers', name: 'Licensing Tiers', iconKey: 'wallet', route: '/licensing/tiers', group: 'Money' },
    { id: 'tastegraph-engine', name: 'TasteGraph Engine', iconKey: 'brain', route: '/tastegraph', group: 'Core' },
    { id: 'taste-api-licensing', name: 'TASTE API Licensing', iconKey: 'wallet', route: '/api/licensing', group: 'Money' },

    // COMMUNITY & INTERACTION
    { id: 'conversations', name: 'CONVERSATIONS', iconKey: 'message-square', route: '/conversations', group: 'Community' },
    { id: 'cliques', name: 'Cliques / Clique+', iconKey: 'heart', route: '/cliques', group: 'Community' },
    { id: 'peer-reviews', name: 'Peer Reviews', iconKey: 'star', route: '/peer-reviews', group: 'Community' },
    { id: 'hangouts', name: 'Hangouts', iconKey: 'calendar', route: '/hangouts', group: 'Community' },
    { id: 'hangouts-upcoming', name: 'Upcoming Events', iconKey: 'calendar', route: '/hangouts/upcoming', group: 'Community' },
    { id: 'create-hangout', name: 'Create Hangout', iconKey: 'plus', route: '/hangouts/create', group: 'Community' },
    { id: 'post-hangout-monetization', name: 'Post-Hangout Monetization', iconKey: 'wallet', route: '/hangouts/monetize', group: 'Community' },
    { id: 'catchup', name: 'CatchUp', iconKey: 'clock', route: '/catchup', group: 'Community' },
    { id: 'reconnect-peers', name: 'Reconnect with Peers', iconKey: 'heart', route: '/catchup/reconnect', group: 'Community' },
    { id: 'intent-tabs', name: 'Intent Tabs', iconKey: 'heart', route: '/catchup/intent', group: 'Community' },

    // DISCOVERY & CULTURAL MEMORY
    { id: 'trendmap-explorer', name: 'TrendMap Explorer', iconKey: 'compass', route: '/trendmap', group: 'Discovery' },
    { id: 'city-explorer', name: 'City / Region Explorer', iconKey: 'compass', route: '/trendmap/cities', group: 'Discovery' },
    { id: 'cultural-snapshots', name: 'Live Cultural Snapshots', iconKey: 'camera', route: '/trendmap/snapshots', group: 'Discovery' },
    { id: 'trending-style-nodes', name: 'Trending Style Nodes', iconKey: 'trending-up', route: '/trendmap/style-nodes', group: 'Discovery' },
    { id: 'loop-memory-graph', name: 'LOOP Memory Graph', iconKey: 'brain', route: '/loop', group: 'Discovery' },
    { id: 'clone-ancestry-view', name: 'Clone Ancestry View', iconKey: 'layers', route: '/loop/ancestry', group: 'Discovery' },
    { id: 'loop-memory-replay', name: 'Memory Replay', iconKey: 'clock', route: '/loop/replay', group: 'Discovery' },
    { id: 'memory-licensing', name: 'Memory Licensing', iconKey: 'wallet', route: '/loop/licensing', group: 'Discovery' },
    { id: 'suggested-licensing', name: 'Suggested Licensing', iconKey: 'sparkles', route: '/loop/licensing/suggested', group: 'Discovery' },
    { id: 'clone-commerce-tracker', name: 'Clone Commerce Tracker', iconKey: 'shopping-bag', route: '/commerce/tracker', group: 'Discovery' },
    { id: 'cultural-overlay', name: 'Cultural Overlay View', iconKey: 'layers', route: '/trendmap/overlay', group: 'Discovery' },

    // BRAND & B2B TOOLS
    { id: 'brand-portal', name: 'Brand Portal', iconKey: 'store', route: '/brand', group: 'Settings' },
    { id: 'campaign-manager', name: 'Campaign Manager', iconKey: 'trending-up', route: '/brand/campaigns', group: 'Settings' },
    { id: 'handle-verification', name: 'Handle & IP Verification', iconKey: 'shield', route: '/brand/verification', group: 'Settings' },
    { id: 'product-onboarding', name: 'Product Onboarding', iconKey: 'plus', route: '/brand/products', group: 'Settings' },
    { id: 'brand-insights', name: 'Insights Dashboard', iconKey: 'bar-chart', route: '/brand/insights', group: 'Settings' },
    { id: 'b2b-trend-dashboard', name: 'B2B Trend Dashboard', iconKey: 'trending-up', route: '/brand/trends', group: 'Settings' },
    { id: 'clone-roi', name: 'Clone ROI', iconKey: 'wallet', route: '/brand/roi', group: 'Settings' },
    { id: 'trend-velocity', name: 'Trend Velocity', iconKey: 'trending-up', route: '/brand/velocity', group: 'Settings' },
    { id: 'geo-performance', name: 'Geo Performance', iconKey: 'compass', route: '/brand/geo', group: 'Settings' },
    { id: 'ad-platform', name: 'Ad Platform Dashboard', iconKey: 'trending-up', route: '/brand/ads', group: 'Settings' },
    { id: 'tqi-impressions', name: 'Taste-Qualified Impressions', iconKey: 'trending-up', route: '/brand/ads/tqi', group: 'Settings' },
    { id: 'ad-personalization', name: 'Ad Personalization', iconKey: 'sparkles', route: '/brand/ads/personalization', group: 'Settings' },
    { id: 'peer-influence-metrics', name: 'Peer Influence Metrics', iconKey: 'users', route: '/brand/peer-influence', group: 'Settings' },
    { id: 'multi-storefront', name: 'Multi-Storefront Manager', iconKey: 'store', route: '/storefronts', group: 'Settings' },

    // SETTINGS & SYSTEM
    { id: 'profile', name: 'Profile & Skin', iconKey: 'user', route: '/profile', group: 'Settings' },
    { id: 'notifications-prefs', name: 'Notifications & Preferences', iconKey: 'bell', route: '/settings/notifications', group: 'Settings' },
    { id: 'privacy-security', name: 'Privacy & Security', iconKey: 'shield', route: '/settings/privacy', group: 'Settings' },
    { id: 'location-timezone', name: 'Location / Timezone', iconKey: 'map-pin', route: '/settings/location', group: 'Settings' },
    { id: 'language-localization', name: 'Language & Localization', iconKey: 'globe', route: '/settings/language', group: 'Settings' },
    { id: 'support', name: 'Support / Help Center', iconKey: 'help-circle', route: '/support', group: 'Settings' },
    { id: 'legal', name: 'Legal / Terms', iconKey: 'file-text', route: '/legal', group: 'Settings' },
    { id: 'about', name: 'About FinePOSEY', iconKey: 'info', route: '/about', group: 'Settings' },
    { id: 'settings', name: 'Settings', iconKey: 'settings', route: '/settings', group: 'Settings' },
  ];
}
