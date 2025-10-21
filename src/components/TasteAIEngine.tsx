import React, { useState, useEffect } from 'react';
import { Brain, Sparkles, TrendingUp, Eye, Zap, Target, Lightbulb, BarChart3 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useInteractionTracker } from '../hooks/useInteractionTracker';

interface TasteInsight {
  id: string;
  type: 'preference' | 'trend' | 'evolution' | 'recommendation';
  title: string;
  description: string;
  confidence: number;
  actionable: boolean;
  data: any;
}

interface TasteAIEngineProps {
  className?: string;
}

export const TasteAIEngine: React.FC<TasteAIEngineProps> = ({ className = '' }) => {
  const [insights, setInsights] = useState<TasteInsight[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeInsight, setActiveInsight] = useState<string | null>(null);
  
  const { state } = useAppContext();
  const { trackInteraction } = useInteractionTracker();

  useEffect(() => {
    generateTasteInsights();
  }, [state.user?.interactionHistory]);

  const generateTasteInsights = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newInsights: TasteInsight[] = [
      {
        id: 'insight_1',
        type: 'preference',
        title: 'Minimalist Aesthetic Preference Detected',
        description: 'Your interactions show a 78% preference for clean, minimalist designs with neutral color palettes.',
        confidence: 0.78,
        actionable: true,
        data: {
          preference: 'minimalist',
          strength: 0.78,
          evidence: ['liked 12 minimalist posts', 'saved 8 neutral color outfits', 'spent 45% more time on clean designs']
        }
      },
      {
        id: 'insight_2',
        type: 'trend',
        title: 'Cultural Fusion Trend Rising',
        description: 'AI predicts 89% increase in Japanese-Scandinavian fusion styles based on your engagement patterns.',
        confidence: 0.89,
        actionable: true,
        data: {
          trend: 'japanese-scandinavian-fusion',
          prediction: 0.89,
          timeframe: '2-3 months',
          similar_users: 1247
        }
      },
      {
        id: 'insight_3',
        type: 'evolution',
        title: 'Sophistication Level Increasing',
        description: 'Your taste sophistication has increased 23% over the past month, gravitating toward luxury minimalism.',
        confidence: 0.85,
        actionable: false,
        data: {
          evolution: 'sophistication_increase',
          change: 0.23,
          direction: 'luxury_minimalism',
          timeline: '30_days'
        }
      },
      {
        id: 'insight_4',
        type: 'recommendation',
        title: 'Optimal Content Discovery Time',
        description: 'AI suggests browsing between 7-9 PM for 34% better content alignment with your taste preferences.',
        confidence: 0.72,
        actionable: true,
        data: {
          optimal_time: '19:00-21:00',
          improvement: 0.34,
          reason: 'peak_engagement_correlation'
        }
      }
    ];

    setInsights(newInsights);
    setIsAnalyzing(false);
  };

  const handleInsightClick = (insightId: string) => {
    setActiveInsight(activeInsight === insightId ? null : insightId);
    trackInteraction(insightId, 'folder', 'view', { 
      insightType: insights.find(i => i.id === insightId)?.type 
    });
  };

  const getInsightIcon = (type: TasteInsight['type']) => {
    switch (type) {
      case 'preference': return Eye;
      case 'trend': return TrendingUp;
      case 'evolution': return BarChart3;
      case 'recommendation': return Lightbulb;
      default: return Brain;
    }
  };

  const getInsightColor = (type: TasteInsight['type']) => {
    switch (type) {
      case 'preference': return 'bg-blue-100 text-blue-600';
      case 'trend': return 'bg-green-100 text-green-600';
      case 'evolution': return 'bg-purple-100 text-purple-600';
      case 'recommendation': return 'bg-orange-100 text-orange-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className={`bg-white rounded-3xl shadow-lg p-8 border border-gray-100 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
            <Brain className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">TASTE AI Engine</h2>
            <p className="text-gray-600">Advanced cultural intelligence insights</p>
          </div>
        </div>
        
        <button
          onClick={generateTasteInsights}
          disabled={isAnalyzing}
          className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 transition-all duration-200"
        >
          {isAnalyzing ? (
            <>
              <Zap className="w-4 h-4 animate-pulse" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Refresh Insights</span>
            </>
          )}
        </button>
      </div>

      {/* AI Status */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="font-medium text-gray-900">AI Engine Active</span>
          </div>
          <div className="text-sm text-gray-600">
            {state.user?.interactionHistory?.length || 0} interactions analyzed
          </div>
        </div>
      </div>

      {/* Insights Grid */}
      <div className="space-y-4">
        {isAnalyzing ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-20 bg-gray-200 rounded-xl"></div>
              </div>
            ))}
          </div>
        ) : (
          insights.map((insight) => {
            const IconComponent = getInsightIcon(insight.type);
            const isActive = activeInsight === insight.id;
            
            return (
              <div
                key={insight.id}
                className={`border-2 rounded-xl transition-all duration-200 cursor-pointer ${
                  isActive ? 'border-purple-300 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => handleInsightClick(insight.id)}
              >
                <div className="p-4">
                  <div className="flex items-start space-x-4">
                    <div className={`p-2 rounded-lg ${getInsightColor(insight.type)}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{insight.title}</h3>
                        <div className="flex items-center space-x-2">
                          <div className="text-sm text-gray-600">
                            {Math.round(insight.confidence * 100)}% confidence
                          </div>
                          {insight.actionable && (
                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                              Actionable
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <p className="text-gray-600 text-sm">{insight.description}</p>
                      
                      {/* Confidence Bar */}
                      <div className="mt-3">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${insight.confidence * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Expanded Details */}
                  {isActive && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="bg-white rounded-lg p-4">
                        <h4 className="font-medium text-gray-900 mb-3">Detailed Analysis</h4>
                        
                        {insight.type === 'preference' && (
                          <div className="space-y-2">
                            <div className="text-sm">
                              <span className="font-medium">Evidence:</span>
                              <ul className="mt-1 ml-4 list-disc text-gray-600">
                                {insight.data.evidence.map((item: string, index: number) => (
                                  <li key={index}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                        
                        {insight.type === 'trend' && (
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="font-medium text-gray-700">Predicted Growth:</span>
                              <div className="text-green-600 font-semibold">
                                {Math.round(insight.data.prediction * 100)}%
                              </div>
                            </div>
                            <div>
                              <span className="font-medium text-gray-700">Similar Users:</span>
                              <div className="text-blue-600 font-semibold">
                                {insight.data.similar_users.toLocaleString()}
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {insight.type === 'evolution' && (
                          <div className="text-sm">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-medium text-gray-700">Change Direction:</span>
                              <span className="text-purple-600 font-semibold capitalize">
                                {insight.data.direction.replace('_', ' ')}
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="font-medium text-gray-700">Growth Rate:</span>
                              <span className="text-green-600 font-semibold">
                                +{Math.round(insight.data.change * 100)}%
                              </span>
                            </div>
                          </div>
                        )}
                        
                        {insight.type === 'recommendation' && (
                          <div className="text-sm">
                            <div className="bg-orange-50 rounded-lg p-3">
                              <div className="font-medium text-orange-900 mb-1">Recommendation:</div>
                              <div className="text-orange-800">
                                Browse during {insight.data.optimal_time} for {Math.round(insight.data.improvement * 100)}% better content alignment
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {insight.actionable && (
                          <div className="mt-4 pt-3 border-t border-gray-100">
                            <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 text-sm font-medium">
                              Apply Insight
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* AI Learning Status */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <Brain className="w-4 h-4" />
            <span>AI continuously learning from your interactions</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Live</span>
          </div>
        </div>
      </div>
    </div>
  );
};