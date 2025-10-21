import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, TrendingUp, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface SeasonalModule {
  id: string;
  name: string;
  description: string;
  emoji: string;
  start_date: string;
  end_date: string;
  module_type: string;
  gradient: string;
  sponsor_brand_id?: string;
  sponsor_tier?: string;
  view_count: number;
  engagement_rate: number;
}

interface SeasonalModulesCarouselProps {
  onModuleClick?: (moduleId: string) => void;
  className?: string;
}

export const SeasonalModulesCarousel: React.FC<SeasonalModulesCarouselProps> = ({
  onModuleClick,
  className = ''
}) => {
  const [modules, setModules] = useState<SeasonalModule[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadActiveModules();
  }, []);

  const loadActiveModules = async () => {
    try {
      const { data, error } = await supabase
        .from('taste_ai_seasonal_modules')
        .select('*')
        .eq('is_active', true)
        .gte('end_date', new Date().toISOString())
        .order('start_date', { ascending: true });

      if (error) throw error;
      setModules(data || []);
    } catch (error) {
      console.error('Error loading seasonal modules:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? modules.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === modules.length - 1 ? 0 : prev + 1));
  };

  const getDaysRemaining = (endDate: string): number => {
    const end = new Date(endDate);
    const now = new Date();
    const diffTime = end.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getModuleTypeLabel = (type: string): string => {
    const labels: Record<string, string> = {
      seasonal: 'Limited Time',
      event: 'Special Event',
      brand_sponsored: 'Sponsored',
      cultural_moment: 'Cultural Moment'
    };
    return labels[type] || type;
  };

  if (isLoading) {
    return (
      <div className={`animate-pulse ${className}`}>
        <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-apple-2xl" />
      </div>
    );
  }

  if (modules.length === 0) {
    return null;
  }

  const currentModule = modules[currentIndex];
  const daysRemaining = getDaysRemaining(currentModule.end_date);

  return (
    <div className={`relative ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Limited-Time Feeds
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Curated for cultural moments
          </p>
        </div>
        {modules.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevious}
              className="p-2 rounded-apple-md bg-white dark:bg-gray-800 shadow-tesla hover:shadow-premium tesla-transition hover-scale"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-apple-md bg-white dark:bg-gray-800 shadow-tesla hover:shadow-premium tesla-transition hover-scale"
            >
              <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>
          </div>
        )}
      </div>

      {/* Module Card */}
      <button
        onClick={() => onModuleClick?.(currentModule.id)}
        className="w-full group"
      >
        <div className={`relative overflow-hidden rounded-apple-2xl bg-gradient-to-br ${currentModule.gradient} p-6 shadow-tesla hover:shadow-premium tesla-transition hover-scale`}>
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)',
              backgroundSize: '24px 24px'
            }} />
          </div>

          {/* Content */}
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-5xl">{currentModule.emoji}</span>
                <div className="text-left">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-2xl font-bold text-white">
                      {currentModule.name}
                    </h3>
                    {currentModule.sponsor_tier === 'presenting' && (
                      <Star className="w-5 h-5 text-yellow-300" fill="currentColor" />
                    )}
                  </div>
                  <p className="text-white text-opacity-90 text-sm">
                    {currentModule.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-4 mt-6 flex-wrap">
              <div className="flex items-center gap-2 bg-white bg-opacity-20 px-3 py-1.5 rounded-full">
                <Calendar className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">
                  {daysRemaining} days left
                </span>
              </div>

              <div className="flex items-center gap-2 bg-white bg-opacity-20 px-3 py-1.5 rounded-full">
                <TrendingUp className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">
                  {(currentModule.view_count / 1000).toFixed(1)}K views
                </span>
              </div>

              <div className="flex items-center gap-2 bg-white bg-opacity-20 px-3 py-1.5 rounded-full">
                <span className="text-white text-sm font-medium">
                  {getModuleTypeLabel(currentModule.module_type)}
                </span>
              </div>

              {currentModule.sponsor_brand_id && (
                <div className="flex items-center gap-2 bg-white bg-opacity-20 px-3 py-1.5 rounded-full">
                  <Star className="w-4 h-4 text-yellow-300" />
                  <span className="text-white text-sm font-medium">
                    Sponsored
                  </span>
                </div>
              )}
            </div>

            {/* CTA */}
            <div className="mt-6 flex items-center justify-between">
              <span className="text-white text-opacity-90 text-sm font-medium">
                Explore curated content →
              </span>
              {modules.length > 1 && (
                <div className="flex gap-1">
                  {modules.map((_, index) => (
                    <div
                      key={index}
                      className={`h-1.5 rounded-apple-sm tesla-transition ${
                        index === currentIndex
                          ? 'w-6 bg-white'
                          : 'w-1.5 bg-white bg-opacity-40'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </button>

      {/* Module Counter */}
      {modules.length > 1 && (
        <div className="text-center mt-3 text-sm text-gray-600 dark:text-gray-400">
          {currentIndex + 1} of {modules.length} active modules
        </div>
      )}
    </div>
  );
};

export default SeasonalModulesCarousel;
