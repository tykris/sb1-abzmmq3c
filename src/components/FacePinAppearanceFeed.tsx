import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  User,
  DollarSign,
  Clock,
  ChevronDown,
  CheckCircle,
  XCircle,
  Shirt,
  Copy,
  TrendingUp,
  MoreVertical,
  ExternalLink,
  Filter
} from 'lucide-react';
import { AppearanceFeedItem } from '../hooks/useFacePin';

interface FacePinAppearanceFeedProps {
  appearances: AppearanceFeedItem[];
  onViewContent: (contentId: string) => void;
  onSyncWardrobe: (contentId: string) => void;
}

export function FacePinAppearanceFeed({
  appearances,
  onViewContent,
  onSyncWardrobe
}: FacePinAppearanceFeedProps) {
  const [filter, setFilter] = useState<'all' | 'approved' | 'pending' | 'denied'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredAppearances = appearances.filter(app => {
    if (filter === 'all') return true;
    return app.approval_status === filter;
  });

  const totalEarnings = appearances.reduce((sum, app) => sum + app.earnings_total, 0);
  const totalViews = appearances.reduce((sum, app) => sum + app.view_count, 0);
  const totalClones = appearances.reduce((sum, app) => sum + app.clone_count, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'text-green-400 bg-green-500/20';
      case 'pending':
        return 'text-yellow-400 bg-yellow-500/20';
      case 'denied':
        return 'text-red-400 bg-red-500/20';
      default:
        return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return CheckCircle;
      case 'pending':
        return Clock;
      case 'denied':
        return XCircle;
      default:
        return Eye;
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl p-5 border border-purple-500/30"
        >
          <div className="flex items-center justify-between mb-3">
            <Eye className="h-6 w-6 text-purple-400" />
            <TrendingUp className="h-5 w-5 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {totalViews.toLocaleString()}
          </div>
          <p className="text-white/60 text-sm">Total Views</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl p-5 border border-green-500/30"
        >
          <div className="flex items-center justify-between mb-3">
            <DollarSign className="h-6 w-6 text-green-400" />
            <TrendingUp className="h-5 w-5 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            ${totalEarnings.toLocaleString()}
          </div>
          <p className="text-white/60 text-sm">Total Earnings</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-5 border border-blue-500/30"
        >
          <div className="flex items-center justify-between mb-3">
            <Copy className="h-6 w-6 text-blue-400" />
            <TrendingUp className="h-5 w-5 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {totalClones.toLocaleString()}
          </div>
          <p className="text-white/60 text-sm">Total Clones</p>
        </motion.div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {[
          { value: 'all', label: 'All Appearances', count: appearances.length },
          { value: 'approved', label: 'Approved', count: appearances.filter(a => a.approval_status === 'approved').length },
          { value: 'pending', label: 'Pending', count: appearances.filter(a => a.approval_status === 'pending').length },
          { value: 'denied', label: 'Denied', count: appearances.filter(a => a.approval_status === 'denied').length },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value as any)}
            className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
              filter === tab.value
                ? 'bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-lg'
                : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
            }`}
          >
            {tab.label}
            <span className="ml-2 px-2 py-0.5 rounded-full bg-white/20 text-xs">
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Appearances List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredAppearances.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-white/60"
            >
              <Eye className="h-12 w-12 mx-auto mb-3 opacity-40" />
              <p>No appearances found</p>
            </motion.div>
          ) : (
            filteredAppearances.map((appearance, index) => (
              <motion.div
                key={appearance.feed_id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                className="bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl border border-white/10 overflow-hidden hover:border-white/20 transition-all"
              >
                <div className="p-5">
                  <div className="flex items-start gap-4">
                    {/* Thumbnail */}
                    <div className="w-32 h-32 rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 flex-shrink-0 overflow-hidden relative group cursor-pointer"
                      onClick={() => onViewContent(appearance.content_id)}
                    >
                      {appearance.thumbnail_url ? (
                        <img
                          src={appearance.thumbnail_url}
                          alt={appearance.content_title || 'Content'}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Eye className="h-8 w-8 text-white/30 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-3">
                        <span className="text-white text-sm font-medium">View</span>
                      </div>
                    </div>

                    {/* Content Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="text-white font-semibold text-lg mb-1 truncate">
                            {appearance.content_title || 'Untitled Content'}
                          </h4>
                          <div className="flex items-center gap-2 text-sm text-white/60">
                            <User className="h-4 w-4" />
                            <span>by {appearance.uploader_name}</span>
                          </div>
                        </div>
                        <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                          <MoreVertical className="h-5 w-5 text-white/60" />
                        </button>
                      </div>

                      {/* Status Badge */}
                      <div className="flex items-center gap-2 mb-3">
                        {React.createElement(getStatusIcon(appearance.approval_status), {
                          className: `h-4 w-4 ${getStatusColor(appearance.approval_status).split(' ')[0]}`
                        })}
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appearance.approval_status)}`}>
                          {appearance.approval_status.charAt(0).toUpperCase() + appearance.approval_status.slice(1)}
                        </span>
                        {appearance.auto_synced_wardrobe && (
                          <span className="px-3 py-1 rounded-full text-xs font-medium text-purple-400 bg-purple-500/20 flex items-center gap-1">
                            <Shirt className="h-3 w-3" />
                            Wardrobe Synced
                          </span>
                        )}
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-3 gap-3 mb-3">
                        <div className="bg-white/5 rounded-lg p-2">
                          <div className="text-white/50 text-xs mb-1">Views</div>
                          <div className="text-white font-semibold">
                            {appearance.view_count.toLocaleString()}
                          </div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-2">
                          <div className="text-white/50 text-xs mb-1">Clones</div>
                          <div className="text-white font-semibold">
                            {appearance.clone_count.toLocaleString()}
                          </div>
                        </div>
                        <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-lg p-2 border border-green-500/20">
                          <div className="text-green-400/70 text-xs mb-1">Earned</div>
                          <div className="text-green-400 font-semibold">
                            ${appearance.earnings_total.toFixed(2)}
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => onViewContent(appearance.content_id)}
                          className="flex-1 py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-colors flex items-center justify-center gap-2"
                        >
                          <Eye className="h-4 w-4" />
                          View Content
                        </button>
                        {!appearance.auto_synced_wardrobe && appearance.approval_status === 'approved' && (
                          <button
                            onClick={() => onSyncWardrobe(appearance.content_id)}
                            className="py-2 px-3 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 text-sm font-medium transition-colors flex items-center gap-2"
                          >
                            <Shirt className="h-4 w-4" />
                            Sync Wardrobe
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Expandable Details */}
                  <button
                    onClick={() => setExpandedId(expandedId === appearance.feed_id ? null : appearance.feed_id)}
                    className="w-full mt-4 pt-4 border-t border-white/10 flex items-center justify-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
                  >
                    <span>More Details</span>
                    <motion.div
                      animate={{ rotate: expandedId === appearance.feed_id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {expandedId === appearance.feed_id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 space-y-3 text-sm">
                          <div className="flex justify-between items-center py-2 border-b border-white/10">
                            <span className="text-white/60">Content ID</span>
                            <span className="text-white/90 font-mono text-xs">
                              {appearance.content_id.slice(0, 8)}...
                            </span>
                          </div>
                          <div className="flex justify-between items-center py-2 border-b border-white/10">
                            <span className="text-white/60">Type</span>
                            <span className="text-white/90">{appearance.content_type}</span>
                          </div>
                          <div className="flex justify-between items-center py-2 border-b border-white/10">
                            <span className="text-white/60">Featured Date</span>
                            <span className="text-white/90">
                              {new Date(appearance.featured_at).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex justify-between items-center py-2">
                            <span className="text-white/60">Created</span>
                            <span className="text-white/90">
                              {new Date(appearance.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
