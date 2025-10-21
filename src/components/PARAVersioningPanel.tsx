import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, GitBranch, Check, RotateCcw, Play, Eye, Edit3, Plus } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface PlanVersion {
  id: string;
  version_number: number;
  version_name: string | null;
  version_type: 'draft' | 'a' | 'b' | 'final';
  total_cost: number;
  feasibility_score: number;
  is_active: boolean;
  created_at: string;
  notes: string | null;
}

interface PARAVersioningPanelProps {
  planCanvasId: string;
  onLoadVersion: (versionData: any) => void;
}

export const PARAVersioningPanel: React.FC<PARAVersioningPanelProps> = ({
  planCanvasId,
  onLoadVersion
}) => {
  const [versions, setVersions] = useState<PlanVersion[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newVersionName, setNewVersionName] = useState('');
  const [newVersionType, setNewVersionType] = useState<'draft' | 'a' | 'b'>('draft');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadVersions();
  }, [planCanvasId]);

  const loadVersions = async () => {
    const { data, error } = await supabase
      .from('para_plan_versions')
      .select('*')
      .eq('plan_canvas_id', planCanvasId)
      .order('version_number', { ascending: false });

    if (!error && data) {
      setVersions(data);
    }
  };

  const handleRevertToVersion = async (versionId: string) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('para_plan_versions')
        .select('plan_data')
        .eq('id', versionId)
        .single();

      if (!error && data) {
        onLoadVersion(data.plan_data);

        // Set this version as active
        await supabase
          .from('para_plan_versions')
          .update({ is_active: false })
          .eq('plan_canvas_id', planCanvasId);

        await supabase
          .from('para_plan_versions')
          .update({ is_active: true })
          .eq('id', versionId);

        loadVersions();
      }
    } finally {
      setLoading(false);
    }
  };

  const getVersionIcon = (type: string) => {
    switch (type) {
      case 'a': return <GitBranch className="w-4 h-4 text-blue-500" />;
      case 'b': return <GitBranch className="w-4 h-4 text-purple-500" />;
      case 'final': return <Check className="w-4 h-4 text-green-500" />;
      default: return <Edit3 className="w-4 h-4 text-gray-500" />;
    }
  };

  const getVersionLabel = (type: string) => {
    switch (type) {
      case 'a': return 'Plan A';
      case 'b': return 'Plan B';
      case 'final': return 'Final';
      default: return 'Draft';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-apple-2xl p-6 shadow-tesla">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-apple-xl flex items-center justify-center">
            <History className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Version History
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {versions.length} {versions.length === 1 ? 'version' : 'versions'}
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-apple-xl hover:bg-blue-700 tesla-transition"
        >
          <Plus className="w-4 h-4" />
          New Version
        </button>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {versions.map((version, index) => (
          <motion.div
            key={version.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`bg-gray-50 dark:bg-gray-700/50 rounded-apple-xl p-4 ${
              version.is_active ? 'ring-2 ring-blue-500' : ''
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {getVersionIcon(version.version_type)}
                  <span className="font-medium text-gray-900 dark:text-white">
                    v{version.version_number}: {version.version_name || getVersionLabel(version.version_type)}
                  </span>
                  {version.is_active && (
                    <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs rounded-apple-md flex items-center gap-1">
                      <Play className="w-3 h-3" />
                      Active
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Total Cost</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {formatCurrency(version.total_cost)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Feasibility</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {(version.feasibility_score * 100).toFixed(0)}%
                    </p>
                  </div>
                </div>

                {version.notes && (
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                    {version.notes}
                  </p>
                )}

                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  {new Date(version.created_at).toLocaleDateString()} at{' '}
                  {new Date(version.created_at).toLocaleTimeString()}
                </p>
              </div>

              {!version.is_active && (
                <button
                  onClick={() => handleRevertToVersion(version.id)}
                  disabled={loading}
                  className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-apple-lg tesla-transition disabled:opacity-50"
                  title="Revert to this version"
                >
                  <RotateCcw className="w-4 h-4 text-blue-600" />
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {versions.length === 0 && (
        <div className="text-center py-8">
          <History className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400">No versions yet</p>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            Create your first version to track changes
          </p>
        </div>
      )}

      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-800 rounded-apple-2xl p-6 max-w-md w-full shadow-2xl"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Create New Version
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Version Name
                  </label>
                  <input
                    type="text"
                    value={newVersionName}
                    onChange={(e) => setNewVersionName(e.target.value)}
                    placeholder="Summer 2025 Trip"
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-apple-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Version Type
                  </label>
                  <select
                    value={newVersionType}
                    onChange={(e) => setNewVersionType(e.target.value as any)}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-apple-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="draft">Draft - Working version</option>
                    <option value="a">Plan A - Alternative option</option>
                    <option value="b">Plan B - Alternative option</option>
                  </select>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-apple-xl p-4">
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    💡 A/B versions let you compare different plans side-by-side before committing
                  </p>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-apple-xl hover:bg-gray-200 dark:hover:bg-gray-600 tesla-transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      setShowCreateModal(false);
                    }}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-apple-xl hover:bg-blue-700 tesla-transition"
                  >
                    Create Version
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
