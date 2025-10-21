import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, Users, Eye, Heart, TrendingUp, Crown, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useHapticFeedback } from '../hooks/useHapticFeedback';

interface Creator {
  id: string;
  username: string;
  name: string;
  profilePicture: string;
  bio: string;
  followers: number;
  verified: boolean;
}

interface Highlight {
  id: string;
  title: string;
  coverImage: string;
  views: number;
  creator: {
    username: string;
    profilePicture: string;
    verified: boolean;
  };
}

interface Brand {
  id: string;
  name: string;
  logo: string;
  followers: number;
  growth: number;
  verified: boolean;
}

interface IntegratedContentCarouselProps {
  creators: Creator[];
  highlights: Highlight[];
  brands: Brand[];
}

const IntegratedContentCarousel: React.FC<IntegratedContentCarouselProps> = ({
  creators,
  highlights,
  brands
}) => {
  const [activeTab, setActiveTab] = useState<'creators' | 'highlights' | 'brands'>('creators');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { trigger } = useHapticFeedback();

  const handleNavigation = (path: string) => {
    console.log(`Navigate to: ${path}`);
  };

  const handleTabChange = (tab: 'creators' | 'highlights' | 'brands') => {
    setActiveTab(tab);
    trigger('light');
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
    trigger('light');
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
    trigger('light');
  };

  return (
    <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-6">
      {/* Tabs */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex space-x-2">
          <button
            onClick={() => handleTabChange('creators')}
            className={`px-4 py-2 rounded-full text-sm ${
              activeTab === 'creators'
                ? 'bg-white text-black'
                : 'bg-white/10 text-white hover:bg-white/20'
            } transition-colors`}
          >
            <Users className="h-4 w-4 inline-block mr-2" />
            Creators
          </button>
          <button
            onClick={() => handleTabChange('highlights')}
            className={`px-4 py-2 rounded-full text-sm ${
              activeTab === 'highlights'
                ? 'bg-white text-black'
                : 'bg-white/10 text-white hover:bg-white/20'
            } transition-colors`}
          >
            <Star className="h-4 w-4 inline-block mr-2" />
            Highlights
          </button>
          <button
            onClick={() => handleTabChange('brands')}
            className={`px-4 py-2 rounded-full text-sm ${
              activeTab === 'brands'
                ? 'bg-white text-black'
                : 'bg-white/10 text-white hover:bg-white/20'
            } transition-colors`}
          >
            <Crown className="h-4 w-4 inline-block mr-2" />
            Brands
          </button>
        </div>
        
        <div className="flex space-x-2">
          <button 
            onClick={scrollLeft}
            className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button 
            onClick={scrollRight}
            className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Carousel Content */}
      <div 
        ref={scrollContainerRef}
        className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide"
      >
        {activeTab === 'creators' && creators.map(creator => (
          <div
            key={creator.id}
            className="flex-shrink-0 w-64 bg-white/5 border border-white/10 rounded-xl overflow-hidden hover-lift cursor-pointer"
            onClick={() => handleNavigation(`/profile/${creator.id}`)}
          >
            <div className="p-4">
              <div className="flex items-center mb-3">
                <img 
                  src={creator.profilePicture} 
                  alt={creator.username} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-white"
                />
                <div className="ml-3">
                  <div className="flex items-center">
                    <h3 className="text-white font-medium">{creator.name}</h3>
                    {creator.verified && (
                      <Star className="h-4 w-4 text-white ml-1" />
                    )}
                  </div>
                  <p className="text-gray-400 text-sm">@{creator.username}</p>
                </div>
              </div>
              
              <p className="text-gray-300 text-sm mb-3 line-clamp-2">{creator.bio}</p>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-gray-400">
                  <Users className="h-4 w-4 mr-1" />
                  <span>{creator.followers.toLocaleString()} followers</span>
                </div>
                <button className="text-white hover:text-white/80 transition-colors">
                  Follow
                </button>
              </div>
            </div>
          </div>
        ))}

        {activeTab === 'highlights' && highlights.map(highlight => (
          <div
            key={highlight.id}
            className="flex-shrink-0 w-64 bg-white/5 border border-white/10 rounded-xl overflow-hidden hover-lift cursor-pointer"
            onClick={() => handleNavigation(`/highlight/${highlight.id}`)}
          >
            <div className="aspect-video relative">
              <img 
                src={highlight.coverImage} 
                alt={highlight.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                <div className="absolute bottom-3 left-3">
                  <div className="flex items-center mb-1">
                    <img 
                      src={highlight.creator.profilePicture} 
                      alt={highlight.creator.username} 
                      className="w-6 h-6 rounded-full object-cover border border-white"
                    />
                    <span className="text-white text-xs ml-2">
                      @{highlight.creator.username}
                      {highlight.creator.verified && (
                        <Star className="h-3 w-3 text-white ml-1 inline-block" />
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-3">
              <h3 className="text-white font-medium mb-2 line-clamp-1">{highlight.title}</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center text-gray-400 text-sm">
                  <Eye className="h-4 w-4 mr-1" />
                  <span>{highlight.views.toLocaleString()} views</span>
                </div>
                <button className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-full transition-colors shadow-lg">
                  Watch
                </button>
              </div>
            </div>
          </div>
        ))}

        {activeTab === 'brands' && brands.map(brand => (
          <div
            key={brand.id}
            className="flex-shrink-0 w-64 bg-white/5 border border-white/10 rounded-xl overflow-hidden hover-lift cursor-pointer"
            onClick={() => handleNavigation(`/brand/${brand.id}`)}
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-white/10 flex items-center justify-center">
                    <img 
                      src={brand.logo} 
                      alt={brand.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="ml-3">
                    <div className="flex items-center">
                      <h3 className="text-white font-medium">{brand.name}</h3>
                      {brand.verified && (
                        <Crown className="h-4 w-4 text-white ml-1" />
                      )}
                    </div>
                    <p className="text-gray-400 text-sm">{brand.followers.toLocaleString()} followers</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center text-white bg-white/10 px-3 py-1 rounded-full text-xs">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {brand.growth}% Growth
                </div>
                <button className="text-white hover:text-white/80 text-sm transition-colors">
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All Link */}
      <div className="mt-2 text-right">
        <button
          onClick={() => {
            switch(activeTab) {
              case 'creators': handleNavigation('/discover/creators'); break;
              case 'highlights': handleNavigation('/discover/highlights'); break;
              case 'brands': handleNavigation('/discover/brands'); break;
            }
          }}
          className="text-white hover:text-white/80 text-sm flex items-center ml-auto"
        >
          View All
          <ArrowRight className="h-4 w-4 ml-1" />
        </button>
      </div>
    </div>
  );
};

export default IntegratedContentCarousel;