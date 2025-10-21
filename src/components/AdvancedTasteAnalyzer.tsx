import React, { useState, useEffect } from 'react';
import { BarChart3, PieChart, Activity, Layers, Zap, RefreshCw } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface TasteMetric {
  category: string;
  score: number;
  change: number;
  trend: 'up' | 'down' | 'stable';
  details: string[];
}

interface CulturalInfluence {
  culture: string;
  influence: number;
  growth: number;
  elements: string[];
}

interface AdvancedTasteAnalyzerProps {
  className?: string;
}

export const AdvancedTasteAnalyzer: React.FC<AdvancedTasteAnalyzerProps> = ({ className = '' }) => {
  const [tasteMetrics, setTasteMetrics] = useState<TasteMetric[]>([]);
  const [culturalInfluences, setCulturalInfluences] = useState<CulturalInfluence[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisDepth, setAnalysisDepth] = useState<'basic' | 'advanced' | 'deep'>('advanced');
  
  const { state } = useAppContext();

  useEffect(() => {
    runTasteAnalysis();
  }, [analysisDepth, state.user?.interactionHistory]);

  const runTasteAnalysis = async () => {
    setIsAnalyzing(true);
    
    // Simulate deep AI analysis
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    const metrics: TasteMetric[] = [
      {
        category: 'Sophistication',
        score: 78,
        change: 12,
        trend: 'up',
        details: ['Luxury brand engagement +45%', 'Premium material preference', 'Refined color palette adoption']
      },
      {
        category: 'Boldness',
        score: 65,
        change: -3,
        trend: 'down',
        details: ['Statement piece interactions -8%', 'Neutral color preference', 'Subtle pattern choices']
      },
      {
        category: 'Creativity',
        score: 82,
        change: 18,
        trend: 'up',
        details: ['Avant-garde content +67%', 'Mixed pattern experimentation', 'Unique styling approaches']
      },
      {
        category: 'Cultural Openness',
        score: 91,
        change: 7,
        trend: 'up',
        details: ['Multi-cultural content engagement', 'Traditional-modern fusion interest', 'Global trend adoption']
      },
      {
        category: 'Sustainability',
        score: 73,
        change: 22,
        trend: 'up',
        details: ['Eco-friendly brand preference', 'Vintage/secondhand interest', 'Ethical fashion engagement']
      }
    ];

    const influences: CulturalInfluence[] = [
      {
        culture: 'Japanese Minimalism',
        influence: 34,
        growth: 15,
        elements: ['Clean lines', 'Neutral colors', 'Functional design', 'Quality materials']
      },
      {
        culture: 'Scandinavian Hygge',
        influence: 28,
        growth: 8,
        elements: ['Cozy textures', 'Natural materials', 'Muted tones', 'Comfort-focused']
      },
      {
        culture: 'Italian Luxury',
        influence: 22,
        growth: 12,
        elements: ['Craftsmanship', 'Rich textures', 'Classic silhouettes', 'Premium materials']
      },
      {
        culture: 'Korean Innovation',
        influence: 16,
        growth: 25,
        elements: ['Tech integration', 'Playful elements', 'Modern cuts', 'Bold accessories']
      }
    ];

    setTasteMetrics(metrics);
    setCulturalInfluences(influences);
    setIsAnalyzing(false);
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up': return '↗️';
      case 'down': return '↘️';
      case 'stable': return '→';
    }
  };

  const getTrendColor = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-600';
      case 'stable': return 'text-gray-600';
    }
  };

  return (
    <div className={`bg-white rounded-3xl shadow-lg p-8 border border-gray-100 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
            <BarChart3 className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Advanced Taste Analyzer</h2>
            <p className="text-gray-600">Deep psychological and cultural analysis</p>
          </div>
        </div>
        
        {/* Analysis Depth Selector */}
        <div className="flex items-center space-x-3">
          <select
            value={analysisDepth}
            onChange={(e) => setAnalysisDepth(e.target.value as typeof analysisDepth)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="basic">Basic Analysis</option>
            <option value="advanced">Advanced Analysis</option>
            <option value="deep">Deep Analysis</option>
          </select>
          
          <button
            onClick={runTasteAnalysis}
            disabled={isAnalyzing}
            className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                <span>Analyze</span>
              </>
            )}
          </button>
        </div>
      </div>

      {isAnalyzing ? (
        <div className="space-y-6">
          <div className="animate-pulse space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-20 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Taste Metrics */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Taste Profile Metrics</h3>
            <div className="space-y-4">
              {tasteMetrics.map((metric) => (
                <div key={metric.category} className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-medium text-gray-900">{metric.category}</h4>
                      <span className={`text-sm ${getTrendColor(metric.trend)}`}>
                        {getTrendIcon(metric.trend)} {Math.abs(metric.change)}%
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-indigo-600">{metric.score}</div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mb-3">
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-1000"
                        style={{ width: `${metric.score}%` }}
                      />
                    </div>
                  </div>
                  
                  {/* Details */}
                  <div className="space-y-1">
                    {metric.details.map((detail, index) => (
                      <div key={index} className="text-sm text-gray-600 flex items-center space-x-2">
                        <div className="w-1 h-1 bg-indigo-400 rounded-full"></div>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cultural Influences */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Cultural Influence Analysis</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {culturalInfluences.map((influence) => (
                <div key={influence.culture} className="border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">{influence.culture}</h4>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-green-600">+{influence.growth}%</span>
                      <span className="text-lg font-bold text-purple-600">{influence.influence}%</span>
                    </div>
                  </div>
                  
                  {/* Influence Bar */}
                  <div className="mb-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${influence.influence}%` }}
                      />
                    </div>
                  </div>
                  
                  {/* Elements */}
                  <div className="flex flex-wrap gap-2">
                    {influence.elements.map((element, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs"
                      >
                        {element}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Analysis Summary */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Activity className="w-6 h-6 text-indigo-600" />
              <h3 className="text-lg font-semibold text-gray-900">AI Analysis Summary</h3>
            </div>
            
            <div className="space-y-3 text-sm">
              <p className="text-gray-700">
                <strong>Primary Taste Archetype:</strong> Sophisticated Creative with strong cultural curiosity
              </p>
              <p className="text-gray-700">
                <strong>Evolution Trajectory:</strong> Moving toward sustainable luxury with increased cultural fusion
              </p>
              <p className="text-gray-700">
                <strong>Recommendation:</strong> Explore Korean-Scandinavian fusion pieces and sustainable Italian craftsmanship
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};