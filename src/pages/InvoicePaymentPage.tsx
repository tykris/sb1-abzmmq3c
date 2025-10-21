import React, { useState, useEffect } from 'react';
import { CreditCard, Wallet, Smartphone, DollarSign, CheckCircle, Shield, Clock, AlertCircle } from 'lucide-react';
import { Button } from '../components/Button';

interface InvoiceData {
  id: string;
  invoice_number: string;
  sender_name: string;
  sender_handle: string;
  amount: number;
  currency: string;
  memo: string;
  description?: string;
  status: string;
  created_at: string;
  expires_at: string;
  cart_snapshot?: any[];
  invoice_type: 'reimbursement' | 'earnings';
  allowed_payment_methods: string[];
  enable_split: boolean;
  splits?: any[];
}

export const InvoicePaymentPage: React.FC = () => {
  // Extract token from URL path
  const token = window.location.pathname.split('/invoice/pay/')[1] || '';
  const [invoice, setInvoice] = useState<InvoiceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    loadInvoice();
  }, [token]);

  const loadInvoice = async () => {
    try {
      setLoading(true);
      // In production, fetch invoice by payment token
      // For now, mock data
      const mockInvoice: InvoiceData = {
        id: '123',
        invoice_number: 'INV-2024-001',
        sender_name: 'Sarah Chen',
        sender_handle: '@sarahchen',
        amount: 320.00,
        currency: 'AUD',
        memo: 'Cart purchase (3 items)',
        status: 'sent',
        created_at: new Date().toISOString(),
        expires_at: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        cart_snapshot: [
          { name: 'Summer Dress', quantity: 1, price: 89.00 },
          { name: 'Designer Sandals', quantity: 1, price: 156.00 },
          { name: 'Beach Tote', quantity: 1, price: 75.00 }
        ],
        invoice_type: 'reimbursement',
        allowed_payment_methods: ['card', 'apple_pay', 'google_pay', 'wallet'],
        enable_split: false
      };

      setTimeout(() => {
        setInvoice(mockInvoice);
        setLoading(false);
      }, 800);
    } catch (err) {
      setError('Invoice not found or has expired');
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    if (!selectedMethod) return;

    setProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      alert('Payment successful! (Demo)');
      setProcessing(false);
    }, 2000);
  };

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, available: true },
    { id: 'apple_pay', name: 'Apple Pay', icon: Smartphone, available: true },
    { id: 'google_pay', name: 'Google Pay', icon: Smartphone, available: true },
    { id: 'wallet', name: 'FinePOSEY Wallet', icon: Wallet, available: true },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading invoice...</p>
        </div>
      </div>
    );
  }

  if (error || !invoice) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Invoice Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {error || 'This invoice may have expired or been cancelled.'}
          </p>
        </div>
      </div>
    );
  }

  const daysUntilDue = Math.ceil((new Date(invoice.expires_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  const isExpiringSoon = daysUntilDue <= 1;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 mb-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Invoice from {invoice.sender_name}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">{invoice.sender_handle}</p>
          </div>

          {/* Amount */}
          <div className="text-center mb-6 py-6 border-y border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Amount Due</p>
            <p className="text-5xl font-bold text-gray-900 dark:text-white">
              {invoice.currency} ${invoice.amount.toFixed(2)}
            </p>
          </div>

          {/* Details */}
          <div className="space-y-4">
            {invoice.memo && (
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">For</p>
                <p className="text-lg font-medium text-gray-900 dark:text-white">{invoice.memo}</p>
              </div>
            )}

            {invoice.cart_snapshot && invoice.cart_snapshot.length > 0 && (
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Items</p>
                <div className="space-y-2">
                  {invoice.cart_snapshot.map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Due Date Warning */}
            {isExpiringSoon && (
              <div className="flex items-start gap-3 p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-xl">
                <Clock className="w-5 h-5 text-orange-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-orange-900 dark:text-orange-100">
                    Payment Due Soon
                  </p>
                  <p className="text-xs text-orange-800 dark:text-orange-200 mt-1">
                    {daysUntilDue === 0
                      ? 'Due today. Invoice will auto-cancel if not paid.'
                      : `Due in ${daysUntilDue} day${daysUntilDue > 1 ? 's' : ''}. Auto-cancel after due date.`}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Select Payment Method
          </h2>

          <div className="space-y-3">
            {paymentMethods
              .filter(method => invoice.allowed_payment_methods.includes(method.id))
              .map((method) => {
                const IconComponent = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`w-full p-4 rounded-xl border-2 tesla-transition text-left ${
                      selectedMethod === method.id
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        selectedMethod === method.id
                          ? 'bg-blue-600'
                          : 'bg-gray-100 dark:bg-gray-700'
                      }`}>
                        <IconComponent className={`w-5 h-5 ${
                          selectedMethod === method.id ? 'text-white' : 'text-gray-600 dark:text-gray-400'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 dark:text-white">{method.name}</p>
                      </div>
                      {selectedMethod === method.id && (
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                  </button>
                );
              })}
          </div>
        </div>

        {/* Pay Button */}
        <Button
          onClick={handlePayment}
          disabled={!selectedMethod || processing}
          className="w-full py-6 text-lg"
        >
          {processing ? (
            <span className="flex items-center justify-center gap-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Processing...
            </span>
          ) : (
            `Pay ${invoice.currency} $${invoice.amount.toFixed(2)}`
          )}
        </Button>

        {/* Security Footer */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Shield className="w-4 h-4" />
            <span>Secured by FinePOSEY</span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
            Your payment information is encrypted and secure
          </p>
        </div>
      </div>
    </div>
  );
};
