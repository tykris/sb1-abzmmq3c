import React from 'react';
import { TrendingUp, Repeat, Key, Pin, ShoppingBag, Package } from 'lucide-react';

interface EarningSource {
  name: string;
  amount: number;
  percentage: number;
  icon: React.ElementType;
  color: string;
}

interface EarningsBreakdownProps {
  sources: EarningSource[];
}

export const EarningsBreakdown: React.FC<EarningsBreakdownProps> = ({ sources }) => {
  const totalEarnings = sources.reduce((sum, source) => sum + source.amount, 0);

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-light text-gray-900 mb-1">Earnings Breakdown</h3>
        <p className="text-sm text-gray-600">Your revenue by source</p>
      </div>

      <div className="space-y-4 mb-6">
        {sources.map((source) => {
          const Icon = source.icon;
          return (
            <div key={source.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${source.color} rounded-xl flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{source.name}</p>
                    <p className="text-xs text-gray-600">{source.percentage}% of total</p>
                  </div>
                </div>
                <p className="text-lg font-light text-gray-900">${source.amount.toFixed(2)}</p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`${source.color} h-2 rounded-full transition-all duration-500`}
                  style={{ width: `${source.percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <p className="text-gray-600">Total Earnings</p>
          <p className="text-2xl font-light text-gray-900">${totalEarnings.toFixed(2)}</p>
        </div>
      </div>
    </Card>
  );
};
