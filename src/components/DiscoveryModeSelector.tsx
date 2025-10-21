import React, { useState } from 'react';
import { Heart, Calendar, Users, Sparkles, Palette, MapPin, TrendingUp, Clock } from 'lucide-react';
import { DiscoveryMode, RecommendationOptions } from '../types/recommendations';
import { useInteractionTracker } from '../hooks/useInteractionTracker';

interface DiscoveryModeSelectorProps {
  onModeSelect: (options: RecommendationOptions) => void;
  currentMode?: string;
}

export const DiscoveryModeSelector: React.FC<DiscoveryModeSelectorProps> = ({
  onModeSelect,
  currentMode
}) => {
  const [selectedMode, setSelectedMode] = useState<string>(currentMode || 'trending');
  const { trackInteraction } = useInteractionTracker();

  const discoveryModes: DiscoveryMode[] = [
    {
      id: 'trending',
      name: 'Trending Now',
      description: 'What\'s hot across cultures',
      icon: 'TrendingUp',
      parameters: {},
      isActive: selectedMode === 'trending'
    },
    {
      id: 'mood-happy',
      name: 'Joyful Vibes',
      description: 'Content that sparks joy',
      icon: 'Heart',
      parameters: { mood: 'joyful' },
      isActive: selectedMode === 'mood-happy'
    },
    {
      id: 'mood-confident',
      name: 'Confidence Boost',
      description: 'Bold and empowering content',
      icon: 'Sparkles',
      parameters: { mood: 'confident' },
      isActive: selectedMode === 'mood-confident'
    },
    {
      id: 'mood-creative',
      name: 'Creative Flow',
      description: 'Artistic and innovative inspiration',
      icon: 'Palette',
      parameters: { mood: 'artistic' },
      isActive: selectedMode === 'mood-creative'
    },
    {
      id: 'occasion-work',
      name: 'Professional',
      description: 'Work and business appropriate',
      icon: 'Clock',
      parameters: { occasion: 'professional' },
      isActive: selectedMode === 'occasion-work'
    },
    {
      id: 'occasion-social',
      name: 'Social Events',
      description: 'Party and celebration ready',
      icon: 'Users',
      parameters: { occasion: 'celebration' },
      isActive: selectedMode === 'occasion-social'
    },
    {
      id: 'occasion-date',
      name: 'Date Night',
      description: 'Romantic and intimate settings',
      icon: 'Heart',
      parameters: { occasion: 'date-night' },
      isActive: selectedMode === 'occasion-date'
    },
    {
      id: 'cultural-global',
      name: 'Global Culture',
      description: 'Diverse cultural expressions',
      icon: 'MapPin',
      parameters: { culturalInfluences: ['italian', 'japanese', 'nigerian', 'french'] },
      isActive: selectedMode === 'cultural-global'
    },
    {
      id: 'persona-match',
      name: 'Style Twins',
      description: 'People with similar taste',
      icon: 'Users',
      parameters: { personaMatch: true },
      isActive: selectedMode === 'persona-match'
    }
  ];

  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ComponentType<any>> = {
      TrendingUp,
      Heart,
      Sparkles,
      Palette,
      Clock,
      Users,
      MapPin,
      Calendar
    };
    return icons[iconName] || Sparkles;
  };

  const handleModeSelect = (mode: DiscoveryMode) => {
    setSelectedMode(mode.id);
    onModeSelect(mode.parameters);
    
    // Track discovery mode selection
    trackInteraction('discovery_mode', 'folder', 'filter_apply', {
      filterCriteria: {
        mode: mode.id,
        parameters: mode.parameters
      }
    });
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 mb-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Discovery Modes</h2>
          <p className="text-gray-600">Choose how you want to explore culture today</p>
        </div>
        <Sparkles className="w-8 h-8 text-purple-600" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {discoveryModes.map((mode) => {
          const IconComponent = getIcon(mode.icon);
          const isSelected = selectedMode === mode.id;
          
          return (
            <button
              key={mode.id}
              onClick={() => handleModeSelect(mode)}
              className={`p-6 rounded-apple-3xl border-2 tesla-transition text-left hover-lift gpu-accelerated ${
                isSelected
                  ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-blue-50 shadow-tesla'
                  : 'border-gray-200 hover:border-purple-300 bg-white shadow-apple hover:shadow-floating'
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-2 rounded-lg ${
                  isSelected ? 'bg-gradient-to-br from-purple-100 to-blue-100 shadow-soft' : 'bg-gray-100'
                }`}>
                  <IconComponent className={`w-5 h-5 ${
                    isSelected ? 'text-purple-600' : 'text-gray-600'
                  }`} />
                </div>
                <div className="flex-1">
                  <h3 className={`text-headline font-semibold tracking-tight ${
                    isSelected ? 'text-purple-900' : 'text-gray-900'
                  }`}>
                    {mode.name}
                  </h3>
                  <p className={`text-body-premium ${
                    isSelected ? 'text-purple-700' : 'text-gray-600'
                  }`}>
                    {mode.description}
                  </p>
                </div>
              </div>
              
              {/* Apple-style selection indicator */}
              {isSelected && (
                <div className="absolute top-3 right-3 w-6 h-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-floating">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              )}
              
              {/* Tesla-style hover shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full tesla-transition-slow pointer-events-none rounded-apple-3xl"></div>
            </button>
          );
        })}
      </div>

      {/* Quick Filters */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="text-headline text-lg font-semibold text-gray-900 mb-6 tracking-tight">Quick Filters</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Luxury', filter: { styles: ['luxury'] } },
            { label: 'Minimalist', filter: { styles: ['minimalist'] } },
            { label: 'Bold Colors', filter: { colors: ['red', 'orange', 'yellow'] } },
            { label: 'Earth Tones', filter: { colors: ['brown', 'beige', 'terracotta'] } },
            { label: 'Under $200', filter: { priceRange: { min: 0, max: 200 } } },
            { label: 'Premium', filter: { priceRange: { min: 200, max: 1000 } } }
          ].map((quickFilter, index) => (
            <button
              key={index}
              onClick={() => onModeSelect(quickFilter.filter)}
              className="px-6 py-3 bg-gray-100 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 hover:text-purple-700 rounded-apple-2xl text-apple-body text-gray-700 tesla-transition apple-hover shadow-soft hover:shadow-apple"
            >
              {quickFilter.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};