import React, { useState } from 'react';
import { AlertTriangle, Shield, Ban, Flag, Check, Eye, X, Search } from 'lucide-react';

interface SuspiciousAccount {
  id: string;
  username: string;
  avatar: string;
  createdAt: string;
  detectedVideos: {
    id: string;
    title: string;
    thumbnail: string;
    uploadDate: string;
    views: number;
    facePinMatch: number;
  }[];
  suspicionScore: number;
  flags: {
    type: 'stolen_content' | 'identity_theft' | 'monetization_fraud' | 'multiple_reports';
    description: string;
  }[];
  status: 'detected' | 'under_review' | 'confirmed_fake' | 'cleared';
}

export const FacePinFakeAccountDetector: React.FC = () => {
  const [suspiciousAccounts] = useState<SuspiciousAccount[]>([
    {
      id: 'account_1',
      username: '@luxeleyla_88',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
      createdAt: '2 days ago',
      detectedVideos: [
        {
          id: 'vid_1',
          title: 'Dubai Shopping Haul',
          thumbnail: 'https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=400',
          uploadDate: '1 day ago',
          views: 45230,
          facePinMatch: 98
        },
        {
          id: 'vid_2',
          title: 'Luxury Lifestyle Vlog',
          thumbnail: 'https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=400',
          uploadDate: '2 days ago',
          views: 32150,
          facePinMatch: 96
        },
        {
          id: 'vid_3',
          title: 'Designer Handbag Review',
          thumbnail: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
          uploadDate: '2 days ago',
          views: 28940,
          facePinMatch: 97
        }
      ],
      suspicionScore: 94,
      flags: [
        {
          type: 'stolen_content',
          description: 'Videos match your original content from 6 months ago'
        },
        {
          type: 'identity_theft',
          description: 'Using your face and name variations to impersonate'
        },
        {
          type: 'monetization_fraud',
          description: 'Monetizing content without authorization'
        }
      ],
      status: 'detected'
    }
  ]);

  const [selectedAccount, setSelectedAccount] = useState<SuspiciousAccount | null>(null);
  const [actionInProgress, setActionInProgress] = useState(false);

  const getSuspicionColor = (score: number) => {
    if (score >= 80) return 'text-red-600 bg-red-50 border-red-200';
    if (score >= 60) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  };

  const getStatusBadge = (status: SuspiciousAccount['status']) => {
    switch (status) {
      case 'detected':
        return <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full flex items-center space-x-1">
          <AlertTriangle className="w-3 h-3" />
          <span>Detected</span>
        </span>;
      case 'under_review':
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full flex items-center space-x-1">
          <Search className="w-3 h-3" />
          <span>Under Review</span>
        </span>;
      case 'confirmed_fake':
        return <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full flex items-center space-x-1">
          <Ban className="w-3 h-3" />
          <span>Confirmed Fake</span>
        </span>;
      case 'cleared':
        return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full flex items-center space-x-1">
          <Check className="w-3 h-3" />
          <span>Cleared</span>
        </span>;
    }
  };

  const getFlagIcon = (type: SuspiciousAccount['flags'][0]['type']) => {
    switch (type) {
      case 'stolen_content': return '📹';
      case 'identity_theft': return '🚨';
      case 'monetization_fraud': return '💰';
      case 'multiple_reports': return '⚠️';
    }
  };

  const handleBlockAccount = (accountId: string) => {
    setActionInProgress(true);
    setTimeout(() => {
      setActionInProgress(false);
      setSelectedAccount(null);
    }, 2000);
  };

  const handleReportAccount = (accountId: string) => {
    setActionInProgress(true);
    setTimeout(() => {
      setActionInProgress(false);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Fake Account Detector</h3>
            <p className="text-sm text-gray-600">Face Pin identity protection</p>
          </div>
        </div>

        {/* Alert Badge */}
        <div className="px-4 py-2 bg-red-100 text-red-700 rounded-full flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4" />
          <span className="text-sm font-bold">{suspiciousAccounts.length} Alert{suspiciousAccounts.length !== 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-red-900 mb-1">Suspicious Account Detected!</p>
            <p className="text-xs text-red-700">
              Face Pin has detected unauthorized use of your face in content uploaded by unverified accounts.
              Review and take action to protect your identity.
            </p>
          </div>
        </div>
      </div>

      {/* Suspicious Accounts List */}
      <div className="space-y-4">
        {suspiciousAccounts.map((account) => (
          <div
            key={account.id}
            className="border-2 border-red-200 rounded-2xl p-4 bg-red-50/50"
          >
            {/* Account Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img
                    src={account.avatar}
                    alt={account.username}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-red-500"
                  />
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center border-2 border-white">
                    <Ban className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{account.username}</h4>
                  <p className="text-xs text-gray-600">Created {account.createdAt}</p>
                  {getStatusBadge(account.status)}
                </div>
              </div>

              {/* Suspicion Score */}
              <div className={`px-4 py-2 rounded-xl border ${getSuspicionColor(account.suspicionScore)}`}>
                <div className="text-xs font-medium mb-1">Suspicion Score</div>
                <div className="text-2xl font-bold">{account.suspicionScore}%</div>
              </div>
            </div>

            {/* Flags */}
            <div className="mb-4">
              <p className="text-xs text-gray-500 font-medium mb-2">Detected Issues:</p>
              <div className="space-y-2">
                {account.flags.map((flag, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-2 p-2 bg-white rounded-lg border border-red-200"
                  >
                    <span className="text-lg flex-shrink-0">{getFlagIcon(flag.type)}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-gray-900 capitalize">
                        {flag.type.replace(/_/g, ' ')}
                      </div>
                      <div className="text-xs text-gray-600">{flag.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detected Videos */}
            <div className="mb-4">
              <p className="text-xs text-gray-500 font-medium mb-2">
                {account.detectedVideos.length} Videos Using Your Face:
              </p>
              <div className="grid grid-cols-3 gap-2">
                {account.detectedVideos.map((video) => (
                  <div
                    key={video.id}
                    className="relative group cursor-pointer"
                    onClick={() => setSelectedAccount(account)}
                  >
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black/60 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2">
                      <Eye className="w-5 h-5 text-white mb-1" />
                      <span className="text-xs text-white font-medium text-center line-clamp-2">
                        {video.title}
                      </span>
                    </div>
                    {/* Match Score Badge */}
                    <div className="absolute top-1 right-1 px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
                      {video.facePinMatch}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleReportAccount(account.id)}
                disabled={actionInProgress}
                className="py-2 px-3 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 font-bold rounded-xl transition-colors flex items-center justify-center space-x-2 text-sm disabled:opacity-50"
              >
                <Flag className="w-4 h-4" />
                <span>Report</span>
              </button>
              <button
                onClick={() => handleBlockAccount(account.id)}
                disabled={actionInProgress}
                className="py-2 px-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-colors flex items-center justify-center space-x-2 text-sm disabled:opacity-50"
              >
                <Ban className="w-4 h-4" />
                <span>Block</span>
              </button>
              <button
                onClick={() => setSelectedAccount(account)}
                className="py-2 px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors flex items-center justify-center space-x-2 text-sm"
              >
                <Eye className="w-4 h-4" />
                <span>Review</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Protection Status */}
      <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-xl border border-green-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield className="w-8 h-8 text-green-600" />
            <div>
              <div className="font-bold text-gray-900">Face Pin Protection Active</div>
              <div className="text-xs text-gray-600">Scanning all uploads for unauthorized use</div>
            </div>
          </div>
          <Check className="w-6 h-6 text-green-600" />
        </div>
      </div>

      {/* Detail Modal */}
      {selectedAccount && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-red-500 to-blue-500 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">Suspicious Account Details</h2>
                  <p className="text-sm text-white/80">{selectedAccount.username}</p>
                </div>
                <button
                  onClick={() => setSelectedAccount(null)}
                  className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <div className="space-y-4">
                {selectedAccount.detectedVideos.map((video) => (
                  <div key={video.id} className="border border-gray-200 rounded-xl p-4">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-48 object-cover rounded-lg mb-3"
                    />
                    <h4 className="font-bold text-gray-900 mb-2">{video.title}</h4>
                    <div className="grid grid-cols-3 gap-3 text-sm">
                      <div>
                        <div className="text-gray-500 text-xs">Match Score</div>
                        <div className="font-bold text-red-600">{video.facePinMatch}%</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs">Views</div>
                        <div className="font-bold text-gray-900">{video.views.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs">Upload Date</div>
                        <div className="font-bold text-gray-900">{video.uploadDate}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleReportAccount(selectedAccount.id)}
                  disabled={actionInProgress}
                  className="py-3 px-4 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-xl transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <Flag className="w-5 h-5" />
                  <span>Report & Flag</span>
                </button>
                <button
                  onClick={() => handleBlockAccount(selectedAccount.id)}
                  disabled={actionInProgress}
                  className="py-3 px-4 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <Ban className="w-5 h-5" />
                  <span>Block & Remove</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
