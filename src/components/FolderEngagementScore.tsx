import React, { useState } from 'react';
import { TrendingUp, Eye, Users, Heart, Share2, ShoppingBag, Star, Repeat, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { FolderEngagementScore as FolderEngagementScoreType } from '../hooks/useFolderEngagement';

interface Props {
  engagementScore: FolderEngagementScoreType;
  folderId: string;
}

const FolderEngagementScore: React.FC<Props> = ({ engagementScore, folderId }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getWeightLabel = (weight: number) => {
    if (weight >= 1.0) return 'Very High';
    if (weight >= 0.8) return 'High';
    if (weight >= 0.5) return 'Moderate';
    return 'Low';
  };

  const getWeightColor = (weight: number) => {
    if (weight >= 1.0) return 'text-blue-500 bg-blue-500/20';
    if (weight >= 0.8) return 'text-green-500 bg-green-500/20';
    if (weight >= 0.5) return 'text-blue-500 bg-blue-500/20';
    return 'text-gray-500 bg-gray-500/20';
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-500';
    if (score >= 70) return 'text-blue-500';
    if (score >= 50) return 'text-yellow-500';
    return 'text-gray-500';
  };

  const metrics = [
    { 
      name: 'Total Views', 
      icon: <Eye className="h-5 w-5 text-blue-500" />, 
      value: engagementScore.metrics.totalViews,
      contribution: engagementScore.breakdown.viewsContribution,
      weight: 0.5,
      description: 'Raw view count across all videos in the folder'
    },
    { 
      name: 'Unique Viewers', 
      icon: <Users className="h-5 w-5 text-green-500" />, 
      value: engagementScore.metrics.uniqueViewers,
      contribution: engagementScore.breakdown.uniqueViewersContribution,
      weight: 0.8,
      description: 'Number of distinct users who viewed content'
    },
    { 
      name: 'Video Saves', 
      icon: <Heart className="h-5 w-5 text-blue-500" />, 
      value: engagementScore.metrics.videoSaves,
      contribution: engagementScore.breakdown.savesContribution,
      weight: 0.8,
      description: 'Users who saved videos to their collections'
    },
    { 
      name: 'Comments + Shares', 
      icon: <Share2 className="h-5 w-5 text-purple-500" />, 
      value: engagementScore.metrics.commentsAndShares,
      contribution: engagementScore.breakdown.socialContribution,
      weight: 0.8,
      description: 'Combined engagement through comments and shares'
    },
    { 
      name: 'Purchases via Tags', 
      icon: <ShoppingBag className="h-5 w-5 text-yellow-500" />, 
      value: engagementScore.metrics.purchasesViaTags,
      contribution: engagementScore.breakdown.purchasesContribution,
      weight: 1.0,
      description: 'Products purchased through tagged items'
    },
    { 
      name: 'Peer Recommendations', 
      icon: <Star className="h-5 w-5 text-orange-500" />, 
      value: engagementScore.metrics.peerRecommendations,
      contribution: engagementScore.breakdown.recommendationsContribution,
      weight: 0.8,
      description: 'Content recommended by other users'
    },
    { 
      name: 'Folder Reopened', 
      icon: <Repeat className="h-5 w-5 text-indigo-500" />, 
      value: engagementScore.metrics.folderReopened,
      contribution: engagementScore.breakdown.reopenedContribution,
      weight: 0.8,
      description: 'Users returning to view the folder multiple times'
    }
  ];

  return (
    <div className="bg-black/40 backdrop-blur-sm rounded-lg p-6 border border-white/10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-medium flex items-center">
          <TrendingUp className="h-5 w-5 text-white mr-2" />
          Folder Engagement Score
        </h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </button>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className={`text-2xl font-bold ${getScoreColor(engagementScore.score)}`}>
            {engagementScore.score}
          </div>
          <div className="text-gray-400 text-sm ml-2">/ 100</div>
        </div>
        <div className="text-gray-400 text-sm">Folder ID: {folderId}</div>
      </div>

      <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-white rounded-full transition-all duration-500"
          style={{ width: `${engagementScore.score}%` }}
        />
      </div>

      {!isExpanded && (
        <div className="bg-white/5 rounded-lg p-4 mb-4 flex items-start">
          <Info className="h-5 w-5 text-white/70 mt-0.5 mr-3 flex-shrink-0" />
          <div>
            <p className="text-white font-medium mb-1">What is the Engagement Score?</p>
            <p className="text-white/70 text-sm">
              The Folder Engagement Score measures how users interact with your content.
              It helps rank folders across discovery feeds and trend maps.
              <button
                onClick={() => setIsExpanded(true)}
                className="text-white ml-1 hover:text-white/80 underline"
              >
                See details
              </button>
            </p>
          </div>
        </div>
      )}

      {isExpanded && (
        <div className="space-y-4">
          <div className="bg-white/5 rounded-lg p-4 mb-4 flex items-start">
            <Info className="h-5 w-5 text-white/70 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <p className="text-white font-medium mb-1">How is this score calculated?</p>
              <p className="text-white/70 text-sm">
                The Folder Engagement Score is a weighted average of multiple engagement metrics.
                Higher weights are given to metrics that indicate deeper engagement with your content.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {metrics.map((metric, index) => (
              <div key={index} className="bg-white/5 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    {metric.icon}
                    <span className="text-white font-medium ml-2">{metric.name}</span>
                    <div className={`ml-2 px-2 py-0.5 rounded-full text-xs ${getWeightColor(metric.weight)}`}>
                      {getWeightLabel(metric.weight)}
                    </div>
                  </div>
                  <div className="text-white font-medium">{formatNumber(metric.value)}</div>
                </div>
                <p className="text-gray-400 text-sm mb-2">{metric.description}</p>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full transition-all duration-500"
                    style={{ width: `${metric.contribution * 100}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1 text-xs">
                  <span className="text-gray-500">Contribution</span>
                  <span className="text-white">{Math.round(metric.contribution * 100)}%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white/5 rounded-lg p-4">
            <h4 className="text-white font-medium mb-3">How Engagement Score is Used</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li className="flex items-start">
                <div className="bg-white/10 rounded-full p-1 mr-3 mt-0.5 flex-shrink-0">
                  <TrendingUp className="h-3 w-3 text-white" />
                </div>
                <span>Ranks content in discovery feeds and search results</span>
              </li>
              <li className="flex items-start">
                <div className="bg-white/10 rounded-full p-1 mr-3 mt-0.5 flex-shrink-0">
                  <TrendingUp className="h-3 w-3 text-white" />
                </div>
                <span>Determines trending folders in the TrendMap</span>
              </li>
              <li className="flex items-start">
                <div className="bg-white/10 rounded-full p-1 mr-3 mt-0.5 flex-shrink-0">
                  <TrendingUp className="h-3 w-3 text-white" />
                </div>
                <span>Highlights top folders by city, style, and cultural context</span>
              </li>
              <li className="flex items-start">
                <div className="bg-white/10 rounded-full p-1 mr-3 mt-0.5 flex-shrink-0">
                  <TrendingUp className="h-3 w-3 text-white" />
                </div>
                <span>Powers the weekly "Cultural Heatmap" recommendations</span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default FolderEngagementScore;