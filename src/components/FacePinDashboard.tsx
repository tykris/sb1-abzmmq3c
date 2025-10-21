import React, { useState } from 'react';
import { Shield, Bell, DollarSign, X, Check, AlertCircle, Settings, Eye, Lock, Zap, User, FileText, ChevronRight, Calendar, Clock, Filter, Search, BarChart, Sliders, Download, ShoppingBag } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
interface FacePinData {
  settings: {
    requireApproval: boolean;
    enableRoyalties: boolean;
    autoApproveClique: boolean;
    autoApproveCliquePlus: boolean;
    notificationPreferences: {
      email: boolean;
      push: boolean;
      inApp: boolean;
    };
    royaltyRate: number;
  };
  stats: {
    totalAppearances: number;
    pendingApprovals: number;
    totalEarnings: number;
    approvedAppearances: number;
    deniedAppearances: number;
  };
}
import FacePinAppearancesFeed from './FacePinAppearancesFeed';

interface Props {
  onClose: () => void;
  onUpdateSettings: (settings: FacePinData['settings']) => void;
}

const FacePinDashboard: React.FC<Props> = ({ onClose, onUpdateSettings }) => {
  const { state } = useAppContext();
  const user = state.user;
  const [activeTab, setActiveTab] = useState<'overview' | 'approvals' | 'earnings' | 'settings' | 'appearances'>('overview');
  const [settings, setSettings] = useState(user.facePin?.settings || {
    requireApproval: true,
    enableRoyalties: true,
    autoApproveClique: true,
    autoApproveCliquePlus: false,
    notificationPreferences: {
      email: true,
      push: true,
      inApp: true
    },
    royaltyRate: 5
  });

  // Mock data for pending approvals
  const pendingApprovals = [
    {
      id: 'notif1',
      userId: user.id,
      contentId: 'highlight-123',
      contentType: 'highlight',
      status: 'pending',
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      creatorId: 'user-456',
      creatorUsername: 'fashionista',
      thumbnailUrl: 'https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg',
      title: 'Fashion Week Highlights',
      royaltyOffer: 50
    },
    {
      id: 'notif2',
      userId: user.id,
      contentId: 'highlight-456',
      contentType: 'highlight',
      status: 'pending',
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      creatorId: 'user-789',
      creatorUsername: 'partylife',
      thumbnailUrl: 'https://images.pexels.com/photos/787961/pexels-photo-787961.jpeg',
      title: 'Birthday Celebration',
      royaltyOffer: 25
    }
  ];

  // Mock data for recent earnings
  const recentEarnings = [
    {
      id: 'earning1',
      contentId: 'highlight-789',
      contentTitle: 'Summer Festival',
      creatorUsername: 'musiclover',
      amount: 75,
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      views: 15000
    },
    {
      id: 'earning2',
      contentId: 'highlight-012',
      contentTitle: 'City Nightlife',
      creatorUsername: 'urbanexplorer',
      amount: 120,
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      views: 25000
    },
    {
      id: 'earning3',
      contentId: 'highlight-345',
      contentTitle: 'Beach Day',
      creatorUsername: 'summervibes',
      amount: 45,
      date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      views: 8000
    }
  ];

  // Mock data for appearance history
  const appearanceHistory = [
    {
      month: 'Jan',
      appearances: 5,
      earnings: 250
    },
    {
      month: 'Feb',
      appearances: 8,
      earnings: 400
    },
    {
      month: 'Mar',
      appearances: 12,
      earnings: 600
    },
    {
      month: 'Apr',
      appearances: 7,
      earnings: 350
    },
    {
      month: 'May',
      appearances: 15,
      earnings: 750
    },
    {
      month: 'Jun',
      appearances: 10,
      earnings: 500
    }
  ];

  const handleSaveSettings = () => {
    onUpdateSettings(settings);
  };

  const handleApprove = (notificationId: string) => {
    // In a real app, this would call an API to approve the appearance
    console.log('Approved notification:', notificationId);
  };

  const handleDeny = (notificationId: string) => {
    // In a real app, this would call an API to deny the appearance
    console.log('Denied notification:', notificationId);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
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

  const renderTab = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white backdrop-blur-lg rounded-xl p-4 border border-gray-200">
                <div className="flex items-center text-gray-600 mb-2">
                  <Eye className="h-5 w-5 mr-2" />
                  <span className="text-sm font-medium">Appearances</span>
                </div>
                <span className="text-xl font-bold text-gray-900">
                  {user.facePin?.stats.totalAppearances || 0}
                </span>
              </div>
              <div className="bg-white backdrop-blur-lg rounded-xl p-4 border border-gray-200">
                <div className="flex items-center text-gray-600 mb-2">
                  <Bell className="h-5 w-5 mr-2" />
                  <span className="text-sm font-medium">Pending Approvals</span>
                </div>
                <span className="text-xl font-bold text-gray-900">
                  {user.facePin?.stats.pendingApprovals || pendingApprovals.length}
                </span>
              </div>
              <div className="bg-white backdrop-blur-lg rounded-xl p-4 border border-gray-200">
                <div className="flex items-center text-gray-600 mb-2">
                  <DollarSign className="h-5 w-5 mr-2" />
                  <span className="text-sm font-medium">Total Earned</span>
                </div>
                <span className="text-xl font-bold text-gray-900">
                  ${(user.facePin?.stats.totalEarnings || 0).toFixed(2)}
                </span>
              </div>
              <div className="bg-white backdrop-blur-lg rounded-xl p-4 border border-gray-200">
                <div className="flex items-center text-gray-600 mb-2">
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  <span className="text-sm font-medium">Brand Offers</span>
                </div>
                <span className="text-xl font-bold text-gray-900">
                  {user.facePin?.stats.approvedAppearances
                    ? Math.round((user.facePin.stats.approvedAppearances /
                      (user.facePin.stats.approvedAppearances + user.facePin.stats.deniedAppearances)) * 100)
                    : 0}
                </span>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900 font-bold flex items-center">
                  <Bell className="h-5 w-5 text-blue-600 mr-2" />
                  Pending Approvals
                </h3>
                {pendingApprovals.length > 2 && (
                  <button
                    onClick={() => setActiveTab('approvals')}
                    className="text-blue-600 text-sm hover:text-blue-700 font-medium flex items-center"
                  >
                    View All
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </button>
                )}
              </div>

              {pendingApprovals.length > 0 ? (
                <div className="space-y-4">
                  {pendingApprovals.slice(0, 2).map(notification => (
                    <div key={notification.id} className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start">
                        <img
                          src={notification.thumbnailUrl}
                          alt={notification.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="ml-4 flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="text-gray-900 font-semibold">{notification.title}</h4>
                              <p className="text-gray-600 text-sm">
                                by @{notification.creatorUsername} • {formatTimeAgo(notification.createdAt)}
                              </p>
                            </div>
                            {notification.royaltyOffer && (
                              <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                                {notification.royaltyOffer} coins
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-3 mt-4">
                        <button
                          onClick={() => handleDeny(notification.id)}
                          className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 rounded-lg py-2 text-sm font-medium transition-colors"
                        >
                          Deny
                        </button>
                        <button
                          onClick={() => handleApprove(notification.id)}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 text-sm font-medium transition-colors"
                        >
                          Approve
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-100 rounded-lg">
                  <Bell className="h-10 w-10 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-900 font-medium">No pending approvals</p>
                  <p className="text-gray-600 text-sm mt-1">You'll be notified when your face appears in new content</p>
                </div>
              )}
            </div>

            {/* Recent Earnings */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900 font-bold flex items-center">
                  <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                  Recent Earnings
                </h3>
                <button
                  onClick={() => setActiveTab('earnings')}
                  className="text-blue-600 text-sm hover:text-blue-700 font-medium flex items-center"
                >
                  View All
                  <ChevronRight className="h-4 w-4 ml-1" />
                </button>
              </div>

              {recentEarnings.length > 0 ? (
                <div className="space-y-4">
                  {recentEarnings.slice(0, 3).map(earning => (
                    <div key={earning.id} className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                      <div>
                        <h4 className="text-gray-900 font-medium">{earning.contentTitle}</h4>
                        <p className="text-gray-600 text-sm">
                          by @{earning.creatorUsername} • {formatDate(earning.date)}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-green-600 font-bold">{earning.amount} coins</div>
                        <div className="text-gray-600 text-xs">{earning.views.toLocaleString()} views</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-100 rounded-lg">
                  <DollarSign className="h-10 w-10 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-900 font-medium">No earnings yet</p>
                  <p className="text-gray-600 text-sm mt-1">You'll earn coins when your face appears in monetized content</p>
                </div>
              )}
            </div>

            {/* Appearance Trends */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-gray-900 font-bold mb-4 flex items-center">
                <BarChart className="h-5 w-5 text-blue-600 mr-2" />
                Appearance Trends
              </h3>

              <div className="h-48">
                <div className="flex h-40 items-end space-x-2">
                  {appearanceHistory.map((month, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div className="relative w-full">
                        <div 
                          className="w-full bg-blue-500/20 rounded-t-sm"
                          style={{ height: `${(month.appearances / 15) * 100}%` }}
                        >
                          <div 
                            className="absolute bottom-0 left-0 right-0 bg-blue-500 rounded-t-sm transition-all duration-500"
                            style={{ height: `${(month.earnings / 750) * 100}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-gray-700 text-xs mt-2 font-medium">{month.month}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-700 mt-2 font-medium">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500/20 mr-1"></div>
                  <span>Appearances</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 mr-1"></div>
                  <span>Earnings</span>
                </div>
              </div>
            </div>
            
            {/* Appearances Feed Button */}
            <div className="bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-900 font-bold text-lg mb-2">View Your Appearances</h3>
                  <p className="text-gray-700">
                    See all content where your face has been detected, organized by event.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('appearances')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center"
                >
                  <Eye className="h-5 w-5 mr-2" />
                  View All
                </button>
              </div>
            </div>
          </div>
        );

      case 'approvals':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-4">Pending Approvals</h2>
            
            {pendingApprovals.length > 0 ? (
              <div className="space-y-4">
                {pendingApprovals.map(notification => (
                  <div key={notification.id} className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-4">
                    <div className="flex items-start">
                      <img
                        src={notification.thumbnailUrl}
                        alt={notification.title}
                        className="w-24 h-24 rounded-lg object-cover"
                      />
                      <div className="ml-4 flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-white font-medium">{notification.title}</h4>
                          <div className="bg-yellow-500/20 text-yellow-500 px-3 py-1 rounded-full text-xs flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            Pending
                          </div>
                        </div>
                        <p className="text-gray-400 text-sm mb-2">
                          by @{notification.creatorUsername} • {formatTimeAgo(notification.createdAt)}
                        </p>
                        <p className="text-gray-300 text-sm mb-3">
                          Your face was detected in this {notification.contentType}. The creator is requesting permission to use your likeness.
                        </p>
                        {notification.royaltyOffer && (
                          <div className="bg-gray-700/50 rounded-lg p-3 mb-3 flex items-center justify-between">
                            <div className="flex items-center">
                              <DollarSign className="h-5 w-5 text-blue-500 mr-2" />
                              <span className="text-white">Royalty Offer</span>
                            </div>
                            <span className="text-blue-500 font-bold">{notification.royaltyOffer} coins</span>
                          </div>
                        )}
                        <div className="flex space-x-3">
                          <button
                            onClick={() => handleDeny(notification.id)}
                            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white rounded-lg py-2 text-sm font-medium transition-colors"
                          >
                            Deny
                          </button>
                          <button
                            onClick={() => handleApprove(notification.id)}
                            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg py-2 text-sm font-medium transition-colors"
                          >
                            Approve
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-gray-800/30 rounded-xl">
                <Bell className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-white font-bold text-lg mb-2">No Pending Approvals</h3>
                <p className="text-gray-400 max-w-md mx-auto">
                  You don't have any pending approval requests. When someone uploads content with your face, you'll receive a notification here.
                </p>
              </div>
            )}
          </div>
        );

      case 'earnings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-4">Earnings History</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-4">
                <div className="flex items-center text-blue-500 mb-2">
                  <DollarSign className="h-5 w-5 mr-2" />
                  <span className="text-sm">Total Earnings</span>
                </div>
                <span className="text-xl font-bold text-white">
                  {user.facePin?.stats.totalEarnings || recentEarnings.reduce((sum, e) => sum + e.amount, 0)} coins
                </span>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-4">
                <div className="flex items-center text-blue-500 mb-2">
                  <BarChart className="h-5 w-5 mr-2" />
                  <span className="text-sm">Avg. Per Appearance</span>
                </div>
                <span className="text-xl font-bold text-white">
                  {user.facePin?.stats.totalAppearances 
                    ? Math.round((user.facePin.stats.totalEarnings || 0) / user.facePin.stats.totalAppearances) 
                    : 0} coins
                </span>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-4">
                <div className="flex items-center text-blue-500 mb-2">
                  <Zap className="h-5 w-5 mr-2" />
                  <span className="text-sm">Royalty Rate</span>
                </div>
                <span className="text-xl font-bold text-white">
                  {user.facePin?.settings.royaltyRate || 5}%
                </span>
              </div>
            </div>
            
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6">
              <h3 className="text-white font-medium mb-4">Earnings History</h3>
              
              {recentEarnings.length > 0 ? (
                <div className="space-y-4">
                  {recentEarnings.map(earning => (
                    <div key={earning.id} className="bg-gray-700/50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-white font-medium">{earning.contentTitle}</h4>
                        <div className="text-blue-500 font-bold">{earning.amount} coins</div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="text-gray-400">
                          by @{earning.creatorUsername} • {formatDate(earning.date)}
                        </div>
                        <div className="text-gray-400">
                          {earning.views.toLocaleString()} views
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-700/30 rounded-lg">
                  <DollarSign className="h-10 w-10 text-gray-500 mx-auto mb-2" />
                  <p className="text-gray-400">No earnings yet</p>
                  <p className="text-gray-500 text-sm mt-1">You'll earn coins when your face appears in monetized content</p>
                </div>
              )}
            </div>
            
            <div className="bg-blue-500/10 rounded-lg p-4 flex items-start">
              <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <p className="text-blue-500 font-medium mb-1">How Earnings Work</p>
                <p className="text-gray-300 text-sm">
                  You earn coins based on your royalty rate whenever your face appears in monetized content. Earnings are calculated based on the content's performance and your visibility within it.
                </p>
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-4">Face Pin Settings</h2>
            
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 space-y-6">
              <div>
                <h3 className="text-white font-medium mb-4 flex items-center">
                  <Shield className="h-5 w-5 text-blue-500 mr-2" />
                  Protection Settings
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-gray-300">Require approval for all appearances</label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.requireApproval}
                        onChange={(e) => setSettings({...settings, requireApproval: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-gray-300">Auto-approve for my Clique</label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.autoApproveClique}
                        onChange={(e) => setSettings({...settings, autoApproveClique: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-gray-300">Auto-approve for Clique+</label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.autoApproveCliquePlus}
                        onChange={(e) => setSettings({...settings, autoApproveCliquePlus: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                    </label>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-white font-medium mb-4 flex items-center">
                  <DollarSign className="h-5 w-5 text-blue-500 mr-2" />
                  Monetization Settings
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-gray-300">Enable royalty payments</label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.enableRoyalties}
                        onChange={(e) => setSettings({...settings, enableRoyalties: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                    </label>
                  </div>
                  
                  <div>
                    <label className="text-gray-300 text-sm mb-2 block">Royalty Rate</label>
                    <div className="flex items-center">
                      <input
                        type="range"
                        min="1"
                        max="20"
                        value={settings.royaltyRate}
                        onChange={(e) => setSettings({...settings, royaltyRate: parseInt(e.target.value)})}
                        className="flex-1 accent-blue-500"
                      />
                      <span className="ml-4 text-white font-medium">{settings.royaltyRate}%</span>
                    </div>
                    <p className="text-gray-500 text-xs mt-1">
                      Percentage of content revenue you'll receive when your face appears in monetized content
                    </p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-white font-medium mb-4 flex items-center">
                  <Bell className="h-5 w-5 text-blue-500 mr-2" />
                  Notification Settings
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-gray-300">Email notifications</label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notificationPreferences.email}
                        onChange={(e) => setSettings({
                          ...settings, 
                          notificationPreferences: {
                            ...settings.notificationPreferences,
                            email: e.target.checked
                          }
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-gray-300">Push notifications</label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notificationPreferences.push}
                        onChange={(e) => setSettings({
                          ...settings, 
                          notificationPreferences: {
                            ...settings.notificationPreferences,
                            push: e.target.checked
                          }
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-gray-300">In-app notifications</label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notificationPreferences.inApp}
                        onChange={(e) => setSettings({
                          ...settings, 
                          notificationPreferences: {
                            ...settings.notificationPreferences,
                            inApp: e.target.checked
                          }
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                    </label>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-white font-medium mb-4 flex items-center">
                  <ShoppingBag className="h-5 w-5 text-blue-500 mr-2" />
                  Wardrobe Settings
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-gray-300">Auto-sync detected items to wardrobe</label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={true}
                        onChange={() => {}}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                    </label>
                  </div>
                  
                  <div className="bg-blue-500/10 rounded-lg p-3">
                    <div className="flex items-start">
                      <AlertCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-white text-sm">Wardrobe Sync</p>
                        <p className="text-gray-300 text-xs">
                          When enabled, items detected in content featuring your face will be automatically added to your Universal Wardrobe.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setActiveTab('overview')}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white rounded-lg py-3 font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSettings}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg py-3 font-medium transition-colors"
              >
                Save Settings
              </button>
            </div>
          </div>
        );
        
      case 'appearances':
        return (
          <FacePinAppearancesFeed 
            onClose={() => setActiveTab('overview')}
            onApprove={(id) => console.log('Approved appearance:', id)}
            onDeny={(id) => console.log('Denied appearance:', id)}
            onViewDetails={(id) => console.log('View details for appearance:', id)}
          />
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-lg z-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl overflow-hidden border border-gray-700">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <Shield className="h-7 w-7 text-blue-500 mr-3" />
              Face Pin Dashboard
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex mb-6 border-b border-gray-700">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-4 px-4 relative font-medium transition-colors ${
                activeTab === 'overview' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              Overview
              {activeTab === 'overview' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('appearances')}
              className={`pb-4 px-4 relative font-medium transition-colors ${
                activeTab === 'appearances' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              Appearance Feed
              {activeTab === 'appearances' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('approvals')}
              className={`pb-4 px-4 relative font-medium transition-colors ${
                activeTab === 'approvals' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              Pending Approvals
              {activeTab === 'approvals' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
              )}
              {pendingApprovals.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {pendingApprovals.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('earnings')}
              className={`pb-4 px-4 relative font-medium transition-colors ${
                activeTab === 'earnings' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              Security
              {activeTab === 'earnings' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`pb-4 px-4 relative font-medium transition-colors ${
                activeTab === 'settings' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              Brand Offers
              {activeTab === 'settings' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`pb-4 px-4 relative font-medium transition-colors ${
                activeTab === 'settings' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              Settings
              {activeTab === 'settings' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
              )}
            </button>
          </div>

          <div className="max-h-[70vh] overflow-y-auto pr-2">
            {renderTab()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacePinDashboard;