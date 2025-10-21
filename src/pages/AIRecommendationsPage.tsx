import React, { useEffect, useState } from 'react';
import { Sparkles, TrendingUp, Users, Brain, X } from 'lucide-react';
import { AIRecommendationEngine } from '../components/AIRecommendationEngine';
import { useAuth } from '../context/AuthContext';
import { PageHeader } from '../components/PageHeader';

interface AIRecommendationsPageProps {
  onPageChange?: (page: string) => void;
}

export const AIRecommendationsPage: React.FC<AIRecommendationsPageProps> = ({ onPageChange }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'recommendations' | 'persona' | 'trending' | 'assistant'>('recommendations');

  const tabs = [
    { id: 'recommendations' as const, label: 'For You', icon: Sparkles },
    { id: 'persona' as const, label: 'Persona Match', icon: Users },
    { id: 'trending' as const, label: 'Trending', icon: TrendingUp },
    { id: 'assistant' as const, label: 'Style Assistant', icon: Brain },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <PageHeader
        title="AI Recommendations"
        subtitle="Powered by TasteAI Engine"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 mb-8 text-white">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Personalized Just For You</h2>
              <p className="text-purple-100">
                Our AI analyzes your preferences, interactions, and taste profile to deliver perfect recommendations
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <Brain className="w-8 h-8" />
            </div>
          </div>
        </div>

        <div className="flex space-x-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold whitespace-nowrap
                  transition-all duration-300
                  ${activeTab === tab.id
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <AIRecommendationEngine
            userId={user?.id}
            onRecommendationClick={(rec) => {
              console.log('Clicked recommendation:', rec);
            }}
          />
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white">AI Scoring</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Every recommendation gets a 0-100% match score based on your taste profile
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white">Persona Clustering</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Find users with similar taste and get inspired by their choices
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white">Real-Time Trends</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Stay ahead with momentum-based trending insights updated live
            </p>
          </div>
        </div>

        <div className="mt-8 bg-gray-100 dark:bg-gray-800 rounded-xl p-6">
          <h3 className="font-bold text-gray-900 dark:text-white mb-3">How It Works</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                1
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Your preferences are stored in <code className="bg-white dark:bg-gray-700 px-2 py-1 rounded text-purple-600">user_taste_vectors</code>
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                2
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                AI calculates match scores for all content and products → stored in database
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                3
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Top matches (60%+) are surfaced here with confidence scores and reasoning
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                4
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                If no scores exist yet, we fall back to trending content and top-rated products
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendationsPage;
