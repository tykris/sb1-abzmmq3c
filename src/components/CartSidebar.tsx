import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../hooks/useCart';
import { CheckoutModal } from './CheckoutModal';
import { RemoteInvoiceModal } from './RemoteInvoiceModal';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const { items, itemCount, cartTotal, updateQuantity, removeItem, loading } = useCart(user?.id);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showSendToFriend, setShowSendToFriend] = useState(false);

  const handleCheckout = () => {
    if (items.length === 0) {
      alert('Your cart is empty');
      return;
    }
    setShowCheckout(true);
  };

  const handleCheckoutSuccess = () => {
    setShowCheckout(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md z-50 bg-white dark:bg-gray-900 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Shopping Cart</h2>
            <p className="text-sm text-gray-500">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
              <p className="text-gray-500">Loading cart...</p>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 mb-2">Your cart is empty</p>
              <p className="text-sm text-gray-400">Add some items to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 bg-gray-50 dark:bg-gray-800 rounded-2xl p-4"
                >
                  {/* Product Image */}
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-700 flex-shrink-0">
                    {item.products?.images?.[0] ? (
                      <img
                        src={item.products.images[0]}
                        alt={item.products.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ShoppingBag className="w-8 h-8 text-gray-400 m-auto mt-8" />
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1 truncate">
                      {item.products?.name || 'Product'}
                    </h3>
                    <p className="text-sm text-gray-500 mb-2">
                      ${(item.products?.base_price || 0).toFixed(2)} each
                    </p>

                    <div className="flex items-center justify-between">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="w-8 h-8 bg-white dark:bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-semibold text-gray-900 dark:text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 bg-white dark:bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Item Total */}
                    <p className="text-right font-bold text-gray-900 dark:text-white mt-2">
                      ${((item.products?.base_price || 0) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 dark:border-gray-800 p-6 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                <span className="font-semibold text-gray-900 dark:text-white">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {cartTotal > 50 ? 'FREE' : '$9.99'}
                </span>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-2 flex justify-between">
                <span className="font-bold text-gray-900 dark:text-white">Total</span>
                <span className="font-bold text-xl text-gray-900 dark:text-white">
                  ${(cartTotal + (cartTotal > 50 ? 0 : 9.99)).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowSendToFriend(true)}
                className="py-3 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white font-semibold rounded-xl hover:border-blue-500 dark:hover:border-blue-500 tesla-transition flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send to Friend
              </button>
              <button
                onClick={handleCheckout}
                className="py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold rounded-xl hover:scale-[1.02] tesla-transition shadow-lg"
              >
                Checkout
              </button>
            </div>

            {cartTotal <= 50 && (
              <p className="text-xs text-center text-gray-500">
                Add ${(50 - cartTotal).toFixed(2)} more for free shipping
              </p>
            )}
          </div>
        )}
      </div>

      <CheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        cartItems={items}
        total={cartTotal}
        onSuccess={handleCheckoutSuccess}
      />

      <RemoteInvoiceModal
        isOpen={showSendToFriend}
        onClose={() => setShowSendToFriend(false)}
        onSuccess={() => {
          setShowSendToFriend(false);
          onClose();
        }}
        userId={user?.id || 'demo-user'}
        userName={user?.user_metadata?.full_name || 'User'}
        userHandle={user?.user_metadata?.handle || '@user'}
        sourceType="checkout"
        cartItems={items.map((item) => ({
          id: item.id,
          name: item.products?.name || 'Product',
          price: item.products?.base_price || 0,
          quantity: item.quantity,
          image_url: item.products?.images?.[0],
        }))}
        prefilledAmount={cartTotal + (cartTotal > 50 ? 0 : 9.99)}
        prefilledMemo={`Cart purchase (${items.length} items)`}
      />
    </>
  );
};
