import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Wallet, CreditCard, CheckCircle, AlertCircle, Loader, ShoppingBag, Users, Zap } from 'lucide-react';
import { WalletService } from '../services/walletService';
import { FinePOSEYCardButton } from './FinePOSEYCardButton';
import { ApplePayButton } from './ApplePayButton';

interface CheckoutItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface RevenueSplit {
  recipient: string;
  percentage: number;
  amount: number;
}

interface FinePOSEYCardCheckoutProps {
  isOpen: boolean;
  onClose: () => void;
  items: CheckoutItem[];
  revenueSplits?: RevenueSplit[];
  onSuccess?: (transactionId: string) => void;
  onError?: (error: string) => void;
}

export const FinePOSEYCardCheckout: React.FC<FinePOSEYCardCheckoutProps> = ({
  isOpen,
  onClose,
  items,
  revenueSplits = [],
  onSuccess,
  onError,
}) => {
  const [step, setStep] = useState<'review' | 'payment' | 'processing' | 'success'>('review');
  const [selectedMethod, setSelectedMethod] = useState<'fineposey' | 'apple' | null>(null);
  const [walletBalance, setWalletBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    if (isOpen) {
      loadWalletBalance();
    }
  }, [isOpen]);

  const loadWalletBalance = async () => {
    try {
      const userId = 'demo-user';
      const wallet = await WalletService.getOrCreateWallet(userId);
      if (wallet) {
        setWalletBalance(wallet.available_balance_usd);
      }
    } catch (error) {
      console.error('Error loading wallet balance:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFinePOSEYPayment = () => {
    setSelectedMethod('fineposey');
    setStep('payment');
  };

  const handleApplePayment = () => {
    setSelectedMethod('apple');
    setStep('payment');
  };

  const handlePaymentSuccess = (transactionId: string) => {
    setStep('success');
    setTimeout(() => {
      onSuccess?.(transactionId);
      handleClose();
    }, 2000);
  };

  const handlePaymentError = (error: string) => {
    onError?.(error);
    setStep('review');
  };

  const handleClose = () => {
    setStep('review');
    setSelectedMethod(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={handleClose}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 tesla-transition z-10"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>

          {/* Content */}
          <div className="p-8">
            {step === 'review' && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Checkout</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">Review your order and select payment method</p>

                {/* Order Summary */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Order Summary</h3>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                      >
                        <div className="flex items-center space-x-3">
                          {item.image && (
                            <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                          )}
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Qty: {item.quantity}</p>
                          </div>
                        </div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900 dark:text-white">Total</span>
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Revenue Split Preview */}
                {revenueSplits.length > 0 && (
                  <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center space-x-2 mb-3">
                      <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      <h3 className="font-semibold text-blue-900 dark:text-blue-100">Multi-Party Revenue Split</h3>
                    </div>
                    <div className="space-y-2">
                      {revenueSplits.map((split, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <span className="text-blue-700 dark:text-blue-300">{split.recipient}</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-blue-600 dark:text-blue-400">{split.percentage}%</span>
                            <span className="font-semibold text-blue-900 dark:text-blue-100">
                              ${split.amount.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Payment Methods */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Select Payment Method</h3>

                  {/* FinePOSEY Card */}
                  <button
                    onClick={handleFinePOSEYPayment}
                    disabled={walletBalance < total}
                    className="w-full"
                  >
                    <div
                      className={`p-6 rounded-2xl border-2 tesla-transition ${
                        walletBalance >= total
                          ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 hover:border-blue-600'
                          : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 opacity-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <Wallet className="w-6 h-6 text-white" />
                          </div>
                          <div className="text-left">
                            <p className="font-bold text-gray-900 dark:text-white">FinePOSEY Card</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Balance: ${walletBalance.toFixed(2)}
                            </p>
                          </div>
                        </div>
                        {walletBalance >= total && (
                          <div className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold text-sm">
                            Recommended
                          </div>
                        )}
                      </div>
                      {walletBalance < total && (
                        <p className="mt-3 text-sm text-red-600 dark:text-red-400">
                          Insufficient balance. Please add funds to your wallet.
                        </p>
                      )}
                    </div>
                  </button>

                  {/* Apple Pay */}
                  <button
                    onClick={handleApplePayment}
                    className="w-full p-6 bg-black rounded-2xl border-2 border-gray-800 hover:border-gray-600 tesla-transition"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-black" />
                      </div>
                      <div className="text-left">
                        <p className="font-bold text-white">Apple Pay</p>
                        <p className="text-sm text-gray-400">Fast and secure</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {step === 'payment' && selectedMethod === 'fineposey' && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Pay with FinePOSEY Card</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">Confirm your payment</p>

                <div className="mb-8">
                  <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl mb-6">
                    <span className="text-lg text-gray-700 dark:text-gray-300">Amount to pay</span>
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">${total.toFixed(2)}</span>
                  </div>

                  <FinePOSEYCardButton
                    amount={total}
                    onSuccess={handlePaymentSuccess}
                    onError={handlePaymentError}
                    className="w-full"
                  />

                  <button
                    onClick={() => setStep('review')}
                    className="w-full mt-4 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 tesla-transition"
                  >
                    Back
                  </button>
                </div>
              </div>
            )}

            {step === 'payment' && selectedMethod === 'apple' && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Pay with Apple Pay</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">Confirm your payment</p>

                <div className="mb-8">
                  <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl mb-6">
                    <span className="text-lg text-gray-700 dark:text-gray-300">Amount to pay</span>
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">${total.toFixed(2)}</span>
                  </div>

                  <ApplePayButton
                    amount={total}
                    onSuccess={handlePaymentSuccess}
                    onError={handlePaymentError}
                    className="w-full"
                  />

                  <button
                    onClick={() => setStep('review')}
                    className="w-full mt-4 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 tesla-transition"
                  >
                    Back
                  </button>
                </div>
              </div>
            )}

            {step === 'success' && (
              <div className="text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle className="w-12 h-12 text-white" />
                </motion.div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Payment Successful!</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Your order has been placed</p>
                <div className="flex items-center justify-center space-x-2 text-blue-600 dark:text-blue-400">
                  <Zap className="w-5 h-5" />
                  <span className="font-medium">Instant settlement with multi-party splits</span>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
