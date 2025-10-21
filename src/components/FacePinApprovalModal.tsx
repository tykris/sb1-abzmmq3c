import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Check,
  XCircle,
  DollarSign,
  Eye,
  AlertTriangle,
  Info,
  TrendingUp,
  Edit3,
  Crop,
  Circle
} from 'lucide-react';
import { AppearanceApproval } from '../hooks/useFacePin';

interface FacePinApprovalModalProps {
  approval: AppearanceApproval;
  onApprove: (monetize: boolean, royaltyPercentage: number) => void;
  onDeny: (reason?: string) => void;
  onRequestEdit: (editType: 'blur' | 'crop', notes: string) => void;
  onClose: () => void;
}

export function FacePinApprovalModal({
  approval,
  onApprove,
  onDeny,
  onRequestEdit,
  onClose
}: FacePinApprovalModalProps) {
  const [monetizeEnabled, setMonetizeEnabled] = useState(false);
  const [royaltyPercentage, setRoyaltyPercentage] = useState(5);
  const [denyReason, setDenyReason] = useState('');
  const [showDenyForm, setShowDenyForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editType, setEditType] = useState<'blur' | 'crop'>('blur');
  const [editNotes, setEditNotes] = useState('');

  const estimatedViews = 100000; // Mock data
  const estimatedEarnings = (estimatedViews * 0.02 * royaltyPercentage / 100).toFixed(2);

  const handleApprove = () => {
    onApprove(monetizeEnabled, royaltyPercentage);
    onClose();
  };

  const handleDeny = () => {
    onDeny(denyReason || 'User denied appearance');
    onClose();
  };

  const handleEditRequest = () => {
    onRequestEdit(editType, editNotes);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative h-48 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-blue-500/20 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="h-5 w-5 text-white" />
          </button>

          <div className="relative h-full flex items-center justify-center">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg mb-4">
                <Eye className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                You've Been Detected!
              </h2>
              <p className="text-white/80 text-sm">
                Approve or deny your appearance in this content
              </p>
            </div>
          </div>
        </div>

        {/* Content Preview */}
        <div className="p-6 space-y-6">
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <div className="flex items-start gap-4">
              <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                {approval.thumbnail_url ? (
                  <img
                    src={approval.thumbnail_url}
                    alt="Content preview"
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <Eye className="h-8 w-8 text-white/40" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-1">
                  {approval.content_title || 'Untitled Content'}
                </h3>
                <p className="text-white/60 text-sm mb-2">
                  Uploaded by {approval.uploader_name || 'Unknown User'}
                </p>
                <div className="flex items-center gap-4 text-xs text-white/50">
                  <span>Type: {approval.content_type || 'video'}</span>
                  <span>•</span>
                  <span>Expires: {new Date(approval.expires_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {showEditForm ? (
              <motion.div
                key="edit-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="bg-yellow-500/10 rounded-2xl p-4 border border-yellow-500/20">
                  <div className="flex items-start gap-3 mb-4">
                    <Edit3 className="h-6 w-6 text-yellow-400 flex-shrink-0" />
                    <div>
                      <h4 className="text-white font-semibold mb-1">Request Edit</h4>
                      <p className="text-white/60 text-sm">
                        Ask the uploader to blur or crop your face from the content
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setEditType('blur')}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          editType === 'blur'
                            ? 'border-yellow-500 bg-yellow-500/20'
                            : 'border-white/10 bg-white/5 hover:border-white/20'
                        }`}
                      >
                        <Circle className="h-6 w-6 text-yellow-400 mx-auto mb-2" style={{ filter: 'blur(2px)' }} />
                        <div className="text-white font-semibold text-sm">Blur Face</div>
                        <div className="text-white/50 text-xs mt-1">Face will be blurred</div>
                      </button>
                      <button
                        onClick={() => setEditType('crop')}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          editType === 'crop'
                            ? 'border-yellow-500 bg-yellow-500/20'
                            : 'border-white/10 bg-white/5 hover:border-white/20'
                        }`}
                      >
                        <Crop className="h-6 w-6 text-yellow-400 mx-auto mb-2" />
                        <div className="text-white font-semibold text-sm">Crop Out</div>
                        <div className="text-white/50 text-xs mt-1">Remove from frame</div>
                      </button>
                    </div>

                    <textarea
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      placeholder="Additional notes for the uploader (optional)"
                      className="w-full px-4 py-3 bg-black/20 rounded-xl text-white placeholder-white/40 border border-white/10 focus:border-yellow-500/50 focus:outline-none resize-none"
                      rows={3}
                    />
                  </div>
                </div>

                <div className="bg-blue-500/10 rounded-xl p-3 border border-blue-500/20">
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-white/80">
                      The uploader will be notified of your edit request. Content will remain private until they comply or you approve.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleEditRequest}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold shadow-lg hover:shadow-yellow-500/25 transition-shadow"
                  >
                    Send Edit Request
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowEditForm(false)}
                    className="px-6 py-3 rounded-xl bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    Back
                  </motion.button>
                </div>
              </motion.div>
            ) : !showDenyForm ? (
              <motion.div
                key="approve-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* Monetization Toggle */}
                <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl p-4 border border-green-500/20">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                        <DollarSign className="h-5 w-5 text-green-400" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Enable Royalties</h4>
                        <p className="text-white/60 text-sm">Earn from this appearance</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setMonetizeEnabled(!monetizeEnabled)}
                      className={`relative w-14 h-7 rounded-full transition-colors ${
                        monetizeEnabled ? 'bg-green-500' : 'bg-white/20'
                      }`}
                    >
                      <motion.div
                        className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-lg"
                        animate={{ x: monetizeEnabled ? 28 : 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    </button>
                  </div>

                  {monetizeEnabled && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="space-y-3"
                    >
                      <div>
                        <label className="text-white/80 text-sm mb-2 block">
                          Royalty Percentage: {royaltyPercentage}%
                        </label>
                        <input
                          type="range"
                          min="1"
                          max="25"
                          value={royaltyPercentage}
                          onChange={(e) => setRoyaltyPercentage(Number(e.target.value))}
                          className="w-full accent-green-500"
                        />
                        <div className="flex justify-between text-xs text-white/50 mt-1">
                          <span>1%</span>
                          <span>25%</span>
                        </div>
                      </div>

                      <div className="bg-black/20 rounded-xl p-3 space-y-2">
                        <div className="flex items-center gap-2 text-sm text-white/80">
                          <TrendingUp className="h-4 w-4 text-green-400" />
                          <span>Estimated Earnings</span>
                        </div>
                        <div className="text-2xl font-bold text-green-400">
                          ${estimatedEarnings}
                        </div>
                        <p className="text-xs text-white/50">
                          Based on {estimatedViews.toLocaleString()} estimated views
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Info Notice */}
                <div className="bg-blue-500/10 rounded-xl p-3 border border-blue-500/20">
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-white/80">
                      <p className="mb-1">
                        <strong>What happens when you approve:</strong>
                      </p>
                      <ul className="list-disc list-inside text-xs text-white/60 space-y-1">
                        <li>Content will remain published</li>
                        <li>Your wardrobe items will auto-sync</li>
                        {monetizeEnabled && <li>You'll earn royalties from affiliate sales</li>}
                        <li>You can revoke approval anytime</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleApprove}
                      className="flex-1 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-lg hover:shadow-green-500/25 transition-shadow flex items-center justify-center gap-2"
                    >
                      <Check className="h-5 w-5" />
                      Approve Appearance
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setShowDenyForm(true)}
                      className="flex-1 py-3 rounded-xl bg-red-500/20 text-red-400 font-semibold border border-red-500/30 hover:bg-red-500/30 transition-colors flex items-center justify-center gap-2"
                    >
                      <XCircle className="h-5 w-5" />
                      Deny
                    </motion.button>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowEditForm(true)}
                    className="w-full py-3 rounded-xl bg-yellow-500/20 text-yellow-400 font-semibold border border-yellow-500/30 hover:bg-yellow-500/30 transition-colors flex items-center justify-center gap-2"
                  >
                    <Edit3 className="h-5 w-5" />
                    Request Edit (Blur/Crop)
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="deny-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="bg-red-500/10 rounded-2xl p-4 border border-red-500/20">
                  <div className="flex items-start gap-3 mb-4">
                    <AlertTriangle className="h-6 w-6 text-red-400 flex-shrink-0" />
                    <div>
                      <h4 className="text-white font-semibold mb-1">Deny Appearance</h4>
                      <p className="text-white/60 text-sm">
                        The content will be flagged for review and may be muted or blurred
                      </p>
                    </div>
                  </div>

                  <textarea
                    value={denyReason}
                    onChange={(e) => setDenyReason(e.target.value)}
                    placeholder="Reason for denial (optional)"
                    className="w-full px-4 py-3 bg-black/20 rounded-xl text-white placeholder-white/40 border border-white/10 focus:border-red-500/50 focus:outline-none resize-none"
                    rows={3}
                  />
                </div>

                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDeny}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold shadow-lg hover:shadow-red-500/25 transition-shadow"
                  >
                    Confirm Denial
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowDenyForm(false)}
                    className="px-6 py-3 rounded-xl bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    Back
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
