import React, { useState } from 'react';
import { TrendingUp, AlertCircle, DollarSign, Heart, Clock, CheckCircle, X, Eye } from 'lucide-react';

interface QueuedInvite {
  id: string;
  senderName: string;
  senderAvatar: string;
  inviteType: 'pov_collab' | 'brand_offer' | 'handoff_request' | 'licensing' | 'product_tag_request';
  priorityScore: number;
  brandTier?: 'luxury' | 'mid_tier' | 'indie' | 'unknown';
  estimatedValue: number;
  culturalAlignment: number;
  urgencyLevel: 'critical' | 'high' | 'medium' | 'low';
  queuedAt: string;
  expiresAt: string;
  povPreview?: string;
  message: string;
}

export default function AIPriorityQueue() {
  const [filter, setFilter] = useState<'all' | 'high_priority' | 'expiring_soon'>('all');
  const [expandedInvite, setExpandedInvite] = useState<string | null>(null);

  const mockInvites: QueuedInvite[] = [
    {
      id: '1',
      senderName: 'Vogue Magazine',
      senderAvatar: '👗',
      inviteType: 'licensing',
      priorityScore: 95,
      brandTier: 'luxury',
      estimatedValue: 5000,
      culturalAlignment: 88,
      urgencyLevel: 'critical',
      queuedAt: '2 hours ago',
      expiresAt: 'in 22 hours',
      message: 'We want to license your Japanese street style POV for our October issue feature.',
    },
    {
      id: '2',
      senderName: '@fashionista_sarah',
      senderAvatar: '🎨',
      inviteType: 'pov_collab',
      priorityScore: 72,
      culturalAlignment: 92,
      estimatedValue: 0,
      urgencyLevel: 'medium',
      queuedAt: '5 hours ago',
      expiresAt: 'in 2 days',
      message: 'Love your take on Harajuku fashion! Want to do a collab POV showing East meets West?',
    },
    {
      id: '3',
      senderName: 'Zara',
      senderAvatar: '🏪',
      inviteType: 'brand_offer',
      priorityScore: 68,
      brandTier: 'mid_tier',
      estimatedValue: 1200,
      culturalAlignment: 75,
      urgencyLevel: 'medium',
      queuedAt: '1 day ago',
      expiresAt: 'in 4 days',
      message: 'Product partnership opportunity for our new sustainable line launch.',
    },
    {
      id: '4',
      senderName: '@newbie_creator',
      senderAvatar: '🌟',
      inviteType: 'handoff_request',
      priorityScore: 45,
      culturalAlignment: 60,
      estimatedValue: 0,
      urgencyLevel: 'low',
      queuedAt: '2 days ago',
      expiresAt: 'in 3 days',
      message: 'Can you handoff this trend to me? I want to try it!',
    },
  ];

  const filteredInvites = mockInvites
    .filter(invite => {
      if (filter === 'high_priority') return invite.priorityScore >= 70;
      if (filter === 'expiring_soon') return invite.expiresAt.includes('hour');
      return true;
    })
    .sort((a, b) => b.priorityScore - a.priorityScore);

  const getPriorityColor = (score: number) => {
    if (score >= 80) return 'text-red-600 bg-red-50 border-red-200';
    if (score >= 60) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-blue-600 bg-blue-50 border-blue-200';
  };

  const getUrgencyIcon = (urgency: string) => {
    if (urgency === 'critical') return <AlertCircle className="w-4 h-4 text-red-600" />;
    if (urgency === 'high') return <TrendingUp className="w-4 h-4 text-orange-600" />;
    return <Clock className="w-4 h-4 text-gray-600" />;
  };

  const getInviteTypeLabel = (type: string) => {
    return type.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  const handleAccept = (inviteId: string) => {
    console.log('Accepted invite:', inviteId);
  };

  const handleReject = (inviteId: string) => {
    console.log('Rejected invite:', inviteId);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Priority Queue</h2>
          <p className="text-gray-600">
            Smart filtering keeps high-value opportunities at the top while managing overflow.
          </p>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({mockInvites.length})
          </button>
          <button
            onClick={() => setFilter('high_priority')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'high_priority'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            High Priority ({mockInvites.filter(i => i.priorityScore >= 70).length})
          </button>
          <button
            onClick={() => setFilter('expiring_soon')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'expiring_soon'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Expiring Soon ({mockInvites.filter(i => i.expiresAt.includes('hour')).length})
          </button>
        </div>

        <div className="space-y-4">
          {filteredInvites.map((invite) => (
            <div key={invite.id} className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="p-5 bg-white hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{invite.senderAvatar}</div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-gray-900">{invite.senderName}</h3>
                          {invite.brandTier && (
                            <span className="text-xs font-semibold px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full">
                              {invite.brandTier.replace('_', ' ').toUpperCase()}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{getInviteTypeLabel(invite.inviteType)}</p>
                      </div>

                      <div className={`px-3 py-1 rounded-full border font-bold text-sm ${getPriorityColor(invite.priorityScore)}`}>
                        Priority: {invite.priorityScore}
                      </div>
                    </div>

                    <p className="text-gray-700 mb-3">{invite.message}</p>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        {getUrgencyIcon(invite.urgencyLevel)}
                        <span className="capitalize">{invite.urgencyLevel}</span>
                      </div>
                      {invite.estimatedValue > 0 && (
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          <span>${invite.estimatedValue.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        <span>{invite.culturalAlignment}% match</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>Expires {invite.expiresAt}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleAccept(invite.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Accept
                      </button>
                      <button
                        onClick={() => handleReject(invite.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Decline
                      </button>
                      <button
                        onClick={() => setExpandedInvite(expandedInvite === invite.id ? null : invite.id)}
                        className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        {expandedInvite === invite.id ? 'Hide' : 'View'} Details
                      </button>
                    </div>
                  </div>
                </div>

                {expandedInvite === invite.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-3">AI Priority Analysis</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Brand Reputation</div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${invite.priorityScore}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{invite.priorityScore}%</span>
                        </div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Cultural Alignment</div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-purple-600 h-2 rounded-full"
                              style={{ width: `${invite.culturalAlignment}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{invite.culturalAlignment}%</span>
                        </div>
                      </div>
                      {invite.estimatedValue > 0 && (
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <div className="text-sm text-gray-600 mb-1">Financial Value</div>
                          <div className="text-lg font-bold text-gray-900">${invite.estimatedValue.toLocaleString()}</div>
                        </div>
                      )}
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Queued</div>
                        <div className="text-sm font-semibold text-gray-900">{invite.queuedAt}</div>
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <h5 className="font-semibold text-blue-900 text-sm mb-1">AI Recommendation</h5>
                      <p className="text-sm text-blue-800">
                        {invite.priorityScore >= 80
                          ? 'High-value opportunity. Strongly recommend accepting within 24 hours.'
                          : invite.priorityScore >= 60
                          ? 'Good alignment. Review when you have capacity.'
                          : 'Lower priority. Consider if it matches your current goals.'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredInvites.length === 0 && (
          <div className="text-center py-12">
            <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-1">All caught up!</h3>
            <p className="text-gray-600">No pending invites match this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
