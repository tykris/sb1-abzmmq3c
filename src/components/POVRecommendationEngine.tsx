import React, { useState, useEffect } from 'react';
import { Camera, Sparkles, TrendingUp, Eye, MapPin, Palette, Clock, Users, Star, Play, Lightbulb, Target, Globe, Zap } from 'lucide-react';
import { useInteractionTracker } from '../hooks/useInteractionTracker';
import { useAppContext } from '../context/AppContext';

interface POVRecommendation {
  id: string;
  type: 'angle' | 'mood' | 'location' | 'prop' | 'timing' | 'cultural_context';
  title: string;
  description: string;
  confidence: number;
  uniquenessScore: number;
  trendAlignment: number;
  culturalResonance: number;
  estimatedEngagement: number;
  difficulty: 'easy' | 'medium' | 'advanced';
  props?: string[];
  locations?: string[];
  timeOfDay?: string[];
  culturalElements?: string[];
  inspirationImages?: string[];
  differentiationFactor: string;
}

interface ExistingPOVExample {
  id: string;
  creatorName: string;
  creatorAvatar: string;
  thumbnailUrl: string;
  views: number;
  likes: number;
  approach: string;
  location: string;
  mood: string;
  uniqueElements: string[];
  culturalContext?: string;
}

interface POVRecommendationEngineProps {
  purchasedItem: {
    id: string;
    name: string;
    brand: string;
    category: string;
    price: number;
    imageUrl: string;
    style: string[];
    colors: string[];
    culturalOrigin?: string;
  };
  isOpen: boolean;
  onClose: () => void;
  onCreatePOV: (recommendation: POVRecommendation) => void;
  className?: string;
}

export const POVRecommendationEngine: React.FC<POVRecommendationEngineProps> = ({
  purchasedItem,
  isOpen,
  onClose,
  onCreatePOV,
  className = ''
}) => {
  const [recommendations, setRecommendations] = useState<POVRecommendation[]>([]);
  const [existingPOVs, setExistingPOVs] = useState<ExistingPOVExample[]>([]);
  const [activeTab, setActiveTab] = useState<'recommendations' | 'inspiration' | 'differentiation'>('recommendations');
  const [isGenerating, setIsGenerating] = useState(true);
  const [selectedRecommendation, setSelectedRecommendation] = useState<POVRecommendation | null>(null);

  const { trackInteraction } = useInteractionTracker();
  const { state, addCultureTokens } = useAppContext();

  useEffect(() => {
    if (isOpen) {
      generatePOVRecommendations();
      loadExistingPOVs();
    }
  }, [isOpen, purchasedItem]);

  const generatePOVRecommendations = async () => {
    setIsGenerating(true);
    
    // Simulate AI analysis of purchased item
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockRecommendations: POVRecommendation[] = [
      {
        id: 'rec_1',
        type: 'angle',
        title: 'Mirror Reflection POV',
        description: `Film yourself trying on the ${purchasedItem.name} using a vintage mirror. Show the anticipation and reveal moment.`,
        confidence: 0.92,
        uniquenessScore: 0.87,
        trendAlignment: 0.78,
        culturalResonance: 0.85,
        estimatedEngagement: 0.89,
        difficulty: 'easy',
        props: ['vintage mirror', 'soft lighting', 'neutral background'],
        locations: ['bedroom', 'dressing room', 'boutique'],
        timeOfDay: ['golden hour', 'soft morning light'],
        culturalElements: ['anticipation ritual', 'self-appreciation moment'],
        inspirationImages: [
          'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
          'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg'
        ],
        differentiationFactor: 'Most POVs show the final look - show the emotional journey of trying it on'
      },
      {
        id: 'rec_2',
        type: 'cultural_context',
        title: 'Heritage Story POV',
        description: `Connect the ${purchasedItem.name} to its ${purchasedItem.culturalOrigin || 'Italian'} heritage. Show respect for the craftsmanship tradition.`,
        confidence: 0.94,
        uniquenessScore: 0.91,
        trendAlignment: 0.82,
        culturalResonance: 0.96,
        estimatedEngagement: 0.93,
        difficulty: 'medium',
        props: ['artisan tools', 'traditional materials', 'heritage books'],
        locations: ['atelier', 'cultural museum', 'heritage district'],
        timeOfDay: ['natural daylight', 'workshop lighting'],
        culturalElements: ['craftsmanship appreciation', 'cultural storytelling', 'tradition meets modern'],
        inspirationImages: [
          'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg'
        ],
        differentiationFactor: 'Others focus on fashion - you focus on cultural appreciation and heritage'
      },
      {
        id: 'rec_3',
        type: 'location',
        title: 'Unexpected Urban POV',
        description: `Take the ${purchasedItem.name} to an unexpected urban location. Create contrast between luxury and street authenticity.`,
        confidence: 0.88,
        uniquenessScore: 0.94,
        trendAlignment: 0.85,
        culturalResonance: 0.79,
        estimatedEngagement: 0.91,
        difficulty: 'medium',
        props: ['urban elements', 'street art backdrop', 'natural lighting'],
        locations: ['rooftop', 'industrial district', 'local market', 'cultural quarter'],
        timeOfDay: ['blue hour', 'golden hour', 'urban twilight'],
        culturalElements: ['luxury meets street', 'cultural juxtaposition', 'authentic urban life'],
        inspirationImages: [
          'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg'
        ],
        differentiationFactor: 'Everyone films in luxury settings - show authentic urban cultural moments'
      },
      {
        id: 'rec_4',
        type: 'mood',
        title: 'Confidence Transformation POV',
        description: `Document how wearing the ${purchasedItem.name} changes your energy and confidence. Show the before/during/after emotional journey.`,
        confidence: 0.86,
        uniquenessScore: 0.89,
        trendAlignment: 0.91,
        culturalResonance: 0.83,
        estimatedEngagement: 0.94,
        difficulty: 'easy',
        props: ['natural lighting', 'personal space', 'authentic reactions'],
        locations: ['personal space', 'meaningful location', 'confidence-building environment'],
        timeOfDay: ['natural light', 'comfortable timing'],
        culturalElements: ['personal empowerment', 'authentic emotion', 'confidence building'],
        inspirationImages: [
          'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
        ],
        differentiationFactor: 'Focus on emotional transformation rather than just the outfit reveal'
      },
      {
        id: 'rec_5',
        type: 'timing',
        title: 'Cultural Moment Integration',
        description: `Wear the ${purchasedItem.name} during a meaningful cultural moment or celebration. Show how fashion connects to life experiences.`,
        confidence: 0.91,
        uniquenessScore: 0.93,
        trendAlignment: 0.87,
        culturalResonance: 0.97,
        estimatedEngagement: 0.96,
        difficulty: 'advanced',
        props: ['cultural elements', 'celebration items', 'traditional elements'],
        locations: ['cultural venue', 'celebration space', 'meaningful location'],
        timeOfDay: ['event timing', 'cultural significance timing'],
        culturalElements: ['cultural celebration', 'tradition meets modern', 'meaningful moments'],
        inspirationImages: [
          'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg'
        ],
        differentiationFactor: 'Connect fashion to meaningful cultural experiences rather than just styling'
      }
    ];

    setRecommendations(mockRecommendations);
    setIsGenerating(false);
  };

  const loadExistingPOVs = async () => {
    // Simulate loading existing POVs for this item
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockExistingPOVs: ExistingPOVExample[] = [
      {
        id: 'existing_1',
        creatorName: 'Fashion Influencer',
        creatorAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        views: 45600,
        likes: 2340,
        approach: 'Luxury Store Try-On',
        location: 'Prada Boutique',
        mood: 'Aspirational',
        uniqueElements: ['Store ambiance', 'Sales associate interaction', 'Luxury packaging'],
        culturalContext: 'Italian luxury retail experience'
      },
      {
        id: 'existing_2',
        creatorName: 'Street Style Creator',
        creatorAvatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
        views: 23100,
        likes: 1890,
        approach: 'Casual Styling',
        location: 'Coffee Shop',
        mood: 'Relaxed',
        uniqueElements: ['Casual setting', 'Everyday styling', 'Accessible approach'],
        culturalContext: 'Modern urban lifestyle'
      },
      {
        id: 'existing_3',
        creatorName: 'Cultural Creator',
        creatorAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
        views: 18700,
        likes: 1560,
        approach: 'Cultural Event Styling',
        location: 'Art Gallery Opening',
        mood: 'Sophisticated',
        uniqueElements: ['Art backdrop', 'Cultural context', 'Intellectual setting'],
        culturalContext: 'Contemporary art and fashion intersection'
      }
    ];

    setExistingPOVs(mockExistingPOVs);
  };

  const handleSelectRecommendation = (recommendation: POVRecommendation) => {
    setSelectedRecommendation(recommendation);
    
    // Track recommendation selection
    trackInteraction('pov_recommendation_select', 'folder', 'save', {
      recommendationType: recommendation.type,
      confidence: recommendation.confidence,
      uniquenessScore: recommendation.uniquenessScore,
      itemId: purchasedItem.id
    });
  };

  const handleCreateFromRecommendation = () => {
    if (selectedRecommendation) {
      onCreatePOV(selectedRecommendation);
      addCultureTokens(25); // Reward for using AI recommendations
      
      trackInteraction('pov_create_from_ai', 'folder', 'save', {
        recommendationId: selectedRecommendation.id,
        recommendationType: selectedRecommendation.type,
        itemId: purchasedItem.id
      });
    }
  };

  const getDifficultyColor = (difficulty: POVRecommendation['difficulty']) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'advanced': return 'bg-red-100 text-red-700';
    }
  };

  const getTypeIcon = (type: POVRecommendation['type']) => {
    switch (type) {
      case 'angle': return Camera;
      case 'mood': return Heart;
      case 'location': return MapPin;
      case 'prop': return Star;
      case 'timing': return Clock;
      case 'cultural_context': return Globe;
      default: return Sparkles;
    }
  };

  const renderRecommendationsTab = () => (
    <div className="space-y-4">
      {isGenerating ? (
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-32 bg-gray-200 rounded-xl"></div>
            </div>
          ))}
        </div>
      ) : (
        recommendations.map((rec) => {
          const IconComponent = getTypeIcon(rec.type);
          const isSelected = selectedRecommendation?.id === rec.id;
          
          return (
            <button
              key={rec.id}
              onClick={() => handleSelectRecommendation(rec)}
              className={`w-full p-6 rounded-2xl border-2 transition-all text-left hover:shadow-lg ${
                isSelected
                  ? 'border-purple-500 bg-purple-50 shadow-lg'
                  : 'border-gray-200 hover:border-purple-300'
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-xl ${
                  isSelected ? 'bg-purple-100' : 'bg-gray-100'
                }`}>
                  <IconComponent className={`w-6 h-6 ${
                    isSelected ? 'text-purple-600' : 'text-gray-600'
                  }`} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{rec.title}</h3>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(rec.difficulty)}`}>
                        {rec.difficulty}
                      </span>
                      <div className="text-sm font-medium text-purple-600">
                        {Math.round(rec.confidence * 100)}% match
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{rec.description}</p>
                  
                  {/* Metrics Grid */}
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    <div className="text-center">
                      <div className="text-sm font-bold text-purple-600">
                        {Math.round(rec.uniquenessScore * 100)}%
                      </div>
                      <div className="text-xs text-gray-600">Uniqueness</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-blue-600">
                        {Math.round(rec.trendAlignment * 100)}%
                      </div>
                      <div className="text-xs text-gray-600">Trend Fit</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-green-600">
                        {Math.round(rec.culturalResonance * 100)}%
                      </div>
                      <div className="text-xs text-gray-600">Cultural</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-orange-600">
                        {Math.round(rec.estimatedEngagement * 100)}%
                      </div>
                      <div className="text-xs text-gray-600">Engagement</div>
                    </div>
                  </div>
                  
                  {/* Differentiation Factor */}
                  <div className="bg-yellow-50 rounded-lg p-3 mb-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <Target className="w-4 h-4 text-yellow-600" />
                      <span className="text-sm font-medium text-yellow-900">Differentiation Strategy</span>
                    </div>
                    <p className="text-sm text-yellow-800">{rec.differentiationFactor}</p>
                  </div>
                  
                  {/* Quick Details */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {rec.props && (
                      <div>
                        <span className="font-medium text-gray-700">Props:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {rec.props.slice(0, 2).map((prop, index) => (
                            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                              {prop}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {rec.locations && (
                      <div>
                        <span className="font-medium text-gray-700">Locations:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {rec.locations.slice(0, 2).map((location, index) => (
                            <span key={index} className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                              {location}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </button>
          );
        })
      )}
    </div>
  );

  const renderInspirationTab = () => (
    <div className="space-y-4">
      <div className="bg-blue-50 rounded-xl p-4 mb-6">
        <h3 className="font-semibold text-blue-900 mb-2">What Others Have Created</h3>
        <p className="text-sm text-blue-800">
          See how other creators have styled the {purchasedItem.name} - get inspired but make it your own!
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {existingPOVs.map((pov) => (
          <div key={pov.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-200">
            <div className="relative h-32">
              <img
                src={pov.thumbnailUrl}
                alt={pov.approach}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <div className="text-white text-sm font-medium">{pov.approach}</div>
                <div className="text-white/80 text-xs">{pov.location}</div>
              </div>
              <div className="absolute top-2 right-2 bg-black/60 text-white px-2 py-1 rounded-full text-xs">
                {pov.views > 1000 ? `${(pov.views / 1000).toFixed(1)}K` : pov.views} views
              </div>
            </div>
            
            <div className="p-4">
              <div className="flex items-center space-x-3 mb-3">
                <img
                  src={pov.creatorAvatar}
                  alt={pov.creatorName}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium text-gray-900">{pov.creatorName}</div>
                  <div className="text-sm text-gray-600 capitalize">{pov.mood} mood</div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-3">
                {pov.uniqueElements.slice(0, 2).map((element, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                  >
                    {element}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{pov.views.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Heart className="w-3 h-3" />
                    <span>{pov.likes.toLocaleString()}</span>
                  </div>
                </div>
                <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                  View POV →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDifferentiationTab = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Make Your POV Stand Out</h3>
        <p className="text-gray-700 mb-4">
          Based on analysis of existing content with the {purchasedItem.name}, here's how to create something unique:
        </p>
        
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5 text-red-600" />
              <span className="font-semibold text-red-900">Oversaturated Approaches</span>
            </div>
            <div className="space-y-2 text-sm text-red-800">
              <div>• 67% of POVs filmed in luxury store settings</div>
              <div>• 45% focus only on the final styled look</div>
              <div>• 38% use standard "outfit reveal" format</div>
              <div>• 29% filmed in bedroom/dressing room only</div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Lightbulb className="w-5 h-5 text-green-600" />
              <span className="font-semibold text-green-900">Unique Opportunities</span>
            </div>
            <div className="space-y-2 text-sm text-green-800">
              <div>• Show the emotional journey of wearing it</div>
              <div>• Connect to cultural heritage and craftsmanship</div>
              <div>• Film in unexpected but meaningful locations</div>
              <div>• Focus on how it makes you feel, not just how it looks</div>
              <div>• Include cultural context and appreciation</div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="w-5 h-5 text-purple-600" />
              <span className="font-semibold text-purple-900">AI Trend Prediction</span>
            </div>
            <div className="space-y-2 text-sm text-purple-800">
              <div>• Cultural storytelling POVs trending +89%</div>
              <div>• Emotional transformation content +67% engagement</div>
              <div>• Heritage appreciation POVs +78% cultural resonance</div>
              <div>• Authentic location POVs +56% uniqueness score</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <img
              src={purchasedItem.imageUrl}
              alt={purchasedItem.name}
              className="w-16 h-16 rounded-xl object-cover"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">AI POV Recommendations</h2>
              <p className="text-gray-600">{purchasedItem.name} by {purchasedItem.brand}</p>
              <div className="text-sm text-purple-600 font-medium">
                Create unique content that stands out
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

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200">
          {[
            { id: 'recommendations', label: 'AI Recommendations', icon: Sparkles },
            { id: 'inspiration', label: 'Inspiration Gallery', icon: Eye },
            { id: 'differentiation', label: 'Stand Out Strategy', icon: Target }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as typeof activeTab)}
              className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 font-medium transition-colors ${
                activeTab === id
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'recommendations' && renderRecommendationsTab()}
          {activeTab === 'inspiration' && renderInspirationTab()}
          {activeTab === 'differentiation' && renderDifferentiationTab()}
        </div>

        {/* Selected Recommendation Actions */}
        {selectedRecommendation && (
          <div className="border-t border-gray-200 p-6 bg-gradient-to-r from-purple-50 to-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-purple-900">Ready to Create?</h4>
                <p className="text-sm text-purple-700">
                  {selectedRecommendation.title} • {Math.round(selectedRecommendation.estimatedEngagement * 100)}% estimated engagement
                </p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setSelectedRecommendation(null)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Choose Different
                </button>
                <button
                  onClick={handleCreateFromRecommendation}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-2 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium flex items-center space-x-2"
                >
                  <Camera className="w-4 h-4" />
                  <span>Create This POV (+25 tokens)</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};