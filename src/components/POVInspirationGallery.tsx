import React, { useState } from 'react';
import { Eye, Play, Heart, TrendingUp, Star, Users, Filter } from 'lucide-react';

interface CloneTreeHighlight {
  id: string;
  creatorId: string;
  creatorName: string;
  creatorAvatar: string;
  mediaUrl: string;
  mediaType: 'video' | 'image';
  caption: string;
  views: number;
  likes: number;
  cloneCount: number;
  approach: string;
  subfolder: 'street_style' | 'party_vibe' | 'minimalistic' | 'cultural_moment' | 'luxury_setting' | 'creative_artistic';
  tags: string[];
  culturalContext?: string;
  uniquenessScore: number;
  trendAlignment: number;
  createdAt: Date;
  itemDetails: {
    itemId: string;
    itemName: string;
    brand: string;
    size?: string;
    color?: string;
  };
}

interface POVInspirationGalleryProps {
  highlights: CloneTreeHighlight[];
  selectedSubfolder: string;
  onSubfolderChange: (subfolder: string) => void;
  onRemixSuggestion: (highlight: CloneTreeHighlight) => void;
  className?: string;
}

export const POVInspirationGallery: React.FC<POVInspirationGalleryProps> = ({
  highlights,
  selectedSubfolder,
  onSubfolderChange,
  onRemixSuggestion,
  className = ''
}) => {
  const [sortBy, setSortBy] = useState<'views' | 'uniqueness' | 'recent'>('views');

  const subfolders = [
    { id: 'all', name: 'All Styles', icon: '🎭' },
    { id: 'street_style', name: 'Street Style', icon: '🏙️' },
    { id: 'party_vibe', name: 'Party Vibes', icon: '🎉' },
    { id: 'minimalistic', name: 'Minimalist', icon: '⚪' },
    { id: 'cultural_moment', name: 'Cultural', icon: '🌍' },
    { id: 'luxury_setting', name: 'Luxury', icon: '💎' },
    { id: 'creative_artistic', name: 'Artistic', icon: '🎨' }
  ];

  const filteredHighlights = selectedSubfolder === 'all' 
    ? highlights 
    : highlights.filter(h => h.subfolder === selectedSubfolder);

  const sortedHighlights = [...filteredHighlights].sort((a, b) => {
    switch (sortBy) {
      case 'views': return b.views - a.views;
      case 'uniqueness': return b.uniquenessScore - a.uniquenessScore;
      case 'recent': return b.createdAt.getTime() - a.createdAt.getTime();
      default: return 0;
    }
  });

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Subfolder Navigation */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex space-x-2 overflow-x-auto">
          {subfolders.map((folder) => (
            <button
              key={folder.id}
              onClick={() => onSubfolderChange(folder.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-colors whitespace-nowrap ${
                selectedSubfolder === folder.id
                  ? 'bg-purple-100 text-purple-700 border border-purple-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span>{folder.icon}</span>
              <span className="text-sm font-medium">{folder.name}</span>
              <span className="text-xs bg-white/50 px-2 py-1 rounded-full">
                {folder.id === 'all' ? highlights.length : highlights.filter(h => h.subfolder === folder.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Sort Options */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="views">Most Popular</option>
          <option value="uniqueness">Most Unique</option>
          <option value="recent">Most Recent</option>
        </select>
      </div>

      {/* Inspiration Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedHighlights.map((highlight) => (
          <div key={highlight.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-200">
            {/* Media Preview */}
            <div className="relative h-48">
              <img
                src={highlight.mediaUrl}
                alt={highlight.caption}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              
              {/* Media Type Indicator */}
              {highlight.mediaType === 'video' && (
                <div className="absolute top-3 left-3 bg-black/60 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1">
                  <Play className="w-3 h-3" />
                  <span>Video</span>
                </div>
              )}
              
              {/* Performance Metrics */}
              <div className="absolute top-3 right-3 space-y-1">
                <div className="bg-black/60 text-white px-2 py-1 rounded-full text-xs">
                  {highlight.views > 1000 ? `${(highlight.views / 1000).toFixed(1)}K` : highlight.views} views
                </div>
                <div className="bg-purple-500/80 text-white px-2 py-1 rounded-full text-xs">
                  {Math.round(highlight.uniquenessScore * 100)}% unique
                </div>
              </div>
              
              {/* Approach Label */}
              <div className="absolute bottom-3 left-3 right-3">
                <div className="bg-black/60 backdrop-blur-sm text-white px-3 py-2 rounded-lg">
                  <div className="font-medium text-sm">{highlight.approach}</div>
                  <div className="text-xs opacity-80">{highlight.caption}</div>
                </div>
              </div>
            </div>

            {/* Content Info */}
            <div className="p-4">
              <div className="flex items-center space-x-3 mb-3">
                <img
                  src={highlight.creatorAvatar}
                  alt={highlight.creatorName}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium text-gray-900">{highlight.creatorName}</div>
                  <div className="text-sm text-gray-600">{highlight.createdAt.toLocaleDateString()}</div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-3">
                {highlight.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Cultural Context */}
              {highlight.culturalContext && (
                <div className="bg-blue-50 rounded-lg p-2 mb-3">
                  <div className="text-xs font-medium text-blue-900">Cultural Context:</div>
                  <div className="text-xs text-blue-800">{highlight.culturalContext}</div>
                </div>
              )}

              {/* Performance Stats */}
              <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{highlight.views.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Heart className="w-3 h-3" />
                    <span>{highlight.likes.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-3 h-3" />
                    <span>{highlight.cloneCount}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-purple-600 font-medium">
                    {Math.round(highlight.trendAlignment * 100)}% trend fit
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button
                  onClick={() => onRemixSuggestion(highlight)}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 text-sm font-medium"
                >
                  Get Remix Ideas
                </button>
                <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  View POV
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {sortedHighlights.length === 0 && (
        <div className="text-center py-12">
          <Eye className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            No POVs Found
          </h3>
          <p className="text-gray-500">
            {selectedSubfolder === 'all' 
              ? 'No one has created POVs with this item yet - be the first!'
              : `No ${subfolders.find(f => f.id === selectedSubfolder)?.name} POVs found`
            }
          </p>
        </div>
      )}
    </div>
  );
};