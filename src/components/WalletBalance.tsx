import React from 'react';
import { DollarSign, TrendingUp, ArrowUpRight, ArrowDownRight, Clock, CheckCircle, Download } from 'lucide-react';

interface WalletBalanceProps {
  totalBalance: number;
  availableBalance: number;
  pendingBalance: number;
  lifetimeEarnings: number;
  onRequestPayout: () => void;
}

export const WalletBalance: React.FC<WalletBalanceProps> = ({
  totalBalance,
  availableBalance,
  pendingBalance,
  lifetimeEarnings,
  onRequestPayout
}) => {
  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-8 border-0 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-green-100 text-sm font-medium mb-2">Total Balance</p>
            <h2 className="text-5xl font-light tracking-tight">${totalBalance.toFixed(2)}</h2>
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <DollarSign className="w-8 h-8" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <p className="text-green-100 text-xs mb-1">Available Now</p>
            <p className="text-2xl font-light">${availableBalance.toFixed(2)}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <p className="text-green-100 text-xs mb-1">Pending</p>
            <p className="text-2xl font-light">${pendingBalance.toFixed(2)}</p>
          </div>
        </div>

        <Button
          onClick={onRequestPayout}
          disabled={availableBalance < 10}
          className="w-full bg-white text-green-600 hover:bg-green-50 font-medium py-3 rounded-xl transition-all"
        >
          <Download className="w-4 h-4 mr-2" />
          Request Payout {availableBalance < 10 && '($10 minimum)'}
        </Button>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 border-gray-200 hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-3">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <span className="text-xs text-green-600 font-medium">+24%</span>
          </div>
          <p className="text-2xl font-light text-gray-900 mb-1">${lifetimeEarnings.toFixed(2)}</p>
          <p className="text-sm text-gray-600">Lifetime Earnings</p>
        </Card>

        <Card className="p-6 border-gray-200 hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-3">
            <ArrowUpRight className="w-5 h-5 text-blue-600" />
            <span className="text-xs text-blue-600 font-medium">This month</span>
          </div>
          <p className="text-2xl font-light text-gray-900 mb-1">${(totalBalance * 0.3).toFixed(2)}</p>
          <p className="text-sm text-gray-600">Monthly Revenue</p>
        </Card>

        <Card className="p-6 border-gray-200 hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-3">
            <Clock className="w-5 h-5 text-orange-600" />
            <span className="text-xs text-orange-600 font-medium">Avg 3-5 days</span>
          </div>
          <p className="text-2xl font-light text-gray-900 mb-1">${pendingBalance.toFixed(2)}</p>
          <p className="text-sm text-gray-600">Processing</p>
        </Card>
      </div>
    </div>
  );
};
