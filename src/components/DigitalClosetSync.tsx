import React from 'react';
import { X, Sparkles, Shirt, Check, Plus } from 'lucide-react';

interface ClonedItem {
  id: string;
  name: string;
  brand: string;
  imageUrl: string;
  category: string;
  addedAt: Date;
}

interface DigitalClosetSyncProps {
  clonedItem: ClonedItem;
  isOpen: boolean;
  onClose: () => void;
}

export const DigitalClosetSync: React.FC<DigitalClosetSyncProps> = ({
  clonedItem,
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Shirt className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Added to Digital Closet</h2>
              <p className="text-sm text-gray-600">Your clone is now in your wardrobe</p>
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
        <div className="p-6">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 mb-6">
            <div className="flex items-center space-x-4">
              <img
                src={clonedItem.imageUrl}
                alt={clonedItem.name}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">{clonedItem.name}</h3>
                <p className="text-gray-600">{clonedItem.brand}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <Check className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-700">Successfully added to wardrobe</span>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900">What's Next?</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <div>
                  <div className="font-medium text-purple-900">AI Styling Tips</div>
                  <div className="text-sm text-purple-700">Get personalized styling suggestions</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <Plus className="w-5 h-5 text-blue-600" />
                <div>
                  <div className="font-medium text-blue-900">Create Outfits</div>
                  <div className="text-sm text-blue-700">Mix and match with existing pieces</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={onClose}
            className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};