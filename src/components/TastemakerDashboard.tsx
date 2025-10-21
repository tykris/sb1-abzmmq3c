import React from 'react';
import { Crown, Star, TrendingUp, Users, Gift, BarChart3 } from 'lucide-react';

interface TastemakerDashboardProps {
  className?: string;
}

export const TastemakerDashboard: React.FC<TastemakerDashboardProps> = ({ className = '' }) => {
  return (
    <div className={`bg-white rounded-3xl shadow-lg p-8 border border-gray-100 ${className}`}>
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
          <Crown className="w-7 h-7 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Tastemaker Dashboard</h2>
          <p className="text-gray-600">Your cultural influence metrics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="text-center p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl">
          <Star className="w-8 h-8 text-purple-600 mx-auto mb-3" />
          <div className="text-2xl font-bold text-purple-600">Rising</div>
          <div className="text-sm text-gray-600">Current Rank</div>
        </div>
        
        <div className="text-center p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
          <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <div className="text-2xl font-bold text-blue-600">1,247</div>
          <div className="text-sm text-gray-600">Influence Score</div>
        </div>
        
        <div className="text-center p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
          <Users className="w-8 h-8 text-green-600 mx-auto mb-3" />
          <div className="text-2xl font-bold text-green-600">89</div>
          <div className="text-sm text-gray-600">Followers</div>
        </div>
      </div>
    </div>
  );
};