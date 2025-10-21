import React, { useState } from 'react';
import { ChevronDown, Store, Check } from 'lucide-react';
import { Storefront } from '../types/storefront';

interface StorefrontSwitcherProps {
  storefronts: Storefront[];
  activeStorefront: Storefront | null;
  onSwitch: (storefrontId: string) => void;
  className?: string;
}

export const StorefrontSwitcher: React.FC<StorefrontSwitcherProps> = ({
  storefronts,
  activeStorefront,
  onSwitch,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSwitch = (storefrontId: string) => {
    onSwitch(storefrontId);
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 bg-white border border-gray-300 rounded-xl px-4 py-3 hover:bg-gray-50 transition-colors"
      >
        {activeStorefront ? (
          <>
            <img
              src={activeStorefront.profileImage}
              alt={activeStorefront.name}
              className="w-8 h-8 rounded-lg object-cover"
            />
            <div className="text-left">
              <div className="font-medium text-gray-900">{activeStorefront.name}</div>
              <div className="text-sm text-gray-600">{activeStorefront.handle}</div>
            </div>
          </>
        ) : (
          <>
            <Store className="w-8 h-8 text-gray-400" />
            <div className="text-left">
              <div className="font-medium text-gray-900">Select Storefront</div>
              <div className="text-sm text-gray-600">Choose active storefront</div>
            </div>
          </>
        )}
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${
          isOpen ? 'rotate-180' : ''
        }`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
          <div className="py-2">
            {storefronts.map((storefront) => (
              <button
                key={storefront.id}
                onClick={() => handleSwitch(storefront.id)}
                className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <img
                  src={storefront.profileImage}
                  alt={storefront.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div className="flex-1 text-left">
                  <div className="font-medium text-gray-900">{storefront.name}</div>
                  <div className="text-sm text-gray-600">{storefront.handle}</div>
                  <div className="text-xs text-gray-500 capitalize">
                    {storefront.category} • {storefront.subscriptionTier}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${
                    storefront.isActive ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                  {activeStorefront?.id === storefront.id && (
                    <Check className="w-5 h-5 text-purple-600" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};