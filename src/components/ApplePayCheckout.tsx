import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Wallet, CheckCircle, AlertCircle, Loader2, ShoppingBag } from 'lucide-react';
import { ApplePayButton, ApplePayIcon } from './ApplePayButton';
import type { ApplePayPaymentData } from './ApplePayButton';
import { ApplePayService } from '../services/applePayService';
import { WalletService } from '../services/walletService';
import { Button } from './Button';

interface ApplePayCheckoutProps {
  amount: number;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
  }>;
  userId: string;
  onSuccess: (transactionId: string) => void;
  onClose: () => void;
  splitConfig?: {
    sourceType: 'product_sale' | 'affiliate' | 'resale' | 'licensing';
    sourceId: string;
    recipients: Array<{
      userId?: string;
      type: 'creator' | 'cloner' | 'platform' | 'vendor' | 'licensor' | 'facepin_owner';
      name: string;
      amount: number;
      percentage?: number;
    }>;
  };
}

export const ApplePayCheckout: React.FC<ApplePayCheckoutProps> = ({
  amount,
  items,
  userId,
  onSuccess,
  onClose,
  splitConfig,
}) => {
  const [step, setStep] = useState<'review' | 'processing' | 'success' | 'error'>('review');
  const [isApplePayAvailable, setIsApplePayAvailable] = useState(false);
  const [walletBalance, setWalletBalance] = useState(0);
  const [useWallet, setUseWallet] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [transactionId, setTransactionId] = useState<string | null>(null);

  useEffect(() => {
    checkApplePayAvailability();
    loadWalletBalance();
  }, [userId]);

  const checkApplePayAvailability = () => {
    const available = ApplePayService.isApplePayAvailable();
    setIsApplePayAvailable(available);
  };

  const loadWalletBalance = async () => {
    const balance = await WalletService.getWalletBalance(userId);
    if (balance) {
      setWalletBalance(balance.available);
    }
  };

  const handleApplePaySuccess = async (paymentData: ApplePayPaymentData) => {
    setStep('processing');

    try {
      const result = await ApplePayService.processPayment(
        userId,
        amount,
        paymentData,
        splitConfig
          ? {
              sourceType: splitConfig.sourceType,
              sourceId: splitConfig.sourceId,
              splitRecipients: splitConfig.recipients,
            }
          : undefined
      );

      if (result.success && result.transactionId) {
        setTransactionId(result.transactionId);
        setStep('success');
        setTimeout(() => {
          onSuccess(result.transactionId!);
        }, 2000);
      } else {
        setError(result.error || 'Payment processing failed');
        setStep('error');
      }
    } catch (err: any) {
      setError(err.message || 'Payment processing failed');
      setStep('error');
    }
  };

  const handleApplePayError = (error: { code: string; message: string }) => {
    setError(error.message);
    setStep('error');
  };

  const handleWalletPayment = async () => {
    if (walletBalance < amount) {
      setError('Insufficient wallet balance');
      return;
    }

    setStep('processing');

    try {
      const success = await WalletService.requestPayout(
        userId,
        amount,
        'stripe',
        undefined
      );

      if (success) {
        setStep('success');
        setTimeout(() => {
          onSuccess('wallet-payment');
        }, 2000);
      } else {
        setError('Wallet payment failed');
        setStep('error');
      }
    } catch (err: any) {
      setError(err.message || 'Wallet payment failed');
      setStep('error');
    }
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.0;
  const total = subtotal + tax;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <ShoppingBag className="w-6 h-6" />
            Checkout
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {step === 'review' && (
              <motion.div
                key="review"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* Items */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Order Summary</h3>
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      {item.image && (
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                      )}
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 dark:text-white">{item.name}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Qty: {item.quantity}</div>
                      </div>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-2 pt-4 border-t border-gray-200 dark:border-gray-800">
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white pt-2 border-t border-gray-200 dark:border-gray-800">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Revenue Split Info */}
                {splitConfig && splitConfig.recipients.length > 0 && (
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                        Multi-Party Revenue Split
                      </span>
                    </div>
                    <div className="text-xs text-blue-700 dark:text-blue-300 space-y-1">
                      {splitConfig.recipients.map((recipient, index) => (
                        <div key={index} className="flex justify-between">
                          <span>{recipient.name}</span>
                          <span>${recipient.amount.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Wallet Option */}
                {walletBalance > 0 && (
                  <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Wallet className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        <span className="font-medium text-gray-900 dark:text-white">Wallet Balance</span>
                      </div>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        ${walletBalance.toFixed(2)}
                      </span>
                    </div>
                    {walletBalance >= amount && (
                      <Button
                        onClick={handleWalletPayment}
                        variant="secondary"
                        className="w-full"
                      >
                        Pay with Wallet
                      </Button>
                    )}
                  </div>
                )}

                {/* Apple Pay */}
                {isApplePayAvailable && (
                  <div className="space-y-3">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200 dark:border-gray-800"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400">
                          or pay with
                        </span>
                      </div>
                    </div>

                    <ApplePayButton
                      amount={total}
                      label="Pay with Apple Pay"
                      onSuccess={handleApplePaySuccess}
                      onError={handleApplePayError}
                    />
                  </div>
                )}

                {/* Other Payment Methods */}
                <Button
                  onClick={() => {}}
                  variant="outline"
                  className="w-full"
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  Pay with Card
                </Button>
              </motion.div>
            )}

            {step === 'processing' && (
              <motion.div
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <Loader2 className="w-16 h-16 text-blue-600 animate-spin mb-4" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Processing Payment</h3>
                <p className="text-gray-600 dark:text-gray-400 text-center">
                  Please wait while we process your payment...
                </p>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Payment Successful!</h3>
                <p className="text-gray-600 dark:text-gray-400 text-center mb-4">
                  Your payment has been processed successfully.
                </p>
                {transactionId && (
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    Transaction ID: {transactionId.slice(0, 8)}...
                  </p>
                )}
              </motion.div>
            )}

            {step === 'error' && (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
                  <AlertCircle className="w-12 h-12 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Payment Failed</h3>
                <p className="text-gray-600 dark:text-gray-400 text-center mb-6">{error || 'Something went wrong'}</p>
                <div className="flex gap-3">
                  <Button onClick={() => setStep('review')} variant="primary">
                    Try Again
                  </Button>
                  <Button onClick={onClose} variant="outline">
                    Cancel
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default ApplePayCheckout;
