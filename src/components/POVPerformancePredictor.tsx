import React, { useState, useEffect } from 'react';
import { TrendingUp, Target, Zap, Star, Globe, Users, Clock, BarChart3, Lightbulb } from 'lucide-react';
import { usePOVIntelligence } from '../hooks/usePOVIntelligence';

interface POVPerformancePredictorProps {
  povData: any;
  onOptimizationApply: (optimizations: any) => void;
  className?: string;
}

export const POVPerformancePredictor: React.FC<POVPerformancePredictorProps> = ({
  povData,
  onOptimizationApply,
  className = ''
}) => {
  const [prediction, setPrediction] = useState<any>(null);
  const [optimization, setOptimization] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const {
    predictPOVPerformance,
    optimizePOVContent,
    suggestOptimalTiming
  } = usePOVIntelligence();

  useEffect(() => {
    if (povData.title || povData.description) {
      runPredictionAnalysis();
    }
  }, [povData]);

  const runPredictionAnalysis = async () => {
    setIsAnalyzing(true);
    
    try {
      // Get performance prediction
      const performancePrediction = await predictPOVPerformance(povData);
      setPrediction(performancePrediction);

      // Get content optimization
      const contentOptimization = await optimizePOVContent(
        povData.title,
        povData.description,
        povData.tags
      );
      setOptimization(contentOptimization);

    } catch (error) {
      console.error('Prediction analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleApplyOptimizations = () => {
    if (optimization) {
      onOptimizationApply({
        title: optimization.suggestedTitle,
        culturalContext: optimization.culturalContext,
        timing: optimization.optimalTiming,
        improvements: optimization.improvementSuggestions
      });
    }
  };

  if (isAnalyzing) {
    return (
      <div className={`glass-card p-6 ${className}`}>
        <div className="text-center">
          <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-3 animate-pulse" />
          <p className="text-gray-600">AI predicting POV performance...</p>
        </div>
      </div>
    );
  }

  if (!prediction || !optimization) return null;

  return (
    <div className={`glass-card p-6 space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
          <Target className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-headline text-lg text-gray-900">POV Performance Prediction</h3>
          <p className="text-sm text-gray-600">AI-powered optimization insights</p>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-xl">
          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <Zap className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-purple-600">
            {Math.round(prediction.viralProbability * 100)}%
          </div>
          <div className="text-sm text-gray-600">Viral Probability</div>
        </div>
        
        <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-apple-xl">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-blue-600">
            {Math.round(prediction.engagementScore * 100)}%
          </div>
          <div className="text-sm text-gray-600">Engagement Score</div>
        </div>
        
        <div className="text-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-xl">
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <Globe className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-green-600">
            {Math.round(prediction.culturalResonance * 100)}%
          </div>
          <div className="text-sm text-gray-600">Cultural Resonance</div>
        </div>
      </div>

      {/* Optimization Suggestions */}
      <div className="space-y-4">
        {/* Title Optimization */}
        {optimization.suggestedTitle !== povData.title && (
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-apple-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Lightbulb className="w-4 h-4 text-yellow-600" />
              <span className="font-medium text-yellow-900">Suggested Title Improvement</span>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-600">Current: "{povData.title}"</div>
              <div className="text-sm font-medium text-yellow-900">Suggested: "{optimization.suggestedTitle}"</div>
            </div>
          </div>
        )}

          {/* Predictive Engagement Analysis */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 mb-6">
            <h4 className="font-semibold text-gray-900 mb-3">Predictive Engagement Windows</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-lg font-bold text-green-600">7-9 PM</div>
                <div className="text-sm text-gray-600">Peak Window</div>
                <div className="text-xs text-green-600">+34% boost</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-lg font-bold text-blue-600">1.4x</div>
                <div className="text-sm text-gray-600">Clone Velocity</div>
                <div className="text-xs text-blue-600">Faster spread</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-lg font-bold text-purple-600">89%</div>
                <div className="text-sm text-gray-600">Clique+™ Activity</div>
                <div className="text-xs text-purple-600">Network peak</div>
              </div>
            </div>
          </div>

        {/* Timing Optimization */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="w-4 h-4 text-green-600" />
            <span className="font-medium text-green-900">Optimal Timing</span>
          </div>
          <div className="space-y-2">
            <div className="text-sm text-green-800">
              Best time: {optimization.optimalTiming.timeOfDay} on {optimization.optimalTiming.dayOfWeek}
            </div>
            <div className="text-sm text-green-700">
              {optimization.optimalTiming.reasoning}
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                +{optimization.optimalTiming.engagementBoost}% engagement boost
              </span>
            </div>
          </div>
          
          {/* Platform Integration Indicators */}
          <div className="mt-4 pt-3 border-t border-gray-200">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-600">All platform systems integrated</span>
              </div>
              <div className="text-gray-500">TasteGraph™ • LOOP™ • Clone Commerce™</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-xl">
            <div className="font-medium text-green-900">Clique+™ Peak Activity</div>
            <div className="text-sm text-green-700">7:00 PM - 9:00 PM (Your Network)</div>
          </div>
          
          <div className="p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-xl">
            <div className="font-medium text-purple-900">Clone Velocity Window</div>
            <div className="text-sm text-purple-700">6:00 PM - 8:00 PM (1.4x faster spread)</div>
          </div>
          
          <div className="p-3 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-apple-xl">
            <div className="font-medium text-indigo-900">TasteGraph™ Alignment</div>
            <div className="text-sm text-indigo-700">Peak cultural resonance window</div>
          </div>

          <div className="p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-apple-xl">
            <div className="font-medium text-orange-900">LOOP™ Amplification</div>
            <div className="text-sm text-orange-700">Maximum viral coefficient</div>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-apple-xl">
          <div>
            <div className="font-medium text-yellow-900">Adaptive Scheduling</div>
            <div className="text-sm text-yellow-700">Auto-publish at optimal time</div>
          </div>
          <button className="bg-yellow-600 text-white px-3 py-1 rounded-lg text-xs font-medium">
            Enable
          </button>
        </div>

        {/* Cultural Context */}
        {optimization.culturalContext && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-apple-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Globe className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-blue-900">Cultural Context</span>
            </div>
            <div className="text-sm text-blue-800 mb-2">{optimization.culturalContext.description}</div>
            {optimization.culturalContext.traditions && (
              <div className="flex flex-wrap gap-2">
                {optimization.culturalContext.traditions.map((tradition: string, index: number) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs"
                  >
                    {tradition}
                  </span>
                ))}
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-600">Clone Velocity:</span>
              <span className="font-bold text-purple-600">1.4x faster</span>
            </div>
            <div className="flex space-x-2 mt-4">
              <button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 tesla-transition font-medium">
                Create Now
              </button>
              <button className="flex-1 border border-purple-600 text-purple-600 py-2 rounded-lg hover:bg-purple-50 tesla-transition font-medium">
                Schedule Optimal
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Apply Optimizations */}
      <div className="pt-4 border-t border-gray-200">
        <button
          onClick={handleApplyOptimizations}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-apple-xl hover:from-indigo-700 hover:to-purple-700 tesla-transition font-medium shadow-floating hover:shadow-tesla flex items-center justify-center space-x-2"
        >
          <Zap className="w-4 h-4" />
          <span>Apply AI Optimizations</span>
        </button>
      </div>
    </div>
  );
};