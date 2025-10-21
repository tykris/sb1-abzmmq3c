import React, { useState } from 'react';
import { Zap, Calendar, TrendingDown, CheckCircle, X, Clock, BarChart3 } from 'lucide-react';

interface WorkloadSuggestion {
  id: string;
  suggestionType: 'queue_excess' | 'schedule_spacing' | 'take_break' | 'reduce_commitments';
  triggerReason: string;
  suggestionMessage: string;
  recommendedAction: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  currentMetrics: {
    povsIn24h: number;
    pendingRequests: number;
    activeCollabs: number;
  };
  autoApplied: boolean;
  expiresAt: string;
}

export default function AIWorkloadBalancer() {
  const [suggestions, setSuggestions] = useState<WorkloadSuggestion[]>([
    {
      id: '1',
      suggestionType: 'queue_excess',
      triggerReason: 'spike_detected',
      suggestionMessage: "You've published 6 POVs in 24 hours — want me to queue the rest?",
      recommendedAction: 'Enable auto-queue for excess POVs to maintain sustainable pace',
      priority: 'high',
      currentMetrics: {
        povsIn24h: 6,
        pendingRequests: 12,
        activeCollabs: 8,
      },
      autoApplied: false,
      expiresAt: 'in 6 hours',
    },
    {
      id: '2',
      suggestionType: 'schedule_spacing',
      triggerReason: 'sustained_high',
      suggestionMessage: 'You have 4 POVs ready. I can space them out over the next 48 hours for better reach.',
      recommendedAction: 'Automated scheduling to optimize engagement timing',
      priority: 'medium',
      currentMetrics: {
        povsIn24h: 6,
        pendingRequests: 12,
        activeCollabs: 8,
      },
      autoApplied: false,
      expiresAt: 'in 12 hours',
    },
  ]);

  const [expandedSuggestion, setExpandedSuggestion] = useState<string | null>(null);

  const activityData = {
    today: {
      povsPublished: 6,
      povsDrafted: 3,
      handoffsAccepted: 4,
      requestsReceived: 15,
      requestsPending: 12,
    },
    lastWeek: {
      avgPovsPerDay: 2.1,
      totalRevenue: 3240,
    },
  };

  const handleAccept = (suggestionId: string) => {
    console.log('Accepted suggestion:', suggestionId);
    setSuggestions(suggestions.filter(s => s.id !== suggestionId));
  };

  const handleDismiss = (suggestionId: string) => {
    console.log('Dismissed suggestion:', suggestionId);
    setSuggestions(suggestions.filter(s => s.id !== suggestionId));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-50 border-red-300 text-red-900';
      case 'high': return 'bg-orange-50 border-orange-300 text-orange-900';
      case 'medium': return 'bg-blue-50 border-blue-300 text-blue-900';
      default: return 'bg-gray-50 border-gray-300 text-gray-900';
    }
  };

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case 'queue_excess': return <Zap className="w-6 h-6" />;
      case 'schedule_spacing': return <Calendar className="w-6 h-6" />;
      case 'take_break': return <Clock className="w-6 h-6" />;
      case 'reduce_commitments': return <TrendingDown className="w-6 h-6" />;
      default: return <BarChart3 className="w-6 h-6" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">AI Workload Balancer</h2>
          </div>
          <p className="text-gray-600">
            Taste AI monitors your activity and suggests smart pacing to maximize reach while preventing burnout.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="text-2xl font-bold text-blue-900">{activityData.today.povsPublished}</div>
            <div className="text-sm text-blue-700">POVs Today</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="text-2xl font-bold text-gray-900">{activityData.today.povsDrafted}</div>
            <div className="text-sm text-gray-600">Drafts Ready</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="text-2xl font-bold text-gray-900">{activityData.today.handoffsAccepted}</div>
            <div className="text-sm text-gray-600">Handoffs Accepted</div>
          </div>
          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
            <div className="text-2xl font-bold text-amber-900">{activityData.today.requestsPending}</div>
            <div className="text-sm text-amber-700">Pending Requests</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="text-2xl font-bold text-gray-900">{activityData.lastWeek.avgPovsPerDay}</div>
            <div className="text-sm text-gray-600">Avg POVs/Day</div>
          </div>
        </div>

        {suggestions.length > 0 ? (
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900 text-lg mb-3">Smart Suggestions</h3>
            {suggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                className={`border-2 rounded-lg p-5 ${getPriorityColor(suggestion.priority)}`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {getSuggestionIcon(suggestion.suggestionType)}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold px-2 py-1 bg-white rounded-full uppercase">
                            {suggestion.priority}
                          </span>
                          <span className="text-xs text-gray-600">Expires {suggestion.expiresAt}</span>
                        </div>
                        <h3 className="font-bold text-lg mb-1">{suggestion.suggestionMessage}</h3>
                        <p className="text-sm opacity-90">{suggestion.recommendedAction}</p>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        setExpandedSuggestion(expandedSuggestion === suggestion.id ? null : suggestion.id)
                      }
                      className="text-sm font-medium underline mt-2 hover:opacity-70"
                    >
                      {expandedSuggestion === suggestion.id ? 'Hide' : 'View'} Details
                    </button>

                    {expandedSuggestion === suggestion.id && (
                      <div className="mt-4 pt-4 border-t border-current opacity-30">
                        <div className="bg-white bg-opacity-50 rounded-lg p-3 mb-3">
                          <h4 className="font-bold text-sm mb-2">Current Metrics</h4>
                          <div className="grid grid-cols-3 gap-3 text-sm">
                            <div>
                              <div className="font-bold">{suggestion.currentMetrics.povsIn24h}</div>
                              <div className="opacity-75">POVs in 24h</div>
                            </div>
                            <div>
                              <div className="font-bold">{suggestion.currentMetrics.pendingRequests}</div>
                              <div className="opacity-75">Pending Requests</div>
                            </div>
                            <div>
                              <div className="font-bold">{suggestion.currentMetrics.activeCollabs}</div>
                              <div className="opacity-75">Active Collabs</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-white bg-opacity-50 rounded-lg p-3">
                          <h4 className="font-bold text-sm mb-1">Why This Suggestion?</h4>
                          <p className="text-sm opacity-90">
                            {suggestion.triggerReason === 'spike_detected' &&
                              'Activity spike detected. Publishing too many POVs at once can reduce individual reach and cause burnout.'}
                            {suggestion.triggerReason === 'sustained_high' &&
                              'High sustained activity. Spacing out content improves engagement and reduces pressure.'}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-3 mt-4">
                      <button
                        onClick={() => handleAccept(suggestion.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Accept & Auto-Apply
                      </button>
                      <button
                        onClick={() => handleDismiss(suggestion.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-transparent border-2 border-white font-semibold rounded-lg hover:bg-white hover:bg-opacity-20 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold text-green-900 mb-1">Perfect Balance!</h3>
            <p className="text-green-700">Your current pace is sustainable. Keep up the great work!</p>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <Zap className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-semibold mb-1">How AI Workload Balancing Works</p>
              <ul className="space-y-1 opacity-90">
                <li>• Monitors your POV publishing, handoffs, and collaboration activity in real-time</li>
                <li>• Compares current pace to your historical patterns and optimal benchmarks</li>
                <li>• Suggests auto-queuing when activity spikes to prevent overwhelm</li>
                <li>• Offers automated scheduling to space content for maximum reach</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
