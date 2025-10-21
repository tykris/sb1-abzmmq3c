import React, { useState, useEffect } from 'react';
import { AlertTriangle, Shield, User, Clock, Check, X, Eye, DollarSign, Search, Filter, ChevronDown, ChevronUp, BarChart, TrendingUp, Flag, UserX } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface FakeAccountFlaggingEngineProps {
  onClose: () => void;
  onFlagAccount: (accountId: string, reason: string) => void;
}

interface SuspiciousAccount {
  id: string;
  username: string;
  profilePicture: string;
  createdAt: string;
  suspiciousActivity: {
    type: 'reupload' | 'username_similarity' | 'tag_spam' | 'multiple_violations';
    details: string;
    severity: 'low' | 'medium' | 'high';
    detectedAt: string;
  }[];
  contentCount: number;
  monetizationStatus: 'active' | 'limited' | 'blocked';
  relatedAccounts?: string[];
  faceMatches: {
    userId: string;
    username: string;
    confidence: number;
  }[];
  status: 'pending_review' | 'flagged' | 'cleared';
}

const FakeAccountFlaggingEngine: React.FC<FakeAccountFlaggingEngineProps> = ({ onClose, onFlagAccount }) => {
  const { state } = useAppContext();
  const user = state.user;
  const [suspiciousAccounts, setSuspiciousAccounts] = useState<SuspiciousAccount[]>([]);
  const [filteredAccounts, setFilteredAccounts] = useState<SuspiciousAccount[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSeverity, setFilterSeverity] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [filterType, setFilterType] = useState<'all' | 'reupload' | 'username_similarity' | 'tag_spam' | 'multiple_violations'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'severity' | 'content_count'>('recent');
  const [expandedAccount, setExpandedAccount] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  // Load suspicious accounts
  useEffect(() => {
    // In a real app, this would be an API call
    const loadAccounts = async () => {
      setIsLoading(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock data
      const mockAccounts: SuspiciousAccount[] = [
        {
          id: 'account-1',
          username: 'luxelyla_88',
          profilePicture: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg',
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          suspiciousActivity: [
            {
              type: 'reupload',
              details: 'Reuploaded 12 videos containing pinned faces without approval',
              severity: 'high',
              detectedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
              type: 'username_similarity',
              details: 'Username similar to popular creator "luxurylyla"',
              severity: 'medium',
              detectedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
            }
          ],
          contentCount: 15,
          monetizationStatus: 'limited',
          faceMatches: [
            {
              userId: user.id,
              username: user.username,
              confidence: 98.5
            }
          ],
          status: 'pending_review'
        },
        {
          id: 'account-2',
          username: 'leyla_luxury_style',
          profilePicture: 'https://images.pexels.com/photos/1382731/pexels-photo-1382731.jpeg',
          createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
          suspiciousActivity: [
            {
              type: 'reupload',
              details: 'Reuploaded 5 videos containing pinned faces without approval',
              severity: 'medium',
              detectedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
            }
          ],
          contentCount: 8,
          monetizationStatus: 'limited',
          faceMatches: [
            {
              userId: user.id,
              username: user.username,
              confidence: 92.3
            }
          ],
          status: 'flagged'
        },
        {
          id: 'account-3',
          username: 'fashion_week_highlights',
          profilePicture: 'https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg',
          createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          suspiciousActivity: [
            {
              type: 'tag_spam',
              details: 'Excessive use of high-profile tags and event folders',
              severity: 'low',
              detectedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
            }
          ],
          contentCount: 45,
          monetizationStatus: 'active',
          faceMatches: [
            {
              userId: 'user-2',
              username: 'fashionista',
              confidence: 95.7
            }
          ],
          status: 'pending_review'
        },
        {
          id: 'account-4',
          username: 'luxury_enthusiast_official',
          profilePicture: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          suspiciousActivity: [
            {
              type: 'username_similarity',
              details: 'Username impersonating "luxuryenthusiast"',
              severity: 'high',
              detectedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
              type: 'multiple_violations',
              details: 'Multiple content policy violations',
              severity: 'high',
              detectedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
            }
          ],
          contentCount: 7,
          monetizationStatus: 'blocked',
          relatedAccounts: ['luxury_enthusiast_vip', 'luxury_enthusiast_2023'],
          faceMatches: [
            {
              userId: user.id,
              username: user.username,
              confidence: 99.2
            }
          ],
          status: 'pending_review'
        }
      ];
      
      setSuspiciousAccounts(mockAccounts);
      setIsLoading(false);
    };
    
    loadAccounts();
  }, [user.id, user.username]);

  // Filter and sort accounts
  useEffect(() => {
    let filtered = [...suspiciousAccounts];
    
    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(account => 
        account.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        account.suspiciousActivity.some(activity => 
          activity.details.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }
    
    // Apply severity filter
    if (filterSeverity !== 'all') {
      filtered = filtered.filter(account => 
        account.suspiciousActivity.some(activity => activity.severity === filterSeverity)
      );
    }
    
    // Apply type filter
    if (filterType !== 'all') {
      filtered = filtered.filter(account => 
        account.suspiciousActivity.some(activity => activity.type === filterType)
      );
    }
    
    // Apply sorting
    filtered.sort((a, b) => {
      if (sortBy === 'recent') {
        return new Date(b.suspiciousActivity[0].detectedAt).getTime() - 
               new Date(a.suspiciousActivity[0].detectedAt).getTime();
      } else if (sortBy === 'severity') {
        const severityScore = (activity: SuspiciousAccount['suspiciousActivity'][0]) => {
          return activity.severity === 'high' ? 3 : activity.severity === 'medium' ? 2 : 1;
        };
        
        const maxSeverityA = Math.max(...a.suspiciousActivity.map(severityScore));
        const maxSeverityB = Math.max(...b.suspiciousActivity.map(severityScore));
        
        return maxSeverityB - maxSeverityA;
      } else { // content_count
        return b.contentCount - a.contentCount;
      }
    });
    
    setFilteredAccounts(filtered);
  }, [suspiciousAccounts, searchQuery, filterSeverity, filterType, sortBy]);

  const handleFlagAccount = (accountId: string) => {
    // Update local state
    setSuspiciousAccounts(prev => 
      prev.map(account => 
        account.id === accountId 
          ? { ...account, status: 'flagged', monetizationStatus: 'blocked' } 
          : account
      )
    );
    
    // Call the parent handler
    onFlagAccount(accountId, 'Impersonation and unauthorized use of face');
  };

  const handleClearAccount = (accountId: string) => {
    // Update local state
    setSuspiciousAccounts(prev => 
      prev.map(account => 
        account.id === accountId 
          ? { ...account, status: 'cleared', monetizationStatus: 'active' } 
          : account
      )
    );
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

  const getSeverityColor = (severity: 'low' | 'medium' | 'high') => {
    switch (severity) {
      case 'low': return 'text-blue-500 bg-blue-500/20';
      case 'medium': return 'text-yellow-500 bg-yellow-500/20';
      case 'high': return 'text-red-500 bg-red-500/20';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'reupload': return <Eye className="h-4 w-4" />;
      case 'username_similarity': return <User className="h-4 w-4" />;
      case 'tag_spam': return <TrendingUp className="h-4 w-4" />;
      case 'multiple_violations': return <AlertTriangle className="h-4 w-4" />;
      default: return <Flag className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string, monetizationStatus: string) => {
    if (status === 'flagged') {
      return (
        <div className="bg-red-500/20 text-red-500 px-2 py-1 rounded-full text-xs flex items-center">
          <Flag className="h-3 w-3 mr-1" />
          Flagged
        </div>
      );
    }
    
    if (status === 'cleared') {
      return (
        <div className="bg-green-500/20 text-green-500 px-2 py-1 rounded-full text-xs flex items-center">
          <Check className="h-3 w-3 mr-1" />
          Cleared
        </div>
      );
    }
    
    if (monetizationStatus === 'blocked') {
      return (
        <div className="bg-red-500/20 text-red-500 px-2 py-1 rounded-full text-xs flex items-center">
          <DollarSign className="h-3 w-3 mr-1" />
          Monetization Blocked
        </div>
      );
    }
    
    if (monetizationStatus === 'limited') {
      return (
        <div className="bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded-full text-xs flex items-center">
          <DollarSign className="h-3 w-3 mr-1" />
          Monetization Limited
        </div>
      );
    }
    
    return (
      <div className="bg-gray-500/20 text-gray-400 px-2 py-1 rounded-full text-xs flex items-center">
        <Clock className="h-3 w-3 mr-1" />
        Pending Review
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center">
            <Shield className="h-6 w-6 text-red-500 mr-2" />
            Fake Account Flagging Engine
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="p-4 border-b border-gray-800 bg-gray-900/30">
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search suspicious accounts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-800/50 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-2 rounded-lg flex items-center ${
              showFilters ? 'bg-red-500 text-white' : 'bg-gray-800 text-gray-400'
            }`}
            aria-label={showFilters ? "Hide filters" : "Show filters"}
          >
            <Filter className="h-5 w-5 mr-2" />
            Filters
          </button>
          
          <div className="flex space-x-2">
            <button
              onClick={() => setSortBy('recent')}
              className={`px-4 py-2 rounded-lg ${
                sortBy === 'recent' ? 'bg-red-500 text-white' : 'bg-gray-800 text-gray-400'
              }`}
            >
              Recent
            </button>
            <button
              onClick={() => setSortBy('severity')}
              className={`px-4 py-2 rounded-lg ${
                sortBy === 'severity' ? 'bg-red-500 text-white' : 'bg-gray-800 text-gray-400'
              }`}
            >
              Severity
            </button>
            <button
              onClick={() => setSortBy('content_count')}
              className={`px-4 py-2 rounded-lg ${
                sortBy === 'content_count' ? 'bg-red-500 text-white' : 'bg-gray-800 text-gray-400'
              }`}
            >
              Content Count
            </button>
          </div>
        </div>
        
        {showFilters && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Filter by Severity</label>
              <select
                value={filterSeverity}
                onChange={(e) => setFilterSeverity(e.target.value as any)}
                className="w-full bg-gray-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="all">All Severities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            
            <div>
              <label className="block text-gray-400 text-sm mb-2">Filter by Violation Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="w-full bg-gray-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="all">All Types</option>
                <option value="reupload">Unauthorized Reupload</option>
                <option value="username_similarity">Username Similarity</option>
                <option value="tag_spam">Tag Spam</option>
                <option value="multiple_violations">Multiple Violations</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="w-16 h-16 border-4 border-red-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-white">Scanning for suspicious accounts...</p>
          </div>
        ) : filteredAccounts.length > 0 ? (
          <div className="space-y-6">
            {filteredAccounts.map(account => (
              <div 
                key={account.id} 
                className={`bg-gray-900/50 backdrop-blur-lg rounded-xl overflow-hidden border ${
                  account.status === 'flagged' ? 'border-red-500/20' : 
                  account.status === 'cleared' ? 'border-green-500/20' : 
                  'border-yellow-500/20'
                }`}
              >
                <div className="p-4">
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
                    
                    {getStatusBadge(account.status, account.monetizationStatus)}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <div className="flex items-center text-gray-400 mb-1">
                        <BarChart className="h-4 w-4 mr-1" />
                        Content Count
                      </div>
                      <span className="text-white font-medium">{account.contentCount} videos</span>
                    </div>
                    
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <div className="flex items-center text-gray-400 mb-1">
                        <User className="h-4 w-4 mr-1" />
                        Face Matches
                      </div>
                      <div className="flex items-center">
                        <span className="text-white font-medium">{account.faceMatches.length}</span>
                        <span className="text-gray-400 text-sm ml-2">
                          (You: {account.faceMatches.find(m => m.userId === user.id)?.confidence.toFixed(1)}% match)
                        </span>
                      </div>
                    </div>
                    
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <div className="flex items-center text-gray-400 mb-1">
                        <DollarSign className="h-4 w-4 mr-1" />
                        Monetization
                      </div>
                      <span className={`font-medium ${
                        account.monetizationStatus === 'active' ? 'text-green-500' :
                        account.monetizationStatus === 'limited' ? 'text-yellow-500' :
                        'text-red-500'
                      }`}>
                        {account.monetizationStatus.charAt(0).toUpperCase() + account.monetizationStatus.slice(1)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="text-white text-sm font-medium mb-2">Suspicious Activity</h4>
                    <div className="space-y-2">
                      {account.suspiciousActivity.map((activity, index) => (
                        <div 
                          key={index} 
                          className={`rounded-lg p-3 ${
                            activity.severity === 'high' ? 'bg-red-500/10' :
                            activity.severity === 'medium' ? 'bg-yellow-500/10' :
                            'bg-blue-500/10'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center">
                              <div className={`p-1 rounded-full mr-2 ${getSeverityColor(activity.severity)}`}>
                                {getActivityIcon(activity.type)}
                              </div>
                              <span className="text-white text-sm font-medium">
                                {activity.type === 'reupload' ? 'Unauthorized Reupload' :
                                 activity.type === 'username_similarity' ? 'Username Similarity' :
                                 activity.type === 'tag_spam' ? 'Tag Spam' :
                                 'Multiple Violations'}
                              </span>
                            </div>
                            <div className={`px-2 py-0.5 rounded-full text-xs ${getSeverityColor(activity.severity)}`}>
                              {activity.severity.charAt(0).toUpperCase() + activity.severity.slice(1)}
                            </div>
                          </div>
                          <p className="text-gray-300 text-sm">{activity.details}</p>
                          <div className="text-gray-400 text-xs mt-1">
                            Detected {formatTimeAgo(activity.detectedAt)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {account.relatedAccounts && account.relatedAccounts.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-white text-sm font-medium mb-2">Related Accounts</h4>
                      <div className="flex flex-wrap gap-2">
                        {account.relatedAccounts.map((relatedAccount, index) => (
                          <div key={index} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm flex items-center">
                            <User className="h-3 w-3 mr-1" />
                            @{relatedAccount}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex space-x-3">
                    {account.status === 'pending_review' && (
                      <>
                        <button
                          onClick={() => handleFlagAccount(account.id)}
                          className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-lg py-2 text-sm font-medium transition-colors flex items-center justify-center"
                        >
                          <Flag className="h-4 w-4 mr-2" />
                          Flag & Block
                        </button>
                        <button
                          onClick={() => handleClearAccount(account.id)}
                          className="flex-1 bg-gray-700 hover:bg-gray-600 text-white rounded-lg py-2 text-sm font-medium transition-colors flex items-center justify-center"
                        >
                          <Check className="h-4 w-4 mr-2" />
                          Clear Account
                        </button>
                      </>
                    )}
                    
                    {account.status === 'flagged' && (
                      <button
                        onClick={() => handleClearAccount(account.id)}
                        className="flex-1 bg-gray-700 hover:bg-gray-600 text-white rounded-lg py-2 text-sm font-medium transition-colors flex items-center justify-center"
                      >
                        <Check className="h-4 w-4 mr-2" />
                        Clear Account
                      </button>
                    )}
                    
                    {account.status === 'cleared' && (
                      <button
                        onClick={() => handleFlagAccount(account.id)}
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-lg py-2 text-sm font-medium transition-colors flex items-center justify-center"
                      >
                        <Flag className="h-4 w-4 mr-2" />
                        Flag Account
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-full p-6 mb-4">
              <Check className="h-12 w-12 text-green-500" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">No Suspicious Accounts Found</h3>
            <p className="text-gray-400 max-w-md">
              {searchQuery || filterSeverity !== 'all' || filterType !== 'all'
                ? "No accounts match your current filters. Try adjusting your search or filters."
                : "We haven't detected any suspicious accounts using your face without permission."}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800 bg-gray-900/30">
        <div className="flex items-center justify-between">
          <div className="text-gray-400 text-sm">
            Last scan: {new Date().toLocaleString()}
          </div>
          <button
            onClick={onClose}
            className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default FakeAccountFlaggingEngine;