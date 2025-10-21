import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Star, TrendingUp, Heart, Share2, ExternalLink, Filter, ChevronDown, Sparkles, Tag, DollarSign } from 'lucide-react';
import { useTasteQuiz } from '../hooks/useTasteQuiz';
import { useInteractions } from '../hooks/useInteractions';
import { analyticsService } from '../services/analyticsService';

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  inStock: boolean;
  styles: string[];
  colors: string[];
  occasions: string[];
  matchScore: number;
  matchReasons: string[];
  affiliateLink?: string;
}

interface ShoppingIntegrationProps {
  onNavigateToProduct?: (productId: string) => void;
  onNavigateToCheckout?: (items: Product[]) => void;
}

export const ShoppingIntegration: React.FC<ShoppingIntegrationProps> = ({
  onNavigateToProduct,
  onNavigateToCheckout,
}) => {
  const { activeProfile } = useTasteQuiz();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'match' | 'price-low' | 'price-high'>('match');
  const [showFilters, setShowFilters] = useState(false);
  const [cart, setCart] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (activeProfile) {
      generateRecommendations();
    }
  }, [activeProfile]);

  useEffect(() => {
    filteredProducts.forEach(product => {
      analyticsService.trackProductView('user_1', product.id, 'shopping_integration');
    });
  }, [filteredProducts]);

  useEffect(() => {
    applyFilters();
  }, [products, selectedCategory, selectedPriceRange, sortBy]);

  const generateRecommendations = () => {
    setIsLoading(true);

    const mockProducts: Product[] = [
      {
        id: 'prod-001',
        name: 'Premium Cotton Oxford Shirt',
        brand: 'Everlane',
        price: 68,
        originalPrice: 85,
        image: '👔',
        category: 'Tops',
        description: 'Classic white oxford shirt with modern slim fit',
        inStock: true,
        styles: ['Minimalist Contemporary', 'Classic'],
        colors: ['White'],
        occasions: ['Work', 'Social Outings'],
        matchScore: 95,
        matchReasons: [
          'Perfect match for your Minimalist Contemporary style',
          'Within your budget range ($80-$300)',
          'From your preferred brand Everlane',
        ],
        affiliateLink: 'https://example.com/product/001',
      },
      {
        id: 'prod-002',
        name: 'Slim Fit Raw Denim Jeans',
        brand: 'Uniqlo',
        price: 89,
        image: '👖',
        category: 'Bottoms',
        description: 'Japanese selvedge denim with timeless appeal',
        inStock: true,
        styles: ['Urban Casual', 'Classic'],
        colors: ['Navy'],
        occasions: ['Everyday Casual', 'Social Outings'],
        matchScore: 92,
        matchReasons: [
          'Matches your color palette (Navy)',
          'Aligns with secondary Urban Casual style',
          'Versatile for your preferred occasions',
        ],
        affiliateLink: 'https://example.com/product/002',
      },
      {
        id: 'prod-003',
        name: 'Minimalist Leather Sneakers',
        brand: 'COS',
        price: 120,
        image: '👟',
        category: 'Footwear',
        description: 'Clean white leather sneakers with premium construction',
        inStock: true,
        styles: ['Minimalist Contemporary'],
        colors: ['White', 'Black'],
        occasions: ['Everyday Casual', 'Social Outings'],
        matchScore: 90,
        matchReasons: [
          'Perfect for your primary style',
          'Matches your color preferences',
          'From preferred brand COS',
        ],
        affiliateLink: 'https://example.com/product/003',
      },
      {
        id: 'prod-004',
        name: 'Cashmere Blend Crewneck Sweater',
        brand: 'Everlane',
        price: 125,
        originalPrice: 150,
        image: '🧥',
        category: 'Tops',
        description: 'Soft cashmere blend in neutral tones',
        inStock: true,
        styles: ['Minimalist Contemporary', 'Classic'],
        colors: ['Beige', 'Grey'],
        occasions: ['Work', 'Social Outings'],
        matchScore: 88,
        matchReasons: [
          'Quality investment piece',
          'Matches your aesthetic',
          'Within budget range',
        ],
        affiliateLink: 'https://example.com/product/004',
      },
      {
        id: 'prod-005',
        name: 'Structured Leather Tote',
        brand: 'COS',
        price: 95,
        image: '👜',
        category: 'Accessories',
        description: 'Minimalist tote bag with premium leather',
        inStock: true,
        styles: ['Minimalist Contemporary'],
        colors: ['Black'],
        occasions: ['Work', 'Everyday Casual'],
        matchScore: 87,
        matchReasons: [
          'Complements your wardrobe',
          'Professional and versatile',
          'Preferred brand',
        ],
        affiliateLink: 'https://example.com/product/005',
      },
      {
        id: 'prod-006',
        name: 'Merino Wool Cardigan',
        brand: 'Uniqlo',
        price: 79,
        image: '🧶',
        category: 'Tops',
        description: 'Lightweight layering piece in classic colors',
        inStock: false,
        styles: ['Classic', 'Urban Casual'],
        colors: ['Navy', 'Grey'],
        occasions: ['Everyday Casual', 'Work'],
        matchScore: 85,
        matchReasons: [
          'Great for layering',
          'Budget friendly',
          'Classic style match',
        ],
        affiliateLink: 'https://example.com/product/006',
      },
      {
        id: 'prod-007',
        name: 'Tailored Wool Trousers',
        brand: 'COS',
        price: 135,
        image: '👔',
        category: 'Bottoms',
        description: 'Modern tailored fit in premium wool',
        inStock: true,
        styles: ['Minimalist Contemporary', 'Classic'],
        colors: ['Black', 'Grey'],
        occasions: ['Work'],
        matchScore: 84,
        matchReasons: [
          'Professional wardrobe staple',
          'Matches your style',
          'Quality construction',
        ],
        affiliateLink: 'https://example.com/product/007',
      },
      {
        id: 'prod-008',
        name: 'Classic Analog Watch',
        brand: 'Everlane',
        price: 145,
        image: '⌚',
        category: 'Accessories',
        description: 'Minimalist timepiece with leather strap',
        inStock: true,
        styles: ['Minimalist Contemporary'],
        colors: ['Black', 'Brown'],
        occasions: ['Work', 'Social Outings'],
        matchScore: 83,
        matchReasons: [
          'Timeless accessory',
          'Matches aesthetic',
          'Investment piece',
        ],
        affiliateLink: 'https://example.com/product/008',
      },
    ];

    setProducts(mockProducts);
    setIsLoading(false);
  };

  const applyFilters = () => {
    let filtered = [...products];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (selectedPriceRange !== 'all') {
      const [min, max] = selectedPriceRange.split('-').map(Number);
      filtered = filtered.filter(p => p.price >= min && p.price <= max);
    }

    filtered.sort((a, b) => {
      if (sortBy === 'match') return b.matchScore - a.matchScore;
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });

    setFilteredProducts(filtered);
  };

  const addToCart = async (product: Product) => {
    if (!cart.find(p => p.id === product.id)) {
      setCart([...cart, product]);
      await analyticsService.trackAddToCart('user_1', product.id, product.price);
    }
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(p => p.id !== productId));
  };

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];
  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: '0-100', label: 'Under $100' },
    { value: '100-150', label: '$100 - $150' },
    { value: '150-300', label: 'Over $150' },
  ];

  const totalCartValue = cart.reduce((sum, p) => sum + p.price, 0);

  if (!activeProfile) {
    return (
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8 text-center">
        <ShoppingBag className="w-16 h-16 text-purple-600 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Complete Your Taste Profile
        </h3>
        <p className="text-gray-600">
          Take the AI quiz to get personalized shopping recommendations
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 text-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-3xl font-bold mb-2">Your Personalized Shop</h2>
              <p className="text-purple-100">
                {filteredProducts.length} items curated for your {activeProfile.primaryStyle} style
              </p>
            </div>
            <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
              <Sparkles className="w-10 h-10" />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <div className="bg-white/20 rounded-full px-4 py-2 backdrop-blur-sm">
              <span className="text-sm font-medium">Budget: ${activeProfile.priceRange.min}-${activeProfile.priceRange.max}</span>
            </div>
            {activeProfile.brands.slice(0, 3).map(brand => (
              <div key={brand} className="bg-white/20 rounded-full px-4 py-2 backdrop-blur-sm">
                <span className="text-sm font-medium">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="bg-white rounded-3xl shadow-premium p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <Filter className="w-5 h-5" />
            <span className="font-medium">Filters</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2 rounded-full bg-gray-100 border-none focus:ring-2 focus:ring-purple-600"
            >
              <option value="match">Best Match</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 space-y-4 border-t pt-6"
            >
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Category</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        selectedCategory === cat
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {cat === 'all' ? 'All' : cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Price Range</h4>
                <div className="flex flex-wrap gap-2">
                  {priceRanges.map(range => (
                    <button
                      key={range.value}
                      onClick={() => setSelectedPriceRange(range.value)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        selectedPriceRange === range.value
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onAddToCart={() => addToCart(product)}
              onViewDetails={() => onNavigateToProduct?.(product.id)}
              inCart={cart.some(p => p.id === product.id)}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Tag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 right-6 bg-white rounded-3xl shadow-2xl p-6 max-w-md"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">Shopping Cart ({cart.length})</h3>
            <ShoppingBag className="w-6 h-6 text-purple-600" />
          </div>

          <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
            {cart.map(product => (
              <div key={product.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <span className="text-3xl">{product.image}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">{product.name}</p>
                  <p className="text-sm text-gray-600">${product.price}</p>
                </div>
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-purple-600">${totalCartValue}</span>
            </div>
            <button
              onClick={() => onNavigateToCheckout?.(cart)}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-full font-semibold hover:shadow-lg transition-all"
            >
              Checkout
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

interface ProductCardProps {
  product: Product;
  index: number;
  onAddToCart: () => void;
  onViewDetails: () => void;
  inCart: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index, onAddToCart, onViewDetails, inCart }) => {
  const interactions = useInteractions(product.id, 'product');

  const handleViewDetails = async () => {
    await analyticsService.trackProductClick('user_1', product.id, product.matchScore);
    onViewDetails();
  };

  const handleAddToCart = async () => {
    await analyticsService.trackProductClick('user_1', product.id, product.matchScore);
    onAddToCart();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden border-2 border-gray-200 hover:border-purple-600 transition-all hover:shadow-xl relative group"
    >
      {product.originalPrice && (
        <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10">
          SALE
        </div>
      )}

      {!product.inStock && (
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-10">
          <span className="bg-white px-6 py-3 rounded-full font-semibold text-gray-900">
            Out of Stock
          </span>
        </div>
      )}

      <div className="aspect-square bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center relative">
        <span className="text-8xl">{product.image}</span>
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={interactions.toggleLike}
            className="bg-white rounded-full p-2 shadow-lg hover:scale-110 transition-transform"
          >
            <Heart className={`w-5 h-5 ${interactions.liked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
          </button>
          <button
            onClick={() => interactions.recordShare('internal')}
            className="bg-white rounded-full p-2 shadow-lg hover:scale-110 transition-transform"
          >
            <Share2 className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="p-5">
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

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

        <div className="flex flex-wrap gap-1 mb-3">
          {product.matchReasons.slice(0, 2).map((reason, idx) => (
            <div key={idx} className="flex items-start gap-1 text-xs text-gray-600">
              <div className="w-1 h-1 rounded-full bg-purple-600 mt-1.5" />
              <span className="line-clamp-1">{reason}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t">
          <div>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through mr-2">
                ${product.originalPrice}
              </span>
            )}
            <span className="text-2xl font-bold text-gray-900">${product.price}</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleViewDetails}
              className="px-4 py-2 rounded-full text-sm font-medium text-purple-600 hover:bg-purple-50 transition-colors"
            >
              View
            </button>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock || inCart}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                inCart
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  : product.inStock
                  ? 'bg-purple-600 text-white hover:bg-purple-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            >
              {inCart ? 'In Cart' : 'Add to Cart'}
            </button>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
          <Heart className="w-4 h-4" />
          <span>{interactions.likeCount} likes</span>
          <span className="mx-2">•</span>
          <Share2 className="w-4 h-4" />
          <span>{interactions.shareCount} shares</span>
        </div>
      </div>
    </motion.div>
  );
};
