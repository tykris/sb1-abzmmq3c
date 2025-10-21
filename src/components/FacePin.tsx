import React, { useState } from 'react';
import { Shield, Bell, DollarSign, Camera, Check, X, AlertTriangle, Settings, Eye, Lock, Zap, User, FileText, ChevronRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface FacePinProps {
  onClose?: () => void;
}

const FacePin: React.FC<FacePinProps> = ({ onClose }) => {
  const { state } = useAppContext();
  const user = state.user;
  const updateUserFacePin = (data: any) => console.log('Update face pin:', data);
  const [step, setStep] = useState<'intro' | 'scan' | 'settings' | 'success'>('intro');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [facePinEnabled, setFacePinEnabled] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState({
    appearanceAlerts: true,
    monetizationOpportunities: true,
    approvalRequests: true,
    royaltyPayments: true
  });
  const [monetizationSettings, setMonetizationSettings] = useState({
    allowMonetization: true,
    royaltyPercentage: 15,
    minimumPayment: 5,
    autoApprove: false
  });
  const [privacySettings, setPrivacySettings] = useState({
    allowTagging: true,
    requireApproval: true,
    blockList: [] as string[],
    allowList: [] as string[]
  });

  const handleScan = () => {
    setIsScanning(true);
    
    // Simulate scanning process
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setStep('settings');
          return 100;
        }
        return prev + 5;
      });
    }, 150);
  };

  const handleEnableFacePin = () => {
    setFacePinEnabled(true);
    
    // Create FacePin data object
    const facePinData = {
      id: `facepin-${user.id}`,
      userId: user.id,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      settings: {
        requireApproval: privacySettings.requireApproval,
        enableRoyalties: monetizationSettings.allowMonetization,
        autoApproveClique: false,
        autoApproveCliquePlus: false,
        notificationPreferences: {
          email: notificationSettings.appearanceAlerts,
          push: notificationSettings.approvalRequests,
          inApp: true
        },
        royaltyRate: monetizationSettings.royaltyPercentage
      },
      stats: {
        totalAppearances: 0,
        pendingApprovals: 0,
        totalEarnings: 0,
        approvedAppearances: 0,
        deniedAppearances: 0
      }
    };
    
    // Update user's facePin data
    updateUserFacePin(facePinData);
    
    setStep('success');
  };

  const renderIntro = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Shield className="h-8 w-8 text-primary-500 mr-3" />
          <h2 className="text-xl font-bold text-white">Face Pin</h2>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        )}
      </div>
      <p className="text-gray-300 mb-4">
        Face Pin is a revolutionary tool that lets you claim, control, and monetize the use of your face in digital content across the FinePOSEY platform.
      </p>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Bell className="h-5 w-5 text-primary-500 mr-2" />
            <h3 className="text-white font-medium">Detection & Notification</h3>
          </div>
          <p className="text-gray-400 text-sm">
            Get notified when your face appears in any content uploaded to the platform.
          </p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Lock className="h-5 w-5 text-primary-500 mr-2" />
            <h3 className="text-white font-medium">Approval Control</h3>
          </div>
          <p className="text-gray-400 text-sm">
            Require your approval before your face can be published in content.
          </p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
          <div className="flex items-center mb-2">
            <DollarSign className="h-5 w-5 text-primary-500 mr-2" />
            <h3 className="text-white font-medium">Royalty Payments</h3>
          </div>
          <p className="text-gray-400 text-sm">
            Earn royalties when your face contributes to monetized content.
          </p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Zap className="h-5 w-5 text-primary-500 mr-2" />
            <h3 className="text-white font-medium">Continuous Discovery</h3>
          </div>
          <p className="text-gray-400 text-sm">
            Stay visible and earn as your appearances resurface over time.
          </p>
        </div>
      </div>

      <div className="bg-blue-500/10 rounded-lg p-4 flex items-start">
        <AlertTriangle className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
        <div>
          <p className="text-blue-500 font-medium mb-1">Why Face Pin Matters</p>
          <p className="text-gray-300 text-sm">
            Fake accounts and video theft have become a digital epidemic. Millions of users wake up to find their face or voice used to build entire online personas—often for profit, always without consent. Face Pin makes that impossible on FinePOSEY.
          </p>
        </div>
      </div>

      <button
        onClick={() => setStep('scan')}
        className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white rounded-lg py-3 font-medium transition-colors shadow-lg shadow-primary-500/20"
      >
        Get Started with Face Pin
      </button>
    </div>
  );

  const renderScan = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white mb-2">Scan Your Face</h2>
        {onClose && (
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        )}
      </div>
      <p className="text-gray-400">
        We'll scan your face to create a unique digital signature that identifies you across the platform.
      </p>

      <div className="relative aspect-square max-w-md mx-auto bg-gray-800 rounded-xl overflow-hidden mb-6">
        {isScanning ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="relative w-48 h-48">
              <div className="absolute inset-0 border-4 border-dashed border-primary-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-primary-500 text-xl font-bold">{scanProgress}%</span>
              </div>
            </div>
            <p className="text-white mt-6">Scanning your face...</p>
            <p className="text-gray-400 text-sm mt-2">Please keep still</p>
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Camera className="h-16 w-16 text-primary-500 mb-4" />
            <p className="text-white text-lg font-medium mb-2">Ready to Scan</p>
            <p className="text-gray-400 text-sm max-w-xs text-center">
              Position your face in the center of the frame and ensure good lighting
            </p>
          </div>
        )}
      </div>

      <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 mb-6">
        <h3 className="text-white font-medium mb-3">Privacy Notice</h3>
        <p className="text-gray-400 text-sm">
          Your facial data never leaves your device. We use a secure, privacy-preserving technique to create a unique signature that can't be reverse-engineered into an image of your face.
        </p>
      </div>

      <div className="flex space-x-4">
        <button
          onClick={() => setStep('intro')}
          className="flex-1 bg-gray-800 hover:bg-gray-700 text-white rounded-lg py-3 font-medium transition-colors"
        >
          Back
        </button>
        <button
          onClick={handleScan}
          disabled={isScanning}
          className="flex-1 bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white rounded-lg py-3 font-medium transition-colors shadow-lg shadow-primary-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isScanning ? 'Scanning...' : 'Start Scan'}
        </button>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="h-8 w-8 text-green-500" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Face Scan Complete</h2>
          <p className="text-gray-400">
            Your face signature has been created. Now let's customize your Face Pin settings.
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        )}
      </div>

      <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-medium">Notification Settings</h3>
          <button className="text-primary-500 text-sm">Edit</button>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-gray-400 text-sm flex items-center">
              <Bell className="h-4 w-4 mr-2" />
              <span>Appearance Alerts</span>
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notificationSettings.appearanceAlerts}
                onChange={(e) => setNotificationSettings({
                  ...notificationSettings,
                  appearanceAlerts: e.target.checked
                })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <label className="text-gray-400 text-sm flex items-center">
              <DollarSign className="h-4 w-4 mr-2" />
              <span>Monetization Opportunities</span>
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notificationSettings.monetizationOpportunities}
                onChange={(e) => setNotificationSettings({
                  ...notificationSettings,
                  monetizationOpportunities: e.target.checked
                })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-medium">Monetization Settings</h3>
          <button className="text-primary-500 text-sm">Edit</button>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-gray-400 text-sm flex items-center">
              <DollarSign className="h-4 w-4 mr-2" />
              <span>Allow Monetization</span>
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={monetizationSettings.allowMonetization}
                onChange={(e) => setMonetizationSettings({
                  ...monetizationSettings,
                  allowMonetization: e.target.checked
                })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>
          <div>
            <label className="text-gray-400 text-sm block mb-2">Royalty Percentage</label>
            <div className="flex items-center">
              <input
                type="range"
                min="5"
                max="30"
                step="5"
                value={monetizationSettings.royaltyPercentage}
                onChange={(e) => setMonetizationSettings({
                  ...monetizationSettings,
                  royaltyPercentage: parseInt(e.target.value)
                })}
                className="flex-1 mr-4 accent-primary-500"
              />
              <span className="text-white font-medium">{monetizationSettings.royaltyPercentage}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-medium">Privacy Settings</h3>
          <button className="text-primary-500 text-sm">Edit</button>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-gray-400 text-sm flex items-center">
              <Lock className="h-4 w-4 mr-2" />
              <span>Require Approval</span>
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={privacySettings.requireApproval}
                onChange={(e) => setPrivacySettings({
                  ...privacySettings,
                  requireApproval: e.target.checked
                })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <label className="text-gray-400 text-sm flex items-center">
              <User className="h-4 w-4 mr-2" />
              <span>Allow Tagging</span>
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={privacySettings.allowTagging}
                onChange={(e) => setPrivacySettings({
                  ...privacySettings,
                  allowTagging: e.target.checked
                })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>
        </div>
      </div>

      <div className="flex space-x-4">
        <button
          onClick={() => setStep('scan')}
          className="flex-1 bg-gray-800 hover:bg-gray-700 text-white rounded-lg py-3 font-medium transition-colors"
        >
          Back
        </button>
        <button
          onClick={handleEnableFacePin}
          className="flex-1 bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white rounded-lg py-3 font-medium transition-colors shadow-lg shadow-primary-500/20"
        >
          Enable Face Pin
        </button>
      </div>
    </div>
  );

  const renderSuccess = () => (
    <div className="space-y-6 text-center">
      <div className="flex items-center justify-end mb-4">
        {onClose && (
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        )}
      </div>
      
      <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
        <Check className="h-10 w-10 text-green-500" />
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">Face Pin Enabled!</h2>
      <p className="text-gray-400 max-w-md mx-auto">
        Your face is now protected across the FinePOSEY platform. You'll be notified when your face appears in content and can control how it's used.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto mt-8">
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 text-center">
          <Bell className="h-8 w-8 text-primary-500 mx-auto mb-2" />
          <h3 className="text-white font-medium mb-1">Notifications</h3>
          <p className="text-gray-400 text-sm">
            You'll be alerted when your face is detected
          </p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 text-center">
          <DollarSign className="h-8 w-8 text-primary-500 mx-auto mb-2" />
          <h3 className="text-white font-medium mb-1">Royalties</h3>
          <p className="text-gray-400 text-sm">
            Earn from content featuring your face
          </p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 text-center">
          <Lock className="h-8 w-8 text-primary-500 mx-auto mb-2" />
          <h3 className="text-white font-medium mb-1">Control</h3>
          <p className="text-gray-400 text-sm">
            Approve or deny use of your likeness
          </p>
        </div>
      </div>

      <div className="mt-8">
        <button
          onClick={onClose}
          className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white rounded-lg px-8 py-3 font-medium transition-colors shadow-lg shadow-primary-500/20 mx-auto"
        >
          Start Exploring
        </button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-gray-900 rounded-2xl p-6 shadow-2xl shadow-primary-500/20">
        {step === 'intro' && renderIntro()}
        {step === 'scan' && renderScan()}
        {step === 'settings' && renderSettings()}
        {step === 'success' && renderSuccess()}
      </div>
    </div>
  );
};

export default FacePin;