import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  Shield,
  Eye,
  Flag,
  X,
  CheckCircle,
  ExternalLink,
  Ban
} from 'lucide-react';
import { FakeAccountReport } from '../hooks/useFacePin';

interface FacePinFakeAccountAlertProps {
  suspectedAccount: {
    account_id: string;
    account_name: string;
    detected_videos: number;
    confidence_score: number;
    sample_thumbnails: string[];
  };
  onReport: (evidenceIds: string[], notes: string) => void;
  onDismiss: () => void;
}

export function FacePinFakeAccountAlert({
  suspectedAccount,
  onReport,
  onDismiss
}: FacePinFakeAccountAlertProps) {
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportNotes, setReportNotes] = useState('');
  const [selectedEvidence, setSelectedEvidence] = useState<string[]>([]);

  const handleReport = () => {
    onReport(selectedEvidence, reportNotes);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-gradient-to-br from-red-500/20 via-orange-500/20 to-red-500/20 rounded-2xl p-6 border-2 border-red-500/30 shadow-xl"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="h-7 w-7 text-red-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              Potential Fake Account Detected
            </h3>
            <p className="text-white/70 text-sm">
              Videos containing your face were found on a suspicious account
            </p>
          </div>
        </div>
        <button
          onClick={onDismiss}
          className="p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="h-5 w-5 text-white/60" />
        </button>
      </div>

      {/* Account Info */}
      <div className="bg-black/30 rounded-xl p-4 mb-4 border border-red-500/20">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-white font-semibold">@{suspectedAccount.account_name}</span>
              <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-xs font-medium">
                Suspicious
              </span>
            </div>
            <p className="text-white/60 text-sm">
              {suspectedAccount.detected_videos} videos with your face
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-red-400">
              {suspectedAccount.confidence_score}%
            </div>
            <p className="text-xs text-white/50">Confidence</p>
          </div>
        </div>

        {/* Sample Thumbnails */}
        <div className="grid grid-cols-3 gap-2">
          {suspectedAccount.sample_thumbnails.map((thumb, idx) => (
            <div
              key={idx}
              className="aspect-video rounded-lg bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center overflow-hidden relative group cursor-pointer"
              onClick={() => {
                const evidenceId = `evidence-${idx}`;
                setSelectedEvidence(prev =>
                  prev.includes(evidenceId)
                    ? prev.filter(id => id !== evidenceId)
                    : [...prev, evidenceId]
                );
              }}
            >
              {thumb ? (
                <img src={thumb} alt={`Evidence ${idx + 1}`} className="w-full h-full object-cover" />
              ) : (
                <Eye className="h-6 w-6 text-white/30" />
              )}
              {selectedEvidence.includes(`evidence-${idx}`) && (
                <div className="absolute inset-0 bg-green-500/40 flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>

      {/* Warning Notice */}
      <div className="bg-orange-500/10 rounded-xl p-4 mb-4 border border-orange-500/20">
        <div className="flex items-start gap-3">
          <Shield className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-white/80">
            <p className="font-semibold mb-2 text-white">
              What happens when you report:
            </p>
            <ul className="space-y-1 text-white/70 text-xs">
              <li className="flex items-start gap-2">
                <Ban className="h-3 w-3 mt-0.5 flex-shrink-0 text-red-400" />
                <span>Monetization blocked immediately on flagged content</span>
              </li>
              <li className="flex items-start gap-2">
                <Eye className="h-3 w-3 mt-0.5 flex-shrink-0 text-blue-400" />
                <span>Content marked for manual review within 24 hours</span>
              </li>
              <li className="flex items-start gap-2">
                <Flag className="h-3 w-3 mt-0.5 flex-shrink-0 text-yellow-400" />
                <span>Account may be suspended if confirmed fake</span>
              </li>
              <li className="flex items-start gap-2">
                <Shield className="h-3 w-3 mt-0.5 flex-shrink-0 text-green-400" />
                <span>Your identity protection remains active</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!showReportForm ? (
          <motion.div
            key="initial"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowReportForm(true)}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold shadow-lg hover:shadow-red-500/25 transition-shadow flex items-center justify-center gap-2"
            >
              <Flag className="h-5 w-5" />
              Report Fake Account
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onDismiss}
              className="px-6 py-3 rounded-xl bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 transition-colors"
            >
              Dismiss
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="report-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div>
              <label className="text-white text-sm font-medium mb-2 block">
                Additional Details (Optional)
              </label>
              <textarea
                value={reportNotes}
                onChange={(e) => setReportNotes(e.target.value)}
                placeholder="Provide any additional context about this fake account..."
                className="w-full px-4 py-3 bg-black/30 rounded-xl text-white placeholder-white/40 border border-white/10 focus:border-red-500/50 focus:outline-none resize-none"
                rows={3}
              />
            </div>

            <div className="flex items-center gap-2 text-sm text-white/60">
              <CheckCircle className="h-4 w-4 text-green-400" />
              <span>
                {selectedEvidence.length} piece{selectedEvidence.length !== 1 ? 's' : ''} of evidence selected
              </span>
            </div>

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleReport}
                disabled={selectedEvidence.length === 0}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold shadow-lg hover:shadow-red-500/25 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Report
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowReportForm(false)}
                className="px-6 py-3 rounded-xl bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 transition-colors"
              >
                Back
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
