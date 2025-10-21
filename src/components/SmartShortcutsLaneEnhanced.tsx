import { motion, AnimatePresence, Reorder } from 'framer-motion';
import {
  Star,
  Pin,
  Info,
  Sparkles,
  RefreshCw,
  Brain,
  Mic,
  BarChart3,
  GripVertical,
  Cloud,
  CloudOff,
} from 'lucide-react';
import { useSmartMenuEnhanced, SmartShortcut } from '../hooks/useSmartMenuEnhanced';
import { useCollaborativeFiltering } from '../hooks/useCollaborativeFiltering';
import { SmartMenuAnalyticsDashboard } from './SmartMenuAnalyticsDashboard';
import { useState, useRef } from 'react';

// Placeholder UI components
const Badge = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${className || ''}`}>{children}</span>
);

const Button = ({ children, variant, className, disabled, ...props }: any) => (
  <button
    {...props}
    disabled={disabled}
    className={`px-3 py-1.5 rounded-lg font-medium transition-all ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'} ${className || ''}`}
  >
    {children}
  </button>
);

interface SmartShortcutsLaneEnhancedProps {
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

export function SmartShortcutsLaneEnhanced({
  userId,
  onNavigate,
  skinClasses,
  beep,
  haptic,
}: SmartShortcutsLaneEnhancedProps) {
  const {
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
  } = useSmartMenuEnhanced(userId);

  const { similarUsers, recommendations } = useCollaborativeFiltering(
    userId,
    [], // Events will be loaded from hook
    pins
  );

  const [showExplain, setShowExplain] = useState<string | null>(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceCommand, setVoiceCommand] = useState('');
  const recRef = useRef<any>(null);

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

  const handleVoiceStart = () => {
    beep(700, 0.05);
    haptic([8, 2, 8]);
    setIsListening(true);
    setVoiceCommand('');

    try {
      const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SR) {
        const rec = new SR();
        rec.lang = 'en-US';
        rec.interimResults = true;
        rec.onresult = (e: any) => {
          const last = e.results[e.results.length - 1];
          const text = last[0].transcript;
          setVoiceCommand(text);
          if (last.isFinal) {
            handleVoiceCommand(text);
          }
        };
        rec.onend = () => setIsListening(false);
        recRef.current = rec;
        rec.start();
      } else {
        setTimeout(() => setIsListening(false), 800);
      }
    } catch {
      setTimeout(() => setIsListening(false), 600);
    }
  };

  const handleVoiceCommand = async (command: string) => {
    const node = await voiceShortcut(command);
    if (node) {
      beep(800, 0.06);
      haptic([10]);
      onNavigate(node.route);
    } else {
      beep(300, 0.1);
    }
    setIsListening(false);
    setVoiceCommand('');
  };

  const handleToggleSync = async () => {
    beep(550, 0.04);
    await updatePreferences({ syncEnabled: !preferences.syncEnabled });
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
          <Badge className={`${skinClasses.badge} text-xs`}>
            AI Learning {preferences.syncEnabled && '• Cloud'}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          {preferences.voiceEnabled && (
            <Button
              variant="secondary"
              className={`${skinClasses.button} h-8 px-3 text-xs relative`}
              onClick={handleVoiceStart}
              disabled={isListening}
            >
              <Mic className={`h-3 w-3 mr-1 ${isListening ? 'animate-pulse' : ''}`} />
              Voice
              {isListening && (
                <motion.span
                  initial={{ scale: 0.9, opacity: 0.6 }}
                  animate={{ scale: 1.1, opacity: 0.15 }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-lg bg-red-500"
                />
              )}
            </Button>
          )}
          <Button
            variant="secondary"
            className={`${skinClasses.button} h-8 px-3 text-xs`}
            onClick={() => setShowAnalytics(!showAnalytics)}
          >
            <BarChart3 className="h-3 w-3 mr-1" />
            Stats
          </Button>
          <Button
            variant="secondary"
            className={`${skinClasses.button} h-8 px-3 text-xs`}
            onClick={handleToggleSync}
          >
            {preferences.syncEnabled ? (
              <Cloud className="h-3 w-3" />
            ) : (
              <CloudOff className="h-3 w-3" />
            )}
          </Button>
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
      </div>

      {isListening && voiceCommand && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-3 p-3 rounded-xl ${skinClasses.card} text-sm`}
        >
          <div className="flex items-center gap-2">
            <Mic className="h-4 w-4 animate-pulse text-red-500" />
            <span className="opacity-80">Listening:</span>
            <span className="font-medium">{voiceCommand}</span>
          </div>
        </motion.div>
      )}

      {showAnalytics && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className={`mb-4 p-4 rounded-2xl ${skinClasses.card}`}
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <div className="text-2xl font-bold">{analytics.totalEvents}</div>
              <div className="text-xs opacity-70">Total Events</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{analytics.conversionRate.toFixed(1)}%</div>
              <div className="text-xs opacity-70">Conversion Rate</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{analytics.mostUsed.length}</div>
              <div className="text-xs opacity-70">Tracked Items</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{pins.length}</div>
              <div className="text-xs opacity-70">Pinned Shortcuts</div>
            </div>
          </div>
          {analytics.mostUsed.length > 0 && (
            <div className="mt-4">
              <div className="text-sm font-medium mb-2">Most Used</div>
              <div className="space-y-1">
                {analytics.mostUsed.slice(0, 5).map((item, idx) => (
                  <div key={item.nodeId} className="flex items-center justify-between text-xs">
                    <span className="opacity-80">
                      {idx + 1}. {shortcuts.find(s => s.id === item.nodeId)?.name || item.nodeId}
                    </span>
                    <span className="font-medium">{item.count}x</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {pins.length > 0 && (
        <div className="flex items-center gap-2 mb-3 text-xs opacity-70">
          <Pin className="h-3 w-3" />
          <span>{pins.length} pinned shortcut{pins.length > 1 ? 's' : ''}</span>
          <span className="opacity-50">• Drag to reorder</span>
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
                    <div className="flex items-center gap-2">
                      {shortcut.isPinned && (
                        <GripVertical className="h-3 w-3 opacity-40 cursor-grab" />
                      )}
                      <div className={`${skinClasses.iconWrap} relative`}>
                        <IconComponent />
                        {shortcut.isPinned && (
                          <Pin className="h-3 w-3 absolute -top-1 -right-1 text-yellow-400 fill-yellow-400" />
                        )}
                      </div>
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
                  <div className="flex items-center gap-2">
                    {shortcut.isPinned && (
                      <Badge className={`${skinClasses.badge} text-[10px] py-0 px-1`}>Pinned</Badge>
                    )}
                    {shortcut.usageCount && shortcut.usageCount > 0 && (
                      <span className="text-[10px] opacity-50">{shortcut.usageCount}x</span>
                    )}
                  </div>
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
                      {shortcut.usageCount && (
                        <div className="mt-2 text-[10px] opacity-60">
                          Used {shortcut.usageCount} time{shortcut.usageCount > 1 ? 's' : ''}
                        </div>
                      )}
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
        <span>
          Shortcuts adapt to your behavior, time, and context
          {preferences.syncEnabled && ' • Synced across devices'}
        </span>
      </div>

      <AnimatePresence>
        {showAnalytics && (
          <SmartMenuAnalyticsDashboard
            analytics={analytics}
            pins={pins}
            shortcuts={shortcuts}
            similarUsers={similarUsers}
            recommendations={recommendations}
            skinClasses={skinClasses}
            onClose={() => setShowAnalytics(false)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
