import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle,
  XCircle,
  Calendar,
  Clock,
  DollarSign,
  Users,
  MapPin,
  AlertTriangle,
  FileText,
  TrendingUp,
} from 'lucide-react';
import { CalendarEngine, HoldRequest, AvailabilityCheck } from '../services/calendarEngine';

interface HoldRequestPanelProps {
  request: HoldRequest;
  onClose: () => void;
  onStatusChange: () => void;
}

export default function HoldRequestPanel({
  request,
  onClose,
  onStatusChange,
}: HoldRequestPanelProps) {
  const [availability, setAvailability] = useState<AvailabilityCheck | null>(null);
  const [operatorNotes, setOperatorNotes] = useState(request.operator_notes || '');
  const [rejectionReason, setRejectionReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [actionInProgress, setActionInProgress] = useState(false);

  useEffect(() => {
    checkAvailability();
  }, [request]);

  const checkAvailability = async () => {
    setLoading(true);
    const result = await CalendarEngine.checkAvailability(
      new Date(request.preferred_start_date),
      new Date(request.preferred_end_date),
      request.event_type
    );
    setAvailability(result);
    setLoading(false);
  };

  const handleApprove = async () => {
    setActionInProgress(true);
    const success = await CalendarEngine.updateHoldStatus(
      request.id,
      'approved',
      operatorNotes
    );

    if (success) {
      onStatusChange();
      onClose();
    }
    setActionInProgress(false);
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      alert('Please provide a rejection reason');
      return;
    }

    setActionInProgress(true);
    const success = await CalendarEngine.updateHoldStatus(
      request.id,
      'rejected',
      operatorNotes,
      rejectionReason
    );

    if (success) {
      onStatusChange();
      onClose();
    }
    setActionInProgress(false);
  };

  const handleStartReview = async () => {
    setActionInProgress(true);
    await CalendarEngine.updateHoldStatus(request.id, 'reviewing');
    setActionInProgress(false);
    onStatusChange();
  };

  const getPriorityColor = (score: number) => {
    if (score >= 80) return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20';
    if (score >= 60)
      return 'text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/20';
    if (score >= 40)
      return 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/20';
    return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20';
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="premium-card p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <h2 className="text-apple-title font-bold text-gray-900 dark:text-white mb-2">
                {request.event_title}
              </h2>
              <p className="text-apple-body text-gray-600 dark:text-gray-400">
                Hold Request Review
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div
                className={`px-4 py-2 rounded-apple-lg font-bold ${getPriorityColor(
                  request.priority_score
                )}`}
              >
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  <span>Priority: {request.priority_score}</span>
                </div>
              </div>

              {request.is_urgent && (
                <div className="px-4 py-2 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-apple-lg font-bold">
                  🔥 URGENT
                </div>
              )}
            </div>
          </div>

          {/* Event Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-apple-xl">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-5 h-5 text-blue-500" />
                <span className="font-bold text-gray-900 dark:text-white">Date Range</span>
              </div>
              <p className="text-apple-body text-gray-700 dark:text-gray-300">
                {new Date(request.preferred_start_date).toLocaleDateString()} -{' '}
                {new Date(request.preferred_end_date).toLocaleDateString()}
              </p>
              {request.is_flexible && (
                <p className="text-apple-caption text-blue-600 dark:text-blue-400 mt-1">
                  Flexible ±{request.flexible_range_days} days
                </p>
              )}
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-apple-xl">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-5 h-5 text-purple-500" />
                <span className="font-bold text-gray-900 dark:text-white">Event Type</span>
              </div>
              <p className="text-apple-body text-gray-700 dark:text-gray-300 capitalize">
                {request.event_type}
              </p>
              <p className="text-apple-caption text-gray-600 dark:text-gray-400 mt-1">
                {request.hold_duration_hours}h hold duration
              </p>
            </div>

            {request.estimated_budget && (
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-apple-xl">
                <div className="flex items-center gap-3 mb-2">
                  <DollarSign className="w-5 h-5 text-green-500" />
                  <span className="font-bold text-gray-900 dark:text-white">Budget</span>
                </div>
                <p className="text-apple-body text-gray-700 dark:text-gray-300">
                  ${request.estimated_budget.toLocaleString()}
                </p>
              </div>
            )}

            {request.expected_attendance && (
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-apple-xl">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="w-5 h-5 text-cyan-500" />
                  <span className="font-bold text-gray-900 dark:text-white">Attendance</span>
                </div>
                <p className="text-apple-body text-gray-700 dark:text-gray-300">
                  {request.expected_attendance} guests
                </p>
              </div>
            )}

            {request.preferred_location_type && (
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-apple-xl">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="w-5 h-5 text-pink-500" />
                  <span className="font-bold text-gray-900 dark:text-white">Location Type</span>
                </div>
                <p className="text-apple-body text-gray-700 dark:text-gray-300 capitalize">
                  {request.preferred_location_type}
                </p>
                {request.preferred_venue_name && (
                  <p className="text-apple-caption text-gray-600 dark:text-gray-400 mt-1">
                    {request.preferred_venue_name}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Description */}
          {request.event_description && (
            <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-apple-xl">
              <div className="flex items-center gap-3 mb-2">
                <FileText className="w-5 h-5 text-gray-500" />
                <span className="font-bold text-gray-900 dark:text-white">Description</span>
              </div>
              <p className="text-apple-body text-gray-700 dark:text-gray-300">
                {request.event_description}
              </p>
            </div>
          )}

          {/* Urgency Reason */}
          {request.is_urgent && request.urgency_reason && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-apple-xl">
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <span className="font-bold text-red-900 dark:text-red-300">Urgency Reason</span>
              </div>
              <p className="text-apple-body text-red-700 dark:text-red-400">
                {request.urgency_reason}
              </p>
            </div>
          )}

          {/* Availability Check */}
          {loading ? (
            <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-apple-xl text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-2"></div>
              <p className="text-apple-caption text-gray-600 dark:text-gray-400">
                Checking availability...
              </p>
            </div>
          ) : availability ? (
            <div
              className={`mb-6 p-4 rounded-apple-xl border-2 ${
                availability.is_available
                  ? 'bg-green-50 dark:bg-green-900/10 border-green-500'
                  : 'bg-red-50 dark:bg-red-900/10 border-red-500'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                {availability.is_available ? (
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                )}
                <span
                  className={`font-bold text-lg ${
                    availability.is_available
                      ? 'text-green-900 dark:text-green-300'
                      : 'text-red-900 dark:text-red-300'
                  }`}
                >
                  {availability.is_available ? 'Date Available' : 'Date Blocked/Unavailable'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 text-apple-caption">
                <div>
                  <p
                    className={
                      availability.is_available
                        ? 'text-green-700 dark:text-green-400'
                        : 'text-red-700 dark:text-red-400'
                    }
                  >
                    Existing Events
                  </p>
                  <p
                    className={`text-2xl font-bold ${
                      availability.is_available
                        ? 'text-green-900 dark:text-green-300'
                        : 'text-red-900 dark:text-red-300'
                    }`}
                  >
                    {availability.existing_events_count}
                  </p>
                </div>

                <div>
                  <p
                    className={
                      availability.is_available
                        ? 'text-green-700 dark:text-green-400'
                        : 'text-red-700 dark:text-red-400'
                    }
                  >
                    Approved Holds
                  </p>
                  <p
                    className={`text-2xl font-bold ${
                      availability.is_available
                        ? 'text-green-900 dark:text-green-300'
                        : 'text-red-900 dark:text-red-300'
                    }`}
                  >
                    {availability.approved_holds_count}
                  </p>
                </div>

                {availability.capacity_limits.max_events_total && (
                  <div>
                    <p
                      className={
                        availability.is_available
                          ? 'text-green-700 dark:text-green-400'
                          : 'text-red-700 dark:text-red-400'
                      }
                    >
                      Capacity
                    </p>
                    <p
                      className={`text-2xl font-bold ${
                        availability.is_available
                          ? 'text-green-900 dark:text-green-300'
                          : 'text-red-900 dark:text-red-300'
                      }`}
                    >
                      {availability.capacity_limits.current_events_count || 0}/
                      {availability.capacity_limits.max_events_total}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : null}

          {/* Operator Notes */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
              Operator Notes (Internal)
            </label>
            <textarea
              value={operatorNotes}
              onChange={(e) => setOperatorNotes(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-apple-xl focus:outline-none focus:ring-2 focus:ring-blue-500 tesla-transition"
              placeholder="Add notes about this hold request..."
            />
          </div>

          {/* Rejection Reason (if rejecting) */}
          {request.hold_status === 'pending' && (
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                Rejection Reason (Required if rejecting)
              </label>
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                rows={2}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-apple-xl focus:outline-none focus:ring-2 focus:ring-red-500 tesla-transition"
                placeholder="Explain why this hold is being rejected..."
              />
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            {request.hold_status === 'pending' && (
              <>
                <button
                  onClick={handleStartReview}
                  disabled={actionInProgress}
                  className="flex-1 px-6 py-3 bg-blue-500 text-white rounded-apple-xl hover:bg-blue-600 tesla-transition hover-scale font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {actionInProgress ? 'Processing...' : 'Start Review'}
                </button>

                <button
                  onClick={handleApprove}
                  disabled={actionInProgress || !availability?.is_available}
                  className="flex-1 px-6 py-3 bg-green-500 text-white rounded-apple-xl hover:bg-green-600 tesla-transition hover-scale font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  {actionInProgress ? 'Processing...' : 'Approve Hold'}
                </button>

                <button
                  onClick={handleReject}
                  disabled={actionInProgress}
                  className="flex-1 px-6 py-3 bg-red-500 text-white rounded-apple-xl hover:bg-red-600 tesla-transition hover-scale font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <XCircle className="w-5 h-5" />
                  {actionInProgress ? 'Processing...' : 'Reject Hold'}
                </button>
              </>
            )}

            {request.hold_status === 'reviewing' && (
              <>
                <button
                  onClick={handleApprove}
                  disabled={actionInProgress || !availability?.is_available}
                  className="flex-1 px-6 py-3 bg-green-500 text-white rounded-apple-xl hover:bg-green-600 tesla-transition hover-scale font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  {actionInProgress ? 'Processing...' : 'Approve Hold'}
                </button>

                <button
                  onClick={handleReject}
                  disabled={actionInProgress}
                  className="flex-1 px-6 py-3 bg-red-500 text-white rounded-apple-xl hover:bg-red-600 tesla-transition hover-scale font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <XCircle className="w-5 h-5" />
                  {actionInProgress ? 'Processing...' : 'Reject Hold'}
                </button>
              </>
            )}

            <button
              onClick={onClose}
              className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-apple-xl hover:bg-gray-200 dark:hover:bg-gray-700 tesla-transition hover-scale font-bold"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
