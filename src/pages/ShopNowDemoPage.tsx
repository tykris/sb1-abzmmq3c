import React, { useState } from 'react';
import { ArrowLeft, ShoppingBag, Sparkles } from 'lucide-react';
import ImmersiveHighlightViewer from '../components/ImmersiveHighlightViewer';
import UniversalProductExplorer from '../components/UniversalProductExplorer';
import CloneCheckoutFlow from '../components/CloneCheckoutFlow';

interface ShopNowDemoPageProps {
  onBack: () => void;
}

export default function ShopNowDemoPage({ onBack }: ShopNowDemoPageProps) {
  const [currentView, setCurrentView] = useState<'demo' | 'highlight' | 'product' | 'checkout'>('demo');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [cartProducts, setCartProducts] = useState<any[]>([]);

  const mockProducts = [
    {
      id: 'prod1',
      name: 'Red Silk Mini Dress',
      brand: 'Prada',
      price: 2850,
      imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      inStock: true,
      cloneCount: 2340,
      category: 'dress',
      color: 'red',
      material: 'silk',
      culturalOrigin: 'Italy'
    },
    {
      id: 'prod2',
      name: 'Black Leather Heels',
      brand: 'Balenciaga',
      price: 950,
      imageUrl: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800',
      inStock: true,
      cloneCount: 1567,
      category: 'shoes',
      color: 'black',
      material: 'leather'
    },
    {
      id: 'prod3',
      name: 'Gold Chain Bag',
      brand: 'Bottega Veneta',
      price: 1850,
      imageUrl: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
      inStock: true,
      cloneCount: 892,
      category: 'accessories',
      color: 'gold',
      material: 'leather'
    }
  ];

  const mockSourceContent = {
    id: 'highlight1',
    title: 'Milan Fashion Week Street Style',
    creatorName: 'Sofia Milano',
    creatorId: 'creator1'
  };

  const handleProductClick = (productId: string) => {
    const product = mockProducts.find(p => p.id === productId);
    if (product) {
      setSelectedProduct(product);
      setCurrentView('product');
    }
  };

  const handleAddToCart = (productId: string) => {
    const product = mockProducts.find(p => p.id === productId);
    if (product && !cartProducts.find(p => p.id === productId)) {
      setCartProducts([...cartProducts, product]);
    }
  };

  const handleCheckout = (products: any[]) => {
    setCartProducts(products);
    setCurrentView('checkout');
  };

  const handleCheckoutComplete = (orderId: string) => {
    console.log('Order completed:', orderId);
    setCurrentView('demo');
    setCartProducts([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="fixed top-4 left-4 z-50 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
      >
        <ArrowLeft className="w-5 h-5 text-gray-900" />
      </button>

      {currentView === 'demo' && (
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                Shop Now: Living Product Experience
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transform static products into living, interactive experiences. Every product becomes
                a participatory journey from discovery to purchase.
              </p>
            </div>

            {/* Demo Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Immersive Highlight Viewer Demo */}
              <div
                onClick={() => setCurrentView('highlight')}
                className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all cursor-pointer"
              >
                <div className="relative aspect-video bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl mb-6 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Highlight viewer"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <ShoppingBag className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Immersive Highlight Viewer
                </h3>
                <p className="text-gray-600 mb-4">
                  Cinematic video canvas with interactive product hotspots, peer highlights,
                  and AI context detection.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                    Video Shopping
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    Hotspots
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    Peer Reviews
                  </span>
                </div>
              </div>

              {/* Universal Product Explorer Demo */}
              <div
                onClick={() => {
                  setSelectedProduct(mockProducts[0]);
                  setCurrentView('product');
                }}
                className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all cursor-pointer"
              >
                <div className="relative aspect-video bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-6 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Product explorer"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Universal Product Explorer
                </h3>
                <p className="text-gray-600 mb-4">
                  AI-powered product environment with visual similarity search, cultural TrendMap,
                  and peer styling insights.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    AI Search
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    Cultural Map
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                    AR Try-On
                  </span>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h4 className="font-bold text-gray-900 mb-2">Dynamic Video Canvas</h4>
                <p className="text-sm text-gray-600">
                  Interactive product hotspots appear naturally in motion with AI-detected items
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h4 className="font-bold text-gray-900 mb-2">Peer Highlights</h4>
                <p className="text-sm text-gray-600">
                  See how others wore it with Face Pin verified styling examples
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h4 className="font-bold text-gray-900 mb-2">Live Clone Count</h4>
                <p className="text-sm text-gray-600">
                  Dynamic growth animation showing viral commerce in real-time
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h4 className="font-bold text-gray-900 mb-2">Visual Similarity</h4>
                <p className="text-sm text-gray-600">
                  AI scans catalog and wardrobe for visually similar items across brands
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h4 className="font-bold text-gray-900 mb-2">Cultural TrendMap</h4>
                <p className="text-sm text-gray-600">
                  See where and how items appear across global cultural moments
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h4 className="font-bold text-gray-900 mb-2">Clone Attribution</h4>
                <p className="text-sm text-gray-600">
                  Track purchases in the clone tree with creator royalties
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Immersive Highlight Viewer */}
      {currentView === 'highlight' && (
        <ImmersiveHighlightViewer
          highlightId="highlight1"
          videoUrl="https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4"
          thumbnailUrl="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800"
          title="Milan Fashion Week Street Style"
          creator={{
            id: 'creator1',
            name: 'Sofia Milano',
            avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
            isVerified: true
          }}
          products={mockProducts}
          onClose={() => setCurrentView('demo')}
          onProductClick={handleProductClick}
          onCheckout={handleCheckout}
        />
      )}

      {/* Universal Product Explorer */}
      {currentView === 'product' && selectedProduct && (
        <UniversalProductExplorer
          product={selectedProduct}
          onClose={() => setCurrentView('demo')}
          onAddToCart={handleAddToCart}
          onTryOn={(productId) => {
            console.log('Try on:', productId);
          }}
        />
      )}

      {/* Clone Checkout Flow */}
      {currentView === 'checkout' && cartProducts.length > 0 && (
        <CloneCheckoutFlow
          products={cartProducts}
          sourceContent={mockSourceContent}
          onClose={() => setCurrentView('demo')}
          onComplete={handleCheckoutComplete}
        />
      )}
    </div>
  );
}
