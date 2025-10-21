import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, DollarSign, Shield, CheckCircle, X, MessageSquare, Zap, Award, AlertTriangle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Offer {
  id: string;
  offer_number: string;
  vendor_id: string;
  base_price: number;
  inclusions: string[];
  exclusions: string[];
  cancellation_policy: any;
  loop_licensing_addenda: any;
  fit_score: number;
  price_score: number;
  reliability_score: number;
  cancellation_score: number;
  overall_score: number;
  status: string;
  vendor?: {
    vendor_name: string;
    reliability_score: number;
  };
}

interface OfferComparisonPanelProps {
  rfpId: string;
  onSelectOffer: (offerId: string) => void;
  onCounterOffer: (offerId: string, counterType: string) => void;
}

export const OfferComparisonPanel: React.FC<OfferComparisonPanelProps> = ({
  rfpId,
  onSelectOffer,
  onCounterOffer
}) => {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'score' | 'price' | 'reliability'>('score');
  const [showCounterModal, setShowCounterModal] = useState(false);
  const [counterType, setCounterType] = useState<string>('');

  useEffect(() => {
    loadOffers();
  }, [rfpId]);

  const loadOffers = async () => {
    const { data, error } = await supabase
      .from('vendor_offers')
      .select(`
        *,
        vendor:vendor_id(vendor_name, reliability_score)
      `)
      .eq('rfp_id', rfpId)
      .in('status', ['pending', 'reviewed'])
      .order('overall_score', { ascending: false });

    if (!error && data) {
      setOffers(data as any);
    }
  };

  const handleAcceptOffer = async (offerId: string) => {
    await supabase
      .from('vendor_offers')
      .update({ status: 'accepted' })
      .eq('id', offerId);

    onSelectOffer(offerId);
    loadOffers();
  };

  const handleDeclineOffer = async (offerId: string) => {
    await supabase
      .from('vendor_offers')
      .update({ status: 'declined' })
      .eq('id', offerId);

    loadOffers();
  };

  const handleOneClickCounter = async (offerId: string, type: string) => {
    const offer = offers.find(o => o.id === offerId);
    if (!offer) return;

    const counterChanges: any = {};
    const currentTerms = {
      price: offer.base_price,
      inclusions: offer.inclusions,
      cancellation: offer.cancellation_policy
    };

    switch (type) {
      case 'price_match':
        const lowestPrice = Math.min(...offers.map(o => o.base_price));
        counterChanges.requested_price = lowestPrice;
        break;
      case 'remove_fee':
        counterChanges.remove_fees = ['resort', 'service'];
        break;
      case 'upgrade':
        counterChanges.upgrade = 'premium_room';
        break;
      case 'better_cancellation':
        counterChanges.cancellation = 'flexible';
        break;
    }

    await supabase
      .from('offer_negotiations')
      .insert({
        offer_id: offerId,
        initiated_by: 'user',
        counter_type: type,
        requested_changes: counterChanges,
        current_terms: currentTerms,
        proposed_terms: { ...currentTerms, ...counterChanges },
        status: 'pending'
      });

    await supabase
      .from('vendor_offers')
      .update({ status: 'countered' })
      .eq('id', offerId);

    onCounterOffer(offerId, type);
    loadOffers();
  };

  const sortedOffers = [...offers].sort((a, b) => {
    switch (sortBy) {
      case 'price':
        return a.base_price - b.base_price;
      case 'reliability':
        return (b.reliability_score || 0) - (a.reliability_score || 0);
      default:
        return (b.overall_score || 0) - (a.overall_score || 0);
    }
  });

  const getScoreColor = (score: number) => {
    if (score >= 0.85) return 'text-green-600 bg-green-100 dark:bg-green-900/30';
    if (score >= 0.70) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30';
    return 'text-red-600 bg-red-100 dark:bg-red-900/30';
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            Compare Offers
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {offers.length} {offers.length === 1 ? 'offer' : 'offers'} received
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setSortBy('score')}
            className={`px-3 py-1 text-sm rounded-apple-lg tesla-transition hover-scale ${
              sortBy === 'score'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            Best Match
          </button>
          <button
            onClick={() => setSortBy('price')}
            className={`px-3 py-1 text-sm rounded-apple-lg tesla-transition hover-scale ${
              sortBy === 'price'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            Lowest Price
          </button>
          <button
            onClick={() => setSortBy('reliability')}
            className={`px-3 py-1 text-sm rounded-apple-lg tesla-transition hover-scale ${
              sortBy === 'reliability'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            Most Reliable
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {sortedOffers.map((offer, index) => (
          <motion.div
            key={offer.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`premium-card p-6 hover-lift ${
              selectedOffer === offer.id
                ? 'border-purple-500 ring-2 ring-purple-200'
                : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                    {offer.vendor?.vendor_name || 'Vendor'}
                  </h4>
                  {index === 0 && sortBy === 'score' && (
                    <span className="px-2 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs rounded-apple-md flex items-center gap-1 shadow-tesla">
                      <Award className="w-3 h-3" />
                      Best Match
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {offer.offer_number}
                </p>
              </div>

              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {formatPrice(offer.base_price)}
                </div>
                {offer.loop_licensing_addenda?.discount_offered > 0 && (
                  <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs rounded-apple-md shadow-tesla">
                    -{offer.loop_licensing_addenda.discount_offered}% LOOP discount
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Overall</p>
                <div className={`px-2 py-1 rounded text-xs font-bold text-center ${getScoreColor(offer.overall_score)}`}>
                  {(offer.overall_score * 100).toFixed(0)}%
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Fit</p>
                <div className={`px-2 py-1 rounded text-xs font-bold text-center ${getScoreColor(offer.fit_score)}`}>
                  {(offer.fit_score * 100).toFixed(0)}%
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Price</p>
                <div className={`px-2 py-1 rounded text-xs font-bold text-center ${getScoreColor(offer.price_score)}`}>
                  {(offer.price_score * 100).toFixed(0)}%
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Reliability</p>
                <div className={`px-2 py-1 rounded text-xs font-bold text-center ${getScoreColor(offer.reliability_score)}`}>
                  {(offer.reliability_score * 100).toFixed(0)}%
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              {offer.inclusions && offer.inclusions.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Included:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {offer.inclusions.map((item, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs rounded"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Shield className="w-4 h-4" />
                <span>Cancellation: {offer.cancellation_policy?.terms || 'Standard'}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleAcceptOffer(offer.id)}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-apple-xl hover:bg-green-700 tesla-transition shadow-tesla hover:shadow-premium hover-scale flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Accept
              </button>

              <div className="relative">
                <button
                  onClick={() => {
                    setSelectedOffer(offer.id);
                    setShowCounterModal(true);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-apple-xl hover:bg-blue-700 tesla-transition shadow-tesla hover:shadow-premium hover-scale flex items-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  Counter
                </button>
              </div>

              <button
                onClick={() => handleDeclineOffer(offer.id)}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-apple-xl hover:bg-gray-200 dark:hover:bg-gray-600 tesla-transition hover-scale"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {offers.length === 0 && (
        <div className="text-center py-12 glass-card">
          <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400">No offers yet</p>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            Vendors are reviewing your RFP
          </p>
        </div>
      )}

      <AnimatePresence>
        {showCounterModal && selectedOffer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowCounterModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="premium-card p-6 max-w-md w-full shadow-premium"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Quick Counter-Offer
              </h3>

              <div className="space-y-3 mb-6">
                <button
                  onClick={() => {
                    handleOneClickCounter(selectedOffer, 'price_match');
                    setShowCounterModal(false);
                  }}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-apple-xl hover:bg-gray-100 dark:hover:bg-gray-600 tesla-transition hover-lift text-left"
                >
                  <div className="font-medium text-gray-900 dark:text-white">Match Best Price</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Request price match to lowest offer
                  </div>
                </button>

                <button
                  onClick={() => {
                    handleOneClickCounter(selectedOffer, 'remove_fee');
                    setShowCounterModal(false);
                  }}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-apple-xl hover:bg-gray-100 dark:hover:bg-gray-600 tesla-transition hover-lift text-left"
                >
                  <div className="font-medium text-gray-900 dark:text-white">Remove Resort Fee</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Ask to waive extra fees
                  </div>
                </button>

                <button
                  onClick={() => {
                    handleOneClickCounter(selectedOffer, 'upgrade');
                    setShowCounterModal(false);
                  }}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-apple-xl hover:bg-gray-100 dark:hover:bg-gray-600 tesla-transition hover-lift text-left"
                >
                  <div className="font-medium text-gray-900 dark:text-white">Upgrade Request</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Request room or service upgrade
                  </div>
                </button>

                <button
                  onClick={() => {
                    handleOneClickCounter(selectedOffer, 'better_cancellation');
                    setShowCounterModal(false);
                  }}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-apple-xl hover:bg-gray-100 dark:hover:bg-gray-600 tesla-transition hover-lift text-left"
                >
                  <div className="font-medium text-gray-900 dark:text-white">Better Cancellation</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Request more flexible terms
                  </div>
                </button>
              </div>

              <button
                onClick={() => setShowCounterModal(false)}
                className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-apple-xl hover:bg-gray-200 dark:hover:bg-gray-600 tesla-transition hover-scale"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
