import React from 'react';
import { CheckCircle, Clock, XCircle, Download, ExternalLink } from 'lucide-react';

interface Payout {
  id: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  method: string;
  date: string;
  transactionId?: string;
}

interface PayoutHistoryProps {
  payouts: Payout[];
}

export const PayoutHistory: React.FC<PayoutHistoryProps> = ({ payouts }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-orange-600" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-orange-100 text-orange-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-light text-gray-900">Payout History</h3>
          <p className="text-sm text-gray-600 mt-1">Track your payment transactions</p>
        </div>
        <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
          Export <Download className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {payouts.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No payout history yet</p>
            <p className="text-sm mt-2">Your payouts will appear here</p>
          </div>
        ) : (
          payouts.map((payout) => (
            <div
              key={payout.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-4">
                {getStatusIcon(payout.status)}
                <div>
                  <p className="font-medium text-gray-900">${payout.amount.toFixed(2)}</p>
                  <p className="text-sm text-gray-600">{payout.method}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(payout.status)}`}>
                    {payout.status}
                  </span>
                  <p className="text-xs text-gray-600 mt-1">{payout.date}</p>
                </div>
                {payout.transactionId && (
                  <button className="text-gray-400 hover:text-gray-600">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
