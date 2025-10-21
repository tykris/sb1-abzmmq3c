import React from 'react';
import { TrendingUp, Clock, Heart, Globe, Sparkles } from 'lucide-react';

interface ContentTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  className?: string;
}

export const ContentTabs: React.FC<ContentTabsProps> = ({ 
  activeTab, 
  onTabChange, 
  className = '' 
}) => {
  const tabs = [
    { id: 'for-you', label: 'For You', icon: Sparkles },
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'following', label: 'Following', icon: Heart },
    { id: 'cultural', label: 'Cultural', icon: Globe },
    { id: 'recent', label: 'Recent', icon: Clock }
  ];

  return (
    <div className={`glass-nav border-b border-gray-100 backdrop-premium overflow-hidden ${className}`}>
      <div className="flex overflow-x-auto scrollbar-hide smooth-scroll">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-shrink-0 flex items-center space-x-3 px-8 py-6 font-bold tesla-transition relative touch-target group apple-hover ${
                isActive
                  ? 'text-gray-900 dark:text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <IconComponent className={`w-5 h-5 tesla-transition group-hover:scale-110 drop-shadow-sm ${
                isActive ? 'scale-110 text-purple-600' : 'group-hover:text-purple-600'
              }`} />
              <span className="text-headline text-base tesla-transition">{tab.label}</span>
              {isActive && (
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-purple-600 rounded-full shadow-tesla apple-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};