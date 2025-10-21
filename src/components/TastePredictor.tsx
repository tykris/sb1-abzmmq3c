import React, { useState, useEffect } from 'react';
import { Italic as Crystal, TrendingUp, Calendar, Target, Zap, Eye } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useInteractionTracker } from '../hooks/useInteractionTracker';

interface TastePrediction {
  id: string;
  type: 'style_shift' | 'color_trend' | 'brand_affinity' | 'cultural_interest';
  prediction: string;
  confidence: number;
  timeframe: string;
  reasoning: string[];
  impact: 'low' | 'medium' | 'high';
  category: string;
}

interface TastePredictorProps {
  className?: string;
}

export const TastePredictor: React.FC<TastePredictorProps> = ({ className = '' }) => {
  const [predictions, setPredictions] = useState<TastePrediction[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'1week' | '1month' | '3months'>('1month');
  
  const { state } = useAppContext();
  const { trackInteraction } = useInteractionTracker();

  useEffect(() => {
    generatePredictions();
  }, [selectedTimeframe, state.user?.interactionHistory]);

  const generatePredictions = async () => {
    setIsGenerating(true);
    
    // Simulate AI prediction generation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockPredictions: TastePrediction[] = [
      {
        id: 'pred_1',
        type: 'style_shift',
        prediction: 'Transition toward Maximalist Expression',
        confidence: 0.73,
        timeframe: selectedTimeframe === '1week' ? '7 days' : selectedTimeframe === '1month' ? '30 days' : '90 days',
        reasoning: [
          'Recent engagement with bold patterns increased 45%',
          'Color preference shifting from neutrals to vibrants',
          'Similar users showed this transition pattern'
        ],
        impact: 'high',
        category: 'Style Evolution'
      },
      {
        id: 'pred_2',
        type: 'color_trend',
        prediction: 'Digital Lavender Adoption',
        confidence: 0.89,
        timeframe: selectedTimeframe === '1week' ? '5 days' : selectedTimeframe === '1month' ? '14 days' : '45 days',
        reasoning: [
          'Color psychology analysis shows 78% compatibility',
          'Trending in your cultural influence network',
          'Seasonal color analysis alignment'
        ],
        impact: 'medium',
        category: 'Color Preference'
      },
      {
        id: 'pred_3',
        type: 'brand_affinity',
        prediction: 'Emerging Interest in Sustainable Luxury',
        confidence: 0.82,
        timeframe: selectedTimeframe === '1week' ? '10 days' : selectedTimeframe === '1month' ? '21 days' : '60 days',
        reasoning: [
          'Values alignment with sustainability increased',
          'Luxury preference maintained while seeking ethics',
          'Peer network showing similar brand shifts'
        ],
        impact: 'high',
        category: 'Brand Preference'
      },
      {
        id: 'pred_4',
        type: 'cultural_interest',
        prediction: 'Korean Aesthetic Exploration',
        confidence: 0.67,
        timeframe: selectedTimeframe === '1week' ? '14 days' : selectedTimeframe === '1month' ? '45 days' : '120 days',
        reasoning: [
          'Increased engagement with East Asian content',
          'Minimalist-meets-innovation appeal detected',
          'Cultural curiosity patterns suggest expansion'
        ],
        impact: 'medium',
        category: 'Cultural Interest'
      }
    ];

    setPredictions(mockPredictions);
    setIsGenerating(false);
  };

  const getPredictionIcon = (type: TastePrediction['type']) => {
    switch (type) {
      case 'style_shift': return TrendingUp;
      case 'color_trend': return Eye;
      case 'brand_affinity': return Target;
      case 'cultural_interest': return Crystal;
      default: return Zap;
    }
  };

  const getImpactColor = (impact: TastePrediction['impact']) => {
    switch (impact) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-green-100 text-green-700';
    }
  };

  const handlePredictionClick = (predictionId: string) => {
    trackInteraction(predictionId, 'folder', 'view', { 
      predictionType: predictions.find(p => p.id === predictionId)?.type 
    });
  };

  return (
    <div className={`bg-white rounded-3xl shadow-lg p-8 border border-gray-100 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <Crystal className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Taste Predictor</h2>
            <p className="text-gray-600">AI-powered taste evolution forecasting</p>
          </div>
        </div>
        
        {/* Timeframe Selector */}
        <div className="flex bg-gray-100 rounded-lg p-1">
          {[
            { key: '1week', label: '1W' },
            { key: '1month', label: '1M' },
            { key: '3months', label: '3M' }
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setSelectedTimeframe(key as typeof selectedTimeframe)}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                selectedTimeframe === key
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Predictions */}
      <div className="space-y-4">
        {isGenerating ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-24 bg-gray-200 rounded-xl"></div>
              </div>
            ))}
          </div>
        ) : (
          predictions.map((prediction) => {
            const IconComponent = getPredictionIcon(prediction.type);
            
            return (
              <div
                key={prediction.id}
                onClick={() => handlePredictionClick(prediction.id)}
                className="border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-colors cursor-pointer"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <IconComponent className="w-5 h-5 text-blue-600" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{prediction.prediction}</h3>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getImpactColor(prediction.impact)}`}>
                          {prediction.impact} impact
                        </span>
                        <div className="text-sm text-gray-600">
                          {Math.round(prediction.confidence * 100)}%
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="flex items-center space-x-1 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{prediction.timeframe}</span>
                      </div>
                      <span className="text-sm text-purple-600 font-medium">
                        {prediction.category}
                      </span>
                    </div>
                    
                    {/* Confidence Bar */}
                    <div className="mb-3">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${prediction.confidence * 100}%` }}
                        />
                      </div>
                    </div>
                    
                    {/* Reasoning */}
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="text-sm font-medium text-gray-700 mb-2">AI Reasoning:</div>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {prediction.reasoning.map((reason, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <div className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Prediction Accuracy */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-gray-600">
            <Target className="w-4 h-4" />
            <span>Historical prediction accuracy: 84%</span>
          </div>
          <button
            onClick={generatePredictions}
            disabled={isGenerating}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            {isGenerating ? 'Generating...' : 'Refresh Predictions'}
          </button>
        </div>
      </div>
    </div>
  );
};