import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Check,
  X,
  Edit3,
  Eye,
  EyeOff,
  DollarSign,
  Clock,
  AlertCircle,
  ChevronRight,
  Blur,
  Crop,
  UserX,
  FileText,
  Zap
} from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ConsentTicket {
  ticket_id: string;
  detection_id: string;
  user_id: string;
  content_id: string;
  folder_id?: string;
  uploader_id: string;
  uploader_name?: string;
  content_title?: string;
  thumbnail_url?: string;
  consent_scope: 'organic' | 'commercial' | 'licensing' | 'ai_training' | 'all';
  status: 'pending' | 'approved' | 'rejected' | 'edit_requested' | 'expired';
  edit_action?: 'blur' | 'crop' | 'alias' | 'remove' | 'none';
  edit_notes?: string;
  issued_at: string;
  expires_at: string;
  renewable: boolean;
}

interface FacePinConsentTicketWorkflowProps {
  userId: string;
  onTicketProcessed?: () => void;
}

const scopeColors = {
  organic: 'bg-green-500',
  commercial: 'bg-yellow-500',
  licensing: 'bg-purple-500',
  ai_training: 'bg-cyan-500',
  all: 'bg-blue-500'
};

const scopeLabels = {
  organic: 'Free Social Sharing',
  commercial: 'Paid Brand Content',
  licensing: 'Marketplace/Resale',
  ai_training: 'AI Model Training',
  all: 'Full Rights'
};

export const FacePinConsentTicketWorkflow: React.FC<FacePinConsentTicketWorkflowProps> = ({
  userId,
  onTicketProcessed
}) => {
  const [tickets, setTickets] = useState<ConsentTicket[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<ConsentTicket | null>(null);
  const [showDecisionModal, setShowDecisionModal] = useState(false);
  const [showEditOptions, setShowEditOptions] = useState(false);
  const [editAction, setEditAction] = useState<'blur' | 'crop' | 'alias' | 'remove'>('blur');
  const [editNotes, setEditNotes] = useState('');
  const [monetizationOptIn, setMonetizationOptIn] = useState(false);
  const [royaltyPercentage, setRoyaltyPercentage] = useState(5);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  const loadTickets = async () => {
    try {
      const { data, error } = await supabase
        .from('face_pin_consent_tickets')
        .select('*')
        .eq('user_id', userId)
        .eq('status', 'pending')
        .order('issued_at', { ascending: false });

      if (error) throw error;
      setTickets(data || []);
    } catch (err) {
      console.error('Error loading consent tickets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();

    const subscription = supabase
      .channel('consent_tickets_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'face_pin_consent_tickets',
          filter: `user_id=eq.${userId}`
        },
        () => {
          loadTickets();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [userId]);

  const handleApprove = async () => {
    if (!selectedTicket) return;

    setProcessing(true);
    try {
      const { error } = await supabase
        .from('face_pin_consent_tickets')
        .update({
          status: 'approved',
          responded_at: new Date().toISOString()
        })
        .eq('ticket_id', selectedTicket.ticket_id);

      if (error) throw error;

      if (selectedTicket.approval_id) {
        await supabase
          .from('appearance_approvals')
          .update({
            status: 'approved',
            monetization_opted_in: monetizationOptIn,
            royalty_percentage: royaltyPercentage,
            responded_at: new Date().toISOString()
          })
          .eq('approval_id', selectedTicket.approval_id);
      }

      await loadTickets();
      setShowDecisionModal(false);
      setSelectedTicket(null);
      onTicketProcessed?.();
    } catch (err) {
      console.error('Error approving ticket:', err);
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!selectedTicket) return;

    setProcessing(true);
    try {
      const { error } = await supabase
        .from('face_pin_consent_tickets')
        .update({
          status: 'rejected',
          responded_at: new Date().toISOString()
        })
        .eq('ticket_id', selectedTicket.ticket_id);

      if (error) throw error;

      if (selectedTicket.approval_id) {
        await supabase
          .from('appearance_approvals')
          .update({
            status: 'denied',
            responded_at: new Date().toISOString()
          })
          .eq('approval_id', selectedTicket.approval_id);
      }

      await loadTickets();
      setShowDecisionModal(false);
      setSelectedTicket(null);
      onTicketProcessed?.();
    } catch (err) {
      console.error('Error rejecting ticket:', err);
    } finally {
      setProcessing(false);
    }
  };

  const handleRequestEdit = async () => {
    if (!selectedTicket) return;

    setProcessing(true);
    try {
      const { error: ticketError } = await supabase
        .from('face_pin_consent_tickets')
        .update({
          status: 'edit_requested',
          edit_action: editAction,
          edit_notes: editNotes,
          responded_at: new Date().toISOString()
        })
        .eq('ticket_id', selectedTicket.ticket_id);

      if (ticketError) throw ticketError;

      const { error: editError } = await supabase
        .from('face_pin_edit_requests')
        .insert({
          detection_id: selectedTicket.detection_id,
          consent_ticket_id: selectedTicket.ticket_id,
          user_id: userId,
          content_id: selectedTicket.content_id,
          edit_action: editAction,
          edit_notes: editNotes,
          status: 'pending'
        });

      if (editError) throw editError;

      await loadTickets();
      setShowEditOptions(false);
      setShowDecisionModal(false);
      setSelectedTicket(null);
      onTicketProcessed?.();
    } catch (err) {
      console.error('Error requesting edit:', err);
    } finally {
      setProcessing(false);
    }
  };

  const getTimeRemaining = (expiresAt: string) => {
    const now = new Date();
    const expiry = new Date(expiresAt);
    const diff = expiry.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ${hours % 24}h`;
    if (hours > 0) return `${hours}h`;
    return 'Expiring soon';
  };

  const editOptions = [
    { value: 'blur', icon: Blur, label: 'Blur Face', description: 'Apply blur effect to your face' },
    { value: 'crop', icon: Crop, label: 'Crop Out', description: 'Remove you from frame' },
    { value: 'alias', icon: UserX, label: 'Show as Anonymous', description: 'Hide your identity' },
    { value: 'remove', icon: X, label: 'Complete Removal', description: 'Remove content entirely' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-purple-500" />
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Consent Tickets
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {tickets.length} pending approval{tickets.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </div>

      {tickets.length === 0 ? (
        <div className="text-center py-12">
          <Shield className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No pending consent requests</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
            You'll be notified when someone wants to use your Face Pin
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {tickets.map((ticket) => (
            <motion.div
              key={ticket.ticket_id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {ticket.thumbnail_url && (
                  <img
                    src={ticket.thumbnail_url}
                    alt="Content"
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                )}

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {ticket.content_title || 'Untitled Content'}
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        by {ticket.uploader_name || 'Unknown User'}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${scopeColors[ticket.consent_scope]}`}>
                      {scopeLabels[ticket.consent_scope]}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{getTimeRemaining(ticket.expires_at)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedTicket(ticket);
                        setShowDecisionModal(true);
                      }}
                      className="flex-1 bg-green-500 text-white py-2 px-4 rounded-xl font-semibold hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        setSelectedTicket(ticket);
                        setShowEditOptions(true);
                        setShowDecisionModal(true);
                      }}
                      className="flex-1 bg-yellow-500 text-white py-2 px-4 rounded-xl font-semibold hover:bg-yellow-600 transition-colors flex items-center justify-center gap-2"
                    >
                      <Edit3 className="w-4 h-4" />
                      Request Edit
                    </button>
                    <button
                      onClick={() => {
                        setSelectedTicket(ticket);
                        handleReject();
                      }}
                      className="flex-1 bg-red-500 text-white py-2 px-4 rounded-xl font-semibold hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showDecisionModal && selectedTicket && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => {
              setShowDecisionModal(false);
              setShowEditOptions(false);
              setSelectedTicket(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-900 rounded-3xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto"
            >
              {!showEditOptions ? (
                <>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    Approve Appearance?
                  </h3>

                  {selectedTicket.thumbnail_url && (
                    <img
                      src={selectedTicket.thumbnail_url}
                      alt="Content"
                      className="w-full h-48 object-cover rounded-2xl mb-4"
                    />
                  )}

                  <div className="mb-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-2xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      <span className="font-semibold text-gray-900 dark:text-white">
                        Consent Scope
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {scopeLabels[selectedTicket.consent_scope]}
                    </p>
                  </div>

                  <div className="mb-6 space-y-4">
                    <label className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl cursor-pointer">
                      <div className="flex items-center gap-3">
                        <DollarSign className="w-5 h-5 text-green-500" />
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            Enable Monetization
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Earn royalties from this appearance
                          </p>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={monetizationOptIn}
                        onChange={(e) => setMonetizationOptIn(e.target.checked)}
                        className="w-5 h-5 rounded text-green-500 focus:ring-green-500"
                      />
                    </label>

                    {monetizationOptIn && (
                      <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl">
                        <label className="block mb-2">
                          <span className="text-sm font-semibold text-gray-900 dark:text-white">
                            Royalty Percentage: {royaltyPercentage}%
                          </span>
                        </label>
                        <input
                          type="range"
                          min="1"
                          max="50"
                          value={royaltyPercentage}
                          onChange={(e) => setRoyaltyPercentage(Number(e.target.value))}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                          <span>1%</span>
                          <span>50%</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setShowDecisionModal(false);
                        setSelectedTicket(null);
                      }}
                      className="flex-1 py-3 px-4 rounded-xl font-semibold bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      disabled={processing}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleApprove}
                      disabled={processing}
                      className="flex-1 py-3 px-4 rounded-xl font-semibold bg-green-500 text-white hover:bg-green-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {processing ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Check className="w-5 h-5" />
                          Approve
                        </>
                      )}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    Request Edit
                  </h3>

                  <div className="space-y-3 mb-6">
                    {editOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setEditAction(option.value as any)}
                        className={`w-full p-4 rounded-2xl border-2 transition-all ${
                          editAction === option.value
                            ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <option.icon className={`w-5 h-5 ${editAction === option.value ? 'text-purple-600 dark:text-purple-400' : 'text-gray-400'}`} />
                          <div className="text-left flex-1">
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {option.label}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {option.description}
                            </p>
                          </div>
                          {editAction === option.value && (
                            <Check className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="mb-6">
                    <label className="block mb-2 text-sm font-semibold text-gray-900 dark:text-white">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      placeholder="Explain your edit request..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      rows={3}
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setShowEditOptions(false);
                        setEditNotes('');
                      }}
                      className="flex-1 py-3 px-4 rounded-xl font-semibold bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      disabled={processing}
                    >
                      Back
                    </button>
                    <button
                      onClick={handleRequestEdit}
                      disabled={processing}
                      className="flex-1 py-3 px-4 rounded-xl font-semibold bg-yellow-500 text-white hover:bg-yellow-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {processing ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Edit3 className="w-5 h-5" />
                          Send Request
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
