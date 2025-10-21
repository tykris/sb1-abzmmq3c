import React, { useState } from 'react';
import { Shield, Bell, DollarSign, Camera, Check, X, AlertTriangle, Settings, Eye, Lock, Zap, User, FileText, ChevronRight, Calendar, Clock, Filter, Search, BarChart, Sliders, Download, Briefcase, Flag, UserX, Copy, Unlock, Award, Star, UserCheck, GitBranch, TrendingUp, Ticket, Sparkles, Handshake, Globe, Users, Target, Package } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import FacePin from '../components/FacePin';
import FacePinDashboard from '../components/FacePinDashboard';
import FacePinNotification from '../components/FacePinNotification';
import FacePinSearch from '../components/FacePinSearch';
import FacePinAppearancesFeed from '../components/FacePinAppearancesFeed';
import FakeAccountFlaggingEngine from '../components/FakeAccountFlaggingEngine';
import FacePinClaimRecovery from '../components/FacePinClaimRecovery';
import { FacePinCollaborativeEarnings } from '../components/FacePinCollaborativeEarnings';
// import VerifiedCreatorProgram from '../components/VerifiedCreatorProgram';
import { FacePinConsentTickets } from '../components/FacePinConsentTickets';
import { FacePinAttributionGraph } from '../components/FacePinAttributionGraph';
import { FacePinPresenceScore } from '../components/FacePinPresenceScore';
import { FacePinIntegrationDashboard } from '../components/FacePinIntegrationDashboard';
import { FacePinCollaborationManager } from '../components/FacePinCollaborationManager';
import { BrandAdTechIntegration } from '../components/BrandAdTechIntegration';
import { StyleNodeTrendMapSystem } from '../components/StyleNodeTrendMapSystem';
import { FacePinPrivacySafetyControl } from '../components/FacePinPrivacySafetyControl';
import { FestivalFitsEarningsExample } from '../components/FestivalFitsEarningsExample';
import { FacePinKPIDashboard } from '../components/FacePinKPIDashboard';
import { useAppContext } from '../context/AppContext';
import { Navigation } from '../components/Navigation';
import { FloatingActionMenu } from '../components/FloatingActionMenu';

interface FacePinPageProps {
  onBack?: () => void;
  onPageChange?: (page: string) => void;
}

const FacePinPage: React.FC<FacePinPageProps> = ({ onBack, onPageChange }) => {
  const { state } = useAppContext();
  const user = state.user;
  const updateUserFacePin = (facePin: any) => {
    // Update user face pin in state
    console.log('Updating Face Pin:', facePin);
  };
  const [showSetup, setShowSetup] = useState(!user?.facePin);
  const [showDashboard, setShowDashboard] = useState(!!user?.facePin);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationType, setNotificationType] = useState<'detection' | 'monetization' | 'approval' | 'impersonation' | 'brand_collab'>('detection');
  const [fakeAccountName, setFakeAccountName] = useState('luxelyla_88');
  const [showSearch, setShowSearch] = useState(false);
  const [brandName, setBrandName] = useState('XProtein');
  const [showAppearancesFeed, setShowAppearancesFeed] = useState(false);
  const [showFlaggingEngine, setShowFlaggingEngine] = useState(false);
  const [showClaimRecovery, setShowClaimRecovery] = useState(false);
  const [selectedAccountId, setSelectedAccountId] = useState<string | undefined>();
  const [selectedContentId, setSelectedContentId] = useState<string | undefined>();
  const [showVerifiedProgram, setShowVerifiedProgram] = useState(false);
  const [showConsentTickets, setShowConsentTickets] = useState(false);
  const [showAttributionGraph, setShowAttributionGraph] = useState(false);
  const [showPresenceScore, setShowPresenceScore] = useState(false);
  const [showCollaborativeEarnings, setShowCollaborativeEarnings] = useState(false);
  const [showKPIDashboard, setShowKPIDashboard] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-white text-gray-900 flex items-center justify-center p-4">
        <div className="text-center">
          <Shield className="h-16 w-16 text-blue-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2 text-gray-900">Face Pin</h2>
          <p className="text-gray-600">Please sign in to access Face Pin features.</p>
        </div>
      </div>
    );
  }

  const handleSetupComplete = () => {
    setShowSetup(false);
    setShowDashboard(true);

    setTimeout(() => {
      setNotificationType('detection');
      setShowNotification(true);
    }, 5000);
  };

  const handleDemoNotification = (type: 'detection' | 'monetization' | 'approval' | 'impersonation' | 'brand_collab') => {
    setNotificationType(type);
    if (type === 'impersonation') {
      setFakeAccountName('luxelyla_88');
    } else if (type === 'brand_collab') {
      setBrandName('XProtein');
    }
    setShowNotification(true);
  };

  const handleUpdateSettings = (settings: any) => {
    if (user.facePin) {
      const updatedFacePin = {
        ...user.facePin,
        settings,
        updatedAt: new Date().toISOString()
      };
      updateUserFacePin(updatedFacePin);
    }
  };

  const handleDetectionFound = (accountName: string, contentCount: number) => {
    setFakeAccountName(accountName);
    setNotificationType('impersonation');
    setShowNotification(true);
  };

  const handleFlagAccount = (accountId: string, reason: string) => {
    console.log(`Flagged account ${accountId} for reason: ${reason}`);
    setShowFlaggingEngine(false);

    setTimeout(() => {
      setNotificationType('impersonation');
      setFakeAccountName('luxelyla_88');
      setShowNotification(true);
    }, 500);
  };

  const handleClaimContent = (accountId?: string, contentId?: string) => {
    setSelectedAccountId(accountId);
    setSelectedContentId(contentId);
    setShowClaimRecovery(true);
    setShowNotification(false);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">

      <PageHeader
        title="Face Pin"
        subtitle="Control and monetize your digital identity"
        onBack={onBack}
      />

      <div className="relative z-10 max-w-4xl mx-auto p-4 pb-32 md:pb-16 pt-16">
        {!showSetup && !showDashboard && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 mb-6 border border-gray-200">
              <div className="flex items-center mb-4">
                <Shield className="h-8 w-8 text-blue-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">Face Pin</h2>
              </div>
              <p className="text-gray-700 mb-6">
                Face Pin is a revolutionary tool that lets you claim, control, and monetize the use of your face in digital content across the FinePOSEY platform.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                  <div className="flex items-center mb-2">
                    <Bell className="h-5 w-5 text-blue-600 mr-2" />
                    <h3 className="text-gray-900 font-medium">Detection & Notification</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Get notified when your face appears in any content uploaded to the platform.
                  </p>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                  <div className="flex items-center mb-2">
                    <Lock className="h-5 w-5 text-blue-600 mr-2" />
                    <h3 className="text-gray-900 font-medium">Approval Control</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Require your approval before your face can be published in content.
                  </p>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                  <div className="flex items-center mb-2">
                    <DollarSign className="h-5 w-5 text-blue-600 mr-2" />
                    <h3 className="text-gray-900 font-medium">Royalty Payments</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Earn royalties when your face contributes to monetized content.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h3 className="text-gray-900 font-medium mb-4">Face Pin Status</h3>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start mb-6">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-yellow-700 font-medium mb-1">Not Protected</p>
                  <p className="text-gray-700 text-sm">
                    Your face is not currently protected by Face Pin. This means your face can be used in content without your knowledge or consent, and you will not earn royalties from monetized content featuring your face.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
                <button
                  onClick={() => setShowSetup(true)}
                  className="md:flex-1 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white rounded-lg py-3 font-medium transition-colors shadow-lg"
                >
                  Set Up Face Pin
                </button>
                <button
                  onClick={() => setShowSearch(true)}
                  className="md:flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 border border-gray-300 rounded-lg py-3 font-medium transition-colors flex items-center justify-center"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Search for Your Face
                </button>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h3 className="text-gray-900 font-medium mb-4">Demo Notifications</h3>
              <p className="text-gray-600 text-sm mb-4">
                See examples of Face Pin notifications:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <button
                  onClick={() => handleDemoNotification('detection')}
                  className="bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 transition-colors"
                >
                  <Eye className="h-6 w-6 text-blue-600 mb-2" />
                  <h4 className="text-gray-900 font-medium mb-1">Face Detected</h4>
                  <p className="text-gray-600 text-xs">
                    See a notification when your face is detected
                  </p>
                </button>
                <button
                  onClick={() => handleDemoNotification('approval')}
                  className="bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 transition-colors"
                >
                  <Shield className="h-6 w-6 text-blue-600 mb-2" />
                  <h4 className="text-gray-900 font-medium mb-1">Approval Request</h4>
                  <p className="text-gray-600 text-xs">
                    See a notification for content approval
                  </p>
                </button>
                <button
                  onClick={() => handleDemoNotification('monetization')}
                  className="bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 transition-colors"
                >
                  <DollarSign className="h-6 w-6 text-blue-600 mb-2" />
                  <h4 className="text-gray-900 font-medium mb-1">Earnings Update</h4>
                  <p className="text-gray-600 text-xs">
                    See a notification about royalty earnings
                  </p>
                </button>
                <button
                  onClick={() => handleDemoNotification('impersonation')}
                  className="bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 transition-colors"
                >
                  <AlertTriangle className="h-6 w-6 text-red-600 mb-2" />
                  <h4 className="text-gray-900 font-medium mb-1">Fake Account Alert</h4>
                  <p className="text-gray-600 text-xs">
                    See a notification about impersonation
                  </p>
                </button>
                <button
                  onClick={() => handleDemoNotification('brand_collab')}
                  className="bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 transition-colors"
                >
                  <Briefcase className="h-6 w-6 text-green-600 mb-2" />
                  <h4 className="text-gray-900 font-medium mb-1">Brand Collab</h4>
                  <p className="text-gray-600 text-xs">
                    See a brand collaboration opportunity
                  </p>
                </button>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h3 className="text-gray-900 font-medium mb-4">Advanced Protection Tools</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <button
                  onClick={() => setShowAppearancesFeed(true)}
                  className="bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 transition-colors text-left"
                >
                  <div className="flex items-center mb-2">
                    <Eye className="h-6 w-6 text-blue-600 mr-2" />
                    <h4 className="text-gray-900 font-medium">Appearances Feed</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    View all content where your face has been detected, organized by event.
                  </p>
                </button>
                <button
                  onClick={() => setShowFlaggingEngine(true)}
                  className="bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 transition-colors text-left"
                >
                  <div className="flex items-center mb-2">
                    <Flag className="h-6 w-6 text-red-600 mr-2" />
                    <h4 className="text-gray-900 font-medium">Fake Account Flagging</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Detect and flag suspicious accounts that may be using your face without permission.
                  </p>
                </button>
                <button
                  onClick={() => setShowClaimRecovery(true)}
                  className="bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 transition-colors text-left"
                >
                  <div className="flex items-center mb-2">
                    <Unlock className="h-6 w-6 text-green-600 mr-2" />
                    <h4 className="text-gray-900 font-medium">Claim & Recovery</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Claim back content that uses your face without permission and recover lost revenue.
                  </p>
                </button>
                <button
                  onClick={() => setShowVerifiedProgram(true)}
                  className="bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 transition-colors text-left"
                >
                  <div className="flex items-center mb-2">
                    <UserCheck className="h-6 w-6 text-blue-600 mr-2" />
                    <h4 className="text-gray-900 font-medium">Verified Program</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Get verified with a badge and enhanced protection features for your digital identity.
                  </p>
                </button>
              </div>
            </div>
          </div>
        )}

        {showDashboard && (
          <FacePinDashboard
            onClose={() => setShowDashboard(false)}
            onUpdateSettings={handleUpdateSettings}
          />
        )}

        {/* Production-Ready Integration Dashboard */}
        <div className="mt-6">
          <div className="bg-blue-600 rounded-2xl p-6 mb-6 text-white">
            <div className="flex items-center mb-2">
              <Shield className="h-8 w-8 mr-3" />
              <h2 className="text-2xl font-bold">Face Pin™ Security Layer</h2>
            </div>
            <p className="text-blue-100">
              The complete identity protection and monetization system integrated across all of POSEY
            </p>
          </div>

          <FacePinIntegrationDashboard
            userId={user.id}
            userName={user.name}
          />
        </div>

        {/* System Integration Features */}
        <div className="mt-6 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-900 font-medium mb-4 flex items-center">
            <Sparkles className="h-5 w-5 text-blue-600 mr-2" />
            Advanced Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
            <button
              onClick={() => setShowKPIDashboard(true)}
              className="bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg p-4 transition-all shadow-lg text-left"
            >
              <div className="flex items-center mb-2">
                <BarChart className="h-6 w-6 mr-2" />
                <h4 className="font-bold">KPI Dashboard</h4>
              </div>
              <p className="text-blue-100 text-sm">
                Real-time metrics: consent turnaround, auto-approval %, rights-clean coverage, royalty yields, cultural carry index.
              </p>
            </button>
            <button
              onClick={() => setShowConsentTickets(true)}
              className="bg-white hover:bg-gray-50 border-2 border-blue-200 rounded-lg p-4 transition-colors text-left"
            >
              <div className="flex items-center mb-2">
                <Ticket className="h-6 w-6 text-blue-600 mr-2" />
                <h4 className="text-gray-900 font-medium">Consent Tickets</h4>
              </div>
              <p className="text-gray-600 text-sm">
                Manage approval requests with granular scope control (organic/commercial/licensing).
              </p>
            </button>
            <button
              onClick={() => setShowAttributionGraph(true)}
              className="bg-white hover:bg-gray-50 border-2 border-purple-200 rounded-lg p-4 transition-colors text-left"
            >
              <div className="flex items-center mb-2">
                <GitBranch className="h-6 w-6 text-purple-600 mr-2" />
                <h4 className="text-gray-900 font-medium">Attribution Graph</h4>
              </div>
              <p className="text-gray-600 text-sm">
                Track your face through Content → Folder → CloneTree → Marketplace lifecycle.
              </p>
            </button>
            <button
              onClick={() => setShowPresenceScore(true)}
              className="bg-white hover:bg-gray-50 border-2 border-orange-200 rounded-lg p-4 transition-colors text-left"
            >
              <div className="flex items-center mb-2">
                <TrendingUp className="h-6 w-6 text-orange-600 mr-2" />
                <h4 className="text-gray-900 font-medium">Presence Score</h4>
              </div>
              <p className="text-gray-600 text-sm">
                0-1000 influence rating that feeds into LOOPRank™ Factor 10 and TasteRank™.
              </p>
            </button>
            <button
              onClick={() => setShowCollaborativeEarnings(true)}
              className="bg-white hover:bg-gray-50 border-2 border-emerald-200 rounded-lg p-4 transition-colors text-left"
            >
              <div className="flex items-center mb-2">
                <Handshake className="h-6 w-6 text-emerald-600 mr-2" />
                <h4 className="text-gray-900 font-medium">Co-Ownership Earnings</h4>
              </div>
              <p className="text-gray-600 text-sm">
                Track collaborative revenue splits when your face appears in sponsored content.
              </p>
            </button>
          </div>
        </div>

        {/* Smart Contract & Licensing Templates */}
        <div className="mt-6 bg-white border-2 border-blue-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-900 font-bold mb-2 flex items-center">
            <FileText className="h-6 w-6 text-blue-600 mr-2" />
            Smart Contract Templates
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Automatic contract compilation with Face Pin roster, consent scopes, and immutable 20% platform share
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <Users className="h-5 w-5 text-green-600" />
                <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full">FREE</span>
              </div>
              <h4 className="text-gray-900 font-medium mb-1">Organic Share</h4>
              <p className="text-gray-600 text-xs mb-3">
                Non-commercial, community pools
              </p>
              <div className="space-y-1 text-xs text-gray-600">
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-green-600 mr-1" />
                  Peer remixing
                </div>
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-green-600 mr-1" />
                  Community reposting
                </div>
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-green-600 mr-1" />
                  20% platform share
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <Briefcase className="h-5 w-5 text-blue-600" />
                <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">PAID</span>
              </div>
              <h4 className="text-gray-900 font-medium mb-1">Commercial Ads</h4>
              <p className="text-gray-600 text-xs mb-3">
                Term + geography + media rights
              </p>
              <div className="space-y-1 text-xs text-gray-600">
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-blue-600 mr-1" />
                  Brand campaigns
                </div>
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-blue-600 mr-1" />
                  Geographic limits
                </div>
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-blue-600 mr-1" />
                  20% platform share
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <FileText className="h-5 w-5 text-purple-600" />
                <span className="text-xs font-semibold text-purple-600 bg-purple-100 px-2 py-1 rounded-full">LOOP</span>
              </div>
              <h4 className="text-gray-900 font-medium mb-1">LOOP Memory</h4>
              <p className="text-gray-600 text-xs mb-3">
                Editorial, anthology, documentary
              </p>
              <div className="space-y-1 text-xs text-gray-600">
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-purple-600 mr-1" />
                  Perpetual use
                </div>
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-purple-600 mr-1" />
                  Attribution required
                </div>
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-purple-600 mr-1" />
                  20% platform share
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <GitBranch className="h-5 w-5 text-orange-600" />
                <span className="text-xs font-semibold text-orange-600 bg-orange-100 px-2 py-1 rounded-full">RESALE</span>
              </div>
              <h4 className="text-gray-900 font-medium mb-1">Resale Royalty</h4>
              <p className="text-gray-600 text-xs mb-3">
                Clone tree ancestry tracking
              </p>
              <div className="space-y-1 text-xs text-gray-600">
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-orange-600 mr-1" />
                  Multi-generation
                </div>
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-orange-600 mr-1" />
                  Ancestry royalties
                </div>
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-orange-600 mr-1" />
                  20% platform share
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TasteRank Signals */}
        <div className="mt-6 bg-white border-2 border-orange-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-900 font-bold mb-2 flex items-center">
            <Target className="h-6 w-6 text-orange-600 mr-2" />
            TasteRank™ Signals
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Face Pin contributes 4 signals to personalized discovery and branded placements
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <Eye className="h-5 w-5 text-blue-600" />
                <span className="text-2xl font-bold text-blue-600">850</span>
              </div>
              <h4 className="text-gray-900 font-medium mb-1">PresenceScore</h4>
              <p className="text-gray-600 text-xs mb-2">
                Visibility across content (0-1000)
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">Feeds into LOOPRank F10</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <Shield className="h-5 w-5 text-green-600" />
                <span className="text-2xl font-bold text-green-600">92</span>
              </div>
              <h4 className="text-gray-900 font-medium mb-1">ConsentScore</h4>
              <p className="text-gray-600 text-xs mb-2">
                Commercial friendliness (0-100)
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">Branded placement eligible</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <Star className="h-5 w-5 text-purple-600" />
                <span className="text-2xl font-bold text-purple-600">78</span>
              </div>
              <h4 className="text-gray-900 font-medium mb-1">PeerScore</h4>
              <p className="text-gray-600 text-xs mb-2">
                Review trust + collaboration (0-100)
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">LOOPRank Factor 9</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <Globe className="h-5 w-5 text-orange-600" />
                <span className="text-2xl font-bold text-orange-600">65</span>
              </div>
              <h4 className="text-gray-900 font-medium mb-1">CulturalCarry</h4>
              <p className="text-gray-600 text-xs mb-2">
                Clone spread + locales (0-100)
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-orange-600 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">47 clones, 8 cities</p>
            </div>
          </div>
        </div>

        {/* Discovery & Branded Placements */}
        <div className="mt-6 bg-white border-2 border-emerald-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-900 font-bold mb-2 flex items-center">
            <Package className="h-6 w-6 text-emerald-600 mr-2" />
            Discovery & Branded Placements
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Content with clean consents prioritized for premium brand campaigns and seasonal feed modules
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <div className="h-10 w-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold mr-3">
                  ✓
                </div>
                <div>
                  <h4 className="text-gray-900 font-medium">Premium Eligible</h4>
                  <p className="text-gray-500 text-xs">High commercial friendliness</p>
                </div>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">ConsentScore</span>
                  <span className="font-semibold text-green-600">92 / 75+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">PresenceScore</span>
                  <span className="font-semibold text-blue-600">850 / 600+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">PeerScore</span>
                  <span className="font-semibold text-purple-600">78 / 70+</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-gray-900 font-medium mb-3">Seasonal Feed Modules</h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-emerald-600 mr-2" />
                  <span className="text-gray-600">Festival Fits</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-emerald-600 mr-2" />
                  <span className="text-gray-600">Wedding Season</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-emerald-600 mr-2" />
                  <span className="text-gray-600">Resort Collection</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-emerald-600 mr-2" />
                  <span className="text-gray-600">Street Style Week</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-3 w-3 text-emerald-600 mr-2" />
                  <span className="text-gray-600">Holiday Looks</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-gray-900 font-medium mb-3">Brand Campaign Stats</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600">CPM Rate</span>
                    <span className="text-sm font-bold text-gray-900">$15.00</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600">Placements</span>
                    <span className="text-sm font-bold text-gray-900">127</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600">Conversion Rate</span>
                    <span className="text-sm font-bold text-gray-900">8.2%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div className="bg-purple-600 h-1.5 rounded-full" style={{ width: '82%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Collaboration & Policy Management */}
        <div className="mt-6">
          <FacePinCollaborationManager />
        </div>

        {/* Brand & AdTech Integration */}
        <div className="mt-6">
          <BrandAdTechIntegration />
        </div>

        {/* Style Node, Wardrobe AI, TrendMap */}
        <div className="mt-6">
          <StyleNodeTrendMapSystem />
        </div>

        {/* Privacy, Safety & Control */}
        <div className="mt-6">
          <FacePinPrivacySafetyControl />
        </div>

        {/* Real-World Example: One Clip, Many Earnings */}
        <div className="mt-6">
          <FestivalFitsEarningsExample />
        </div>
      </div>

      {showSetup && <FacePin onClose={handleSetupComplete} />}

      {showNotification && (
        <FacePinNotification
          type={notificationType}
          contentTitle={notificationType === 'brand_collab' ? "Fitness Protein Campaign" : "Summer Fashion Week 2025"}
          creatorName="Fashion Forward"
          timestamp={new Date().toISOString()}
          accountName={fakeAccountName}
          brandName={brandName}
          onClose={() => setShowNotification(false)}
          onViewDashboard={() => {
            setShowNotification(false);
            setShowDashboard(true);
          }}
          onClaimContent={(accountName) => handleClaimContent(undefined, undefined)}
        />
      )}

      {showSearch && (
        <FacePinSearch
          onClose={() => setShowSearch(false)}
          onDetectionFound={handleDetectionFound}
        />
      )}

      {showAppearancesFeed && (
        <FacePinAppearancesFeed
          onClose={() => setShowAppearancesFeed(false)}
          onApprove={(id) => console.log('Approved appearance:', id)}
          onDeny={(id) => console.log('Denied appearance:', id)}
          onViewDetails={(id) => console.log('View details for appearance:', id)}
        />
      )}

      {showFlaggingEngine && (
        <FakeAccountFlaggingEngine
          onClose={() => setShowFlaggingEngine(false)}
          onFlagAccount={handleFlagAccount}
        />
      )}

      {showClaimRecovery && (
        <FacePinClaimRecovery
          onClose={() => setShowClaimRecovery(false)}
          accountId={selectedAccountId}
          contentId={selectedContentId}
        />
      )}

      {/* {showVerifiedProgram && (
        <VerifiedCreatorProgram
          onClose={() => setShowVerifiedProgram(false)}
        />
      )} */}

      {showConsentTickets && user && (
        <FacePinConsentTickets
          userId={user.id}
          onClose={() => setShowConsentTickets(false)}
        />
      )}

      {showAttributionGraph && user?.facePin && (
        <FacePinAttributionGraph
          pinId={user.facePin.id}
          userId={user.id}
          onClose={() => setShowAttributionGraph(false)}
        />
      )}

      {showPresenceScore && user?.facePin && (
        <FacePinPresenceScore
          pinId={user.facePin.id}
          userId={user.id}
          onClose={() => setShowPresenceScore(false)}
        />
      )}

      {showCollaborativeEarnings && user && (
        <FacePinCollaborativeEarnings
          userId={user.id}
          onClose={() => setShowCollaborativeEarnings(false)}
        />
      )}

      {showKPIDashboard && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-white">
          <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between z-10">
            <h2 className="text-xl font-bold text-gray-900">Face Pin™ KPI Dashboard</h2>
            <button
              onClick={() => setShowKPIDashboard(false)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>
          <FacePinKPIDashboard />
        </div>
      )}

      {/* Floating Action Menu */}
      {onPageChange && (
        <div className="fixed bottom-32 right-6 z-50">
          <FloatingActionMenu
            onFacePin={() => onPageChange('facepin-page')}
            onWardrobe={() => onPageChange('wardrobe')}
            onStyleAssist={() => onPageChange('style-assist')}
            onLoop={() => onPageChange('loop')}
            onPOVCamera={() => onPageChange('feed')}
            onLOOPRank={() => onPageChange('looprank')}
            onContentUpload={() => onPageChange('content-architecture')}
          />
        </div>
      )}

      {/* Navigation Footer */}
      {onPageChange && (
        <Navigation
          currentPage="facepin"
          onPageChange={onPageChange}
          className="fixed bottom-0 left-0 right-0"
        />
      )}
    </div>
  );
};

export default FacePinPage;
