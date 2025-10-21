import { useState } from 'react';
import { GitBranch, Users, Globe, TrendingUp, ChevronDown } from 'lucide-react';

interface TraceNode {
  id: string;
  level: number;
  creator: {
    name: string;
    avatar: string;
  };
  content: string;
  location: string;
  timestamp: Date;
  stats: {
    clones: number;
    reviews: number;
    reach: number;
  };
  children?: TraceNode[];
}

export default function LOOPTraceMode() {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['1', '2', '3']));

  const traceTree: TraceNode = {
    id: '1',
    level: 0,
    creator: {
      name: 'You',
      avatar: '👤',
    },
    content: 'Original "Desert Core" Style Node™',
    location: 'Lagos, Nigeria',
    timestamp: new Date('2025-08-15'),
    stats: {
      clones: 47,
      reviews: 23,
      reach: 1240,
    },
    children: [
      {
        id: '2',
        level: 1,
        creator: {
          name: 'Zara Designs',
          avatar: '👩🏽',
        },
        content: 'Desert Core + Ankara Fusion',
        location: 'Accra, Ghana',
        timestamp: new Date('2025-08-22'),
        stats: {
          clones: 28,
          reviews: 15,
          reach: 890,
        },
        children: [
          {
            id: '4',
            level: 2,
            creator: {
              name: 'Tokyo Street',
              avatar: '👨🏻',
            },
            content: 'Desert Core Tokyo Minimal',
            location: 'Tokyo, Japan',
            timestamp: new Date('2025-09-10'),
            stats: {
              clones: 156,
              reviews: 67,
              reach: 4500,
            },
          },
        ],
      },
      {
        id: '3',
        level: 1,
        creator: {
          name: 'Nia Okonkwo',
          avatar: '👩🏾',
        },
        content: 'Desert Core Lagos Street Edition',
        location: 'Lagos, Nigeria',
        timestamp: new Date('2025-08-28'),
        stats: {
          clones: 34,
          reviews: 19,
          reach: 1120,
        },
        children: [
          {
            id: '5',
            level: 2,
            creator: {
              name: 'Berlin Collective',
              avatar: '👥',
            },
            content: 'Desert Core European',
            location: 'Berlin, Germany',
            timestamp: new Date('2025-09-15'),
            stats: {
              clones: 89,
              reviews: 34,
              reach: 2300,
            },
          },
        ],
      },
    ],
  };

  const toggleNode = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const renderNode = (node: TraceNode) => {
    const isExpanded = expandedNodes.has(node.id);
    const hasChildren = node.children && node.children.length > 0;
    const indent = node.level * 40;

    return (
      <div key={node.id} className="mb-4">
        {/* Node Card */}
        <div
          style={{ marginLeft: `${indent}px` }}
          className="bg-white rounded-xl border-2 border-gray-200 p-4 hover:border-purple-300 transition-all"
        >
          <div className="flex items-start gap-4">
            {/* Level Indicator */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                {node.level + 1}
              </div>
              {hasChildren && (
                <button
                  onClick={() => toggleNode(node.id)}
                  className={`w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center transition-transform ${
                    isExpanded ? 'rotate-0' : '-rotate-90'
                  }`}
                >
                  <ChevronDown className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{node.creator.avatar}</span>
                  <div>
                    <p className="font-bold text-gray-900">{node.creator.name}</p>
                    <p className="text-xs text-gray-600">{node.location}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500">
                  {node.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>

              <p className="text-sm text-gray-700 mb-3 font-medium">{node.content}</p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-blue-50 rounded-lg p-2">
                  <p className="text-xs text-blue-600 font-semibold mb-0.5">Clones</p>
                  <p className="text-lg font-bold text-blue-900">{node.stats.clones}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-2">
                  <p className="text-xs text-purple-600 font-semibold mb-0.5">Reviews</p>
                  <p className="text-lg font-bold text-purple-900">{node.stats.reviews}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-2">
                  <p className="text-xs text-green-600 font-semibold mb-0.5">Reach</p>
                  <p className="text-lg font-bold text-green-900">{node.stats.reach}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Children */}
        {hasChildren && isExpanded && (
          <div className="mt-4">
            {node.children!.map(child => renderNode(child))}
          </div>
        )}
      </div>
    );
  };

  const totalClones = 47 + 28 + 156 + 34 + 89;
  const totalReach = 1240 + 890 + 4500 + 1120 + 2300;
  const locations = ['Lagos', 'Accra', 'Tokyo', 'Berlin'];

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-600 to-orange-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <GitBranch className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Trace Mode</h1>
            <p className="text-white/90">Visual thread tree showing full storyline</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-1 mb-1">
              <GitBranch className="w-3 h-3" />
              <p className="text-xs text-white/80">Total Clones</p>
            </div>
            <p className="text-2xl font-bold">{totalClones}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-1 mb-1">
              <TrendingUp className="w-3 h-3" />
              <p className="text-xs text-white/80">Total Reach</p>
            </div>
            <p className="text-2xl font-bold">{totalReach.toLocaleString()}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-1 mb-1">
              <Globe className="w-3 h-3" />
              <p className="text-xs text-white/80">Locations</p>
            </div>
            <p className="text-2xl font-bold">{locations.length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-1 mb-1">
              <Users className="w-3 h-3" />
              <p className="text-xs text-white/80">Generations</p>
            </div>
            <p className="text-2xl font-bold">3</p>
          </div>
        </div>
      </div>

      {/* What is Trace Mode */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">🧬 What is Trace Mode?</h2>
        <p className="text-gray-700 mb-4">
          Trace Mode shows the <span className="font-semibold">complete evolution</span> of your content through
          the Clone Tree™. See every remix, every location, and every cultural mutation — from Lagos to Tokyo.
        </p>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-purple-50 rounded-lg p-3">
            <GitBranch className="w-5 h-5 text-purple-600 mb-2" />
            <p className="font-semibold text-purple-900 text-sm">Clone Tree™</p>
            <p className="text-xs text-purple-700">Full lineage visualization</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-3">
            <Users className="w-5 h-5 text-blue-600 mb-2" />
            <p className="font-semibold text-blue-900 text-sm">Peer Reactions</p>
            <p className="text-xs text-blue-700">Reviews at each level</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3">
            <Globe className="w-5 h-5 text-green-600 mb-2" />
            <p className="font-semibold text-green-900 text-sm">Cultural Spread</p>
            <p className="text-xs text-green-700">Geographic evolution</p>
          </div>
        </div>
      </div>

      {/* Trace Tree */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Thread Evolution Tree</h2>
        {renderNode(traceTree)}
      </div>

      {/* Geographic Spread */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">🗺️ Geographic Spread</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {locations.map((location, index) => (
            <div key={location} className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-3 border border-blue-200">
              <p className="font-bold text-gray-900">{location}</p>
              <p className="text-xs text-gray-600">Generation {index + 1}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Insights */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <h3 className="text-lg font-bold mb-4">💡 Trace Insights</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-white/90">
              <span className="font-semibold">Viral Mutation:</span> Tokyo remix (Generation 3) has 3.5x the reach of original
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Globe className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-white/90">
              <span className="font-semibold">Cultural Bridge:</span> Your Lagos style connected 4 continents through remixes
            </p>
          </div>
          <div className="flex items-start gap-3">
            <GitBranch className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-white/90">
              <span className="font-semibold">Attribution Preserved:</span> All 354 clones trace back to you with full lineage
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
