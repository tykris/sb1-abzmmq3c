import React from 'react';
import { BarChart, TrendingUp, DollarSign, Star, Eye, Heart, ShoppingBag } from 'lucide-react';

interface CategoryAnalytics {
  views: number;
  sales: number;
  engagement: number;
}

interface BrandCategory {
  name: string;
  products: any[];
  analytics?: CategoryAnalytics;
}

interface BrandAnalyticsProps {
  brandId: string;
  brandName: string;
  categories: BrandCategory[];
  analytics?: {
    totalSales: number;
    totalRevenue: number;
    viewCount: number;
    averageRating: number;
  };
}

export const BrandAnalytics: React.FC<BrandAnalyticsProps> = ({
  brandId,
  brandName,
  categories,
  analytics
}) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const calculateCategoryPerformance = (category: BrandCategory) => {
    const totalViews = category.analytics?.views || 0;
    const totalSales = category.analytics?.sales || 0;
    const engagement = category.analytics?.engagement || 0;

    return {
      views: totalViews,
      sales: totalSales,
      engagement: engagement,
      performance: (totalViews * 0.3 + totalSales * 0.4 + engagement * 0.3) / 100
    };
  };

  const sortedCategories = [...categories].sort((a, b) => {
    const aPerf = calculateCategoryPerformance(a).performance;
    const bPerf = calculateCategoryPerformance(b).performance;
    return bPerf - aPerf;
  });

  return (
    <div className="bg-gray-900 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center">
          <BarChart className="h-6 w-6 text-blue-500 mr-2" />
          {brandName} Analytics
        </h2>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
          <div className="flex items-center text-blue-500 mb-2">
            <DollarSign className="h-5 w-5 mr-2" />
            <span className="text-sm">Revenue</span>
          </div>
          <span className="text-xl font-bold text-white">
            ${formatNumber(analytics?.totalRevenue || 0)}
          </span>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
          <div className="flex items-center text-blue-500 mb-2">
            <ShoppingBag className="h-5 w-5 mr-2" />
            <span className="text-sm">Sales</span>
          </div>
          <span className="text-xl font-bold text-white">
            {formatNumber(analytics?.totalSales || 0)}
          </span>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
          <div className="flex items-center text-blue-500 mb-2">
            <Eye className="h-5 w-5 mr-2" />
            <span className="text-sm">Views</span>
          </div>
          <span className="text-xl font-bold text-white">
            {formatNumber(analytics?.viewCount || 0)}
          </span>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
          <div className="flex items-center text-blue-500 mb-2">
            <Star className="h-5 w-5 mr-2" />
            <span className="text-sm">Rating</span>
          </div>
          <span className="text-xl font-bold text-white">
            {(analytics?.averageRating || 0).toFixed(1)}
          </span>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-white font-medium mb-4">Category Performance</h3>
        {sortedCategories.map(category => {
          const performance = calculateCategoryPerformance(category);
          return (
            <div key={category.name} className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-white font-medium">{category.name}</h4>
                  <div className="flex items-center text-sm text-gray-400 mt-1">
                    <span className="flex items-center mr-4">
                      <Eye className="h-4 w-4 mr-1" />
                      {formatNumber(performance.views)} views
                    </span>
                    <span className="flex items-center mr-4">
                      <ShoppingBag className="h-4 w-4 mr-1" />
                      {formatNumber(performance.sales)} sales
                    </span>
                    <span className="flex items-center">
                      <Heart className="h-4 w-4 mr-1" />
                      {performance.engagement}% engagement
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-blue-500 font-medium">
                    {(performance.performance * 100).toFixed(1)}% Performance
                  </div>
                  <div className="text-sm text-gray-400">
                    {category.products.length} products
                  </div>
                </div>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full transition-all duration-500"
                  style={{ width: `${performance.performance * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
