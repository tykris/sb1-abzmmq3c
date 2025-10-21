import React, { useState, useEffect } from 'react';
import { Brain, Sparkles, Eye, Target, TrendingUp, MapPin, Clock, Palette, Camera, Users, Star, Lightbulb, Globe, Zap } from 'lucide-react';
import { usePOVEngine } from '../hooks/usePOVEngine';
import { POVInspirationGallery } from './POVInspirationGallery';
import { POVDifferentiationAnalyzer } from './POVDifferentiationAnalyzer';

interface POVEngineInterfaceProps {
  purchasedItem: {
    id: string;
    name: string;
    brand: string;
    category: string;
    price: number;
    imageUrl: string;
    culturalOrigin?: string;
    style?: string[];
    colors?: string[];
  };
  isOpen: boolean;
  onClose: () => void;
  onCreatePOV: (promptData: any) => void;
  className?: string;
}

export const POVEngineInterface: React.FC<POVEngineInterfaceProps> = ({
  purchasedItem,
  isOpen,
  onClose,
  onCreatePOV,
  className = ''
}) => {
  const [activeLayer, setActiveLayer] = useState<'prompts' | 'inspiration' | 'differentiation'>('prompts');
  const [povEngineData, setPovEngineData] = useState<any>(null);
  const [selectedPrompt, setSelectedPrompt] = useState<any>(null);
  const [selectedSubfolder, setSelectedSubfolder] = useState<string>('all');

  const {
    generatePOVRecommendations,
    organizeBySubfolders,
    suggestRemixOpportunities,
    isLoading
  } = usePOVEngine();

  useEffect(() => {
    if (isOpen) {
      loadPOVRecommendations();
    }
  }, [isOpen, purchasedItem]);

  const loadPOVRecommendations = async () => {
    try {
      const data = await generatePOVRecommendations(purchasedItem.id, purchasedItem);
      setPovEngineData(data);
    } catch (error) {
      console.error('Failed to load POV recommendations:', error);
    }
  };

  const handlePromptSelect = (prompt: any) => {
    setSelectedPrompt(prompt);
  };

  const handleCreateFromPrompt = () => {
    if (selectedPrompt) {
      onCreatePOV({
        ...selectedPrompt,
        itemData: purchasedItem,
        aiOptimized: true
      });
    }
  };

  const getPromptIcon = (type: string) => {
    switch (type) {
      case 'camera_angle': return Camera;
      case 'context': return MapPin;
      case 'emotional_tone': return Palette;
      case 'cultural_moment': return Globe;
      default: return Sparkles;
    }
  };

  const getSourceColor = (source: string) => {
    switch (source) {
      case 'wardrobe_ai': return 'from-purple-500 to-blue-500';
      case 'trend_map': return 'from-blue-500 to-cyan-500';
      case 'taste_graph': return 'from-green-500 to-emerald-500';
      case 'cultural_intelligence': return 'from-orange-500 to-red-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getSourceLabel = (source: string) => {
    switch (source) {
      case 'wardrobe_ai': return 'Wardrobe AI™';
      case 'trend_map': return 'TrendMap™';
      case 'taste_graph': return 'TasteGraph™';
      case 'cultural_intelligence': return 'Cultural AI';
      default: return 'AI Engine';
    }
  };

  const renderPromptsLayer = () => (
    <div className="space-y-6">
      {/* AI Source Indicators */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {['wardrobe_ai', 'trend_map', 'taste_graph', 'cultural_intelligence'].map((source) => (
          <div key={source} className="text-center p-3 bg-gray-50 rounded-xl">
            <div className={`w-8 h-8 bg-gradient-to-r ${getSourceColor(source)} rounded-full flex items-center justify-center mx-auto mb-2`}>
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div className="text-sm font-medium text-gray-900">{getSourceLabel(source)}</div>
            <div className="text-xs text-gray-600">
              {povEngineData?.contextualPrompts.filter((p: any) => p.source === source).length || 0} prompts
            </div>
          </div>
        ))}
      </div>

      {/* Contextual Prompts */}
      <div className="space-y-4">
        {povEngineData?.contextualPrompts.map((prompt: any) => {
          const IconComponent = getPromptIcon(prompt.type);
          const isSelected = selectedPrompt?.id === prompt.id;
          
          return (
            <button
              key={prompt.id}
              onClick={() => handlePromptSelect(prompt)}
              className={`w-full p-6 rounded-2xl border-2 transition-all text-left hover:shadow-lg ${
                isSelected
                  ? 'border-purple-500 bg-purple-50 shadow-lg'
                  : 'border-gray-200 hover:border-purple-300'
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${getSourceColor(prompt.source)} shadow-floating`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-bold text-gray-900">{prompt.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getSourceColor(prompt.source)} text-white`}>
                        {getSourceLabel(prompt.source)}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-purple-600">
                      {Math.round(prompt.confidence * 100)}% match
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{prompt.description}</p>
                  
                  {/* Metrics Grid */}
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    <div className="text-center">
                      <div className="text-sm font-bold text-purple-600">
                        {Math.round(prompt.metadata.uniquenessScore * 100)}%
                      </div>
                      <div className="text-xs text-gray-600">Uniqueness</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-blue-600">
                        {Math.round(prompt.metadata.trendAlignment * 100)}%
                      </div>
                      <div className="text-xs text-gray-600">Trend Fit</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-green-600">
                        {Math.round(prompt.metadata.culturalResonance * 100)}%
                      </div>
                      <div className="text-xs text-gray-600">Cultural</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-orange-600">
                        {Math.round(prompt.estimatedEngagement * 100)}%
                      </div>
                      <div className="text-xs text-gray-600">Engagement</div>
                    </div>
                  </div>
                  
                  {/* AI Reasoning */}
                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <div className="text-sm font-medium text-gray-700 mb-2">AI Reasoning:</div>
                    <div className="space-y-1">
                      {prompt.reasoning.map((reason: string, index: number) => (
                        <div key={index} className="text-sm text-gray-600 flex items-start space-x-2">
                          <div className="w-1 h-1 bg-gray-400 rounded-full mt-2"></div>
                          <span>{reason}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Differentiation Factor */}
                  <div className="bg-yellow-50 rounded-lg p-3">
                    <div className="flex items-center space-x-2 mb-1">
                      <Target className="w-4 h-4 text-yellow-600" />
                      <span className="text-sm font-medium text-yellow-900">Differentiation Strategy</span>
                    </div>
                    <p className="text-sm text-yellow-800">{prompt.differentiationFactor}</p>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Optimal Timing */}
      {povEngineData?.optimalTiming && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Clock className="w-6 h-6 text-green-600" />
            <h4 className="text-lg font-bold text-green-900">Optimal Timing</h4>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-green-700">Best Time:</div>
              <div className="font-bold text-green-900">
                {povEngineData.optimalTiming.timeOfDay} on {povEngineData.optimalTiming.dayOfWeek}
              </div>
            </div>
            <div>
              <div className="text-sm text-green-700">Engagement Boost:</div>
              <div className="font-bold text-green-900">+{povEngineData.optimalTiming.engagementBoost}%</div>
            </div>
          </div>
          <p className="text-sm text-green-800 mt-2">{povEngineData.optimalTiming.reasoning}</p>
        </div>
      )}
    </div>
  );

  const renderInspirationLayer = () => (
    <POVInspirationGallery
      highlights={povEngineData?.cloneTreeHighlights || []}
      selectedSubfolder={selectedSubfolder}
      onSubfolderChange={setSelectedSubfolder}
      onRemixSuggestion={(highlight) => {
        // Generate remix prompt based on selected highlight
        const remixPrompt = {
          id: `remix_${highlight.id}`,
          title: `Remix: ${highlight.approach}`,
          description: `Take inspiration from ${highlight.creatorName}'s approach but add your personal twist`,
          source: 'remix_inspiration',
          metadata: highlight,
          differentiationFactor: 'Build on proven success but make it authentically yours'
        };
        setSelectedPrompt(remixPrompt);
        setActiveLayer('prompts');
      }}
    />
  );

  const renderDifferentiationLayer = () => (
    <POVDifferentiationAnalyzer
      itemId={purchasedItem.id}
      itemName={purchasedItem.name}
      brand={purchasedItem.brand}
      culturalOrigin={purchasedItem.culturalOrigin}
    />
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <img
              src={purchasedItem.imageUrl}
              alt={purchasedItem.name}
              className="w-16 h-16 rounded-xl object-cover"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">POV Engine</h2>
              <p className="text-gray-600">{purchasedItem.name} by {purchasedItem.brand}</p>
              <div className="text-sm text-purple-600 font-medium">
                AI-powered creative recommendations
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Three-Layer Navigation */}
        <div className="flex border-b border-gray-200">
          {[
            { 
              id: 'prompts', 
              label: 'Contextual AI Prompts', 
              icon: Brain,
              description: 'Wardrobe AI + TrendMap + TasteGraph'
            },
            { 
              id: 'inspiration', 
              label: 'Clone Tree Inspiration', 
              icon: Eye,
              description: 'Curated highlights from other creators'
            },
            { 
              id: 'differentiation', 
              label: 'Differentiation Strategy', 
              icon: Target,
              description: 'Stand out from oversaturated approaches'
            }
          ].map(({ id, label, icon: Icon, description }) => (
            <button
              key={id}
              onClick={() => setActiveLayer(id as typeof activeLayer)}
              className={`flex-1 flex flex-col items-center justify-center py-6 px-4 font-medium transition-colors ${
                activeLayer === id
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-6 h-6 mb-2" />
              <span className="font-semibold">{label}</span>
              <span className="text-xs text-gray-500 mt-1">{description}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6">
          {isLoading ? (
            <div className="text-center py-12">
              <Brain className="w-12 h-12 text-purple-600 mx-auto mb-4 animate-pulse" />
              <p className="text-gray-600">AI analyzing your item for POV opportunities...</p>
              <div className="mt-4 space-y-2">
                <div className="text-sm text-gray-500">• Wardrobe AI™ analyzing item characteristics</div>
                <div className="text-sm text-gray-500">• TrendMap™ checking cultural trends</div>
                <div className="text-sm text-gray-500">• TasteGraph™ personalizing recommendations</div>
              </div>
            </div>
          ) : (
            <>
              {activeLayer === 'prompts' && renderPromptsLayer()}
              {activeLayer === 'inspiration' && renderInspirationLayer()}
              {activeLayer === 'differentiation' && renderDifferentiationLayer()}
            </>
          )}
        </div>

        {/* Selected Prompt Actions */}
        {selectedPrompt && activeLayer === 'prompts' && (
          <div className="border-t border-gray-200 p-6 bg-gradient-to-r from-purple-50 to-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-purple-900">Ready to Create?</h4>
                <p className="text-sm text-purple-700">
                  {selectedPrompt.title} • {Math.round(selectedPrompt.estimatedEngagement * 100)}% estimated engagement
                </p>
                <div className="flex items-center space-x-4 mt-2 text-xs">
                  <span className="text-purple-600">
                    Source: {getSourceLabel(selectedPrompt.source)}
                  </span>
                  <span className="text-green-600">
                    Uniqueness: {Math.round(selectedPrompt.metadata.uniquenessScore * 100)}%
                  </span>
                  <span className="text-blue-600">
                    Cultural Fit: {Math.round(selectedPrompt.metadata.culturalResonance * 100)}%
                  </span>
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setSelectedPrompt(null)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Choose Different
                </button>
                <button
                  onClick={handleCreateFromPrompt}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-2 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium flex items-center space-x-2"
                >
                  <Camera className="w-4 h-4" />
                  <span>Create This POV</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};