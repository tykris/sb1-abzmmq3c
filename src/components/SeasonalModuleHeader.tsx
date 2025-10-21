import React, { useState, useEffect } from 'react';
import { X, Calendar, TrendingUp, Star, ChevronRight, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface SeasonalModule {
  id: string;
  name: string;
  description: string;
  emoji: string;
  module_type: string;
  end_date: string;
  gradient: string;
  sponsor_tier?: string;
  view_count: number;
  engagement_rate: number;
}

interface SeasonalModuleHeaderProps {
  moduleId: string;
  onDismiss?: () => void;
  compact?: boolean;
}

export const SeasonalModuleHeader: React.FC<SeasonalModuleHeaderProps> = ({
  moduleId,
  onDismiss,
  compact = false
}) => {
  const [module, setModule] = useState<SeasonalModule | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadModule();
  }, [moduleId]);

  const loadModule = async () => {
    try {
      const { data, error } = await supabase
        .from('taste_ai_seasonal_modules')
        .select('*')
        .eq('id', moduleId)
        .eq('is_active', true)
        .single();

      if (error) throw error;
      setModule(data);
    } catch (error) {
      console.error('Error loading seasonal module:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getDaysRemaining = (endDate: string): number => {
    const end = new Date(endDate);
    const now = new Date();
    const diffTime = end.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  if (isLoading) {
    return (
      <div className="animate-pulse bg-gray-200 dark:bg-gray-700 rounded-apple-2xl h-32" />
    );
  }

  if (!module) {
    return null;
  }

  const daysRemaining = getDaysRemaining(module.end_date);

  if (compact) {
    return (
      <div className={`relative overflow-hidden rounded-apple-xl bg-gradient-to-r ${module.gradient} p-3 shadow-md`}>
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{module.emoji}</span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white">{module.name}</h3>
                {module.sponsor_tier === 'presenting' && (
                  <Star className="w-3 h-3 text-yellow-300" fill="currentColor" />
                )}
              </div>
              <p className="text-xs text-white text-opacity-90">{daysRemaining} days left</p>
            </div>
          </div>
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="p-1 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-apple-2xl bg-gradient-to-br ${module.gradient} p-6 shadow-premium`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)',
          backgroundSize: '24px 24px'
        }} />
      </div>

      {/* Dismiss Button */}
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="absolute top-4 right-4 p-2 rounded-apple-md bg-white/20 hover:bg-white/30 backdrop-blur-sm tesla-transition z-20"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      )}

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start gap-4 mb-4">
          <span className="text-6xl">{module.emoji}</span>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-3xl font-bold text-white">
                {module.name}
              </h2>
              {module.sponsor_tier === 'presenting' && (
                <div className="flex items-center gap-1 bg-yellow-400 text-gray-900 px-3 py-1 rounded-apple-md text-sm font-bold shadow-tesla">
                  <Star className="w-4 h-4" fill="currentColor" />
                  <span>Sponsored</span>
                </div>
              )}
            </div>
            <p className="text-white text-opacity-95 text-lg mb-4">
              {module.description}
            </p>

            {/* Stats Row */}
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Calendar className="w-5 h-5 text-white" />
                <span className="text-white font-semibold">
                  {daysRemaining} days left
                </span>
              </div>

              <div className="flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full">
                <TrendingUp className="w-5 h-5 text-white" />
                <span className="text-white font-semibold">
                  {(module.view_count / 1000).toFixed(1)}K views
                </span>
              </div>

              <div className="flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Sparkles className="w-5 h-5 text-white" />
                <span className="text-white font-semibold">
                  {module.engagement_rate.toFixed(1)}% engaged
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="mt-6 bg-white bg-opacity-10 backdrop-blur-sm rounded-apple-xl p-4 border border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">
                  Limited-Time Curated Collection
                </h3>
                <p className="text-white text-opacity-90 text-sm">
                  Exclusive content handpicked for this special moment
                </p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-white opacity-60" />
          </div>
        </div>
      </div>

      {/* Corner Glow */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-white rounded-full opacity-20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-white rounded-full opacity-20 blur-3xl" />
    </div>
  );
};

export default SeasonalModuleHeader;
