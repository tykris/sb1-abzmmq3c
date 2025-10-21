import React, { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  rating?: number;
  reviewCount?: number;
  tags?: string[];
}

interface ProductRecommendationsProps {
  userId?: string;
  currentProductId?: string;
  recommendationType: 'similar' | 'trending' | 'personalized' | 'frequently-bought-together';
  maxItems?: number;
  onProductClick?: (productId: string) => void;
  onAddToCart?: (productId: string) => void;
}

export const ProductRecommendations: React.FC<ProductRecommendationsProps> = ({
  userId,
  currentProductId,
  recommendationType,
  maxItems = 6,
  onProductClick,
  onAddToCart
}) => {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecommendations();
  }, [recommendationType, currentProductId, userId]);

  const loadRecommendations = async () => {
    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 800));

    const mockProducts: Product[] = [
      {
        id: 'rec-1',
        name: 'Classic Leather Loafers',
        brand: 'Prada',
        price: 890,
        image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
        rating: 4.8,
        reviewCount: 127,
        tags: ['Fashion', 'Footwear', 'Luxury']
      },
      {
        id: 'rec-2',
        name: 'Silk Pocket Square',
        brand: 'Hermès',
        price: 195,
        image: 'https://images.pexels.com/photos/1261820/pexels-photo-1261820.jpeg',
        rating: 4.9,
        reviewCount: 84,
        tags: ['Fashion', 'Accessories']
      },
      {
        id: 'rec-3',
        name: 'Italian Leather Belt',
        brand: 'Gucci',
        price: 420,
        image: 'https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg',
        rating: 4.7,
        reviewCount: 203,
        tags: ['Fashion', 'Accessories', 'Luxury']
      },
      {
        id: 'rec-4',
        name: 'Designer Sunglasses',
        brand: 'Ray-Ban',
        price: 210,
        image: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg',
        rating: 4.6,
        reviewCount: 456,
        tags: ['Fashion', 'Accessories']
      },
      {
        id: 'rec-5',
        name: 'Minimalist Watch',
        brand: 'Daniel Wellington',
        price: 199,
        image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg',
        rating: 4.5,
        reviewCount: 312,
        tags: ['Fashion', 'Accessories', 'Watches']
      },
      {
        id: 'rec-6',
        name: 'Leather Card Holder',
        brand: 'Louis Vuitton',
        price: 340,
        image: 'https://images.pexels.com/photos/2783873/pexels-photo-2783873.jpeg',
        rating: 4.8,
        reviewCount: 189,
        tags: ['Fashion', 'Accessories', 'Luxury']
      }
    ];

    setRecommendations(mockProducts.slice(0, maxItems));
    setLoading(false);
  };

  const getTitle = () => {
    switch (recommendationType) {
      case 'similar':
        return 'Similar Products';
      case 'trending':
        return 'Trending Now';
      case 'personalized':
        return 'Recommended for You';
      case 'frequently-bought-together':
        return 'Frequently Bought Together';
      default:
        return 'You May Also Like';
    }
  };

  const getIcon = () => {
    switch (recommendationType) {
      case 'similar':
        return <Eye className="w-5 h-5" />;
      case 'trending':
        return <TrendingUp className="w-5 h-5" />;
      case 'personalized':
        return <Sparkles className="w-5 h-5" />;
      case 'frequently-bought-together':
        return <ShoppingBag className="w-5 h-5" />;
      default:
        return <Heart className="w-5 h-5" />;
    }
  };

  if (loading) {
    return (
      <div className="py-8">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-5 h-5 bg-white/20 rounded animate-pulse"></div>
          <div className="h-6 w-48 bg-white/20 rounded animate-pulse"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-square bg-white/10 rounded-xl animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="text-blue-400">
            {getIcon()}
          </div>
          <h2 className="text-2xl font-bold text-white">{getTitle()}</h2>
        </div>
        {recommendationType === 'personalized' && (
          <span className="text-sm text-white/60 flex items-center gap-1">
            <Sparkles className="w-4 h-4" />
            AI Powered
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {recommendations.map((product) => (
          <Card
            key={product.id}
            padding="none"
            className="overflow-hidden group cursor-pointer hover:scale-105 transition-transform"
          >
            <div
              className="relative aspect-square overflow-hidden"
              onClick={() => onProductClick?.(product.id)}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-3 space-y-2">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full text-xs"
                    onClick={(e) => {
                      e.stopPropagation();
                      onProductClick?.(product.id);
                    }}
                  >
                    Quick View
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs bg-white/10 border-white/20 hover:bg-white/20"
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart?.(product.id);
                    }}
                  >
                    <ShoppingBag className="w-3 h-3 mr-1" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>

            <div className="p-3">
              <div className="text-xs text-white/60 mb-1">{product.brand}</div>
              <h3 className="font-semibold text-white text-sm line-clamp-2 mb-2">
                {product.name}
              </h3>

              {product.rating && (
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-white">{product.rating}</span>
                  <span className="text-xs text-white/40">({product.reviewCount})</span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-white">${product.price}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart?.(product.id);
                  }}
                  className="p-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition-colors"
                >
                  <ShoppingBag className="w-4 h-4 text-blue-400" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {recommendationType === 'personalized' && (
        <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-xl">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-blue-400 mt-0.5" />
            <div>
              <h4 className="font-semibold text-white mb-1">Why these recommendations?</h4>
              <p className="text-sm text-white/60">
                Based on your browsing history, saved items, and products from POVs you've cloned.
                Our AI learns from your taste preferences to show you products you'll love.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductRecommendations;
