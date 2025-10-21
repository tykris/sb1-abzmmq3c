import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star, ShoppingBag, TrendingUp, Heart, ExternalLink, Filter, Grid, List } from 'lucide-react';
import { useTasteQuiz } from '../hooks/useTasteQuiz';

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  category: string;
  styles: string[];
  colors: string[];
  matchScore: number;
  matchReasons: string[];
}

interface RecommendationCategory {
  id: string;
  name: string;
  description: string;
  products: Product[];
  icon: React.ReactNode;
}

export const QuizBasedRecommendations: React.FC = () => {
  const { activeProfile } = useTasteQuiz();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [recommendations, setRecommendations] = useState<RecommendationCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (activeProfile) {
      generateRecommendations();
    }
  }, [activeProfile]);

  const generateRecommendations = () => {
    setIsLoading(true);

    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Classic White Oxford Shirt',
        brand: 'Everlane',
        price: 68,
        image: '🎽',
        category: 'tops',
        styles: ['Minimalist Contemporary', 'Classic'],
        colors: ['White'],
        matchScore: 95,
        matchReasons: ['Matches your primary style', 'Within budget range', 'Preferred brand'],
      },
      {
        id: '2',
        name: 'Slim Fit Dark Denim',
        brand: 'Uniqlo',
        price: 89,
        image: '👖',
        category: 'bottoms',
        styles: ['Urban Casual', 'Classic'],
        colors: ['Navy'],
        matchScore: 92,
        matchReasons: ['Aligns with color palette', 'Preferred brand', 'Versatile for occasions'],
      },
      {
        id: '3',
        name: 'Minimal Leather Sneakers',
        brand: 'COS',
        price: 120,
        image: '👟',
        category: 'footwear',
        styles: ['Minimalist Contemporary'],
        colors: ['White', 'Black'],
        matchScore: 90,
        matchReasons: ['Perfect for your style', 'Color match', 'Preferred brand'],
      },
      {
        id: '4',
        name: 'Cashmere Blend Sweater',
        brand: 'Everlane',
        price: 125,
        image: '🧥',
        category: 'tops',
        styles: ['Minimalist Contemporary', 'Classic'],
        colors: ['Beige', 'Grey'],
        matchScore: 88,
        matchReasons: ['Matches secondary styles', 'Within budget', 'Quality investment'],
      },
      {
        id: '5',
        name: 'Structured Tote Bag',
        brand: 'COS',
        price: 95,
        image: '👜',
        category: 'accessories',
        styles: ['Minimalist Contemporary'],
        colors: ['Black'],
        matchScore: 87,
        matchReasons: ['Complements wardrobe', 'Preferred brand', 'Everyday use'],
      },
      {
        id: '6',
        name: 'Merino Wool Cardigan',
        brand: 'Uniqlo',
        price: 79,
        image: '🧶',
        category: 'tops',
        styles: ['Classic', 'Urban Casual'],
        colors: ['Navy', 'Grey'],
        matchScore: 85,
        matchReasons: ['Color palette match', 'Budget friendly', 'Versatile layering'],
      },
    ];

    const categories: RecommendationCategory[] = [
      {
        id: 'perfect-match',
        name: 'Perfect Matches',
        description: 'Items that align perfectly with your taste profile',
        products: mockProducts.filter(p => p.matchScore >= 90),
        icon: <Star className="w-5 h-5" />,
      },
      {
        id: 'trending',
        name: 'Trending in Your Style',
        description: 'Popular items among users with similar taste',
        products: mockProducts.filter(p => p.styles.includes(activeProfile?.primaryStyle || '')),
        icon: <TrendingUp className="w-5 h-5" />,
      },
      {
        id: 'new-arrivals',
        name: 'New Arrivals',
        description: 'Fresh additions matching your preferences',
        products: mockProducts.slice(0, 4),
        icon: <Sparkles className="w-5 h-5" />,
      },
    ];

    setRecommendations(categories);
    setIsLoading(false);
  };

  if (!activeProfile) {
    return (
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8 text-center">
        <ShoppingBag className="w-16 h-16 text-purple-600 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Complete a Quiz to Get Recommendations
        </h3>
        <p className="text-gray-600">
          Take our taste quiz to receive personalized product recommendations
        </p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl shadow-premium p-8">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      </div>
    );
  }

  const allProducts = recommendations.flatMap(cat => cat.products);
  const displayedProducts = selectedCategory === 'all'
    ? allProducts
    : recommendations.find(cat => cat.id === selectedCategory)?.products || [];

  const uniqueProducts = Array.from(new Map(displayedProducts.map(p => [p.id, p])).values());

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Your Personalized Picks</h2>
            <p className="text-purple-100">
              {uniqueProducts.length} items curated based on your taste profile
            </p>
          </div>
          <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
            <Sparkles className="w-10 h-10" />
          </div>
        </div>
      </motion.div>

      <div className="bg-white rounded-3xl shadow-premium p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All ({allProducts.length})
              </button>
              {recommendations.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
                    selectedCategory === cat.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.icon}
                  {cat.name} ({cat.products.length})
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {uniqueProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden border-2 border-gray-200 hover:border-purple-600 transition-all hover:shadow-lg ${
                viewMode === 'list' ? 'flex' : ''
              }`}
            >
              <div className={`${viewMode === 'grid' ? 'aspect-square' : 'w-32 h-32'} bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center`}>
                <span className="text-6xl">{product.image}</span>
              </div>

              <div className="p-5 flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-600">{product.brand}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-purple-100 px-2 py-1 rounded-full">
                    <Star className="w-4 h-4 text-purple-600 fill-purple-600" />
                    <span className="text-sm font-semibold text-purple-600">{product.matchScore}%</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {product.colors.map(color => (
                    <span key={color} className="px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-600">
                      {color}
                    </span>
                  ))}
                </div>

                <div className="space-y-1 mb-4">
                  {product.matchReasons.slice(0, viewMode === 'list' ? 3 : 2).map((reason, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full bg-purple-600 mt-2"></div>
                      <p className="text-xs text-gray-600">{reason}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                  <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-purple-700 transition-colors">
                    <ShoppingBag className="w-4 h-4" />
                    View
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8"
      >
        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Heart className="w-6 h-6 text-purple-600" />
          Why These Recommendations?
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Style Match</h4>
            <p className="text-sm text-gray-600">
              Items align with your {activeProfile.primaryStyle.toLowerCase()} aesthetic
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <ShoppingBag className="w-6 h-6 text-purple-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Budget Aligned</h4>
            <p className="text-sm text-gray-600">
              Fits within your ${activeProfile.priceRange.min}-${activeProfile.priceRange.max} range
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Trend Aware</h4>
            <p className="text-sm text-gray-600">
              Popular among users with similar taste profiles
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
