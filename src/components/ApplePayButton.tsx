import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface ApplePayButtonProps {
  amount: number;
  currency?: string;
  label?: string;
  merchantName?: string;
  onSuccess: (paymentData: ApplePayPaymentData) => void;
  onError?: (error: ApplePayError) => void;
  disabled?: boolean;
  className?: string;
}

export interface ApplePayPaymentData {
  token: string;
  billingContact?: ApplePayContact;
  shippingContact?: ApplePayContact;
  paymentMethod: {
    displayName: string;
    network: string;
    type: string;
  };
}

interface ApplePayContact {
  givenName?: string;
  familyName?: string;
  phoneNumber?: string;
  emailAddress?: string;
  addressLines?: string[];
  locality?: string;
  administrativeArea?: string;
  postalCode?: string;
  country?: string;
  countryCode?: string;
}

interface ApplePayError {
  code: string;
  message: string;
}

declare global {
  interface Window {
    ApplePaySession?: any;
  }
}

export const ApplePayButton: React.FC<ApplePayButtonProps> = ({
  amount,
  currency = 'USD',
  label = 'Pay',
  merchantName = 'FinePOSEY',
  onSuccess,
  onError,
  disabled = false,
  className = '',
}) => {
  const [isAvailable, setIsAvailable] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    checkApplePayAvailability();
  }, []);

  const checkApplePayAvailability = () => {
    if (window.ApplePaySession && window.ApplePaySession.canMakePayments()) {
      setIsAvailable(true);
    } else {
      setIsAvailable(false);
    }
  };

  const handleApplePayClick = async () => {
    if (!window.ApplePaySession || isProcessing || disabled) {
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const request: any = {
        countryCode: 'US',
        currencyCode: currency,
        merchantCapabilities: ['supports3DS'],
        supportedNetworks: ['visa', 'masterCard', 'amex', 'discover'],
        total: {
          label: merchantName,
          type: 'final',
          amount: amount.toFixed(2),
        },
      };

      const session = new window.ApplePaySession(3, request);

      session.onvalidatemerchant = async (event: any) => {
        try {
          const merchantSession = await validateMerchant(event.validationURL);
          session.completeMerchantValidation(merchantSession);
        } catch (err) {
          console.error('Merchant validation failed:', err);
          session.abort();
          setError('Merchant validation failed');
          setIsProcessing(false);
        }
      };

      session.onpaymentmethodselected = (event: any) => {
        const update = {
          newTotal: {
            label: merchantName,
            type: 'final',
            amount: amount.toFixed(2),
          },
        };
        session.completePaymentMethodSelection(update);
      };

      session.onpaymentauthorized = async (event: any) => {
        try {
          const paymentData: ApplePayPaymentData = {
            token: event.payment.token,
            billingContact: event.payment.billingContact,
            shippingContact: event.payment.shippingContact,
            paymentMethod: {
              displayName: event.payment.paymentMethod.displayName,
              network: event.payment.paymentMethod.network,
              type: event.payment.paymentMethod.type,
            },
          };

          await onSuccess(paymentData);

          session.completePayment(window.ApplePaySession.STATUS_SUCCESS);
          setSuccess(true);
          setTimeout(() => setSuccess(false), 3000);
        } catch (err: any) {
          console.error('Payment processing failed:', err);
          session.completePayment(window.ApplePaySession.STATUS_FAILURE);
          setError(err.message || 'Payment processing failed');
          if (onError) {
            onError({
              code: 'PAYMENT_FAILED',
              message: err.message || 'Payment processing failed',
            });
          }
        } finally {
          setIsProcessing(false);
        }
      };

      session.oncancel = () => {
        setIsProcessing(false);
        setError('Payment cancelled');
        if (onError) {
          onError({
            code: 'PAYMENT_CANCELLED',
            message: 'Payment was cancelled by user',
          });
        }
      };

      session.begin();
    } catch (err: any) {
      console.error('Apple Pay error:', err);
      setError(err.message || 'Failed to start Apple Pay');
      setIsProcessing(false);
      if (onError) {
        onError({
          code: 'APPLE_PAY_ERROR',
          message: err.message || 'Failed to start Apple Pay',
        });
      }
    }
  };

  const validateMerchant = async (validationURL: string): Promise<any> => {
    const response = await fetch('/api/apple-pay/validate-merchant', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ validationURL }),
    });

    if (!response.ok) {
      throw new Error('Merchant validation failed');
    }

    return response.json();
  };

  if (!isAvailable) {
    return null;
  }

  return (
    <div className={className}>
      <motion.button
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        onClick={handleApplePayClick}
        disabled={disabled || isProcessing}
        className={`
          w-full h-12 flex items-center justify-center gap-2
          bg-black text-white rounded-xl font-medium
          transition-all duration-300
          ${disabled || isProcessing ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-900'}
          ${success ? 'bg-green-600 hover:bg-green-600' : ''}
        `}
      >
        {isProcessing ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Processing...
          </>
        ) : success ? (
          <>
            <CheckCircle className="w-5 h-5" />
            Payment Successful
          </>
        ) : (
          <>
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
            </svg>
            {label}
          </>
        )}
      </motion.button>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 flex items-center gap-2 text-sm text-red-600 dark:text-red-400"
        >
          <AlertCircle className="w-4 h-4" />
          {error}
        </motion.div>
      )}
    </div>
  );
};

export const ApplePayInlineButton: React.FC<ApplePayButtonProps> = (props) => {
  return (
    <div className="relative">
      <ApplePayButton {...props} />
      <div className="mt-2 text-xs text-center text-gray-600 dark:text-gray-400">
        Quick and secure payment with Apple Pay
      </div>
    </div>
  );
};

export const ApplePayIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
};

export default ApplePayButton;
