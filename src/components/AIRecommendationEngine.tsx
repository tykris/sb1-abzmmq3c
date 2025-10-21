import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Brain, TrendingUp, User, Filter, ChevronDown, ChevronUp, Star, Eye, Heart, MessageCircle, ShoppingBag, Plus, Users, Video, Info, X, Zap, Palette } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface AIRecommendationEngineProps {
  onClose?: () => void;
  onSelectHighlight?: (highlightId: string) => void;
  onSelectProduct?: (productId: string) => void;
  onSelectCreator?: (userId: string) => void;
}

interface RecommendationItem {
  type: 'highlight' | 'product' | 'creator' | 'trend';
  id: string;
  title: string;
  description: string;
  image: string;
  score: number;
  reason: string;
  metadata: {
    [key: string]: any;
  };
}

export const AIRecommendationEngine: React.FC<AIRecommendationEngineProps> = ({
  onClose,
  onSelectHighlight,
  onSelectProduct,
  onSelectCreator
}) => {
  const { state } = useAppContext();
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'foryou' | 'trending' | 'discover'>('foryou');
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [timeframe, setTimeframe] = useState<'today' | 'week' | 'month'>('today');
  const [personalizationLevel, setPersonalizationLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [showSettings, setShowSettings] = useState(false);

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'lifestyle', name: 'Lifestyle' },
    { id: 'travel', name: 'Travel' },
    { id: 'beauty', name: 'Beauty' },
    { id: 'food', name: 'Food & Dining' }
  ];

  const generateRecommendations = useCallback(async () => {
    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      let mockRecommendations: RecommendationItem[] = [];

      if (activeTab === 'foryou') {
        mockRecommendations = [
          {
            type: 'highlight',
            id: 'rec-highlight-1',
            title: 'Summer Fashion Week Highlights',
            description: 'Exclusive coverage of the latest summer collections',
            image: 'https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg',
            score: 95,
            reason: 'Based on your interest in fashion and recent engagement with similar content',
            metadata: {
              views: 15420,
              likes: 2890,
              comments: 156,
              creator: {
                username: 'fashionista',
                profilePicture: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg'
              }
            }
          },
          {
            type: 'product',
            id: 'rec-product-1',
            title: 'Designer Handbag',
            description: 'Limited edition luxury handbag',
            image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
            score: 92,
            reason: 'Matches your style preferences and complements items in your wardrobe',
            metadata: {
              price: 2500,
              brand: 'Luxury Brand',
              category: 'accessories'
            }
          },
          {
            type: 'creator',
            id: 'rec-creator-1',
            title: 'Style Influencer',
            description: 'Fashion and lifestyle content creator',
            image: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg',
            score: 88,
            reason: 'Creates content similar to what you engage with most',
            metadata: {
              username: 'styleinfluencer',
              followers: 125000,
              verified: true
            }
          }
        ];
      } else if (activeTab === 'trending') {
        mockRecommendations = [
          {
            type: 'trend',
            id: 'trend-1',
            title: 'Sustainable Fashion',
            description: 'Eco-friendly fashion is gaining momentum',
            image: 'https://images.pexels.com/photos/5699756/pexels-photo-5699756.jpeg',
            score: 98,
            reason: 'Rapidly growing trend with 245% increase in engagement this week',
            metadata: {
              growth: 245,
              posts: 12500,
              tags: ['sustainable', 'ecofriendly', 'fashion']
            }
          },
          {
            type: 'highlight',
            id: 'trending-highlight-1',
            title: 'Paris Fashion Week Street Style',
            description: 'The most eye-catching street style from Paris',
            image: 'https://images.pexels.com/photos/2043590/pexels-photo-2043590.jpeg',
            score: 96,
            reason: 'Currently trending with high engagement across the platform',
            metadata: {
              views: 45000,
              likes: 8900,
              comments: 720,
              creator: {
                username: 'parisfashionweek',
                profilePicture: 'https://images.pexels.com/photos/1547813/pexels-photo-1547813.jpeg'
              }
            }
          },
          {
            type: 'product',
            id: 'trending-product-1',
            title: 'Statement Earrings',
            description: 'Bold, artistic statement earrings',
            image: 'https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg',
            score: 94,
            reason: 'Trending accessory with high purchase conversion',
            metadata: {
              price: 350,
              brand: 'Artisan Collective',
              category: 'jewelry'
            }
          }
        ];
      } else if (activeTab === 'discover') {
        mockRecommendations = [
          {
            type: 'highlight',
            id: 'discover-highlight-1',
            title: 'Architectural Wonders Tour',
            description: 'Exploring modern architectural masterpieces',
            image: 'https://images.pexels.com/photos/256150/pexels-photo-256150.jpeg',
            score: 85,
            reason: 'Expand your interests beyond fashion into design and architecture',
            metadata: {
              views: 28500,
              likes: 5400,
              comments: 310,
              creator: {
                username: 'architecturelover',
                profilePicture: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg'
              }
            }
          },
          {
            type: 'creator',
            id: 'discover-creator-1',
            title: 'Culinary Artist',
            description: 'Gourmet food and culinary experiences',
            image: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg',
            score: 82,
            reason: 'Diversify your feed with high-quality culinary content',
            metadata: {
              username: 'gourmetexplorer',
              followers: 89000,
              verified: true
            }
          },
          {
            type: 'trend',
            id: 'discover-trend-1',
            title: 'Minimalist Living',
            description: 'The art of simplicity in lifestyle and design',
            image: 'https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg',
            score: 80,
            reason: 'Growing trend that aligns with your aesthetic preferences',
            metadata: {
              growth: 180,
              posts: 8700,
              tags: ['minimalist', 'simplicity', 'lifestyle']
            }
          }
        ];
      }

      if (selectedCategory && selectedCategory !== 'all') {
        mockRecommendations = mockRecommendations.filter(rec => {
          if (rec.type === 'product') {
            return rec.metadata.category === selectedCategory;
          } else if (rec.type === 'trend') {
            return rec.metadata.tags.includes(selectedCategory);
          }
          return true;
        });
      }

      if (personalizationLevel === 'high') {
        mockRecommendations = mockRecommendations.map(rec => ({
          ...rec,
          score: Math.min(rec.score + 5, 100)
        }));
      } else if (personalizationLevel === 'low') {
        mockRecommendations = mockRecommendations.map(rec => ({
          ...rec,
          score: Math.max(rec.score - 10, 60)
        }));

        mockRecommendations.push({
          type: 'highlight',
          id: 'random-highlight-1',
          title: 'Unexpected Discovery',
          description: 'Something completely different from your usual content',
          image: 'https://images.pexels.com/photos/3075993/pexels-photo-3075993.jpeg',
          score: 65,
          reason: 'Expanding your horizons with diverse content',
          metadata: {
            views: 12000,
            likes: 2300,
            comments: 180,
            creator: {
              username: 'diversecreator',
              profilePicture: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg'
            }
          }
        });
      }

      setRecommendations(mockRecommendations);
    } catch (error) {
      console.error('Error generating recommendations:', error);
    } finally {
      setIsLoading(false);
    }
  }, [activeTab, selectedCategory, personalizationLevel]);

  useEffect(() => {
    generateRecommendations();
  }, [generateRecommendations]);

  const handleItemClick = (item: RecommendationItem) => {
    switch (item.type) {
      case 'highlight':
        if (onSelectHighlight) {
          onSelectHighlight(item.id);
        }
        break;
      case 'product':
        if (onSelectProduct) {
          onSelectProduct(item.id);
        }
        break;
      case 'creator':
        if (onSelectCreator) {
          onSelectCreator(item.id);
        }
        break;
      case 'trend':
        console.log('Trend clicked:', item);
        break;
    }
  };

  return (
    <div className="bg-black/95 backdrop-blur-lg fixed inset-0 z-50 overflow-y-auto">
      <div className="max-w-4xl mx-auto p-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Brain className="h-7 w-7 text-blue-500 mr-3" />
            <h2 className="text-2xl font-bold text-white">AI Recommendations</h2>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          )}
        </div>

        <div className="flex space-x-2 mb-6">
          <button
            onClick={() => setActiveTab('foryou')}
            className={`px-6 py-3 rounded-full flex items-center ${
              activeTab === 'foryou' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
            }`}
          >
            <Sparkles className="h-5 w-5 mr-2" />
            For You
          </button>
          <button
            onClick={() => setActiveTab('trending')}
            className={`px-6 py-3 rounded-full flex items-center ${
              activeTab === 'trending' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
            }`}
          >
            <TrendingUp className="h-5 w-5 mr-2" />
            Trending
          </button>
          <button
            onClick={() => setActiveTab('discover')}
            className={`px-6 py-3 rounded-full flex items-center ${
              activeTab === 'discover' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
            }`}
          >
            <Zap className="h-5 w-5 mr-2" />
            Discover
          </button>
          <div className="flex-1"></div>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className={`p-3 rounded-full ${
              showSettings ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
            }`}
          >
            <Filter className="h-5 w-5" />
          </button>
        </div>

        {showSettings && (
          <div className="bg-gray-900 rounded-xl p-6 mb-6 animate-fadeIn">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-medium">Recommendation Settings</h3>
              <button
                onClick={() => setShowSettings(false)}
                className="text-gray-400 hover:text-white"
              >
                <ChevronUp className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Category</label>
                <select
                  value={selectedCategory || 'all'}
                  onChange={(e) => setSelectedCategory(e.target.value === 'all' ? null : e.target.value)}
                  className="w-full bg-gray-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Timeframe</label>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setTimeframe('today')}
                    className={`flex-1 py-2 rounded-lg text-sm ${
                      timeframe === 'today' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    Today
                  </button>
                  <button
                    onClick={() => setTimeframe('week')}
                    className={`flex-1 py-2 rounded-lg text-sm ${
                      timeframe === 'week' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    This Week
                  </button>
                  <button
                    onClick={() => setTimeframe('month')}
                    className={`flex-1 py-2 rounded-lg text-sm ${
                      timeframe === 'month' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    This Month
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Personalization Level</label>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setPersonalizationLevel('low')}
                    className={`flex-1 py-2 rounded-lg text-sm ${
                      personalizationLevel === 'low' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    Diverse
                  </button>
                  <button
                    onClick={() => setPersonalizationLevel('medium')}
                    className={`flex-1 py-2 rounded-lg text-sm ${
                      personalizationLevel === 'medium' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    Balanced
                  </button>
                  <button
                    onClick={() => setPersonalizationLevel('high')}
                    className={`flex-1 py-2 rounded-lg text-sm ${
                      personalizationLevel === 'high' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    Focused
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Brain className="h-6 w-6 text-blue-500 mr-2" />
              <h3 className="text-white font-medium">How AI Powers Your Recommendations</h3>
            </div>
            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="text-gray-400 hover:text-white"
            >
              {showExplanation ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </button>
          </div>

          {showExplanation ? (
            <div className="space-y-4 animate-fadeIn">
              <p className="text-gray-300">
                Our AI recommendation engine analyzes multiple factors to provide personalized content:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <User className="h-5 w-5 text-blue-500 mr-2" />
                    <h4 className="text-white font-medium">Behavioral Analysis</h4>
                  </div>
                  <p className="text-gray-400 text-sm">
                    We analyze your viewing patterns, engagement history, and content preferences to understand what you enjoy.
                  </p>
                </div>

                <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <TrendingUp className="h-5 w-5 text-blue-500 mr-2" />
                    <h4 className="text-white font-medium">Trend Prediction</h4>
                  </div>
                  <p className="text-gray-400 text-sm">
                    Our AI identifies emerging trends by analyzing platform-wide engagement patterns and growth rates.
                  </p>
                </div>

                <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <Palette className="h-5 w-5 text-blue-500 mr-2" />
                    <h4 className="text-white font-medium">Style Matching</h4>
                  </div>
                  <p className="text-gray-400 text-sm">
                    We match content with your aesthetic preferences and style profile based on your wardrobe and saved items.
                  </p>
                </div>
              </div>

              <div className="bg-blue-500/10 rounded-lg p-4 flex items-start">
                <Info className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-blue-500 font-medium mb-1">Privacy First</p>
                  <p className="text-gray-300 text-sm">
                    All AI processing happens with privacy in mind. Your data is never shared with third parties, and you can adjust your personalization level at any time.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-gray-300">
              Our AI analyzes your preferences, engagement history, and platform trends to deliver personalized recommendations tailored just for you.
              <button
                onClick={() => setShowExplanation(true)}
                className="text-blue-500 hover:text-blue-400 ml-2"
              >
                Learn more
              </button>
            </p>
          )}
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : recommendations.length > 0 ? (
          <div className="space-y-6">
            {recommendations.map((item) => (
              <div
                key={item.id}
                className="bg-gray-900 rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-[1.01] hover:shadow-lg hover:shadow-blue-500/10"
                onClick={() => handleItemClick(item)}
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 aspect-video md:aspect-square relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 bg-black/75 rounded-full px-3 py-1 text-xs text-white flex items-center">
                      <Star className="h-3 w-3 text-blue-500 mr-1" />
                      {item.score}% Match
                    </div>

                    {item.type === 'trend' && (
                      <div className="absolute bottom-2 left-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs px-3 py-1 rounded-full flex items-center">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        {item.metadata.growth}% Growth
                      </div>
                    )}
                  </div>

                  <div className="p-6 md:w-3/5">
                    <div className="flex items-center mb-2">
                      {item.type === 'highlight' && <Video className="h-5 w-5 text-blue-500 mr-2" />}
                      {item.type === 'product' && <ShoppingBag className="h-5 w-5 text-blue-500 mr-2" />}
                      {item.type === 'creator' && <User className="h-5 w-5 text-blue-500 mr-2" />}
                      {item.type === 'trend' && <TrendingUp className="h-5 w-5 text-blue-500 mr-2" />}
                      <h3 className="text-white font-bold text-lg">{item.title}</h3>
                    </div>

                    <p className="text-gray-300 mb-4">{item.description}</p>

                    <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-3 mb-4">
                      <div className="flex items-center mb-1">
                        <Brain className="h-4 w-4 text-blue-500 mr-2" />
                        <span className="text-white text-sm font-medium">AI Reasoning</span>
                      </div>
                      <p className="text-gray-400 text-sm">{item.reason}</p>
                    </div>

                    {item.type === 'highlight' && (
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center text-gray-400">
                            <Eye className="h-4 w-4 mr-1" />
                            <span>{item.metadata.views.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center text-gray-400">
                            <Heart className="h-4 w-4 mr-1" />
                            <span>{item.metadata.likes.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center text-gray-400">
                            <MessageCircle className="h-4 w-4 mr-1" />
                            <span>{item.metadata.comments.toLocaleString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <img
                            src={item.metadata.creator.profilePicture}
                            alt={item.metadata.creator.username}
                            className="w-6 h-6 rounded-full object-cover mr-2"
                          />
                          <span className="text-gray-400">@{item.metadata.creator.username}</span>
                        </div>
                      </div>
                    )}

                    {item.type === 'product' && (
                      <div className="flex items-center justify-between">
                        <span className="text-blue-500 font-bold">${item.metadata.price.toLocaleString()}</span>
                        <button className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-4 py-2 text-sm flex items-center">
                          <Plus className="h-4 w-4 mr-1" />
                          Add to Wardrobe
                        </button>
                      </div>
                    )}

                    {item.type === 'creator' && (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-400 text-sm">
                          <Users className="h-4 w-4 mr-1" />
                          <span>{item.metadata.followers.toLocaleString()} followers</span>
                        </div>
                        <button className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-4 py-2 text-sm">
                          Follow
                        </button>
                      </div>
                    )}

                    {item.type === 'trend' && (
                      <div className="flex flex-wrap gap-2">
                        {item.metadata.tags.map((tag: string, index: number) => (
                          <span key={index} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-full p-6 mb-4">
              <Brain className="h-12 w-12 text-blue-500" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">No Recommendations Found</h3>
            <p className="text-gray-400 max-w-md">
              We couldn't find any recommendations matching your current filters. Try adjusting your settings or check back later.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
