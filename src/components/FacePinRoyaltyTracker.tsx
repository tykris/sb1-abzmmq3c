import React, { useState } from 'react';
import { DollarSign, TrendingUp, Eye, ShoppingBag, Users, CheckCircle, Info } from 'lucide-react';

interface RoyaltyEarning {
  id: string;
  videoId: string;
  videoTitle: string;
  videoThumbnail: string;
  uploadedBy: {
    name: string;
    avatar: string;
  };
  earnings: {
    total: number;
    fromViews: number;
    fromPurchases: number;
    fromClones: number;
  };
  metrics: {
    views: number;
    purchases: number;
    clones: number;
  };
  taggedProducts: {
    id: string;
    name: string;
    brand: string;
    price: number;
    purchases: number;
  }[];
  period: string;
  status: 'pending' | 'processing' | 'paid';
}

export const FacePinRoyaltyTracker: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'week' | 'month' | 'all'>('week');
  const [royaltyEarnings] = useState<RoyaltyEarning[]>([
    {
      id: 'earning_1',
      videoId: 'video_1',
      videoTitle: 'Summer Music Festival Highlights',
      videoThumbnail: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400',
      uploadedBy: {
        name: 'Sarah Chen',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100'
      },
      earnings: {
        total: 247.50,
        fromViews: 87.50,
        fromPurchases: 145.00,
        fromClones: 15.00
      },
      metrics: {
        views: 87500,
        purchases: 29,
        clones: 12
      },
      taggedProducts: [
        {
          id: 'prod_1',
          name: 'Vintage Denim Jacket',
          brand: 'Levi\'s',
          price: 98.00,
          purchases: 15
        },
        {
          id: 'prod_2',
          name: 'Festival Sunglasses',
          brand: 'Ray-Ban',
          price: 189.00,
          purchases: 8
        },
        {
          id: 'prod_3',
          name: 'Leather Boots',
          brand: 'Dr. Martens',
          price: 179.00,
          purchases: 6
        }
      ],
      period: 'Last 7 days',
      status: 'pending'
    },
    {
      id: 'earning_2',
      videoId: 'video_2',
      videoTitle: 'Concert After-Party POV',
      videoThumbnail: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=400',
      uploadedBy: {
        name: 'Marcus Johnson',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100'
      },
      earnings: {
        total: 189.25,
        fromViews: 64.25,
        fromPurchases: 115.00,
        fromClones: 10.00
      },
      metrics: {
        views: 64250,
        purchases: 23,
        clones: 8
      },
      taggedProducts: [
        {
          id: 'prod_4',
          name: 'Designer Sneakers',
          brand: 'Nike',
          price: 145.00,
          purchases: 12
        },
        {
          id: 'prod_5',
          name: 'Chain Necklace',
          brand: 'Gucci',
          price: 395.00,
          purchases: 5
        }
      ],
      period: 'Last 7 days',
      status: 'processing'
    }
  ]);

  const totalEarnings = royaltyEarnings.reduce((sum, earning) => sum + earning.earnings.total, 0);
  const totalViews = royaltyEarnings.reduce((sum, earning) => sum + earning.metrics.views, 0);
  const totalPurchases = royaltyEarnings.reduce((sum, earning) => sum + earning.metrics.purchases, 0);

  const getStatusBadge = (status: RoyaltyEarning['status']) => {
    switch (status) {
      case 'pending':
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full">Pending</span>;
      case 'processing':
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">Processing</span>;
      case 'paid':
        return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Paid</span>;
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
            <DollarSign className="w-7 h-7 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Appearance Royalties</h3>
            <p className="text-sm text-gray-600">Earnings from approved appearances</p>
          </div>
        </div>

        {/* Timeframe Toggle */}
        <div className="flex items-center space-x-1 bg-gray-100 rounded-full p-1">
          {(['week', 'month', 'all'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setTimeframe(period)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                timeframe === period
                  ? 'bg-white text-gray-900 shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {period === 'week' ? 'Week' : period === 'month' ? 'Month' : 'All Time'}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-4 border border-green-200">
          <div className="flex items-center space-x-2 mb-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            <span className="text-xs text-gray-600 font-medium">Total Earnings</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">${totalEarnings.toFixed(2)}</div>
          <div className="text-xs text-green-600 font-medium mt-1">+12% from last week</div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
          <div className="flex items-center space-x-2 mb-2">
            <Eye className="w-5 h-5 text-gray-600" />
            <span className="text-xs text-gray-600 font-medium">Total Views</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {totalViews > 1000 ? `${(totalViews / 1000).toFixed(1)}K` : totalViews}
          </div>
          <div className="text-xs text-gray-500 mt-1">Across {royaltyEarnings.length} videos</div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
          <div className="flex items-center space-x-2 mb-2">
            <ShoppingBag className="w-5 h-5 text-gray-600" />
            <span className="text-xs text-gray-600 font-medium">Purchases</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{totalPurchases}</div>
          <div className="text-xs text-gray-500 mt-1">Products sold</div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-blue-900 mb-1">How Royalties Work</p>
            <ul className="text-xs text-blue-700 space-y-1">
              <li>• Earn 5% commission on products purchased through your appearance</li>
              <li>• Get $0.001 per view when you're featured in approved content</li>
              <li>• Receive $1.25 per clone when someone remixes content featuring you</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Royalty Earnings List */}
      <div className="space-y-4">
        {royaltyEarnings.map((earning) => (
          <div
            key={earning.id}
            className="border border-gray-200 rounded-2xl p-4 hover:shadow-lg transition-shadow"
          >
            {/* Video Header */}
            <div className="flex items-center space-x-3 mb-3">
              <img
                src={earning.videoThumbnail}
                alt={earning.videoTitle}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-gray-900 truncate">{earning.videoTitle}</h4>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>by</span>
                  <img
                    src={earning.uploadedBy.avatar}
                    alt={earning.uploadedBy.name}
                    className="w-5 h-5 rounded-full"
                  />
                  <span className="font-medium">{earning.uploadedBy.name}</span>
                </div>
              </div>
              {getStatusBadge(earning.status)}
            </div>

            {/* Earnings Breakdown */}
            <div className="grid grid-cols-4 gap-3 mb-3 p-3 bg-gray-50 rounded-xl">
              <div className="text-center">
                <div className="text-lg font-bold text-green-600">${earning.earnings.total.toFixed(2)}</div>
                <div className="text-xs text-gray-500">Total</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-bold text-gray-900">${earning.earnings.fromViews.toFixed(2)}</div>
                <div className="text-xs text-gray-500">Views</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-bold text-gray-900">${earning.earnings.fromPurchases.toFixed(2)}</div>
                <div className="text-xs text-gray-500">Purchases</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-bold text-gray-900">${earning.earnings.fromClones.toFixed(2)}</div>
                <div className="text-xs text-gray-500">Clones</div>
              </div>
            </div>

            {/* Tagged Products */}
            <div className="mb-3">
              <p className="text-xs text-gray-500 font-medium mb-2">Tagged Products:</p>
              <div className="space-y-2">
                {earning.taggedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between bg-white rounded-lg p-2 border border-gray-200"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 truncate">{product.name}</div>
                      <div className="text-xs text-gray-500">{product.brand} · ${product.price}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <ShoppingBag className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-bold text-green-600">{product.purchases}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics */}
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center space-x-4">
                <span className="flex items-center space-x-1">
                  <Eye className="w-3 h-3" />
                  <span>{earning.metrics.views.toLocaleString()} views</span>
                </span>
                <span className="flex items-center space-x-1">
                  <ShoppingBag className="w-3 h-3" />
                  <span>{earning.metrics.purchases} purchases</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Users className="w-3 h-3" />
                  <span>{earning.metrics.clones} clones</span>
                </span>
              </div>
              <span>{earning.period}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Payout Button */}
      <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-xl border border-green-200">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-sm text-gray-600 mb-1">Ready to withdraw</div>
            <div className="text-2xl font-bold text-green-600">${totalEarnings.toFixed(2)}</div>
          </div>
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <button className="w-full py-3 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2">
          <DollarSign className="w-5 h-5" />
          <span>Request Payout</span>
        </button>
        <p className="text-xs text-gray-500 text-center mt-2">
          Minimum payout: $50 · Processing time: 3-5 business days
        </p>
      </div>
    </div>
  );
};
