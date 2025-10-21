import React, { useState } from 'react';
import { ShoppingBag, ExternalLink, Star, Tag, TrendingUp, Package, Clock, CheckCircle, Sparkles } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  inStock: boolean;
  affiliateId?: string;
  brandId?: string;
}

interface CloneCapsule {
  id: string;
  title: string;
  description: string;
  highlight: {
    id: string;
    thumbnailUrl: string;
    creator: {
      name: string;
      avatar: string;
      isVerified: boolean;
    };
    type: 'outfit' | 'experience' | 'space' | 'recipe';
  };
  products: Product[];
  aiDetection: {
    confidence: number;
    detectedAt: string;
    verifiedBy: 'ai' | 'creator' | 'brand';
  };
  pricing: {
    total: number;
    savings?: number;
    bundleDiscount?: number;
  };
  availability: {
    instantCheckout: boolean;
    deliveryEstimate?: string;
    stockStatus: 'in_stock' | 'low_stock' | 'pre_order';
  };
  engagement: {
    purchases: number;
    saves: number;
    clones: number;
  };
}

export const CloneCapsule: React.FC = () => {
  const [capsules] = useState<CloneCapsule[]>([
    {
      id: 'capsule_1',
      title: 'Burna Boy Concert Look',
      description: 'Complete outfit from the Lagos performance. Red Prada mini dress + accessories.',
      highlight: {
        id: 'highlight_1',
        thumbnailUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
        creator: {
          name: 'Zara Williams',
          avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
          isVerified: true
        },
        type: 'outfit'
      },
      products: [
        {
          id: 'prod_1',
          name: 'Mini Red Dress',
          brand: 'Prada',
          price: 2400,
          imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=200',
          inStock: true,
          brandId: 'prada_official'
        },
        {
          id: 'prod_2',
          name: 'Gold Chain Necklace',
          brand: 'Cartier',
          price: 850,
          imageUrl: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=200',
          inStock: true,
          affiliateId: 'cartier_aff_123'
        },
        {
          id: 'prod_3',
          name: 'Black Strappy Heels',
          brand: 'Jimmy Choo',
          price: 795,
          originalPrice: 995,
          imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=200',
          inStock: true,
          affiliateId: 'jimmychoo_aff_456'
        }
      ],
      aiDetection: {
        confidence: 0.96,
        detectedAt: '2025-10-16T14:32:00Z',
        verifiedBy: 'creator'
      },
      pricing: {
        total: 4045,
        savings: 200,
        bundleDiscount: 150
      },
      availability: {
        instantCheckout: true,
        deliveryEstimate: '2-3 days',
        stockStatus: 'in_stock'
      },
      engagement: {
        purchases: 234,
        saves: 1890,
        clones: 567
      }
    },
    {
      id: 'capsule_2',
      title: 'Tokyo Minimalist Setup',
      description: 'Complete home office setup from the viral Tokyo apartment tour.',
      highlight: {
        id: 'highlight_2',
        thumbnailUrl: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
        creator: {
          name: 'Yuki Tanaka',
          avatar: 'https://images.pexels.com/photos/2787341/pexels-photo-2787341.jpeg',
          isVerified: true
        },
        type: 'space'
      },
      products: [
        {
          id: 'prod_4',
          name: 'Wooden Desk',
          brand: 'MUJI',
          price: 450,
          imageUrl: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=200',
          inStock: true,
          brandId: 'muji_official'
        },
        {
          id: 'prod_5',
          name: 'Ergonomic Chair',
          brand: 'Herman Miller',
          price: 1299,
          originalPrice: 1499,
          imageUrl: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=200',
          inStock: true,
          affiliateId: 'hm_aff_789'
        },
        {
          id: 'prod_6',
          name: 'LED Desk Lamp',
          brand: 'Dyson',
          price: 599,
          imageUrl: 'https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=200',
          inStock: true,
          brandId: 'dyson_official'
        }
      ],
      aiDetection: {
        confidence: 0.94,
        detectedAt: '2025-10-15T09:18:00Z',
        verifiedBy: 'ai'
      },
      pricing: {
        total: 2348,
        savings: 200
      },
      availability: {
        instantCheckout: true,
        deliveryEstimate: '5-7 days',
        stockStatus: 'in_stock'
      },
      engagement: {
        purchases: 189,
        saves: 2340,
        clones: 445
      }
    },
    {
      id: 'capsule_3',
      title: 'Paris Café Breakfast',
      description: 'Recreate the viral Paris morning routine at home. Premium ingredients delivered.',
      highlight: {
        id: 'highlight_3',
        thumbnailUrl: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
        creator: {
          name: 'Marie Laurent',
          avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
          isVerified: true
        },
        type: 'recipe'
      },
      products: [
        {
          id: 'prod_7',
          name: 'French Press',
          brand: 'Bodum',
          price: 45,
          imageUrl: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=200',
          inStock: true,
          affiliateId: 'bodum_aff_321'
        },
        {
          id: 'prod_8',
          name: 'Artisan Coffee Beans',
          brand: 'Café Kitsuné',
          price: 28,
          imageUrl: 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=200',
          inStock: true,
          brandId: 'kitsune_official'
        },
        {
          id: 'prod_9',
          name: 'Croissant Kit',
          brand: "L'Atelier Paris",
          price: 35,
          imageUrl: 'https://images.pexels.com/photos/3943885/pexels-photo-3943885.jpeg?auto=compress&cs=tinysrgb&w=200',
          inStock: true,
          brandId: 'atelier_official'
        }
      ],
      aiDetection: {
        confidence: 0.91,
        detectedAt: '2025-10-14T07:45:00Z',
        verifiedBy: 'brand'
      },
      pricing: {
        total: 108,
        bundleDiscount: 12
      },
      availability: {
        instantCheckout: true,
        deliveryEstimate: 'Next day',
        stockStatus: 'in_stock'
      },
      engagement: {
        purchases: 567,
        saves: 3400,
        clones: 892
      }
    }
  ]);

  const [selectedCapsule, setSelectedCapsule] = useState<string | null>(null);

  const handleAddToCart = (capsule: CloneCapsule) => {
    console.log('Adding to cart:', capsule);
  };

  const getStockStatusBadge = (status: string) => {
    switch (status) {
      case 'in_stock':
        return { text: 'In Stock', color: 'bg-green-500' };
      case 'low_stock':
        return { text: 'Low Stock', color: 'bg-amber-500' };
      case 'pre_order':
        return { text: 'Pre-Order', color: 'bg-blue-500' };
      default:
        return { text: 'Available', color: 'bg-gray-500' };
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Package className="w-6 h-6 text-blue-500" />
            Clone Capsule™
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Shop the exact look with one tap
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {capsules.map((capsule) => {
          const stockBadge = getStockStatusBadge(capsule.availability.stockStatus);
          const isExpanded = selectedCapsule === capsule.id;

          return (
            <div
              key={capsule.id}
              className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div
                className="relative aspect-[16/9] cursor-pointer"
                onClick={() => setSelectedCapsule(isExpanded ? null : capsule.id)}
              >
                <img
                  src={capsule.highlight.thumbnailUrl}
                  alt={capsule.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className="bg-blue-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                    <ShoppingBag className="w-3 h-3" />
                    <span>CLONE CAPSULE</span>
                  </div>
                  <div className={`${stockBadge.color} text-white px-3 py-1.5 rounded-full text-xs font-bold`}>
                    {stockBadge.text}
                  </div>
                </div>

                <div className="absolute top-4 right-4 bg-pink-600 px-3 py-1.5 rounded-full shadow-lg">
                  <div className="flex items-center gap-1">
                    <Sparkles className="w-4 h-4 text-white" />
                    <span className="text-sm font-bold text-white">
                      {Math.round(capsule.aiDetection.confidence * 100)}% Match
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={capsule.highlight.creator.avatar}
                      alt={capsule.highlight.creator.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-white"
                    />
                    <div>
                      <p className="text-white font-semibold text-sm">
                        {capsule.highlight.creator.name}
                      </p>
                      <p className="text-white/80 text-xs uppercase">{capsule.highlight.type}</p>
                    </div>
                  </div>

                  <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
                    <p className="text-white font-bold text-lg">
                      ${capsule.pricing.total.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {capsule.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {capsule.description}
                </p>

                {capsule.pricing.savings && (
                  <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded-lg mb-3 flex items-center gap-2">
                    <Tag className="w-4 h-4 text-green-600 dark:text-green-400" />
                    <span className="text-sm font-semibold text-green-700 dark:text-green-300">
                      Save ${capsule.pricing.savings}
                      {capsule.pricing.bundleDiscount && ` + $${capsule.pricing.bundleDiscount} bundle discount`}
                    </span>
                  </div>
                )}

                {isExpanded && (
                  <div className="mb-4 space-y-3 animate-fade-in">
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                      <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">
                        Products Included ({capsule.products.length})
                      </p>
                      <div className="space-y-2">
                        {capsule.products.map((product) => (
                          <div
                            key={product.id}
                            className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                          >
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                {product.name}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">{product.brand}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-gray-900 dark:text-white">
                                ${product.price}
                              </p>
                              {product.originalPrice && (
                                <p className="text-xs text-gray-500 line-through">
                                  ${product.originalPrice}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {capsule.availability.deliveryEstimate && (
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Clock className="w-4 h-4" />
                        <span>Delivery: {capsule.availability.deliveryEstimate}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700 mb-3">
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <ShoppingBag className="w-4 h-4" />
                      <span>{capsule.engagement.purchases}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      <span>{capsule.engagement.saves.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>{capsule.engagement.clones}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedCapsule(isExpanded ? null : capsule.id)}
                    className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-full font-bold hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                  >
                    {isExpanded ? 'Hide Details' : 'View Details'}
                  </button>
                  <button
                    onClick={() => handleAddToCart(capsule)}
                    className="flex-1 bg-blue-500 text-white px-4 py-3 rounded-full font-bold hover:bg-blue-600 transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Clone Now</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
