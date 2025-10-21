import React, { useState } from 'react';
import { Shield, Upload, Check, X, Receipt, AlertCircle, Star, Eye } from 'lucide-react';
import { useInteractionTracker } from '../hooks/useInteractionTracker';

interface VerifiedPurchaseBadgeProps {
  productId: string;
  productName: string;
  brand: string;
  hasReceipt?: boolean;
  receiptRef?: string;
  isCreator?: boolean;
  onVerificationUpdate?: (verified: boolean, receiptRef?: string) => void;
  className?: string;
}

export const VerifiedPurchaseBadge: React.FC<VerifiedPurchaseBadgeProps> = ({
  productId,
  productName,
  brand,
  hasReceipt = false,
  receiptRef,
  isCreator = false,
  onVerificationUpdate,
  className = ''
}) => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadedReceipt, setUploadedReceipt] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState<'verified' | 'pending' | 'none'>(
    hasReceipt ? 'verified' : 'none'
  );

  const { trackInteraction } = useInteractionTracker();

  const handleReceiptUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedReceipt(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVerifyReceipt = async () => {
    if (!uploadedReceipt) return;

    setIsProcessing(true);
    
    // Simulate receipt verification process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock verification result (90% success rate)
    const isVerified = Math.random() > 0.1;
    
    if (isVerified) {
      const newReceiptRef = `receipt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      setVerificationStatus('verified');
      onVerificationUpdate?.(true, newReceiptRef);
      
      // Track successful verification
      trackInteraction(productId, 'product', 'save', {
        action: 'receipt_verification',
        productName,
        brand,
        verified: true
      });
    } else {
      setVerificationStatus('none');
      // Track failed verification
      trackInteraction(productId, 'product', 'save', {
        action: 'receipt_verification',
        productName,
        brand,
        verified: false
      });
    }
    
    setIsProcessing(false);
    setShowUploadModal(false);
    setUploadedReceipt(null);
  };

  const getBadgeColor = () => {
    switch (verificationStatus) {
      case 'verified': return 'bg-green-100 text-green-700 border-green-300';
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'none': return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getBadgeIcon = () => {
    switch (verificationStatus) {
      case 'verified': return <Shield className="w-3 h-3" />;
      case 'pending': return <AlertCircle className="w-3 h-3" />;
      case 'none': return <Receipt className="w-3 h-3" />;
    }
  };

  const getBadgeText = () => {
    switch (verificationStatus) {
      case 'verified': return 'Verified Purchase';
      case 'pending': return 'Verification Pending';
      case 'none': return isCreator ? 'Add Receipt' : 'Unverified';
    }
  };

  return (
    <>
      <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getBadgeColor()} ${className}`}>
        {getBadgeIcon()}
        <span>{getBadgeText()}</span>
        {isCreator && verificationStatus === 'none' && (
          <button
            onClick={() => setShowUploadModal(true)}
            className="ml-1 hover:bg-white/50 rounded-full p-0.5 transition-colors"
          >
            <Upload className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Receipt Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Receipt className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Verify Purchase</h3>
                    <p className="text-sm text-gray-600">Upload receipt for authenticity boost</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Product Info */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="font-medium text-gray-900">{productName}</div>
                <div className="text-sm text-gray-600">{brand}</div>
              </div>

              {/* Upload Area */}
              <div className="mb-6">
                {!uploadedReceipt ? (
                  <label className="flex flex-col items-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-purple-300 transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-sm font-medium text-gray-700">Upload Receipt</span>
                    <span className="text-xs text-gray-500 mt-1">JPG, PNG, or PDF</span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleReceiptUpload}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-medium text-gray-900">Receipt uploaded</span>
                    </div>
                    <img
                      src={uploadedReceipt}
                      alt="Receipt preview"
                      className="w-full h-32 object-cover rounded-lg mt-3"
                    />
                  </div>
                )}
              </div>

              {/* Privacy Notice */}
              <div className="bg-blue-50 rounded-lg p-3 mb-6">
                <div className="flex items-center space-x-2 mb-1">
                  <Eye className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-900">Privacy Protected</span>
                </div>
                <div className="text-xs text-blue-800">
                  Receipt details are encrypted and only used for verification. 
                  Only the "Verified Purchase" badge is shown publicly.
                </div>
              </div>

              {/* Benefits */}
              <div className="bg-green-50 rounded-lg p-3 mb-6">
                <div className="text-sm font-medium text-green-900 mb-2">Verification Benefits:</div>
                <div className="space-y-1 text-xs text-green-800">
                  <div>• +20% authenticity boost for your tags</div>
                  <div>• Higher clone rates from verified products</div>
                  <div>• Improved Wardrobe AI™ training data</div>
                  <div>• Community trust building</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="flex-1 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleVerifyReceipt}
                  disabled={!uploadedReceipt || isProcessing}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2 rounded-lg hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
                >
                  {isProcessing ? 'Verifying...' : 'Verify Receipt'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};