import React, { useState, useEffect } from 'react';
import { Share2, Copy, Check, Calendar, Globe, Users, Lock, ExternalLink, QrCode, Clipboard, ArrowLeft, UserPlus, Star, Crown, X } from 'lucide-react';
import { useDeepLinkGenerator } from '../hooks/useDeepLinkGenerator';
import { useAppContext } from '../context/AppContext';

interface Props {
  contentId: string;
  contentType: 'folder' | 'highlight' | 'video' | 'content';
  onClose?: () => void;
}

export const Info = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const DeepLinkShare: React.FC<Props> = ({ contentId, contentType, onClose }) => {
  const { state } = useAppContext();
  const user = state.user;
  const { generateFolderLink, generateHighlightLink, generateVideoLink, generateContentLink, isLoading } = useDeepLinkGenerator();
  const [generatedLink, setGeneratedLink] = useState<string | null>(null);
  const [expiresInDays, setExpiresInDays] = useState<number | null>(null);
  const [isPublic, setIsPublic] = useState(true);
  const [utmSource, setUtmSource] = useState('');
  const [utmMedium, setUtmMedium] = useState('');
  const [utmCampaign, setUtmCampaign] = useState('');
  const [copied, setCopied] = useState(false);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [shareMode, setShareMode] = useState<'public' | 'clique' | 'cliquePlus'>('public');
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [showQRCode, setShowQRCode] = useState(false);

  useEffect(() => {
    // Generate link when component mounts
    generateLink();
  }, [contentId, contentType, shareMode]);

  const generateLink = async () => {
    const options = {
      expiresInDays: expiresInDays || undefined,
      isPublic: shareMode === 'public' ? isPublic : false,
      utmSource: utmSource || undefined,
      utmMedium: utmMedium || undefined,
      utmCampaign: utmCampaign || undefined,
      trackingParams: shareMode !== 'public' ? {
        shareMode: shareMode,
        sharedBy: user.id,
        sharedWith: Array.from(selectedUsers).join(',')
      } : undefined
    };
    
    let link: string | null = null;
    
    switch (contentType) {
      case 'folder':
        link = await generateFolderLink(contentId, options);
        break;
      case 'highlight':
        link = await generateHighlightLink(contentId, options);
        break;
      case 'video':
        link = await generateVideoLink(contentId, options);
        break;
      case 'content':
        link = await generateContentLink(contentId, options);
        break;
    }
    
    setGeneratedLink(link);
  };

  const copyToClipboard = () => {
    if (generatedLink) {
      navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareToSocial = (platform: 'twitter' | 'facebook' | 'linkedin' | 'email') => {
    if (!generatedLink) return;
    
    let url = '';
    const text = `Check out this ${contentType} on Highlights!`;
    
    switch (platform) {
      case 'twitter':
        url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(generatedLink)}&text=${encodeURIComponent(text)}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(generatedLink)}`;
        break;
      case 'linkedin':
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(generatedLink)}`;
        break;
      case 'email':
        url = `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(generatedLink)}`;
        break;
    }
    
    window.open(url, '_blank');
  };

  const handleUserSelect = (userId: string) => {
    const newSelected = new Set(selectedUsers);
    if (newSelected.has(userId)) {
      newSelected.delete(userId);
    } else {
      newSelected.add(userId);
    }
    setSelectedUsers(newSelected);
  };

  const getFilteredUsers = () => {
    const userList = shareMode === 'clique' ? user.clique || [] : user.cliquePlus || [];
    
    if (!searchQuery) return userList;
    
    return userList.filter(u => 
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.username.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const handleShareWithSelected = () => {
    if (selectedUsers.size === 0) return;
    
    // In a real app, this would send notifications to the selected users
    // For now, we'll just regenerate the link with the selected users as tracking params
    generateLink();
  };

  return (
    <div className="bg-gray-900/50 backdrop-blur-lg rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-medium flex items-center">
          <Share2 className="h-5 w-5 text-primary-500 mr-2" />
          Share {contentType.charAt(0).toUpperCase() + contentType.slice(1)}
        </h3>
        {onClose && (
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Share Mode Selector */}
        <div>
          <h4 className="text-white text-sm font-medium mb-3">Share With</h4>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setShareMode('public')}
              className={`flex flex-col items-center justify-center p-4 rounded-lg transition-colors ${
                shareMode === 'public'
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-glow'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              <Globe className="h-6 w-6 mb-2" />
              <span className="text-sm">Public</span>
            </button>
            <button
              onClick={() => setShareMode('clique')}
              className={`flex flex-col items-center justify-center p-4 rounded-lg transition-colors ${
                shareMode === 'clique'
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-glow'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              <Users className="h-6 w-6 mb-2" />
              <span className="text-sm">My Clique</span>
            </button>
            <button
              onClick={() => setShareMode('cliquePlus')}
              className={`flex flex-col items-center justify-center p-4 rounded-lg transition-colors ${
                shareMode === 'cliquePlus'
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-glow'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              <Crown className="h-6 w-6 mb-2" />
              <span className="text-sm">Clique+</span>
            </button>
          </div>
        </div>

        {/* Clique/Clique+ User Selection */}
        {(shareMode === 'clique' || shareMode === 'cliquePlus') && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-white text-sm font-medium">Select Recipients</h4>
              <span className="text-gray-400 text-xs">
                {selectedUsers.size} selected
              </span>
            </div>
            
            <div className="relative mb-3">
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-800 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
            
            <div className="max-h-60 overflow-y-auto bg-gray-800 rounded-lg mb-3">
              {getFilteredUsers().length > 0 ? (
                getFilteredUsers().map(user => (
                  <div 
                    key={user.id}
                    className={`flex items-center justify-between p-3 hover:bg-gray-700 cursor-pointer ${
                      selectedUsers.has(user.id) ? 'bg-primary-500/20' : ''
                    }`}
                    onClick={() => handleUserSelect(user.id)}
                  >
                    <div className="flex items-center">
                      <img 
                        src={user.profilePicture} 
                        alt={user.username} 
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div className="ml-3">
                        <div className="flex items-center">
                          <span className="text-white text-sm font-medium">{user.name}</span>
                          {user.verified && <Star className="h-3 w-3 text-primary-500 ml-1" />}
                        </div>
                        <span className="text-gray-400 text-xs">@{user.username}</span>
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border ${
                      selectedUsers.has(user.id) 
                        ? 'bg-primary-500 border-primary-500 flex items-center justify-center' 
                        : 'border-gray-500'
                    }`}>
                      {selectedUsers.has(user.id) && <Check className="h-3 w-3 text-white" />}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-gray-400">
                  {shareMode === 'clique' 
                    ? "You don't have any users in your Clique yet" 
                    : "You don't have any users in your Clique+ yet"}
                </div>
              )}
            </div>
            
            <button
              onClick={handleShareWithSelected}
              disabled={selectedUsers.size === 0}
              className="w-full bg-primary-500 hover:bg-primary-600 text-white rounded-lg py-2 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <UserPlus className="h-5 w-5 mr-2" />
              Share with {selectedUsers.size} {shareMode === 'clique' ? 'Clique' : 'Clique+'} members
            </button>
          </div>
        )}

        {/* Link Options (only for public sharing) */}
        {shareMode === 'public' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-white text-sm font-medium">Link Options</h4>
              <button
                onClick={() => setShowAdvancedOptions(!showAdvancedOptions)}
                
                className="text-primary-500 text-sm hover:text-primary-400"
              >
                {showAdvancedOptions ? 'Hide Advanced' : 'Show Advanced'}
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-gray-400 text-sm flex items-center">
                  <Globe className="h-4 w-4 mr-2" />
                  <span>Public Link</span>
                </label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublic}
                    onChange={(e) => setIsPublic(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <label className="text-gray-400 text-sm flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>Link Expiration</span>
                </label>
                <select
                  value={expiresInDays === null ? '' : expiresInDays.toString()}
                  onChange={(e) => setExpiresInDays(e.target.value ? parseInt(e.target.value) : null)}
                  className="bg-gray-800 text-white rounded-lg px-3 py-2 text-sm"
                >
                  <option value="">Never Expires</option>
                  <option value="1">1 Day</option>
                  <option value="7">7 Days</option>
                  <option value="30">30 Days</option>
                  <option value="90">90 Days</option>
                </select>
              </div>
              
              {showAdvancedOptions && (
                <div className="bg-gray-800 rounded-lg p-4 space-y-4">
                  <h5 className="text-white text-sm font-medium mb-2">UTM Parameters (Optional)</h5>
                  
                  <div>
                    <label className="text-gray-400 text-xs block mb-1">Source</label>
                    <input
                      type="text"
                      value={utmSource}
                      onChange={(e) => setUtmSource(e.target.value)}
                      placeholder="e.g., instagram"
                      className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  
                  <div>
                    <label className="text-gray-400 text-xs block mb-1">Medium</label>
                    <input
                      type="text"
                      value={utmMedium}
                      onChange={(e) => setUtmMedium(e.target.value)}
                      placeholder="e.g., social"
                      className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  
                  <div>
                    <label className="text-gray-400 text-xs block mb-1">Campaign</label>
                    <input
                      type="text"
                      value={utmCampaign}
                      onChange={(e) => setUtmCampaign(e.target.value)}
                      placeholder="e.g., summer_collection"
                      className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        
        {/* Generate Link Button (only for public sharing) */}
        {shareMode === 'public' && (
          <button
            onClick={generateLink}
            disabled={isLoading}
            className="w-full bg-primary-500 hover:bg-primary-600 text-white rounded-lg py-3 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Generating...' : 'Generate Link'}
          </button>
        )}
        
        {/* Generated Link */}
        {generatedLink && (
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-white text-sm font-medium">Your Link</h4>
              <button
                onClick={copyToClipboard}
                className="text-primary-500 hover:text-primary-400 flex items-center text-sm"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 mr-1" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-1" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <div className="bg-gray-700 rounded-lg p-3 flex items-center">
              <Link className="h-4 w-4 text-gray-400 mr-2 flex-shrink-0" />
              <div className="text-white text-sm truncate flex-1 font-mono">
                {generatedLink}
              </div>
            </div>
            
            <div className="mt-4 flex items-center justify-between">
              <button
                onClick={() => setShowQRCode(!showQRCode)}
                className="text-primary-500 hover:text-primary-400 flex items-center text-sm"
              >
                <QrCode className="h-4 w-4 mr-1" />
                {showQRCode ? 'Hide QR Code' : 'Show QR Code'}
              </button>
              
              <a 
                href={generatedLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary-500 hover:text-primary-400 flex items-center text-sm"
              >
                <ExternalLink className="h-4 w-4 mr-1" />
                Open Link
              </a>
            </div>
            
            {showQRCode && (
              <div className="mt-4 bg-white p-4 rounded-lg flex justify-center">
                <div className="w-48 h-48 bg-gray-200 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <QrCode className="h-12 w-12 mx-auto mb-2" />
                    <p>QR Code for your link</p>
                    <p className="text-xs mt-1">(Placeholder - real QR would be generated here)</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Share Options (only for public sharing) */}
        {shareMode === 'public' && generatedLink && (
          <div>
            <h4 className="text-white text-sm font-medium mb-3">Share On</h4>
            <div className="grid grid-cols-4 gap-3">
              <button
                onClick={() => shareToSocial('twitter')}
                className="bg-[#1DA1F2] text-white rounded-lg py-2 text-sm font-medium hover:bg-opacity-90 transition-colors"
              >
                Twitter
              </button>
              <button
                onClick={() => shareToSocial('facebook')}
                className="bg-[#4267B2] text-white rounded-lg py-2 text-sm font-medium hover:bg-opacity-90 transition-colors"
              >
                Facebook
              </button>
              <button
                onClick={() => shareToSocial('linkedin')}
                className="bg-[#0077B5] text-white rounded-lg py-2 text-sm font-medium hover:bg-opacity-90 transition-colors"
              >
                LinkedIn
              </button>
              <button
                onClick={() => shareToSocial('email')}
                className="bg-gray-700 text-white rounded-lg py-2 text-sm font-medium hover:bg-gray-600 transition-colors"
              >
                Email
              </button>
            </div>
          </div>
        )}
        
        {/* Link Info */}
        {generatedLink && (
          <div className="bg-blue-500/10 rounded-lg p-4 flex items-start">
            <Info className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <p className="text-blue-500 font-medium mb-1">About this link</p>
              <p className="text-gray-300 text-sm">
                {shareMode === 'public' ? (
                  <>
                    This deep link will take users directly to your {contentType}. 
                    {!isPublic && ' This is a private link that only works for people you share it with.'}
                    {expiresInDays && ` This link will expire in ${expiresInDays} days.`}
                  </>
                ) : (
                  <>
                    This link will be shared directly with your selected {shareMode === 'clique' ? 'Clique' : 'Clique+'} members.
                    They will receive a notification with access to this {contentType}.
                  </>
                )}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Add missing Search icon
const Search = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

// Add missing Link icon
const Link = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

export default DeepLinkShare;