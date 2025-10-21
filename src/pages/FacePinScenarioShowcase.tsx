import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Eye,
  DollarSign,
  Flag,
  Handshake,
  Calendar,
  Settings,
  Bell,
  User,
  Plus,
  CheckCircle,
  XCircle,
  TrendingUp
} from 'lucide-react';
import { useFacePin } from '../hooks/useFacePin';
import { FacePinApprovalModal } from '../components/FacePinApprovalModal';
import { FacePinFakeAccountAlert } from '../components/FacePinFakeAccountAlert';
import { FacePinBrandRequest } from '../components/FacePinBrandRequest';
import { FacePinAppearanceFeed } from '../components/FacePinAppearanceFeed';
import { useAppContext } from '../context/AppContext';
import type { AppearanceApproval, BrandAppearanceRequest } from '../hooks/useFacePin';

interface FacePinScenarioShowcaseProps {
  onPageChange: (page: string) => void;
}

export default function FacePinScenarioShowcase({ onPageChange }: FacePinScenarioShowcaseProps) {
  const { state } = useAppContext();
  const userId = state.user?.id || null;
  const {
    facePins,
    pendingApprovals,
    appearanceFeed,
    royalties,
    fakeAccountReports,
    brandRequests,
    loading,
    totalEarnings,
    unpaidEarnings,
    createFacePin,
    updateFacePin,
    approveAppearance,
    denyAppearance,
    requestEdit,
    reportFakeAccount,
    respondToBrandRequest
  } = useFacePin(userId);

  const [activeTab, setActiveTab] = useState<'overview' | 'approvals' | 'feed' | 'security' | 'brands' | 'settings'>('overview');
  const [selectedApproval, setSelectedApproval] = useState<AppearanceApproval | null>(null);
  const [showFakeAlert, setShowFakeAlert] = useState(false);

  // Demo data for showcase
  const demoApproval: AppearanceApproval = {
    approval_id: 'demo-1',
    detection_id: 'det-1',
    user_id: userId || 'demo-user',
    content_id: 'content-1',
    uploader_id: 'uploader-1',
    uploader_name: 'Sarah Kim',
    content_title: 'Melbourne Fashion Week Highlights',
    thumbnail_url: '',
    status: 'pending',
    approval_type: 'manual',
    monetization_opted_in: false,
    royalty_percentage: 5,
    expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date().toISOString()
  };

  const demoFakeAccount = {
    account_id: 'fake-123',
    account_name: 'luxe_leyla_fake',
    detected_videos: 8,
    confidence_score: 92,
    sample_thumbnails: ['', '', '']
  };

  const demoBrandRequest: BrandAppearanceRequest = {
    request_id: 'brand-1',
    brand_id: 'brand-123',
    brand_name: 'XProtein Elite',
    user_id: userId || 'demo-user',
    content_ids: ['content-1', 'content-2'],
    offer_amount: 2500,
    currency: 'USD',
    royalty_structure: {
      base_rate: 10,
      view_bonus: 0.001,
      sale_commission: 15
    },
    status: 'pending',
    brand_message: 'We love your fitness content and would love to feature you in our upcoming campaign. Your authentic style aligns perfectly with our brand values.',
    requested_at: new Date().toISOString(),
    expires_at: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString()
  };

  const handleApprove = (monetize: boolean, royaltyPercentage: number) => {
    if (selectedApproval) {
      approveAppearance(selectedApproval.approval_id, monetize, royaltyPercentage);
      setSelectedApproval(null);
    }
  };

  const handleDeny = (reason?: string) => {
    if (selectedApproval) {
      denyAppearance(selectedApproval.approval_id, reason);
      setSelectedApproval(null);
    }
  };

  const handleEditRequest = (editType: 'blur' | 'crop', notes: string) => {
    if (selectedApproval) {
      requestEdit(selectedApproval.approval_id, editType, notes);
      setSelectedApproval(null);
    }
  };

  const handleReportFake = (evidenceIds: string[], notes: string) => {
    reportFakeAccount(demoFakeAccount.account_id, evidenceIds, []);
    setShowFakeAlert(false);
  };

  const handleBrandResponse = (status: 'accepted' | 'rejected' | 'negotiating', message?: string) => {
    respondToBrandRequest(demoBrandRequest.request_id, status, message);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white font-medium">Loading Face Pin...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white pb-32">
      {/* Header */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Face Pin™</h1>
                <p className="text-white/90 text-sm font-medium">Identity Protection & Monetization</p>
              </div>
            </div>
            <button
              onClick={() => onPageChange('profile')}
              className="p-2 rounded-xl bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-sm"
            >
              <Settings className="h-5 w-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <motion.div
            whileHover={{ y: -2 }}
            className="bg-white rounded-2xl p-4 border-2 border-gray-200 shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <Eye className="h-5 w-5 text-blue-600" />
              <TrendingUp className="h-4 w-4 text-green-600" />
            </div>
            <div className="text-2xl font-bold mb-1 text-gray-900">{appearanceFeed.length}</div>
            <p className="text-gray-600 text-sm">Appearances</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -2 }}
            className="bg-white rounded-2xl p-4 border-2 border-gray-200 shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <Bell className="h-5 w-5 text-yellow-600" />
              <span className="px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 text-xs font-bold border border-yellow-300">
                New
              </span>
            </div>
            <div className="text-2xl font-bold mb-1 text-gray-900">{pendingApprovals.length}</div>
            <p className="text-gray-600 text-sm">Pending Approvals</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -2 }}
            className="bg-white rounded-2xl p-4 border-2 border-gray-200 shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              <TrendingUp className="h-4 w-4 text-green-600" />
            </div>
            <div className="text-2xl font-bold mb-1 text-gray-900">${totalEarnings.toFixed(2)}</div>
            <p className="text-gray-600 text-sm">Total Earned</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -2 }}
            className="bg-white rounded-2xl p-4 border-2 border-gray-200 shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <Handshake className="h-5 w-5 text-purple-600" />
              <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold border border-purple-300">
                {brandRequests.filter(r => r.status === 'pending').length}
              </span>
            </div>
            <div className="text-2xl font-bold mb-1 text-gray-900">{brandRequests.length}</div>
            <p className="text-gray-600 text-sm">Brand Offers</p>
          </motion.div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 mb-6">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { id: 'overview', label: 'Overview', icon: Eye },
            { id: 'approvals', label: 'Pending Approvals', icon: Bell, badge: pendingApprovals.length },
            { id: 'feed', label: 'Appearance Feed', icon: Calendar },
            { id: 'security', label: 'Security', icon: Flag },
            { id: 'brands', label: 'Brand Offers', icon: Handshake, badge: brandRequests.filter(r => r.status === 'pending').length },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
              {tab.badge && tab.badge > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-white/30 text-white text-xs font-bold">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Scenario 1 & 2: Approval Flow */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedApproval(demoApproval)}
                  className="bg-white hover:bg-gray-50 rounded-2xl p-6 border-2 border-gray-200 hover:border-blue-400 text-left group shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <CheckCircle className="h-6 w-6 text-blue-600" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold border border-blue-200">
                      Scenario 1 & 2
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Appearance Approval</h3>
                  <p className="text-gray-700 text-sm mb-4 font-medium">
                    Control your image and monetize appearances
                  </p>
                  <div className="flex items-center text-gray-600 text-sm font-medium">
                    <span>Click to demo approval flow</span>
                    <Bell className="h-4 w-4 ml-auto" />
                  </div>
                </motion.button>

                {/* Scenario 3: Fake Account Protection */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowFakeAlert(true)}
                  className="bg-white hover:bg-gray-50 rounded-2xl p-6 border-2 border-gray-200 hover:border-red-400 text-left group shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Flag className="h-6 w-6 text-red-600" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold border border-red-200">
                      Scenario 3
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Fake Account Detection</h3>
                  <p className="text-gray-700 text-sm mb-4 font-medium">
                    Protect your identity from impersonation
                  </p>
                  <div className="flex items-center text-gray-600 text-sm font-medium">
                    <span>Click to demo security alert</span>
                    <Shield className="h-4 w-4 ml-auto" />
                  </div>
                </motion.button>

                {/* Scenario 4: Brand Collaboration */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="lg:col-span-2"
                >
                  <div className="bg-white rounded-xl p-4 border border-gray-200 mb-4 shadow-sm">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Handshake className="h-4 w-4 text-purple-600" />
                      <span className="font-medium">Scenario 4: Brand Collaboration Request</span>
                    </div>
                  </div>
                  <FacePinBrandRequest
                    request={demoBrandRequest}
                    onAccept={() => handleBrandResponse('accepted')}
                    onReject={() => handleBrandResponse('rejected')}
                    onNegotiate={(msg) => handleBrandResponse('negotiating', msg)}
                  />
                </motion.div>
              </div>

              {/* Scenario 5: Appearance Feed Preview */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1 text-gray-900">Appearance Tracking</h3>
                    <p className="text-gray-600 text-sm">Scenario 5: Content tracking across all uploads</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('feed')}
                    className="px-4 py-2 rounded-xl bg-purple-100 text-purple-700 hover:bg-purple-200 transition-colors font-medium border border-purple-200"
                  >
                    View Full Feed
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'approvals' && (
            <motion.div
              key="approvals"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="space-y-4">
                {pendingApprovals.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-2xl border border-gray-200 shadow-sm">
                    <Bell className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-xl font-bold mb-2 text-gray-900">No Pending Approvals</h3>
                    <p className="text-gray-600">You're all caught up!</p>
                    <button
                      onClick={() => setSelectedApproval(demoApproval)}
                      className="mt-4 px-6 py-3 rounded-xl bg-purple-100 text-purple-700 hover:bg-purple-200 transition-colors font-medium border border-purple-200"
                    >
                      Demo Approval Flow
                    </button>
                  </div>
                ) : (
                  pendingApprovals.map((approval) => (
                    <motion.button
                      key={approval.approval_id}
                      onClick={() => setSelectedApproval(approval)}
                      whileHover={{ scale: 1.01 }}
                      className="w-full bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-400 transition-all text-left shadow-sm hover:shadow-lg"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-lg font-semibold mb-1 text-gray-900">{approval.content_title || 'Untitled Content'}</h4>
                          <p className="text-gray-600 text-sm">by {approval.uploader_name}</p>
                        </div>
                        <Bell className="h-5 w-5 text-yellow-600" />
                      </div>
                    </motion.button>
                  ))
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'feed' && (
            <motion.div
              key="feed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <FacePinAppearanceFeed
                appearances={appearanceFeed}
                onViewContent={(id) => console.log('View content:', id)}
                onSyncWardrobe={(id) => console.log('Sync wardrobe:', id)}
              />
            </motion.div>
          )}

          {activeTab === 'security' && (
            <motion.div
              key="security"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {fakeAccountReports.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-2xl border border-gray-200 shadow-sm">
                  <Shield className="h-16 w-16 mx-auto mb-4 text-green-400" />
                  <h3 className="text-xl font-bold mb-2 text-gray-900">All Clear</h3>
                  <p className="text-gray-600 mb-4">No security threats detected</p>
                  <button
                    onClick={() => setShowFakeAlert(true)}
                    className="px-6 py-3 rounded-xl bg-red-100 text-red-700 hover:bg-red-200 transition-colors font-medium border border-red-200"
                  >
                    Demo Security Alert
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {fakeAccountReports.map((report) => (
                    <div key={report.report_id} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-lg font-semibold mb-1 text-gray-900">@{report.reported_account_id}</h4>
                          <p className="text-gray-600 text-sm">Status: {report.status}</p>
                        </div>
                        <Flag className="h-5 w-5 text-red-600" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'brands' && (
            <motion.div
              key="brands"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {brandRequests.length === 0 ? (
                <FacePinBrandRequest
                  request={demoBrandRequest}
                  onAccept={() => handleBrandResponse('accepted')}
                  onReject={() => handleBrandResponse('rejected')}
                  onNegotiate={(msg) => handleBrandResponse('negotiating', msg)}
                />
              ) : (
                brandRequests.map((request) => (
                  <FacePinBrandRequest
                    key={request.request_id}
                    request={request}
                    onAccept={() => respondToBrandRequest(request.request_id, 'accepted')}
                    onReject={() => respondToBrandRequest(request.request_id, 'rejected')}
                    onNegotiate={(msg) => respondToBrandRequest(request.request_id, 'negotiating', msg)}
                  />
                ))
              )}
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg"
            >
              <h3 className="text-xl font-bold mb-6 text-gray-900">Face Pin Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-4 border-b border-gray-200">
                  <div>
                    <h4 className="font-semibold mb-1 text-gray-900">Face Pin Enabled</h4>
                    <p className="text-gray-600 text-sm">Detect and protect your identity</p>
                  </div>
                  <button className="w-14 h-7 rounded-full bg-green-500 relative">
                    <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-white" />
                  </button>
                </div>
                <div className="flex items-center justify-between py-4 border-b border-gray-200">
                  <div>
                    <h4 className="font-semibold mb-1 text-gray-900">Auto-Approve Friends</h4>
                    <p className="text-gray-600 text-sm">Skip approval for trusted connections</p>
                  </div>
                  <button className="w-14 h-7 rounded-full bg-white/20 relative">
                    <div className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white" />
                  </button>
                </div>
                <div className="flex items-center justify-between py-4">
                  <div>
                    <h4 className="font-semibold mb-1 text-gray-900">Monetization Enabled</h4>
                    <p className="text-gray-600 text-sm">Earn royalties from appearances</p>
                  </div>
                  <button className="w-14 h-7 rounded-full bg-green-500 relative">
                    <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-white" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {selectedApproval && (
          <FacePinApprovalModal
            approval={selectedApproval}
            onApprove={handleApprove}
            onDeny={handleDeny}
            onRequestEdit={handleEditRequest}
            onClose={() => setSelectedApproval(null)}
          />
        )}

        {showFakeAlert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
              <FacePinFakeAccountAlert
                suspectedAccount={demoFakeAccount}
                onReport={handleReportFake}
                onDismiss={() => setShowFakeAlert(false)}
              />
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
