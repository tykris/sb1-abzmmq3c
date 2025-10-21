import React from 'react';
import { Store, TrendingUp, DollarSign, Users, Star, Crown, Settings, ExternalLink } from 'lucide-react';
import { Storefront } from '../types/storefront';

interface StorefrontCardProps {
  storefront: Storefront;
  isActive?: boolean;
  onSelect: () => void;
  onEdit?: () => void;
}

export const StorefrontCard: React.FC<StorefrontCardProps> = ({
  storefront,
  isActive = false,
  onSelect,
  onEdit
}) => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'fashion': return '👗';
      case 'beauty': return '💄';
      case 'fitness': return '💪';
      case 'travel': return '✈️';
      case 'experiences': return '🎭';
      case 'consulting': return '💼';
      default: return '🏪';
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'starter': return 'bg-gray-100 text-gray-700';
      case 'creator': return 'bg-blue-100 text-blue-700';
      case 'premium': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'premium': return <Crown className="w-3 h-3" />;
      case 'creator': return <Star className="w-3 h-3" />;
      default: return <Store className="w-3 h-3" />;
    }
  };

  return (
    <div
      className={`bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-200 cursor-pointer border-2 ${
        isActive ? 'border-purple-500 ring-4 ring-purple-100' : 'border-gray-100 hover:border-gray-200'
      }`}
      onClick={onSelect}
    >
      {/* Cover Image */}
      <div className="relative h-32">
        <img
          src={storefront.coverImage}
          alt={storefront.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Category & Tier Badges */}
        <div className="absolute top-3 left-3 flex space-x-2">
          <div className="bg-blue-600 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 text-white shadow-lg">
            <span>{getCategoryIcon(storefront.category)}</span>
            <span className="capitalize">{storefront.category}</span>
          </div>
          <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getTierColor(storefront.subscriptionTier)}`}>
            {getTierIcon(storefront.subscriptionTier)}
            <span className="capitalize">{storefront.subscriptionTier}</span>
          </div>
        </div>

        {/* Status */}
        <div className="absolute top-3 right-3">
          <div className={`w-3 h-3 rounded-full ${
            storefront.isActive ? 'bg-green-500' : 'bg-gray-400'
          }`} />
        </div>

        {/* Profile Image */}
        <div className="absolute -bottom-6 left-4">
          <img
            src={storefront.profileImage}
            alt={storefront.name}
            className="w-12 h-12 rounded-xl object-cover border-2 border-white shadow-lg"
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 pt-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-bold text-gray-900 text-lg">{storefront.name}</h3>
            <p className="text-purple-600 font-medium">{storefront.handle}</p>
            <p className="text-sm text-gray-600 mt-1">{storefront.description}</p>
          </div>
          {onEdit && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">
              {storefront.metrics.totalViews > 1000 
                ? `${(storefront.metrics.totalViews / 1000).toFixed(1)}K`
                : storefront.metrics.totalViews
              }
            </div>
            <div className="text-xs text-gray-600">Views</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">
              ${storefront.metrics.totalRevenue > 1000 
                ? `${(storefront.metrics.totalRevenue / 1000).toFixed(1)}K`
                : storefront.metrics.totalRevenue
              }
            </div>
            <div className="text-xs text-gray-600">Revenue</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">
              {storefront.metrics.totalSales}
            </div>
            <div className="text-xs text-gray-600">Sales</div>
          </div>
        </div>

        {/* Performance Indicators */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-green-600 font-medium">+{storefront.metrics.monthlyGrowth}%</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-500" />
            <span className="text-gray-700">{storefront.metrics.customerSatisfaction}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4 text-purple-500" />
            <span className="text-gray-700">{storefront.team.length}</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="text-center">
              <div className="font-medium text-gray-900">{storefront.products.length}</div>
              <div className="text-gray-600">Products</div>
            </div>
            <div className="text-center">
              <div className="font-medium text-gray-900">{storefront.services.length}</div>
              <div className="text-gray-600">Services</div>
            </div>
            <div className="text-center">
              <div className="font-medium text-gray-900">{storefront.experiences.length}</div>
              <div className="text-gray-600">Experiences</div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            className={`w-full py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 ${
              isActive
                ? 'bg-purple-600 text-white hover:bg-purple-700'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span>{isActive ? 'Active Storefront' : 'Switch to this storefront'}</span>
            {!isActive && <ExternalLink className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};