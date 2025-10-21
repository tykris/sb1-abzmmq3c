import React, { useState, useEffect } from 'react';
import { Shield, Check, X, AlertTriangle, DollarSign, Clock, Calendar, User, Eye, Heart, MessageCircle, Share2, Bookmark, ArrowLeft, ChevronRight, Lock, Unlock, Copy, Download, Trash2, UserX, Flag } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface FacePinClaimRecoveryProps {
  onClose: () => void;
  accountId?: string;
  contentId?: string;
}

interface ClaimableContent {
  id: string;
  title: string;
  thumbnail: string;
  type: 'highlight' | 'video';
  creatorId: string;
  creatorUsername: string;
  creatorProfilePic: string;
  views: number;
  likes: number;
  comments: number;
  createdAt: string;
  monetizationStatus: 'active' | 'frozen' | 'transferred';
  estimatedRevenue: number;
  status: 'pending' | 'approved' | 'denied' | 'transferred';
}

interface SuspiciousAccount {
  id: string;
  username: string;
  profilePicture: string;
  contentCount: number;
  createdAt: string;
  status: 'active' | 'suspended' | 'banned';
  monetizationStatus: 'active' | 'limited' | 'blocked';
  faceMatches: {
    userId: string;
    username: string;
    confidence: number;
  }[];
}

const FacePinClaimRecovery: React.FC<FacePinClaimRecoveryProps> = ({ onClose, accountId, contentId }) => {
  const { state } = useAppContext();
  const user = state.user;
  const [activeTab, setActiveTab] = useState<'content' | 'accounts'>('content');
  const [claimableContent, setClaimableContent] = useState<ClaimableContent[]>([]);
  const [suspiciousAccounts, setSuspiciousAccounts] = useState<SuspiciousAccount[]>([]);
  const [selectedContent, setSelectedContent] = useState<string | null>(null);
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [claimStep, setClaimStep] = useState<'select' | 'review' | 'confirm' | 'success'>('select');
  const [claimReason, setClaimReason] = useState<'impersonation' | 'stolen_content' | 'privacy_violation'>('impersonation');
  const [claimAction, setClaimAction] = useState<'transfer' | 'delete' | 'monetize'>('transfer');
  const [claimSuccess, setClaimSuccess] = useState(false);
  const [claimMessage, setClaimMessage] = useState('');
  const [totalRecoveredRevenue, setTotalRecoveredRevenue] = useState(0);

  // Load claimable content and suspicious accounts
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate mock claimable content
      const mockContent: ClaimableContent[] = [
        {
          id: 'content-1',
          title: 'Summer Fashion Week Highlights',
          thumbnail: 'https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg',
          type: 'highlight',
          creatorId: 'account-1',
          creatorUsername: 'luxelyla_88',
          creatorProfilePic: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg',
          views: 15420,
          likes: 2890,
          comments: 156,
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          monetizationStatus: 'frozen',
          estimatedRevenue: 450,
          status: 'pending'
        },
        {
          id: 'content-2',
          title: 'Paris Street Style',
          thumbnail: 'https://images.pexels.com/photos/1644888/pexels-photo-1644888.jpeg',
          type: 'highlight',
          creatorId: 'account-1',
          creatorUsername: 'luxelyla_88',
          creatorProfilePic: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg',
          views: 8750,
          likes: 1230,
          comments: 89,
          createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
          monetizationStatus: 'frozen',
          estimatedRevenue: 320,
          status: 'pending'
        },
        {
          id: 'content-3',
          title: 'Luxury Shopping Haul',
          thumbnail: 'https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg',
          type: 'video',
          creatorId: 'account-2',
          creatorUsername: 'leyla_luxury_style',
          creatorProfilePic: 'https://images.pexels.com/photos/1382731/pexels-photo-1382731.jpeg',
          views: 12500,
          likes: 1850,
          comments: 120,
          createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
          monetizationStatus: 'frozen',
          estimatedRevenue: 380,
          status: 'pending'
        },
        {
          id: 'content-4',
          title: 'Designer Bag Collection',
          thumbnail: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
          type: 'video',
          creatorId: 'account-4',
          creatorUsername: 'luxury_enthusiast_official',
          creatorProfilePic: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
          views: 18900,
          likes: 3200,
          comments: 245,
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          monetizationStatus: 'frozen',
          estimatedRevenue: 520,
          status: 'pending'
        }
      ];
      
      // Generate mock suspicious accounts
      const mockAccounts: SuspiciousAccount[] = [
        {
          id: 'account-1',
          username: 'luxelyla_88',
          profilePicture: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg',
          contentCount: 15,
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'active',
          monetizationStatus: 'limited',
          faceMatches: [
            {
              userId: user.id,
              username: user.username,
              confidence: 98.5
            }
          ]
        },
        {
          id: 'account-2',
          username: 'leyla_luxury_style',
          profilePicture: 'https://images.pexels.com/photos/1382731/pexels-photo-1382731.jpeg',
          contentCount: 8,
          createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'active',
          monetizationStatus: 'limited',
          faceMatches: [
            {
              userId: user.id,
              username: user.username,
              confidence: 92.3
            }
          ]
        },
        {
          id: 'account-4',
          username: 'luxury_enthusiast_official',
          profilePicture: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
          contentCount: 7,
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'active',
          monetizationStatus: 'blocked',
          faceMatches: [
            {
              userId: user.id,
              username: user.username,
              confidence: 99.2
            }
          ]
        }
      ];
      
      // If specific accountId or contentId is provided, pre-select it
      if (accountId) {
        setSelectedAccount(accountId);
        setActiveTab('accounts');
      }
      
      if (contentId) {
        setSelectedContent(contentId);
        setActiveTab('content');
      }
      
      setClaimableContent(mockContent);
      setSuspiciousAccounts(mockAccounts);
      setIsLoading(false);
    };
    
    loadData();
  }, [accountId, contentId, user.id, user.username]);

  const handleClaimContent = (contentId: string) => {
    setSelectedContent(contentId);
    setClaimStep('review');
  };

  const handleReportAccount = (accountId: string) => {
    setSelectedAccount(accountId);
    setClaimStep('review');
  };

  const handleSubmitClaim = () => {
    // In a real app, this would submit the claim to the server
    setClaimStep('confirm');
    
    // Simulate API delay
    setTimeout(() => {
      // Update content status
      if (selectedContent) {
        setClaimableContent(prev => 
          prev.map(content => 
            content.id === selectedContent 
              ? { 
                  ...content, 
                  status: 'transferred',
                  monetizationStatus: 'transferred'
                } 
              : content
          )
        );
      }
      
      // Update account status if selected
      if (selectedAccount) {
        setSuspiciousAccounts(prev => 
          prev.map(account => 
            account.id === selectedAccount 
              ? { 
                  ...account, 
                  status: 'suspended',
                  monetizationStatus: 'blocked'
                } 
              : account
          )
        );
      }
      
      // Calculate total recovered revenue
      if (selectedContent) {
        const content = claimableContent.find(c => c.id === selectedContent);
        if (content) {
          setTotalRecoveredRevenue(content.estimatedRevenue);
        }
      }
      
      setClaimSuccess(true);
      setClaimMessage(
        claimAction === 'transfer' 
          ? 'Content has been transferred to your account and all revenue has been redirected to you.' 
          : claimAction === 'delete' 
            ? 'Content has been removed from the platform and the account has been flagged.' 
            : 'Monetization has been transferred to you while keeping the content available.'
      );
    }, 2000);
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

  const renderSelectStep = () => (
    <div className="space-y-6">
      <div className="flex border-b border-gray-800">
        <button
          onClick={() => setActiveTab('content')}
          className={`pb-4 px-6 relative ${
            activeTab === 'content' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Content to Claim
          {activeTab === 'content' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500" />
          )}
          <div className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {claimableContent.length}
          </div>
        </button>
        <button
          onClick={() => setActiveTab('accounts')}
          className={`pb-4 px-6 relative ${
            activeTab === 'accounts' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Suspicious Accounts
          {activeTab === 'accounts' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500" />
          )}
          <div className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {suspiciousAccounts.length}
          </div>
        </button>
      </div>

      {activeTab === 'content' ? (
        <div className="space-y-4">
          <h3 className="text-white font-medium">Content Using Your Face</h3>
          <p className="text-gray-300 text-sm">
            The following content has been detected as using your face without proper authorization. You can claim this content to transfer ownership, delete it, or redirect monetization.
          </p>
          
          <div className="space-y-4">
            {claimableContent.map(content => (
              <div 
                key={content.id} 
                className="bg-gray-800/50 backdrop-blur-lg rounded-xl overflow-hidden"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/3 aspect-video md:aspect-square relative">
                    <img
                      src={content.thumbnail}
                      alt={content.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 bg-black/75 rounded-full px-2 py-1 text-xs text-white">
                      {content.type === 'highlight' ? 'Highlight' : 'Video'}
                    </div>
                    {content.monetizationStatus === 'frozen' && (
                      <div className="absolute bottom-2 left-2 bg-yellow-500/80 text-white text-xs px-2 py-1 rounded-full">
                        Monetization Frozen
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4 md:w-2/3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <img
                          src={content.creatorProfilePic}
                          alt={content.creatorUsername}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div className="ml-2">
                          <div className="flex items-center">
                            <span className="text-white font-medium">@{content.creatorUsername}</span>
                          </div>
                          <div className="text-gray-400 text-xs">
                            {formatTimeAgo(content.createdAt)}
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded-full text-xs flex items-center">
                        <DollarSign className="h-3 w-3 mr-1" />
                        {content.estimatedRevenue} coins frozen
                      </div>
                    </div>
                    
                    <h3 className="text-white font-medium mb-2">{content.title}</h3>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-400 mb-4">
                      <div className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        <span>{content.views.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center">
                        <Heart className="h-4 w-4 mr-1" />
                        <span>{content.likes.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center">
                        <MessageCircle className="h-4 w-4 mr-1" />
                        <span>{content.comments.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleClaimContent(content.id)}
                      className="w-full bg-primary-500 hover:bg-primary-600 text-white rounded-lg py-2 text-sm font-medium transition-colors"
                    >
                      Claim Content
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <h3 className="text-white font-medium">Suspicious Accounts</h3>
          <p className="text-gray-300 text-sm">
            These accounts have been detected as potentially impersonating you or using your face without permission. You can report these accounts to have them reviewed.
          </p>
          
          <div className="space-y-4">
            {suspiciousAccounts.map(account => (
              <div 
                key={account.id} 
                className="bg-gray-800/50 backdrop-blur-lg rounded-xl overflow-hidden p-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <img
                      src={account.profilePicture}
                      alt={account.username}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="ml-3">
                      <div className="flex items-center">
                        <span className="text-white font-medium">@{account.username}</span>
                      </div>
                      <div className="text-gray-400 text-xs flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        Account created {formatTimeAgo(account.createdAt)}
                      </div>
                    </div>
                  </div>
                  
                  <div className={`px-2 py-1 rounded-full text-xs ${
                    account.monetizationStatus === 'blocked' 
                      ? 'bg-red-500/20 text-red-500' 
                      : 'bg-yellow-500/20 text-yellow-500'
                  }`}>
                    {account.monetizationStatus === 'blocked' 
                      ? 'Monetization Blocked' 
                      : 'Monetization Limited'}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center text-gray-400 mb-1">
                      <Eye className="h-4 w-4 mr-1" />
                      Content Count
                    </div>
                    <span className="text-white font-medium">{account.contentCount} videos</span>
                  </div>
                  
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center text-gray-400 mb-1">
                      <User className="h-4 w-4 mr-1" />
                      Face Match
                    </div>
                    <div className="flex items-center">
                      <span className="text-white font-medium">
                        {account.faceMatches.find(m => m.userId === user.id)?.confidence.toFixed(1)}% match
                      </span>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => handleReportAccount(account.id)}
                  className="w-full bg-red-500 hover:bg-red-600 text-white rounded-lg py-2 text-sm font-medium transition-colors flex items-center justify-center"
                >
                  <Flag className="h-4 w-4 mr-2" />
                  Report & Claim Content
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderReviewStep = () => {
    const content = selectedContent ? claimableContent.find(c => c.id === selectedContent) : null;
    const account = selectedAccount ? suspiciousAccounts.find(a => a.id === selectedAccount) : null;
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <button
              onClick={() => setClaimStep('select')}
              className="mr-4 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <h3 className="text-xl font-bold text-white">Review Claim</h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        {content && (
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl overflow-hidden">
            <div className="aspect-video relative">
              <img
                src={content.thumbnail}
                alt={content.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-white font-bold text-lg mb-1">{content.title}</h3>
                  <div className="flex items-center text-gray-300 text-sm">
                    <User className="h-4 w-4 mr-1" />
                    <span>@{content.creatorUsername}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-4">
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="bg-gray-700/50 rounded-lg p-3">
                  <div className="flex items-center text-gray-400 mb-1">
                    <Eye className="h-4 w-4 mr-1" />
                    Views
                  </div>
                  <span className="text-white font-medium">{content.views.toLocaleString()}</span>
                </div>
                
                <div className="bg-gray-700/50 rounded-lg p-3">
                  <div className="flex items-center text-gray-400 mb-1">
                    <DollarSign className="h-4 w-4 mr-1" />
                    Frozen Revenue
                  </div>
                  <span className="text-white font-medium">{content.estimatedRevenue} coins</span>
                </div>
                
                <div className="bg-gray-700/50 rounded-lg p-3">
                  <div className="flex items-center text-gray-400 mb-1">
                    <Calendar className="h-4 w-4 mr-1" />
                    Uploaded
                  </div>
                  <span className="text-white font-medium">{formatTimeAgo(content.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {account && (
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl overflow-hidden p-4">
            <div className="flex items-center mb-4">
              <img
                src={account.profilePicture}
                alt={account.username}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="ml-3">
                <div className="flex items-center">
                  <span className="text-white font-medium">@{account.username}</span>
                </div>
                <div className="text-gray-400 text-xs flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  Account created {formatTimeAgo(account.createdAt)}
                </div>
              </div>
            </div>
            
            <div className="bg-red-500/10 rounded-lg p-3 mb-4">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 text-red-500 mr-2 mt-0.5" />
                <div>
                  <p className="text-white text-sm font-medium">Potential Impersonation</p>
                  <p className="text-gray-300 text-sm">
                    This account appears to be using your face and identity without permission.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-gray-700/50 rounded-lg p-3">
                <div className="flex items-center text-gray-400 mb-1">
                  <Eye className="h-4 w-4 mr-1" />
                  Content Count
                </div>
                <span className="text-white font-medium">{account.contentCount} videos</span>
              </div>
              
              <div className="bg-gray-700/50 rounded-lg p-3">
                <div className="flex items-center text-gray-400 mb-1">
                  <User className="h-4 w-4 mr-1" />
                  Face Match
                </div>
                <div className="flex items-center">
                  <span className="text-white font-medium">
                    {account.faceMatches.find(m => m.userId === user.id)?.confidence.toFixed(1)}% match
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div className="space-y-4">
          <h4 className="text-white font-medium">Claim Reason</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button
              onClick={() => setClaimReason('impersonation')}
              className={`p-3 rounded-lg text-left transition-colors ${
                claimReason === 'impersonation'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center mb-2">
                <UserX className="h-5 w-5 mr-2" />
                <span className="font-medium">Impersonation</span>
              </div>
              <p className="text-sm opacity-80">
                This account is pretending to be me or using my identity
              </p>
            </button>
            
            <button
              onClick={() => setClaimReason('stolen_content')}
              className={`p-3 rounded-lg text-left transition-colors ${
                claimReason === 'stolen_content'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center mb-2">
                <Copy className="h-5 w-5 mr-2" />
                <span className="font-medium">Stolen Content</span>
              </div>
              <p className="text-sm opacity-80">
                This content was stolen from me and reuploaded
              </p>
            </button>
            
            <button
              onClick={() => setClaimReason('privacy_violation')}
              className={`p-3 rounded-lg text-left transition-colors ${
                claimReason === 'privacy_violation'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center mb-2">
                <Lock className="h-5 w-5 mr-2" />
                <span className="font-medium">Privacy Violation</span>
              </div>
              <p className="text-sm opacity-80">
                This content violates my privacy rights
              </p>
            </button>
          </div>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-white font-medium">Claim Action</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button
              onClick={() => setClaimAction('transfer')}
              className={`p-3 rounded-lg text-left transition-colors ${
                claimAction === 'transfer'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center mb-2">
                <Download className="h-5 w-5 mr-2" />
                <span className="font-medium">Transfer Ownership</span>
              </div>
              <p className="text-sm opacity-80">
                Transfer content to my account with all revenue
              </p>
            </button>
            
            <button
              onClick={() => setClaimAction('delete')}
              className={`p-3 rounded-lg text-left transition-colors ${
                claimAction === 'delete'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center mb-2">
                <Trash2 className="h-5 w-5 mr-2" />
                <span className="font-medium">Delete Content</span>
              </div>
              <p className="text-sm opacity-80">
                Remove this content from the platform entirely
              </p>
            </button>
            
            <button
              onClick={() => setClaimAction('monetize')}
              className={`p-3 rounded-lg text-left transition-colors ${
                claimAction === 'monetize'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center mb-2">
                <DollarSign className="h-5 w-5 mr-2" />
                <span className="font-medium">Redirect Monetization</span>
              </div>
              <p className="text-sm opacity-80">
                Keep content but redirect all earnings to me
              </p>
            </button>
          </div>
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={() => setClaimStep('select')}
            className="flex-1 bg-gray-800 hover:bg-gray-700 text-white rounded-lg py-3 font-medium transition-colors"
          >
            Back
          </button>
          <button
            onClick={handleSubmitClaim}
            className="flex-1 bg-primary-500 hover:bg-primary-600 text-white rounded-lg py-3 font-medium transition-colors"
          >
            Submit Claim
          </button>
        </div>
      </div>
    );
  };

  const renderConfirmStep = () => (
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
      
      <div className="relative w-24 h-24 mx-auto mb-6">
        <div className="absolute inset-0 rounded-full border-4 border-primary-500 border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Shield className="h-10 w-10 text-primary-500" />
        </div>
      </div>
      <h3 className="text-white text-xl font-bold mb-2">Processing Your Claim</h3>
      <p className="text-gray-400 max-w-md mx-auto">
        We're processing your claim and taking action against the unauthorized content. This may take a moment.
      </p>
    </div>
  );

  const renderSuccessStep = () => (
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
      
      <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
        <Check className="h-12 w-12 text-green-500" />
      </div>
      <h3 className="text-white text-xl font-bold mb-2">Claim Successful!</h3>
      <p className="text-gray-300 max-w-md mx-auto mb-6">
        {claimMessage}
      </p>
      
      {totalRecoveredRevenue > 0 && (
        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-6 max-w-md mx-auto mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-medium">Recovered Revenue</span>
            <span className="text-green-500 font-bold">{totalRecoveredRevenue} coins</span>
          </div>
          <p className="text-gray-300 text-sm">
            This revenue has been transferred to your wallet and is available immediately.
          </p>
        </div>
      )}
      
      <button
        onClick={onClose}
        className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-medium inline-flex items-center"
      >
        <Shield className="h-5 w-5 mr-2" />
        Return to Dashboard
      </button>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-gray-900 rounded-2xl p-6 shadow-2xl shadow-primary-500/20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white flex items-center">
            <Shield className="h-6 w-6 text-primary-500 mr-2" />
            Claim & Recovery
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-white">Loading claimable content...</p>
          </div>
        ) : claimStep === 'select' ? (
          renderSelectStep()
        ) : claimStep === 'review' ? (
          renderReviewStep()
        ) : claimStep === 'confirm' ? (
          renderConfirmStep()
        ) : (
          renderSuccessStep()
        )}
      </div>
    </div>
  );
};

export default FacePinClaimRecovery;