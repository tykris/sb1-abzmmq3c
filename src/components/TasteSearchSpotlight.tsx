import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, MapPin, Users, Copy, Star, Eye, Zap, ShoppingBag, Filter } from 'lucide-react';

interface SearchResult {
  id: string;
  type: 'highlight' | 'review' | 'capsule' | 'product' | 'creator';
  query: string;
  relevanceScore: number;
  result: {
    title: string;
    description: string;
    imageUrl: string;
    creator?: {
      name: string;
      avatar: string;
      credibilityScore: number;
    };
    location?: {
      city: string;
      country: string;
    };
    velocity: {
      cloneCount: number;
      trend: 'rising' | 'hot' | 'stable';
      weeklyGrowth: string;
    };
    engagement: {
      views: number;
      saves: number;
      clones: number;
    };
    peerData: {
      reviews: number;
      avgRating: number;
      topReviewers: {
        name: string;
        avatar: string;
        credibilityScore: number;
      }[];
    };
    products?: {
      id: string;
      name: string;
      brand: string;
      price: string;
      availability: string;
    }[];
    tasteGraphScore: number;
  };
  metadata: {
    timestamp: string;
    cities: string[];
    categories: string[];
  };
}

interface TrendingQuery {
  query: string;
  searchVolume: number;
  trend: 'rising' | 'hot' | 'new';
  growth: string;
  relatedTo: string[];
}

export const TasteSearchSpotlight: React.FC = () => {
  const [activeQuery, setActiveQuery] = useState('Prada red mini dress');
  const [searchInput, setSearchInput] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [trendingQueries] = useState<TrendingQuery[]>([
    {
      query: 'Prada red mini dress',
      searchVolume: 2847,
      trend: 'hot',
      growth: '+340% today',
      relatedTo: ['Milan Fashion Week', 'Party Dresses', 'Luxury Fashion']
    },
    {
      query: 'Lagos street style 2025',
      searchVolume: 1923,
      trend: 'rising',
      growth: '+156% this week',
      relatedTo: ['African Fashion', 'Street Style', 'Cultural Fashion']
    },
    {
      query: 'Tokyo minimalist interior',
      searchVolume: 1456,
      trend: 'new',
      growth: 'New this week',
      relatedTo: ['Home Decor', 'Minimalism', 'Japanese Design']
    }
  ]);

  useEffect(() => {
    // Simulate real-time search results
    const mockResults: SearchResult[] = [
      {
        id: 'result_1',
        type: 'highlight',
        query: activeQuery,
        relevanceScore: 98,
        result: {
          title: 'Prada Mini Dress at Milan After-Party',
          description: 'Spotted at the Prada FW25 after-party - the iconic red mini that started it all',
          imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
          creator: {
            name: 'Chiara Ferragni',
            avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 967
          },
          location: {
            city: 'Milan',
            country: 'Italy'
          },
          velocity: {
            cloneCount: 234,
            trend: 'hot',
            weeklyGrowth: '+340%'
          },
          engagement: {
            views: 45678,
            saves: 3456,
            clones: 234
          },
          peerData: {
            reviews: 45,
            avgRating: 4.8,
            topReviewers: [
              {
                name: 'Sofia Romano',
                avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
                credibilityScore: 945
              }
            ]
          },
          products: [
            {
              id: 'prod_1',
              name: 'Prada Silk Mini Dress',
              brand: 'Prada',
              price: '$2,450',
              availability: 'In Stock (3 stores)'
            }
          ],
          tasteGraphScore: 96
        },
        metadata: {
          timestamp: '2 hours ago',
          cities: ['Milan', 'Paris', 'New York', 'Tokyo'],
          categories: ['Fashion', 'Luxury', 'Party']
        }
      },
      {
        id: 'result_2',
        type: 'review',
        query: activeQuery,
        relevanceScore: 94,
        result: {
          title: 'Peer Review: Prada Mini Dress Collection',
          description: 'Detailed review from verified purchase - fit, quality, and styling tips',
          imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
          creator: {
            name: 'Emma Laurent',
            avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 892
          },
          location: {
            city: 'Paris',
            country: 'France'
          },
          velocity: {
            cloneCount: 89,
            trend: 'rising',
            weeklyGrowth: '+156%'
          },
          engagement: {
            views: 23456,
            saves: 1890,
            clones: 89
          },
          peerData: {
            reviews: 1,
            avgRating: 5.0,
            topReviewers: [
              {
                name: 'Emma Laurent',
                avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
                credibilityScore: 892
              }
            ]
          },
          products: [
            {
              id: 'prod_1',
              name: 'Prada Silk Mini Dress',
              brand: 'Prada',
              price: '$2,450',
              availability: 'In Stock'
            }
          ],
          tasteGraphScore: 94
        },
        metadata: {
          timestamp: '1 day ago',
          cities: ['Paris', 'London'],
          categories: ['Fashion', 'Reviews', 'Luxury']
        }
      },
      {
        id: 'result_3',
        type: 'capsule',
        query: activeQuery,
        relevanceScore: 91,
        result: {
          title: 'Red Dress Night Out Capsule',
          description: 'Complete shoppable outfit featuring the Prada mini dress styled 3 ways',
          imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
          creator: {
            name: 'Yuki Tanaka',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 923
          },
          location: {
            city: 'Tokyo',
            country: 'Japan'
          },
          velocity: {
            cloneCount: 156,
            trend: 'rising',
            weeklyGrowth: '+203%'
          },
          engagement: {
            views: 34567,
            saves: 2890,
            clones: 156
          },
          peerData: {
            reviews: 23,
            avgRating: 4.9,
            topReviewers: []
          },
          products: [
            {
              id: 'prod_1',
              name: 'Prada Silk Mini Dress',
              brand: 'Prada',
              price: '$2,450',
              availability: 'In Stock'
            },
            {
              id: 'prod_2',
              name: 'Manolo Blahnik Heels',
              brand: 'Manolo Blahnik',
              price: '$895',
              availability: 'Pre-Order'
            },
            {
              id: 'prod_3',
              name: 'Bottega Veneta Clutch',
              brand: 'Bottega Veneta',
              price: '$1,890',
              availability: 'In Stock'
            }
          ],
          tasteGraphScore: 91
        },
        metadata: {
          timestamp: '3 days ago',
          cities: ['Tokyo', 'Seoul', 'Singapore'],
          categories: ['Fashion', 'Styling', 'Shopping']
        }
      }
    ];

    setResults(mockResults);
  }, [activeQuery]);

  const handleSearch = () => {
    if (searchInput.trim()) {
      setActiveQuery(searchInput);
    }
  };

  const getTrendIcon = (trend: 'rising' | 'hot' | 'stable' | 'new') => {
    if (trend === 'hot') return <Zap className="w-4 h-4 text-red-500" />;
    if (trend === 'rising') return <TrendingUp className="w-4 h-4 text-orange-500" />;
    return <Star className="w-4 h-4 text-yellow-500" />;
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'highlight': return <Zap className="w-4 h-4" />;
      case 'review': return <Star className="w-4 h-4" />;
      case 'capsule': return <ShoppingBag className="w-4 h-4" />;
      default: return <Search className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'highlight': return 'Trending Highlight';
      case 'review': return 'Peer Review';
      case 'capsule': return 'Clone Capsule';
      default: return 'Result';
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <Search className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Taste Search Spotlight</h3>
              <p className="text-sm text-gray-500">Real-time trending results</p>
            </div>
          </div>
          <button className="p-2 hover:bg-gray-50 rounded-xl transition-colors">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search styles, products, places..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <button
            onClick={handleSearch}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-medium hover:shadow-lg transition-all"
          >
            Search
          </button>
        </div>

        {/* Trending Queries */}
        <div className="mt-4">
          <p className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">Trending Now</p>
          <div className="flex flex-wrap gap-2">
            {trendingQueries.map((query) => (
              <button
                key={query.query}
                onClick={() => setActiveQuery(query.query)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-all ${
                  activeQuery === query.query
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {getTrendIcon(query.trend)}
                <span>{query.query}</span>
                <span className="text-xs opacity-75">{query.growth}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Query Info */}
      <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Showing results for</p>
            <h4 className="text-lg font-semibold text-gray-900">{activeQuery}</h4>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-blue-600">{results.length}</p>
            <p className="text-xs text-gray-600">Results</p>
          </div>
        </div>
      </div>

      {/* Search Results */}
      <div className="divide-y divide-gray-100">
        {results.map((result) => (
          <div key={result.id} className="p-6 hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="flex gap-4">
              {/* Result Image */}
              <div className="relative flex-shrink-0">
                <img
                  src={result.result.imageUrl}
                  alt={result.result.title}
                  className="w-32 h-32 object-cover rounded-xl"
                />
                <div className="absolute top-2 left-2 px-2 py-1 bg-black/70 backdrop-blur-sm rounded-lg flex items-center gap-1">
                  {getTypeIcon(result.type)}
                  <span className="text-xs font-medium text-white">{getTypeLabel(result.type)}</span>
                </div>
              </div>

              {/* Result Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex-1">
                    <h4 className="text-base font-semibold text-gray-900 mb-1">{result.result.title}</h4>
                    <p className="text-sm text-gray-600 line-clamp-2">{result.result.description}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="px-3 py-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg text-sm font-semibold">
                      {result.relevanceScore}% Match
                    </div>
                    <p className="text-xs text-gray-500 mt-1">TasteGraph Score</p>
                  </div>
                </div>

                {/* Creator & Location */}
                {result.result.creator && (
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-2">
                      <img
                        src={result.result.creator.avatar}
                        alt={result.result.creator.name}
                        className="w-6 h-6 rounded-full object-cover"
                      />
                      <span className="text-sm font-medium text-gray-900">{result.result.creator.name}</span>
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-green-50 rounded-full">
                        <Star className="w-3 h-3 text-green-600" />
                        <span className="text-xs font-semibold text-green-700">{result.result.creator.credibilityScore}</span>
                      </div>
                    </div>
                    {result.result.location && (
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{result.result.location.city}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Velocity & Engagement Metrics */}
                <div className="grid grid-cols-4 gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    {getTrendIcon(result.result.velocity.trend)}
                    <div>
                      <p className="text-xs text-gray-500">Clone Velocity</p>
                      <p className="text-sm font-semibold text-gray-900">{result.result.velocity.weeklyGrowth}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Views</p>
                      <p className="text-sm font-semibold text-gray-900">{result.result.engagement.views.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Copy className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Clones</p>
                      <p className="text-sm font-semibold text-gray-900">{result.result.engagement.clones}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Peer Rating</p>
                      <p className="text-sm font-semibold text-gray-900">{result.result.peerData.avgRating} ({result.result.peerData.reviews})</p>
                    </div>
                  </div>
                </div>

                {/* Cities & Categories */}
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <div className="flex gap-1">
                      {result.metadata.cities.slice(0, 3).map((city) => (
                        <span key={city} className="px-2 py-0.5 bg-gray-100 rounded-full text-xs text-gray-700">
                          {city}
                        </span>
                      ))}
                      {result.metadata.cities.length > 3 && (
                        <span className="px-2 py-0.5 bg-gray-100 rounded-full text-xs text-gray-700">
                          +{result.metadata.cities.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Products */}
                {result.result.products && result.result.products.length > 0 && (
                  <div className="border-t border-gray-100 pt-3 mt-3">
                    <p className="text-xs font-medium text-gray-500 mb-2">Featured Products ({result.result.products.length})</p>
                    <div className="flex gap-2 overflow-x-auto">
                      {result.result.products.map((product) => (
                        <div key={product.id} className="flex-shrink-0 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200">
                          <p className="text-sm font-medium text-gray-900">{product.name}</p>
                          <div className="flex items-center justify-between gap-4 mt-1">
                            <p className="text-xs text-gray-600">{product.brand}</p>
                            <p className="text-sm font-semibold text-gray-900">{product.price}</p>
                          </div>
                          <p className="text-xs text-green-600 mt-1">{product.availability}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
        <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
          View All {results.length} Results →
        </button>
      </div>
    </div>
  );
};
