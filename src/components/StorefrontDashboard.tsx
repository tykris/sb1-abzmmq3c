import React, { useState } from 'react';
import { Store, Plus, TrendingUp, DollarSign, Users, Settings, BarChart3, MessageCircle, Crown, Zap, Eye, Star } from 'lucide-react';
import { useMultiStorefront } from '../hooks/useMultiStorefront';
import { StorefrontCard } from './StorefrontCard';
import { StorefrontSwitcher } from './StorefrontSwitcher';
import { StorefrontCreator } from './StorefrontCreator';

interface StorefrontDashboardProps {
  className?: string;
}

export const StorefrontDashboard: React.FC<StorefrontDashboardProps> = ({ className = '' }) => {
  const [activeView, setActiveView] = useState<'overview' | 'storefronts' | 'analytics' | 'taste-ai' | 'cross-promotion' | 'messages' | 'name-handles'>('overview');
  const [showStorefrontCreator, setShowStorefrontCreator] = useState(false);
  
  const {
    storefronts,
    activeStorefront,
    dashboard,
    updateStorefrontTasteProfile,
    createStorefront,
    switchStorefront,
    isLoading
  } = useMultiStorefront();

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-3xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Store className="w-8 h-8" />
            <span className="text-2xl font-bold">{dashboard?.overview.totalStorefronts || 0}</span>
          </div>
          <div className="text-purple-100">Active Storefronts</div>
        </div>
        
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-gray-900">
              ${dashboard?.overview.totalRevenue.toLocaleString() || 0}
            </span>
          </div>
          <div className="text-gray-600">Total Revenue</div>
        </div>
        
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <BarChart3 className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">
              {dashboard?.overview.totalOrders || 0}
            </span>
          </div>
          <div className="text-gray-600">Total Orders</div>
        </div>
        
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Star className="w-8 h-8 text-yellow-600" />
            <span className="text-2xl font-bold text-gray-900">
              {dashboard?.overview.averageRating || 0}
            </span>
          </div>
          <div className="text-gray-600">Avg Rating</div>
        </div>
      </div>

      {/* Active Storefront Quick View */}
      {activeStorefront && (
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <img
                src={activeStorefront.profileImage}
                alt={activeStorefront.name}
                className="w-16 h-16 rounded-2xl object-cover"
              />
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{activeStorefront.name}</h3>
                <p className="text-gray-600">{activeStorefront.handle}</p>
              </div>
            </div>
            <StorefrontSwitcher
              storefronts={storefronts}
              activeStorefront={activeStorefront}
              onSwitch={switchStorefront}
            />
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => console.log('Create highlight')}
              className="p-4 bg-purple-50 hover:bg-purple-100 rounded-xl transition-colors text-center"
            >
              <Plus className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-purple-700">Create Highlight</span>
            </button>
            <button
              onClick={() => console.log('Add product')}
              className="p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors text-center"
            >
              <Store className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-blue-700">Add Product</span>
            </button>
            <button
              onClick={() => console.log('Add service')}
              className="p-4 bg-green-50 hover:bg-green-100 rounded-xl transition-colors text-center"
            >
              <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-green-700">Add Service</span>
            </button>
            <button
              onClick={() => console.log('Add experience')}
              className="p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors text-center"
            >
              <Star className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-blue-700">Add Experience</span>
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {activeStorefront.metrics.totalViews.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Views</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                ${activeStorefront.metrics.totalRevenue.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Revenue</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {activeStorefront.metrics.totalSales}
              </div>
              <div className="text-sm text-gray-600">Sales</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {activeStorefront.metrics.customerSatisfaction}
              </div>
              <div className="text-sm text-gray-600">Rating</div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {dashboard?.recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  {activity.type === 'sale' && <DollarSign className="w-5 h-5 text-purple-600" />}
                  {activity.type === 'booking' && <Users className="w-5 h-5 text-purple-600" />}
                  {activity.type === 'clone' && <Zap className="w-5 h-5 text-purple-600" />}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{activity.description}</div>
                  <div className="text-sm text-gray-600">{activity.storefrontName}</div>
                </div>
              </div>
              <div className="text-right">
                {activity.amount && (
                  <div className="font-bold text-green-600">${activity.amount}</div>
                )}
                <div className="text-sm text-gray-500">
                  {activity.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pending Actions */}
      {dashboard?.pendingActions && dashboard.pendingActions.length > 0 && (
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Pending Actions</h3>
          <div className="space-y-3">
            {dashboard.pendingActions.map((action) => (
              <div key={action.id} className="flex items-center justify-between p-4 bg-orange-50 rounded-xl border border-orange-200">
                <div>
                  <div className="font-medium text-orange-900">{action.description}</div>
                  <div className="text-sm text-orange-700 capitalize">{action.type.replace('_', ' ')}</div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    action.priority === 'high' ? 'bg-red-100 text-red-700' :
                    action.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {action.priority}
                  </span>
                  <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors text-sm">
                    Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderStorefronts = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Your Storefronts</h2>
          <p className="text-gray-600">Manage all your businesses from one place</p>
        </div>
        <button
          onClick={() => setShowStorefrontCreator(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <Plus className="w-5 h-5" />
          <span>Create Storefront</span>
        </button>
      </div>

      {/* Brand Storefront Previews */}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Brand Storefronts</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {storefronts.map((storefront) => (
            <div
              key={storefront.id}
              className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-xl transition-all duration-200"
            >
              <h4 className="font-bold text-gray-900">{storefront.name}</h4>
              <p className="text-gray-600">{storefront.handle}</p>
              <p className="text-sm text-gray-500 mt-2">{storefront.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {storefronts.map((storefront) => (
          <StorefrontCard
            key={storefront.id}
            storefront={storefront}
            isActive={activeStorefront?.id === storefront.id}
            onSelect={() => switchStorefront(storefront.id)}
          />
        ))}
      </div>
    </div>
  );

  const renderTasteAI = () => (
    <div className="space-y-8">
      <div className="text-center py-12">
        <Store className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-600 mb-2">TASTE AI Management</h3>
        <p className="text-gray-500">Advanced AI features coming soon</p>
      </div>
    </div>
  );
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Store className="w-12 h-12 text-purple-600 mx-auto mb-4 animate-spin" />
          <p className="text-gray-600">Loading your storefronts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gray-50 ${className}`}>
      {/* Header */}
      <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <Store className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Multi-Storefront Dashboard</h1>
                <p className="text-gray-600">Manage all your businesses in one place</p>
              </div>
            </div>
            
            {activeStorefront && (
              <div className="flex items-center space-x-3 bg-gray-50 px-4 py-2 rounded-xl">
                <img
                  src={activeStorefront.profileImage}
                  alt={activeStorefront.name}
                  className="w-8 h-8 rounded-lg object-cover"
                />
                <div>
                  <div className="font-medium text-gray-900">{activeStorefront.name}</div>
                  <div className="text-sm text-gray-600">{activeStorefront.handle}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="flex border-b border-gray-200">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'storefronts', label: 'Storefronts', icon: Store },
              { id: 'name-handles', label: 'Name Handles', icon: Crown },
              { id: 'analytics', label: 'Analytics', icon: TrendingUp },
              { id: 'messages', label: 'Messages', icon: MessageCircle }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveView(id as typeof activeView)}
                className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 font-medium transition-colors ${
                  activeView === id
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="min-h-[600px]">
          {activeView === 'overview' && renderOverview()}
          {activeView === 'storefronts' && renderStorefronts()}
          {activeView === 'name-handles' && (
            <div className="text-center py-12">
              <Crown className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Name Handle Management</h3>
              <p className="text-gray-500">Handle portfolio features coming soon</p>
            </div>
          )}
          {activeView === 'taste-ai' && renderTasteAI()}
          {activeView === 'cross-promotion' && (
            <div className="text-center py-12">
              <Zap className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Cross-Promotion</h3>
              <p className="text-gray-500">Advanced promotion features coming soon</p>
            </div>
          )}
          {activeView === 'analytics' && (
            <div className="text-center py-12">
              <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Unified Analytics</h3>
              <p className="text-gray-500">Advanced analytics dashboard coming soon</p>
            </div>
          )}
          {activeView === 'messages' && (
            <div className="text-center py-12">
              <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Messages Coming Soon</h3>
              <p className="text-gray-500">Unified messaging across all storefronts</p>
            </div>
          )}
        </div>
      </div>

      {/* Storefront Creator Modal */}
      <StorefrontCreator
        isOpen={showStorefrontCreator}
        onClose={() => setShowStorefrontCreator(false)}
        onCreateStorefront={createStorefront}
      />
    </div>
  );
};