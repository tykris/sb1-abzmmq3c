import React, { useState } from 'react';
import { ShoppingBag, Share2, Package, ArrowLeft, Store as StoreIcon, Sparkles } from 'lucide-react';
// import ShoppableIcon from '../components/ShoppableIcon';
import ShoppableItemDetail from '../components/ShoppableItemDetail';
import ShoppableItemModal from '../components/ShoppableItemModal';
import SharePopup from '../components/SharePopup';
import ServiceDetails from '../components/ServiceDetails';
// import ShoppableIconMockup from '../components/ShoppableIconMockup';
import StoreManager from '../components/StoreManager';
import StoreView from '../components/StoreView';
import StyleInsights from '../components/StyleInsights';
import { ShoppableItem, StoreItem, Store as StoreType } from '../types';

interface ShoppableDemoPageProps {
  onBack?: () => void;
}

export const ShoppableDemoPage: React.FC<ShoppableDemoPageProps> = ({ onBack }) => {
  const [showItemDetail, setShowItemDetail] = useState(false);
  const [showItemModal, setShowItemModal] = useState(false);
  const [showServiceDetail, setShowServiceDetail] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showStoreManager, setShowStoreManager] = useState(false);
  const [showStoreView, setShowStoreView] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ShoppableItem | null>(null);

  const mockShoppableItems: ShoppableItem[] = [
    {
      id: 'item-1',
      storeNumber: 'GUCCI-STORE-001',
      productNumber: 'GUCCI-BAG-12345',
      name: 'Gucci Marmont Bag',
      description: 'Luxury leather shoulder bag with iconic GG hardware',
      price: 2500,
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
      url: '#',
      brand: 'Gucci',
      category: 'bags',
      type: 'product'
    },
    {
      id: 'item-2',
      storeNumber: 'DIOR-STORE-001',
      productNumber: 'DIOR-DRESS-67890',
      name: 'Dior Evening Gown',
      description: 'Elegant silk evening dress with embellishments',
      price: 4200,
      image: 'https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg',
      url: '#',
      brand: 'Dior',
      category: 'dresses',
      type: 'product'
    },
    {
      id: 'item-3',
      storeNumber: 'PRADA-STORE-001',
      productNumber: 'PRADA-SHOES-24680',
      name: 'Prada Heels',
      description: 'Classic leather pumps with signature triangle logo',
      price: 850,
      image: 'https://images.pexels.com/photos/1375736/pexels-photo-1375736.jpeg',
      url: '#',
      brand: 'Prada',
      category: 'shoes',
      type: 'product'
    }
  ];

  const mockServiceItem: StoreItem = {
    id: 'service-1',
    name: 'Personal Styling Session',
    description: 'One-on-one styling consultation with expert fashion advisor',
    price: 250,
    type: 'service',
    images: ['https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg'],
    serviceDetails: {
      duration: 120,
      location: 'Beverly Hills Studio',
      provider: 'Style Expert Pro'
    }
  };

  // Mock Store Data
  const mockStore: StoreType = {
    id: 'store-demo-001',
    storeNumber: 'DEMO-STORE-001',
    name: 'Luxury Fashion Demo Store',
    type: 'brand',
    category: 'fashion',
    products: [],
    items: mockShoppableItems.map(item => ({
      ...item,
      analytics: {
        views: Math.floor(Math.random() * 10000),
        sales: Math.floor(Math.random() * 500),
        saves: Math.floor(Math.random() * 1000),
        purchases: Math.floor(Math.random() * 300),
        highlightAppearances: Math.floor(Math.random() * 50)
      }
    })) as StoreItem[],
    analytics: {
      totalSales: 1250,
      totalRevenue: 125000,
      viewCount: 45000,
      averageRating: 4.8,
      averageOrderValue: 850
    }
  };

  // Mock Style Insights
  const mockInsights = [
    {
      type: 'trend' as const,
      title: 'Luxury Bags Trending Up',
      description: 'Designer handbags are seeing a 35% increase in interest this season, particularly structured styles with metallic accents.',
      confidence: 92,
      tags: ['luxury', 'handbags', 'metallic', 'structured'],
      source: 'Fashion Analytics AI'
    },
    {
      type: 'recommendation' as const,
      title: 'Complete Your Evening Look',
      description: 'Based on your selections, we recommend adding statement jewelry and a clutch to complete your ensemble.',
      confidence: 88,
      tags: ['evening wear', 'accessories', 'formal'],
      source: 'Style Recommendation Engine'
    },
    {
      type: 'analysis' as const,
      title: 'Your Style Profile',
      description: 'Your preferences indicate a classic, elegant style with a focus on timeless luxury pieces and sophisticated silhouettes.',
      confidence: 95,
      tags: ['classic', 'elegant', 'timeless', 'luxury'],
      source: 'Personal Style AI'
    }
  ];

  const handleShoppableClick = (item: ShoppableItem) => {
    setSelectedItem(item);
    setShowItemDetail(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Back Button */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-on-dark-secondary hover:text-on-dark transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>
            <h1 className="text-lg font-semibold text-on-dark">Shoppable Demo</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>
      <div className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Shoppable Components Demo
          </h1>
          <p className="text-gray-400 text-lg">
            Explore all shoppable features and components
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Shoppable Icon Demo */}
          <div className="bg-white rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <ShoppingBag className="h-6 w-6 text-white mr-3" />
              <h2 className="text-2xl font-bold text-white">Shoppable Icon</h2>
            </div>
            <p className="text-gray-400 mb-6">
              The shoppable icon appears on content with tagged products
            </p>

            <div className="relative aspect-square bg-gray-800 rounded-xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg"
                alt="Demo content"
                className="w-full h-full object-cover"
              />
              <ShoppableIcon
                items={mockShoppableItems}
                onClick={() => handleShoppableClick(mockShoppableItems[0])}
                className="absolute top-4 right-4"
                size="md"
              />
            </div>
          </div>

          {/* Share Popup Demo */}
          <div className="bg-white rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <Share2 className="h-6 w-6 text-white mr-3" />
              <h2 className="text-2xl font-bold text-white">Share Popup</h2>
            </div>
            <p className="text-gray-400 mb-6">
              Share content across social platforms
            </p>

            <div className="relative">
              <button
                onClick={() => setShowShare(!showShare)}
                className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-medium hover:shadow-lg transition-all border border-white/10"
              >
                Open Share Popup
              </button>

              {showShare && (
                <SharePopup
                  contentId="demo-content-1"
                  contentType="highlight"
                  position="bottom"
                  onClose={() => setShowShare(false)}
                />
              )}
            </div>
          </div>

          {/* Service Details Demo */}
          <div className="bg-white rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <Package className="h-6 w-6 text-white mr-3" />
              <h2 className="text-2xl font-bold text-white">Service Details</h2>
            </div>
            <p className="text-gray-400 mb-6">
              View details for services and experiences
            </p>

            <button
              onClick={() => setShowServiceDetail(true)}
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-medium hover:shadow-lg transition-all border border-white/10"
            >
              View Service Details
            </button>
          </div>

          {/* Shoppable Item Modal Demo */}
          <div className="bg-white rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <ShoppingBag className="h-6 w-6 text-white mr-3" />
              <h2 className="text-2xl font-bold text-white">Item Modal</h2>
            </div>
            <p className="text-gray-400 mb-6">
              Advanced shopping modal with tabs, filtering, and AI recommendations
            </p>

            <button
              onClick={() => setShowItemModal(true)}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-4 rounded-xl font-medium hover:shadow-lg transition-all"
            >
              Open Item Modal
            </button>
          </div>

          {/* Store Manager Demo */}
          <div className="bg-white rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <StoreIcon className="h-6 w-6 text-white mr-3" />
              <h2 className="text-2xl font-bold text-white">Store Manager</h2>
            </div>
            <p className="text-gray-400 mb-6">
              Manage your store inventory, view analytics, and track performance
            </p>

            <button
              onClick={() => setShowStoreManager(true)}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-4 rounded-xl font-medium hover:shadow-lg transition-all"
            >
              Open Store Manager
            </button>
          </div>

          {/* Store View Demo */}
          <div className="bg-white rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <StoreIcon className="h-6 w-6 text-white mr-3" />
              <h2 className="text-2xl font-bold text-white">Store View</h2>
            </div>
            <p className="text-gray-400 mb-6">
              Browse store products in a clean, organized grid layout
            </p>

            <button
              onClick={() => setShowStoreView(true)}
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-medium hover:shadow-lg transition-all border border-white/10"
            >
              View Store
            </button>
          </div>

          {/* Full Component Mockup */}
          <div className="lg:col-span-2">
            <ShoppableIconMockup />
          </div>
        </div>

        {/* Style Insights Section */}
        <div className="mt-12">
          <div className="flex items-center mb-6">
            <Sparkles className="h-6 w-6 text-blue-500 mr-3" />
            <h2 className="text-3xl font-bold text-white">Style Insights</h2>
          </div>
          <StyleInsights insights={mockInsights} />
        </div>

        {/* Modals */}
        {showItemDetail && selectedItem && (
          <ShoppableItemDetail
            item={selectedItem}
            onClose={() => setShowItemDetail(false)}
          />
        )}

        {showItemModal && (
          <ShoppableItemModal
            items={mockShoppableItems}
            onClose={() => setShowItemModal(false)}
          />
        )}

        {showServiceDetail && (
          <ServiceDetails
            item={mockServiceItem}
            onClose={() => setShowServiceDetail(false)}
          />
        )}

        {showStoreManager && (
          <StoreManager
            store={mockStore}
            onClose={() => setShowStoreManager(false)}
          />
        )}

        {showStoreView && (
          <div className="fixed inset-0 bg-white/95 backdrop-blur-lg z-50 overflow-y-auto p-4">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <StoreIcon className="h-7 w-7 text-blue-500 mr-3" />
                  {mockStore.name}
                </h2>
                <button
                  onClick={() => setShowStoreView(false)}
                  className="text-gray-400 hover:text-white text-lg"
                >
                  ✕
                </button>
              </div>
              <StoreView
                store={mockStore}
                onItemClick={(item) => {
                  setSelectedItem(item as ShoppableItem);
                  setShowItemDetail(true);
                  setShowStoreView(false);
                }}
              />
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
};
