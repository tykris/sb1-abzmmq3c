import React from 'react';
import { Users, Star, TrendingUp, Eye, Heart, Bookmark, ChevronRight } from 'lucide-react';

interface CliqueCollabsCardProps {
  collab: {
    id: string;
    title: string;
    description: string;
    clique: {
      id: string;
      name: string;
      avatar: string;
      memberCount: number;
      isPremium: boolean;
    };
    collaborators: {
      id: string;
      name: string;
      avatar: string;
    }[];
    content: {
      type: 'recipe' | 'playlist' | 'travel' | 'style' | 'event';
      thumbnailUrl: string;
      itemCount: number;
    };
    engagement: {
      views: number;
      likes: number;
      saves: number;
      clones: number;
    };
    peerReviews: {
      averageRating: number;
      count: number;
    };
    tags: string[];
    timestamp: string;
  };
  onView?: (collabId: string) => void;
}

export const CliqueCollabsCard: React.FC<CliqueCollabsCardProps> = ({ collab, onView }) => {
  const getCategoryColor = (type: string) => {
    switch (type) {
      case 'recipe': return 'from-orange-500 to-red-500';
      case 'playlist': return 'from-purple-500 to-blue-500';
      case 'travel': return 'from-blue-500 to-cyan-500';
      case 'style': return 'from-blue-500 to-red-500';
      case 'event': return 'from-green-500 to-teal-500';
      default: return 'from-gray-500 to-gray-700';
    }
  };

  const getCategoryIcon = (type: string) => {
    switch (type) {
      case 'recipe': return '🍽️';
      case 'playlist': return '🎵';
      case 'travel': return '✈️';
      case 'style': return '👗';
      case 'event': return '🎉';
      default: return '✨';
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300">
      {/* Clique+ Header */}
      <div className="relative p-4 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <img
                src={collab.clique.avatar}
                alt={collab.clique.name}
                className="w-12 h-12 rounded-full border-2 border-white shadow-lg"
              />
              {collab.clique.isPremium && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center border-2 border-white">
                  <Star className="w-3 h-3 text-white fill-white" />
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <h3 className="font-bold text-gray-900">{collab.clique.name}</h3>
                {collab.clique.isPremium && (
                  <span className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500">
                    PLUS
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-1 text-xs text-gray-600">
                <Users className="w-3 h-3" />
                <span>{collab.clique.memberCount} creators</span>
              </div>
            </div>
          </div>
          <span className="text-xs text-gray-500">{collab.timestamp}</span>
        </div>

        {/* Collaborator Avatars */}
        <div className="flex items-center space-x-2 mt-2">
          <span className="text-xs text-gray-600 font-medium">Collab by:</span>
          <div className="flex -space-x-2">
            {collab.collaborators.slice(0, 5).map((creator, idx) => (
              <img
                key={creator.id}
                src={creator.avatar}
                alt={creator.name}
                className="w-8 h-8 rounded-full border-2 border-white shadow-md hover:scale-110 transition-transform duration-200"
                style={{ zIndex: 10 - idx }}
                title={creator.name}
              />
            ))}
            {collab.collaborators.length > 5 && (
              <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold shadow-md">
                +{collab.collaborators.length - 5}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content Preview */}
      <div className="relative aspect-[4/3] overflow-hidden group">
        <img
          src={collab.content.thumbnailUrl}
          alt={collab.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Category Badge */}
        <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full bg-gradient-to-r ${getCategoryColor(collab.content.type)} text-white text-xs font-bold shadow-lg flex items-center space-x-1`}>
          <span>{getCategoryIcon(collab.content.type)}</span>
          <span className="capitalize">{collab.content.type}</span>
        </div>

        {/* Item Count */}
        <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold shadow-lg">
          {collab.content.itemCount} items
        </div>

        {/* Quick View Button */}
        <button
          onClick={() => onView?.(collab.id)}
          className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:scale-110"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Content Info */}
      <div className="p-4">
        <h4 className="text-lg font-bold text-gray-900 mb-1">{collab.title}</h4>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{collab.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {collab.tags.slice(0, 3).map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Engagement Stats */}
        <div className="grid grid-cols-4 gap-3 pt-3 border-t border-gray-100">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 text-gray-600 mb-1">
              <Eye className="w-4 h-4" />
            </div>
            <div className="text-sm font-bold text-gray-900">
              {collab.engagement.views > 1000
                ? `${(collab.engagement.views / 1000).toFixed(1)}K`
                : collab.engagement.views}
            </div>
            <div className="text-xs text-gray-500">Views</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 text-blue-500 mb-1">
              <Heart className="w-4 h-4" />
            </div>
            <div className="text-sm font-bold text-gray-900">
              {collab.engagement.likes > 1000
                ? `${(collab.engagement.likes / 1000).toFixed(1)}K`
                : collab.engagement.likes}
            </div>
            <div className="text-xs text-gray-500">Likes</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 text-blue-500 mb-1">
              <Bookmark className="w-4 h-4" />
            </div>
            <div className="text-sm font-bold text-gray-900">
              {collab.engagement.saves > 1000
                ? `${(collab.engagement.saves / 1000).toFixed(1)}K`
                : collab.engagement.saves}
            </div>
            <div className="text-xs text-gray-500">Saves</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 text-green-500 mb-1">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div className="text-sm font-bold text-gray-900">
              {collab.engagement.clones > 1000
                ? `${(collab.engagement.clones / 1000).toFixed(1)}K`
                : collab.engagement.clones}
            </div>
            <div className="text-xs text-gray-500">Clones</div>
          </div>
        </div>

        {/* Peer Review Score */}
        {collab.peerReviews.count > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-4 h-4 ${
                      idx < Math.floor(collab.peerReviews.averageRating)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-gray-900">
                {collab.peerReviews.averageRating.toFixed(1)}
              </span>
            </div>
            <span className="text-xs text-gray-500">
              {collab.peerReviews.count} peer reviews
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
