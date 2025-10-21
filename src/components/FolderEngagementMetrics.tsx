import React from 'react';
import { BarChart, TrendingUp, Users, Star, Eye, Heart, MessageCircle, Calendar, Clock, Crown, Sparkles, ShoppingBag, Repeat } from 'lucide-react';
import { FolderEngagementScore } from '../hooks/useFolderEngagement';

interface Props {
  engagementScore: FolderEngagementScore;
  folderId: string;
}

const FolderEngagementMetrics: React.FC<Props> = ({ engagementScore, folderId }) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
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
      color: 'bg-blue-500'
    },
    { 
      name: 'Unique Viewers', 
      icon: <Users className="h-5 w-5 text-green-500" />, 
      value: engagementScore.metrics.uniqueViewers,
      color: 'bg-green-500'
    },
    { 
      name: 'Video Saves', 
      icon: <Heart className="h-5 w-5 text-blue-500" />, 
      value: engagementScore.metrics.videoSaves,
      color: 'bg-blue-500'
    },
    { 
      name: 'Comments & Shares', 
      icon: <MessageCircle className="h-5 w-5 text-purple-500" />, 
      value: engagementScore.metrics.commentsAndShares,
      color: 'bg-purple-500'
    },
    { 
      name: 'Purchases', 
      icon: <ShoppingBag className="h-5 w-5 text-yellow-500" />, 
      value: engagementScore.metrics.purchasesViaTags,
      color: 'bg-yellow-500'
    },
    { 
      name: 'Recommendations', 
      icon: <Star className="h-5 w-5 text-orange-500" />, 
      value: engagementScore.metrics.peerRecommendations,
      color: 'bg-orange-500'
    },
    { 
      name: 'Folder Reopened', 
      icon: <Repeat className="h-5 w-5 text-indigo-500" />, 
      value: engagementScore.metrics.folderReopened,
      color: 'bg-indigo-500'
    }
  ];

  // Calculate the maximum value for scaling the chart
  const maxValue = Math.max(...metrics.map(m => m.value));

  return (
    <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-medium flex items-center">
          <BarChart className="h-5 w-5 text-blue-500 mr-2" />
          Engagement Metrics
        </h3>
        <div className={`text-xl font-bold ${getScoreColor(engagementScore.score)}`}>
          {engagementScore.score}% Score
        </div>
      </div>

      <div className="space-y-4">
        {metrics.map((metric, index) => (
          <div key={index} className="group">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center">
                {metric.icon}
                <span className="text-white text-sm ml-2">{metric.name}</span>
              </div>
              <span className="text-white text-sm">{formatNumber(metric.value)}</span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className={`h-full ${metric.color} rounded-full transition-all duration-500 group-hover:opacity-80`}
                style={{ width: `${(metric.value / maxValue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400 text-sm">Overall Engagement Score</span>
          <span className={`font-bold ${getScoreColor(engagementScore.score)}`}>{engagementScore.score}%</span>
        </div>
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
            style={{ width: `${engagementScore.score}%` }}
          />
        </div>
        <div className="flex justify-between mt-1 text-xs text-gray-500">
          <span>0</span>
          <span>25</span>
          <span>50</span>
          <span>75</span>
          <span>100</span>
        </div>
      </div>
    </div>
  );
};

export default FolderEngagementMetrics;