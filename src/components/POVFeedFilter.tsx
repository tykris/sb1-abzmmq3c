import React, { useState } from 'react';
import { Eye, Filter, Globe, Sparkles, Camera, Target, Users, TrendingUp } from 'lucide-react';

interface POVFeedFilterProps {
  onFilterChange: (filters: any) => void;
  className?: string;
}

export const POVFeedFilter: React.FC<POVFeedFilterProps> = ({ onFilterChange, className = '' }) => {
  const [activeFilters, setActiveFilters] = useState({
    povType: 'all',
    authenticity: 'all',
    cultural: 'all',
    shoppable: false
  });

  const povTypeFilters = [
    { id: 'all', name: 'All POVs', icon: Eye },
    { id: 'authentic_experience', name: 'Authentic', icon: Eye },
    { id: 'cultural_moment', name: 'Cultural', icon: Globe },
    { id: 'fashion_week', name: 'Fashion', icon: Sparkles },
    { id: 'behind_scenes', name: 'Behind Scenes', icon: Camera },
    { id: 'unboxing', name: 'Unboxing', icon: Target }
  ];

  const handleFilterChange = (filterType: string, value: any) => {
    const newFilters = { ...activeFilters, [filterType]: value };
    setActiveFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className={`glass-nav backdrop-premium border-b border-gray-100 ${className}`}>
      <div className="px-10 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Filter className="w-6 h-6 text-purple-600" />
            <h3 className="text-headline text-xl text-gray-900">POV Discovery</h3>
          </div>
          <div className="flex items-center space-x-2 glass-apple px-4 py-2 rounded-apple-xl">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-apple-body font-medium text-gray-700">Live Feed</span>
          </div>
        </div>
        
        {/* POV Type Filters */}
        <div className="flex space-x-4 overflow-x-auto scrollbar-hide smooth-scroll pb-2">
          {povTypeFilters.map((filter) => {
            const IconComponent = filter.icon;
            const isActive = activeFilters.povType === filter.id;
            
            return (
              <button
                key={filter.id}
                onClick={() => handleFilterChange('povType', filter.id)}
                className={`flex-shrink-0 flex items-center space-x-3 px-6 py-4 rounded-apple-2xl tesla-transition apple-hover touch-target ${
                  isActive
                    ? 'bg-purple-100 text-purple-700 border-2 border-purple-300 shadow-floating'
                    : 'bg-white/80 text-gray-700 border border-gray-200 hover:bg-white hover:shadow-apple'
                }`}
              >
                <IconComponent className="w-5 h-5" />
                <span className="text-apple-body font-medium">{filter.name}</span>
              </button>
            );
          })}
        </div>
        
        {/* Additional Filters */}
        <div className="flex items-center space-x-6 mt-6">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={activeFilters.shoppable}
              onChange={(e) => handleFilterChange('shoppable', e.target.checked)}
              className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
            />
            <span className="text-apple-body font-medium text-gray-700">Shoppable POVs Only</span>
          </label>
          
          <select
            value={activeFilters.authenticity}
            onChange={(e) => handleFilterChange('authenticity', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-apple-xl focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
          >
            <option value="all">All Authenticity Levels</option>
            <option value="verified">Face Pin™ Verified Only</option>
            <option value="high">High Trust Score (90+)</option>
          </select>
          
          <select
            value={activeFilters.cultural}
            onChange={(e) => handleFilterChange('cultural', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-apple-xl focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
          >
            <option value="all">All Cultures</option>
            <option value="japanese">Japanese</option>
            <option value="nigerian">Nigerian</option>
            <option value="italian">Italian</option>
            <option value="french">French</option>
            <option value="korean">Korean</option>
          </select>
        </div>
      </div>
    </div>
  );
};