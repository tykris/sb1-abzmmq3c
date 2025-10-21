import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GitBranch,
  TrendingUp,
  DollarSign,
  Users,
  Package,
  FolderOpen,
  Share2,
  ExternalLink,
  ChevronRight,
  Eye,
  Copy,
  X
} from 'lucide-react';

interface AttributionNode {
  graph_id: string;
  content_id: string;
  content_title: string;
  content_thumbnail: string;
  folder_id?: string;
  folder_name?: string;
  clone_tree_node_id?: string;
  marketplace_item_id?: string;
  generation_level: number;
  total_views: number;
  total_clones: number;
  total_earnings: number;
  royalty_percentage: number;
  created_at: string;
}

interface FacePinAttributionGraphProps {
  pinId: string;
  userId: string;
  onClose: () => void;
}

const mockAttributions: AttributionNode[] = [
  {
    graph_id: 'g1',
    content_id: 'c1',
    content_title: 'Lagos Fashion Week - Opening Night',
    content_thumbnail: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400',
    folder_id: 'f1',
    folder_name: 'Fashion Week 2025',
    generation_level: 0,
    total_views: 125000,
    total_clones: 47,
    total_earnings: 1847.50,
    royalty_percentage: 8.5,
    created_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    graph_id: 'g2',
    content_id: 'c2',
    content_title: 'Nike Air Max Campaign',
    content_thumbnail: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400',
    clone_tree_node_id: 'n1',
    marketplace_item_id: 'm1',
    generation_level: 1,
    total_views: 89000,
    total_clones: 23,
    total_earnings: 3245.00,
    royalty_percentage: 12.0,
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    graph_id: 'g3',
    content_id: 'c3',
    content_title: 'Street Style Remix',
    content_thumbnail: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400',
    clone_tree_node_id: 'n2',
    generation_level: 2,
    total_views: 34000,
    total_clones: 8,
    total_earnings: 567.80,
    royalty_percentage: 5.5,
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export function FacePinAttributionGraph({ pinId, userId, onClose }: FacePinAttributionGraphProps) {
  const [attributions] = useState<AttributionNode[]>(mockAttributions);
  const [selectedNode, setSelectedNode] = useState<AttributionNode | null>(null);

  const totalEarnings = attributions.reduce((sum, a) => sum + a.total_earnings, 0);
  const totalViews = attributions.reduce((sum, a) => sum + a.total_views, 0);
  const totalClones = attributions.reduce((sum, a) => sum + a.total_clones, 0);

  const maxGeneration = Math.max(...attributions.map(a => a.generation_level));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 via-purple-500 to-orange-500 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">Attribution Graph</h2>
              <p className="text-white/90 text-sm">Track your face across content lifecycle</p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
              <div className="text-white/80 text-xs mb-1">Total Earnings</div>
              <div className="text-2xl font-bold text-white">${totalEarnings.toFixed(2)}</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
              <div className="text-white/80 text-xs mb-1">Total Views</div>
              <div className="text-2xl font-bold text-white">{totalViews.toLocaleString()}</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
              <div className="text-white/80 text-xs mb-1">Total Clones</div>
              <div className="text-2xl font-bold text-white">{totalClones}</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
              <div className="text-white/80 text-xs mb-1">Generations</div>
              <div className="text-2xl font-bold text-white">{maxGeneration + 1}</div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6" style={{ maxHeight: 'calc(90vh - 220px)' }}>
          {/* Graph Legend */}
          <div className="bg-gray-50 rounded-2xl p-4 mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Attribution Flow</h3>
            <div className="flex items-center gap-2 text-xs text-gray-600 flex-wrap">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span>Origin</span>
              </div>
              <ChevronRight className="h-3 w-3" />
              <div className="flex items-center gap-1">
                <FolderOpen className="h-3 w-3" />
                <span>Folder</span>
              </div>
              <ChevronRight className="h-3 w-3" />
              <div className="flex items-center gap-1">
                <GitBranch className="h-3 w-3" />
                <span>Clone Tree</span>
              </div>
              <ChevronRight className="h-3 w-3" />
              <div className="flex items-center gap-1">
                <Package className="h-3 w-3" />
                <span>Marketplace</span>
              </div>
            </div>
          </div>

          {/* Attribution Nodes by Generation */}
          {[...Array(maxGeneration + 1)].map((_, gen) => {
            const nodesAtGen = attributions.filter(a => a.generation_level === gen);
            if (nodesAtGen.length === 0) return null;

            return (
              <div key={gen} className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      gen === 0 ? 'bg-blue-100 text-blue-600' :
                      gen === 1 ? 'bg-green-100 text-green-600' :
                      'bg-purple-100 text-purple-600'
                    }`}>
                      {gen}
                    </div>
                    <span>Generation {gen} {gen === 0 && '(Origin)'}</span>
                  </div>
                  <div className="flex-1 h-px bg-gray-200"></div>
                </div>

                <div className="space-y-3">
                  {nodesAtGen.map((node) => (
                    <motion.div
                      key={node.graph_id}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setSelectedNode(node)}
                      className="bg-white border-2 border-gray-200 rounded-2xl p-4 hover:border-purple-300 transition-all cursor-pointer"
                    >
                      <div className="flex gap-4">
                        {/* Thumbnail */}
                        <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                          <img
                            src={node.content_thumbnail}
                            alt={node.content_title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 mb-2">{node.content_title}</h4>

                          {/* Path Indicators */}
                          <div className="flex items-center gap-2 mb-3 flex-wrap">
                            {node.folder_id && (
                              <div className="flex items-center gap-1 px-2 py-1 bg-blue-100 rounded-lg">
                                <FolderOpen className="h-3 w-3 text-blue-600" />
                                <span className="text-xs text-blue-700">{node.folder_name}</span>
                              </div>
                            )}
                            {node.clone_tree_node_id && (
                              <div className="flex items-center gap-1 px-2 py-1 bg-green-100 rounded-lg">
                                <GitBranch className="h-3 w-3 text-green-600" />
                                <span className="text-xs text-green-700">Clone Tree</span>
                              </div>
                            )}
                            {node.marketplace_item_id && (
                              <div className="flex items-center gap-1 px-2 py-1 bg-purple-100 rounded-lg">
                                <Package className="h-3 w-3 text-purple-600" />
                                <span className="text-xs text-purple-700">Marketplace</span>
                              </div>
                            )}
                          </div>

                          {/* Metrics */}
                          <div className="grid grid-cols-4 gap-4">
                            <div>
                              <div className="text-xs text-gray-500">Views</div>
                              <div className="font-semibold text-gray-900">{node.total_views.toLocaleString()}</div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-500">Clones</div>
                              <div className="font-semibold text-gray-900">{node.total_clones}</div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-500">Royalty</div>
                              <div className="font-semibold text-green-600">{node.royalty_percentage}%</div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-500">Earned</div>
                              <div className="font-semibold text-green-600">${node.total_earnings.toFixed(2)}</div>
                            </div>
                          </div>
                        </div>

                        <ChevronRight className="h-5 w-5 text-gray-400 flex-shrink-0 self-center" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Node Details Modal */}
        {selectedNode && (
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedNode(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-6 max-w-lg w-full"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-4">Attribution Details</h3>

              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Content Title</div>
                  <div className="font-medium text-gray-900">{selectedNode.content_title}</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Generation Level</div>
                    <div className="font-medium text-gray-900">{selectedNode.generation_level}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Royalty Rate</div>
                    <div className="font-medium text-green-600">{selectedNode.royalty_percentage}%</div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Total Views</span>
                    <span className="font-semibold text-gray-900">{selectedNode.total_views.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Total Clones</span>
                    <span className="font-semibold text-gray-900">{selectedNode.total_clones}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Total Earnings</span>
                    <span className="font-semibold text-green-600">${selectedNode.total_earnings.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedNode(null)}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 rounded-xl py-3 font-medium transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
