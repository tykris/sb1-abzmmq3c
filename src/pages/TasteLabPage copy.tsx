import React, { useState } from 'react';
import { Sparkles, TrendingUp, Calendar, Star, Gift, Download, Plus, BarChart3, DollarSign, ArrowLeft } from 'lucide-react';
import { useTasteLab } from '../hooks/useTasteLab';
import { DailyQuizCard } from '../components/DailyQuizCard';
import { RatingSystem } from '../components/RatingSystem';
import { StyleDeckCreator } from '../components/StyleDeckCreator';
import { useAppContext } from '../context/AppContext';
import { Navigation } from '../components/Navigation';
import { FloatingActionMenu } from '../components/FloatingActionMenu';

// Lazy load heavy components
const TasteEvolutionChart = React.lazy(() => import('../components/TasteEvolutionChart').then(module => ({ default: module.TasteEvolutionChart })));
const TasteAIEngine = React.lazy(() => import('../components/TasteAIEngine').then(module => ({ default: module.TasteAIEngine })));
const TastePredictor = React.lazy(() => import('../components/TastePredictor').then(module => ({ default: module.TastePredictor })));
const AdvancedTasteAnalyzer = React.lazy(() => import('../components/AdvancedTasteAnalyzer').then(module => ({ default: module.AdvancedTasteAnalyzer })));
const ConversionFunnelDashboard = React.lazy(() => import('../components/ConversionFunnelDashboard').then(module => ({ default: module.ConversionFunnelDashboard })));
const PeerInfluenceMetrics = React.lazy(() => import('../components/PeerInfluenceMetrics').then(module => ({ default: module.PeerInfluenceMetrics })));
const POVAIHub = React.lazy(() => import('../components/POVAIHub').then(module => ({ default: module.POVAIHub })));

interface TasteLabPageProps {
  onBack?: () => void;
  onPageChange?: (page: string) => void;
}

export const TasteLabPage: React.FC<TasteLabPageProps> = ({ onBack, onPageChange }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'ai-engine' | 'predictor' | 'analyzer' | 'analytics' | 'peer-influence' | 'evolution' | 'quizzes' | 'rating' | 'decks' | 'pov-ai'>('overview');
  const [showDeckCreator, setShowDeckCreator] = useState(false);
  const [showPOVAIHub, setShowPOVAIHub] = useState(false);
  
  const {
    tasteEvolution,
    dailyQuiz,
    weeklyQuiz,
    ratingItems,
    styleDecks,
    tasteInsights,
    tokenActivity,
    isLoading,
    completeDailyQuiz,
    rateItem,
    createStyleDeck,
    exportTasteProfile
  } = useTasteLab();

  const { state } = useAppContext();

  const handleExportProfile = async () => {
    try {
      const exportData = await exportTasteProfile();
      const blob = new Blob([exportData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `taste-profile-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to export taste profile:', error);
    }
  };

  const renderOverviewTab = () => (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/10 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Sparkles className="w-8 h-8" />
            <span className="text-2xl font-bold">{state.user?.cultureTokens || 0}</span>
          </div>
          <div className="text-gray-300">Culture Tokens</div>
        </div>
        
        <div className="bg-white/5 rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white">{tasteEvolution.length}</span>
          </div>
          <div className="text-white/70">Evolution Points</div>
        </div>
        
        <div className="bg-white/5 rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Star className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white">{styleDecks.length}</span>
          </div>
          <div className="text-white/70">Style Decks</div>
        </div>
        
        <div className="bg-white/5 rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white">
              {dailyQuiz?.completed ? '✓' : '○'}
            </span>
          </div>
          <div className="text-white/70">Today's Quiz</div>
        </div>
      </div>

      {/* Daily Quiz */}
      <DailyQuizCard
        quiz={dailyQuiz}
        onComplete={completeDailyQuiz}
      />

      {/* Recent Insights */}
      <div className="bg-white/5 rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-6">Taste Insights</h3>
        <div className="space-y-4">
          {tasteInsights.slice(0, 3).map((insight) => (
            <div key={insight.id} className="border-l-4 border-white pl-4">
              <h4 className="font-semibold text-white">{insight.title}</h4>
              <p className="text-white/70 text-sm mt-1">{insight.description}</p>
              <div className="flex items-center space-x-4 mt-2">
                <span className="text-xs text-white/400 font-medium">
                  {Math.round(insight.confidence * 100)}% confidence
                </span>
                {insight.actionable && (
                  <span className="text-xs bg-white/10 text-gray-300 px-2 py-1 rounded-full">
                    Actionable
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Token Activity */}
      <div className="bg-white/5 rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
        <div className="space-y-3">
          {tokenActivity.slice(0, 5).map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-white">{activity.activity}</div>
                <div className="text-sm text-white/70">
                  {activity.timestamp.toLocaleDateString()}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Gift className="w-4 h-4 text-white/400" />
                <span className="font-semibold text-white/400">
                  +{activity.tokensEarned}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderEvolutionTab = () => (
    <div className="space-y-8">
      <TasteEvolutionChart evolution={tasteEvolution} />
      
      {/* Detailed Evolution Timeline */}
      <div className="bg-white/5 rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-6">Evolution Timeline</h3>
        <div className="space-y-4">
          {tasteEvolution.length === 0 ? (
            <div className="text-center py-8">
              <BarChart3 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-white/70">
                Your taste evolution will appear here as you interact with content and complete quizzes.
              </p>
            </div>
          ) : (
            tasteEvolution.map((evolution) => (
              <div key={evolution.id} className="border-l-4 border-white pl-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-white">
                    Evolution Score: {evolution.evolutionScore}
                  </h4>
                  <span className="text-sm text-white/70">
                    {evolution.date.toLocaleDateString()}
                  </span>
                </div>
                <div className="mt-2 space-y-1">
                  {evolution.changes.map((change, index) => (
                    <div key={index} className="text-sm text-white/70">
                      <span className="font-medium capitalize">{change.category}</span>: {change.reason}
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  const renderQuizzesTab = () => (
    <div className="space-y-8">
      <DailyQuizCard
        quiz={dailyQuiz}
        onComplete={completeDailyQuiz}
      />
      
      {weeklyQuiz && (
        <DailyQuizCard
          quiz={weeklyQuiz}
          onComplete={completeDailyQuiz}
        />
      )}
      
      {/* Quiz History */}
      <div className="bg-white/5 rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-6">Quiz History</h3>
        <div className="text-center py-8">
          <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-white/70">
            Your quiz completion history will appear here.
          </p>
        </div>
      </div>
    </div>
  );

  const renderRatingTab = () => (
    <RatingSystem
      items={ratingItems}
      onRate={rateItem}
    />
  );

  const renderDecksTab = () => (
    <div className="space-y-8">
      {/* Create New Deck Button */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-white">Style Decks</h3>
          <p className="text-white/70">Curate your perfect style collections</p>
        </div>
        <button
          onClick={() => setShowDeckCreator(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-white/10 to-white/10 text-white px-6 py-3 rounded-xl hover:from-white/20 hover:to-white/20 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <Plus className="w-5 h-5" />
          <span>Create Deck</span>
        </button>
      </div>

      {/* Style Decks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {styleDecks.map((deck) => (
          <div key={deck.id} className="bg-white/5 rounded-2xl shadow-lg overflow-hidden">
            <img
              src={deck.coverImage}
              alt={deck.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold text-white">{deck.name}</h4>
                  <p className="text-sm text-white/70 mt-1">{deck.description}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  deck.isPublic 
                    ? 'bg-white/10 text-gray-300' 
                    : 'bg-gray-100 text-white/80'
                }`}>
                  {deck.isPublic ? 'Public' : 'Private'}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-sm text-white/70 mb-4">
                <span>{deck.items.length} items</span>
                <span>{deck.theme}</span>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {deck.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-white/10 text-white/400 rounded-full text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-white/70">
                  <span>❤️ {deck.likes}</span>
                  <span>📌 {deck.saves}</span>
                </div>
                <button className="text-white/400 hover:text-white/400 text-sm font-medium">
                  View Deck →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {styleDecks.length === 0 && (
        <div className="text-center py-12">
          <Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h4 className="text-xl font-semibold text-white/70 mb-2">
            No Style Decks Yet
          </h4>
          <p className="text-white/60 mb-6">
            Create your first style deck to start curating your perfect collections
          </p>
          <button
            onClick={() => setShowDeckCreator(true)}
            className="bg-gradient-to-r from-white/10 to-white/10 text-white px-8 py-3 rounded-xl hover:from-white/20 hover:to-white/20 transition-all duration-200 font-medium"
          >
            Create Your First Deck
          </button>
          <button
            onClick={() => window.location.href = '#marketplace'}
            className="flex items-center space-x-2 bg-gradient-to-r from-white/10 to-white/10 text-white px-4 py-2 rounded-lg hover:from-white/20 hover:to-white/20 transition-all duration-200"
          >
            <DollarSign className="w-5 h-5" />
            <span>Marketplace</span>
          </button>
        </div>
      )}
    </div>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-12 h-12 text-white/400 mx-auto mb-4 animate-spin" />
          <p className="text-white/70">Loading your TASTE LAB...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Back Button */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-on-dark-secondary hover:text-on-dark transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>
            <h1 className="text-lg font-semibold text-on-dark">Taste Lab</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-12">
        {/* Tab Navigation */}
        <div className="bg-white/5 rounded-2xl shadow-lg mb-8">
          <div className="flex border-b border-white/10">
            {[
              { id: 'overview', label: 'Overview', icon: Sparkles },
              { id: 'ai-engine', label: 'AI Engine', icon: TrendingUp },
              { id: 'predictor', label: 'Predictor', icon: Star },
              { id: 'analyzer', label: 'Analyzer', icon: BarChart3 },
              { id: 'evolution', label: 'Evolution', icon: TrendingUp },
              { id: 'quizzes', label: 'Quizzes', icon: Calendar },
              { id: 'rating', label: 'Rate & Refine', icon: Star },
              { id: 'decks', label: 'Style Decks', icon: Gift },
              { id: 'pov-ai', label: 'POV AI Hub', icon: Sparkles }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as typeof activeTab)}
                className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 font-medium transition-colors ${
                  activeTab === id
                    ? 'text-white/400 border-b-2 border-white/400'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[600px]">
          {activeTab === 'overview' && renderOverviewTab()}
          {activeTab === 'ai-engine' && (
            <React.Suspense fallback={<div className="text-center py-8">Loading AI Engine...</div>}>
              <TasteAIEngine />
            </React.Suspense>
          )}
          {activeTab === 'predictor' && (
            <React.Suspense fallback={<div className="text-center py-8">Loading Predictor...</div>}>
              <TastePredictor />
            </React.Suspense>
          )}
          {activeTab === 'analyzer' && (
            <React.Suspense fallback={<div className="text-center py-8">Loading Analyzer...</div>}>
              <AdvancedTasteAnalyzer />
            </React.Suspense>
          )}
          {activeTab === 'analytics' && (
            <React.Suspense fallback={<div className="text-center py-8">Loading Analytics...</div>}>
              <ConversionFunnelDashboard />
            </React.Suspense>
          )}
          {activeTab === 'peer-influence' && (
            <React.Suspense fallback={<div className="text-center py-8">Loading Peer Metrics...</div>}>
              <PeerInfluenceMetrics />
            </React.Suspense>
          )}
          {activeTab === 'evolution' && renderEvolutionTab()}
          {activeTab === 'evolution' && (
            <React.Suspense fallback={<div className="text-center py-8">Loading Evolution Chart...</div>}>
              <TasteEvolutionChart evolution={tasteEvolution} />
            </React.Suspense>
          )}
          {activeTab === 'quizzes' && renderQuizzesTab()}
          {activeTab === 'rating' && renderRatingTab()}
          {activeTab === 'decks' && renderDecksTab()}
          {activeTab === 'pov-ai' && (
            <React.Suspense fallback={<div className="text-center py-8">Loading POV AI Hub...</div>}>
              <POVAIHub />
            </React.Suspense>
          )}
        </div>
      </div>

      {/* Style Deck Creator Modal */}
      <StyleDeckCreator
        isOpen={showDeckCreator}
        onClose={() => setShowDeckCreator(false)}
        onCreateDeck={createStyleDeck}
      />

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
          currentPage="taste-feed"
          onPageChange={onPageChange}
          className="fixed bottom-0 left-0 right-0"
        />
      )}
    </div>
  );
};