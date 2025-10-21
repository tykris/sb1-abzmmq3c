import React, { useState } from 'react';
import { X, ShoppingBag, CreditCard, Wallet, Minus, Plus, Trash2, Tag, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';

export interface CheckoutItem {
  product: {
    id: string;
    name: string;
    brand: string;
    price: number;
    image: string;
  };
  quantity: number;
  size?: string;
  color?: string;
  originCloneId?: string;
}

interface UniversalCheckoutProps {
  items: CheckoutItem[];
  onComplete: (order: Order) => void;
  onClose: () => void;
  walletBalance?: number;
}

interface Order {
  id: string;
  items: CheckoutItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  paymentMethod: 'wallet' | 'card' | 'split';
  shippingAddress: ShippingAddress;
  timestamp: string;
}

interface ShippingAddress {
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

const UniversalCheckout: React.FC<UniversalCheckoutProps> = ({
  items: initialItems,
  onComplete,
  onClose,
  walletBalance = 0
}) => {
  const [items, setItems] = useState<CheckoutItem[]>(initialItems);
  const [step, setStep] = useState<'cart' | 'shipping' | 'payment' | 'processing'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'card' | 'split'>('wallet');
  const [splitAmount, setSplitAmount] = useState(0);
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    fullName: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US'
  });

  const updateQuantity = (index: number, delta: number) => {
    const newItems = [...items];
    newItems[index].quantity = Math.max(1, newItems[index].quantity + delta);
    setItems(newItems);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const applyDiscountCode = () => {
    if (discountCode.toUpperCase() === 'WELCOME10') {
      setAppliedDiscount(subtotal * 0.1);
    } else if (discountCode.toUpperCase() === 'SAVE20') {
      setAppliedDiscount(subtotal * 0.2);
    }
  };

  const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const tax = (subtotal - appliedDiscount) * 0.08;
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal - appliedDiscount + tax + shipping;

  const canUseWallet = walletBalance >= total;
  const walletShortfall = Math.max(0, total - walletBalance);

  const handleCheckout = async () => {
    setIsProcessing(true);
    setStep('processing');

    await new Promise(resolve => setTimeout(resolve, 2000));

    const order: Order = {
      id: `ORD-${Date.now()}`,
      items,
      subtotal,
      tax,
      shipping,
      total,
      paymentMethod,
      shippingAddress,
      timestamp: new Date().toISOString()
    };

    onComplete(order);
  };

  if (items.length === 0) {
    return (
      <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
        <Card padding="lg" className="max-w-md w-full text-center">
          <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Add some items to get started!</p>
          <Button variant="primary" onClick={onClose} className="w-full">
            Continue Shopping
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Checkout</h2>
            <div className="flex gap-2 mt-2">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                step === 'cart' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
              }`}>
                1. Cart
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                step === 'shipping' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
              }`}>
                2. Shipping
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                step === 'payment' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
              }`}>
                3. Payment
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="md:col-span-2 space-y-6">
              {step === 'cart' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Cart Items ({items.length})</h3>
                  {items.map((item, index) => (
                    <Card key={index} padding="sm" className="flex gap-4">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{item.product.name}</h4>
                        <p className="text-sm text-gray-600">{item.product.brand}</p>
                        {item.size && <p className="text-sm text-gray-600">Size: {item.size}</p>}
                        {item.color && <p className="text-sm text-gray-600">Color: {item.color}</p>}
                        <p className="text-lg font-bold text-gray-900 mt-2">${item.product.price}</p>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <button
                          onClick={() => removeItem(index)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(index, -1)}
                            className="p-1 rounded bg-gray-100 hover:bg-gray-200"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(index, 1)}
                            className="p-1 rounded bg-gray-100 hover:bg-gray-200"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </Card>
                  ))}

                  {/* Discount Code */}
                  <Card padding="sm">
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <input
                          type="text"
                          value={discountCode}
                          onChange={(e) => setDiscountCode(e.target.value)}
                          placeholder="Enter discount code"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <Button variant="outline" onClick={applyDiscountCode}>
                        <Tag className="w-4 h-4 mr-2" />
                        Apply
                      </Button>
                    </div>
                    {appliedDiscount > 0 && (
                      <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        Discount applied: -${appliedDiscount.toFixed(2)}
                      </p>
                    )}
                  </Card>
                </div>
              )}

              {step === 'shipping' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Shipping Address</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        value={shippingAddress.fullName}
                        onChange={(e) => setShippingAddress({...shippingAddress, fullName: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 1</label>
                      <input
                        type="text"
                        value={shippingAddress.addressLine1}
                        onChange={(e) => setShippingAddress({...shippingAddress, addressLine1: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 2 (Optional)</label>
                      <input
                        type="text"
                        value={shippingAddress.addressLine2}
                        onChange={(e) => setShippingAddress({...shippingAddress, addressLine2: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                      <input
                        type="text"
                        value={shippingAddress.city}
                        onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                      <input
                        type="text"
                        value={shippingAddress.state}
                        onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                      <input
                        type="text"
                        value={shippingAddress.zipCode}
                        onChange={(e) => setShippingAddress({...shippingAddress, zipCode: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                      <select
                        value={shippingAddress.country}
                        onChange={(e) => setShippingAddress({...shippingAddress, country: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="US">United States</option>
                        <option value="CA">Canada</option>
                        <option value="UK">United Kingdom</option>
                        <option value="AU">Australia</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {step === 'payment' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Payment Method</h3>

                  {/* Wallet Option */}
                  <button
                    onClick={() => setPaymentMethod('wallet')}
                    disabled={!canUseWallet}
                    className={`w-full p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === 'wallet'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    } ${!canUseWallet && 'opacity-50 cursor-not-allowed'}`}
                  >
                    <div className="flex items-center gap-3">
                      <Wallet className="w-6 h-6 text-blue-600" />
                      <div className="flex-1 text-left">
                        <p className="font-semibold text-gray-900">FinePOSEY Wallet</p>
                        <p className="text-sm text-gray-600">Balance: ${walletBalance.toFixed(2)}</p>
                        {!canUseWallet && (
                          <p className="text-sm text-red-600">Insufficient balance (need ${walletShortfall.toFixed(2)} more)</p>
                        )}
                      </div>
                    </div>
                  </button>

                  {/* Card Option */}
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`w-full p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === 'card'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-6 h-6 text-blue-600" />
                      <div className="flex-1 text-left">
                        <p className="font-semibold text-gray-900">Credit/Debit Card</p>
                        <p className="text-sm text-gray-600">Pay with card</p>
                      </div>
                    </div>
                  </button>

                  {/* Split Payment */}
                  {walletBalance > 0 && walletBalance < total && (
                    <button
                      onClick={() => setPaymentMethod('split')}
                      className={`w-full p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === 'split'
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                          <Wallet className="w-6 h-6 text-blue-600" />
                          <CreditCard className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="font-semibold text-gray-900">Split Payment</p>
                          <p className="text-sm text-gray-600">
                            ${walletBalance.toFixed(2)} wallet + ${walletShortfall.toFixed(2)} card
                          </p>
                        </div>
                      </div>
                    </button>
                  )}
                </div>
              )}

              {step === 'processing' && (
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader className="w-16 h-16 text-blue-600 animate-spin mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Processing your order...</h3>
                  <p className="text-gray-600">Please wait while we complete your purchase</p>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div>
              <Card padding="lg" className="sticky top-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-${appliedDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  {shipping === 0 && (
                    <p className="text-xs text-green-600 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      Free shipping on orders over $100
                    </p>
                  )}
                </div>
                <div className="border-t border-gray-200 pt-3 mb-6">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {step === 'cart' && (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => setStep('shipping')}
                    className="w-full"
                  >
                    Continue to Shipping
                  </Button>
                )}

                {step === 'shipping' && (
                  <div className="space-y-2">
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => setStep('payment')}
                      className="w-full"
                    >
                      Continue to Payment
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setStep('cart')}
                      className="w-full"
                    >
                      Back to Cart
                    </Button>
                  </div>
                )}

                {step === 'payment' && (
                  <div className="space-y-2">
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={handleCheckout}
                      disabled={isProcessing}
                      className="w-full"
                    >
                      {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setStep('shipping')}
                      className="w-full"
                    >
                      Back to Shipping
                    </Button>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UniversalCheckout;
