import React, { useState } from 'react';
import { Shield, TrendingUp, Clock, CheckCircle, X, DollarSign, AlertCircle } from 'lucide-react';

interface BrandRequest {
  id: string;
  brandName: string;
  brandLogo: string;
  requestType: 'partnership' | 'sponsorship' | 'product_feature' | 'licensing' | 'collaboration';
  estimatedValue: number;
  priorityScore: number;
  queuedReason: 'capacity_exceeded' | 'active_campaigns_max' | 'daily_limit_reached';
  status: 'queued' | 'reviewed' | 'accepted' | 'rejected';
  queuedAt: string;
  expiresAt: string;
  requestDetails: string;
}

interface CapacitySettings {
  maxDailyRequests: number;
  maxWeeklyRequests: number;
  maxConcurrentCampaigns: number;
  currentDailyCount: number;
  currentWeeklyCount: number;
  activeCampaigns: number;
  throttleEnabled: boolean;
  autoQueueExcess: boolean;
}

export default function BrandRequestThrottleDashboard() {
  const [settings, setSettings] = useState<CapacitySettings>({
    maxDailyRequests: 5,
    maxWeeklyRequests: 20,
    maxConcurrentCampaigns: 3,
    currentDailyCount: 5,
    currentWeeklyCount: 14,
    activeCampaigns: 3,
    throttleEnabled: true,
    autoQueueExcess: true,
  });

  const [expandedRequest, setExpandedRequest] = useState<string | null>(null);

  const queuedRequests: BrandRequest[] = [
    {
      id: '1',
      brandName: 'Nike',
      brandLogo: '👟',
      requestType: 'partnership',
      estimatedValue: 8500,
      priorityScore: 92,
      queuedReason: 'active_campaigns_max',
      status: 'queued',
      queuedAt: '2 hours ago',
      expiresAt: 'in 12 days',
      requestDetails: 'Sustainable sneaker line launch campaign - 3 month partnership',
    },
    {
      id: '2',
      brandName: 'Glossier',
      brandLogo: '💄',
      requestType: 'product_feature',
      estimatedValue: 2400,
      priorityScore: 78,
      queuedReason: 'daily_limit_reached',
      status: 'queued',
      queuedAt: '6 hours ago',
      expiresAt: 'in 10 days',
      requestDetails: 'Feature new skincare line in POV - Single post with affiliate link',
    },
    {
      id: '3',
      brandName: 'Local Boutique',
      brandLogo: '🏪',
      requestType: 'collaboration',
      estimatedValue: 800,
      priorityScore: 55,
      queuedReason: 'capacity_exceeded',
      status: 'queued',
      queuedAt: '1 day ago',
      expiresAt: 'in 8 days',
      requestDetails: 'Collaborative POV series featuring local sustainable fashion',
    },
  ];

  const aiEngagementForecast = {
    predictedCapacity: 35,
    workloadStatus: 'at_capacity',
    recommendedNewCampaigns: 0,
    forecastConfidence: 87,
  };

  const capacityUtilization = Math.round(
    (settings.activeCampaigns / settings.maxConcurrentCampaigns) * 100
  );

  const handleAcceptRequest = (requestId: string) => {
    console.log('Accepted request:', requestId);
  };

  const handleRejectRequest = (requestId: string) => {
    console.log('Rejected request:', requestId);
  };

  const getPriorityColor = (score: number) => {
    if (score >= 80) return 'text-green-700 bg-green-100';
    if (score >= 60) return 'text-blue-700 bg-blue-100';
    return 'text-gray-700 bg-gray-100';
  };

  const getQueuedReasonLabel = (reason: string) => {
    const labels: Record<string, string> = {
      capacity_exceeded: 'Capacity Exceeded',
      active_campaigns_max: 'Max Active Campaigns',
      daily_limit_reached: 'Daily Limit Reached',
    };
    return labels[reason] || reason;
  };

  const getWorkloadStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'near_capacity': return 'bg-amber-100 text-amber-800';
      case 'at_capacity': return 'bg-red-100 text-red-800';
      case 'overloaded': return 'bg-red-100 text-red-900 font-bold';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Brand Request Throttling</h2>
          </div>
          <p className="text-gray-600">
            FinePOSEY caps incoming brand requests based on your capacity to prevent overwhelm.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="w-4 h-4 text-red-700" />
              <span className="text-sm font-semibold text-red-700">Today</span>
            </div>
            <div className="text-2xl font-bold text-red-900">
              {settings.currentDailyCount}/{settings.maxDailyRequests}
            </div>
            <div className="text-sm text-red-700">Requests received</div>
          </div>

          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-amber-700" />
              <span className="text-sm font-semibold text-amber-700">This Week</span>
            </div>
            <div className="text-2xl font-bold text-amber-900">
              {settings.currentWeeklyCount}/{settings.maxWeeklyRequests}
            </div>
            <div className="text-sm text-amber-700">Requests received</div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-purple-700" />
              <span className="text-sm font-semibold text-purple-700">Active</span>
            </div>
            <div className="text-2xl font-bold text-purple-900">
              {settings.activeCampaigns}/{settings.maxConcurrentCampaigns}
            </div>
            <div className="text-sm text-purple-700">Campaigns running</div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-4 h-4 text-blue-700" />
              <span className="text-sm font-semibold text-blue-700">Queued</span>
            </div>
            <div className="text-2xl font-bold text-blue-900">{queuedRequests.length}</div>
            <div className="text-sm text-blue-700">Waiting review</div>
          </div>
        </div>

        <div className="mb-6 p-5 bg-gradient-to-r from-red-50 to-amber-50 border-2 border-red-300 rounded-lg">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="font-bold text-red-900 mb-2">Capacity Status: At Maximum</h3>
              <div className="mb-3">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-red-800">Capacity Utilization</span>
                  <span className="font-bold text-red-900">{capacityUtilization}%</span>
                </div>
                <div className="w-full bg-red-200 rounded-full h-3">
                  <div
                    className="bg-red-600 h-3 rounded-full transition-all"
                    style={{ width: `${capacityUtilization}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white bg-opacity-60 rounded-lg p-2">
                  <div className="text-red-800">AI Forecast</div>
                  <div className="font-bold text-red-900">{aiEngagementForecast.predictedCapacity}% available</div>
                </div>
                <div className="bg-white bg-opacity-60 rounded-lg p-2">
                  <div className="text-red-800">Status</div>
                  <div className={`text-xs font-bold px-2 py-1 rounded-full inline-block ${getWorkloadStatusColor(aiEngagementForecast.workloadStatus)}`}>
                    {aiEngagementForecast.workloadStatus.replace('_', ' ').toUpperCase()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-gray-900 text-lg mb-4">Capacity Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Max Daily Requests
              </label>
              <input
                type="number"
                value={settings.maxDailyRequests}
                onChange={(e) => setSettings({ ...settings, maxDailyRequests: parseInt(e.target.value) || 1 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                min="1"
                max="20"
              />
            </div>

            <div className="p-4 border border-gray-200 rounded-lg">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Max Weekly Requests
              </label>
              <input
                type="number"
                value={settings.maxWeeklyRequests}
                onChange={(e) => setSettings({ ...settings, maxWeeklyRequests: parseInt(e.target.value) || 1 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                min="1"
                max="50"
              />
            </div>

            <div className="p-4 border border-gray-200 rounded-lg">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Max Concurrent Campaigns
              </label>
              <input
                type="number"
                value={settings.maxConcurrentCampaigns}
                onChange={(e) => setSettings({ ...settings, maxConcurrentCampaigns: parseInt(e.target.value) || 1 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                min="1"
                max="10"
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 text-lg mb-4">Brand Request Queue</h3>
          <div className="space-y-4">
            {queuedRequests.map((request) => (
              <div key={request.id} className="border-2 border-gray-200 rounded-lg p-5 hover:border-gray-300 transition-all">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{request.brandLogo}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-gray-900">{request.brandName}</h4>
                          <span className={`text-xs font-bold px-2 py-1 rounded-full ${getPriorityColor(request.priorityScore)}`}>
                            Priority: {request.priorityScore}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-600 mb-2">
                          <span className="capitalize">{request.requestType.replace('_', ' ')}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            ${request.estimatedValue.toLocaleString()}
                          </span>
                        </div>
                        <p className="text-gray-700 mb-2">{request.requestDetails}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span>Queued {request.queuedAt}</span>
                          <span>•</span>
                          <span>Expires {request.expiresAt}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3 p-2 bg-amber-50 border border-amber-200 rounded text-sm text-amber-800">
                      <strong>Queued:</strong> {getQueuedReasonLabel(request.queuedReason)}
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleAcceptRequest(request.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Accept
                      </button>
                      <button
                        onClick={() => handleRejectRequest(request.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Decline
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">How Brand Throttling Works</h3>
            <div className="text-sm text-blue-800 space-y-1">
              <p>• AI monitors your active campaigns and current workload</p>
              <p>• Excess requests automatically queue when you hit capacity</p>
              <p>• High-value requests get priority scoring</p>
              <p>• Review queued requests when you have bandwidth</p>
              <p>• Prevents burnout from too many simultaneous brand commitments</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
