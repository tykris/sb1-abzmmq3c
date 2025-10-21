import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Smartphone, Building2, CheckCircle } from 'lucide-react';
import { WalletService } from '../services/walletService';

interface AddPaymentMethodModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  userId: string;
}

type PaymentMethodType = 'card' | 'bank' | 'paypal';

export const AddPaymentMethodModal: React.FC<AddPaymentMethodModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  userId,
}) => {
  const [step, setStep] = useState<'select' | 'form' | 'success'>('select');
  const [selectedType, setSelectedType] = useState<PaymentMethodType>('card');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    bankName: '',
    accountNumber: '',
    routingNumber: '',
    accountHolderName: '',
    paypalEmail: '',
  });

  const handleTypeSelect = (type: PaymentMethodType) => {
    setSelectedType(type);
    setStep('form');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let methodType: 'card' | 'bank_account' | 'digital_wallet' | 'crypto';
      let provider: string;
      let providerMethodId: string;
      let details: any = {
        is_default: false,
        is_verified: true,
      };

      if (selectedType === 'card') {
        methodType = 'card';
        provider = 'stripe';
        providerMethodId = `card_${Date.now()}`;
        details = {
          ...details,
          last_four: formData.cardNumber.replace(/\s/g, '').slice(-4),
          brand: getCardType(formData.cardNumber),
          exp_month: parseInt(formData.expiryMonth),
          exp_year: parseInt(formData.expiryYear),
        };
      } else if (selectedType === 'bank') {
        methodType = 'bank_account';
        provider = 'plaid';
        providerMethodId = `bank_${Date.now()}`;
        details = {
          ...details,
          last_four: formData.accountNumber.slice(-4),
          nickname: formData.bankName,
        };
      } else {
        methodType = 'digital_wallet';
        provider = 'paypal';
        providerMethodId = `paypal_${Date.now()}`;
        details = {
          ...details,
          nickname: formData.paypalEmail,
        };
      }

      const methodId = await WalletService.addPaymentMethod(
        userId,
        methodType,
        provider,
        providerMethodId,
        details
      );

      if (methodId) {
        setStep('success');
        setTimeout(() => {
          onSuccess();
          handleClose();
        }, 2000);
      }
    } catch (error) {
      console.error('Error adding payment method:', error);
      alert('Failed to add payment method. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep('select');
    setFormData({
      cardNumber: '',
      cardName: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      bankName: '',
      accountNumber: '',
      routingNumber: '',
      accountHolderName: '',
      paypalEmail: '',
    });
    onClose();
  };

  const getCardType = (number: string): string => {
    const cleaned = number.replace(/\s/g, '');
    if (cleaned.startsWith('4')) return 'Visa';
    if (cleaned.startsWith('5')) return 'Mastercard';
    if (cleaned.startsWith('3')) return 'Amex';
    if (cleaned.startsWith('6')) return 'Discover';
    return 'Card';
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const chunks = cleaned.match(/.{1,4}/g);
    return chunks ? chunks.join(' ') : cleaned;
  };

  const paymentTypes = [
    {
      type: 'card' as PaymentMethodType,
      icon: CreditCard,
      title: 'Credit/Debit Card',
      description: 'Visa, Mastercard, Amex, Discover',
    },
    {
      type: 'bank' as PaymentMethodType,
      icon: Building2,
      title: 'Bank Account',
      description: 'Direct bank transfer',
    },
    {
      type: 'paypal' as PaymentMethodType,
      icon: Smartphone,
      title: 'PayPal',
      description: 'Use your PayPal account',
    },
  ];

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
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 tesla-transition"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>

          {/* Content */}
          <div className="p-8">
            {step === 'select' && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Add Payment Method
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  Choose how you'd like to receive payouts
                </p>

                <div className="space-y-4">
                  {paymentTypes.map((method) => {
                    const Icon = method.icon;
                    return (
                      <button
                        key={method.type}
                        onClick={() => handleTypeSelect(method.type)}
                        className="w-full p-6 bg-gray-50 dark:bg-gray-700/50 rounded-2xl border-2 border-gray-200 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 tesla-transition text-left group"
                      >
                        <div className="flex items-start space-x-4">
                          <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl group-hover:scale-110 tesla-transition">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                              {method.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {method.description}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 'form' && (
              <div>
                <button
                  onClick={() => setStep('select')}
                  className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-4"
                >
                  ← Back to payment types
                </button>

                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {selectedType === 'card' && 'Card Details'}
                  {selectedType === 'bank' && 'Bank Account Details'}
                  {selectedType === 'paypal' && 'PayPal Details'}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  Enter your payment information securely
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {selectedType === 'card' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Card Number
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={19}
                          placeholder="1234 5678 9012 3456"
                          value={formData.cardNumber}
                          onChange={(e) => {
                            const formatted = formatCardNumber(e.target.value);
                            setFormData({ ...formData, cardNumber: formatted });
                          }}
                          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          value={formData.cardName}
                          onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Month
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={2}
                            placeholder="MM"
                            value={formData.expiryMonth}
                            onChange={(e) => setFormData({ ...formData, expiryMonth: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Year
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={4}
                            placeholder="YYYY"
                            value={formData.expiryYear}
                            onChange={(e) => setFormData({ ...formData, expiryYear: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            CVV
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={4}
                            placeholder="123"
                            value={formData.cvv}
                            onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {selectedType === 'bank' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Bank Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Chase Bank"
                          value={formData.bankName}
                          onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Account Holder Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          value={formData.accountHolderName}
                          onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Account Number
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="1234567890"
                          value={formData.accountNumber}
                          onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Routing Number
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={9}
                          placeholder="021000021"
                          value={formData.routingNumber}
                          onChange={(e) => setFormData({ ...formData, routingNumber: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
                        />
                      </div>
                    </>
                  )}

                  {selectedType === 'paypal' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        PayPal Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.paypalEmail}
                        onChange={(e) => setFormData({ ...formData, paypalEmail: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
                      />
                    </div>
                  )}

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setStep('select')}
                      className="flex-1 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 tesla-transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 tesla-transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Adding...' : 'Add Payment Method'}
                    </button>
                  </div>
                </form>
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
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Payment Method Added!
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Your payment method has been securely saved
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
