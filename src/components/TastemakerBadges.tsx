import React from 'react';
import { Star, Crown, Zap, Heart } from 'lucide-react';

interface TastemakerBadgesProps {
  className?: string;
}

export const TastemakerBadges: React.FC<TastemakerBadgesProps> = ({ className = '' }) => {
  const badges = [
    { id: 'style_influencer', name: 'Style Influencer', icon: Star, color: 'bg-purple-500' },
    { id: 'trend_setter', name: 'Trend Setter', icon: Zap, color: 'bg-blue-500' },
    { id: 'culture_curator', name: 'Culture Curator', icon: Heart, color: 'bg-green-500' }
  ];

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
      <h3 className="text-xl font-bold text-gray-900 mb-4">Your Badges</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {badges.map((badge) => {
          const IconComponent = badge.icon;
          return (
            <div key={badge.id} className="text-center p-4 bg-gray-50 rounded-xl">
              <div className={`w-12 h-12 ${badge.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                <IconComponent className="w-6 h-6 text-white" />
              </div>
              <div className="font-medium text-gray-900">{badge.name}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};