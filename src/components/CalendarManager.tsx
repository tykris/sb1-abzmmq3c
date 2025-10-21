import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  Plus,
  Filter,
  TrendingUp,
} from 'lucide-react';
import { CalendarEngine, HoldRequest } from '../services/calendarEngine';
import { useCalendar } from '../context/CalendarContext';

interface CalendarManagerProps {
  vendorId?: string;
  isOperatorView?: boolean;
}

export default function CalendarManager({ vendorId, isOperatorView = false }: CalendarManagerProps) {
  const { events } = useCalendar();
  const [holdRequests, setHoldRequests] = useState<HoldRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'expired'>('all');
  const [showNewHoldForm, setShowNewHoldForm] = useState(false);

  // Load hold requests
  useEffect(() => {
    loadHoldRequests();
  }, [filter, vendorId]);

  const loadHoldRequests = async () => {
    setLoading(true);
    const filters: any = {};

    if (filter !== 'all') {
      filters.status = filter;
    }

    if (vendorId) {
      filters.vendorId = vendorId;
    }

    const requests = await CalendarEngine.getHoldRequests(filters);
    setHoldRequests(requests);
    setLoading(false);
  };

  const handleDownloadICS = () => {
    CalendarEngine.downloadICSFile(events);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400';
      case 'reviewing':
        return 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400';
      case 'approved':
        return 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400';
      case 'rejected':
        return 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400';
      case 'expired':
        return 'bg-gray-100 dark:bg-gray-900/20 text-gray-700 dark:text-gray-400';
      case 'converted':
        return 'bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400';
      default:
        return 'bg-gray-100 dark:bg-gray-900/20 text-gray-700 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5" />;
      case 'rejected':
        return <XCircle className="w-5 h-5" />;
      case 'expired':
        return <Clock className="w-5 h-5" />;
      default:
        return <AlertCircle className="w-5 h-5" />;
    }
  };

  const getPriorityColor = (score: number) => {
    if (score >= 80) return 'text-red-600 dark:text-red-400';
    if (score >= 60) return 'text-orange-600 dark:text-orange-400';
    if (score >= 40) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-green-600 dark:text-green-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      {/* Header */}
      <div className="premium-card p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-apple-2xl flex items-center justify-center shadow-tesla">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-apple-title font-bold text-gray-900 dark:text-white">
                {isOperatorView ? 'Hold Request Management' : 'My Hold Requests'}
              </h1>
              <p className="text-apple-caption text-gray-600 dark:text-gray-400">
                {isOperatorView
                  ? 'Review and manage vendor hold requests'
                  : 'Request date holds for upcoming events'}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleDownloadICS}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-apple-xl hover:bg-gray-200 dark:hover:bg-gray-700 tesla-transition hover-scale flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span className="font-medium">Export .ics</span>
            </button>

            {!isOperatorView && (
              <button
                onClick={() => setShowNewHoldForm(true)}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-apple-xl shadow-tesla hover:shadow-premium tesla-transition hover-scale flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                <span className="font-bold">Request Hold</span>
              </button>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/10 rounded-apple-xl border border-yellow-200 dark:border-yellow-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-apple-caption text-yellow-700 dark:text-yellow-400 font-medium">
                Pending
              </span>
              <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            </div>
            <p className="text-2xl font-bold text-yellow-900 dark:text-yellow-300">
              {holdRequests.filter(h => h.hold_status === 'pending').length}
            </p>
          </div>

          <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-apple-xl border border-green-200 dark:border-green-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-apple-caption text-green-700 dark:text-green-400 font-medium">
                Approved
              </span>
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-2xl font-bold text-green-900 dark:text-green-300">
              {holdRequests.filter(h => h.hold_status === 'approved').length}
            </p>
          </div>

          <div className="p-4 bg-red-50 dark:bg-red-900/10 rounded-apple-xl border border-red-200 dark:border-red-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-apple-caption text-red-700 dark:text-red-400 font-medium">
                Rejected
              </span>
              <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <p className="text-2xl font-bold text-red-900 dark:text-red-300">
              {holdRequests.filter(h => h.hold_status === 'rejected').length}
            </p>
          </div>

          <div className="p-4 bg-gray-50 dark:bg-gray-900/10 rounded-apple-xl border border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-apple-caption text-gray-700 dark:text-gray-400 font-medium">
                Expired
              </span>
              <Clock className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-300">
              {holdRequests.filter(h => h.hold_status === 'expired').length}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mt-6">
          {(['all', 'pending', 'approved', 'expired'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-apple-lg tesla-transition text-sm font-medium capitalize ${
                filter === status
                  ? 'bg-blue-500 text-white shadow-tesla'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Hold Requests List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading hold requests...</p>
          </div>
        ) : holdRequests.length === 0 ? (
          <div className="premium-card p-12 text-center">
            <Calendar className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">No hold requests found</p>
          </div>
        ) : (
          holdRequests.map((request) => (
            <motion.div
              key={request.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="premium-card p-6 hover-lift"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-apple-body font-bold text-gray-900 dark:text-white">
                      {request.event_title}
                    </h3>

                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-apple-md text-sm font-medium ${getStatusColor(
                        request.hold_status
                      )}`}
                    >
                      {getStatusIcon(request.hold_status)}
                      {request.hold_status}
                    </span>

                    {request.is_urgent && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-apple-md text-sm font-medium">
                        🔥 Urgent
                      </span>
                    )}
                  </div>

                  {request.event_description && (
                    <p className="text-apple-caption text-gray-600 dark:text-gray-400 mb-3">
                      {request.event_description}
                    </p>
                  )}

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-apple-caption text-gray-600 dark:text-gray-400">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white mb-1">Start Date</p>
                      <p>{new Date(request.preferred_start_date).toLocaleDateString()}</p>
                    </div>

                    <div>
                      <p className="font-medium text-gray-900 dark:text-white mb-1">End Date</p>
                      <p>{new Date(request.preferred_end_date).toLocaleDateString()}</p>
                    </div>

                    <div>
                      <p className="font-medium text-gray-900 dark:text-white mb-1">Event Type</p>
                      <p className="capitalize">{request.event_type}</p>
                    </div>

                    <div>
                      <p className="font-medium text-gray-900 dark:text-white mb-1">
                        Priority Score
                      </p>
                      <div className="flex items-center gap-2">
                        <TrendingUp className={`w-4 h-4 ${getPriorityColor(request.priority_score)}`} />
                        <span className={`font-bold ${getPriorityColor(request.priority_score)}`}>
                          {request.priority_score}
                        </span>
                      </div>
                    </div>
                  </div>

                  {request.estimated_budget && (
                    <div className="mt-3 text-apple-caption">
                      <span className="text-gray-600 dark:text-gray-400">Estimated Budget: </span>
                      <span className="font-bold text-gray-900 dark:text-white">
                        ${request.estimated_budget.toLocaleString()}
                      </span>
                    </div>
                  )}

                  {request.hold_status === 'approved' && request.hold_expires_at && (
                    <div className="mt-3">
                      <HoldCountdown expiresAt={request.hold_expires_at} />
                    </div>
                  )}

                  {request.rejection_reason && (
                    <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-apple-lg">
                      <p className="text-sm font-medium text-red-900 dark:text-red-300">
                        Rejection Reason:
                      </p>
                      <p className="text-sm text-red-700 dark:text-red-400 mt-1">
                        {request.rejection_reason}
                      </p>
                    </div>
                  )}

                  {request.operator_notes && isOperatorView && (
                    <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 rounded-apple-lg">
                      <p className="text-sm font-medium text-blue-900 dark:text-blue-300">
                        Operator Notes:
                      </p>
                      <p className="text-sm text-blue-700 dark:text-blue-400 mt-1">
                        {request.operator_notes}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {isOperatorView && request.hold_status === 'pending' && (
                <div className="flex gap-3 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => {
                      /* TODO: Open review modal */
                    }}
                    className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-apple-lg hover:bg-blue-600 tesla-transition hover-scale font-medium"
                  >
                    Review
                  </button>
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

// Hold Countdown Timer Component
function HoldCountdown({ expiresAt }: { expiresAt: string }) {
  const [timeRemaining, setTimeRemaining] = useState('');
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const time = CalendarEngine.getTimeUntilExpiration(expiresAt);
      setIsExpired(time.is_expired);
      setTimeRemaining(CalendarEngine.formatTimeRemaining(expiresAt));
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [expiresAt]);

  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-apple-lg ${
        isExpired
          ? 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400'
          : 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
      }`}
    >
      <Clock className="w-4 h-4" />
      <span className="text-sm font-bold">
        {isExpired ? 'Expired' : `Expires in ${timeRemaining}`}
      </span>
    </div>
  );
}
