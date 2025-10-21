import React, { useState } from 'react';
import { Shirt, Copy, ShoppingBag, Star, Sparkles, CheckCircle, Plus, Eye, Heart } from 'lucide-react';

interface OutfitItem {
  id: string;
  name: string;
  category: string;
  brand: string;
  imageUrl: string;
  price?: number;
  isOwned: boolean;
  cloneable: boolean;
}

interface WardrobeCapsule {
  id: string;
  title: string;
  description: string;
  season: string;
  creator: {
    id: string;
    name: string;
    avatar: string;
    bio: string;
    isVerified: boolean;
    followerCount: number;
  };
  coverImage: string;
  outfits: {
    id: string;
    name: string;
    occasion: string;
    thumbnailUrl: string;
    items: OutfitItem[];
    aiTags: string[];
  }[];
  stats: {
    totalItems: number;
    clonedCount: number;
    savedCount: number;
    avgPrice: number;
  };
  aiCurated: {
    confidence: number;
    styleProfile: string[];
    recommendations: string;
  };
}

export const WardrobeCapsules: React.FC = () => {
  const [capsules] = useState<WardrobeCapsule[]>([
    {
      id: 'capsule_1',
      title: 'Parisian Minimalist Fall 2025',
      description: 'Timeless pieces for effortless French elegance',
      season: 'Fall 2025',
      creator: {
        id: 'creator_1',
        name: 'Sophie Laurent',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
        bio: 'Parisian stylist & minimalist advocate',
        isVerified: true,
        followerCount: 234000
      },
      coverImage: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      outfits: [
        {
          id: 'outfit_1',
          name: 'Classic Café Look',
          occasion: 'Casual Brunch',
          thumbnailUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
          items: [
            {
              id: 'item_1',
              name: 'Black Turtleneck',
              category: 'Top',
              brand: 'Uniqlo',
              imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=200',
              price: 39,
              isOwned: false,
              cloneable: true
            },
            {
              id: 'item_2',
              name: 'High-Waist Trousers',
              category: 'Bottom',
              brand: 'COS',
              imageUrl: 'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=200',
              price: 89,
              isOwned: false,
              cloneable: true
            },
            {
              id: 'item_3',
              name: 'Leather Loafers',
              category: 'Shoes',
              brand: 'Everlane',
              imageUrl: 'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=200',
              price: 165,
              isOwned: false,
              cloneable: true
            }
          ],
          aiTags: ['Minimalist', 'Timeless', 'French Style', 'Work-to-Dinner']
        },
        {
          id: 'outfit_2',
          name: 'Evening Chic',
          occasion: 'Dinner Date',
          thumbnailUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
          items: [
            {
              id: 'item_4',
              name: 'Silk Blouse',
              category: 'Top',
              brand: 'Sézane',
              imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=200',
              price: 125,
              isOwned: false,
              cloneable: true
            },
            {
              id: 'item_5',
              name: 'Tailored Blazer',
              category: 'Outerwear',
              brand: 'Mango',
              imageUrl: 'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=200',
              price: 149,
              isOwned: false,
              cloneable: true
            }
          ],
          aiTags: ['Elegant', 'Evening Wear', 'Parisian Chic']
        }
      ],
      stats: {
        totalItems: 12,
        clonedCount: 3456,
        savedCount: 8900,
        avgPrice: 95
      },
      aiCurated: {
        confidence: 0.94,
        styleProfile: ['Minimalist', 'Classic', 'French Chic'],
        recommendations: 'Perfect for those who value timeless style over trends'
      }
    },
    {
      id: 'capsule_2',
      title: 'Tokyo Streetwear Essentials',
      description: 'Harajuku-inspired fits with modern edge',
      season: 'All Season',
      creator: {
        id: 'creator_2',
        name: 'Yuki Tanaka',
        avatar: 'https://images.pexels.com/photos/2787341/pexels-photo-2787341.jpeg?auto=compress&cs=tinysrgb&w=100',
        bio: 'Tokyo street style curator',
        isVerified: true,
        followerCount: 189000
      },
      coverImage: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=800',
      outfits: [
        {
          id: 'outfit_3',
          name: 'Harajuku Weekend',
          occasion: 'Street Style',
          thumbnailUrl: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=400',
          items: [
            {
              id: 'item_6',
              name: 'Oversized Hoodie',
              category: 'Top',
              brand: 'Supreme',
              imageUrl: 'https://images.pexels.com/photos/1456705/pexels-photo-1456705.jpeg?auto=compress&cs=tinysrgb&w=200',
              price: 168,
              isOwned: false,
              cloneable: true
            },
            {
              id: 'item_7',
              name: 'Cargo Pants',
              category: 'Bottom',
              brand: 'Carhartt WIP',
              imageUrl: 'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=200',
              price: 110,
              isOwned: false,
              cloneable: true
            },
            {
              id: 'item_8',
              name: 'High-Top Sneakers',
              category: 'Shoes',
              brand: 'Nike',
              imageUrl: 'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=200',
              price: 140,
              isOwned: false,
              cloneable: true
            }
          ],
          aiTags: ['Streetwear', 'Urban', 'Harajuku', 'Casual Cool']
        }
      ],
      stats: {
        totalItems: 18,
        clonedCount: 5678,
        savedCount: 12000,
        avgPrice: 125
      },
      aiCurated: {
        confidence: 0.91,
        styleProfile: ['Streetwear', 'Urban', 'Bold'],
        recommendations: 'Ideal for those who love mixing high and low fashion'
      }
    }
  ]);

  const [expandedCapsule, setExpandedCapsule] = useState<string | null>(null);
  const [clonedItems, setClonedItems] = useState<Set<string>>(new Set());

  const handleCloneOutfit = (outfitId: string, items: OutfitItem[]) => {
    const newCloned = new Set(clonedItems);
    items.forEach(item => newCloned.add(item.id));
    setClonedItems(newCloned);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Shirt className="w-6 h-6 text-blue-500" />
            Wardrobe Capsules
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Browse your favorite creators' closets
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {capsules.map((capsule) => {
          const isExpanded = expandedCapsule === capsule.id;

          return (
            <div
              key={capsule.id}
              className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative aspect-[16/9]">
                <img
                  src={capsule.coverImage}
                  alt={capsule.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className="bg-blue-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                    <Shirt className="w-3 h-3" />
                    <span>WARDROBE</span>
                  </div>
                  <div className="bg-teal-600 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-lg">
                    {capsule.season}
                  </div>
                </div>

                <div className="absolute top-4 right-4 bg-purple-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{Math.round(capsule.aiCurated.confidence * 100)}% AI Match</span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src={capsule.creator.avatar}
                      alt={capsule.creator.name}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-white"
                    />
                    <div>
                      <p className="text-white font-bold text-sm flex items-center gap-1">
                        {capsule.creator.name}
                        {capsule.creator.isVerified && <CheckCircle className="w-3 h-3 text-blue-400" />}
                      </p>
                      <p className="text-white/80 text-xs">
                        {(capsule.creator.followerCount / 1000).toFixed(0)}K followers
                      </p>
                    </div>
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

                <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-2xl mb-3">
                  <p className="text-xs font-semibold text-purple-700 dark:text-purple-300 mb-1">
                    AI Style Profile
                  </p>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {capsule.aiCurated.styleProfile.map((style) => (
                      <span
                        key={style}
                        className="bg-purple-100 dark:bg-purple-800 text-purple-800 dark:text-purple-200 px-2 py-0.5 rounded-full text-xs font-semibold"
                      >
                        {style}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-700 dark:text-gray-300 italic">
                    {capsule.aiCurated.recommendations}
                  </p>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-1">
                    <Shirt className="w-4 h-4" />
                    <span>{capsule.stats.totalItems} items</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Copy className="w-4 h-4" />
                    <span>{capsule.stats.clonedCount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    <span>{capsule.stats.savedCount.toLocaleString()}</span>
                  </div>
                </div>

                {isExpanded && (
                  <div className="space-y-3 mb-4 animate-fade-in">
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                      Outfits ({capsule.outfits.length})
                    </h4>
                    {capsule.outfits.map((outfit) => (
                      <div
                        key={outfit.id}
                        className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-3"
                      >
                        <div className="flex items-start gap-3 mb-3">
                          <img
                            src={outfit.thumbnailUrl}
                            alt={outfit.name}
                            className="w-20 h-20 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <p className="text-sm font-bold text-gray-900 dark:text-white">
                              {outfit.name}
                            </p>
                            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                              {outfit.occasion}
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {outfit.aiTags.map((tag) => (
                                <span
                                  key={tag}
                                  className="bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded-full text-xs"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2 mb-3">
                          {outfit.items.map((item) => {
                            const isCloned = clonedItems.has(item.id);
                            return (
                              <div
                                key={item.id}
                                className="flex items-center gap-2 p-2 bg-white dark:bg-gray-800 rounded-lg"
                              >
                                <img
                                  src={item.imageUrl}
                                  alt={item.name}
                                  className="w-10 h-10 rounded object-cover"
                                />
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">
                                    {item.name}
                                  </p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400">
                                    {item.brand} · ${item.price}
                                  </p>
                                </div>
                                {isCloned ? (
                                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                ) : (
                                  <Plus className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <button
                          onClick={() => handleCloneOutfit(outfit.id, outfit.items)}
                          className="w-full bg-blue-500 text-white px-4 py-2 rounded-full font-bold hover:bg-blue-600 transition-all flex items-center justify-center gap-2"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          <span>Clone This Look</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => setExpandedCapsule(isExpanded ? null : capsule.id)}
                    className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-full font-bold hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                  >
                    {isExpanded ? 'Hide Outfits' : `View ${capsule.outfits.length} Outfits`}
                  </button>
                  <button className="flex-1 bg-blue-500 text-white px-4 py-3 rounded-full font-bold hover:bg-blue-600 transition-all flex items-center justify-center gap-2">
                    <Eye className="w-4 h-4" />
                    <span>Browse Closet</span>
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
