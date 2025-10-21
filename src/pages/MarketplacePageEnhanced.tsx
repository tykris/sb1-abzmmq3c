import React, { useState, useEffect } from 'react';
import { ShoppingBag, Package, TrendingUp, Search, ShoppingCart, X, Plus, Minus, Trash2 } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import EnhancedProductSheet from '../components/EnhancedProductSheet';
import UniversalCheckout from '../components/UniversalCheckout';

export const MarketplacePageEnhanced: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'catalogue' | 'affiliate' | 'cart'>('catalogue');
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const userId = 'demo-user-123';

  const { products, loading: productsLoading } = useProducts({
    category: selectedCategory,
    search: searchQuery || undefined
  });

  const {
    cartItems,
    loading: cartLoading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
    itemCount
  } = useCart(userId);

  const categories = ['Fashion', 'Beauty', 'Home', 'Tech', 'Wellness', 'Food'];

  const handleAddToCart = async (product: any, size?: string, color?: string) => {
    try {
      await addToCart(product.id, undefined, 1);
      alert(`Added ${product.name} to cart!`);
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add to cart');
    }
  };

  const handleCheckout = () => {
    setShowCart(false);
    setShowCheckout(true);
  };

  const handleOrderComplete = (order: any) => {
    console.log('Order completed:', order);
    clearCart();
    setShowCheckout(false);
    alert(`Order ${order.id} completed! Total: $${order.total.toFixed(2)}`);
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-black/95 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-light text-white mb-1">Marketplace</h1>
              <p className="text-white/60 text-sm">Shop curated products from verified brands</p>
            </div>
            <button
              onClick={() => setShowCart(true)}
              className="relative p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
            >
              <ShoppingCart className="w-6 h-6 text-white" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 pb-32">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory(undefined)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
              !selectedCategory
                ? 'bg-white text-black'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-white text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {productsLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-12 h-12 border-4 border-white/20 border-t-white rounded-full mx-auto"></div>
            <p className="text-white/60 mt-4">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <Card padding="lg" className="text-center">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No products found</h3>
            <p className="text-white/60">Try adjusting your filters or search query</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Card
                key={product.id}
                padding="none"
                className="overflow-hidden group cursor-pointer hover:scale-105 transition-transform"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.images[0] || 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg'}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-4 left-4 right-4">
                      <Button
                        variant="primary"
                        size="sm"
                        className="w-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                        }}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-white/60">{product.brand?.name || 'Unknown Brand'}</span>
                    {product.rating && (
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400">★</span>
                        <span className="text-sm text-white">{product.rating}</span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-semibold text-white mb-2 line-clamp-1">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-white">${product.base_price}</span>
                    {product.stock_level > 0 ? (
                      <span className="text-xs text-green-400">In Stock</span>
                    ) : (
                      <span className="text-xs text-red-400">Out of Stock</span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Product Sheet Modal */}
      {selectedProduct && (
        <EnhancedProductSheet
          product={{
            ...selectedProduct,
            images: selectedProduct.images || ['https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg'],
            brand: selectedProduct.brand?.name || 'Unknown Brand',
            price: selectedProduct.base_price,
            stockLevel: selectedProduct.stock_level,
            features: selectedProduct.features || [],
            sizes: [],
            colors: []
          }}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(product, size, color) => {
            handleAddToCart(selectedProduct, size, color);
            setSelectedProduct(null);
          }}
          onBuyNow={(product, size, color) => {
            handleAddToCart(selectedProduct, size, color);
            setSelectedProduct(null);
            setShowCheckout(true);
          }}
        />
      )}

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" onClick={() => setShowCart(false)}>
          <div
            className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-black border-l border-white/10 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-black/95 backdrop-blur-lg border-b border-white/10 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Shopping Cart ({itemCount})</h2>
                <button
                  onClick={() => setShowCart(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            {cartLoading ? (
              <div className="p-8 text-center">
                <div className="animate-spin w-12 h-12 border-4 border-white/20 border-t-white rounded-full mx-auto"></div>
                <p className="text-white/60 mt-4">Loading cart...</p>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="p-8 text-center">
                <ShoppingCart className="w-16 h-16 text-white/20 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Your cart is empty</h3>
                <p className="text-white/60 mb-6">Add some items to get started!</p>
                <Button variant="primary" onClick={() => setShowCart(false)}>
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <>
                <div className="p-4 space-y-4">
                  {cartItems.map((item) => (
                    <Card key={item.id} padding="sm" className="flex gap-4">
                      <img
                        src={item.product?.images?.[0] || 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg'}
                        alt={item.product?.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-white text-sm">{item.product?.name}</h4>
                        <p className="text-xs text-white/60">{item.product?.brand?.name}</p>
                        <p className="text-lg font-bold text-white mt-1">${item.product?.base_price}</p>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1 text-red-400 hover:bg-red-400/10 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 bg-white/10 hover:bg-white/20 rounded"
                          >
                            <Minus className="w-3 h-3 text-white" />
                          </button>
                          <span className="w-6 text-center text-white font-medium text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 bg-white/10 hover:bg-white/20 rounded"
                          >
                            <Plus className="w-3 h-3 text-white" />
                          </button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="sticky bottom-0 bg-black/95 backdrop-blur-lg border-t border-white/10 p-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-semibold text-white">Total</span>
                    <span className="text-2xl font-bold text-white">${cartTotal.toFixed(2)}</span>
                  </div>
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={handleCheckout}
                  >
                    Checkout
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <UniversalCheckout
          items={cartItems.map(item => ({
            product: {
              id: item.product_id,
              name: item.product?.name || '',
              brand: item.product?.brand?.name || '',
              price: item.product?.base_price || 0,
              image: item.product?.images?.[0] || ''
            },
            quantity: item.quantity
          }))}
          walletBalance={500}
          onComplete={handleOrderComplete}
          onClose={() => setShowCheckout(false)}
        />
      )}
    </div>
  );
};
