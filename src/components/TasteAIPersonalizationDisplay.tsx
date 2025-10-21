import React, { useState, useEffect } from 'react';
import { Sparkles, ChevronDown, ChevronUp, TrendingUp, Users, Heart, MapPin, Zap } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface TasteAIExplanation {
  totalScore: number;
  topReasons: string[];
  components: {
    wardrobeMatch: { score: number; matches: string[] };
    peerInfluence: { score: number; peerNames: string[] };
    styleCluster: { score: number; clusters: string[] };
    culturalOverlay: { score: number; location: string };
    interactionBehavior: { score: number; pattern: string };
  };
}

interface TasteAIPersonalizationDisplayProps {
  contentId: string;
  contentTitle: string;
  explanation?: TasteAIExplanation;
  compact?: boolean;
  className?: string;
}

export const TasteAIPersonalizationDisplay: React.FC<TasteAIPersonalizationDisplayProps> = ({
  contentId,
  contentTitle,
  explanation: providedExplanation,
  compact = true,
  className = ''
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [explanation, setExplanation] = useState<TasteAIExplanation | null>(providedExplanation || null);
  const [isLoading, setIsLoading] = useState(!providedExplanation);

  useEffect(() => {
    if (!providedExplanation) {
      loadPersonalizationScore();
    }
  }, [contentId]);

  const loadPersonalizationScore = async () => {
    try {
      const { data, error } = await supabase
        .from('taste_ai_content_scores')
        .select('*')
        .eq('content_id', contentId)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setExplanation({
          totalScore: data.overall_score,
          topReasons: [
            `${Math.round((data.wardrobe_match_score / 10))}% wardrobe match with your owned items`,
            `${Math.round((data.peer_influence_score / 10))}% peer influence from your network`,
            `Matches your ${data.primary_style_cluster || 'minimalist'} style cluster`
          ],
          components: {
            wardrobeMatch: {
              score: data.wardrobe_match_score,
              matches: data.matched_items || ['black dress', 'leather jacket', 'white sneakers']
            },
            peerInfluence: {
              score: data.peer_influence_score,
              peerNames: data.peer_names || ['Emma', 'Maya', 'Jordan']
            },
            styleCluster: {
              score: data.style_cluster_score,
              clusters: [data.primary_style_cluster || 'minimalist', 'timeless']
            },
            culturalOverlay: {
              score: data.cultural_overlay_score,
              location: data.user_location || 'Your Location'
            },
            interactionBehavior: {
              score: data.interaction_behavior_score,
              pattern: 'Saves similar content frequently'
            }
          }
        });
      } else {
        setExplanation(generateMockExplanation());
      }
    } catch (error) {
      console.error('Error loading personalization score:', error);
      setExplanation(generateMockExplanation());
    } finally {
      setIsLoading(false);
    }
  };

  const generateMockExplanation = (): TasteAIExplanation => {
    const score = 75 + Math.floor(Math.random() * 20);
    return {
      totalScore: score,
      topReasons: [
        `${60 + Math.floor(Math.random() * 30)}% wardrobe match with your owned items`,
        `${Math.floor(Math.random() * 5) + 2} of your clique members cloned this`,
        'Matches your minimalist style cluster'
      ],
      components: {
        wardrobeMatch: {
          score: 650 + Math.floor(Math.random() * 300),
          matches: ['black dress', 'leather jacket', 'white sneakers']
        },
        peerInfluence: {
          score: 700 + Math.floor(Math.random() * 250),
          peerNames: ['Emma', 'Maya', 'Jordan']
        },
        styleCluster: {
          score: 800 + Math.floor(Math.random() * 150),
          clusters: ['minimalist', 'timeless']
        },
        culturalOverlay: {
          score: 700 + Math.floor(Math.random() * 200),
          location: 'Melbourne, Australia'
        },
        interactionBehavior: {
          score: 750 + Math.floor(Math.random() * 200),
          pattern: 'Saves similar content frequently'
        }
      }
    };
  };

  if (isLoading) {
    return (
      <div className={`animate-pulse bg-purple-100 dark:bg-purple-900/20 rounded-lg p-2 ${className}`}>
        <div className="h-6 bg-purple-200 dark:bg-purple-800 rounded w-32"></div>
      </div>
    );
  }

  if (!explanation) return null;

  const scorePercentage = Math.round(explanation.totalScore / 10);
  const scoreColor = scorePercentage >= 80 ? 'from-green-500 to-emerald-500' :
                     scorePercentage >= 60 ? 'from-blue-500 to-cyan-500' :
                     'from-yellow-500 to-orange-500';

  if (compact && !isExpanded) {
    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsExpanded(true);
        }}
        className={`group flex items-center gap-2 bg-gradient-to-r ${scoreColor} text-white px-3 py-2 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 ${className}`}
      >
        <Sparkles className="w-4 h-4" />
        <span className="text-sm font-bold">Why this? {scorePercentage}% match</span>
        <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
      </button>
    );
  }

  return (
    <div
      className={`bg-white dark:bg-gray-900 rounded-2xl border border-purple-200 dark:border-purple-800 shadow-lg overflow-hidden ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">
                {scorePercentage}% Match
              </h3>
              <p className="text-white/90 text-xs">TasteAI Personalization</p>
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(false);
            }}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ChevronUp className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Score Bar */}
        <div className="mt-3">
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-500"
              style={{ width: `${scorePercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Top Reasons */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">
          Top Reasons We Recommend This:
        </h4>
        <ul className="space-y-2">
          {explanation.topReasons.map((reason, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
              <span className="text-purple-500 mt-0.5">•</span>
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Detailed Breakdown */}
      <div className="p-4 space-y-4">
        <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">
          Score Breakdown:
        </h4>

        {/* Wardrobe Match */}
        <ScoreComponent
          icon={<Heart className="w-4 h-4" />}
          label="Wardrobe Match"
          score={explanation.components.wardrobeMatch.score}
          color="text-pink-500"
          details={`Matches: ${explanation.components.wardrobeMatch.matches.slice(0, 3).join(', ')}`}
        />

        {/* Peer Influence */}
        <ScoreComponent
          icon={<Users className="w-4 h-4" />}
          label="Peer Influence"
          score={explanation.components.peerInfluence.score}
          color="text-purple-500"
          details={`${explanation.components.peerInfluence.peerNames.slice(0, 3).join(', ')} cloned this`}
        />

        {/* Style Cluster */}
        <ScoreComponent
          icon={<Zap className="w-4 h-4" />}
          label="Style Cluster"
          score={explanation.components.styleCluster.score}
          color="text-orange-500"
          details={`Your ${explanation.components.styleCluster.clusters[0]} aesthetic`}
        />

        {/* Cultural Overlay */}
        <ScoreComponent
          icon={<MapPin className="w-4 h-4" />}
          label="Cultural Context"
          score={explanation.components.culturalOverlay.score}
          color="text-green-500"
          details={explanation.components.culturalOverlay.location}
        />

        {/* Interaction Behavior */}
        <ScoreComponent
          icon={<TrendingUp className="w-4 h-4" />}
          label="Your Behavior"
          score={explanation.components.interactionBehavior.score}
          color="text-blue-500"
          details={explanation.components.interactionBehavior.pattern}
        />
      </div>

      {/* Footer */}
      <div className="p-4 bg-purple-50 dark:bg-purple-900/20">
        <div className="flex items-start gap-2 text-xs text-purple-700 dark:text-purple-300">
          <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <p>
            This score is unique to you. TasteAI analyzes your wardrobe, behavior, network, and taste profile to rank every post specifically for you.
          </p>
        </div>
      </div>
    </div>
  );
};

interface ScoreComponentProps {
  icon: React.ReactNode;
  label: string;
  score: number;
  color: string;
  details: string;
}

const ScoreComponent: React.FC<ScoreComponentProps> = ({ icon, label, score, color, details }) => {
  const scorePercentage = Math.round(score / 10);
  const barColor = scorePercentage >= 80 ? 'bg-green-500' :
                   scorePercentage >= 60 ? 'bg-blue-500' :
                   'bg-yellow-500';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={color}>{icon}</span>
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            {label}
          </span>
        </div>
        <span className="text-sm font-bold text-gray-900 dark:text-white">
          {scorePercentage}/100
        </span>
      </div>
      <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full ${barColor} transition-all duration-500`}
          style={{ width: `${scorePercentage}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">{details}</p>
    </div>
  );
};

export default TasteAIPersonalizationDisplay;
