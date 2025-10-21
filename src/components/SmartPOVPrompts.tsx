import React, { useState, useEffect } from 'react';
import { Zap, Camera, Sparkles, MapPin, Clock, Target, Eye, Lightbulb, TrendingUp } from 'lucide-react';
import { usePOVIntelligence } from '../hooks/usePOVIntelligence';

interface SmartPOVPromptsProps {
  onCreatePOV: (suggestion: any) => void;
  className?: string;
}

export const SmartPOVPrompts: React.FC<SmartPOVPromptsProps> = ({ 
  onCreatePOV, 
  className = '' 
}) => {
  const [currentPrompt, setCurrentPrompt] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  const {
    povSuggestions,
    suggestOptimalTiming,
    analyzePOVContext,
    predictPOVPerformance,
    extractTasteGraphSignals,
    generateLOOPMemoryMetadata,
    prepareCloneCommerce
  } = usePOVIntelligence();

  useEffect(() => {
    // Show smart prompts when AI detects good POV opportunities
    const outfitSuggestions = povSuggestions.filter(s => s.type === 'outfit_moment');
    if (outfitSuggestions.length > 0) {
      setCurrentPrompt(outfitSuggestions[0]);
      setIsVisible(true);
    }
  }, [povSuggestions]);

  const handleCreateFromPrompt = async () => {
    if (!currentPrompt) return;

    // Extract TasteGraph™ signals and prepare platform integrations
    const tasteSignals = await extractTasteGraphSignals();
    const loopMetadata = await generateLOOPMemoryMetadata(currentPrompt);
    const cloneCommerce = await prepareCloneCommerce(currentPrompt);

    // Analyze context and optimize
    const context = await analyzePOVContext(
      currentPrompt.metadata?.location,
      currentPrompt.metadata?.event
    );
    
    const timing = await suggestOptimalTiming(
      'authentic_experience',
      currentPrompt.metadata?.culturalSignificance
    );

    const povData = {
      title: currentPrompt.title.replace('Your ', 'POV: You\'re wearing your '),
      description: currentPrompt.description,
      povType: 'authentic_experience',
      culturalContext: context,
      suggestedTiming: timing,
      aiOptimized: true,
      confidence: currentPrompt.confidence,
      tasteGraphSignals: tasteSignals,
      loopMemoryMetadata: loopMetadata,
      cloneCommerceData: cloneCommerce
    };

    onCreatePOV(povData);
    setIsVisible(false);
  };

  if (!isVisible || !currentPrompt) return null;

  return (
    <div className={`fixed bottom-40 left-4 right-4 z-40 ${className}`}>
      <div className="max-w-md mx-auto">
        <div className="glass-card p-6 shadow-premium border border-purple-200/50 animate-slide-up">
          {/* Header */}
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-apple-2xl flex items-center justify-center shadow-floating premium-float">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-headline text-lg text-gray-900">Smart POV Suggestion</h3>
              <p className="text-sm text-purple-600">AI detected a perfect moment</p>
            </div>
          </div>

          {/* Suggestion Content */}
          <div className="mb-4">
            <h4 className="font-medium text-gray-900 mb-2">{currentPrompt.title}</h4>
            <p className="text-sm text-gray-600 mb-3">{currentPrompt.description}</p>
            
            {/* Confidence & Boost */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Eye className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-green-600">
                  TasteGraph™: +{currentPrompt.metadata?.engagementBoost || 0}% boost
                </span>
              </div>
              {currentPrompt.metadata?.engagementBoost && (
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-purple-500" />
                  <span className="text-sm font-medium text-purple-600">
                    +{currentPrompt.metadata.engagementBoost}% engagement
                  </span>
                </div>
              )}
              {currentPrompt.metadata?.tasteGraphSignals && (
                <div className="flex items-center space-x-2">
                  <Target className="w-4 h-4 text-purple-500" />
                  <span className="text-sm font-medium text-purple-600">
                    TasteGraph™: {currentPrompt.metadata.tasteGraphSignals.activeStyleNodes?.length || 0} active nodes
                  </span>
                </div>
              )}
              {currentPrompt.metadata?.cloneCommerceReady && (
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-600">
                    Clone Commerce™: Ready for instant monetization
                  </span>
                </div>
              )}
            </div>

            {/* Quick Preview */}
            {currentPrompt.metadata?.outfit && (
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-xl p-3">
                <div className="text-sm font-medium text-purple-900 mb-1">Detected Outfit Elements:</div>
                <div className="flex flex-wrap gap-1">
                  {currentPrompt.metadata.outfit.map((item: any, index: number) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs"
                    >
                      {String(item)}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {currentPrompt.metadata?.loopMemoryScore && (
              <div className="flex items-center space-x-2">
                <Eye className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium text-blue-600">
                  LOOP™: {currentPrompt.metadata.loopMemoryScore} memory score
                </span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <button
              onClick={() => setIsVisible(false)}
              className="flex-1 px-4 py-3 text-gray-600 hover:text-gray-800 tesla-transition apple-hover"
            >
              Maybe Later
            </button>
            <button
              onClick={handleCreateFromPrompt}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-3 rounded-apple-xl hover:from-purple-700 hover:to-blue-700 tesla-transition font-medium shadow-floating hover:shadow-tesla flex items-center justify-center space-x-2"
            >
              <Camera className="w-4 h-4" />
              <span>Create POV</span>
            </button>
          </div>

          {/* Platform Integration Status */}
          <div className="mt-4 pt-3 border-t border-gray-200">
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="text-center">
                <div className="w-2 h-2 bg-purple-500 rounded-full mx-auto mb-1"></div>
                <div className="text-purple-600 font-medium">TasteGraph™</div>
                <div className="text-gray-500">Active</div>
              </div>
              <div className="text-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mx-auto mb-1"></div>
                <div className="text-blue-600 font-medium">LOOP™ Memory</div>
                <div className="text-gray-500">Ready</div>
              </div>
              <div className="text-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mb-1"></div>
                <div className="text-green-600 font-medium">Clone Commerce™</div>
                <div className="text-gray-500">Tagged</div>
              </div>
            </div>
          </div>

          {/* Expiration Timer */}
          {currentPrompt.expiresAt && (
            <div className="mt-3 text-center">
              <div className="text-xs text-gray-500">
                Suggestion expires in {Math.floor((currentPrompt.expiresAt.getTime() - Date.now()) / (1000 * 60))} minutes
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};