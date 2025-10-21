import { useState, useEffect, useCallback } from 'react';

export interface MenuNode {
  id: string;
  name: string;
  iconKey: string;
  route: string;
  group: 'Core' | 'Create' | 'Money' | 'Style' | 'Community' | 'Discovery' | 'Settings';
  metadata?: Record<string, any>;
}

export interface MenuEvent {
  id: string;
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
  createdAt: string;
}

export interface SmartShortcut extends MenuNode {
  score: number;
  reason: string;
  isPinned: boolean;
}

interface UseSmartMenuReturn {
  shortcuts: SmartShortcut[];
  pins: string[];
  togglePin: (nodeId: string) => Promise<void>;
  logEvent: (nodeId: string, eventType: MenuEvent['eventType'], context?: Record<string, any>) => Promise<void>;
  refreshShortcuts: () => Promise<void>;
  loading: boolean;
  preferences: MenuPreferences;
  updatePreferences: (prefs: Partial<MenuPreferences>) => Promise<void>;
}

export interface MenuPreferences {
  learningEnabled: boolean;
  explorationRate: number;
  accessibilityMode: boolean;
  contextScenesEnabled: boolean;
}

export function useSmartMenu(userId: string | null): UseSmartMenuReturn {
  const [shortcuts, setShortcuts] = useState<SmartShortcut[]>([]);
  const [pins, setPins] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [preferences, setPreferences] = useState<MenuPreferences>({
    learningEnabled: true,
    explorationRate: 0.10,
    accessibilityMode: false,
    contextScenesEnabled: true,
  });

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

    const recentEvents = getRecentEvents(userId);
    const userPins = getPins(userId);
    const nodes = await getMenuNodes();

    const scored = nodes.map(node => {
      const score = scoreNode(node, context, recentEvents, preferences);
      const reason = explainScore(node, context, recentEvents);
      const isPinned = userPins.includes(node.id);

      return {
        ...node,
        score: isPinned ? 1000 + score : score,
        reason,
        isPinned,
      };
    });

    scored.sort((a, b) => b.score - a.score);

    const exploration = preferences.learningEnabled && Math.random() < preferences.explorationRate;
    let result = scored.slice(0, 6);

    if (exploration) {
      const unexplored = scored.filter(n =>
        !userPins.includes(n.id) &&
        !recentEvents.some(e => e.nodeId === n.id)
      );
      if (unexplored.length > 0) {
        result[5] = unexplored[Math.floor(Math.random() * Math.min(10, unexplored.length))];
      }
    }

    cacheShortcuts(userId, result, context);
    return result;
  }, [userId, preferences]);

  const refreshShortcuts = useCallback(async () => {
    setLoading(true);
    try {
      const newShortcuts = await computeShortcuts(true);
      setShortcuts(newShortcuts);
    } finally {
      setLoading(false);
    }
  }, [computeShortcuts]);

  const togglePin = useCallback(async (nodeId: string) => {
    if (!userId) return;

    const currentPins = getPins(userId);
    const newPins = currentPins.includes(nodeId)
      ? currentPins.filter(id => id !== nodeId)
      : [...currentPins, nodeId];

    savePins(userId, newPins);
    setPins(newPins);
    await refreshShortcuts();
  }, [userId, refreshShortcuts]);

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

    saveEvent(event);

    if (eventType === 'open') {
      await refreshShortcuts();
    }
  }, [userId, refreshShortcuts]);

  const updatePreferences = useCallback(async (prefs: Partial<MenuPreferences>) => {
    if (!userId) return;

    const newPrefs = { ...preferences, ...prefs };
    setPreferences(newPrefs);
    savePreferences(userId, newPrefs);
    await refreshShortcuts();
  }, [userId, preferences, refreshShortcuts]);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const loadData = async () => {
      setLoading(true);
      try {
        const [cachedShortcuts, userPins, userPrefs] = await Promise.all([
          getCachedShortcuts(userId),
          Promise.resolve(getPins(userId)),
          Promise.resolve(getPreferences(userId)),
        ]);

        setPins(userPins);
        setPreferences(userPrefs);

        if (cachedShortcuts && !isExpired(cachedShortcuts)) {
          setShortcuts(cachedShortcuts.shortcuts);
        } else {
          const newShortcuts = await computeShortcuts(true);
          setShortcuts(newShortcuts);
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [userId, computeShortcuts]);

  return {
    shortcuts,
    pins,
    togglePin,
    logEvent,
    refreshShortcuts,
    loading,
    preferences,
    updatePreferences,
  };
}

function scoreNode(
  node: MenuNode,
  context: { hour: number; weekday: number; isWeekend: boolean; hangoutsToday: number },
  events: Omit<MenuEvent, 'id' | 'createdAt'>[],
  preferences: MenuPreferences
): number {
  const nodeEvents = events.filter(e => e.nodeId === node.id);

  const frequency = nodeEvents.length;

  const recency = nodeEvents.length > 0
    ? 1 / Math.max(1, (Date.now() - new Date(nodeEvents[nodeEvents.length - 1].context.hour || 0).getTime()) / (1000 * 60 * 60))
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
  events: Omit<MenuEvent, 'id' | 'createdAt'>[]
): string {
  const reasons: string[] = [];

  const nodeEvents = events.filter(e => e.nodeId === node.id);
  if (nodeEvents.length > 5) {
    reasons.push('Used frequently');
  }

  if (nodeEvents.length > 0) {
    const lastUsed = nodeEvents[nodeEvents.length - 1];
    const hoursSince = (Date.now() - new Date(lastUsed.context.hour || 0).getTime()) / (1000 * 60 * 60);
    if (hoursSince < 2) {
      reasons.push('Recently accessed');
    }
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

const STORAGE_PREFIX = 'fp_smart_menu_';

function getRecentEvents(userId: string): Omit<MenuEvent, 'id' | 'createdAt'>[] {
  try {
    const stored = localStorage.getItem(`${STORAGE_PREFIX}events_${userId}`);
    return stored ? JSON.parse(stored).slice(-500) : [];
  } catch {
    return [];
  }
}

function saveEvent(event: Omit<MenuEvent, 'id' | 'createdAt'>) {
  try {
    const events = getRecentEvents(event.userId);
    const updated = [...events, event].slice(-500);
    localStorage.setItem(`${STORAGE_PREFIX}events_${event.userId}`, JSON.stringify(updated));
  } catch {}
}

function getPins(userId: string): string[] {
  try {
    const stored = localStorage.getItem(`${STORAGE_PREFIX}pins_${userId}`);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function savePins(userId: string, pins: string[]) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}pins_${userId}`, JSON.stringify(pins));
  } catch {}
}

function getPreferences(userId: string): MenuPreferences {
  try {
    const stored = localStorage.getItem(`${STORAGE_PREFIX}prefs_${userId}`);
    return stored ? JSON.parse(stored) : {
      learningEnabled: true,
      explorationRate: 0.10,
      accessibilityMode: false,
      contextScenesEnabled: true,
    };
  } catch {
    return {
      learningEnabled: true,
      explorationRate: 0.10,
      accessibilityMode: false,
      contextScenesEnabled: true,
    };
  }
}

function savePreferences(userId: string, prefs: MenuPreferences) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}prefs_${userId}`, JSON.stringify(prefs));
  } catch {}
}

function cacheShortcuts(userId: string, shortcuts: SmartShortcut[], context: Record<string, any>) {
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

async function getMenuNodes(): Promise<MenuNode[]> {
  return [
    { id: 'home', name: 'Home Dashboard', iconKey: 'home', route: '/feed', group: 'Core' },
    { id: 'search', name: 'Search', iconKey: 'search', route: '/search', group: 'Discovery' },
    { id: 'inbox', name: 'Messenger / Inbox', iconKey: 'message-square', route: '/feed', group: 'Core' },
    { id: 'trendmap', name: 'TrendMap Explorer', iconKey: 'compass', route: '/discover', group: 'Discovery' },
    { id: 'create-highlight', name: 'Create Highlight', iconKey: 'image', route: '/feed', group: 'Create' },
    { id: 'create-folder', name: 'Create Folder', iconKey: 'plus', route: '/feed', group: 'Create' },
    { id: 'my-folders', name: 'My Folders', iconKey: 'layers', route: '/feed', group: 'Create' },
    { id: 'taste-lab', name: 'Taste Lab', iconKey: 'sparkles', route: '/taste-lab', group: 'Style' },
    { id: 'wallet', name: 'Wallet', iconKey: 'wallet', route: '/profile', group: 'Money' },
    { id: 'licensing-market', name: 'Licensing Marketplace', iconKey: 'wallet', route: '/marketplace', group: 'Money' },
    { id: 'clone-capsule', name: 'Clone Capsule', iconKey: 'shopping-bag', route: '/marketplace', group: 'Money' },
    { id: 'storefronts', name: 'My Storefronts', iconKey: 'store', route: '/storefronts', group: 'Money' },
    { id: 'wardrobe', name: 'Wardrobe AI', iconKey: 'palette', route: '/feed', group: 'Style' },
    { id: 'style-nodes', name: 'Style Nodes', iconKey: 'sparkles', route: '/feed', group: 'Style' },
    { id: 'cliques', name: 'Cliques / Clique+', iconKey: 'heart', route: '/feed', group: 'Community' },
    { id: 'hangouts', name: 'Hangouts', iconKey: 'calendar', route: '/feed', group: 'Community' },
    { id: 'conversations', name: 'Conversations', iconKey: 'message-square', route: '/feed', group: 'Community' },
    { id: 'loop-dashboard', name: 'LOOP Dashboard', iconKey: 'brain', route: '/loop', group: 'Core' },
    { id: 'looprank', name: 'LOOPRank™', iconKey: 'award', route: '/looprank', group: 'Core' },
    { id: 'memory-palace', name: 'Memory Palace', iconKey: 'clock', route: '/pov-memory-palace', group: 'Core' },
    { id: 'live-audio', name: 'Live & Audio', iconKey: 'music', route: '/feed', group: 'Community' },
    { id: 'replays', name: 'Replays', iconKey: 'timer', route: '/feed', group: 'Discovery' },
    { id: 'settings', name: 'Settings', iconKey: 'settings', route: '/settings', group: 'Settings' },
    { id: 'profile', name: 'My Profile', iconKey: 'user', route: '/profile', group: 'Settings' },
  ];
}
