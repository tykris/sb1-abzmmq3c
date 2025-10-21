import React, { useState, useRef } from 'react';
import { Search, Camera, Upload, AlertTriangle, Check, X, Shield, Eye, User, Clock, Calendar, ChevronRight, Briefcase } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface FacePinSearchProps {
  onClose: () => void;
  onDetectionFound: (accountName: string, contentCount: number) => void;
}

const FacePinSearch: React.FC<FacePinSearchProps> = ({ onClose, onDetectionFound }) => {
  const { state } = useAppContext();
  const user = state.user;
  const [searchStep, setSearchStep] = useState<'upload' | 'searching' | 'results'>('upload');
  const [searchMethod, setSearchMethod] = useState<'photo' | 'scan'>('photo');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [searchProgress, setSearchProgress] = useState(0);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [searchType, setSearchType] = useState<'all' | 'impersonation' | 'brand'>('all');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleStartScan = () => {
    if (searchMethod === 'scan') {
      setIsScanning(true);
      
      // Simulate scanning process
      const interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsScanning(false);
            setSearchStep('searching');
            startSearch();
            return 100;
          }
          return prev + 5;
        });
      }, 150);
    } else if (uploadedImage) {
      setSearchStep('searching');
      startSearch();
    }
  };

  const startSearch = () => {
    // Simulate search progress
    const interval = setInterval(() => {
      setSearchProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          
          // Generate mock results based on search type
          if (searchType === 'impersonation' || searchType === 'all') {
            setSearchResults([
              {
                type: 'impersonation',
                accountName: 'luxelyla_88',
                contentCount: 12,
                firstDetected: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
                thumbnailUrl: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg',
                confidence: 98.5
              },
              {
                type: 'impersonation',
                accountName: 'leyla_luxury_style',
                contentCount: 5,
                firstDetected: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
                thumbnailUrl: 'https://images.pexels.com/photos/1382731/pexels-photo-1382731.jpeg',
                confidence: 92.3
              }
            ]);
          }
          
          if (searchType === 'brand' || searchType === 'all') {
            setSearchResults(prev => [
              ...prev,
              {
                type: 'brand',
                brandName: 'XProtein',
                campaignName: 'Fitness Protein Campaign',
                contentCount: 3,
                firstDetected: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                thumbnailUrl: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg',
                confidence: 99.1
              },
              {
                type: 'brand',
                brandName: 'FitGear',
                campaignName: 'Summer Workout Collection',
                contentCount: 2,
                firstDetected: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
                thumbnailUrl: 'https://images.pexels.com/photos/4498482/pexels-photo-4498482.jpeg',
                confidence: 95.7
              }
            ]);
          }
          
          setSearchStep('results');
          return 100;
        }
        return prev + 2;
      });
    }, 100);
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const handleReportAccount = (accountName: string, contentCount: number) => {
    onDetectionFound(accountName, contentCount);
    onClose();
  };

  const handleNegotiateTerms = (brandName: string, campaignName: string) => {
    // In a real app, this would navigate to the negotiation screen
    console.log('Negotiating terms with:', brandName, 'for campaign:', campaignName);
    onClose();
  };

  const renderUploadStep = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-white mb-2">Search for Your Face</h2>
        <p className="text-gray-400">
          Search across the platform to find content that may contain your face without permission.
        </p>
      </div>

      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setSearchMethod('photo')}
          className={`flex-1 p-4 rounded-lg text-center transition-colors ${
            searchMethod === 'photo'
              ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-glow'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          <Upload className="h-8 w-8 mx-auto mb-2" />
          <span className="block">Upload Photo</span>
        </button>
        <button
          onClick={() => setSearchMethod('scan')}
          className={`flex-1 p-4 rounded-lg text-center transition-colors ${
            searchMethod === 'scan'
              ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-glow'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          <Camera className="h-8 w-8 mx-auto mb-2" />
          <span className="block">Use Camera</span>
        </button>
      </div>

      <div className="mb-6">
        <h3 className="text-white font-medium mb-3">Search For</h3>
        <div className="flex space-x-3">
          <button
            onClick={() => setSearchType('all')}
            className={`flex-1 p-3 rounded-lg text-center transition-colors ${
              searchType === 'all'
                ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-glow'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <Search className="h-6 w-6 mx-auto mb-2" />
            <span className="block">All Content</span>
          </button>
          <button
            onClick={() => setSearchType('impersonation')}
            className={`flex-1 p-3 rounded-lg text-center transition-colors ${
              searchType === 'impersonation'
                ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-glow'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <AlertTriangle className="h-6 w-6 mx-auto mb-2" />
            <span className="block">Fake Accounts</span>
          </button>
          <button
            onClick={() => setSearchType('brand')}
            className={`flex-1 p-3 rounded-lg text-center transition-colors ${
              searchType === 'brand'
                ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-glow'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <Briefcase className="h-6 w-6 mx-auto mb-2" />
            <span className="block">Brand Campaigns</span>
          </button>
        </div>
      </div>

      {searchMethod === 'photo' ? (
        <div className="relative aspect-square max-w-md mx-auto bg-gray-800 rounded-xl overflow-hidden mb-6">
          {uploadedImage ? (
            <img
              src={uploadedImage}
              alt="Uploaded face"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Upload className="h-16 w-16 text-primary-500 mb-4" />
              <p className="text-white text-lg font-medium mb-2">Upload a clear photo of your face</p>
              <p className="text-gray-400 text-sm max-w-xs text-center">
                Choose a photo where your face is clearly visible for the most accurate search results
              </p>
              <button
                onClick={triggerFileUpload}
                className="mt-6 bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-medium"
              >
                Select Photo
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          )}
        </div>
      ) : (
        <div className="relative aspect-square max-w-md mx-auto bg-gray-800 rounded-xl overflow-hidden mb-6">
          {isScanning ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-primary-500 border-t-transparent animate-spin"></div>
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
              <button
                onClick={handleStartScan}
                className="mt-6 bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-medium"
              >
                Start Scan
              </button>
            </div>
          )}
        </div>
      )}

      <div className="flex space-x-4">
        <button
          onClick={onClose}
          className="flex-1 bg-gray-800 hover:bg-gray-700 text-white rounded-lg py-3 font-medium transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleStartScan}
          disabled={searchMethod === 'photo' && !uploadedImage}
          className="flex-1 bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white rounded-lg py-3 font-medium transition-colors shadow-lg shadow-primary-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Start Search
        </button>
      </div>
    </div>
  );

  const renderSearchingStep = () => (
    <div className="space-y-6 text-center">
      <div className="flex items-center justify-end mb-4">
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white"
          aria-label="Close"
        >
          <X className="h-6 w-6" />
        </button>
      </div>
      
      <div className="relative w-32 h-32 mx-auto mb-6">
        <div className="absolute inset-0 rounded-full border-4 border-primary-500 border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-primary-500 text-2xl font-bold">{searchProgress}%</span>
        </div>
      </div>
      <h3 className="text-white text-xl font-bold mb-2">Searching Across Platform</h3>
      <p className="text-gray-400 max-w-md mx-auto">
        We're scanning the entire platform for content that may contain your face. This could take a few moments.
      </p>

      <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 max-w-md mx-auto">
        <div className="flex items-center mb-2">
          <Shield className="h-5 w-5 text-primary-500 mr-2" />
          <h4 className="text-white font-medium">Privacy Protection</h4>
        </div>
        <p className="text-gray-400 text-sm text-left">
          Your face data never leaves your device. We use a secure, privacy-preserving technique to search for matches without compromising your biometric data.
        </p>
      </div>
    </div>
  );

  const renderResultsStep = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">Search Results</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white"
          aria-label="Close"
        >
          <X className="h-6 w-6" />
        </button>
      </div>
      
      <div className="text-center mb-6">
        <p className="text-gray-400">
          We found {searchResults.length} instances where your face appears.
        </p>
      </div>

      {searchResults.length > 0 ? (
        <div className="space-y-4">
          {/* Impersonation Results */}
          {searchResults.filter(result => result.type === 'impersonation').length > 0 && (
            <div>
              <h3 className="text-white font-medium mb-3 flex items-center">
                <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                Potential Impersonation
              </h3>
              <div className="space-y-4">
                {searchResults.filter(result => result.type === 'impersonation').map((result, index) => (
                  <div key={index} className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                    <div className="flex items-start">
                      <img
                        src={result.thumbnailUrl}
                        alt={result.accountName}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="ml-4 flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-white font-medium">@{result.accountName}</h4>
                          <div className="bg-red-500/20 text-red-500 px-2 py-0.5 rounded-full text-xs">
                            {result.confidence.toFixed(1)}% match
                          </div>
                        </div>
                        <p className="text-gray-400 text-sm mb-2">
                          {result.contentCount} videos with your face • First detected {formatTimeAgo(result.firstDetected)}
                        </p>
                        
                        <div className="bg-red-500/10 rounded-lg p-3 mb-3">
                          <div className="flex items-start">
                            <AlertTriangle className="h-5 w-5 text-red-500 mr-2 mt-0.5" />
                            <div>
                              <p className="text-white text-sm font-medium">Potential Impersonation</p>
                              <p className="text-gray-300 text-sm">
                                This account may be using your likeness without permission.
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => handleReportAccount(result.accountName, result.contentCount)}
                          className="w-full bg-red-500 hover:bg-red-600 text-white rounded-lg py-2 text-sm font-medium transition-colors"
                        >
                          Report & Block
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Brand Campaign Results */}
          {searchResults.filter(result => result.type === 'brand').length > 0 && (
            <div>
              <h3 className="text-white font-medium mb-3 flex items-center">
                <Briefcase className="h-5 w-5 text-green-500 mr-2" />
                Brand Campaigns
              </h3>
              <div className="space-y-4">
                {searchResults.filter(result => result.type === 'brand').map((result, index) => (
                  <div key={index} className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                    <div className="flex items-start">
                      <img
                        src={result.thumbnailUrl}
                        alt={result.campaignName}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="ml-4 flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-white font-medium">{result.campaignName}</h4>
                          <div className="bg-green-500/20 text-green-500 px-2 py-0.5 rounded-full text-xs">
                            {result.confidence.toFixed(1)}% match
                          </div>
                        </div>
                        <p className="text-gray-400 text-sm mb-2">
                          by {result.brandName} • {result.contentCount} videos • First detected {formatTimeAgo(result.firstDetected)}
                        </p>
                        
                        <div className="bg-green-500/10 rounded-lg p-3 mb-3">
                          <div className="flex items-start">
                            <Briefcase className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                            <div>
                              <p className="text-white text-sm font-medium">Brand Collaboration Opportunity</p>
                              <p className="text-gray-300 text-sm">
                                This brand has included you in their campaign. You can negotiate terms for this appearance.
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => handleNegotiateTerms(result.brandName, result.campaignName)}
                          className="w-full bg-green-500 hover:bg-green-600 text-white rounded-lg py-2 text-sm font-medium transition-colors"
                        >
                          Negotiate Terms
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-8 bg-gray-800/30 rounded-lg">
          <Check className="h-12 w-12 text-green-500 mx-auto mb-3" />
          <p className="text-white font-medium">No Matches Detected</p>
          <p className="text-gray-400 text-sm mt-2">We didn't find any content using your face without permission.</p>
        </div>
      )}

      <div className="flex space-x-4">
        <button
          onClick={onClose}
          className="flex-1 bg-gray-800 hover:bg-gray-700 text-white rounded-lg py-3 font-medium transition-colors"
        >
          Close
        </button>
        <button
          onClick={() => setSearchStep('upload')}
          className="flex-1 bg-primary-500 hover:bg-primary-600 text-white rounded-lg py-3 font-medium transition-colors"
        >
          New Search
        </button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-gray-900 rounded-2xl p-6 shadow-2xl shadow-primary-500/20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white flex items-center">
            <Search className="h-6 w-6 text-primary-500 mr-2" />
            Face Search
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        {searchStep === 'upload' && renderUploadStep()}
        {searchStep === 'searching' && renderSearchingStep()}
        {searchStep === 'results' && renderResultsStep()}
      </div>
    </div>
  );
};

export default FacePinSearch;