import React, { useState } from 'react';
import { ShoppingBag, CreditCard, Coins, Sparkles, Check, Truck, Shield, Star, Wallet, X, AlertCircle, Zap, Database, Cpu, Wifi } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useInteractionTracker } from '../hooks/useInteractionTracker';
import { CloneStoryFollowUp } from './CloneStoryFollowUp';
import { DigitalClosetSync } from './DigitalClosetSync';
import { useWardrobe } from '../hooks/useWardrobe';
import { POVIdeasTab } from './POVIdeasTab';
import { POVEngineInterface } from './POVEngineInterface';

interface CloneItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: 'USD' | 'tokens';
  imageUrl: string;
  size?: string;
  color?: string;
  culturalOrigin?: string;
  productId: string;
  povNodeId: string;
  affiliateCommission: number;
  royaltyPercentage: number;
  creatorId: string;
  creatorName: string;
}

interface CloneCommerceCheckoutProps {
  item: CloneItem;
  isOpen: boolean;
  onClose: () => void;
  onComplete: (orderData: any) => void;
}

export const CloneCommerceCheckout: React.FC<CloneCommerceCheckoutProps> = ({
  item,
  isOpen,
  onClose,
  onComplete
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'tokens' | 'card'>('wallet');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState<'validating' | 'smart_contract' | 'distributing' | 'complete'>('validating');
  const [showCloneStory, setShowCloneStory] = useState(false);
  const [showClosetSync, setShowClosetSync] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [showPOVRecommendations, setShowPOVRecommendations] = useState(false);
  const [showPOVEngine, setShowPOVEngine] = useState(false);
  const [showPOVIdeasTab, setShowPOVIdeasTab] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    country: '',
    zipCode: ''
  });

  const { state, addCultureTokens } = useAppContext();
  const { trackWalletTransaction, trackInteraction } = useInteractionTracker();
  const { addClonedItem } = useWardrobe();

  const tokenPrice = Math.floor(item.price * 10); // 1 USD = 10 tokens conversion
  const hasEnoughTokens = (state.user?.cultureTokens || 0) >= tokenPrice;
  const walletBalance = 2450; // Mock wallet balance

  const calculatePayouts = () => {
    const affiliatePayout = Math.floor(item.price * (item.affiliateCommission / 100));
    const royaltyPayout = Math.floor(item.price * (item.royaltyPercentage / 100));
    const platformFee = Math.floor(item.price * 0.15); // 15% platform fee
    const cultureTokensEarned = Math.floor(item.price * 0.1); // 10% back in tokens
    
    return { affiliatePayout, royaltyPayout, platformFee, cultureTokensEarned };
  };

  const payouts = calculatePayouts();

  const handleCheckout = async () => {
    setIsProcessing(true);
    
    try {
      // Step 1: Validate payment method and inventory
      setProcessingStep('validating');
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Step 2: Execute smart contract for royalty distribution
      setProcessingStep('smart_contract');
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Step 3: Distribute payouts to creators
      setProcessingStep('distributing');
      await new Promise(resolve => setTimeout(resolve, 600));
      
      // Step 4: Complete transaction
      setProcessingStep('complete');
      await new Promise(resolve => setTimeout(resolve, 400));
      
      // Generate Clone_Order_ID for tracking
      const orderData = {
        cloneOrderId: `clone_order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        item,
        paymentMethod,
        shippingAddress,
        totalPaid: paymentMethod === 'tokens' ? tokenPrice : item.price,
        currency: paymentMethod === 'tokens' ? 'tokens' : item.currency,
        timestamp: new Date(),
        payouts,
        // FinePOSEY Wallet transaction details
        walletTransaction: {
          transactionId: `tx_${Date.now()}`,
          method: paymentMethod,
          status: 'completed',
          walletAddress: state.user?.id || 'demo-wallet',
          blockchainTx: paymentMethod === 'tokens' ? `0x${Math.random().toString(16).substr(2, 40)}` : undefined
        }
      };

      // Track wallet transaction for analytics
      trackWalletTransaction(
        orderData.walletTransaction.transactionId,
        orderData.totalPaid,
        orderData.currency,
        'purchase'
      );

      // Track clone commerce conversion
      trackInteraction('clone_commerce_conversion', 'product', 'purchase', {
        cloneOrderId: orderData.cloneOrderId,
        productId: item.productId,
        povNodeId: item.povNodeId,
        creatorId: item.creatorId,
        paymentMethod,
        totalPaid: orderData.totalPaid,
        affiliateCommission: payouts.affiliatePayout,
        cultureTokensEarned: payouts.cultureTokensEarned
      });

      // Award culture tokens for purchase
      addCultureTokens(payouts.cultureTokensEarned);

      // Add item to digital wardrobe
      const wardrobeItem = addClonedItem({
        name: item.name,
        brand: item.brand,
        price: orderData.totalPaid,
        imageUrl: item.imageUrl,
        size: item.size,
        color: item.color,
        culturalOrigin: item.culturalOrigin,
        category: 'clothing', // Would be determined by item type
        tags: ['cloned-item'],
        cloneOrderId: orderData.cloneOrderId
      });

      setOrderComplete(true);
      // Trigger affiliate/royalty payouts via Smart Contract Layer
      console.log('Triggering payouts:', {
        affiliate: payouts.affiliatePayout,
        royalty: payouts.royaltyPayout,
        creator: item.creatorName,
        smartContract: 'auto_execute',
        blockchainNetwork: 'polygon'
      });

      onComplete(orderData);
      
      // Show post-purchase flows
      setTimeout(() => {
        setShowClosetSync(true);
      }, 1000);
      
      // Show POV Ideas tab after closet sync
      setTimeout(() => {
        setShowPOVIdeasTab(true);
      }, 2500);
      
      setTimeout(() => {
        setShowCloneStory(true);
      }, 8000);
    } catch (error) {
      console.error('Checkout failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center p-4 z-50">
      <div className="bg-white rounded-t-3xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Frictionless Shopping</h2>
              <p className="text-sm text-gray-600">Direct from cultural moment to your wardrobe</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item Preview */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-20 h-20 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h3 className="font-bold text-gray-900">{item.name}</h3>
              <p className="text-gray-600">{item.brand}</p>
              {item.size && (
                <p className="text-sm text-gray-500">Size: {item.size}</p>
              )}
              {item.color && (
                <p className="text-sm text-gray-500 capitalize">Color: {item.color}</p>
              )}
              <div className="text-xl font-bold text-purple-600 mt-2">
                {item.currency === 'USD' ? '$' : ''}{item.price}
                {item.currency === 'tokens' ? ' tokens' : ''}
              </div>
            </div>
          </div>

          {/* Cultural Origin */}
          {item.culturalOrigin && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="text-sm font-medium text-blue-900">Cultural Heritage</div>
              <div className="text-sm text-blue-700">{item.culturalOrigin}</div>
              <div className="text-xs text-blue-600 mt-1">
                Supporting cultural preservation through transparent sourcing
              </div>
            </div>
          )}
        </div>

        {/* Payment Method */}
        <div className="p-6 border-b border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-4">Payment Method</h4>
          
          <div className="space-y-3">
            {/* FinePOSEY Wallet */}
            <button
              onClick={() => setPaymentMethod('wallet')}
              className={`w-full p-4 rounded-xl border-2 transition-colors ${
                paymentMethod === 'wallet'
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Wallet className="w-5 h-5 text-purple-600" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900">FinePOSEY Wallet</div>
                    <div className="text-sm text-gray-600">Balance: ${walletBalance}</div>
                  </div>
                </div>
                <div className="text-purple-600 font-bold">${item.price}</div>
              </div>
            </button>

            {/* Culture Tokens */}
            <button
              onClick={() => setPaymentMethod('tokens')}
              className={`w-full p-4 rounded-xl border-2 transition-colors ${
                paymentMethod === 'tokens'
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900">Culture Tokens</div>
                    <div className="text-sm text-gray-600">
                      Balance: {state.user?.cultureTokens || 0}
                    </div>
                  </div>
                </div>
                <div className={`font-bold ${hasEnoughTokens ? 'text-purple-600' : 'text-red-600'}`}>
                  {tokenPrice} tokens
                </div>
              </div>
              {!hasEnoughTokens && (
                <div className="flex items-center space-x-2 mt-2 text-xs text-red-600">
                  <AlertCircle className="w-3 h-3" />
                  <span>Insufficient tokens - need {tokenPrice - (state.user?.cultureTokens || 0)} more</span>
                </div>
              )}
            </button>

            {/* Credit Card */}
            <button
              onClick={() => setPaymentMethod('card')}
              className={`w-full p-4 rounded-xl border-2 transition-colors ${
                paymentMethod === 'card'
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <CreditCard className="w-5 h-5 text-gray-600" />
                <div className="text-left">
                  <div className="font-medium text-gray-900">Credit Card</div>
                  <div className="text-sm text-gray-600">Visa, Mastercard, Amex</div>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Shipping Address */}
        <div className="p-6 border-b border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-4">Shipping Address</h4>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Street Address"
              value={shippingAddress.street}
              onChange={(e) => setShippingAddress(prev => ({ ...prev, street: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="City"
                value={shippingAddress.city}
                onChange={(e) => setShippingAddress(prev => ({ ...prev, city: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="text"
                placeholder="Zip Code"
                value={shippingAddress.zipCode}
                onChange={(e) => setShippingAddress(prev => ({ ...prev, zipCode: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <input
              type="text"
              placeholder="Country"
              value={shippingAddress.country}
              onChange={(e) => setShippingAddress(prev => ({ ...prev, country: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Order Summary */}
        <div className="p-6 border-b border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-4">Order Summary</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Item Price:</span>
              <span className="font-medium">
                {paymentMethod === 'tokens' ? `${tokenPrice} tokens` : `$${item.price}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Shipping:</span>
              <span className="font-medium text-green-600">Free</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Creator Support:</span>
              <span className="font-medium text-blue-600">${payouts.affiliatePayout}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Cultural Fund:</span>
              <span className="font-medium text-green-600">${payouts.royaltyPayout}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Culture Tokens Earned:</span>
              <span className="font-medium text-purple-600">+{payouts.cultureTokensEarned}</span>
            </div>
            <div className="border-t border-gray-200 pt-2">
              <div className="flex justify-between">
                <span className="font-semibold text-gray-900">Total:</span>
                <span className="font-bold text-purple-600">
                  {paymentMethod === 'tokens' ? `${tokenPrice} tokens` : `$${item.price}`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* One-Click Checkout Button */}
        <div className="p-6">
          <button
            onClick={handleCheckout}
            disabled={
              isProcessing || 
              (paymentMethod === 'tokens' && !hasEnoughTokens) || 
              (paymentMethod === 'wallet' && walletBalance < item.price) ||
              !shippingAddress.street
            }
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium flex items-center justify-center space-x-2"
          >
            {isProcessing ? (
              <>
                <Sparkles className="w-5 h-5 animate-spin" />
                <span>
                  {processingStep === 'validating' && 'Validating Payment...'}
                  {processingStep === 'smart_contract' && 'Executing Smart Contract...'}
                  {processingStep === 'distributing' && 'Distributing Royalties...'}
                  {processingStep === 'complete' && 'Finalizing...'}
                </span>
              </>
            ) : (
              <>
                <Check className="w-5 h-5" />
                <span>Complete Clone Purchase</span>
              </>
            )}
          </button>

          {/* Payment Method Validation */}
          {paymentMethod === 'wallet' && walletBalance < item.price && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-red-600" />
                <span className="text-sm text-red-700">
                  Insufficient wallet balance. Need ${item.price - walletBalance} more.
                </span>
              </div>
            </div>
          )}

          {/* Trust Indicators */}
          <div className="flex items-center justify-center space-x-6 mt-4 text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <Shield className="w-3 h-3" />
              <span>Secure Checkout</span>
            </div>
            <div className="flex items-center space-x-1">
              <Truck className="w-3 h-3" />
              <span>Fast Shipping</span>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="w-3 h-3" />
              <span>Authentic Items</span>
            </div>
          </div>

          {/* Creator Attribution */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="text-center">
              <div className="text-sm text-gray-600">
                Supporting cultural creator: <span className="font-medium text-gray-900">{item.creatorName}</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Transparent royalties via smart contract • Cultural preservation fund contribution
              </div>
            </div>
          </div>

          {/* Platform Integration Status */}
          <div className="mt-4 pt-4 border-t border-gray-200 bg-gray-50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-gray-700">System Architecture Status</span>
              <div className="flex items-center space-x-1">
                <Wifi className="w-3 h-3 text-green-500" />
                <span className="text-xs text-green-600">All Services Online</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-white rounded-lg p-2">
                <div className="flex items-center space-x-1 mb-1">
                  <Cpu className="w-3 h-3 text-purple-600" />
                  <span className="font-medium text-purple-800">Wardrobe AI™</span>
                </div>
                <div className="text-gray-600">Computer Vision + SKU Match</div>
                <div className="text-green-600 font-medium">✓ Active</div>
              </div>
              <div className="bg-white rounded-lg p-2">
                <div className="flex items-center space-x-1 mb-1">
                  <ShoppingBag className="w-3 h-3 text-blue-600" />
                  <span className="font-medium text-blue-800">Clone Commerce™</span>
                </div>
                <div className="text-gray-600">Product Catalogue + Pricing</div>
                <div className="text-green-600 font-medium">✓ Ready</div>
              </div>
              <div className="bg-white rounded-lg p-2">
                <div className="flex items-center space-x-1 mb-1">
                  <Wallet className="w-3 h-3 text-green-600" />
                  <span className="font-medium text-green-800">FinePOSEY Wallet</span>
                </div>
                <div className="text-gray-600">CULTURE TOKENS™ + Fiat</div>
                <div className="text-green-600 font-medium">✓ Connected</div>
              </div>
              <div className="bg-white rounded-lg p-2">
                <div className="flex items-center space-x-1 mb-1">
                  <Database className="w-3 h-3 text-orange-600" />
                  <span className="font-medium text-orange-800">Smart Contract</span>
                </div>
                <div className="text-gray-600">Rights + Royalty Routing</div>
                <div className="text-orange-600 font-medium">⏳ Standby</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Digital Closet Sync */}
      {showClosetSync && orderComplete && (
        <DigitalClosetSync
          clonedItem={{
            name: item.name,
            brand: item.brand,
            imageUrl: item.imageUrl,
            category: 'clothing',
            addedAt: new Date()
          }}
          isOpen={showClosetSync}
          onClose={() => setShowClosetSync(false)}
        />
      )}

      {/* Clone Story Follow-up */}
      {showCloneStory && orderComplete && (
        <CloneStoryFollowUp
          cloneData={{
            originalPOVId: 'original_pov_id', // Would come from item metadata
            originalCreatorId: item.creatorId,
            originalCreatorName: item.creatorName,
            clonedItemId: item.id,
            clonedItemName: item.name,
            clonedItemBrand: item.brand,
            purchaseDate: new Date(),
            cloneOrderId: `clone_order_${Date.now()}`
          }}
          isOpen={showCloneStory}
          onClose={() => setShowCloneStory(false)}
          onPublish={(storyData) => {
            console.log('Clone story published:', storyData);
            setShowCloneStory(false);
          }}
        />
      )}

      {/* POV Recommendation Engine */}
      {showPOVIdeasTab && orderComplete && (
        <POVIdeasTab
          purchasedItem={{
            id: item.id,
            name: item.name,
            brand: item.brand,
            category: 'fashion',
            price: item.price,
            imageUrl: item.imageUrl,
            style: ['luxury', 'minimalist'],
            colors: [item.color || 'red'],
            culturalOrigin: item.culturalOrigin
          }}
          isOpen={showPOVIdeasTab}
          onClose={() => setShowPOVIdeasTab(false)}
          onCreatePOV={(povData) => {
            console.log('Creating POV from ideas tab:', povData);
            setShowPOVIdeasTab(false);
          }}
        />
      )}

      {/* POV Engine (legacy) */}
      {showPOVEngine && orderComplete && (
        <POVEngineInterface
          purchasedItem={{
            id: item.id,
            name: item.name,
            brand: item.brand,
            category: 'fashion', // Would be determined from item data
            price: item.price,
            imageUrl: item.imageUrl,
            style: ['luxury', 'minimalist'], // Would come from item metadata
            colors: [item.color || 'black'], // Would come from item metadata
            culturalOrigin: item.culturalOrigin
          }}
          isOpen={showPOVEngine}
          onClose={() => setShowPOVEngine(false)}
          onCreatePOV={(recommendation) => {
            console.log('Creating POV from recommendation:', recommendation);
            setShowPOVEngine(false);
            // In production, this would open the POV creator with pre-filled data
          }}
        />
      )}
    </div>
  );
};