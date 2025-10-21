import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wallet, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { WalletService } from '../services/walletService';

interface FinePOSEYCardButtonProps {
  amount: number;
  onSuccess?: (transactionId: string) => void;
  onError?: (error: string) => void;
  disabled?: boolean;
  className?: string;
  variant?: 'default' | 'inline' | 'icon';
}

export const FinePOSEYCardButton: React.FC<FinePOSEYCardButtonProps> = ({
  amount,
  onSuccess,
  onError,
  disabled = false,
  className = '',
  variant = 'default',
}) => {
  const [available, setAvailable] = useState(false);
  const [balance, setBalance] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAvailability();
  }, []);

  const checkAvailability = async () => {
    try {
      const userId = 'demo-user';
      const wallet = await WalletService.getOrCreateWallet(userId);

      if (wallet) {
        setBalance(wallet.available_balance_usd);
        setAvailable(wallet.available_balance_usd >= amount);
      }
    } catch (error) {
      console.error('Error checking FinePOSEY Card availability:', error);
      setAvailable(false);
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    if (balance < amount) {
      setStatus('error');
      onError?.('Insufficient balance');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    setProcessing(true);
    setStatus('processing');

    try {
      const userId = 'demo-user';

      const splitId = await WalletService.createPaymentSplit({
        source_type: 'product_sale',
        source_id: `purchase_${Date.now()}`,
        name: 'FinePOSEY Card Purchase',
        description: 'Payment via FinePOSEY Card',
        total_amount_usd: amount,
        currency: 'USD',
        status: 'pending',
        payment_provider: 'fineposey_card',
      });

      if (!splitId) {
        throw new Error('Failed to create payment split');
      }

      await WalletService.processPaymentSplit(splitId, [
        {
          recipient_user_id: 'platform',
          recipient_type: 'platform',
          recipient_name: 'FinePOSEY Platform',
          split_percentage: 100,
          split_amount_usd: amount,
        },
      ]);

      setStatus('success');
      onSuccess?.(splitId);

      setTimeout(() => {
        setStatus('idle');
        checkAvailability();
      }, 2000);
    } catch (error) {
      console.error('FinePOSEY Card payment failed:', error);
      setStatus('error');
      onError?.(error instanceof Error ? error.message : 'Payment failed');

      setTimeout(() => setStatus('idle'), 3000);
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className={`bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-4 ${className}`}>
        <div className="flex items-center justify-center space-x-2 text-white">
          <Loader className="w-5 h-5 animate-spin" />
          <span className="text-sm font-medium">Loading FinePOSEY Card...</span>
        </div>
      </div>
    );
  }

  if (!available) {
    return (
      <div className={`bg-gray-200 dark:bg-gray-700 rounded-xl p-4 opacity-50 ${className}`}>
        <div className="flex items-center justify-center space-x-2 text-gray-500 dark:text-gray-400">
          <AlertCircle className="w-5 h-5" />
          <span className="text-sm font-medium">
            Insufficient balance (${balance.toFixed(2)})
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'icon') {
    return (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handlePayment}
        disabled={disabled || processing}
        className={`w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl tesla-transition disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      >
        {status === 'processing' && <Loader className="w-6 h-6 text-white animate-spin" />}
        {status === 'success' && <CheckCircle className="w-6 h-6 text-white" />}
        {status === 'error' && <AlertCircle className="w-6 h-6 text-white" />}
        {status === 'idle' && <Wallet className="w-6 h-6 text-white" />}
      </motion.button>
    );
  }

  if (variant === 'inline') {
    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handlePayment}
        disabled={disabled || processing}
        className={`bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl tesla-transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 ${className}`}
      >
        {status === 'processing' && (
          <>
            <Loader className="w-5 h-5 animate-spin" />
            <span>Processing...</span>
          </>
        )}
        {status === 'success' && (
          <>
            <CheckCircle className="w-5 h-5" />
            <span>Payment Successful!</span>
          </>
        )}
        {status === 'error' && (
          <>
            <AlertCircle className="w-5 h-5" />
            <span>Payment Failed</span>
          </>
        )}
        {status === 'idle' && (
          <>
            <Wallet className="w-5 h-5" />
            <span>Pay ${amount.toFixed(2)} with FinePOSEY Card</span>
          </>
        )}
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handlePayment}
      disabled={disabled || processing}
      className={`bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 shadow-lg hover:shadow-xl tesla-transition disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            {status === 'processing' && <Loader className="w-6 h-6 text-white animate-spin" />}
            {status === 'success' && <CheckCircle className="w-6 h-6 text-white" />}
            {status === 'error' && <AlertCircle className="w-6 h-6 text-white" />}
            {status === 'idle' && <Wallet className="w-6 h-6 text-white" />}
          </div>
          <div className="text-left">
            <p className="text-white text-lg font-bold">FinePOSEY Card</p>
            <p className="text-white/80 text-sm">Balance: ${balance.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-white text-sm font-medium">
          {status === 'processing' && 'Processing payment...'}
          {status === 'success' && 'Payment successful!'}
          {status === 'error' && 'Payment failed'}
          {status === 'idle' && `Pay $${amount.toFixed(2)}`}
        </span>
        {status === 'idle' && (
          <div className="px-4 py-2 bg-white/20 rounded-lg">
            <span className="text-white text-sm font-bold">→</span>
          </div>
        )}
      </div>
    </motion.button>
  );
};

export const FinePOSEYCardInlineButton: React.FC<FinePOSEYCardButtonProps> = (props) => {
  return <FinePOSEYCardButton {...props} variant="inline" />;
};

export const FinePOSEYCardIcon: React.FC<FinePOSEYCardButtonProps> = (props) => {
  return <FinePOSEYCardButton {...props} variant="icon" />;
};
