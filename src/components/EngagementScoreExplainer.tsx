import React, { useState } from 'react';
import { TrendingUp, Eye, Heart, Share2, ShoppingBag, Users, Repeat, Star, Info, ChevronDown, ChevronUp } from 'lucide-react';

const EngagementScoreExplainer: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const metrics = [
    { name: 'Total Views', icon: <Eye className="h-5 w-5 text-blue-500" />, weight: 'Moderate', description: 'Raw view count across all videos in the folder' },
    { name: 'Unique Viewers', icon: <Users className="h-5 w-5 text-green-500" />, weight: 'High', description: 'Number of distinct users who viewed content' },
    { name: 'Video Saves', icon: <Heart className="h-5 w-5 text-blue-500" />, weight: 'High', description: 'Users who saved videos to their collections' },
    { name: 'Comments + Shares', icon: <Share2 className="h-5 w-5 text-purple-500" />, weight: 'High', description: 'Combined engagement through comments and shares' },
    { name: 'Purchases via Tags', icon: <ShoppingBag className="h-5 w-5 text-yellow-500" />, weight: 'Very High', description: 'Products purchased through tagged items' },
    { name: 'Peer Recommendations', icon: <Star className="h-5 w-5 text-orange-500" />, weight: 'High', description: 'Content recommended by other users' },
    { name: 'Folder Reopened', icon: <Repeat className="h-5 w-5 text-indigo-500" />, weight: 'High', description: 'Users returning to view the folder multiple times' }
  ];

  return (
    <div className="bg-gray-900/50 backdrop-blur-lg rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-medium flex items-center">
          <TrendingUp className="h-5 w-5 text-blue-500 mr-2" />
          Folder Engagement Score
        </h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </button>
      </div>

      <div className="bg-blue-500/10 rounded-lg p-4 mb-6 flex items-start">
        <Info className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
        <div>
          <p className="text-blue-500 font-medium mb-1">What is the Engagement Score?</p>
          <p className="text-gray-300 text-sm">
            The Folder Engagement Score is a comprehensive metric that measures how users interact with content. 
            It helps rank folders across discovery feeds and trend maps, providing insights into cultural impact and user interest.
          </p>
        </div>
      </div>

      {isExpanded && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {metrics.map((metric, index) => (
              <div key={index} className="bg-gray-800/50 rounded-lg p-4 flex items-start">
                <div className="mr-3 mt-0.5">{metric.icon}</div>
                <div>
                  <div className="flex items-center">
                    <h4 className="text-white font-medium">{metric.name}</h4>
                    <div className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                      metric.weight === 'Very High' ? 'bg-blue-500/20 text-blue-500' :
                      metric.weight === 'High' ? 'bg-green-500/20 text-green-500' :
                      'bg-blue-500/20 text-blue-500'
                    }`}>
                      {metric.weight}
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm mt-1">{metric.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="text-white font-medium mb-3">How Engagement Score is Used</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start">
                <div className="bg-blue-500/20 rounded-full p-1 mr-3 mt-0.5 flex-shrink-0">
                  <TrendingUp className="h-3 w-3 text-blue-500" />
                </div>
                <span>Ranks content in discovery feeds and search results</span>
              </li>
              <li className="flex items-start">
                <div className="bg-blue-500/20 rounded-full p-1 mr-3 mt-0.5 flex-shrink-0">
                  <TrendingUp className="h-3 w-3 text-blue-500" />
                </div>
                <span>Determines trending folders in the TrendMap</span>
              </li>
              <li className="flex items-start">
                <div className="bg-blue-500/20 rounded-full p-1 mr-3 mt-0.5 flex-shrink-0">
                  <TrendingUp className="h-3 w-3 text-blue-500" />
                </div>
                <span>Highlights top folders by city, style, and cultural context</span>
              </li>
              <li className="flex items-start">
                <div className="bg-blue-500/20 rounded-full p-1 mr-3 mt-0.5 flex-shrink-0">
                  <TrendingUp className="h-3 w-3 text-blue-500" />
                </div>
                <span>Powers the weekly "Cultural Heatmap" recommendations</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {!isExpanded && (
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-gray-400">
              <Eye className="h-4 w-4 mr-1" />
              <span>Views</span>
            </div>
            <div className="flex items-center text-gray-400">
              <Heart className="h-4 w-4 mr-1" />
              <span>Saves</span>
            </div>
            <div className="flex items-center text-gray-400">
              <ShoppingBag className="h-4 w-4 mr-1" />
              <span>Purchases</span>
            </div>
          </div>
          <button
            onClick={() => setIsExpanded(true)}
            className="text-blue-500 hover:text-blue-400 transition-colors text-sm"
          >
            Learn More
          </button>
        </div>
      )}
    </div>
  );
};

export default EngagementScoreExplainer;