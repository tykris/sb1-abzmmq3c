import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  GitBranch,
  Copy,
  ShoppingBag,
  Users,
  DollarSign,
  TrendingUp,
  Eye,
  Folder,
  ArrowRight,
  ExternalLink,
  Zap
} from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AttributionNode {
  graph_id: string;
  pin_id: string;
  user_id: string;
  content_id: string;
  folder_id?: string;
  clone_tree_node_id?: string;
  marketplace_item_id?: string;
  origin_content_id: string;
  parent_attribution_id?: string;
  generation_level: number;
  attribution_path: string[];
  royalty_percentage: number;
  total_views: number;
  total_clones: number;
  total_earnings: number;
  is_active: boolean;
  consent_status: string;
  created_at: string;
}

interface FacePinAttributionGraphVisualizationProps {
  pinId: string;
  userId: string;
}

export const FacePinAttributionGraphVisualization: React.FC<FacePinAttributionGraphVisualizationProps> = ({
  pinId,
  userId
}) => {
  const [attributions, setAttributions] = useState<AttributionNode[]>([]);
  const [selectedNode, setSelectedNode] = useState<AttributionNode | null>(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'tree' | 'timeline'>('tree');

  const loadAttributions = async () => {
    try {
      const { data, error } = await supabase
        .from('face_pin_attribution_graph')
        .select('*')
        .eq('pin_id', pinId)
        .order('generation_level', { ascending: true })
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAttributions(data || []);
    } catch (err) {
      console.error('Error loading attributions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAttributions();
  }, [pinId]);

  const stats = {
    totalEarnings: attributions.reduce((sum, a) => sum + a.total_earnings, 0),
    totalViews: attributions.reduce((sum, a) => sum + a.total_views, 0),
    totalClones: attributions.reduce((sum, a) => sum + a.total_clones, 0),
    activeAttributions: attributions.filter(a => a.is_active).length,
    maxGeneration: Math.max(...attributions.map(a => a.generation_level), 0)
  };

  const generationGroups = attributions.reduce((acc, node) => {
    if (!acc[node.generation_level]) {
      acc[node.generation_level] = [];
    }
    acc[node.generation_level].push(node);
    return acc;
  }, {} as Record<number, AttributionNode[]>);

  const getConsentStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'rejected': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-500 to-cyan-500 rounded-3xl p-6 text-white">
        <div className="flex items-center gap-3 mb-6">
          <GitBranch className="w-6 h-6" />
          <h3 className="text-xl font-bold">Attribution Graph</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
            <DollarSign className="w-5 h-5 mb-2 opacity-90" />
            <div className="text-2xl font-bold">{formatMoney(stats.totalEarnings)}</div>
            <div className="text-sm opacity-90">Total Earnings</div>
          </div>

          <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
            <Eye className="w-5 h-5 mb-2 opacity-90" />
            <div className="text-2xl font-bold">{formatNumber(stats.totalViews)}</div>
            <div className="text-sm opacity-90">Total Views</div>
          </div>

          <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
            <Copy className="w-5 h-5 mb-2 opacity-90" />
            <div className="text-2xl font-bold">{formatNumber(stats.totalClones)}</div>
            <div className="text-sm opacity-90">Total Clones</div>
          </div>

          <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
            <TrendingUp className="w-5 h-5 mb-2 opacity-90" />
            <div className="text-2xl font-bold">{stats.maxGeneration + 1}</div>
            <div className="text-sm opacity-90">Generations</div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl w-fit">
        <button
          onClick={() => setViewMode('tree')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            viewMode === 'tree'
              ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
              : 'text-gray-600 dark:text-gray-400'
          }`}
        >
          <GitBranch className="w-4 h-4 inline mr-2" />
          Tree View
        </button>
        <button
          onClick={() => setViewMode('timeline')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            viewMode === 'timeline'
              ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
              : 'text-gray-600 dark:text-gray-400'
          }`}
        >
          <TrendingUp className="w-4 h-4 inline mr-2" />
          Timeline
        </button>
      </div>

      {attributions.length === 0 ? (
        <div className="text-center py-12">
          <GitBranch className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No attribution data yet</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
            Attribution links will appear as your content is used
          </p>
        </div>
      ) : viewMode === 'tree' ? (
        <div className="space-y-8">
          {Object.entries(generationGroups).map(([generation, nodes]) => (
            <div key={generation}>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 px-3 py-1 rounded-full text-sm font-bold">
                  Generation {generation}
                </div>
                <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {nodes.map((node, index) => (
                  <motion.div
                    key={node.graph_id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedNode(node)}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all cursor-pointer relative overflow-hidden"
                  >
                    <div className={`absolute top-0 right-0 w-24 h-24 ${getConsentStatusColor(node.consent_status)} opacity-10 rounded-full -mr-8 -mt-8`} />

                    <div className="relative">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          {node.folder_id && <Folder className="w-4 h-4 text-purple-500" />}
                          {node.clone_tree_node_id && <Copy className="w-4 h-4 text-cyan-500" />}
                          {node.marketplace_item_id && <ShoppingBag className="w-4 h-4 text-green-500" />}
                          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                            Node {index + 1}
                          </span>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${getConsentStatusColor(node.consent_status)}`}>
                          {node.consent_status}
                        </span>
                      </div>

                      <div className="space-y-2 mb-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500 dark:text-gray-400">Royalty Rate</span>
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {node.royalty_percentage}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500 dark:text-gray-400">Earnings</span>
                          <span className="font-semibold text-green-600 dark:text-green-400">
                            {formatMoney(node.total_earnings)}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {formatNumber(node.total_views)}
                        </div>
                        <div className="flex items-center gap-1">
                          <Copy className="w-3 h-3" />
                          {formatNumber(node.total_clones)}
                        </div>
                      </div>

                      {node.parent_attribution_id && (
                        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                          <div className="flex items-center gap-1 text-xs text-gray-400">
                            <ArrowRight className="w-3 h-3" />
                            <span>Derived from parent</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {attributions.map((node, index) => (
            <motion.div
              key={node.graph_id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedNode(node)}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0">
                  <div className={`w-12 h-12 rounded-full ${getConsentStatusColor(node.consent_status)} bg-opacity-20 flex items-center justify-center`}>
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      {node.generation_level}
                    </span>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {node.folder_id && <Folder className="w-4 h-4 text-purple-500" />}
                    {node.clone_tree_node_id && <Copy className="w-4 h-4 text-cyan-500" />}
                    {node.marketplace_item_id && <ShoppingBag className="w-4 h-4 text-green-500" />}
                    <span className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                      Attribution #{node.graph_id.slice(0, 8)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                    <span>{formatMoney(node.total_earnings)}</span>
                    <span>•</span>
                    <span>{formatNumber(node.total_views)} views</span>
                    <span>•</span>
                    <span>{formatNumber(node.total_clones)} clones</span>
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${getConsentStatusColor(node.consent_status)}`}>
                    {node.consent_status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {selectedNode && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedNode(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-900 rounded-3xl p-6 max-w-lg w-full"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Attribution Details
            </h3>

            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Generation Level</div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedNode.generation_level}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4">
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Total Earnings</div>
                  <div className="text-lg font-bold text-green-600 dark:text-green-400">
                    {formatMoney(selectedNode.total_earnings)}
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4">
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Royalty Rate</div>
                  <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                    {selectedNode.royalty_percentage}%
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4">
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Views</div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {formatNumber(selectedNode.total_views)}
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4">
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Clones</div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {formatNumber(selectedNode.total_clones)}
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Status</div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${getConsentStatusColor(selectedNode.consent_status)}`}>
                    {selectedNode.consent_status}
                  </span>
                  {selectedNode.is_active && (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                      Active
                    </span>
                  )}
                </div>
              </div>

              {selectedNode.parent_attribution_id && (
                <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-2xl p-4 border border-cyan-200 dark:border-cyan-800">
                  <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 mb-1">
                    <ArrowRight className="w-4 h-4" />
                    <span className="text-sm font-semibold">Parent Attribution</span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-300 font-mono">
                    {selectedNode.parent_attribution_id}
                  </p>
                </div>
              )}
            </div>

            <button
              onClick={() => setSelectedNode(null)}
              className="w-full py-3 px-4 rounded-xl font-semibold bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};
