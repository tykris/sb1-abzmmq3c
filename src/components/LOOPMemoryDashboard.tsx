import { useState } from 'react';
import { Brain, Clock, Users, MapPin, MessageSquare, User, ShoppingBag, Sparkles, TrendingUp, Calendar, Search, Filter, BarChart3, Network } from 'lucide-react';
import { useLOOPMemory } from '../hooks/useLOOPMemory';
import { LOOPSignalType } from '../types/loop';

const signalTypeConfig = {
  folder_memory: {
    icon: ShoppingBag,
    label: 'Folder Memory',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700',
    description: 'Every folder you\'ve created, viewed, or cloned',
  },
  human_interaction: {
    icon: Users,
    label: 'Human Interactions',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-700',
    description: 'Conversations, recommendations, and collaborations',
  },
  location_context: {
    icon: MapPin,
    label: 'Location & Events',
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
    textColor: 'text-green-700',
    description: 'Where you were, when, and with whom',
  },
  comment_thread: {
    icon: MessageSquare,
    label: 'Comment Threads',
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-700',
    description: 'Your takes, replies, and conversations',
  },
  face_pin_moment: {
    icon: User,
    label: 'Face Pin™ Moments',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700',
    description: 'All content you appear in',
  },
  clone_history: {
    icon: TrendingUp,
    label: 'Clone History',
    color: 'from-cyan-500 to-cyan-600',
    bgColor: 'bg-cyan-50',
    textColor: 'text-cyan-700',
    description: 'What you\'ve cloned, bought, sold, or remixed',
  },
  taste_identity: {
    icon: Sparkles,
    label: 'TasteGraph™ Identity',
    color: 'from-yellow-500 to-yellow-600',
    bgColor: 'bg-yellow-50',
    textColor: 'text-yellow-700',
    description: 'Persistent taste signals across categories',
  },
  cultural_footprint: {
    icon: Network,
    label: 'Cultural Footprint',
    color: 'from-red-500 to-red-600',
    bgColor: 'bg-red-50',
    textColor: 'text-red-700',
    description: 'Style nodes, trends, and creators you\'ve supported',
  },
};

export default function LOOPMemoryDashboard() {
  const [selectedSignalType, setSelectedSignalType] = useState<LOOPSignalType | 'all'>('all');
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');
  const [searchQuery, setSearchQuery] = useState('');

  const { memoryTimeline, isLoading } = useLOOPMemory('current_user_id');

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full animate-pulse mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your memory graph...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-600 to-blue-600 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <Brain className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">LOOP™</h1>
            <p className="text-white/90">The Memory Graph That Powers Human Connection</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4" />
              <p className="text-sm opacity-90">Total Signals</p>
            </div>
            <p className="text-2xl font-bold">{memoryTimeline?.totalSignals || 0}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4" />
              <p className="text-sm opacity-90">Active Days</p>
            </div>
            <p className="text-2xl font-bold">68</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Network className="w-4 h-4" />
              <p className="text-sm opacity-90">Connections</p>
            </div>
            <p className="text-2xl font-bold">247</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4" />
              <p className="text-sm opacity-90">Cultural Impact</p>
            </div>
            <p className="text-2xl font-bold">892</p>
          </div>
        </div>
      </div>

      {/* What is LOOP™ */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">🧭 What is LOOP™?</h2>
        <div className="space-y-3 text-gray-700">
          <p>
            LOOP™ is the <span className="font-semibold">cultural memory system</span> embedded inside FinePOSEY.
            It is not a "feature\" — it is a <span className="font-semibold">foundational layer</span>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <p className="font-semibold text-blue-900">Personal Time Machine</p>
              </div>
              <p className="text-sm text-blue-800">Everything you've ever interacted with</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-5 h-5 text-purple-600" />
                <p className="font-semibold text-purple-900">Living Memory Map</p>
              </div>
              <p className="text-sm text-purple-800">Your tastes, connections, and cultural moments</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Network className="w-5 h-5 text-blue-600" />
                <p className="font-semibold text-blue-900">Contextual Engine</p>
              </div>
              <p className="text-sm text-blue-800">Coherent experience across time and people</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search your memory graph..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setTimeRange('7d')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                timeRange === '7d'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              7 Days
            </button>
            <button
              onClick={() => setTimeRange('30d')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                timeRange === '30d'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              30 Days
            </button>
            <button
              onClick={() => setTimeRange('90d')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                timeRange === '90d'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              90 Days
            </button>
            <button
              onClick={() => setTimeRange('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                timeRange === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Time
            </button>
          </div>
        </div>
      </div>

      {/* Signal Type Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {(Object.entries(signalTypeConfig) as [LOOPSignalType, typeof signalTypeConfig[LOOPSignalType]][]).map(
          ([type, config]) => {
            const Icon = config.icon;
            const count = memoryTimeline?.signalBreakdown[type] || 0;

            return (
              <button
                key={type}
                onClick={() => setSelectedSignalType(type)}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  selectedSignalType === type
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 bg-white hover:border-purple-300'
                }`}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${config.color} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{config.label}</h3>
                <p className="text-sm text-gray-600 mb-2">{config.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">{count}</span>
                  <span className="text-xs text-gray-500">signals</span>
                </div>
              </button>
            );
          }
        )}
      </div>

      {/* Memory Timeline */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {selectedSignalType === 'all'
              ? 'All Memory Signals'
              : signalTypeConfig[selectedSignalType as LOOPSignalType].label}
          </h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
            <BarChart3 className="w-4 h-4" />
            <span className="text-sm font-medium">View Analytics</span>
          </button>
        </div>

        <div className="space-y-3">
          {memoryTimeline?.signals
            .filter((signal) => selectedSignalType === 'all' || signal.signalType === selectedSignalType)
            .slice(0, 20)
            .map((signal) => {
              const config = signalTypeConfig[signal.signalType];
              const Icon = config.icon;
              const timeAgo = formatTimeAgo(signal.eventTimestamp);

              return (
                <div
                  key={signal.id}
                  className="flex items-start gap-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                >
                  <div className={`w-10 h-10 bg-gradient-to-br ${config.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-gray-900">{config.label}</p>
                      <span className="px-2 py-0.5 bg-gray-200 text-gray-700 rounded-full text-xs">
                        {timeAgo}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{config.description}</p>
                    {signal.locationName && (
                      <div className="flex items-center gap-1 mt-2">
                        <MapPin className="w-3 h-3 text-gray-500" />
                        <span className="text-xs text-gray-500">{signal.locationName}</span>
                      </div>
                    )}
                    {signal.emotionTags && signal.emotionTags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {signal.emotionTags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-900">
                      {Math.round(signal.strengthScore * 100)}%
                    </div>
                    <div className="text-xs text-gray-500">strength</div>
                  </div>
                </div>
              );
            })}
        </div>

        {(!memoryTimeline?.signals || memoryTimeline.signals.length === 0) && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-600">No memory signals yet</p>
            <p className="text-sm text-gray-500 mt-1">Start interacting to build your memory graph</p>
          </div>
        )}
      </div>

      {/* How LOOP™ Works */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <h2 className="text-xl font-bold mb-4">🧬 How LOOP™ Works</h2>
        <p className="text-white/90 mb-6">LOOP™ tracks and remembers 8 types of signals:</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(Object.entries(signalTypeConfig) as [LOOPSignalType, typeof signalTypeConfig[LOOPSignalType]][]).map(
            ([type, config]) => {
              const Icon = config.icon;
              const count = memoryTimeline?.signalBreakdown[type] || 0;

              return (
                <div key={type} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-8 h-8 bg-gradient-to-br ${config.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{config.label}</p>
                    </div>
                    <span className="text-sm opacity-75">{count}</span>
                  </div>
                  <p className="text-sm text-white/80">{config.description}</p>
                </div>
              );
            }
          )}
        </div>

        <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
          <p className="text-sm text-white/90">
            These signals are constantly being <span className="font-semibold">looped back</span> into your personal Taste Feed,
            your Style Profile, your TrendMap overlays, and your peer network — creating a coherent, contextual experience
            across time, content, people, and events.
          </p>
        </div>
      </div>
    </div>
  );
}

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 604800)}w ago`;
  return `${Math.floor(seconds / 2592000)}mo ago`;
}
