import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, UserPlus, Mail, Check, X, DollarSign, Edit3, Trash2, Crown, Eye, Pencil } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Collaborator {
  id: string;
  user_id: string;
  role: 'owner' | 'editor' | 'viewer';
  invitation_status: 'pending' | 'accepted' | 'declined';
  cost_split_rules: {
    percentage?: number;
    fixed_amount?: number;
    categories?: string[];
  };
  user?: {
    email: string;
    full_name?: string;
  };
}

interface PARACollaborationPanelProps {
  planCanvasId: string;
  isOwner: boolean;
}

export const PARACollaborationPanel: React.FC<PARACollaborationPanelProps> = ({
  planCanvasId,
  isOwner
}) => {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'editor' | 'viewer'>('editor');
  const [costSplitPercent, setCostSplitPercent] = useState(50);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCollaborators();
  }, [planCanvasId]);

  const loadCollaborators = async () => {
    const { data, error } = await supabase
      .from('para_plan_collaborators')
      .select('*, user:user_id(*)')
      .eq('plan_canvas_id', planCanvasId);

    if (!error && data) {
      setCollaborators(data as any);
    }
  };

  const handleInvite = async () => {
    if (!inviteEmail) return;

    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // In a real app, you'd look up the user by email
      // For now, we'll create a pending invitation
      const { error } = await supabase
        .from('para_plan_collaborators')
        .insert({
          plan_canvas_id: planCanvasId,
          user_id: user.id, // Would be the invited user's ID
          invited_by: user.id,
          role: inviteRole,
          cost_split_rules: {
            percentage: costSplitPercent,
            categories: ['all']
          }
        });

      if (!error) {
        setInviteEmail('');
        setShowInviteModal(false);
        loadCollaborators();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveCollaborator = async (collaboratorId: string) => {
    await supabase
      .from('para_plan_collaborators')
      .delete()
      .eq('id', collaboratorId);

    loadCollaborators();
  };

  const handleUpdateCostSplit = async (collaboratorId: string, percentage: number) => {
    await supabase
      .from('para_plan_collaborators')
      .update({
        cost_split_rules: { percentage, categories: ['all'] }
      })
      .eq('id', collaboratorId);

    loadCollaborators();
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'owner': return <Crown className="w-4 h-4 text-yellow-500" />;
      case 'editor': return <Pencil className="w-4 h-4 text-blue-500" />;
      case 'viewer': return <Eye className="w-4 h-4 text-gray-500" />;
      default: return null;
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'owner': return 'Owner';
      case 'editor': return 'Can Edit';
      case 'viewer': return 'View Only';
      default: return role;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-apple-2xl p-6 shadow-tesla">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-apple-xl flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Collaborators
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {collaborators.length} {collaborators.length === 1 ? 'person' : 'people'}
            </p>
          </div>
        </div>

        {isOwner && (
          <button
            onClick={() => setShowInviteModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-apple-xl hover:bg-purple-700 tesla-transition"
          >
            <UserPlus className="w-4 h-4" />
            Invite
          </button>
        )}
      </div>

      <div className="space-y-3">
        {collaborators.map((collab) => (
          <motion.div
            key={collab.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-50 dark:bg-gray-700/50 rounded-apple-xl p-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {getRoleIcon(collab.role)}
                  <span className="font-medium text-gray-900 dark:text-white">
                    {collab.user?.email || 'User'}
                  </span>
                  {collab.invitation_status === 'pending' && (
                    <span className="px-2 py-0.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-xs rounded-apple-md">
                      Pending
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {getRoleLabel(collab.role)}
                </p>

                {collab.cost_split_rules?.percentage && (
                  <div className="mt-2 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {collab.cost_split_rules.percentage}% of costs
                    </span>
                  </div>
                )}
              </div>

              {isOwner && collab.role !== 'owner' && (
                <button
                  onClick={() => handleRemoveCollaborator(collab.id)}
                  className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-apple-lg tesla-transition"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showInviteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowInviteModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-800 rounded-apple-2xl p-6 max-w-md w-full shadow-2xl"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Invite Collaborator
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="friend@example.com"
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-apple-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Role
                  </label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as any)}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-apple-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="editor">Editor - Can make changes</option>
                    <option value="viewer">Viewer - View only</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Cost Split: {costSplitPercent}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={costSplitPercent}
                    onChange={(e) => setCostSplitPercent(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mt-1">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setShowInviteModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-apple-xl hover:bg-gray-200 dark:hover:bg-gray-600 tesla-transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleInvite}
                    disabled={loading || !inviteEmail}
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-apple-xl hover:bg-purple-700 tesla-transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Send Invite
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
