import React, { useState } from 'react';
import { Handshake, Building2, TrendingUp, DollarSign, CheckCircle, Clock, Star, Package, MessageSquare, FileText } from 'lucide-react';

interface Partnership {
  id: string;
  brandName: string;
  brandLogo: string;
  status: 'active' | 'pending' | 'completed';
  revenue: number;
  products: number;
  startDate: string;
  terms: string;
  performance: {
    clones: number;
    conversions: number;
    engagement: number;
  };
}

interface BrandPartnershipsDashboardProps {
  partnerships: Partnership[];
  onViewPartnership: (partnership: Partnership) => void;
}

export const BrandPartnershipsDashboard: React.FC<BrandPartnershipsDashboardProps> = ({
  partnerships,
  onViewPartnership
}) => {
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'active' | 'pending' | 'completed'>('all');

  const filteredPartnerships = selectedStatus === 'all'
    ? partnerships
    : partnerships.filter(p => p.status === selectedStatus);

  const totalRevenue = partnerships.reduce((sum, p) => sum + p.revenue, 0);
  const activePartnerships = partnerships.filter(p => p.status === 'active').length;
  const totalProducts = partnerships.reduce((sum, p) => sum + p.products, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-orange-100 text-orange-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-8 border-0 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-light mb-2">Brand Partnerships</h2>
            <p className="text-indigo-100">Collaborate with brands you love</p>
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <Handshake className="w-8 h-8" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <Building2 className="w-4 h-4 text-indigo-100" />
              <p className="text-indigo-100 text-sm">Active</p>
            </div>
            <p className="text-2xl font-light">{activePartnerships}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="w-4 h-4 text-indigo-100" />
              <p className="text-indigo-100 text-sm">Revenue</p>
            </div>
            <p className="text-2xl font-light">${totalRevenue.toLocaleString()}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <Package className="w-4 h-4 text-indigo-100" />
              <p className="text-indigo-100 text-sm">Products</p>
            </div>
            <p className="text-2xl font-light">{totalProducts}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-light text-gray-900">Your Partnerships</h3>
          <Button size="sm">
            <Building2 className="w-4 h-4 mr-2" />
            Find Brands
          </Button>
        </div>

        <div className="flex gap-2 mb-6">
          {['all', 'active', 'pending', 'completed'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedStatus === status
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredPartnerships.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Building2 className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p>No partnerships found</p>
              <p className="text-sm mt-2">Start collaborating with brands today</p>
            </div>
          ) : (
            filteredPartnerships.map((partnership) => (
              <Card key={partnership.id} className="p-6 border-gray-200 hover:shadow-lg transition-all">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={partnership.brandLogo}
                      alt={partnership.brandName}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-lg font-medium text-gray-900 mb-1">
                          {partnership.brandName}
                        </h4>
                        <p className="text-sm text-gray-600">{partnership.terms}</p>
                      </div>
                      <Badge className={getStatusColor(partnership.status)}>
                        {getStatusIcon(partnership.status)}
                        <span className="ml-1">{partnership.status}</span>
                      </Badge>
                    </div>

                    <div className="grid grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Revenue</p>
                        <p className="text-lg font-medium text-gray-900">
                          ${partnership.revenue.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Clones</p>
                        <p className="text-lg font-medium text-gray-900">
                          {partnership.performance.clones}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Conversions</p>
                        <p className="text-lg font-medium text-gray-900">
                          {partnership.performance.conversions}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Engagement</p>
                        <p className="text-lg font-medium text-gray-900">
                          {partnership.performance.engagement}%
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onViewPartnership(partnership)}
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      <Button size="sm" variant="outline">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Message Brand
                      </Button>
                      <Button size="sm" variant="outline">
                        <Star className="w-4 h-4 mr-2" />
                        Performance
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-gray-200 hover:shadow-lg transition-all">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Top Performing</p>
              <p className="text-lg font-medium text-gray-900">Nike Collab</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">$12,450 this month</p>
        </Card>

        <Card className="p-6 border-gray-200 hover:shadow-lg transition-all">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Rating</p>
              <p className="text-lg font-medium text-gray-900">4.8/5.0</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">Based on 47 reviews</p>
        </Card>

        <Card className="p-6 border-gray-200 hover:shadow-lg transition-all">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pending Offers</p>
              <p className="text-lg font-medium text-gray-900">3 new</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">Review and accept</p>
        </Card>
      </div>
    </div>
  );
};
