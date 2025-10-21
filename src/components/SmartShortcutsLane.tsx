import { motion } from 'framer-motion';
import {
  Star,
  Pin,
  Info,
  Sparkles,
  RefreshCw,
  Brain,
} from 'lucide-react';
import { useSmartMenu, SmartShortcut } from '../hooks/useSmartMenu';
import { useState } from 'react';

interface SmartShortcutsLaneProps {
  userId: string | null;
  onNavigate: (route: string) => void;
  skinClasses: Record<string, string>;
  beep: (freq: number, dur: number) => void;
  haptic: (pattern: number | number[]) => void;
}

const iconMap: Record<string, any> = {
  home: () => <div className="h-5 w-5">🏠</div>,
  search: () => <div className="h-5 w-5">🔍</div>,
  'message-square': () => <div className="h-5 w-5">💬</div>,
  compass: () => <div className="h-5 w-5">🧭</div>,
  image: () => <div className="h-5 w-5">🖼️</div>,
  plus: () => <div className="h-5 w-5">➕</div>,
  layers: () => <div className="h-5 w-5">📚</div>,
  sparkles: () => <div className="h-5 w-5">✨</div>,
  wallet: () => <div className="h-5 w-5">💰</div>,
  'shopping-bag': () => <div className="h-5 w-5">🛍️</div>,
  store: () => <div className="h-5 w-5">🏪</div>,
  palette: () => <div className="h-5 w-5">🎨</div>,
  heart: () => <div className="h-5 w-5">❤️</div>,
  calendar: () => <div className="h-5 w-5">📅</div>,
  brain: () => <div className="h-5 w-5">🧠</div>,
  award: () => <div className="h-5 w-5">🏆</div>,
  clock: () => <div className="h-5 w-5">🕐</div>,
  music: () => <div className="h-5 w-5">🎵</div>,
  timer: () => <div className="h-5 w-5">⏱️</div>,
  settings: () => <div className="h-5 w-5">⚙️</div>,
  user: () => <div className="h-5 w-5">👤</div>,
};

export function SmartShortcutsLane({
  userId,
  onNavigate,
  skinClasses,
  beep,
  haptic,
}: SmartShortcutsLaneProps) {
  const { shortcuts, pins, togglePin, logEvent, refreshShortcuts, loading } = useSmartMenu(userId);
  const [showExplain, setShowExplain] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleNavigate = async (shortcut: SmartShortcut) => {
    beep(500, 0.035);
    haptic([3]);
    await logEvent(shortcut.id, 'open');
    onNavigate(shortcut.route);
  };

  const handleTogglePin = async (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    beep(600, 0.04);
    haptic([6]);
    await togglePin(nodeId);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    beep(520, 0.045);
    haptic([4]);
    await refreshShortcuts();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const handleExplain = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    beep(450, 0.03);
    setShowExplain(showExplain === nodeId ? null : nodeId);
  };

  if (loading || !shortcuts.length) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-3">
          <Brain className="h-5 w-5 animate-pulse" />
          <h3 className="text-lg font-semibold">Smart Shortcuts</h3>
          <Badge className={`${skinClasses.badge} text-xs`}>AI Learning</Badge>
        </div>
        <div className={`p-8 rounded-2xl ${skinClasses.card} text-center`}>
          <Sparkles className="h-8 w-8 mx-auto mb-2 animate-pulse" />
          <p className="text-sm opacity-80">Building your personalized shortcuts...</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="mb-8"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          <h3 className="text-lg font-semibold">Smart Shortcuts</h3>
          <Badge className={`${skinClasses.badge} text-xs`}>AI Learning</Badge>
        </div>
        <Button
          variant="secondary"
          className={`${skinClasses.button} h-8 px-3 text-xs`}
          onClick={handleRefresh}
          disabled={isRefreshing}
        >
          <RefreshCw className={`h-3 w-3 mr-1 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {pins.length > 0 && (
        <div className="flex items-center gap-2 mb-3 text-xs opacity-70">
          <Pin className="h-3 w-3" />
          <span>{pins.length} pinned shortcut{pins.length > 1 ? 's' : ''}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {shortcuts.map((shortcut, idx) => {
          const IconComponent = iconMap[shortcut.iconKey] || (() => <Sparkles className="h-5 w-5" />);
          const isExplaining = showExplain === shortcut.id;

          return (
            <motion.div
              key={shortcut.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="relative"
            >
              <motion.button
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className={`group relative overflow-hidden rounded-2xl border p-4 text-left w-full ${skinClasses.tile}`}
                onClick={() => handleNavigate(shortcut)}
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className={`${skinClasses.iconWrap} relative`}>
                      <IconComponent />
                      {shortcut.isPinned && (
                        <Pin className="h-3 w-3 absolute -top-1 -right-1 text-yellow-400 fill-yellow-400" />
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-white/10"
                        onClick={(e) => handleExplain(e, shortcut.id)}
                      >
                        <Info className="h-3 w-3" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={`transition-opacity p-1 rounded-lg hover:bg-white/10 ${shortcut.isPinned ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                        onClick={(e) => handleTogglePin(e, shortcut.id)}
                      >
                        <Pin className={`h-3 w-3 ${shortcut.isPinned ? 'text-yellow-400 fill-yellow-400' : ''}`} />
                      </motion.button>
                    </div>
                  </div>
                  <div className="font-medium text-sm">{shortcut.name}</div>
                  {shortcut.isPinned && (
                    <Badge className={`${skinClasses.badge} text-[10px] py-0 px-1`}>Pinned</Badge>
                  )}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent"
                />
              </motion.button>

              {isExplaining && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className={`absolute z-10 top-full mt-2 left-0 right-0 p-3 rounded-xl ${skinClasses.card} text-xs shadow-lg`}
                >
                  <div className="flex items-start gap-2">
                    <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold mb-1">Why this shortcut?</div>
                      <div className="opacity-80">{shortcut.reason}</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs opacity-60">
        <Sparkles className="h-3 w-3" />
        <span>Shortcuts adapt to your behavior, time, and context</span>
      </div>
    </motion.div>
  );
}
