import React, { useState } from 'react';
import { ArrowLeft, Sparkles, Brain, Target, Route, GitBranch, Zap, Play, Clock, Users, MessageCircle, Heart, Calendar, TrendingUp, Award, Layers, DollarSign } from 'lucide-react';
import TasteAITargetingEngine from '../components/TasteAITargetingEngine';
import BrandAdPlacementDashboard from '../components/BrandAdPlacementDashboard';
import SmartContentRoutingEngine from '../components/SmartContentRoutingEngine';
import CloneTreeAttributionEngine from '../components/CloneTreeAttributionEngine';
import BrandAdTechBenefits from '../components/BrandAdTechBenefits';
import PradaUseCaseSimulation from '../components/PradaUseCaseSimulation';
import PersistentAdMemory from '../components/PersistentAdMemory';
import TasteGraphCohortTargeting from '../components/TasteGraphCohortTargeting';
import MultiLevelCloneAttribution from '../components/MultiLevelCloneAttribution';
import ConversationSponsorship from '../components/ConversationSponsorship';
import MoodBasedRetargeting from '../components/MoodBasedRetargeting';
import CulturalMomentActivation from '../components/CulturalMomentActivation';
import CloneVelocityEngine from '../components/CloneVelocityEngine';
import CommunityCuratedCampaigns from '../components/CommunityCuratedCampaigns';
import CrossCategoryTargeting from '../components/CrossCategoryTargeting';
import FirstPartyAttribution from '../components/FirstPartyAttribution';

interface TasteFeedAdTechPageProps {
  onBack: () => void;
}

type ViewMode = 'overview' | 'targeting' | 'placement' | 'routing' | 'attribution' | 'benefits' | 'simulation' | 'memory' | 'cohorts' | 'multilevel' | 'conversation' | 'mood' | 'cultural' | 'velocity' | 'community' | 'crosscategory' | 'firstparty';

const TasteFeedAdTechPage: React.FC<TasteFeedAdTechPageProps> = ({ onBack }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('overview');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Taste Feed Ad Tech</h1>
              <p className="text-sm text-gray-600">
                Next-generation advertising infrastructure powered by cultural intelligence
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-2 p-1 bg-gray-100 rounded-xl overflow-x-auto">
            <button
              onClick={() => setViewMode('overview')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'overview'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Overview
            </button>
            <button
              onClick={() => setViewMode('simulation')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'simulation'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Play className="w-4 h-4" />
              Prada Example
            </button>
            <button
              onClick={() => setViewMode('benefits')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'benefits'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Zap className="w-4 h-4" />
              Brand Benefits
            </button>
            <button
              onClick={() => setViewMode('attribution')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'attribution'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <GitBranch className="w-4 h-4" />
              Clone Tree
            </button>
            <button
              onClick={() => setViewMode('targeting')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'targeting'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Brain className="w-4 h-4" />
              AI Targeting
            </button>
            <button
              onClick={() => setViewMode('placement')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'placement'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Target className="w-4 h-4" />
              Placement
            </button>
            <button
              onClick={() => setViewMode('routing')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'routing'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Route className="w-4 h-4" />
              Routing
            </button>
            <button
              onClick={() => setViewMode('memory')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'memory'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Clock className="w-4 h-4" />
              Ad Memory
            </button>
            <button
              onClick={() => setViewMode('cohorts')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'cohorts'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Users className="w-4 h-4" />
              Cohorts
            </button>
            <button
              onClick={() => setViewMode('multilevel')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'multilevel'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <GitBranch className="w-4 h-4" />
              Multi-Level
            </button>
            <button
              onClick={() => setViewMode('conversation')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'conversation'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              Conversations
            </button>
            <button
              onClick={() => setViewMode('mood')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'mood'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Heart className="w-4 h-4" />
              Mood Targeting
            </button>
            <button
              onClick={() => setViewMode('cultural')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'cultural'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Cultural Moments
            </button>
            <button
              onClick={() => setSelectedView('velocity')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'velocity'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              Velocity
            </button>
            <button
              onClick={() => setViewMode('community')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'community'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Award className="w-4 h-4" />
              Community
            </button>
            <button
              onClick={() => setViewMode('crosscategory')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'crosscategory'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Layers className="w-4 h-4" />
              Cross-Category
            </button>
            <button
              onClick={() => setViewMode('firstparty')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === 'firstparty'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <DollarSign className="w-4 h-4" />
              Attribution
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {viewMode === 'overview' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Hero Section */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl border border-gray-800 p-10 text-white mb-8">
            <h2 className="text-4xl font-bold mb-4">
              The FinePOSEY Ad Tech Revolution
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed mb-6">
              Where Google indexes information and Facebook targets demographics,
              <span className="font-bold text-cyan-400"> FinePOSEY indexes human taste</span> —
              and uses it to power frictionless advertising through culture.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="font-bold text-lg mb-2">Taste Feeds™</h3>
                <p className="text-sm text-gray-400">
                  Cultural ad channels where brands insert into relevant taste lanes, not demographics
                </p>
              </div>

              <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mb-4">
                  <Route className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="font-bold text-lg mb-2">Content Archive™</h3>
                <p className="text-sm text-gray-400">
                  Smart placement engine that tags, enriches, and routes all content intelligently
                </p>
              </div>

              <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-bold text-lg mb-2">Taste AI</h3>
                <p className="text-sm text-gray-400">
                  Ad targeting that feels like serendipitous discovery, not interruption
                </p>
              </div>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">How Taste Feed Ad Tech Works</h2>

            <div className="space-y-6">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center">
                  <span className="text-2xl font-bold text-cyan-600">1</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Taste Feeds™ = Cultural Ad Channels
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-3">
                    Interest-based feeds (Fashion, Travel, Decor, etc.) are AI-curated discovery zones.
                    Each feed is simultaneously a user-facing content hub, monetizable media channel,
                    and ad delivery lane for brands.
                  </p>
                  <div className="p-4 bg-cyan-50 border border-cyan-200 rounded-xl">
                    <p className="text-sm text-cyan-900">
                      <strong>Key Insight:</strong> Brands no longer "target demographics" —
                      they insert themselves into relevant taste lanes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-2xl font-bold text-blue-600">2</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Content Contribution Archive™ = Smart Placement Engine
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-3">
                    Every time content is uploaded (by user, creator, or brand), it's tagged, enriched,
                    and routed by Taste AI. The system scans for purpose, context, product tags,
                    and performance signals.
                  </p>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                    <p className="text-sm text-blue-900">
                      <strong>Key Insight:</strong> This automates intelligent ad placement into the right feeds —
                      UGC and brand content share the same discovery rails, leveled by relevance, not budget.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                  <span className="text-2xl font-bold text-purple-600">3</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Taste AI = The New Ad Targeting Brain
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-3">
                    Instead of cookie-based retargeting or keyword bidding, FinePOSEY uses Taste AI to
                    build real-time Taste Graphs for every user, understand their evolving style and intent,
                    and place brand content into the exact moment of emotional + contextual relevance.
                  </p>
                  <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl">
                    <p className="text-sm text-purple-900">
                      <strong>Key Insight:</strong> Taste AI delivers ad targeting that feels like
                      serendipitous discovery, not interruption.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Competitive Advantage */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Why This Beats Legacy Ad Platforms</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-red-900 mb-3">Legacy Platforms (Facebook/Google)</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-red-800">
                    <span className="text-red-500">✗</span>
                    <span>Cookie-based tracking (privacy concerns)</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-red-800">
                    <span className="text-red-500">✗</span>
                    <span>Demographic stereotyping</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-red-800">
                    <span className="text-red-500">✗</span>
                    <span>Interruptive ad experience</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-red-800">
                    <span className="text-red-500">✗</span>
                    <span>High ad fatigue and banner blindness</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-red-800">
                    <span className="text-red-500">✗</span>
                    <span>Low contextual relevance</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-green-900 mb-3">Taste Feed Ad Tech</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-green-800">
                    <span className="text-green-500">✓</span>
                    <span>Zero cookies, privacy-first targeting</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-green-800">
                    <span className="text-green-500">✓</span>
                    <span>Individual taste profiling</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-green-800">
                    <span className="text-green-500">✓</span>
                    <span>Discovery-led experience</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-green-800">
                    <span className="text-green-500">✓</span>
                    <span>8.2x higher engagement rates</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-green-800">
                    <span className="text-green-500">✓</span>
                    <span>Deep cultural + temporal context</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {viewMode === 'simulation' && <PradaUseCaseSimulation />}
      {viewMode === 'benefits' && <BrandAdTechBenefits />}
      {viewMode === 'attribution' && <CloneTreeAttributionEngine />}
      {viewMode === 'targeting' && <TasteAITargetingEngine />}
      {viewMode === 'placement' && <BrandAdPlacementDashboard />}
      {viewMode === 'routing' && <SmartContentRoutingEngine />}
      {viewMode === 'memory' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <PersistentAdMemory />
        </div>
      )}
      {viewMode === 'cohorts' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <TasteGraphCohortTargeting />
        </div>
      )}
      {viewMode === 'multilevel' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <MultiLevelCloneAttribution />
        </div>
      )}
      {viewMode === 'conversation' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <ConversationSponsorship />
        </div>
      )}
      {viewMode === 'mood' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <MoodBasedRetargeting />
        </div>
      )}
      {viewMode === 'cultural' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <CulturalMomentActivation />
        </div>
      )}
      {viewMode === 'velocity' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <CloneVelocityEngine />
        </div>
      )}
      {viewMode === 'community' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <CommunityCuratedCampaigns />
        </div>
      )}
      {viewMode === 'crosscategory' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <CrossCategoryTargeting />
        </div>
      )}
      {viewMode === 'firstparty' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <FirstPartyAttribution />
        </div>
      )}
    </div>
  );
};

export default TasteFeedAdTechPage;
