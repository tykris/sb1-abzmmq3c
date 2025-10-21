import React, { useState } from 'react';
import { GitBranch, MapPin, DollarSign, Eye, Users, TrendingUp, Sparkles } from 'lucide-react';

interface TreeNode {
  id: string;
  name: string;
  owner: string;
  location: string;
  generation: number;
  type: 'origin' | 'clone' | 'remix' | 'regional_variant';
  children: TreeNode[];
  earnings: number;
  cloneCount: number;
  facePinCount: number;
  isViral: boolean;
}

interface NarrativeEvent {
  title: string;
  description: string;
  location: string;
  date: string;
}

const CloneTreeAncestryVisualization: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);
  const [viewMode, setViewMode] = useState<'tree' | 'map' | 'timeline'>('tree');

  // Mock data - replace with actual API calls
  const treeData: TreeNode = {
    id: 'origin-1',
    name: 'Red Beret Paris 2023',
    owner: 'You',
    location: 'Paris',
    generation: 0,
    type: 'origin',
    earnings: 58420,
    cloneCount: 354,
    facePinCount: 12,
    isViral: false,
    children: [
      {
        id: 'clone-1',
        name: 'Red Beret Paris (Clone)',
        owner: 'Zara',
        location: 'Lagos',
        generation: 1,
        type: 'clone',
        earnings: 12300,
        cloneCount: 47,
        facePinCount: 3,
        isViral: false,
        children: [
          {
            id: 'remix-1',
            name: 'Red Beret Lagos Edition',
            owner: 'Juno',
            location: 'Lagos',
            generation: 2,
            type: 'remix',
            earnings: 8900,
            cloneCount: 28,
            facePinCount: 1,
            isViral: true,
            children: []
          }
        ]
      },
      {
        id: 'clone-2',
        name: 'Red Beret Style',
        owner: 'Nia',
        location: 'Tokyo',
        generation: 1,
        type: 'clone',
        earnings: 18600,
        cloneCount: 89,
        facePinCount: 5,
        isViral: false,
        children: [
          {
            id: 'regional-1',
            name: 'Red Beret Tokyo Minimal',
            owner: 'Tokyo Street',
            location: 'Tokyo',
            generation: 2,
            type: 'regional_variant',
            earnings: 24100,
            cloneCount: 156,
            facePinCount: 8,
            isViral: true,
            children: []
          }
        ]
      }
    ]
  };

  const narrativeEvents: NarrativeEvent[] = [
    {
      title: 'Creation',
      description: 'You created "Red Beret Paris 2023" in Paris',
      location: 'Paris, France',
      date: 'July 15, 2024'
    },
    {
      title: 'First Clone',
      description: 'Cloned by Zara',
      location: 'Lagos, Nigeria',
      date: 'August 3, 2024'
    },
    {
      title: 'Remix Moment',
      description: 'Remixed by Juno as "Lagos Edition"',
      location: 'Lagos, Nigeria',
      date: 'September 12, 2024'
    },
    {
      title: 'Regional Spread',
      description: 'Appeared in Tokyo street style',
      location: 'Tokyo, Japan',
      date: 'October 8, 2024'
    },
    {
      title: 'Brand Feature',
      description: 'Featured in Vogue Africa',
      location: 'Global',
      date: 'November 20, 2024'
    }
  ];

  const smartNarration = `Your "Red Beret Paris 2023" folder was cloned by Zara → appeared in Lagos → remixed by Juno → spread to Tokyo → now featured in Vogue Africa.`;

  const getNodeColor = (type: string) => {
    const colors = {
      origin: 'bg-gradient-to-br from-purple-500 to-blue-500',
      clone: 'bg-gradient-to-br from-blue-500 to-cyan-500',
      remix: 'bg-gradient-to-br from-green-500 to-emerald-500',
      regional_variant: 'bg-gradient-to-br from-orange-500 to-red-500'
    };
    return colors[type as keyof typeof colors] || colors.origin;
  };

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'origin':
        return <Sparkles className="w-5 h-5" />;
      case 'clone':
        return <GitBranch className="w-5 h-5" />;
      case 'remix':
        return <TrendingUp className="w-5 h-5" />;
      case 'regional_variant':
        return <MapPin className="w-5 h-5" />;
      default:
        return <GitBranch className="w-5 h-5" />;
    }
  };

  const renderTreeNode = (node: TreeNode, level: number = 0) => {
    const marginLeft = level * 80;

    return (
      <div key={node.id} className="relative">
        {/* Connection Line */}
        {level > 0 && (
          <div
            className="absolute left-0 top-1/2 w-12 h-0.5 bg-gray-300"
            style={{ marginLeft: marginLeft - 48 }}
          />
        )}

        {/* Node Card */}
        <div
          className="mb-4 relative"
          style={{ marginLeft }}
        >
          <button
            onClick={() => setSelectedNode(node)}
            className={`group relative w-full max-w-sm p-4 rounded-xl border-2 transition-all hover:shadow-lg ${
              selectedNode?.id === node.id
                ? 'border-purple-500 bg-purple-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className="flex items-start space-x-3">
              {/* Icon */}
              <div className={`p-3 rounded-lg ${getNodeColor(node.type)} text-white flex-shrink-0`}>
                {getNodeIcon(node.type)}
              </div>

              {/* Content */}
              <div className="flex-1 text-left">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      {node.name}
                    </h4>
                    <p className="text-xs text-gray-600 mt-1">
                      by {node.owner} • {node.location}
                    </p>
                  </div>
                  {node.isViral && (
                    <span className="px-2 py-1 bg-red-100 text-red-600 text-xs font-bold rounded">
                      VIRAL
                    </span>
                  )}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="flex items-center space-x-1 text-gray-600">
                    <DollarSign className="w-3 h-3" />
                    <span>₦{(node.earnings / 1000).toFixed(1)}k</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <GitBranch className="w-3 h-3" />
                    <span>{node.cloneCount}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Eye className="w-3 h-3" />
                    <span>{node.facePinCount}</span>
                  </div>
                </div>

                {/* Generation Badge */}
                <div className="mt-2">
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                    Gen {node.generation}
                  </span>
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Render Children */}
        {node.children.length > 0 && (
          <div className="space-y-4">
            {node.children.map(child => renderTreeNode(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const regionalData = [
    { city: 'Paris', count: 1, earnings: 58420, color: 'from-purple-500 to-blue-500' },
    { city: 'Lagos', count: 75, earnings: 21200, color: 'from-blue-500 to-cyan-500' },
    { city: 'Tokyo', count: 245, earnings: 42700, color: 'from-orange-500 to-red-500' },
    { city: 'Berlin', count: 33, earnings: 14300, color: 'from-green-500 to-emerald-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <GitBranch className="w-8 h-8 text-purple-600" />
            <h1 className="text-3xl font-bold text-gray-900">Clone Tree Ancestry</h1>
          </div>
          <p className="text-gray-600">
            Visualize how your cultural moments spread across generations and geographies
          </p>
        </div>

        {/* View Mode Tabs */}
        <div className="flex space-x-2 mb-6">
          {['tree', 'map', 'timeline'].map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode as any)}
              className={`px-6 py-3 rounded-lg font-medium capitalize transition-all ${
                viewMode === mode
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {mode === 'tree' && '🌳 Tree View'}
              {mode === 'map' && '🗺️ Map View'}
              {mode === 'timeline' && '⏱️ Timeline'}
            </button>
          ))}
        </div>

        {/* Smart Narration Card */}
        <div className="mb-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl shadow-lg p-6 border border-purple-100">
          <div className="flex items-start space-x-3">
            <Sparkles className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Your Cultural Journey</h3>
              <p className="text-gray-700 leading-relaxed">{smartNarration}</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column: Tree Visualization */}
          <div className="lg:col-span-2">
            {viewMode === 'tree' && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Genealogy Tree</h2>
                <div className="overflow-x-auto">
                  {renderTreeNode(treeData)}
                </div>
              </div>
            )}

            {viewMode === 'map' && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Geographic Spread</h2>

                {/* Map Placeholder */}
                <div className="relative h-96 bg-gray-100 rounded-lg mb-6 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Interactive map would render here</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Showing spread across 4 cities, 3 continents
                    </p>
                  </div>
                </div>

                {/* Regional Stats */}
                <div className="grid grid-cols-2 gap-4">
                  {regionalData.map((region) => (
                    <div key={region.city} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900">{region.city}</h4>
                        <MapPin className="w-4 h-4 text-gray-500" />
                      </div>
                      <div className="text-sm text-gray-600 space-y-1">
                        <div>{region.count} nodes</div>
                        <div className="text-green-600 font-semibold">
                          ₦{(region.earnings / 1000).toFixed(1)}k earned
                        </div>
                      </div>
                      <div className={`mt-2 h-2 rounded-full bg-gradient-to-r ${region.color} opacity-60`} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {viewMode === 'timeline' && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Cultural Timeline</h2>

                <div className="space-y-6">
                  {narrativeEvents.map((event, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                          {index + 1}
                        </div>
                        {index < narrativeEvents.length - 1 && (
                          <div className="w-0.5 h-16 bg-gray-200 my-2" />
                        )}
                      </div>

                      <div className="flex-1 pb-8">
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="font-semibold text-gray-900 mb-1">{event.title}</h4>
                          <p className="text-sm text-gray-700 mb-2">{event.description}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-600">
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{event.location}</span>
                            </div>
                            <span>{event.date}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Selected Node Details + Stats */}
          <div className="space-y-6">
            {/* Selected Node Detail */}
            {selectedNode ? (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Node Details</h3>

                <div className={`p-4 rounded-lg ${getNodeColor(selectedNode.type)} text-white mb-4`}>
                  <div className="flex items-center space-x-2 mb-2">
                    {getNodeIcon(selectedNode.type)}
                    <span className="text-sm font-semibold uppercase">
                      {selectedNode.type.replace('_', ' ')}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold">{selectedNode.name}</h4>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Owner:</span>
                    <span className="font-semibold text-gray-900">{selectedNode.owner}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Location:</span>
                    <span className="font-semibold text-gray-900">{selectedNode.location}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Generation:</span>
                    <span className="font-semibold text-gray-900">Gen {selectedNode.generation}</span>
                  </div>

                  <div className="pt-3 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <div className="text-gray-600 mb-1">Earnings</div>
                        <div className="text-lg font-bold text-green-600">
                          ₦{(selectedNode.earnings / 1000).toFixed(1)}k
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-600 mb-1">Clones</div>
                        <div className="text-lg font-bold text-gray-900">
                          {selectedNode.cloneCount}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-600 mb-1">Face Pin</div>
                        <div className="text-lg font-bold text-gray-900">
                          {selectedNode.facePinCount}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-600 mb-1">Status</div>
                        <div className="text-lg font-bold text-purple-600">
                          {selectedNode.isViral ? 'Viral' : 'Active'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <GitBranch className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600">Click a node to see details</p>
              </div>
            )}

            {/* Overall Stats */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Tree Summary</h3>

              <div className="space-y-4">
                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="text-sm text-purple-600 mb-1">Total Descendants</div>
                  <div className="text-2xl font-bold text-purple-900">354</div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="text-sm text-blue-600 mb-1">Generations</div>
                  <div className="text-2xl font-bold text-blue-900">3</div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="text-sm text-green-600 mb-1">Total Earnings</div>
                  <div className="text-2xl font-bold text-green-900">₦122.5k</div>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg">
                  <div className="text-sm text-orange-600 mb-1">Geographic Reach</div>
                  <div className="text-2xl font-bold text-orange-900">4 Cities</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl shadow-lg p-6 border border-purple-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Actions</h3>
              <div className="space-y-2">
                <button className="w-full px-4 py-3 bg-white rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors border border-gray-200">
                  Download Tree as Image
                </button>
                <button className="w-full px-4 py-3 bg-purple-600 rounded-lg text-sm font-medium text-white hover:bg-purple-700 transition-colors">
                  Share Ancestry Story
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CloneTreeAncestryVisualization;
