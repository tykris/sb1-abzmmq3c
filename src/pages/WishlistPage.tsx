import React, { useState } from 'react';
import { Heart, ShoppingBag, Trash2, Share2, Filter, Grid, List } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

interface WishlistItem {
  id: string;
  productId: string;
  productName: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  inStock: boolean;
  dateAdded: string;
  category: string;
}

export const WishlistPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());

  const mockWishlist: WishlistItem[] = [
    {
      id: 'wish-1',
      productId: 'prod-1',
      productName: 'Classic Leather Loafers',
      brand: 'Prada',
      price: 890,
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
      inStock: true,
      dateAdded: '2025-10-15',
      category: 'Fashion'
    },
    {
      id: 'wish-2',
      productId: 'prod-2',
      productName: 'Designer Sunglasses',
      brand: 'Ray-Ban',
      price: 210,
      originalPrice: 250,
      image: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg',
      inStock: true,
      dateAdded: '2025-10-14',
      category: 'Fashion'
    },
    {
      id: 'wish-3',
      productId: 'prod-3',
      productName: 'Minimalist Watch',
      brand: 'Daniel Wellington',
      price: 199,
      image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg',
      inStock: false,
      dateAdded: '2025-10-12',
      category: 'Fashion'
    },
    {
      id: 'wish-4',
      productId: 'prod-4',
      productName: 'Silk Pocket Square',
      brand: 'Hermès',
      price: 195,
      image: 'https://images.pexels.com/photos/1261820/pexels-photo-1261820.jpeg',
      inStock: true,
      dateAdded: '2025-10-10',
      category: 'Fashion'
    }
  ];

  const categories = ['all', 'Fashion', 'Beauty', 'Home', 'Tech'];

  const filteredItems = filterCategory === 'all'
    ? mockWishlist
    : mockWishlist.filter(item => item.category === filterCategory);

  const toggleSelection = (itemId: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId);
    } else {
      newSelected.add(itemId);
    }
    setSelectedItems(newSelected);
  };

  const selectAll = () => {
    if (selectedItems.size === filteredItems.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(filteredItems.map(item => item.id)));
    }
  };

  const handleRemoveSelected = () => {
    console.log('Removing items:', Array.from(selectedItems));
    setSelectedItems(new Set());
  };

  const handleAddSelectedToCart = () => {
    console.log('Adding to cart:', Array.from(selectedItems));
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="sticky top-0 z-50 bg-black/95 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-light text-white mb-1">Wishlist</h1>
              <p className="text-white/60 text-sm">{filteredItems.length} item(s) saved</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white/20 text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white/20 text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 pb-32">
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilterCategory(category)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                  filterCategory === category
                    ? 'bg-white text-black'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {selectedItems.size > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-white/60">{selectedItems.size} selected</span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleAddSelectedToCart}
              >
                <ShoppingBag className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRemoveSelected}
                className="border-red-500/30 text-red-400 hover:bg-red-500/10"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Remove
              </Button>
            </div>
          )}
        </div>

        {filteredItems.length === 0 ? (
          <Card padding="lg" className="text-center">
            <Heart className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No items in wishlist</h3>
            <p className="text-white/60 mb-6">Start adding items you love to your wishlist!</p>
            <Button variant="primary">Start Shopping</Button>
          </Card>
        ) : viewMode === 'grid' ? (
          <>
            <div className="flex items-center gap-2 mb-4">
              <input
                type="checkbox"
                checked={selectedItems.size === filteredItems.length}
                onChange={selectAll}
                className="w-4 h-4 rounded border-white/30 bg-white/10"
              />
              <span className="text-sm text-white/60">Select All</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredItems.map((item) => (
                <Card key={item.id} padding="none" className="overflow-hidden group">
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute top-2 left-2">
                      <input
                        type="checkbox"
                        checked={selectedItems.has(item.id)}
                        onChange={() => toggleSelection(item.id)}
                        className="w-5 h-5 rounded border-white/30 bg-white/10 cursor-pointer"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>

                    {!item.inStock && (
                      <div className="absolute top-2 right-2 px-2 py-1 bg-red-500/90 text-white text-xs font-medium rounded">
                        Out of Stock
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-0 left-0 right-0 p-3 space-y-2">
                        <Button
                          variant="primary"
                          size="sm"
                          className="w-full text-xs"
                          disabled={!item.inStock}
                        >
                          <ShoppingBag className="w-3 h-3 mr-1" />
                          Add to Cart
                        </Button>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 text-xs bg-white/10 border-white/20 hover:bg-white/20"
                          >
                            <Share2 className="w-3 h-3 mr-1" />
                            Share
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 text-xs bg-red-500/10 border-red-500/20 hover:bg-red-500/20 text-red-400"
                          >
                            <Trash2 className="w-3 h-3 mr-1" />
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3">
                    <div className="text-xs text-white/60 mb-1">{item.brand}</div>
                    <h3 className="font-semibold text-white text-sm line-clamp-2 mb-2">
                      {item.productName}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-white">${item.price}</span>
                      {item.originalPrice && (
                        <span className="text-sm text-white/40 line-through">
                          ${item.originalPrice}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-white/40 mt-1">
                      Added {new Date(item.dateAdded).toLocaleDateString()}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <input
                type="checkbox"
                checked={selectedItems.size === filteredItems.length}
                onChange={selectAll}
                className="w-4 h-4 rounded border-white/30 bg-white/10"
              />
              <span className="text-sm text-white/60">Select All</span>
            </div>

            {filteredItems.map((item) => (
              <Card key={item.id} padding="sm" className="flex gap-4">
                <input
                  type="checkbox"
                  checked={selectedItems.has(item.id)}
                  onChange={() => toggleSelection(item.id)}
                  className="w-5 h-5 rounded border-white/30 bg-white/10 cursor-pointer mt-2"
                />

                <img
                  src={item.image}
                  alt={item.productName}
                  className="w-24 h-24 object-cover rounded-lg"
                />

                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-white mb-1">{item.productName}</h3>
                      <p className="text-sm text-white/60">{item.brand}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xl font-bold text-white">${item.price}</span>
                        {item.originalPrice && (
                          <span className="text-sm text-white/40 line-through">
                            ${item.originalPrice}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-white/40 mt-1">
                        Added {new Date(item.dateAdded).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      {!item.inStock && (
                        <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs font-medium rounded border border-red-500/30">
                          Out of Stock
                        </span>
                      )}
                      <div className="flex gap-2">
                        <Button
                          variant="primary"
                          size="sm"
                          disabled={!item.inStock}
                        >
                          <ShoppingBag className="w-4 h-4 mr-2" />
                          Add to Cart
                        </Button>
                        <Button variant="outline" size="sm">
                          <Share2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
