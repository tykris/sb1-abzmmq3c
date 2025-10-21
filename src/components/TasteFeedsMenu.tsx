import React from 'react';
import { X, Sparkles, Shirt, Palette, Home as HomeIcon, Zap, Heart, TrendingUp, Globe, Users, ShoppingBag, Camera, Star } from 'lucide-react';

interface TasteFeedsMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onFeedSelect: (feed: string) => void;
  currentFeed?: string;
}

export const TasteFeedsMenu: React.FC<TasteFeedsMenuProps> = ({
  isOpen,
  onClose,
  onFeedSelect,
  currentFeed = 'for-you'
}) => {
  const feeds = [
    {
      id: 'fashion',
      name: 'Fashion & Style',
      icon: Shirt,
      color: 'from-blue-500 to-red-500',
      description: 'Your runway, your rules'
    },
    {
      id: 'travel',
      name: 'Travel & Experiences',
      icon: Globe,
      color: 'from-blue-500 to-cyan-500',
      description: 'Explore your world'
    },
    {
      id: 'home-decor',
      name: 'Home & Decor',
      icon: HomeIcon,
      color: 'from-amber-500 to-orange-500',
      description: 'Design your sanctuary'
    },
    {
      id: 'wellness',
      name: 'Wellness & Fitness',
      icon: Heart,
      color: 'from-green-500 to-emerald-500',
      description: 'Move with intention'
    },
    {
      id: 'beauty',
      name: 'Beauty & Skincare',
      icon: Palette,
      color: 'from-red-500 to-blue-500',
      description: 'Your best self'
    },
    {
      id: 'food',
      name: 'Food & Dining',
      icon: ShoppingBag,
      color: 'from-orange-500 to-red-500',
      description: 'Savor every bite'
    },
    {
      id: 'parenting',
      name: 'Parenting & Family',
      icon: Users,
      color: 'from-purple-500 to-blue-500',
      description: 'Raise your tribe'
    },
    {
      id: 'events',
      name: 'Events & Lifestyle',
      icon: Star,
      color: 'from-yellow-500 to-amber-500',
      description: 'Live your moments'
    },
    {
      id: 'culture',
      name: 'Arts & Culture',
      icon: Sparkles,
      color: 'from-indigo-500 to-purple-500',
      description: 'Feed your mind'
    },
    {
      id: 'music',
      name: 'Music & Performance',
      icon: Camera,
      color: 'from-purple-500 to-purple-500',
      description: 'Feel the rhythm'
    },
    {
      id: 'tech',
      name: 'Tech & Innovation',
      icon: Zap,
      color: 'from-cyan-500 to-blue-500',
      description: 'Stay ahead'
    },
    {
      id: 'sports',
      name: 'Sports & Movement',
      icon: TrendingUp,
      color: 'from-teal-500 to-green-500',
      description: 'Play your game'
    },
    {
      id: 'learning',
      name: 'Learning & Growth',
      icon: Star,
      color: 'from-purple-500 to-orange-500',
      description: 'Expand your mind'
    },
    {
      id: 'sustainable',
      name: 'Sustainable Living',
      icon: Heart,
      color: 'from-green-500 to-blue-500',
      description: 'Live consciously'
    }
  ];

  const handleFeedClick = (feedId: string) => {
    onFeedSelect(feedId);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black bg-opacity-50 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-0 overflow-y-auto">
        <div className="min-h-screen px-4 py-8">
          <div className="max-w-2xl mx-auto bg-white dark:bg-gray-900 rounded-apple-3xl shadow-premium overflow-hidden">
            {/* Header */}
            <div className="relative px-8 py-8 border-b border-gray-100 dark:border-gray-800">
              <button
                onClick={onClose}
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 tesla-transition"
              >
                <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              </button>

              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-apple-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-display text-3xl text-gray-900 dark:text-white">Taste Feeds</h2>
                  <p className="text-body text-gray-600 dark:text-gray-400 mt-1">Choose your content stream</p>
                </div>
              </div>
            </div>

            {/* Feeds Grid */}
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4">
                {feeds.map((feed) => {
                  const IconComponent = feed.icon;
                  const isActive = currentFeed === feed.id;

                  return (
                    <button
                      key={feed.id}
                      onClick={() => handleFeedClick(feed.id)}
                      className={`relative overflow-hidden rounded-apple-2xl p-6 text-left tesla-transition hover-scale ${
                        isActive
                          ? 'bg-gradient-to-br ' + feed.color + ' shadow-lg'
                          : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      {/* Background Pattern */}
                      <div className="absolute inset-0 opacity-30">
                        <div className="absolute inset-0" style={{
                          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)',
                          backgroundSize: '24px 24px'
                        }}></div>
                      </div>

                      {/* Content */}
                      <div className="relative z-10">
                        <div className={`w-14 h-14 rounded-apple-xl flex items-center justify-center mb-4 ${
                          isActive
                            ? 'bg-white bg-opacity-20'
                            : 'bg-gray-200 dark:bg-gray-700'
                        }`}>
                          <IconComponent className={`w-7 h-7 ${
                            isActive ? 'text-white' : 'text-gray-700 dark:text-gray-300'
                          }`} />
                        </div>

                        <h3 className={`text-headline text-xl font-bold mb-1 ${
                          isActive ? 'text-white' : 'text-gray-900 dark:text-white'
                        }`}>
                          {feed.name}
                        </h3>

                        <p className={`text-sm ${
                          isActive ? 'text-white text-opacity-90' : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          {feed.description}
                        </p>

                        {/* Active Indicator */}
                        {isActive && (
                          <div className="absolute top-4 right-4">
                            <div className="w-3 h-3 bg-white rounded-full shadow-lg animate-pulse"></div>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Info Footer */}
              <div className="mt-8 p-6 rounded-apple-2xl bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-apple-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-headline text-sm font-bold text-gray-900 dark:text-white mb-1">
                      AI-Powered Feeds
                    </h4>
                    <p className="text-caption text-gray-600 dark:text-gray-400">
                      Each feed is personalized using your Taste AI profile. Switch between feeds to discover content that matches your unique style.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
