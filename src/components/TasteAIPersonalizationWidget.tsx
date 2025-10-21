import React, { useState, useEffect } from 'react';
import { Brain, Sparkles, TrendingUp, Users, MapPin, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface TasteAIScore {
  overall_score: number;
  wardrobe_match_score: number;
  interaction_behavior_score: number;
  peer_influence_score: number;
  cultural_overlay_score: number;
  style_cluster_score: number;
}

interface StyleCluster {
  id: string;
  name: string;
  description: string;
  emoji: string;
  gradient: string;
}

interface TasteAIPersonalizationWidgetProps {
  feedId: string;
  className?: string;
}

export const TasteAIPersonalizationWidget: React.FC<TasteAIPersonalizationWidgetProps> = ({
  feedId,
  className = ''
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [styleCluster, setStyleCluster] = useState<string>('balanced');
  const [personalizedCount, setPersonalizedCount] = useState(0);
  const [scoreBreakdown, setScoreBreakdown] = useState<TasteAIScore | null>(null);

  useEffect(() => {
    loadPersonalizationStatus();
  }, [feedId]);

  const loadPersonalizationStatus = async () => {
    try {
      // Get user's primary style cluster
      const { data: profile } = await supabase
        .from('taste_ai_user_profiles')
        .select('primary_style_cluster')
        .single();

      if (profile) {
        setStyleCluster(profile.primary_style_cluster);
      }

      // Count personalized items in this feed
      const { count } = await supabase
        .from('taste_ai_content_scores')
        .select('*', { count: 'exact', head: true })
        .eq('feed_id', feedId);

      setPersonalizedCount(count || 0);
    } catch (error) {
      console.error('Error loading personalization:', error);
    }
  };

  const factors = [
    {
      icon: <Sparkles className="w-4 h-4" />,
      label: 'Wardrobe Match',
      score: scoreBreakdown?.wardrobe_match_score || 750,
      color: 'text-pink-500',
      description: 'Based on your existing wardrobe'
    },
    {
      icon: <TrendingUp className="w-4 h-4" />,
      label: 'Your Behavior',
      score: scoreBreakdown?.interaction_behavior_score || 820,
      color: 'text-blue-500',
      description: 'Past likes, saves, and clones'
    },
    {
      icon: <Users className="w-4 h-4" />,
      label: 'Peer Influence',
      score: scoreBreakdown?.peer_influence_score || 680,
      color: 'text-purple-500',
      description: 'What your network loves'
    },
    {
      icon: <MapPin className="w-4 h-4" />,
      label: 'Cultural Context',
      score: scoreBreakdown?.cultural_overlay_score || 710,
      color: 'text-green-500',
      description: 'Location + time relevance'
    },
    {
      icon: <Calendar className="w-4 h-4" />,
      label: 'Style Cluster',
      score: scoreBreakdown?.style_cluster_score || 790,
      color: 'text-orange-500',
      description: `Your ${styleCluster} aesthetic`
    }
  ];

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl overflow-hidden ${className}`}>
      {/* Collapsed State */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Taste AI Personalization
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {personalizedCount} items ranked just for you
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 text-xs font-medium">
            {styleCluster}
          </div>
          <div className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </button>

      {/* Expanded State */}
      {isExpanded && (
        <div className="p-4 pt-0 space-y-4 border-t border-gray-100 dark:border-gray-700">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Every item in this feed is ranked using AI analysis of:
          </div>

          {/* Score Factors */}
          <div className="space-y-3">
            {factors.map((factor, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={factor.color}>{factor.icon}</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {factor.label}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    {Math.round(factor.score / 10)}/100
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${getGradientForScore(factor.score)} transition-all duration-500`}
                    style={{ width: `${(factor.score / 1000) * 100}%` }}
                  />
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {factor.description}
                </p>
              </div>
            ))}
          </div>

          {/* Info Box */}
          <div className="mt-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
            <div className="flex gap-2">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-purple-700 dark:text-purple-300">
                <strong>Your feed is unique.</strong> Even though you're browsing "{feedId}", the AI ranks every post based on YOUR wardrobe, behavior, and taste — making this feed completely personalized to you.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const getGradientForScore = (score: number): string => {
  if (score >= 800) return 'from-green-500 to-emerald-500';
  if (score >= 600) return 'from-blue-500 to-cyan-500';
  if (score >= 400) return 'from-yellow-500 to-orange-500';
  return 'from-gray-400 to-gray-500';
};

export default TasteAIPersonalizationWidget;
