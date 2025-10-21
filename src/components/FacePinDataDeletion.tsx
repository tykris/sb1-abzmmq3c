import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trash2,
  AlertTriangle,
  Shield,
  Database,
  Lock,
  Check,
  X,
  Info
} from 'lucide-react';
import { supabase } from '../lib/supabase';

interface FacePinDataDeletionProps {
  pinId: string;
  userId: string;
  onDeleted: () => void;
  onCancel: () => void;
}

export function FacePinDataDeletion({ pinId, userId, onDeleted, onCancel }: FacePinDataDeletionProps) {
  const [step, setStep] = useState<'confirm' | 'verify' | 'deleting' | 'complete'>('confirm');
  const [confirmText, setConfirmText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    if (confirmText !== 'DELETE MY DATA') {
      setError('Please type DELETE MY DATA exactly as shown');
      return;
    }

    setStep('deleting');
    setError(null);

    try {
      const { error: deleteError } = await supabase
        .from('face_pins')
        .delete()
        .eq('pin_id', pinId)
        .eq('user_id', userId);

      if (deleteError) throw deleteError;

      setStep('complete');
      setTimeout(() => {
        onDeleted();
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to delete Face Pin data');
      setStep('verify');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-3xl max-w-xl w-full border border-red-500/30 shadow-2xl"
      >
        <AnimatePresence mode="wait">
          {step === 'confirm' && (
            <motion.div
              key="confirm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="bg-gradient-to-br from-red-500/20 to-orange-500/20 p-6 rounded-t-3xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-red-500/30 flex items-center justify-center">
                    <AlertTriangle className="h-7 w-7 text-red-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Delete Face Pin Data</h2>
                    <p className="text-white/70 text-sm">This action cannot be undone</p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="bg-red-500/10 rounded-2xl p-4 border border-red-500/20">
                    <h3 className="text-white font-semibold mb-3">What will be deleted:</h3>
                    <ul className="space-y-2 text-sm text-white/70">
                      <li className="flex items-start gap-2">
                        <Database className="h-4 w-4 mt-0.5 flex-shrink-0 text-red-400" />
                        <span>Your facial recognition signature and all biometric data</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Shield className="h-4 w-4 mt-0.5 flex-shrink-0 text-red-400" />
                        <span>Detection history and appearance records</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Lock className="h-4 w-4 mt-0.5 flex-shrink-0 text-red-400" />
                        <span>All permission settings and preferences</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-yellow-500/10 rounded-2xl p-4 border border-yellow-500/20">
                    <h3 className="text-white font-semibold mb-3">What will NOT be deleted:</h3>
                    <ul className="space-y-2 text-sm text-white/70">
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 mt-0.5 flex-shrink-0 text-yellow-400" />
                        <span>Content you've already approved will remain published</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 mt-0.5 flex-shrink-0 text-yellow-400" />
                        <span>Earned royalties and payment history (stored separately)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 mt-0.5 flex-shrink-0 text-yellow-400" />
                        <span>Your user account and other FinePOSEY data</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-blue-500/10 rounded-2xl p-4 border border-blue-500/20">
                    <div className="flex items-start gap-3">
                      <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-white/80">
                        <p className="font-semibold mb-1">After Deletion:</p>
                        <p className="text-white/60">
                          Your face will no longer be detected in new content. Existing appearances will need to be managed manually. You can always register Face Pin again later.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={onCancel}
                    className="flex-1 py-3 rounded-xl bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setStep('verify')}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold hover:scale-[1.02] transition-transform"
                  >
                    Continue to Delete
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'verify' && (
            <motion.div
              key="verify"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="bg-gradient-to-br from-red-500/20 to-orange-500/20 p-6 rounded-t-3xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-red-500/30 flex items-center justify-center">
                    <Lock className="h-7 w-7 text-red-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Verify Deletion</h2>
                    <p className="text-white/70 text-sm">Type to confirm permanent deletion</p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="bg-red-500/10 rounded-2xl p-6 border-2 border-red-500/30">
                  <p className="text-white text-center mb-4">
                    Type <span className="font-bold text-red-400">DELETE MY DATA</span> to confirm
                  </p>
                  <input
                    type="text"
                    value={confirmText}
                    onChange={(e) => {
                      setConfirmText(e.target.value);
                      setError(null);
                    }}
                    placeholder="DELETE MY DATA"
                    className="w-full px-4 py-3 bg-black/40 rounded-xl text-white text-center font-semibold border border-red-500/30 focus:border-red-500 focus:outline-none placeholder-white/30"
                    autoFocus
                  />
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 text-red-400 text-sm text-center flex items-center justify-center gap-2"
                    >
                      <X className="h-4 w-4" />
                      {error}
                    </motion.div>
                  )}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep('confirm')}
                    className="flex-1 py-3 rounded-xl bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleDelete}
                    disabled={confirmText !== 'DELETE MY DATA'}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                  >
                    <Trash2 className="h-5 w-5" />
                    Permanently Delete
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'deleting' && (
            <motion.div
              key="deleting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-12 text-center space-y-6"
            >
              <div className="w-20 h-20 border-4 border-red-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Deleting Face Pin Data</h3>
                <p className="text-white/60">
                  Securely removing your biometric data and detection history...
                </p>
              </div>
            </motion.div>
          )}

          {step === 'complete' && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-12 text-center space-y-6"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto"
              >
                <Check className="h-10 w-10 text-white" />
              </motion.div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Data Deleted Successfully</h3>
                <p className="text-white/60">
                  Your Face Pin data has been permanently removed from FinePOSEY.<br />
                  Your facial biometric data is no longer stored.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
