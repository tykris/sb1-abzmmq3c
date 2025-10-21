import React, { useState } from 'react';
import { Plus, Sparkles, Eye, Users, Globe, Crown, Play, Camera } from 'lucide-react';

interface POVStory {
  id: string;
  user: {
    name: string;
    avatar: string;
    isVerified?: boolean;
    trustScore?: number;
  };
  preview: string;
  isViewed: boolean;
  isLive?: boolean;
  povType: 'authentic_experience' | 'cultural_moment' | 'fashion_week' | 'behind_scenes' | 'unboxing';
  culturalContext?: {
    location: string;
    event: string;
    significance: string;
  };
  authenticityScore: number;
  facePinVerified: boolean;
  cloneableItems: number;
  eventFolder?: string; // Links to multi-POV event folder
}

interface StoryBarProps {
  onCreatePOV: () => void;
  className?: string;
}

export const StoryBar: React.FC<StoryBarProps> = ({ onCreatePOV, className = '' }) => {
  const [povStories] = useState<POVStory[]>([
    {
      id: 'pov_1',
      user: { 
        name: 'Sofia Milano', 
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
        isVerified: true,
        trustScore: 94
      },
      preview: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
      isViewed: false,
      isLive: true,
      povType: 'fashion_week',
      culturalContext: {
        location: 'Milan Fashion Week',
        event: 'Prada Spring 2024 Show',
        significance: 'Front row exclusive access'
      },
      authenticityScore: 98,
      facePinVerified: true,
      cloneableItems: 3,
      eventFolder: 'milan_fw_2024'
    },
    {
      id: 'pov_2',
      user: { 
        name: 'Yuki Tanaka', 
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
        trustScore: 89
      },
      preview: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
      isViewed: true,
      povType: 'cultural_moment',
      culturalContext: {
        location: 'Tokyo Rooftop',
        event: 'Traditional Tea Ceremony',
        significance: 'Modern interpretation of ancient ritual'
      },
      authenticityScore: 92,
      facePinVerified: true,
      cloneableItems: 2
    },
    {
      id: 'pov_3',
      user: { 
        name: 'Adunni Okafor', 
        avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
        isVerified: true,
        trustScore: 96
      },
      preview: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
      isViewed: false,
      povType: 'authentic_experience',
      culturalContext: {
        location: 'Lagos Wedding',
        event: 'Traditional Yoruba Ceremony',
        significance: 'Cultural heritage celebration'
      },
      authenticityScore: 97,
      facePinVerified: true,
      cloneableItems: 5,
      eventFolder: 'lagos_wedding_2024'
    }
  ]);

  const getPOVTypeIcon = (type: POVStory['povType']) => {
    switch (type) {
      case 'fashion_week': return '👗';
      case 'cultural_moment': return '🎭';
      case 'authentic_experience': return '✨';
      case 'behind_scenes': return '🎬';
      case 'unboxing': return '📦';
      default: return '👁️';
    }
  };

  const getPOVTypeColor = (type: POVStory['povType']) => {
    switch (type) {
      case 'fashion_week': return 'from-purple-500 to-blue-500';
      case 'cultural_moment': return 'from-blue-500 to-cyan-500';
      case 'authentic_experience': return 'from-green-500 to-emerald-500';
      case 'behind_scenes': return 'from-orange-500 to-red-500';
      case 'unboxing': return 'from-yellow-500 to-orange-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className={`glass-nav backdrop-premium border-b border-gray-100 ${className}`}>
      <div className="flex space-x-10 p-10 overflow-x-auto scrollbar-hide smooth-scroll">
        {/* Create POV */}
        <button
          onClick={onCreatePOV}
          className="flex-shrink-0 flex flex-col items-center space-y-5 tesla-transition apple-hover touch-target group"
        >
          <div className="relative w-28 h-28 bg-gray-900 rounded-apple-3xl flex items-center justify-center shadow-tesla hover:shadow-premium tesla-transition group-hover:scale-105 premium-float">
            <div className="flex flex-col items-center space-y-1">
              <Plus className="w-8 h-8 text-white tesla-transition group-hover:rotate-90 drop-shadow-lg" />
              <span className="text-white text-xs font-medium">POV</span>
            </div>
          </div>
          <span className="text-apple-body font-bold text-gray-600 tesla-transition group-hover:text-gray-900">Your POV</span>
        </button>

        {/* POV Stories */}
        {povStories.map((pov) => (
          <button
            key={pov.id}
            className="flex-shrink-0 flex flex-col items-center space-y-5 tesla-transition apple-hover touch-target group"
          >
            <div className={`relative w-28 h-28 rounded-apple-3xl p-1.5 tesla-transition group-hover:scale-105 ${
              pov.isViewed 
                ? 'bg-gray-200 shadow-apple' 
                : `${getPOVTypeColor(pov.povType)} shadow-tesla hover:shadow-premium premium-float`
            }`}>
              <img
                src={pov.user.avatar}
                alt={pov.user.name}
                className="w-full h-full rounded-apple-2xl object-cover border-3 border-white tesla-transition group-hover:brightness-110 shadow-apple"
              />
              
              {/* POV Type Badge */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center border-3 border-white shadow-tesla">
                <span className="text-sm">{getPOVTypeIcon(pov.povType)}</span>
              </div>
              
              {/* Live Indicator */}
              {pov.isLive && (
                <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center border-3 border-white shadow-tesla apple-pulse">
                  <div className="w-3 h-3 bg-white rounded-full drop-shadow-sm" />
                </div>
              )}
              
              {/* Authenticity Score */}
              {pov.facePinVerified && (
                <div className="absolute top-1 left-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-white shadow-floating">
                  <Eye className="w-3 h-3 text-white" />
                </div>
              )}
              
              {/* Cloneable Items Count */}
              {pov.cloneableItems > 0 && (
                <div className="absolute bottom-1 right-1 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center border-2 border-white shadow-floating">
                  <span className="text-white text-xs font-bold">{pov.cloneableItems}</span>
                </div>
              )}
              
              {/* Multi-POV Event Indicator */}
              {pov.eventFolder && (
                <div className="absolute top-1 right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white shadow-floating">
                  <Users className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
            
            <div className="text-center">
              <span className="text-apple-body font-bold text-gray-600 max-w-[90px] truncate tesla-transition group-hover:text-gray-900 block">
                {pov.user.name.split(' ')[0]}
              </span>
              {pov.culturalContext && (
                <span className="text-apple-caption text-gray-500 max-w-[90px] truncate block">
                  {pov.culturalContext.location}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
      
      {/* POV Mode Selector */}
      <div className="px-6 pb-4">
        <div className="glass-apple rounded-apple-2xl p-4 shadow-floating">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Eye className="w-5 h-5 text-purple-600" />
              <span className="text-apple-body font-bold text-gray-900">POV Mode</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 bg-purple-100 hover:bg-purple-200 text-purple-700 px-4 py-2 rounded-apple-xl tesla-transition apple-hover">
                <Camera className="w-4 h-4" />
                <span className="text-apple-caption font-bold">Authentic</span>
              </button>
              <button className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-apple-xl tesla-transition apple-hover">
                <Globe className="w-4 h-4" />
                <span className="text-apple-caption font-bold">Cultural</span>
              </button>
              <button className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-apple-xl tesla-transition apple-hover">
                <Sparkles className="w-4 h-4" />
                <span className="text-apple-caption font-bold">Fashion</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};