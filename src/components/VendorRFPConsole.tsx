import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Inbox, Clock, CheckCircle, DollarSign, Users, Calendar, MapPin, FileText, Send, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface RFP {
  id: string;
  rfp_number: string;
  request_type: string;
  party_profile: any;
  date_window: any;
  budget_range: any;
  vibe_preferences: any;
  status: string;
  response_deadline: string;
}

interface VendorRFPConsoleProps {
  vendorId: string;
}

export const VendorRFPConsole: React.FC<VendorRFPConsoleProps> = ({ vendorId }) => {
  const [rfps, setRfps] = useState<RFP[]>([]);
  const [selectedRfp, setSelectedRfp] = useState<RFP | null>(null);
  const [filter, setFilter] = useState<'open' | 'reviewing' | 'all'>('open');

  const [offerForm, setOfferForm] = useState({
    base_price: '',
    inclusions: [] as string[],
    exclusions: [] as string[],
    cancellation_policy: '',
    loop_discount: 0,
    notes: ''
  });

  useEffect(() => {
    loadRFPs();
  }, [vendorId, filter]);

  const loadRFPs = async () => {
    let query = supabase
      .from('para_rfps')
      .select('*')
      .contains('target_vendors', [vendorId]);

    if (filter !== 'all') {
      query = query.eq('status', filter);
    }

    const { data, error } = await query.order('issued_at', { ascending: false });

    if (!error && data) {
      setRfps(data);
    }
  };

  const handleSubmitOffer = async () => {
    if (!selectedRfp) return;

    const offerNumber = `OFFER-${Date.now()}`;
    const traceId = await generateTraceId();

    const { error } = await supabase
      .from('vendor_offers')
      .insert({
        offer_number: offerNumber,
        rfp_id: selectedRfp.id,
        vendor_id: vendorId,
        base_price: parseFloat(offerForm.base_price),
        inclusions: offerForm.inclusions,
        exclusions: offerForm.exclusions,
        availability: { status: 'available' },
        cancellation_policy: { terms: offerForm.cancellation_policy },
        loop_licensing_addenda: {
          discount_offered: offerForm.loop_discount,
          content_usage_rights: ['social_media', 'marketing'],
          approval_required: true,
          trace_id: traceId
        },
        trace_id: traceId,
        vendor_notes: offerForm.notes,
        status: 'pending'
      });

    if (!error) {
      alert('Offer submitted successfully!');
      setSelectedRfp(null);
      setOfferForm({
        base_price: '',
        inclusions: [],
        exclusions: [],
        cancellation_policy: '',
        loop_discount: 0,
        notes: ''
      });
      loadRFPs();
    }
  };

  const generateTraceId = async () => {
    const { data } = await supabase.rpc('generate_trace_id');
    return data || `TRACE-${Date.now()}`;
  };

  const formatBudget = (range: any) => {
    if (!range) return 'Not specified';
    return `$${range.min || 0} - $${range.max || 0}`;
  };

  const getDaysUntilDeadline = (deadline: string) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const days = Math.ceil((deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="premium-card p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Vendor RFP Console
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Review and respond to requests for proposals
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setFilter('open')}
              className={`px-4 py-2 rounded-apple-xl tesla-transition hover-scale ${
                filter === 'open'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              Open ({rfps.filter(r => r.status === 'open').length})
            </button>
            <button
              onClick={() => setFilter('reviewing')}
              className={`px-4 py-2 rounded-apple-xl tesla-transition hover-scale ${
                filter === 'reviewing'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              Reviewing
            </button>
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-apple-xl tesla-transition hover-scale ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              All
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Active RFPs
          </h2>

          {rfps.map((rfp, index) => {
            const daysLeft = getDaysUntilDeadline(rfp.response_deadline);

            return (
              <motion.div
                key={rfp.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedRfp(rfp)}
                className={`premium-card p-6 cursor-pointer hover-lift ${
                  selectedRfp?.id === rfp.id ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-bold text-gray-900 dark:text-white">
                        {rfp.rfp_number}
                      </span>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs rounded-apple-md shadow-tesla">
                        {rfp.request_type}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Issued: {new Date(rfp.date_window.start_date).toLocaleDateString()}
                    </p>
                  </div>

                  <div className={`px-3 py-1 rounded-apple-md text-xs font-medium shadow-tesla ${
                    daysLeft <= 1 ? 'bg-red-100 text-red-700' :
                    daysLeft <= 3 ? 'bg-orange-100 text-orange-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {daysLeft}d left
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {rfp.party_profile?.party_size || 'TBD'} people
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {formatBudget(rfp.budget_range)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>Respond by {new Date(rfp.response_deadline).toLocaleDateString()}</span>
                </div>
              </motion.div>
            );
          })}

          {rfps.length === 0 && (
            <div className="text-center py-12 glass-card">
              <Inbox className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 dark:text-gray-400">No RFPs to show</p>
            </div>
          )}
        </div>

        <div>
          {selectedRfp ? (
            <div className="premium-card p-6 sticky top-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Submit Offer
              </h2>

              <div className="space-y-4 mb-6">
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-apple-xl p-4 shadow-tesla">
                  <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
                    RFP Details
                  </h3>
                  <div className="space-y-2 text-sm text-blue-800 dark:text-blue-400">
                    <p><strong>Party Size:</strong> {selectedRfp.party_profile?.party_size || 'TBD'}</p>
                    <p><strong>Dates:</strong> {new Date(selectedRfp.date_window.start_date).toLocaleDateString()} - {new Date(selectedRfp.date_window.end_date).toLocaleDateString()}</p>
                    <p><strong>Budget:</strong> {formatBudget(selectedRfp.budget_range)}</p>
                    <p><strong>Vibe:</strong> {selectedRfp.vibe_preferences?.style || 'Not specified'}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Base Price ($)
                  </label>
                  <input
                    type="number"
                    value={offerForm.base_price}
                    onChange={(e) => setOfferForm({ ...offerForm, base_price: e.target.value })}
                    placeholder="2500"
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-apple-xl focus:ring-2 focus:ring-blue-500 tesla-transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    LOOP Discount (%)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    value={offerForm.loop_discount}
                    onChange={(e) => setOfferForm({ ...offerForm, loop_discount: Number(e.target.value) })}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mt-1">
                    <span>0%</span>
                    <span className="font-medium text-purple-600">{offerForm.loop_discount}% off for content rights</span>
                    <span>20%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Cancellation Policy
                  </label>
                  <select
                    value={offerForm.cancellation_policy}
                    onChange={(e) => setOfferForm({ ...offerForm, cancellation_policy: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-apple-xl tesla-transition"
                  >
                    <option value="">Select policy</option>
                    <option value="strict">Strict - 30 days notice</option>
                    <option value="moderate">Moderate - 14 days notice</option>
                    <option value="flexible">Flexible - 7 days notice</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    value={offerForm.notes}
                    onChange={(e) => setOfferForm({ ...offerForm, notes: e.target.value })}
                    placeholder="Special offerings, unique features, etc."
                    rows={3}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-apple-xl focus:ring-2 focus:ring-blue-500 tesla-transition"
                  />
                </div>
              </div>

              <button
                onClick={handleSubmitOffer}
                disabled={!offerForm.base_price || !offerForm.cancellation_policy}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-apple-xl hover:bg-blue-700 tesla-transition shadow-tesla hover:shadow-premium hover-scale disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Submit Offer
              </button>
            </div>
          ) : (
            <div className="glass-card p-12 text-center">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 dark:text-gray-400">
                Select an RFP to submit an offer
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
