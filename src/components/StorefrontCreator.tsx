import React, { useState } from 'react';
import { Store, X, Upload, Palette, Crown, Star } from 'lucide-react';
import { Storefront } from '../types/storefront';

interface StorefrontCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateStorefront: (data: Omit<Storefront, 'id' | 'createdAt' | 'updatedAt' | 'metrics' | 'team' | 'wallet'>) => Promise<Storefront>;
}

export const StorefrontCreator: React.FC<StorefrontCreatorProps> = ({
  isOpen,
  onClose,
  onCreateStorefront
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isCreating, setIsCreating] = useState(false);
  
  const [storefrontData, setStorefrontData] = useState({
    handle: '',
    name: '',
    description: '',
    category: 'fashion' as const,
    profileImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    coverImage: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
    subscriptionTier: 'starter' as const
  });

  const [selectedNameHandle, setSelectedNameHandle] = useState<{
    handle: string;
    name: string;
  } | null>(null);

  const [branding, setBranding] = useState({
    primaryColor: '#8B5CF6',
    secondaryColor: '#EC4899'
  });

  const [settings, setSettings] = useState({
    visibility: 'public' as const,
    allowCloning: true,
    requireApproval: false,
    autoAcceptCollabs: true,
    messagingEnabled: true,
    culturalSensitivityLevel: 'high' as const,
    contentModeration: 'auto' as const
  });

  const categories = [
    { id: 'fashion', name: 'Fashion', icon: '👗', description: 'Clothing, accessories, style' },
    { id: 'beauty', name: 'Beauty', icon: '💄', description: 'Skincare, makeup, wellness' },
    { id: 'fitness', name: 'Fitness', icon: '💪', description: 'Training, nutrition, health' },
    { id: 'travel', name: 'Travel', icon: '✈️', description: 'Experiences, destinations, culture' },
    { id: 'experiences', name: 'Experiences', icon: '🎭', description: 'Events, workshops, retreats' },
    { id: 'consulting', name: 'Consulting', icon: '💼', description: 'Professional services, advice' },
    { id: 'lifestyle', name: 'Lifestyle', icon: '🏠', description: 'Home, design, general lifestyle' }
  ];

  const subscriptionTiers = [
    {
      id: 'starter',
      name: 'Starter',
      price: 21,
      icon: Store,
      features: ['Up to 50 products', 'Basic analytics', 'Standard support'],
      limits: { maxProducts: 50, maxServices: 10, maxExperiences: 5 }
    },
    {
      id: 'creator',
      name: 'Creator',
      price: 49,
      icon: Star,
      features: ['Up to 200 products', 'Advanced analytics', 'Team collaboration', 'Priority support'],
      limits: { maxProducts: 200, maxServices: 50, maxExperiences: 20 }
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 179,
      icon: Crown,
      features: ['Unlimited products', 'Full analytics suite', 'Advanced team tools', 'White-glove support'],
      limits: { maxProducts: -1, maxServices: -1, maxExperiences: -1 }
    }
  ];

  const handleCreate = async () => {
    setIsCreating(true);
    try {
      const newStorefront = await onCreateStorefront({
        ownerId: 'demo-user', // Would come from context
        ...storefrontData,
        branding,
        isActive: true,
        products: [],
        services: [],
        experiences: [],
        settings,
        facePinSettings: {
          enabled: true,
          registeredFaces: [],
          approvalRequired: true,
          autoTagging: false,
          teamCanApprove: false,
          culturalSensitivityCheck: true
        },
        revenueStreams: []
      });

      // Reset form
      setCurrentStep(1);
      setStorefrontData({
        handle: '',
        name: '',
        description: '',
        category: 'fashion',
        profileImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
        coverImage: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        subscriptionTier: 'starter'
      });
      setBranding({ primaryColor: '#8B5CF6', secondaryColor: '#EC4899' });
      
      onClose();
    } catch (error) {
      console.error('Failed to create storefront:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleNameHandleSelect = (handle: string, name: string) => {
    setSelectedNameHandle({ handle, name });
    setStorefrontData(prev => ({
      ...prev,
      handle,
      name
    }));
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Brand Name & Handle *
        </label>
        <input
          type="text"
          value={storefrontData.name}
          onChange={(e) => setStorefrontData({ ...storefrontData, name: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          placeholder="Your brand name"
        />

        {storefrontData.name && (
          <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-green-900">✓ Name Entered</div>
                <div className="text-sm text-green-700">
                  {storefrontData.name}
                </div>
              </div>
              <div className="text-green-600 font-medium">Ready to use</div>
            </div>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </label>
        <textarea
          value={storefrontData.description}
          onChange={(e) => setStorefrontData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="Minimalist fashion and lifestyle curation"
          rows={3}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Category *
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setStorefrontData(prev => ({ ...prev, category: category.id as any }))}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                storefrontData.category === category.id
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-2xl mb-2">{category.icon}</div>
              <h4 className="font-semibold text-gray-900">{category.name}</h4>
              <p className="text-xs text-gray-600 mt-1">{category.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Subscription Tier *
        </label>
        <div className="space-y-4">
          {subscriptionTiers.map((tier) => {
            const IconComponent = tier.icon;
            const isSelected = storefrontData.subscriptionTier === tier.id;
            
            return (
              <button
                key={tier.id}
                onClick={() => setStorefrontData(prev => ({ ...prev, subscriptionTier: tier.id as any }))}
                className={`w-full p-6 rounded-xl border-2 text-left transition-all ${
                  isSelected
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg ${
                      isSelected ? 'bg-purple-100' : 'bg-gray-100'
                    }`}>
                      <IconComponent className={`w-6 h-6 ${
                        isSelected ? 'text-purple-600' : 'text-gray-600'
                      }`} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{tier.name}</h4>
                      <div className="text-2xl font-bold text-purple-600 mb-2">
                        ${tier.price}/month
                      </div>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {tier.features.map((feature, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <span className="w-1 h-1 bg-purple-500 rounded-full"></span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Brand Colors
        </label>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-600 mb-2">Primary Color</label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={branding.primaryColor}
                onChange={(e) => setBranding(prev => ({ ...prev, primaryColor: e.target.value }))}
                className="w-12 h-12 rounded-lg border border-gray-300"
              />
              <input
                type="text"
                value={branding.primaryColor}
                onChange={(e) => setBranding(prev => ({ ...prev, primaryColor: e.target.value }))}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-2">Secondary Color</label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={branding.secondaryColor}
                onChange={(e) => setBranding(prev => ({ ...prev, secondaryColor: e.target.value }))}
                className="w-12 h-12 rounded-lg border border-gray-300"
              />
              <input
                type="text"
                value={branding.secondaryColor}
                onChange={(e) => setBranding(prev => ({ ...prev, secondaryColor: e.target.value }))}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Profile Image
          </label>
          <div className="flex items-center space-x-4">
            <img
              src={storefrontData.profileImage}
              alt="Profile preview"
              className="w-16 h-16 rounded-xl object-cover"
            />
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
              <Upload className="w-4 h-4" />
              <span>Upload</span>
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cover Image
          </label>
          <div className="flex items-center space-x-4">
            <img
              src={storefrontData.coverImage}
              alt="Cover preview"
              className="w-16 h-10 rounded-lg object-cover"
            />
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
              <Upload className="w-4 h-4" />
              <span>Upload</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-6">
        <h4 className="font-semibold text-gray-900 mb-4">Storefront Settings</h4>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-medium text-gray-700">Allow Product Cloning</span>
              <p className="text-sm text-gray-600">Let users create clones of your products</p>
            </div>
            <input
              type="checkbox"
              checked={settings.allowCloning}
              onChange={(e) => setSettings(prev => ({ ...prev, allowCloning: e.target.checked }))}
              className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="font-medium text-gray-700">Require Content Approval</span>
              <p className="text-sm text-gray-600">Review content before it goes live</p>
            </div>
            <input
              type="checkbox"
              checked={settings.requireApproval}
              onChange={(e) => setSettings(prev => ({ ...prev, requireApproval: e.target.checked }))}
              className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="font-medium text-gray-700">Enable Messaging</span>
              <p className="text-sm text-gray-600">Allow customers to message you directly</p>
            </div>
            <input
              type="checkbox"
              checked={settings.messagingEnabled}
              onChange={(e) => setSettings(prev => ({ ...prev, messagingEnabled: e.target.checked }))}
              className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
            />
          </div>
        </div>
      </div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Store className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Create New Storefront</h2>
              <p className="text-sm text-gray-600">Set up your new business storefront</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`w-12 h-0.5 mx-2 ${
                    currentStep > step ? 'bg-purple-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="mt-2 text-sm text-gray-600">
            Step {currentStep}: {
              currentStep === 1 ? 'Basic Information' :
              currentStep === 2 ? 'Subscription & Features' :
              'Branding & Settings'
            }
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center p-6 border-t border-gray-200">
          <button
            onClick={() => currentStep > 1 ? setCurrentStep(currentStep - 1) : onClose()}
            className="px-6 py-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            {currentStep > 1 ? 'Previous' : 'Cancel'}
          </button>
          
          <div className="flex space-x-3">
            {currentStep < 3 ? (
              <button
                onClick={() => setCurrentStep(currentStep + 1)}
                disabled={
                  (currentStep === 1 && !selectedNameHandle) ||
                  (currentStep === 2 && !storefrontData.subscriptionTier)
                }
                className="bg-purple-600 text-white px-8 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleCreate}
                disabled={isCreating || !selectedNameHandle}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
              >
                {isCreating ? 'Creating...' : 'Create Storefront (+100 tokens)'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};