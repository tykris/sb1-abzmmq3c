import React, { useState } from 'react';
import { ShoppingBag, Package, TrendingUp, Star, Filter, Crown, Search } from 'lucide-react';
import { ProductGrid } from '../components/ProductGrid';
import { AffiliateShoppingInterface } from '../components/AffiliateShoppingInterface';
import { BrandSearchResults } from '../components/BrandSearchResults';
import { CatalogueSearch } from '../components/CatalogueSearch';
import { Card } from '../components/Card';

export const MarketplacePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'catalogue' | 'affiliate' | 'clone-capsule'>('catalogue');
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);

  const mockBrands = [
    {
      id: 'brand-1',
      name: 'Nike',
      logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100',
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
      logo: 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=100',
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
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
      category: 'fashion',
      trending: true,
      sales: 234,
      clones: 1240
    },
    {
      id: '2',
      name: 'Minimalist Watch',
      brand: 'MVMT',
      price: 95,
      image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400',
      category: 'accessories',
      trending: false,
      sales: 156,
      clones: 890
    },
    {
      id: '3',
      name: 'Wireless Earbuds',
      brand: 'Sony',
      price: 199,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400',
      category: 'tech',
      trending: true,
      sales: 445,
      clones: 2100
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
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 opacity-30" />
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-gradient-to-br from-blue-400 to-purple-400 opacity-20"
              style={{
                width: Math.random() * 6 + 2 + 'px',
                height: Math.random() * 6 + 2 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animation: `float ${Math.random() * 10 + 10}s infinite ease-in-out`,
                animationDelay: Math.random() * 5 + 's',
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 pt-20 pb-32">
        <div className="mb-8">
          <h1 className="text-4xl font-light text-gray-900 mb-2">Marketplace</h1>
          <p className="text-gray-600">Discover, shop, and earn from curated products</p>
        </div>

        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('catalogue')}
            className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all ${
              activeTab === 'catalogue'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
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
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <TrendingUp className="w-5 h-5 inline mr-2" />
            Affiliate Shopping
          </button>
          <button
            onClick={() => setActiveTab('clone-capsule')}
            className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all ${
              activeTab === 'clone-capsule'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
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
                <h2 className="text-2xl font-light text-gray-900">Browse Catalogue</h2>
                <p className="text-gray-600 text-sm">Discover curated products and brands</p>
              </div>
              <button
                onClick={() => setShowAdvancedSearch(true)}
                className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105"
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

            {/* Category Filters */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              <button
                onClick={() => setSelectedCategory(undefined)}
                className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                  selectedCategory === undefined
                    ? 'bg-gray-900 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                All
              </button>
              {['Fashion', 'Beauty', 'Home', 'Tech', 'Food', 'Wellness'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-gray-900 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            <ProductGrid category={selectedCategory} />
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
            <h3 className="text-2xl font-light text-gray-900 mb-2">Clone Capsule</h3>
            <p className="text-gray-600 mb-6">
              Discover products featured in POVs you've cloned
            </p>
            <p className="text-sm text-gray-500">Coming soon</p>
          </Card>
        )}
      </div>

      {/* Advanced Search Modal */}
      {showAdvancedSearch && (
        <CatalogueSearch
          onClose={() => setShowAdvancedSearch(false)}
          isModal={true}
        />
      )}
    </div>
  );
};