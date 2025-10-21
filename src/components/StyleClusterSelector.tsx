import React, { useState, useEffect } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface StyleCluster {
  id: string;
  name: string;
  description: string;
  emoji: string;
  gradient: string;
  trend_velocity: number;
  popularity_score: number;
}

interface StyleClusterSelectorProps {
  selectedClusters?: string[];
  onSelectionChange?: (clusters: string[]) => void;
  maxSelection?: number;
  className?: string;
}

export const StyleClusterSelector: React.FC<StyleClusterSelectorProps> = ({
  selectedClusters = [],
  onSelectionChange,
  maxSelection = 3,
  className = ''
}) => {
  const [clusters, setClusters] = useState<StyleCluster[]>([]);
  const [selected, setSelected] = useState<string[]>(selectedClusters);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStyleClusters();
  }, []);

  useEffect(() => {
    setSelected(selectedClusters);
  }, [selectedClusters]);

  const loadStyleClusters = async () => {
    try {
      const { data, error } = await supabase
        .from('taste_ai_style_clusters')
        .select('*')
        .order('popularity_score', { ascending: false });

      if (error) throw error;
      setClusters(data || []);
    } catch (error) {
      console.error('Error loading style clusters:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggle = (clusterId: string) => {
    let newSelected: string[];

    if (selected.includes(clusterId)) {
      newSelected = selected.filter((id) => id !== clusterId);
    } else {
      if (selected.length >= maxSelection) {
        // Replace the oldest selection
        newSelected = [...selected.slice(1), clusterId];
      } else {
        newSelected = [...selected, clusterId];
      }
    }

    setSelected(newSelected);
    onSelectionChange?.(newSelected);
  };

  const getTrendBadge = (velocity: number) => {
    if (velocity >= 80) return { label: 'Hot', color: 'bg-red-500' };
    if (velocity >= 60) return { label: 'Rising', color: 'bg-orange-500' };
    if (velocity >= 40) return { label: 'Steady', color: 'bg-blue-500' };
    return { label: 'Classic', color: 'bg-gray-500' };
  };

  if (isLoading) {
    return (
      <div className={`grid grid-cols-2 gap-3 ${className}`}>
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-24 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-purple-500" />
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Your Style Clusters
          </h3>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Select up to {maxSelection} styles to personalize your feed
        </p>
        <div className="mt-2 text-xs text-purple-600 dark:text-purple-400">
          {selected.length} of {maxSelection} selected
        </div>
      </div>

      {/* Cluster Grid */}
      <div className="grid grid-cols-2 gap-3">
        {clusters.map((cluster) => {
          const isSelected = selected.includes(cluster.id);
          const trendBadge = getTrendBadge(cluster.trend_velocity);

          return (
            <button
              key={cluster.id}
              onClick={() => handleToggle(cluster.id)}
              className={`relative p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                isSelected
                  ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 shadow-lg scale-105'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-purple-300 dark:hover:border-purple-700'
              }`}
            >
              {/* Selection Indicator */}
              {isSelected && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center shadow-lg">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}

              {/* Trend Badge */}
              <div className={`absolute top-2 right-2 px-2 py-0.5 rounded-full ${trendBadge.color} text-white text-xs font-medium`}>
                {trendBadge.label}
              </div>

              {/* Content */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{cluster.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-semibold truncate ${
                      isSelected ? 'text-purple-700 dark:text-purple-300' : 'text-gray-900 dark:text-white'
                    }`}>
                      {cluster.name}
                    </h4>
                  </div>
                </div>

                <p className={`text-xs line-clamp-2 ${
                  isSelected ? 'text-purple-600 dark:text-purple-400' : 'text-gray-600 dark:text-gray-400'
                }`}>
                  {cluster.description}
                </p>

                {/* Popularity Indicator */}
                <div className="flex items-center gap-1">
                  <div className="flex-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${cluster.gradient} transition-all`}
                      style={{ width: `${cluster.popularity_score}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {Math.round(cluster.popularity_score)}%
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Info Box */}
      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
        <div className="flex gap-2">
          <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-blue-700 dark:text-blue-300">
            <strong>AI learns as you browse.</strong> Your style clusters help personalize your feed, but the AI also learns from your interactions to refine recommendations over time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StyleClusterSelector;
