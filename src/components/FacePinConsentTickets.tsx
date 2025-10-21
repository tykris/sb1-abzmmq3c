import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Edit3,
  Eye,
  DollarSign,
  Building2,
  Sparkles,
  ChevronRight,
  Calendar,
  User,
  AlertCircle,
  Shield
} from 'lucide-react';

interface ConsentTicket {
  ticket_id: string;
  detection_id: string;
  content_id: string;
  uploader_name: string;
  uploader_avatar?: string;
  content_title: string;
  content_thumbnail: string;
  consent_scope: 'organic' | 'commercial' | 'licensing' | 'ai_training' | 'all';
  status: 'pending' | 'approved' | 'rejected' | 'edit_requested' | 'expired';
  edit_action?: 'blur' | 'crop' | 'alias' | 'remove' | 'none';
  issued_at: string;
  expires_at: string;
  folder_id?: string;
}

interface FacePinConsentTicketsProps {
  userId: string;
  onClose: () => void;
}

const mockTickets: ConsentTicket[] = [
  {
    ticket_id: '1',
    detection_id: 'd1',
    content_id: 'c1',
    uploader_name: 'Sarah Chen',
    uploader_avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    content_title: 'Lagos Fashion Week - Opening Night',
    content_thumbnail: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400',
    consent_scope: 'organic',
    status: 'pending',
    issued_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    expires_at: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    ticket_id: '2',
    detection_id: 'd2',
    content_id: 'c2',
    uploader_name: 'Nike Africa',
    uploader_avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100',
    content_title: 'Air Max Campaign - Street Style',
    content_thumbnail: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400',
    consent_scope: 'commercial',
    status: 'pending',
    issued_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    expires_at: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    ticket_id: '3',
    detection_id: 'd3',
    content_id: 'c3',
    uploader_name: 'Marcus James',
    uploader_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    content_title: 'Summer Rooftop Party - Group Photo',
    content_thumbnail: 'https://images.unsplash.com/photo-1530099486328-e021101a494a?w=400',
    consent_scope: 'organic',
    status: 'approved',
    issued_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    expires_at: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const scopeConfig = {
  organic: { icon: Eye, label: 'Organic', color: 'blue', desc: 'Free social sharing' },
  commercial: { icon: DollarSign, label: 'Commercial', color: 'green', desc: 'Paid brand content' },
  licensing: { icon: Sparkles, label: 'Licensing', color: 'purple', desc: 'Marketplace resale' },
  ai_training: { icon: Building2, label: 'AI Training', color: 'orange', desc: 'AI model training' },
  all: { icon: Shield, label: 'Full Rights', color: 'red', desc: 'Complete usage rights' },
};

const statusConfig = {
  pending: { icon: Clock, label: 'Pending', color: 'yellow' },
  approved: { icon: CheckCircle2, label: 'Approved', color: 'green' },
  rejected: { icon: XCircle, label: 'Rejected', color: 'red' },
  edit_requested: { icon: Edit3, label: 'Edit Requested', color: 'purple' },
  expired: { icon: AlertCircle, label: 'Expired', color: 'gray' },
};

export function FacePinConsentTickets({ userId, onClose }: FacePinConsentTicketsProps) {
  const [tickets, setTickets] = useState<ConsentTicket[]>(mockTickets);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [selectedTicket, setSelectedTicket] = useState<ConsentTicket | null>(null);

  const filteredTickets = tickets.filter(
    (t) => filter === 'all' || t.status === filter
  );

  const pendingCount = tickets.filter((t) => t.status === 'pending').length;

  const handleApprove = (ticketId: string) => {
    setTickets(tickets.map(t =>
      t.ticket_id === ticketId ? { ...t, status: 'approved' as const } : t
    ));
    setSelectedTicket(null);
  };

  const handleReject = (ticketId: string) => {
    setTickets(tickets.map(t =>
      t.ticket_id === ticketId ? { ...t, status: 'rejected' as const } : t
    ));
    setSelectedTicket(null);
  };

  const handleEditRequest = (ticketId: string, action: 'blur' | 'crop' | 'alias' | 'remove') => {
    setTickets(tickets.map(t =>
      t.ticket_id === ticketId ? { ...t, status: 'edit_requested' as const, edit_action: action } : t
    ));
    setSelectedTicket(null);
  };

  const getTimeRemaining = (expiresAt: string) => {
    const diff = new Date(expiresAt).getTime() - Date.now();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    if (days > 0) return `${days}d ${hours}h remaining`;
    return `${hours}h remaining`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">Consent Tickets</h2>
              <p className="text-white/90 text-sm">Approve or deny face appearances</p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <XCircle className="h-6 w-6 text-white" />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-3 mt-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
              <div className="text-white/80 text-xs mb-1">Total</div>
              <div className="text-2xl font-bold text-white">{tickets.length}</div>
            </div>
            <div className="bg-yellow-500/30 backdrop-blur-sm rounded-xl p-3">
              <div className="text-white/80 text-xs mb-1">Pending</div>
              <div className="text-2xl font-bold text-white">{pendingCount}</div>
            </div>
            <div className="bg-green-500/30 backdrop-blur-sm rounded-xl p-3">
              <div className="text-white/80 text-xs mb-1">Approved</div>
              <div className="text-2xl font-bold text-white">
                {tickets.filter((t) => t.status === 'approved').length}
              </div>
            </div>
            <div className="bg-red-500/30 backdrop-blur-sm rounded-xl p-3">
              <div className="text-white/80 text-xs mb-1">Rejected</div>
              <div className="text-2xl font-bold text-white">
                {tickets.filter((t) => t.status === 'rejected').length}
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="border-b border-gray-200 px-6 py-4">
          <div className="flex gap-2">
            {(['all', 'pending', 'approved', 'rejected'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === f
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Tickets List */}
        <div className="overflow-y-auto" style={{ maxHeight: 'calc(90vh - 280px)' }}>
          <div className="p-6 space-y-4">
            {filteredTickets.map((ticket) => {
              const scope = scopeConfig[ticket.consent_scope];
              const status = statusConfig[ticket.status];
              const ScopeIcon = scope.icon;
              const StatusIcon = status.icon;

              return (
                <motion.div
                  key={ticket.ticket_id}
                  layout
                  className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200 hover:border-gray-300 transition-all"
                >
                  <div className="flex gap-4 p-4">
                    {/* Thumbnail */}
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={ticket.content_thumbnail}
                        alt={ticket.content_title}
                        className="w-full h-full object-cover"
                      />
                      <div className={`absolute top-2 right-2 w-6 h-6 rounded-full bg-${scope.color}-500 flex items-center justify-center`}>
                        <ScopeIcon className="h-3 w-3 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 truncate">
                            {ticket.content_title}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            {ticket.uploader_avatar && (
                              <img
                                src={ticket.uploader_avatar}
                                alt={ticket.uploader_name}
                                className="w-5 h-5 rounded-full"
                              />
                            )}
                            <span className="text-sm text-gray-600">{ticket.uploader_name}</span>
                          </div>
                        </div>

                        <div className={`flex items-center gap-1 px-3 py-1 rounded-full bg-${status.color}-100`}>
                          <StatusIcon className={`h-4 w-4 text-${status.color}-600`} />
                          <span className={`text-xs font-medium text-${status.color}-700`}>
                            {status.label}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <ScopeIcon className="h-3 w-3" />
                          <span>{scope.label}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{getTimeRemaining(ticket.expires_at)}</span>
                        </div>
                      </div>

                      {/* Actions */}
                      {ticket.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleApprove(ticket.ticket_id)}
                            className="flex-1 bg-green-500 hover:bg-green-600 text-white rounded-lg py-2 text-sm font-medium transition-colors"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(ticket.ticket_id)}
                            className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-lg py-2 text-sm font-medium transition-colors"
                          >
                            Reject
                          </button>
                          <button
                            onClick={() => setSelectedTicket(ticket)}
                            className="px-4 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg py-2 text-sm font-medium transition-colors flex items-center gap-1"
                          >
                            <Edit3 className="h-4 w-4" />
                            Edit
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {filteredTickets.length === 0 && (
              <div className="text-center py-12">
                <Clock className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No {filter !== 'all' ? filter : ''} consent tickets</p>
              </div>
            )}
          </div>
        </div>

        {/* Edit Modal */}
        <AnimatePresence>
          {selectedTicket && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedTicket(null)}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl p-6 max-w-md w-full"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4">Request Edit</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Choose how you'd like your face to appear in this content:
                </p>
                <div className="space-y-3">
                  {(['blur', 'crop', 'alias', 'remove'] as const).map((action) => (
                    <button
                      key={action}
                      onClick={() => handleEditRequest(selectedTicket.ticket_id, action)}
                      className="w-full bg-gray-100 hover:bg-gray-200 rounded-xl p-4 text-left transition-colors"
                    >
                      <div className="font-medium text-gray-900 capitalize">{action} Face</div>
                      <div className="text-xs text-gray-600 mt-1">
                        {action === 'blur' && 'Blur your face for privacy'}
                        {action === 'crop' && 'Remove you from the frame'}
                        {action === 'alias' && 'Show as anonymous'}
                        {action === 'remove' && 'Complete removal from content'}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
