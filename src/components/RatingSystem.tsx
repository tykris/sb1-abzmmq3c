import React, { useState } from 'react';
import { Star, Heart, Palette, Volume2, Sparkles } from 'lucide-react';
import { RatingItem } from '../types/tasteLab';

interface RatingSystemProps {
  items: RatingItem[];
  onRate: (itemId: string, rating: number) => void;
  className?: string;
}

export const RatingSystem: React.FC<RatingSystemProps> = ({
  items,
  onRate,
  className = ''
}) => {
  const [hoveredRating, setHoveredRating] = useState<Record<string, number>>({});

  const getTypeIcon = (type: RatingItem['type']) => {
    switch (type) {
      case 'visual': return <Sparkles className="w-5 h-5" />;
      case 'color': return <Palette className="w-5 h-5" />;
      case 'sound': return <Volume2 className="w-5 h-5" />;
      case 'vibe': return <Heart className="w-5 h-5" />;
      default: return <Star className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: RatingItem['type']) => {
    switch (type) {
      case 'visual': return 'text-purple-600 bg-purple-100';
      case 'color': return 'text-blue-600 bg-blue-100';
      case 'sound': return 'text-blue-600 bg-blue-100';
      case 'vibe': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleRating = (itemId: string, rating: number) => {
    onRate(itemId, rating);
  };

  return (
    <div className={`bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover-lift ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-medium text-gray-900 tracking-tight">Rate & Refine</h3>
          <p className="text-gray-600 font-light">Help TASTE AI understand your preferences</p>
        </div>
        <div className="flex items-center space-x-2 bg-purple-100 px-3 py-2 rounded-lg">
          <Star className="w-5 h-5 text-purple-600" />
          <span className="font-semibold text-purple-900">+2 tokens each</span>
        </div>
      </div>

      <div className="space-y-6">
        {items.map((item) => (
          <div key={item.id} className="border border-gray-200 rounded-xl p-6 hover:border-gray-300 tesla-transition hover-lift">
            <div className="flex items-start space-x-4">
              {/* Content Preview */}
              <div className="flex-shrink-0">
                {item.content.imageUrl ? (
                  <img
                    src={item.content.imageUrl}
                    alt={item.content.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                ) : (
                  <div className={`w-20 h-20 rounded-lg flex items-center justify-center ${getTypeColor(item.type)}`}>
                    {getTypeIcon(item.type)}
                  </div>
                )}
              </div>

              {/* Content Info */}
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <div className={`p-2 rounded-lg ${getTypeColor(item.type)}`}>
                    {getTypeIcon(item.type)}
                  </div>
                  <span className="text-sm font-medium text-gray-600 capitalize">
                    {item.type}
                  </span>
                </div>
                
                <h4 className="font-medium text-gray-900 mb-2 text-lg">
                  {item.content.title}
                </h4>
                
                {item.content.description && (
                  <p className="text-sm text-gray-600 mb-3">
                    {item.content.description}
                  </p>
                )}

                {/* Rating Stars */}
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => handleRating(item.id, rating)}
                      onMouseEnter={() => setHoveredRating(prev => ({ ...prev, [item.id]: rating }))}
                      onMouseLeave={() => setHoveredRating(prev => ({ ...prev, [item.id]: 0 }))}
                      className="tesla-transition hover:scale-110"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          rating <= (hoveredRating[item.id] || item.userRating || 0)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm text-gray-600 font-light">
                    {item.userRating ? `${item.userRating}/10` : 'Rate this'}
                  </span>
                </div>

                {/* Average Rating */}
                {item.averageRating && (
                  <div className="mt-2 text-xs text-gray-500">
                    Community average: {item.averageRating.toFixed(1)}/10
                    ({item.totalRatings} ratings)
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="text-center py-8">
          <Star className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h4 className="text-xl font-medium text-gray-600 mb-2">
            No Items to Rate
          </h4>
          <p className="text-gray-500 font-light">
            New items will appear here for you to rate and earn tokens
          </p>
        </div>
      )}
    </div>
  );
};