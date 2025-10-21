import React, { useState } from 'react';
import { ShoppingBag, TrendingUp, DollarSign, ExternalLink, Heart, Share2, Tag, Percent, Filter } from 'lucide-react';

interface AffiliateProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  commission: number;
  commissionRate: number;
  image: string;
  category: string;
  affiliateLink: string;
  trending: boolean;
  clicks: number;
  conversions: number;
  earnings: number;
}

interface AffiliateShoppingInterfaceProps {
  products: AffiliateProduct[];
  totalEarnings: number;
  monthlyClicks: number;
  conversionRate: number;
}

export const AffiliateShoppingInterface: React.FC<AffiliateShoppingInterfaceProps> = ({
  products,
  totalEarnings,
  monthlyClicks,
  conversionRate
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'commission' | 'trending' | 'earnings'>('commission');

  const categories = ['all', 'fashion', 'beauty', 'tech', 'home', 'wellness'];

  const filteredProducts = products.filter(
    p => selectedCategory === 'all' || p.category === selectedCategory
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'commission':
        return b.commission - a.commission;
      case 'earnings':
        return b.earnings - a.earnings;
      case 'trending':
        return b.clicks - a.clicks;
      default:
        return 0;
    }
  });

  const handleShareProduct = (product: AffiliateProduct) => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} from ${product.brand}`,
        url: product.affiliateLink
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-green-600 to-emerald-600 text-white p-8 rounded-xl shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-light mb-2">Affiliate Shopping</h2>
            <p className="text-green-100">Earn while you shop and share</p>
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <ShoppingBag className="w-8 h-8" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="w-4 h-4 text-green-100" />
              <p className="text-green-100 text-sm">Total Earned</p>
            </div>
            <p className="text-2xl font-light">${totalEarnings.toFixed(2)}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-green-100" />
              <p className="text-green-100 text-sm">Clicks</p>
            </div>
            <p className="text-2xl font-light">{monthlyClicks}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <Percent className="w-4 h-4 text-green-100" />
              <p className="text-green-100 text-sm">Conversion</p>
            </div>
            <p className="text-2xl font-light">{conversionRate}%</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          <div className="flex gap-2 ml-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="commission">Highest Commission</option>
              <option value="earnings">Top Earning</option>
              <option value="trending">Most Popular</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all group">
              <div className="relative bg-gray-100 aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {product.trending && (
                  <span className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 text-xs font-medium rounded-full inline-flex items-center">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Trending
                  </span>
                )}
                <span className="absolute top-3 right-3 bg-green-600 text-white px-2 py-1 text-xs font-medium rounded-full inline-flex items-center">
                  <Tag className="w-3 h-3 mr-1" />
                  {product.commissionRate}%
                </span>
              </div>

              <div className="p-4">
                <p className="text-sm text-gray-600 mb-1">{product.brand}</p>
                <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{product.name}</h3>

                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-lg font-semibold text-gray-900">${product.price}</p>
                    <p className="text-xs text-green-600">Earn ${product.commission}</p>
                  </div>
                  <div className="text-right text-xs text-gray-600">
                    <p>{product.clicks} clicks</p>
                    <p>{product.conversions} sales</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    className="flex-1 px-3 py-2 text-sm bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors inline-flex items-center justify-center"
                    onClick={() => window.open(product.affiliateLink, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Shop
                  </button>
                  <button
                    className="px-3 py-2 text-sm border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
                    onClick={() => handleShareProduct(product)}
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button className="px-3 py-2 text-sm border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>

                {product.earnings > 0 && (
                  <div className="mt-3 p-2 bg-green-50 rounded-lg">
                    <p className="text-xs text-green-700 font-medium">
                      You've earned ${product.earnings.toFixed(2)} from this product
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Top Product</p>
              <p className="text-lg font-medium text-gray-900">Nike Air Max</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">$245 earned this month</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Percent className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Commission</p>
              <p className="text-lg font-medium text-gray-900">12.5%</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">Above industry average</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Products Shared</p>
              <p className="text-lg font-medium text-gray-900">127</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">This month</p>
        </div>
      </div>
    </div>
  );
};
