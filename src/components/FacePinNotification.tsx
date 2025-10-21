import React, { useState } from 'react';
import { Bell, Eye, DollarSign, X, ChevronRight, Shield, AlertTriangle, MessageSquare, Briefcase, Check, Star, Unlock } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

interface FacePinNotificationProps {
  onClose: () => void;
  onViewDashboard: () => void;
  type: 'detection' | 'monetization' | 'approval' | 'impersonation' | 'brand_collab';
  contentTitle: string;
  creatorName: string;
  timestamp: string;
  accountName?: string;
  brandName?: string;
}

const FacePinNotification: React.FC<FacePinNotificationProps> = ({
  onClose,
  onViewDashboard,
  type,
  contentTitle,
  creatorName,
  timestamp,
  accountName,
  brandName
}) => {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isReporting, setIsReporting] = useState(false);
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [showCollabOptions, setShowCollabOptions] = useState(false);
  const [collabTerms, setCollabTerms] = useState({
    requestPayment: true,
    requestAffiliateLink: true,
    requestRepost: false,
    requestFreeProduct: false
  });
  const [collabSubmitted, setCollabSubmitted] = useState(false);

  const getIcon = () => {
    switch (type) {
      case 'detection':
        return <Eye className="h-5 w-5 text-primary-500" />;
      case 'monetization':
        return <DollarSign className="h-5 w-5 text-primary-500" />;
      case 'approval':
        return <Shield className="h-5 w-5 text-primary-500" />;
      case 'impersonation':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'brand_collab':
        return <Briefcase className="h-5 w-5 text-green-500" />;
      default:
        return <Bell className="h-5 w-5 text-primary-500" />;
    }
  };

  const getTitle = () => {
    switch (type) {
      case 'detection':
        return 'Face Detected';
      case 'monetization':
        return 'Earnings Update';
      case 'approval':
        return 'Approval Needed';
      case 'impersonation':
        return 'Impersonation Alert';
      case 'brand_collab':
        return 'Brand Collaboration';
      default:
        return 'Face Pin Alert';
    }
  };

  const getMessage = () => {
    switch (type) {
      case 'detection':
        return `Your face was detected in "${contentTitle}" by ${creatorName}`;
      case 'monetization':
        return `You've earned coins from "${contentTitle}" by ${creatorName}`;
      case 'approval':
        return `${creatorName} is requesting to use your face in "${contentTitle}"`;
      case 'impersonation':
        return `Your face was detected in content from suspected fake account @${accountName}`;
      case 'brand_collab':
        return `You're included in ${brandName}'s campaign folder "${contentTitle}"`;
      default:
        return 'You have a new Face Pin notification';
    }
  };

  const handleReport = () => {
    setIsReporting(true);
  };

  const handleSubmitReport = () => {
    // In a real app, this would submit the report to the server
    setReportSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  const handleRequestCollabTerms = () => {
    setShowCollabOptions(true);
  };

  const handleSubmitCollabTerms = () => {
    // In a real app, this would submit the collaboration terms to the brand
    setCollabSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  const handleClaimContent = () => {
    // Navigate to claim & recovery workflow
    navigate('/face-pin', { state: { showClaimRecovery: true, accountName } });
    onClose();
  };

  if (reportSubmitted) {
    return (
      <div className="fixed bottom-4 right-4 bg-gray-900 rounded-xl shadow-lg shadow-primary-500/20 overflow-hidden transition-all duration-300 w-80">
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="p-2 bg-green-500/20 rounded-full mr-3">
                <Shield className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h3 className="text-white font-medium">Report Submitted</h3>
                <p className="text-gray-400 text-xs">We'll review this account</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="p-4">
          <p className="text-gray-300 text-sm mb-4">
            Thank you for your report. We've blocked monetization for this content while we investigate.
          </p>
        </div>
      </div>
    );
  }

  if (collabSubmitted) {
    return (
      <div className="fixed bottom-4 right-4 bg-gray-900 rounded-xl shadow-lg shadow-primary-500/20 overflow-hidden transition-all duration-300 w-80">
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="p-2 bg-green-500/20 rounded-full mr-3">
                <Check className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h3 className="text-white font-medium">Terms Submitted</h3>
                <p className="text-gray-400 text-xs">Sent to {brandName}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="p-4">
          <p className="text-gray-300 text-sm mb-4">
            Your collaboration terms have been sent to {brandName}. You'll be notified when they respond to your proposal.
          </p>
        </div>
      </div>
    );
  }

  if (isReporting) {
    return (
      <div className="fixed bottom-4 right-4 bg-gray-900 rounded-xl shadow-lg shadow-primary-500/20 overflow-hidden transition-all duration-300 w-80">
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="p-2 bg-red-500/20 rounded-full mr-3">
                <AlertTriangle className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <h3 className="text-white font-medium">Report Impersonation</h3>
                <p className="text-gray-400 text-xs">{new Date(timestamp).toLocaleTimeString()}</p>
              </div>
            </div>
            <button
              onClick={() => setIsReporting(false)}
              className="text-gray-400 hover:text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="p-4">
          <p className="text-gray-300 text-sm mb-4">
            Report @{accountName} for impersonation and unauthorized use of your face.
          </p>

          <div className="space-y-4">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-3">
              <h4 className="text-white text-sm font-medium mb-2">Report Details</h4>
              <div className="space-y-2">
                <div className="flex items-center">
                  <input type="checkbox" id="block-account" className="mr-2" defaultChecked />
                  <label htmlFor="block-account" className="text-gray-300 text-sm">Block this account</label>
                </div>
                <div className="flex items-center">
                  <input type="checkbox" id="remove-content" className="mr-2" defaultChecked />
                  <label htmlFor="remove-content" className="text-gray-300 text-sm">Request content removal</label>
                </div>
                <div className="flex items-center">
                  <input type="checkbox" id="prevent-monetization" className="mr-2" defaultChecked />
                  <label htmlFor="prevent-monetization" className="text-gray-300 text-sm">Prevent monetization</label>
                </div>
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={handleSubmitReport}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-lg py-2 text-sm font-medium transition-colors"
              >
                Submit Report
              </button>
              <button
                onClick={handleClaimContent}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white rounded-lg py-2 text-sm font-medium transition-colors"
              >
                Claim Content
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showCollabOptions) {
    return (
      <div className="fixed bottom-4 right-4 bg-gray-900 rounded-xl shadow-lg shadow-primary-500/20 overflow-hidden transition-all duration-300 w-80">
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="p-2 bg-green-500/20 rounded-full mr-3">
                <Briefcase className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h3 className="text-white font-medium">Collaboration Terms</h3>
                <p className="text-gray-400 text-xs">For {brandName}</p>
              </div>
            </div>
            <button
              onClick={() => setShowCollabOptions(false)}
              className="text-gray-400 hover:text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="p-4">
          <p className="text-gray-300 text-sm mb-4">
            Request collaboration terms for your appearance in "{contentTitle}".
          </p>

          <div className="space-y-4">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-3">
              <h4 className="text-white text-sm font-medium mb-2">Collaboration Terms</h4>
              <div className="space-y-2">
                <div className="flex items-center">
                  <input 
                    type="checkbox" 
                    id="payment" 
                    className="mr-2" 
                    checked={collabTerms.requestPayment}
                    onChange={() => setCollabTerms({...collabTerms, requestPayment: !collabTerms.requestPayment})}
                  />
                  <label htmlFor="payment" className="text-gray-300 text-sm">Request payment (500 coins)</label>
                </div>
                <div className="flex items-center">
                  <input 
                    type="checkbox" 
                    id="affiliate" 
                    className="mr-2" 
                    checked={collabTerms.requestAffiliateLink}
                    onChange={() => setCollabTerms({...collabTerms, requestAffiliateLink: !collabTerms.requestAffiliateLink})}
                  />
                  <label htmlFor="affiliate" className="text-gray-300 text-sm">Request affiliate link (15% commission)</label>
                </div>
                <div className="flex items-center">
                  <input 
                    type="checkbox" 
                    id="repost" 
                    className="mr-2" 
                    checked={collabTerms.requestRepost}
                    onChange={() => setCollabTerms({...collabTerms, requestRepost: !collabTerms.requestRepost})}
                  />
                  <label htmlFor="repost" className="text-gray-300 text-sm">Request brand repost of your content</label>
                </div>
                <div className="flex items-center">
                  <input 
                    type="checkbox" 
                    id="product" 
                    className="mr-2" 
                    checked={collabTerms.requestFreeProduct}
                    onChange={() => setCollabTerms({...collabTerms, requestFreeProduct: !collabTerms.requestFreeProduct})}
                  />
                  <label htmlFor="product" className="text-gray-300 text-sm">Request free product</label>
                </div>
              </div>
            </div>

            <div className="bg-blue-500/10 rounded-lg p-3">
              <div className="flex items-start">
                <Star className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                <div>
                  <p className="text-white text-sm font-medium">Pro Tip</p>
                  <p className="text-gray-300 text-xs">
                    As a micro-influencer, you can leverage your appearance in brand content to negotiate fair compensation and build relationships with brands.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleSubmitCollabTerms}
              className="w-full bg-green-500 hover:bg-green-600 text-white rounded-lg py-2 text-sm font-medium transition-colors"
            >
              Submit Terms
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`fixed bottom-4 right-4 bg-gray-900 rounded-xl shadow-lg shadow-primary-500/20 overflow-hidden transition-all duration-300 ${isExpanded ? 'w-80' : 'w-64'}`}>
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className={`p-2 ${
              type === 'impersonation' ? 'bg-red-500/20' : 
              type === 'brand_collab' ? 'bg-green-500/20' : 
              'bg-primary-500/20'
            } rounded-full mr-3`}>
              {getIcon()}
            </div>
            <div>
              <h3 className={`${
                type === 'impersonation' ? 'text-red-500' : 
                type === 'brand_collab' ? 'text-green-500' : 
                'text-white'
              } font-medium`}>{getTitle()}</h3>
              <p className="text-gray-400 text-xs">{new Date(timestamp).toLocaleTimeString()}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <p className={`${
          type === 'impersonation' ? 'text-red-300' : 
          type === 'brand_collab' ? 'text-green-300' : 
          'text-gray-300'
        } text-sm mb-4`}>
          {getMessage()}
        </p>

        <div className="flex justify-between">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-gray-400 hover:text-white text-sm"
          >
            {isExpanded ? 'Less Info' : 'More Info'}
          </button>
          {type === 'impersonation' ? (
            <div className="flex space-x-2">
              <button
                onClick={handleReport}
                className="text-red-500 hover:text-red-400 flex items-center text-sm"
              >
                Report
              </button>
              <button
                onClick={handleClaimContent}
                className="text-green-500 hover:text-green-400 flex items-center text-sm"
              >
                <Unlock className="h-4 w-4 mr-1" />
                Claim
              </button>
            </div>
          ) : type === 'brand_collab' ? (
            <button
              onClick={handleRequestCollabTerms}
              className="text-green-500 hover:text-green-400 flex items-center text-sm"
            >
              Request Terms
              <ChevronRight className="h-4 w-4 ml-1" />
            </button>
          ) : (
            <button
              onClick={onViewDashboard}
              className="text-primary-500 hover:text-primary-400 flex items-center text-sm"
            >
              View Dashboard
              <ChevronRight className="h-4 w-4 ml-1" />
            </button>
          )}
        </div>

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-gray-800 animate-fadeIn">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <h4 className="text-white text-sm font-medium mb-2">What does this mean?</h4>
              <p className="text-gray-400 text-xs">
                {type === 'detection' && 'Your face has been detected in content uploaded to FinePOSEY. You can review and manage this detection in your Face Pin dashboard.'}
                {type === 'monetization' && 'You\'ve earned coins from content featuring your face. These earnings are automatically added to your wallet.'}
                {type === 'approval' && 'Someone wants to use content featuring your face. You can approve or reject this request in your Face Pin dashboard.'}
                {type === 'impersonation' && 'Your face has been detected in content from an account that may be impersonating you. You can report this account and claim the content to protect your digital identity.'}
                {type === 'brand_collab' && 'A brand has included you in their campaign. You can approve this usage and request collaboration terms to monetize your appearance.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FacePinNotification;