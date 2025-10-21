import React, { useState, useEffect } from 'react';
import { Target, TrendingUp, AlertTriangle, Lightbulb, BarChart3, Zap, Star, Eye } from 'lucide-react';

interface DifferentiationInsight {
  category: 'oversaturated' | 'trending' | 'unique_opportunity' | 'cultural_gap';
  title: string;
  description: string;
  percentage?: number;
  growth?: number;
  examples: string[];
  recommendation: string;
  impact: 'low' | 'medium' | 'high';
}

interface POVDifferentiationAnalyzerProps {
  itemId: string;
  itemName: string;
  brand: string;
  culturalOrigin?: string;
  className?: string;
}

export const POVDifferentiationAnalyzer: React.FC<POVDifferentiationAnalyzerProps> = ({
  itemId,
  itemName,
  brand,
  culturalOrigin,
  className = ''
}) => {
  const [insights, setInsights] = useState<DifferentiationInsight[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  useEffect(() => {
    analyzeDifferentiation();
  }, [itemId]);

  const analyzeDifferentiation = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis of existing content patterns
    await new Promise(resolve => setTimeout(resolve, 1800));
    
    const mockInsights: DifferentiationInsight[] = [
      {
        category: 'oversaturated',
        title: 'Luxury Store Try-Ons',
        description: `67% of ${itemName} POVs are filmed in luxury boutiques or stores`,
        percentage: 67,
        examples: [
          'Standard boutique fitting room',
          'Sales associate assistance',
          'Store mirror selfies',
          'Luxury packaging unboxing'
        ],
        recommendation: 'Avoid store settings - choose personal or unexpected locations',
        impact: 'high'
      },
      {
        category: 'trending',
        title: 'Cultural Storytelling',
        description: 'Heritage and cultural context POVs growing +89% in engagement',
        growth: 89,
        examples: [
          'Craftsmanship appreciation',
          'Cultural heritage stories',
          'Tradition meets modern',
          'Artisan collaboration'
        ],
        recommendation: `Connect the ${itemName} to its ${culturalOrigin || brand} heritage`,
        impact: 'high'
      },
      {
        category: 'unique_opportunity',
        title: 'Unexpected Urban Locations',
        description: 'Only 12% use authentic urban settings - huge opportunity for differentiation',
        percentage: 12,
        examples: [
          'Rooftop with city views',
          'Local cultural markets',
          'Industrial districts',
          'Street art backdrops'
        ],
        recommendation: 'Create contrast between luxury item and authentic urban culture',
        impact: 'high'
      }
    ];

    setInsights(mockInsights);
    setIsAnalyzing(false);
  };

  const getInsightIcon = (category: DifferentiationInsight['category']) => {
    switch (category) {
      case 'oversaturated': return AlertTriangle;
      case 'trending': return TrendingUp;
      case 'unique_opportunity': return Lightbulb;
      case 'cultural_gap': return Target;
    }
  };

  const getInsightColor = (category: DifferentiationInsight['category']) => {
    switch (category) {
      case 'oversaturated': return 'from-red-500 to-orange-500';
      case 'trending': return 'from-green-500 to-emerald-500';
      case 'unique_opportunity': return 'from-blue-500 to-purple-500';
      case 'cultural_gap': return 'from-yellow-500 to-orange-500';
    }
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
          <Target className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">Differentiation Strategy</h3>
          <p className="text-gray-600">Stand out from the crowd</p>
        </div>
      </div>

      <div className="space-y-4">
        {isAnalyzing ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-24 bg-gray-200 rounded-xl"></div>
              </div>
            ))}
          </div>
        ) : (
          insights.map((insight) => {
            const IconComponent = getInsightIcon(insight.category);
            
            return (
              <div
                key={`${insight.category}-${insight.title}`}
                className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${getInsightColor(insight.category)}`}>
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{insight.title}</h4>
                      <div className="text-right">
                        {insight.percentage && (
                          <div className="text-lg font-bold text-gray-900">{insight.percentage}%</div>
                        )}
                        {insight.growth && (
                          <div className="text-lg font-bold text-green-600">+{insight.growth}%</div>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-3">{insight.description}</p>
                    
                    <div className="bg-gray-50 rounded-lg p-3 mb-3">
                      <div className="text-sm font-medium text-gray-700 mb-2">Examples:</div>
                      <div className="flex flex-wrap gap-1">
                        {insight.examples.map((example, index) => (
                          <span
                            key={index}
                            className={`px-2 py-1 rounded-full text-xs ${
                              insight.category === 'oversaturated' ? 'bg-red-100 text-red-700' :
                              insight.category === 'trending' ? 'bg-green-100 text-green-700' :
                              'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {example}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className={`p-3 rounded-lg ${
                      insight.category === 'oversaturated' ? 'bg-red-50' :
                      insight.category === 'trending' ? 'bg-green-50' :
                      'bg-blue-50'
                    }`}>
                      <div className="flex items-center space-x-2 mb-1">
                        <Lightbulb className={`w-4 h-4 ${
                          insight.category === 'oversaturated' ? 'text-red-600' :
                          insight.category === 'trending' ? 'text-green-600' :
                          'text-blue-600'
                        }`} />
                        <span className={`text-sm font-medium ${
                          insight.category === 'oversaturated' ? 'text-red-900' :
                          insight.category === 'trending' ? 'text-green-900' :
                          'text-blue-900'
                        }`}>
                          AI Recommendation:
                        </span>
                      </div>
                      <p className={`text-sm ${
                        insight.category === 'oversaturated' ? 'text-red-800' :
                        insight.category === 'trending' ? 'text-green-800' :
                        'text-blue-800'
                      }`}>
                        {insight.recommendation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};