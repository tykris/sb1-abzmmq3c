import React from 'react';
import { CheckCircle, Clock, Eye, CreditCard, Zap, Package, XCircle, AlertCircle } from 'lucide-react';

interface InvoiceDetailProps {
  invoice: {
    id: string;
    invoice_number: string;
    amount: number;
    currency: string;
    status: string;
    memo?: string;
    recipient_name?: string;
    created_at: string;
    sent_at?: string;
    viewed_at?: string;
    paid_at?: string;
    released_at?: string;
    settled_at?: string;
    cancelled_at?: string;
    expired_at?: string;
    enable_split: boolean;
    splits?: Array<{
      recipient_name: string;
      role?: string;
      share_percentage?: number;
      share_fixed_amount?: number;
      status: string;
      destination?: string;
    }>;
    auto_release: boolean;
  };
}

export const InvoiceDetailView: React.FC<InvoiceDetailProps> = ({ invoice }) => {
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      draft: 'bg-gray-100 text-gray-800',
      sent: 'bg-blue-100 text-blue-800',
      viewed: 'bg-purple-100 text-purple-800',
      paid: 'bg-green-100 text-green-800',
      released: 'bg-emerald-100 text-emerald-800',
      escrow: 'bg-yellow-100 text-yellow-800',
      settled: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      expired: 'bg-orange-100 text-orange-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const timelineSteps = [
    {
      key: 'sent',
      label: 'Sent',
      icon: Package,
      timestamp: invoice.sent_at,
      completed: !!invoice.sent_at,
    },
    {
      key: 'viewed',
      label: 'Viewed',
      icon: Eye,
      timestamp: invoice.viewed_at,
      completed: !!invoice.viewed_at,
    },
    {
      key: 'paid',
      label: 'Paid',
      icon: CreditCard,
      timestamp: invoice.paid_at,
      completed: !!invoice.paid_at,
    },
    {
      key: 'released',
      label: 'Released',
      icon: Zap,
      timestamp: invoice.released_at,
      completed: !!invoice.released_at,
    },
    {
      key: 'settled',
      label: 'Settled',
      icon: CheckCircle,
      timestamp: invoice.settled_at,
      completed: !!invoice.settled_at,
    },
  ];

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const hasEscrow = invoice.status === 'escrow' || (invoice.enable_split && !invoice.auto_release);
  const pendingSplits = invoice.splits?.filter(s => s.status === 'pending') || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            Invoice {invoice.invoice_number}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {invoice.recipient_name && `To: ${invoice.recipient_name}`}
          </p>
        </div>
        <div className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(invoice.status)}`}>
          {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
        </div>
      </div>

      {/* Amount */}
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-6 border border-blue-100 dark:border-blue-800">
        <p className="text-sm text-blue-800 dark:text-blue-200 mb-1">Total Amount</p>
        <p className="text-4xl font-bold text-blue-900 dark:text-blue-100">
          {invoice.currency} ${invoice.amount.toFixed(2)}
        </p>
        {invoice.memo && (
          <p className="text-sm text-blue-700 dark:text-blue-300 mt-2">{invoice.memo}</p>
        )}
      </div>

      {/* Timeline */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Timeline</h3>

        <div className="space-y-4">
          {timelineSteps.map((step, index) => {
            const IconComponent = step.icon;
            const isActive = step.completed;
            const isLast = index === timelineSteps.length - 1;

            return (
              <div key={step.key} className="relative">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center ${
                    isActive
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-400'
                  }`}>
                    <IconComponent className="w-5 h-5" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className={`font-medium ${
                        isActive ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'
                      }`}>
                        {step.label}
                      </p>
                      {step.timestamp && (
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {formatDate(step.timestamp)}
                        </p>
                      )}
                    </div>
                    {!isActive && (
                      <p className="text-sm text-gray-400 dark:text-gray-500">Pending</p>
                    )}
                  </div>
                </div>

                {/* Connector Line */}
                {!isLast && (
                  <div className={`absolute left-5 top-10 w-0.5 h-8 ${
                    isActive ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-700'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Escrow Notice */}
      {hasEscrow && pendingSplits.length > 0 && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-2xl p-6">
          <div className="flex items-start gap-3 mb-4">
            <Clock className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-1">
                Awaiting Acceptance
              </h4>
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                {pendingSplits.length} share{pendingSplits.length > 1 ? 's' : ''} in escrow pending acceptance.
                Auto-revert in 14 days.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Split Details Table */}
      {invoice.enable_split && invoice.splits && invoice.splits.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Payment Splits</h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Name
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Role
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Share
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Destination
                  </th>
                </tr>
              </thead>
              <tbody>
                {invoice.splits.map((split, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-800 last:border-0">
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white font-medium">
                      {split.recipient_name}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {split.role || '—'}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white text-right font-medium">
                      {split.share_percentage
                        ? `${split.share_percentage}%`
                        : `$${split.share_fixed_amount?.toFixed(2)}`}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                        split.status === 'accepted'
                          ? 'bg-green-100 text-green-800'
                          : split.status === 'rejected'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {split.status.charAt(0).toUpperCase() + split.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {split.destination || 'Wallet'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Cancelled/Expired Notice */}
      {(invoice.status === 'cancelled' || invoice.status === 'expired') && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            {invoice.status === 'cancelled' ? (
              <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
            )}
            <div>
              <h4 className="font-medium text-red-900 dark:text-red-100 mb-1">
                {invoice.status === 'cancelled' ? 'Invoice Cancelled' : 'Invoice Expired'}
              </h4>
              <p className="text-sm text-red-800 dark:text-red-200">
                {invoice.status === 'cancelled'
                  ? 'This invoice was cancelled and is no longer payable.'
                  : 'This invoice has expired and can no longer be paid.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
