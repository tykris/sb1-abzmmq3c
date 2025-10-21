import React from 'react';
import { Coins, TrendingUp, Award, Gift, Calendar, Sparkles } from 'lucide-react';

interface TokenActivity {
  id: string;
  activity: string;
  tokens: number;
  timestamp: string;
  category: 'earned' | 'spent' | 'bonus';
}

interface CultureTokensTrackerProps {
  totalTokens: number;
  weeklyEarned: number;
  currentStreak: number;
  recentActivity: TokenActivity[];
}

export const CultureTokensTracker: React.FC<CultureTokensTrackerProps> = ({
  totalTokens,
  weeklyEarned,
  currentStreak,
  recentActivity
}) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'earned':
        return 'text-green-600';
      case 'spent':
        return 'text-blue-600';
      case 'bonus':
        return 'text-purple-600';
      default:
        return 'text-gray-600';
    }
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'earned':
        return 'bg-green-100 text-green-800';
      case 'spent':
        return 'bg-blue-100 text-blue-800';
      case 'bonus':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-amber-500 to-orange-600 text-white p-8 border-0 shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-amber-100 text-sm font-medium mb-2">CULTURE TOKENS™</p>
              <h2 className="text-5xl font-light tracking-tight">{totalTokens.toLocaleString()}</h2>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <Coins className="w-8 h-8" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-amber-100" />
                <p className="text-amber-100 text-xs">This Week</p>
              </div>
              <p className="text-2xl font-light">+{weeklyEarned}</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-4 h-4 text-amber-100" />
                <p className="text-amber-100 text-xs">Streak</p>
              </div>
              <p className="text-2xl font-light">{currentStreak} days</p>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 border-gray-200 hover:shadow-lg transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <Gift className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Daily Bonus</p>
              <p className="text-lg font-medium text-gray-900">+50 tokens</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">Check in daily to earn</p>
        </Card>

        <Card className="p-6 border-gray-200 hover:shadow-lg transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Validator Badge</p>
              <p className="text-lg font-medium text-gray-900">+100 tokens</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">Validate 10 POVs</p>
        </Card>

        <Card className="p-6 border-gray-200 hover:shadow-lg transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Week Streak</p>
              <p className="text-lg font-medium text-gray-900">+250 tokens</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">7-day login bonus</p>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-light text-gray-900">Recent Activity</h3>
          <button className="text-sm text-blue-600 hover:text-blue-700">View All</button>
        </div>

        <div className="space-y-3">
          {recentActivity.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No recent activity</p>
            </div>
          ) : (
            recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.activity}</p>
                  <p className="text-sm text-gray-600">{activity.timestamp}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={getCategoryBadge(activity.category)}>
                    {activity.category}
                  </Badge>
                  <p className={`text-lg font-medium ${getCategoryColor(activity.category)}`}>
                    {activity.category === 'spent' ? '-' : '+'}{activity.tokens}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
};
