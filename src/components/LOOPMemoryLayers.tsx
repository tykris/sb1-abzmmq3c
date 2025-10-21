import { useState } from 'react';
import { Users, Folder, ShoppingBag, TrendingUp, Bell, ChevronRight, Clock, AlertCircle } from 'lucide-react';

interface MemoryLayerEvent {
  id: string;
  layerType: 'people_memory' | 'folder_memory' | 'product_memory' | 'cultural_thread' | 'system_memory';
  priority: 'urgent' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  actionText?: string;
  createdAt: Date;
  relatedUsers?: string[];
}

export default function LOOPMemoryLayers() {
  const [selectedLayer, setSelectedLayer] = useState<string | 'all'>('all');

  const memoryLayers = {
    people_memory: {
      icon: Users,
      label: 'People Memory',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700',
      description: 'Reconnect with peers/creators you interacted with',
      example: 'You and Zara co-created a Folder 2 months ago. She just remixed it.',
    },
    folder_memory: {
      icon: Folder,
      label: 'Folder Memory',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-700',
      description: 'Track highlight folders you followed or touched',
      example: 'New posts in "Paris Street Style" folder you saved.',
    },
    product_memory: {
      icon: ShoppingBag,
      label: 'Product Memory',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-700',
      description: 'Follow-up on items cloned, saved, or reviewed',
      example: 'This bag you cloned now has 6 new peer reviews.',
    },
    cultural_thread: {
      icon: TrendingUp,
      label: 'Cultural Thread',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      textColor: 'text-orange-700',
      description: 'See how trends you touched evolved via Clone Tree',
      example: '"Desert Core" was remixed 14 times. Here\'s the new look in Tokyo.',
    },
    system_memory: {
      icon: Bell,
      label: 'System Memory',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700',
      description: 'General reactivation via events, Face Pin™, reviews',
      example: 'You were tagged in 2 Hangout folders. Approve to be included.',
    },
  };

  const mockEvents: MemoryLayerEvent[] = [
    {
      id: '1',
      layerType: 'people_memory',
      priority: 'high',
      title: 'Zara remixed your collaboration',
      description: 'You and Zara co-created "Lagos Minimalism" folder 2 months ago. She just remixed it with 12 new items.',
      actionText: 'View Remix',
      createdAt: new Date('2025-10-03T14:00:00'),
      relatedUsers: ['zara_designs'],
    },
    {
      id: '2',
      layerType: 'folder_memory',
      priority: 'medium',
      title: '8 new posts in Paris Street Style',
      description: 'New posts in "Paris Street Style" folder you saved 3 weeks ago.',
      actionText: 'View Folder',
      createdAt: new Date('2025-10-03T10:00:00'),
    },
    {
      id: '3',
      layerType: 'product_memory',
      priority: 'medium',
      title: 'Leather Crossbody Bag has 6 new reviews',
      description: 'This bag you cloned now has 6 new peer reviews. 5-star average!',
      actionText: 'Read Reviews',
      createdAt: new Date('2025-10-02T16:00:00'),
    },
    {
      id: '4',
      layerType: 'cultural_thread',
      priority: 'high',
      title: 'Desert Core remixed 14 times',
      description: '"Desert Core" trend you started was remixed 14 times. Here\'s the new look in Tokyo.',
      actionText: 'See Evolution',
      createdAt: new Date('2025-10-02T12:00:00'),
    },
    {
      id: '5',
      layerType: 'system_memory',
      priority: 'urgent',
      title: 'Tagged in 2 Hangout folders',
      description: 'You were tagged in 2 Hangout folders from Lagos Fashion Week. Approve to be included.',
      actionText: 'Review Tags',
      createdAt: new Date('2025-10-03T18:00:00'),
    },
    {
      id: '6',
      layerType: 'people_memory',
      priority: 'medium',
      title: 'Chioma followed your Style Node™',
      description: 'Chioma started following your "Sustainable Afro-Futurism" Style Node™ and cloned 3 items.',
      actionText: 'Connect',
      createdAt: new Date('2025-10-01T14:00:00'),
      relatedUsers: ['chioma_okafor'],
    },
  ];

  const layerStats = {
    people_memory: {
      total: 12,
      unsurfaced: 3,
      urgent: 0,
    },
    folder_memory: {
      total: 8,
      unsurfaced: 2,
      urgent: 0,
    },
    product_memory: {
      total: 15,
      unsurfaced: 4,
      urgent: 0,
    },
    cultural_thread: {
      total: 6,
      unsurfaced: 1,
      urgent: 1,
    },
    system_memory: {
      total: 5,
      unsurfaced: 2,
      urgent: 1,
    },
  };

  const filteredEvents = selectedLayer === 'all'
    ? mockEvents
    : mockEvents.filter(e => e.layerType === selectedLayer);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'high':
        return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'medium':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'low':
        return 'bg-gray-100 text-gray-700 border-gray-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const totalUrgent = Object.values(layerStats).reduce((sum, stat) => sum + stat.urgent, 0);
  const totalUnsurfaced = Object.values(layerStats).reduce((sum, stat) => sum + stat.unsurfaced, 0);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-600 to-blue-600 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <TrendingUp className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">LOOP™ Memory Layers</h1>
            <p className="text-white/90">5 ways your memory reconnects you to culture</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="w-4 h-4" />
              <p className="text-sm opacity-90">Urgent Updates</p>
            </div>
            <p className="text-3xl font-bold">{totalUrgent}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Bell className="w-4 h-4" />
              <p className="text-sm opacity-90">Unsurfaced</p>
            </div>
            <p className="text-3xl font-bold">{totalUnsurfaced}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4" />
              <p className="text-sm opacity-90">This Week</p>
            </div>
            <p className="text-3xl font-bold">{mockEvents.length}</p>
          </div>
        </div>
      </div>

      {/* What are Memory Layers */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">🧠 What are LOOP™ Memory Layers?</h2>
        <p className="text-gray-700 mb-6">
          Memory Layers organize how LOOP™ surfaces memories to you. Instead of random notifications,
          memories are categorized into <span className="font-semibold">5 meaningful layers</span> that
          help you reconnect with people, content, and culture at the right time.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {(Object.entries(memoryLayers) as [keyof typeof memoryLayers, typeof memoryLayers[keyof typeof memoryLayers]][]).map(([key, layer]) => {
            const Icon = layer.icon;
            const stats = layerStats[key];

            return (
              <button
                key={key}
                onClick={() => setSelectedLayer(selectedLayer === key ? 'all' : key)}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  selectedLayer === key
                    ? `${layer.borderColor} ${layer.bgColor}`
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className={`w-10 h-10 bg-gradient-to-br ${layer.color} rounded-lg flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <p className="font-bold text-gray-900 text-sm mb-1">{layer.label}</p>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-gray-600">{stats.unsurfaced} new</span>
                  {stats.urgent > 0 && (
                    <span className="px-1.5 py-0.5 bg-red-500 text-white rounded-full font-semibold">
                      {stats.urgent}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedLayer('all')}
          className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
            selectedLayer === 'all'
              ? 'bg-purple-600 text-white'
              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}
        >
          All Layers ({mockEvents.length})
        </button>
        {(Object.entries(memoryLayers) as [keyof typeof memoryLayers, typeof memoryLayers[keyof typeof memoryLayers]][]).map(([key, layer]) => {
          const stats = layerStats[key];
          return (
            <button
              key={key}
              onClick={() => setSelectedLayer(key)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                selectedLayer === key
                  ? 'bg-purple-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {layer.label} ({stats.total})
            </button>
          );
        })}
      </div>

      {/* Memory Events */}
      <div className="space-y-4">
        {filteredEvents.map((event) => {
          const layerConfig = memoryLayers[event.layerType];
          const Icon = layerConfig.icon;

          return (
            <div
              key={event.id}
              className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:border-purple-300 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${layerConfig.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-gray-900">{event.title}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(event.priority)}`}>
                          {event.priority}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>
                            {event.createdAt.toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                        <span className={`px-2 py-0.5 ${layerConfig.bgColor} ${layerConfig.textColor} rounded-full font-medium`}>
                          {layerConfig.label}
                        </span>
                      </div>
                    </div>
                  </div>

                  {event.actionText && (
                    <button className="mt-3 flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition-all">
                      <span>{event.actionText}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Layer Examples */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <h3 className="text-xl font-bold mb-4">📚 Memory Layer Examples</h3>
        <div className="space-y-4">
          {(Object.entries(memoryLayers) as [keyof typeof memoryLayers, typeof memoryLayers[keyof typeof memoryLayers]][]).map(([key, layer]) => {
            const Icon = layer.icon;
            return (
              <div key={key} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 bg-gradient-to-br ${layer.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold mb-1">{layer.label}</p>
                    <p className="text-sm text-white/80 mb-2">{layer.description}</p>
                    <p className="text-xs text-white/60 italic">"{layer.example}"</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
