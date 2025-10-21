import React, { useState } from 'react';
import { Sparkles, TrendingUp, Calendar, Star, Gift, Download, Plus, BarChart3, DollarSign } from 'lucide-react';
import { useTasteLab } from '../hooks/useTasteLab';
import { DailyQuizCard } from '../components/DailyQuizCard';
import { RatingSystem } from '../components/RatingSystem';
import { StyleDeckCreator } from '../components/StyleDeckCreator';
import { useAppContext } from '../context/AppContext';
import { TasteEvolutionChart } from '../components/TasteEvolutionChart';
import { TasteAIEngine } from '../components/TasteAIEngine';
import { TastePredictor } from '../components/TastePredictor';
import { AdvancedTasteAnalyzer } from '../components/AdvancedTasteAnalyzer';
import { ConversionFunnelDashboard } from '../components/ConversionFunnelDashboard';
import { PeerInfluenceMetrics } from '../components/PeerInfluenceMetrics';
import { POVAIHub } from '../components/POVAIHub';
import { TasteAIQuizEngine } from '../components/TasteAIQuizEngine';
import { TasteProfileComparison } from '../components/TasteProfileComparison';
import { QuizBasedRecommendations } from '../components/QuizBasedRecommendations';
import { ShoppingIntegration } from '../components/ShoppingIntegration';
import { PageHeader } from '../components/PageHeader';

interface TasteLabPageProps {
  onPageChange?: (page: string) => void;
}

export const TasteLabPage: React.FC<TasteLabPageProps> = ({ onPageChange }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'ai-engine' | 'predictor' | 'analyzer' | 'analytics' | 'peer-influence' | 'evolution' | 'quizzes' | 'ai-quiz' | 'profile-evolution' | 'recommendations' | 'shopping' | 'rating' | 'decks' | 'pov-ai'>('overview');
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
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Sparkles className="w-8 h-8" />
            <span className="text-2xl font-bold">{state.user?.cultureTokens || 0}</span>
          </div>
          <div className="text-purple-100">Culture Tokens</div>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-gray-900">{tasteEvolution.length}</span>
          </div>
          <div className="text-gray-600">Evolution Points</div>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Star className="w-8 h-8 text-yellow-600" />
            <span className="text-2xl font-bold text-gray-900">{styleDecks.length}</span>
          </div>
          <div className="text-gray-600">Style Decks</div>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">
              {dailyQuiz?.completed ? '✓' : '○'}
            </span>
          </div>
          <div className="text-gray-600">Today's Quiz</div>
        </div>
      </div>

      {/* Daily Quiz */}
      <DailyQuizCard
        quiz={dailyQuiz}
        onComplete={completeDailyQuiz}
      />

      {/* Recent Insights */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Taste Insights</h3>
        <div className="space-y-4">
          {tasteInsights.slice(0, 3).map((insight) => (
            <div key={insight.id} className="border-l-4 border-purple-500 pl-4">
              <h4 className="font-semibold text-gray-900">{insight.title}</h4>
              <p className="text-gray-600 text-sm mt-1">{insight.description}</p>
              <div className="flex items-center space-x-4 mt-2">
                <span className="text-xs text-purple-600 font-medium">
                  {Math.round(insight.confidence * 100)}% confidence
                </span>
                {insight.actionable && (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                    Actionable
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Token Activity */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h3>
        <div className="space-y-3">
          {tokenActivity.slice(0, 5).map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">{activity.activity}</div>
                <div className="text-sm text-gray-600">
                  {activity.timestamp.toLocaleDateString()}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Gift className="w-4 h-4 text-purple-600" />
                <span className="font-semibold text-purple-600">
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
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Evolution Timeline</h3>
        <div className="space-y-4">
          {tasteEvolution.length === 0 ? (
            <div className="text-center py-8">
              <BarChart3 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">
                Your taste evolution will appear here as you interact with content and complete quizzes.
              </p>
            </div>
          ) : (
            tasteEvolution.map((evolution) => (
              <div key={evolution.id} className="border-l-4 border-purple-500 pl-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-gray-900">
                    Evolution Score: {evolution.evolutionScore}
                  </h4>
                  <span className="text-sm text-gray-600">
                    {evolution.date.toLocaleDateString()}
                  </span>
                </div>
                <div className="mt-2 space-y-1">
                  {evolution.changes.map((change, index) => (
                    <div key={index} className="text-sm text-gray-600">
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
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Quiz History</h3>
        <div className="text-center py-8">
          <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">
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
      {/* Taste Feeds Link */}
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-6 rounded-2xl shadow-lg mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold mb-1">Explore Taste Feeds</h3>
            <p className="text-white/90 text-sm">Browse 14 curated category channels based on your taste profile</p>
          </div>
          <button
            onClick={() => onPageChange?.('feeds')}
            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-lg transition-all flex items-center gap-2 text-white font-medium"
          >
            <span>Explore</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Create New Deck Button */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Style Decks</h3>
          <p className="text-gray-600">Curate your perfect style collections</p>
        </div>
        <button
          onClick={() => setShowDeckCreator(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <Plus className="w-5 h-5" />
          <span>Create Deck</span>
        </button>
      </div>

      {/* Style Decks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {styleDecks.map((deck) => (
          <div key={deck.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img
              src={deck.coverImage}
              alt={deck.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold text-gray-900">{deck.name}</h4>
                  <p className="text-sm text-gray-600 mt-1">{deck.description}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  deck.isPublic 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {deck.isPublic ? 'Public' : 'Private'}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <span>{deck.items.length} items</span>
                <span>{deck.theme}</span>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {deck.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>❤️ {deck.likes}</span>
                  <span>📌 {deck.saves}</span>
                </div>
                <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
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
          <h4 className="text-xl font-semibold text-gray-600 mb-2">
            No Style Decks Yet
          </h4>
          <p className="text-gray-500 mb-6">
            Create your first style deck to start curating your perfect collections
          </p>
          <button
            onClick={() => setShowDeckCreator(true)}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium"
          >
            Create Your First Deck
          </button>
          <button
            onClick={() => window.location.href = '#marketplace'}
            className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200"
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
          <Sparkles className="w-12 h-12 text-purple-600 mx-auto mb-4 animate-spin" />
          <p className="text-gray-600">Loading your TASTE LAB...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 opacity-30" />
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-gradient-to-br from-blue-400 to-purple-400 opacity-20"
              style={{
                width: Math.random() * 6 + 2 + 'px',
                height: Math.random() * 6 + 2 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animation: `float ${Math.random() * 10 + 10}s infinite ease-in-out`,
                animationDelay: Math.random() * 5 + 's',
              }}
            />
          ))}
        </div>
      </div>

      <PageHeader
        title="TASTE LAB"
        subtitle="Your AI-powered taste engine"
        onBack={() => onPageChange?.('feed')}
        showBack={true}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-20 pb-32">
        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="flex border-b border-gray-200">
            {[
              { id: 'overview', label: 'Overview', icon: Sparkles },
              { id: 'ai-quiz', label: 'AI Quiz', icon: TrendingUp },
              { id: 'profile-evolution', label: 'Profile Evolution', icon: BarChart3 },
              { id: 'recommendations', label: 'Recommendations', icon: Star },
              { id: 'shopping', label: 'Shop Now', icon: DollarSign },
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
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-600 hover:text-gray-900'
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
          {activeTab === 'ai-quiz' && <TasteAIQuizEngine />}
          {activeTab === 'profile-evolution' && <TasteProfileComparison />}
          {activeTab === 'recommendations' && <QuizBasedRecommendations />}
          {activeTab === 'shopping' && <ShoppingIntegration />}
          {activeTab === 'ai-engine' && <TasteAIEngine />}
          {activeTab === 'predictor' && <TastePredictor />}
          {activeTab === 'analyzer' && <AdvancedTasteAnalyzer />}
          {activeTab === 'analytics' && <ConversionFunnelDashboard />}
          {activeTab === 'peer-influence' && <PeerInfluenceMetrics />}
          {activeTab === 'evolution' && renderEvolutionTab()}
          {activeTab === 'evolution' && (
            <TasteEvolutionChart evolution={tasteEvolution} />
          )}
          {activeTab === 'quizzes' && renderQuizzesTab()}
          {activeTab === 'rating' && renderRatingTab()}
          {activeTab === 'decks' && renderDecksTab()}
          {activeTab === 'pov-ai' && <POVAIHub />}
        </div>

        {/* Related Features */}
        <div className="mt-12 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Related Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => onPageChange?.('ai-recommendations')}
              className="flex items-center space-x-4 p-4 bg-white dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="text-left flex-1">
                <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors">
                  AI Recommendations
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Get personalized content & product suggestions
                </p>
              </div>
            </button>
            <button
              onClick={() => onPageChange?.('feeds')}
              className="flex items-center space-x-4 p-4 bg-white dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div className="text-left flex-1">
                <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors">
                  Taste Feeds
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Explore personalized category feeds
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Style Deck Creator Modal */}
      <StyleDeckCreator
        isOpen={showDeckCreator}
        onClose={() => setShowDeckCreator(false)}
        onCreateDeck={createStyleDeck}
      />
    </div>
  );
};