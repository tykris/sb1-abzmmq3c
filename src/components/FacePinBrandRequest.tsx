import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Handshake,
  DollarSign,
  TrendingUp,
  MessageSquare,
  Check,
  X,
  ChevronRight,
  Building2,
  Calendar,
  Eye,
  Percent
} from 'lucide-react';
import { BrandAppearanceRequest } from '../hooks/useFacePin';

interface FacePinBrandRequestProps {
  request: BrandAppearanceRequest;
  onAccept: () => void;
  onReject: () => void;
  onNegotiate: (message: string) => void;
}

export function FacePinBrandRequest({
  request,
  onAccept,
  onReject,
  onNegotiate
}: FacePinBrandRequestProps) {
  const [showNegotiation, setShowNegotiation] = useState(false);
  const [negotiationMessage, setNegotiationMessage] = useState('');
  const [expandedDetails, setExpandedDetails] = useState(false);

  const handleNegotiate = () => {
    if (negotiationMessage.trim()) {
      onNegotiate(negotiationMessage);
      setShowNegotiation(false);
      setNegotiationMessage('');
    }
  };

  const royaltyStructure = request.royalty_structure || {
    base_rate: 10,
    view_bonus: 0.001,
    sale_commission: 15
  };

  const expiresIn = Math.ceil(
    (new Date(request.expires_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-xl"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-lg">
            <Handshake className="h-8 w-8 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Building2 className="h-4 w-4 text-purple-600" />
              <span className="text-gray-600 text-sm font-medium">Brand Collaboration</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {request.brand_name || 'Premium Brand'}
            </h3>
            <p className="text-gray-700 text-sm font-medium">
              wants to feature you in their campaign
            </p>
          </div>
        </div>
        <div className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
          request.status === 'pending'
            ? 'bg-yellow-100 text-yellow-700 border-yellow-300'
            : request.status === 'negotiating'
            ? 'bg-blue-100 text-blue-700 border-blue-300'
            : 'bg-purple-100 text-purple-700 border-purple-300'
        }`}>
          {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
        </div>
      </div>

      {/* Offer Amount */}
      <div className="bg-green-50 rounded-2xl p-5 mb-6 border-2 border-green-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-gray-700 text-sm mb-2">
              <DollarSign className="h-4 w-4 text-green-600" />
              <span className="font-medium">Collaboration Offer</span>
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-1">
              ${request.offer_amount.toLocaleString()}
            </div>
            <p className="text-green-700 text-sm font-bold">
              + Royalties from all sales
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600 mb-1 font-medium">Plus Royalties</div>
            <div className="flex items-center gap-1 text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="font-bold text-lg">{royaltyStructure.sale_commission}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Message */}
      {request.brand_message && (
        <div className="bg-blue-50 rounded-xl p-4 mb-4 border border-blue-200">
          <div className="flex items-start gap-3">
            <MessageSquare className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-gray-800 text-sm leading-relaxed font-medium">
                "{request.brand_message}"
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Royalty Structure */}
      <div className="mb-6">
        <button
          onClick={() => setExpandedDetails(!expandedDetails)}
          className="w-full flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-200"
        >
          <div className="flex items-center gap-2 text-gray-900 font-semibold">
            <Percent className="h-5 w-5 text-purple-600" />
            <span>Royalty Structure Details</span>
          </div>
          <motion.div
            animate={{ rotate: expandedDetails ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronRight className="h-5 w-5 text-gray-600" />
          </motion.div>
        </button>

        <AnimatePresence>
          {expandedDetails && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 space-y-3 bg-white rounded-b-xl border-x border-b border-gray-200">
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-700 text-sm font-medium">Base Rate</span>
                  <span className="text-gray-900 font-bold">{royaltyStructure.base_rate}%</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-700 text-sm font-medium">Per-View Bonus</span>
                  <span className="text-gray-900 font-bold">${royaltyStructure.view_bonus}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-700 text-sm font-medium">Sale Commission</span>
                  <span className="text-gray-900 font-bold">{royaltyStructure.sale_commission}%</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-700 text-sm font-medium">Content Pieces</span>
                  <span className="text-gray-900 font-bold">{request.content_ids.length}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Expiration Notice */}
      <div className="bg-orange-50 rounded-xl p-3 mb-6 border border-orange-200 flex items-center gap-3">
        <Calendar className="h-5 w-5 text-orange-600 flex-shrink-0" />
        <p className="text-sm text-gray-800 font-medium">
          This offer expires in <strong className="text-gray-900">{expiresIn} day{expiresIn !== 1 ? 's' : ''}</strong>
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!showNegotiation ? (
          <motion.div
            key="actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-3 gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onAccept}
              className="col-span-2 py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <Check className="h-5 w-5" />
              Accept Offer
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onReject}
              className="py-3.5 rounded-xl bg-red-100 text-red-700 font-bold border-2 border-red-300 hover:bg-red-200 transition-colors flex items-center justify-center"
            >
              <X className="h-5 w-5" />
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="negotiation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            <textarea
              value={negotiationMessage}
              onChange={(e) => setNegotiationMessage(e.target.value)}
              placeholder="Share your counter-offer or request modifications..."
              className="w-full px-4 py-3 bg-white rounded-xl text-gray-900 placeholder-gray-400 border-2 border-gray-300 focus:border-purple-500 focus:outline-none resize-none"
              rows={4}
            />
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleNegotiate}
                disabled={!negotiationMessage.trim()}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send Negotiation
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowNegotiation(false)}
                className="px-6 py-3 rounded-xl bg-gray-100 text-gray-900 font-bold border-2 border-gray-300 hover:bg-gray-200 transition-colors"
              >
                Back
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {request.status === 'pending' && !showNegotiation && (
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => setShowNegotiation(true)}
          className="w-full mt-3 py-3 rounded-xl bg-gray-50 text-gray-900 font-semibold border-2 border-gray-200 hover:bg-gray-100 transition-all"
        >
          Request Collaboration Terms
        </motion.button>
      )}
    </motion.div>
  );
}
