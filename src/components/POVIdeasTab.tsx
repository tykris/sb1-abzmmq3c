import React, { useState, useEffect } from 'react';
import { Sparkles, Eye, Camera, TrendingUp, Star, ChevronLeft, ChevronRight, X, Play, Lightbulb, Target, Users, Zap, DollarSign, Crown, Globe } from 'lucide-react';
import { useInteractionTracker } from '../hooks/useInteractionTracker';
import { useAppContext } from '../context/AppContext';

interface POVConcept {
  id: string;
  title: string;
  description: string;
  visualMockup: string;
  textPrompt: string;
  emoji: string;
  difficulty: 'easy' | 'medium' | 'advanced';
  uniquenessScore: number;
  estimatedEngagement: number;
  props: string[];
  lighting: string;
  location: string;
  mood: string;
  differentiationFactor: string;
}

interface CommunityHighlight {
  id: string;
  creatorName: string;
  creatorAvatar: string;
  thumbnailUrl: string;
  approach: string;
  views: number;
  cloneCount: number;
  uniquenessScore: number;
  tags: string[];
}

interface DifferentiationInsight {
  type: 'underdone' | 'oversaturated' | 'trending';
  percentage: number;
  opportunity: string;
  badge: string;
  recommendation: string;
}

interface POVIdeasTabProps {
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
  onCreatePOV: (povData: any) => void;
}

export const POVIdeasTab: React.FC<POVIdeasTabProps> = ({
  purchasedItem,
  isOpen,
  onClose,
  onCreatePOV
}) => {
  const [activeSection, setActiveSection] = useState<'generator' | 'community' | 'differentiate'>('generator');
  const [currentConceptIndex, setCurrentConceptIndex] = useState(0);
  const [povConcepts, setPovConcepts] = useState<POVConcept[]>([]);
  const [communityHighlights, setCommunityHighlights] = useState<CommunityHighlight[]>([]);
  const [differentiationInsights, setDifferentiationInsights] = useState<DifferentiationInsight[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const { trackInteraction } = useInteractionTracker();
  const { addCultureTokens } = useAppContext();

  useEffect(() => {
    if (isOpen) {
      loadPOVIdeas();
    }
  }, [isOpen, purchasedItem]);

  const loadPOVIdeas = async () => {
    setIsLoading(true);
    
    // Simulate AI generation of POV concepts
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockConcepts: POVConcept[] = [
      {
        id: 'concept_1',
        title: 'Mirror POV',
        description: 'Cinematic slow pan with neon lighting',
        visualMockup: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        textPrompt: 'POV: You\'re getting ready for the night in your neon-lit apartment. The red dress catches the light perfectly as you do a slow reveal in the mirror.',
        emoji: '🔥',
        difficulty: 'easy',
        uniquenessScore: 0.78,
        estimatedEngagement: 0.85,
        props: ['vintage mirror', 'neon lighting', 'urban backdrop'],
        lighting: 'neon/artificial',
        location: 'apartment/personal space',
        mood: 'confident',
        differentiationFactor: 'Most mirror POVs use natural light - neon creates dramatic contrast'
      },
      {
        id: 'concept_2',
        title: 'Rooftop POV',
        description: 'Sunset golden hour with champagne glass',
        visualMockup: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
        textPrompt: 'POV: You\'re at a rooftop dinner party as the sun sets over the city. The red dress flows in the evening breeze as you raise your champagne glass.',
        emoji: '🌅',
        difficulty: 'medium',
        uniquenessScore: 0.82,
        estimatedEngagement: 0.91,
        props: ['champagne glass', 'city skyline', 'evening breeze'],
        lighting: 'golden hour',
        location: 'rooftop/elevated space',
        mood: 'sophisticated',
        differentiationFactor: 'Combines luxury fashion with authentic social moment'
      },
      {
        id: 'concept_3',
        title: 'Club POV',
        description: '360 spin in red club lighting',
        visualMockup: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
        textPrompt: 'POV: You\'re on the dance floor and the beat drops. You do a slow 360 spin as the red club lights match your dress perfectly.',
        emoji: '💃',
        difficulty: 'medium',
        uniquenessScore: 0.89,
        estimatedEngagement: 0.94,
        props: ['club lighting', 'dance floor', 'music beat'],
        lighting: 'red/club lighting',
        location: 'nightclub/party venue',
        mood: 'energetic',
        differentiationFactor: 'Captures the energy and movement - most POVs are static'
      },
      {
        id: 'concept_4',
        title: 'Natural Daylight POV',
        description: 'Soft natural lighting in minimalist space',
        visualMockup: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        textPrompt: 'POV: You\'re in your minimalist apartment with floor-to-ceiling windows. Natural daylight makes the red dress glow as you move through the space.',
        emoji: '☀️',
        difficulty: 'easy',
        uniquenessScore: 0.95,
        estimatedEngagement: 0.88,
        props: ['natural light', 'minimalist space', 'large windows'],
        lighting: 'natural daylight',
        location: 'minimalist apartment',
        mood: 'serene',
        differentiationFactor: 'Only 2% use natural daylight - huge opportunity to stand out'
      },
      {
        id: 'concept_5',
        title: 'Cultural Heritage POV',
        description: 'Italian craftsmanship appreciation',
        visualMockup: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
        textPrompt: 'POV: You\'re visiting the Prada atelier in Milan. You appreciate the Italian craftsmanship that went into creating this dress.',
        emoji: '🇮🇹',
        difficulty: 'advanced',
        uniquenessScore: 0.97,
        estimatedEngagement: 0.96,
        props: ['artisan tools', 'fabric samples', 'heritage books'],
        lighting: 'workshop lighting',
        location: 'atelier/workshop',
        mood: 'appreciative',
        differentiationFactor: 'Connects fashion to cultural heritage - highly educational and respectful'
      }
    ];

    const mockCommunityHighlights: CommunityHighlight[] = [
      {
        id: 'highlight_1',
        creatorName: 'Sofia Milano',
        creatorAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        approach: 'Luxury Store Try-On',
        views: 45600,
        cloneCount: 156,
        uniquenessScore: 0.45,
        tags: ['luxury', 'boutique', 'prada']
      },
      {
        id: 'highlight_2',
        creatorName: 'Street Style Maven',
        creatorAvatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
        approach: 'Urban Street Contrast',
        views: 23100,
        cloneCount: 89,
        uniquenessScore: 0.91,
        tags: ['street', 'urban', 'contrast']
      },
      {
        id: 'highlight_3',
        creatorName: 'Cultural Curator',
        creatorAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
        approach: 'Heritage Appreciation',
        views: 31200,
        cloneCount: 134,
        uniquenessScore: 0.95,
        tags: ['heritage', 'cultural', 'appreciation']
      }
    ];

    const mockDifferentiationInsights: DifferentiationInsight[] = [
      {
        type: 'underdone',
        percentage: 2,
        opportunity: 'Natural daylight settings',
        badge: '🚀 Underdone POV',
        recommendation: 'Only 2% used natural daylight. Try this to stand out.'
      },
      {
        type: 'oversaturated',
        percentage: 67,
        opportunity: 'Luxury store settings',
        badge: '⚠️ Oversaturated',
        recommendation: '67% filmed in luxury stores. Avoid this approach.'
      },
      {
        type: 'trending',
        percentage: 89,
        opportunity: 'Cultural storytelling',
        badge: '📈 Trending',
        recommendation: 'Cultural context POVs growing +89%. Perfect timing.'
      }
    ];

    setPovConcepts(mockConcepts);
    setCommunityHighlights(mockCommunityHighlights);
    setDifferentiationInsights(mockDifferentiationInsights);
    setIsLoading(false);
  };

  const handleConceptSelect = (concept: POVConcept) => {
    onCreatePOV({
      ...concept,
      itemData: purchasedItem,
      aiGenerated: true,
      source: 'pov_ideas_tab'
    });
    
    // Track POV concept selection
    trackInteraction('pov_concept_select', 'folder', 'save', {
      conceptId: concept.id,
      conceptTitle: concept.title,
      itemId: purchasedItem.id,
      uniquenessScore: concept.uniquenessScore
    });
    
    // Award tokens for using AI suggestions
    addCultureTokens(15);
  };

  const handleSwipeNext = () => {
    if (currentConceptIndex < povConcepts.length - 1) {
      setCurrentConceptIndex(prev => prev + 1);
    }
  };

  const handleSwipePrev = () => {
    if (currentConceptIndex > 0) {
      setCurrentConceptIndex(prev => prev - 1);
    }
  };

  const renderPOVGenerator = () => {
    if (isLoading) {
      return (
        <div className="text-center py-12">
          <Sparkles className="w-12 h-12 text-purple-600 mx-auto mb-4 animate-spin" />
          <p className="text-gray-600">AI generating POV concepts for your {purchasedItem.name}...</p>
        </div>
      );
    }

    const currentConcept = povConcepts[currentConceptIndex];
    if (!currentConcept) return null;

    return (
      <div className="space-y-6">
        {/* Swipeable POV Concept Card */}
        <div className="relative">
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
            {/* Visual Mockup */}
            <div className="relative h-64">
              <img
                src={currentConcept.visualMockup}
                alt={currentConcept.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              
              {/* Concept Badge */}
              <div className="absolute top-4 left-4">
                <div className="bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full flex items-center space-x-2">
                  <span className="text-lg">{currentConcept.emoji}</span>
                  <span className="font-bold">{currentConcept.title}</span>
                </div>
              </div>
              
              {/* Uniqueness Score */}
              <div className="absolute top-4 right-4">
                <div className="bg-purple-500 text-white px-3 py-2 rounded-full flex items-center space-x-1">
                  <Star className="w-4 h-4" />
                  <span className="font-bold">{Math.round(currentConcept.uniquenessScore * 100)}%</span>
                </div>
              </div>
              
              {/* Navigation Arrows */}
              <button
                onClick={handleSwipePrev}
                disabled={currentConceptIndex === 0}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={handleSwipeNext}
                disabled={currentConceptIndex === povConcepts.length - 1}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              
              {/* Concept Description */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-black/60 backdrop-blur-sm text-white p-4 rounded-xl">
                  <h3 className="font-bold text-lg mb-2">{currentConcept.description}</h3>
                  <p className="text-sm text-white/90">{currentConcept.textPrompt}</p>
                </div>
              </div>
            </div>

            {/* Concept Details */}
            <div className="p-6">
              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-600">
                    {Math.round(currentConcept.uniquenessScore * 100)}%
                  </div>
                  <div className="text-sm text-gray-600">Uniqueness</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">
                    {Math.round(currentConcept.estimatedEngagement * 100)}%
                  </div>
                  <div className="text-sm text-gray-600">Est. Engagement</div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-bold ${
                    currentConcept.difficulty === 'easy' ? 'text-green-600' :
                    currentConcept.difficulty === 'medium' ? 'text-yellow-600' :
                    'text-red-600'
                  }`}>
                    {currentConcept.difficulty}
                  </div>
                  <div className="text-sm text-gray-600">Difficulty</div>
                </div>
              </div>

              {/* Setup Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3">
                  <Camera className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700">Location: {currentConcept.location}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Eye className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700">Lighting: {currentConcept.lighting}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Sparkles className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700">Mood: {currentConcept.mood}</span>
                </div>
              </div>

              {/* Props Needed */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-2">Props Needed:</h4>
                <div className="flex flex-wrap gap-2">
                  {currentConcept.props.map((prop, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                    >
                      {prop}
                    </span>
                  ))}
                </div>
              </div>

              {/* Differentiation Factor */}
              <div className="bg-yellow-50 rounded-xl p-4 mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  <Target className="w-4 h-4 text-yellow-600" />
                  <span className="font-semibold text-yellow-900">Why This Stands Out</span>
                </div>
                <p className="text-sm text-yellow-800">{currentConcept.differentiationFactor}</p>
              </div>

              {/* Create POV Button */}
              <button
                onClick={() => handleConceptSelect(currentConcept)}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-bold flex items-center justify-center space-x-2"
              >
                <Camera className="w-5 h-5" />
                <span>Create This POV (+15 tokens)</span>
              </button>
              
              {/* Monetization Preview */}
              <div className="mt-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3 border border-green-200">
                <div className="flex items-center space-x-2 mb-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-900">Monetization Preview</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="text-center">
                    <div className="font-bold text-green-600">$45-890</div>
                    <div className="text-green-700">Brand Sponsor</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-blue-600">5-15%</div>
                    <div className="text-blue-700">Clone Royalties</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-purple-600">$9.99</div>
                    <div className="text-purple-700">Premium Pack</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Concept Counter */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full">
            <span className="text-sm font-medium">
              {currentConceptIndex + 1} of {povConcepts.length}
            </span>
          </div>
        </div>
      </div>
    );
  };

  const renderCommunityInspiration = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Community Inspiration</h3>
        <p className="text-gray-600">See how others styled the {purchasedItem.name}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {communityHighlights.map((highlight) => (
          <div key={highlight.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-200">
            <div className="relative h-48">
              <img
                src={highlight.thumbnailUrl}
                alt={highlight.approach}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              
              {/* Performance Metrics */}
              <div className="absolute top-3 right-3 space-y-1">
                <div className="bg-black/60 text-white px-2 py-1 rounded-full text-xs">
                  {highlight.views > 1000 ? `${(highlight.views / 1000).toFixed(1)}K` : highlight.views} views
                </div>
                <div className={`text-white px-2 py-1 rounded-full text-xs ${
                  highlight.uniquenessScore > 0.8 ? 'bg-green-500' :
                  highlight.uniquenessScore > 0.6 ? 'bg-yellow-500' :
                  'bg-red-500'
                }`}>
                  {Math.round(highlight.uniquenessScore * 100)}% unique
                </div>
              </div>
              
              {/* Creator Info */}
              <div className="absolute bottom-3 left-3 right-3">
                <div className="flex items-center space-x-3">
                  <img
                    src={highlight.creatorAvatar}
                    alt={highlight.creatorName}
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                  <div>
                    <div className="text-white font-medium text-sm">{highlight.creatorName}</div>
                    <div className="text-white/80 text-xs">{highlight.approach}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Eye className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{highlight.views.toLocaleString()} views</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-4 h-4 text-purple-500" />
                  <span className="text-sm text-purple-600">{highlight.cloneCount} clones</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
                {highlight.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg transition-colors font-medium">
                Get Remix Ideas
              </button>
            </div>
          </div>
        ))}
        
        {/* Brand Partnership Opportunities */}
        <div className="mt-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-200">
          <div className="flex items-center space-x-2 mb-3">
            <Crown className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-purple-900">Brand Partnership Opportunities</span>
          </div>
          <div className="space-y-2 text-sm text-purple-800">
            <div>• Prada monitoring POV performance for sponsorship deals</div>
            <div>• Top creators eligible for "Prada POV Challenge" campaigns</div>
            <div>• Clone Tree™ attribution ensures ongoing royalties</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDifferentiation = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Stand Out Strategy</h3>
        <p className="text-gray-600">AI analysis of what's oversaturated vs. unique opportunities</p>
      </div>

      <div className="space-y-4">
        {differentiationInsights.map((insight, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl border-2 ${
              insight.type === 'underdone' ? 'border-green-300 bg-green-50' :
              insight.type === 'oversaturated' ? 'border-red-300 bg-red-50' :
              'border-blue-300 bg-blue-50'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{insight.badge.split(' ')[0]}</div>
                <div>
                  <h4 className={`font-bold text-lg ${
                    insight.type === 'underdone' ? 'text-green-900' :
                    insight.type === 'oversaturated' ? 'text-red-900' :
                    'text-blue-900'
                  }`}>
                    {insight.badge}
                  </h4>
                  <p className={`text-sm ${
                    insight.type === 'underdone' ? 'text-green-700' :
                    insight.type === 'oversaturated' ? 'text-red-700' :
                    'text-blue-700'
                  }`}>
                    {insight.opportunity}
                  </p>
                </div>
              </div>
              <div className={`text-3xl font-bold ${
                insight.type === 'underdone' ? 'text-green-600' :
                insight.type === 'oversaturated' ? 'text-red-600' :
                'text-blue-600'
              }`}>
                {insight.percentage}%
              </div>
            </div>

            <div className={`p-4 rounded-xl ${
              insight.type === 'underdone' ? 'bg-green-100' :
              insight.type === 'oversaturated' ? 'bg-red-100' :
              'bg-blue-100'
            }`}>
              <div className="flex items-center space-x-2 mb-2">
                <Lightbulb className={`w-4 h-4 ${
                  insight.type === 'underdone' ? 'text-green-600' :
                  insight.type === 'oversaturated' ? 'text-red-600' :
                  'text-blue-600'
                }`} />
                <span className={`font-semibold ${
                  insight.type === 'underdone' ? 'text-green-900' :
                  insight.type === 'oversaturated' ? 'text-red-900' :
                  'text-blue-900'
                }`}>
                  AI Recommendation:
                </span>
              </div>
              <p className={`text-sm ${
                insight.type === 'underdone' ? 'text-green-800' :
                insight.type === 'oversaturated' ? 'text-red-800' :
                'text-blue-800'
              }`}>
                {insight.recommendation}
              </p>
            </div>


    {/* Monetization Potential Section */}
    <div className="mt-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-3xl p-6 border border-green-200">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
          <DollarSign className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-headline text-lg text-gray-900">Monetization Potential</h3>
          <p className="text-sm text-gray-600">Revenue opportunities from your POV content</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Brand Sponsorship */}
        <div className="bg-white rounded-apple-xl p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Crown className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-purple-900">Brand Sponsorship</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="text-gray-700">• Prada sees top-performing POVs</div>
            <div className="text-gray-700">• Sponsor "Prada POV Challenge"</div>
            <div className="text-gray-700">• Featured creator partnerships</div>
          </div>
          <div className="mt-3 text-xs text-purple-700 bg-purple-100 rounded-lg p-2">
            Potential: $500-5,000 per campaign
          </div>
        </div>
        
        {/* Creator Royalties */}
        <div className="bg-white rounded-apple-xl p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Users className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-blue-900">Creator Royalties</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="text-gray-700">• Tagged in Clone Tree™</div>
            <div className="text-gray-700">• Royalties from style adoption</div>
            <div className="text-gray-700">• Visibility boost rewards</div>
          </div>
          <div className="mt-3 text-xs text-blue-700 bg-blue-100 rounded-lg p-2">
            Ongoing: 5-15% of clone revenue
          </div>
        </div>
        
        {/* Premium POV Packs */}
        <div className="bg-white rounded-apple-xl p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-blue-900">Premium POV Packs</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="text-gray-700">• AI-generated creative moodboards</div>
            <div className="text-gray-700">• Product-specific concepts</div>
            <div className="text-gray-700">• Cultural experience guides</div>
          </div>
          <div className="mt-3 text-xs text-blue-700 bg-blue-100 rounded-lg p-2">
            Premium: $9.99-29.99 per pack
          </div>
        </div>
      </div>
    </div>

    {/* Unique Value Proposition */}
    <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-apple-3xl p-6 border border-indigo-200">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
          <Star className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-headline text-lg text-gray-900">Why This is Unique</h3>
          <p className="text-sm text-gray-600">Unlike TikTok or Instagram's generic trends</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Personalized */}
        <div className="bg-white rounded-apple-xl p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Target className="w-5 h-5 text-indigo-600" />
            <span className="font-medium text-indigo-900">Personalized</span>
          </div>
          <div className="text-sm text-gray-700 mb-2">
            Tied to the specific product you bought or cloned
          </div>
          <div className="text-xs text-indigo-700 bg-indigo-100 rounded-lg p-2">
            vs. TikTok's general "trending sounds"
          </div>
        </div>
        
        {/* Cultural */}
        <div className="bg-white rounded-apple-xl p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Globe className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-purple-900">Cultural</span>
          </div>
          <div className="text-sm text-gray-700 mb-2">
            Built on TasteGraph™ + TrendMap™, not just global trends
          </div>
          <div className="text-xs text-purple-700 bg-purple-100 rounded-lg p-2">
            vs. Instagram's vague "inspo"
          </div>
        </div>
        
        {/* Monetizable */}
        <div className="bg-white rounded-apple-xl p-4">
          <div className="flex items-center space-x-2 mb-3">
            <DollarSign className="w-5 h-5 text-green-600" />
            <span className="font-medium text-green-900">Monetizable</span>
          </div>
          <div className="text-sm text-gray-700 mb-2">
            POV ideas feed back into Clone Tree™ + cultural commerce loop
          </div>
          <div className="text-xs text-green-700 bg-green-100 rounded-lg p-2">
            Direct revenue from creative content
          </div>
        </div>
      </div>
    </div>
            {/* Action Button for Underdone Opportunities */}
            {insight.type === 'underdone' && (
              <button
                onClick={() => {
                  // Find the natural daylight concept
                  const naturalLightConcept = povConcepts.find(c => c.lighting.includes('natural'));
                  if (naturalLightConcept) {
                    handleConceptSelect(naturalLightConcept);
                  }
                }}
                className="w-full mt-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-200 font-bold flex items-center justify-center space-x-2"
              >
                <Zap className="w-4 h-4" />
                <span>Try This Unique Approach</span>
              </button>
            )}
          </div>
        ))}
      </div>
      
      {/* Unique Value Proposition */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
        <div className="flex items-center space-x-2 mb-3">
          <Star className="w-5 h-5 text-blue-600" />
          <span className="font-medium text-blue-900">Why FinePOSEY POV Ideas Are Unique</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
          <div className="bg-white rounded-lg p-3">
            <div className="font-medium text-indigo-900 mb-1">🎯 Personalized</div>
            <div className="text-gray-700">Tied to your specific purchase</div>
            <div className="text-xs text-indigo-600 mt-1">vs. TikTok's generic trends</div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-medium text-purple-900 mb-1">🌍 Cultural</div>
            <div className="text-gray-700">TasteGraph™ + TrendMap™ powered</div>
            <div className="text-xs text-purple-600 mt-1">vs. Instagram's vague inspo</div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-medium text-green-900 mb-1">💰 Monetizable</div>
            <div className="text-gray-700">Feeds Clone Tree™ commerce loop</div>
            <div className="text-xs text-green-600 mt-1">Direct revenue from creativity</div>
          </div>
        </div>
      </div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <img
              src={purchasedItem.imageUrl}
              alt={purchasedItem.name}
              className="w-16 h-16 rounded-xl object-cover"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">POV Ideas</h2>
              <p className="text-gray-600">{purchasedItem.name} by {purchasedItem.brand}</p>
              <div className="text-sm text-purple-600 font-medium">
                AI-generated creative concepts
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200">
          {[
            { id: 'generator', label: 'POV Generator', icon: Sparkles, description: 'Swipe through AI concepts' },
            { id: 'community', label: 'Community Inspiration', icon: Users, description: 'See what others created' },
            { id: 'differentiate', label: 'Differentiate', icon: Target, description: 'Stand out from the crowd' }
          ].map(({ id, label, icon: Icon, description }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id as typeof activeSection)}
              className={`flex-1 flex flex-col items-center justify-center py-4 px-6 font-medium transition-colors ${
                activeSection === id
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="font-semibold">{label}</span>
              <span className="text-xs text-gray-500">{description}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6">
          {activeSection === 'generator' && renderPOVGenerator()}
          {activeSection === 'community' && renderCommunityInspiration()}
          {activeSection === 'differentiate' && renderDifferentiation()}
        </div>
      </div>
    </div>
  );
};