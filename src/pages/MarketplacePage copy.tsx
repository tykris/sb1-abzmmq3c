import React, { useState, useEffect } from 'react';
import { ShoppingBag, Package, TrendingUp, Star, Filter, Crown, Search, ArrowLeft, Shirt, Briefcase, Globe, RefreshCw, Link2, FileText, GitBranch } from 'lucide-react';
import { CommerceCatalogue } from '../components/CommerceCatalogue';
import { AffiliateShoppingInterface } from '../components/AffiliateShoppingInterface';
import { BrandSearchResults } from '../components/BrandSearchResults';
import { CatalogueSearch } from '../components/CatalogueSearch';
import { Navigation } from '../components/Navigation';
import { FloatingActionMenu } from '../components/FloatingActionMenu';
import LivingProductPage from '../components/LivingProductPage';

interface MarketplacePageProps {
  onBack?: () => void;
  onPageChange?: (page: string) => void;
  initialCloneType?: string;
}

export const MarketplacePage: React.FC<MarketplacePageProps> = ({ onBack, onPageChange, initialCloneType }) => {
  const [activeTab, setActiveTab] = useState<'catalogue' | 'affiliate' | 'clone-capsule'>('catalogue');
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [selectedCloneType, setSelectedCloneType] = useState<string | null>(initialCloneType || null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showProductPage, setShowProductPage] = useState(false);

  useEffect(() => {
    if (initialCloneType) {
      setSelectedCloneType(initialCloneType);
    }
  }, [initialCloneType]);

  const cloneTypes = [
    { id: 'product', label: 'Product', icon: Package, color: 'blue' },
    { id: 'outfit', label: 'Outfit', icon: Shirt, color: 'purple' },
    { id: 'service', label: 'Service', icon: Briefcase, color: 'green' },
    { id: 'experience', label: 'Experience', icon: Globe, color: 'orange' },
    { id: 'resale', label: 'Resale', icon: RefreshCw, color: 'yellow' },
    { id: 'affiliate', label: 'Affiliate', icon: Link2, color: 'blue' },
    { id: 'guide', label: 'Guide', icon: FileText, color: 'cyan' },
  ];

  const mockBrands = [
    {
      id: 'brand-1',
      name: 'Nike',
      logo: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=100',
      description: 'Just Do It - Athletic wear and sports equipment',
      followers: 125000,
      products: 450,
      verified: true,
      categories: ['Footwear', 'Apparel', 'Accessories'],
      featured: true
    },
    {
      id: 'brand-2',
      name: 'Gucci',
      logo: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?w=100',
      description: 'Luxury Italian fashion and leather goods',
      followers: 89000,
      products: 320,
      verified: true,
      categories: ['Bags', 'Clothing', 'Accessories'],
      featured: true
    },
    {
      id: 'brand-3',
      name: 'Apple',
      logo: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=100',
      description: 'Think Different - Technology and innovation',
      followers: 250000,
      products: 150,
      verified: true,
      categories: ['Electronics', 'Accessories', 'Audio'],
      featured: false
    }
  ];

  const mockProducts = [
    {
      id: '1',
      name: 'Classic White Sneakers',
      brand: 'Nike',
      price: 120,
      image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'fashion',
      trending: true,
      sales: 234,
      clones: 1240,
      cloneType: 'product' as const
    },
    {
      id: '2',
      name: 'Summer Capsule Outfit',
      brand: 'Zara',
      price: 245,
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'fashion',
      trending: true,
      sales: 189,
      clones: 2340,
      cloneType: 'outfit' as const
    },
    {
      id: '3',
      name: 'Wireless Earbuds',
      brand: 'Sony',
      price: 199,
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'tech',
      trending: true,
      sales: 445,
      clones: 2100,
      cloneType: 'product' as const
    },
    {
      id: '4',
      name: 'Tokyo Food Tour Experience',
      brand: 'Local Guides',
      price: 89,
      image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'experiences',
      trending: true,
      sales: 342,
      clones: 1890,
      cloneType: 'experience' as const
    },
    {
      id: '5',
      name: 'Personal Style Consultation',
      brand: 'StyleLab',
      price: 150,
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'services',
      trending: false,
      sales: 67,
      clones: 234,
      cloneType: 'service' as const
    },
    {
      id: '6',
      name: 'Vintage Leather Jacket',
      brand: 'Resale Collective',
      price: 320,
      image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'fashion',
      trending: true,
      sales: 23,
      clones: 567,
      cloneType: 'resale' as const
    },
    {
      id: '7',
      name: 'Paris Travel Guide 2025',
      brand: 'TravelWise',
      price: 29,
      image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'guides',
      trending: false,
      sales: 890,
      clones: 4230,
      cloneType: 'guide' as const
    },
    {
      id: '8',
      name: 'Sustainable Water Bottle',
      brand: 'Hydro Flask',
      price: 45,
      image: 'https://images.pexels.com/photos/3686769/pexels-photo-3686769.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'lifestyle',
      trending: false,
      sales: 512,
      clones: 890,
      cloneType: 'affiliate' as const
    }
  ];

  const mockAffiliateProducts = mockProducts.map(p => ({
    ...p,
    commission: p.price * 0.15,
    commissionRate: 15,
    affiliateLink: `https://example.com/affiliate/${p.id}`,
    clicks: Math.floor(Math.random() * 500),
    conversions: Math.floor(Math.random() * 50),
    earnings: Math.floor(Math.random() * 200)
  }));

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
            <h1 className="text-lg font-semibold text-on-dark">Marketplace</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8 pt-20 pb-32">
        <div className="mb-8">
          <h1 className="text-4xl font-light text-white mb-2">Marketplace</h1>
          <p className="text-white/70">Discover, shop, and earn from curated products</p>
        </div>

        {/* Clone Type Filter */}
        <div className="mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <GitBranch className="w-5 h-5 text-green-500" />
            <h2 className="text-lg font-semibold text-white">Filter by Clone Type</h2>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedCloneType(null)}
              className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                selectedCloneType === null
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-white/5 text-white/80 hover:bg-white/10'
              }`}
            >
              All Types
            </button>
            {cloneTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedCloneType(type.id)}
                  className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all flex items-center space-x-2 ${
                    selectedCloneType === type.id
                      ? 'bg-green-600 text-white shadow-lg'
                      : 'bg-white/5 text-white/80 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{type.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('catalogue')}
            className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all ${
              activeTab === 'catalogue'
                ? 'bg-white text-black shadow-lg'
                : 'bg-white/5 text-white/80 hover:bg-white/10'
            }`}
          >
            <Package className="w-5 h-5 inline mr-2" />
            Commerce Catalogue
          </button>
          <button
            onClick={() => setActiveTab('affiliate')}
            className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all ${
              activeTab === 'affiliate'
                ? 'bg-green-600 text-white shadow-lg'
                : 'bg-white/5 text-white/80 hover:bg-white/10'
            }`}
          >
            <TrendingUp className="w-5 h-5 inline mr-2" />
            Affiliate Shopping
          </button>
          <button
            onClick={() => setActiveTab('clone-capsule')}
            className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all ${
              activeTab === 'clone-capsule'
                ? 'bg-cyan-500 text-white shadow-lg'
                : 'bg-white/5 text-white/80 hover:bg-gray-100'
            }`}
          >
            <ShoppingBag className="w-5 h-5 inline mr-2" />
            Clone Capsule
          </button>
        </div>

        {activeTab === 'catalogue' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-light text-white">Browse Catalogue</h2>
                <p className="text-white/70 text-sm">
                  {selectedCloneType
                    ? `Showing ${selectedCloneType} clones`
                    : 'Discover curated products and brands'}
                </p>
              </div>
              <button
                onClick={() => setShowAdvancedSearch(true)}
                className="flex items-center space-x-2 bg-gradient-to-r from-white/10 to-white/10 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <Search className="w-5 h-5" />
                <span className="font-medium">Advanced Search</span>
              </button>
            </div>

            <BrandSearchResults
              brands={mockBrands}
              onViewBrand={(brandId) => console.log('View brand:', brandId)}
              showViewAll={true}
              onViewAll={() => console.log('View all brands')}
            />

            <CommerceCatalogue
              products={selectedCloneType
                ? mockProducts.filter(p => p.cloneType === selectedCloneType)
                : mockProducts}
              onProductClick={(product) => {
                setSelectedProduct({
                  id: product.id,
                  name: product.name,
                  brand: product.brand,
                  price: product.price,
                  currency: '$',
                  image: product.image,
                  description: `${product.name} by ${product.brand}. Premium quality with exceptional design.`
                });
                setShowProductPage(true);
              }}
            />
          </div>
        )}

        {activeTab === 'affiliate' && (
          <AffiliateShoppingInterface
            products={mockAffiliateProducts}
            totalEarnings={1247.50}
            monthlyClicks={3450}
            conversionRate={4.2}
          />
        )}

        {activeTab === 'clone-capsule' && (
          <Card className="p-12 text-center">
            <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-2xl font-light text-white mb-2">Clone Capsule</h3>
            <p className="text-white/70 mb-6">
              Discover products featured in POVs you've cloned
            </p>
            <p className="text-sm text-white/60">Coming soon</p>
          </Card>
        )}
      </div>

      {/* Living Product Page */}
      {showProductPage && selectedProduct && (
        <LivingProductPage
          product={selectedProduct}
          context={{
            videoID: 'marketplace-' + selectedProduct.id,
            creatorID: 'marketplace',
            creatorName: 'Marketplace',
            creatorAvatar: 'https://images.pexels.com/photos/1018911/pexels-photo-1018911.jpeg?w=100'
          }}
          onClose={() => setShowProductPage(false)}
          onClone={() => {
            console.log('Clone product:', selectedProduct);
            // Handle clone action
          }}
        />
      )}

      {/* Advanced Search Modal */}
      {showAdvancedSearch && (
        <CatalogueSearch
          onClose={() => setShowAdvancedSearch(false)}
          isModal={true}
        />
      )}

      {/* Floating Action Menu */}
      {onPageChange && (
        <div className="fixed bottom-32 right-6 z-50">
          <FloatingActionMenu
            onFacePin={() => onPageChange('facepin-page')}
            onWardrobe={() => onPageChange('wardrobe')}
            onStyleAssist={() => onPageChange('style-assist')}
            onLoop={() => onPageChange('loop')}
            onPOVCamera={() => onPageChange('feed')}
            onLOOPRank={() => onPageChange('looprank')}
            onContentUpload={() => onPageChange('content-architecture')}
          />
        </div>
      )}

      {/* Navigation Footer */}
      {onPageChange && (
        <Navigation
          currentPage="marketplace"
          onPageChange={onPageChange}
          className="fixed bottom-0 left-0 right-0"
        />
      )}
    </div>
  );
};