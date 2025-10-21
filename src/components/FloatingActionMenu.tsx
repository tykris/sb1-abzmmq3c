import React, { useState } from 'react';
import { Camera, Shirt, Palette, Sparkles, X, Plus, Award, Layers, Upload, DollarSign, Calendar, Wallet, Send } from 'lucide-react';
import { ContentUploadModal } from './ContentUploadModal';
import { RemoteInvoiceModal } from './RemoteInvoiceModal';

interface FloatingActionMenuProps {
  onFacePin: () => void;
  onWardrobe: () => void;
  onStyleAssist: () => void;
  onLoop: () => void;
  onPOVCamera?: () => void;
  onLOOPRank?: () => void;
  onPersonalFeed?: () => void;
  onTasteFeeds?: () => void;
  onEarnings?: () => void;
  onSeasonalHub?: () => void;
  onWallet?: () => void;
  userId?: string;
  userName?: string;
  userHandle?: string;
}

export const FloatingActionMenu: React.FC<FloatingActionMenuProps> = ({
  onFacePin,
  onWardrobe,
  onStyleAssist,
  onLoop,
  onPOVCamera,
  onLOOPRank,
  onPersonalFeed,
  onTasteFeeds,
  onEarnings,
  onSeasonalHub,
  onWallet,
  userId,
  userName,
  userHandle
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  const actions = [
    { id: 'upload', label: 'Upload Content', icon: Upload, color: 'bg-gradient-to-r from-pink-500 to-purple-600', action: () => setShowUploadModal(true) },
    { id: 'send-invoice', label: 'Send Invoice', icon: Send, color: 'bg-gradient-to-r from-blue-500 to-cyan-500', action: () => setShowInvoiceModal(true) },
    { id: 'wallet', label: 'My Wallet', icon: Wallet, color: 'bg-gradient-to-r from-emerald-500 to-green-600', action: onWallet },
    { id: 'seasonal-hub', label: 'Seasonal Hub™', icon: Calendar, color: 'bg-gradient-to-r from-orange-500 to-pink-500', action: onSeasonalHub },
    { id: 'earnings', label: 'My Earnings', icon: DollarSign, color: 'bg-gradient-to-r from-green-500 to-emerald-600', action: onEarnings },
    { id: 'taste-feeds', label: 'Taste Feeds', icon: Layers, color: 'bg-gradient-to-r from-purple-500 to-blue-500', action: onTasteFeeds },
    { id: 'personal-feed', label: 'Personal Feed', icon: Sparkles, color: 'bg-purple-500', action: onPersonalFeed },
    { id: 'pov-camera', label: 'POV Camera', icon: Camera, color: 'bg-purple-500', action: onPOVCamera },
    { id: 'face-pin', label: 'Face Pin', icon: Camera, color: 'bg-blue-500', action: onFacePin },
    { id: 'wardrobe', label: 'Wardrobe', icon: Shirt, color: 'bg-green-500', action: onWardrobe },
    { id: 'style-assist', label: 'Style AI', icon: Palette, color: 'bg-purple-500', action: onStyleAssist },
    { id: 'loop', label: 'Loop', icon: Sparkles, color: 'bg-blue-500', action: onLoop },
    { id: 'looprank', label: 'LOOPRank', icon: Award, color: 'bg-yellow-500', action: onLOOPRank }
  ].filter(action => action.action); // Filter out undefined actions

  const handleActionClick = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  return (
    <>
      <ContentUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onSuccess={() => {
          setShowUploadModal(false);
          // Optionally refresh feed
        }}
      />

      <div className="relative flex flex-col items-end">
      {/* Action Items */}
      <div className={`space-y-4 mb-6 tesla-transition w-full ${
        isOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95 pointer-events-none'
      }`}>
        {actions.map((action, index) => {
          const IconComponent = action.icon;
          return (
            <div
              key={action.id}
              className="flex items-center justify-end space-x-4"
              style={{
                transitionDelay: isOpen ? `${index * 80}ms` : `${(actions.length - index - 1) * 40}ms`,
                transition: 'all 0.4s var(--ease-tesla)'
              }}
            >
              <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl shadow-lg whitespace-nowrap">
                <span className="text-sm font-medium text-gray-800">{action.label}</span>
              </div>
              <button
                onClick={() => handleActionClick(action.action)}
                className={`w-14 h-14 ${action.color} rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl tesla-transition hover-scale flex-shrink-0`}
              >
                <IconComponent className="w-7 h-7 text-white" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Main Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center shadow-xl hover:shadow-2xl tesla-transition ${
          isOpen ? 'rotate-45 scale-110' : 'hover-scale'
        }`}
      >
        {isOpen ? (
          <X className="w-8 h-8 text-white tesla-transition" />
        ) : (
          <Plus className="w-8 h-8 text-white tesla-transition" />
        )}
      </button>
    </div>

    <RemoteInvoiceModal
      isOpen={showInvoiceModal}
      onClose={() => setShowInvoiceModal(false)}
      onSuccess={() => {
        setShowInvoiceModal(false);
        setIsOpen(false);
      }}
      userId={userId || 'demo-user'}
      userName={userName || 'User'}
      userHandle={userHandle || '@user'}
      sourceType="wallet"
    />
    </>
  );
};