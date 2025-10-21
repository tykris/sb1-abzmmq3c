import React, { useState } from 'react';
import { Shield, Check, X, AlertTriangle, DollarSign, Eye, Lock, Users, TrendingUp, Zap, Bell, Settings, ChevronRight, Clock, FileText, BarChart3, Sparkles, Target, Briefcase, Award } from 'lucide-react';
import { useFacePin } from '../hooks/useFacePin';

interface FacePinIntegrationDashboardProps {
  userId: string;
  userName: string;
}

export function FacePinIntegrationDashboard({ userId, userName }: FacePinIntegrationDashboardProps) {
  const {
    facePins,
    pendingApprovals,
    appearanceFeed,
    royalties,
    totalEarnings,
    unpaidEarnings,
    loading
  } = useFacePin(userId);

  const [activeTab, setActiveTab] = useState<'overview' | 'approvals' | 'earnings' | 'feed'>('overview');

  const hasFacePin = facePins.length > 0 && facePins[0].enabled;
  const pendingCount = pendingApprovals.length;
  const totalAppearances = appearanceFeed.length;

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading Face Pin data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Status Card */}
      <div className={`rounded-2xl p-6 ${hasFacePin ? 'bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-200' : 'bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200'}`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${hasFacePin ? 'bg-green-500' : 'bg-yellow-500'}`}>
              {hasFacePin ? (
                <Shield className="w-6 h-6 text-white" />
              ) : (
                <AlertTriangle className="w-6 h-6 text-white" />
              )}
            </div>
            <div className="ml-4">
              <h3 className="text-xl font-bold text-gray-900">
                {hasFacePin ? 'Face Pin™ Active' : 'Face Pin™ Not Protected'}
              </h3>
              <p className="text-sm text-gray-600">
                {hasFacePin ? 'Your identity is protected across POSEY' : 'Set up Face Pin to control your identity'}
              </p>
            </div>
          </div>
          {hasFacePin && (
            <span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
              ACTIVE
            </span>
          )}
        </div>

        {hasFacePin && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <Bell className="w-5 h-5 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900">{pendingCount}</span>
              </div>
              <p className="text-xs text-gray-600">Pending Approvals</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <Eye className="w-5 h-5 text-purple-600" />
                <span className="text-2xl font-bold text-gray-900">{totalAppearances}</span>
              </div>
              <p className="text-xs text-gray-600">Total Appearances</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span className="text-2xl font-bold text-gray-900">${totalEarnings.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-600">Total Earnings</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-5 h-5 text-orange-600" />
                <span className="text-2xl font-bold text-gray-900">${unpaidEarnings.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-600">Pending Payout</p>
            </div>
          </div>
        )}
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Detection & Notifications */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <Eye className="w-5 h-5 text-blue-600" />
            </div>
            <span className={`px-2 py-1 text-xs font-bold rounded-full ${hasFacePin ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
              {hasFacePin ? 'ENABLED' : 'DISABLED'}
            </span>
          </div>
          <h4 className="font-bold text-gray-900 mb-2">Face Detection</h4>
          <p className="text-sm text-gray-600 mb-4">
            Automatic detection when your face appears in uploaded content
          </p>
          <div className="space-y-2 text-xs text-gray-500">
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              Real-time scanning
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              Instant notifications
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              Cross-content tracking
            </div>
          </div>
        </div>

        {/* Approval Control */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
              <Lock className="w-5 h-5 text-purple-600" />
            </div>
            <span className={`px-2 py-1 text-xs font-bold rounded-full ${hasFacePin ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
              {hasFacePin ? 'ENABLED' : 'DISABLED'}
            </span>
          </div>
          <h4 className="font-bold text-gray-900 mb-2">Approval Control</h4>
          <p className="text-sm text-gray-600 mb-4">
            Require approval before content can be published
          </p>
          <div className="space-y-2 text-xs text-gray-500">
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              Content gate control
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              Auto-approve friends
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              Edit requests (blur/crop)
            </div>
          </div>
        </div>

        {/* Monetization */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <span className={`px-2 py-1 text-xs font-bold rounded-full ${hasFacePin && facePins[0].monetization_enabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
              {hasFacePin && facePins[0].monetization_enabled ? 'ENABLED' : 'DISABLED'}
            </span>
          </div>
          <h4 className="font-bold text-gray-900 mb-2">Royalty Earnings</h4>
          <p className="text-sm text-gray-600 mb-4">
            Earn royalties from monetized content featuring you
          </p>
          <div className="space-y-2 text-xs text-gray-500">
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              Automatic attribution
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              Revenue tracking
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              Instant payouts
            </div>
          </div>
        </div>

        {/* Fake Account Detection */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <span className={`px-2 py-1 text-xs font-bold rounded-full ${hasFacePin ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
              {hasFacePin ? 'ACTIVE' : 'INACTIVE'}
            </span>
          </div>
          <h4 className="font-bold text-gray-900 mb-2">Impersonation Guard</h4>
          <p className="text-sm text-gray-600 mb-4">
            Detect and flag accounts using your identity
          </p>
          <div className="space-y-2 text-xs text-gray-500">
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              ML-powered detection
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              Automatic alerts
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              One-click reporting
            </div>
          </div>
        </div>

        {/* Brand Collaborations */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-orange-600" />
            </div>
            <span className={`px-2 py-1 text-xs font-bold rounded-full ${hasFacePin ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
              {hasFacePin ? 'READY' : 'UNAVAILABLE'}
            </span>
          </div>
          <h4 className="font-bold text-gray-900 mb-2">Brand Deals</h4>
          <p className="text-sm text-gray-600 mb-4">
            Receive and negotiate brand collaboration offers
          </p>
          <div className="space-y-2 text-xs text-gray-500">
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              Direct brand requests
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              Negotiation tools
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              Contract management
            </div>
          </div>
        </div>

        {/* Presence Score */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center">
              <Award className="w-5 h-5 text-cyan-600" />
            </div>
            <span className={`px-2 py-1 text-xs font-bold rounded-full ${hasFacePin ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
              {hasFacePin ? 'TRACKING' : 'INACTIVE'}
            </span>
          </div>
          <h4 className="font-bold text-gray-900 mb-2">Presence Score™</h4>
          <p className="text-sm text-gray-600 mb-4">
            Your visual influence across the platform
          </p>
          <div className="space-y-2 text-xs text-gray-500">
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              0-1000 rating
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              LOOPRank integration
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-2" />
              TasteRank boost
            </div>
          </div>
        </div>
      </div>

      {/* Integration Points */}
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
          <Sparkles className="w-5 h-5 text-blue-600 mr-2" />
          Active Integrations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <IntegrationPoint
            icon={<Target className="w-5 h-5" />}
            title="Content Upload"
            description="Auto-scan all uploads"
            status={hasFacePin ? 'active' : 'inactive'}
          />
          <IntegrationPoint
            icon={<BarChart3 className="w-5 h-5" />}
            title="LOOPRank™"
            description="Factor 10: Visual Presence"
            status={hasFacePin ? 'active' : 'inactive'}
          />
          <IntegrationPoint
            icon={<Users className="w-5 h-5" />}
            title="Clique Collabs"
            description="Group consent tracking"
            status={hasFacePin ? 'active' : 'inactive'}
          />
          <IntegrationPoint
            icon={<FileText className="w-5 h-5" />}
            title="Marketplace"
            description="Rights-clean inventory"
            status={hasFacePin ? 'active' : 'inactive'}
          />
          <IntegrationPoint
            icon={<Zap className="w-5 h-5" />}
            title="Clone Trees"
            description="Attribution through remixes"
            status={hasFacePin ? 'active' : 'inactive'}
          />
          <IntegrationPoint
            icon={<TrendingUp className="w-5 h-5" />}
            title="Brand AdTech"
            description="Context Rank bidding"
            status={hasFacePin ? 'active' : 'inactive'}
          />
        </div>
      </div>

      {/* Security Stats */}
      {hasFacePin && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Security & Privacy</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">100%</div>
              <div className="text-xs text-gray-600">Protected Content</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <Check className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{appearanceFeed.filter(f => f.approval_status === 'approved').length}</div>
              <div className="text-xs text-gray-600">Approved Appearances</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-xl">
              <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{pendingCount}</div>
              <div className="text-xs text-gray-600">Pending Review</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-xl">
              <X className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{appearanceFeed.filter(f => f.approval_status === 'denied').length}</div>
              <div className="text-xs text-gray-600">Denied Requests</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface IntegrationPointProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  status: 'active' | 'inactive';
}

function IntegrationPoint({ icon, title, description, status }: IntegrationPointProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-start space-x-3">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${status === 'active' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h4 className="font-semibold text-sm text-gray-900 truncate">{title}</h4>
          <span className={`px-2 py-0.5 text-xs font-bold rounded-full ${status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
            {status.toUpperCase()}
          </span>
        </div>
        <p className="text-xs text-gray-600">{description}</p>
      </div>
    </div>
  );
}
