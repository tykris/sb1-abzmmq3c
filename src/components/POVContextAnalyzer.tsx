import React, { useState, useEffect } from 'react';
import { MapPin, Shield, Users, Globe, AlertTriangle, CheckCircle, Lightbulb, Star, Eye, Camera } from 'lucide-react';
import { usePOVIntelligence } from '../hooks/usePOVIntelligence';

interface POVContextAnalyzerProps {
  povData: {
    title: string;
    description: string;
    location?: string;
    event?: string;
    tags: string[];
  };
  onContextUpdate: (context: any) => void;
  className?: string;
}

export const POVContextAnalyzer: React.FC<POVContextAnalyzerProps> = ({
  povData,
  onContextUpdate,
  className = ''
}) => {
  const [analysis, setAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [culturalSensitivity, setCulturalSensitivity] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(true);

  const {
    analyzePOVContext,
    detectCulturalElements,
    generateCulturalAttribution,
    validateCulturalSensitivity,
    calculateAuthenticityScore,
    suggestAuthenticityImprovements
  } = usePOVIntelligence();

  useEffect(() => {
    if (povData.location || povData.event || povData.tags.length > 0) {
      runContextAnalysis();
    }
  }, [povData]);

  const runContextAnalysis = async () => {
    setIsAnalyzing(true);
    
    try {
      // Analyze cultural context
      const context = await analyzePOVContext(povData.location, povData.event);
      
      // Detect cultural elements
      const elements = await detectCulturalElements('mock_image_url', povData.location);
      
      // Generate attributions
      const attributions = await generateCulturalAttribution(elements, povData.location || '');
      
      // Validate cultural sensitivity
      const sensitivity = await validateCulturalSensitivity(
        `${povData.title} ${povData.description}`,
        elements
      );
      
      // Calculate authenticity score
      const authenticityScore = calculateAuthenticityScore({
        ...povData,
        culturalContext: context,
        facePinVerified: true // Mock verification
      });
      
      // Get improvement suggestions
      const improvements = suggestAuthenticityImprovements({
        ...povData,
        culturalContext: context
      });

      const fullAnalysis = {
        context,
        elements,
        attributions,
        authenticityScore,
        improvements
      };

      setAnalysis(fullAnalysis);
      setCulturalSensitivity(sensitivity);
      onContextUpdate(fullAnalysis);
      
    } catch (error) {
      console.error('Context analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCreateFromPrompt = () => {
    // Implementation for creating optimized POV
  };

  if (isAnalyzing) {
    return (
      <div className={`glass-card p-6 ${className}`}>
        <div className="text-center">
          <Globe className="w-8 h-8 text-purple-600 mx-auto mb-3 animate-spin" />
          <p className="text-gray-600">AI analyzing cultural context...</p>
        </div>
      </div>
    );
  }

  if (!analysis) return null;

  return (
    <div className={`glass-card p-6 space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
          <Globe className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-headline text-lg text-gray-900">Cultural Context Analysis</h3>
          <p className="text-sm text-gray-600">AI-powered cultural intelligence</p>
        </div>
      </div>

      {/* Cultural Sensitivity Check */}
      <div className={`p-4 rounded-apple-xl ${
        culturalSensitivity?.isAppropriate 
          ? 'bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200' 
          : 'bg-gradient-to-r from-red-50 to-orange-50 border border-red-200'
      }`}>
        <div className="flex items-center space-x-3 mb-2">
          {culturalSensitivity?.isAppropriate ? (
            <CheckCircle className="w-5 h-5 text-green-600" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-red-600" />
          )}
          <span className={`font-medium ${
            culturalSensitivity?.isAppropriate ? 'text-green-900' : 'text-red-900'
          }`}>
            Cultural Sensitivity: {culturalSensitivity?.isAppropriate ? 'Appropriate' : 'Needs Review'}
          </span>
        </div>
        {culturalSensitivity?.suggestions.length > 0 && (
          <div className="space-y-1">
            {culturalSensitivity.suggestions.map((suggestion: string, index: number) => (
              <div key={index} className={`text-sm flex items-start space-x-2 ${
                culturalSensitivity.isAppropriate ? 'text-green-800' : 'text-red-800'
              }`}>
                <Lightbulb className="w-3 h-3 mt-0.5" />
                <span>{suggestion}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Authenticity Score */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-purple-900">Authenticity Score</span>
          </div>
          <div className="text-2xl font-bold text-purple-600">
            {Math.round(analysis.authenticityScore * 100)}%
          </div>
        </div>
        <div className="w-full bg-purple-200 rounded-full h-2 mb-3">
          <div 
            className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full tesla-transition"
            style={{ width: `${analysis.authenticityScore * 100}%` }}
          />
        </div>
        {analysis.improvements.length > 0 && (
          <div className="space-y-1">
            <div className="text-sm font-medium text-purple-900 mb-2">Improvement Suggestions:</div>
            {analysis.improvements.map((improvement: string, index: number) => (
              <div key={index} className="text-sm text-purple-800 flex items-start space-x-2">
                <Star className="w-3 h-3 mt-0.5" />
                <span>{improvement}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cultural Context */}
      {analysis.context && (
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-apple-xl p-4">
          <div className="flex items-center space-x-2 mb-3">
            <MapPin className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-blue-900">Cultural Context Detected</span>
          </div>
          
          <div className="space-y-3">
            <div>
              <div className="text-sm font-medium text-blue-900">Location:</div>
              <div className="text-sm text-blue-800">{analysis.context.location}</div>
            </div>
            
            <div>
              <div className="text-sm font-medium text-blue-900">Cultural Significance:</div>
              <div className="text-sm text-blue-800">{analysis.context.culturalSignificance}</div>
            </div>
            
            {analysis.context.trendMapOverlay && (
              <div>
                <div className="text-sm font-medium text-blue-900 mb-1">TrendMap™ Overlay:</div>
                <div className="space-y-1">
                  <div className="text-sm text-blue-800">
                    Relevance Score: {Math.round(analysis.context.trendMapOverlay.relevanceScore * 100)}%
                  </div>
                  <div className="text-sm text-blue-800">
                    Cultural Position: {analysis.context.trendMapOverlay.culturalNarrativePosition}
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {analysis.context.trendMapOverlay.peerInterestClusters.map((cluster: string, index: number) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs"
                      >
                        {cluster}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Platform Integration Status */}
            <div className="mt-4 pt-3 border-t border-blue-200">
              <div className="text-sm font-medium text-blue-900 mb-2">Platform Integration:</div>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-blue-100 rounded-lg p-2 text-center">
                  <div className="text-xs font-medium text-blue-800">TasteGraph™</div>
                  <div className="text-xs text-blue-700">Signals Active</div>
                </div>
                <div className="bg-blue-100 rounded-lg p-2 text-center">
                  <div className="text-xs font-medium text-blue-800">LOOP™ Memory</div>
                  <div className="text-xs text-blue-700">Metadata Ready</div>
                </div>
                <div className="bg-blue-100 rounded-lg p-2 text-center">
                  <div className="text-xs font-medium text-blue-800">Clone Commerce™</div>
                  <div className="text-xs text-blue-700">Auto-Tagged</div>
                </div>
              </div>
            </div>
            
            {analysis.context.traditions.length > 0 && (
              <div>
                <div className="text-sm font-medium text-blue-900 mb-1">Related Traditions:</div>
                <div className="flex flex-wrap gap-1">
                  {analysis.context.traditions.map((tradition: string, index: number) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs"
                    >
                      {tradition}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {analysis.context.respectfulApproach.length > 0 && (
              <div>
                <div className="text-sm font-medium text-blue-900 mb-1">Respectful Approach:</div>
                <div className="space-y-1">
                  {analysis.context.respectfulApproach.map((approach: string, index: number) => (
                    <div key={index} className="text-sm text-blue-800 flex items-start space-x-2">
                      <CheckCircle className="w-3 h-3 mt-0.5 text-green-500" />
                      <span>{approach}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Cultural Elements */}
      {analysis.elements.length > 0 && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-xl p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Eye className="w-5 h-5 text-green-600" />
            <span className="font-medium text-green-900">Cultural Elements Detected</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.elements.map((element: string, index: number) => (
              <span
                key={index}
                className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
              >
                {element.replace('-', ' ')}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Suggested Attributions */}
      {analysis.attributions.length > 0 && (
        <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-apple-xl p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Users className="w-5 h-5 text-orange-600" />
            <span className="font-medium text-orange-900">Suggested Cultural Attribution</span>
          </div>
          <div className="space-y-2">
            {analysis.attributions.map((attribution: string, index: number) => (
              <div key={index} className="text-sm text-orange-800 flex items-start space-x-2">
                <div className="w-1 h-1 bg-orange-500 rounded-full mt-2"></div>
                <span>{attribution}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-3 pt-4 border-t border-gray-200">
        <button
          onClick={() => setIsVisible(false)}
          className="flex-1 px-4 py-3 text-gray-600 hover:text-gray-800 tesla-transition apple-hover"
        >
          Dismiss
        </button>
        <button
          onClick={handleCreateFromPrompt}
          className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-3 rounded-apple-xl hover:from-purple-700 hover:to-blue-700 tesla-transition font-medium shadow-floating hover:shadow-tesla flex items-center justify-center space-x-2"
        >
          <Camera className="w-4 h-4" />
          <span>Create Optimized POV</span>
        </button>
      </div>
    </div>
  );
};