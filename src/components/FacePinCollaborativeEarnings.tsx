import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  Users,
  TrendingUp,
  CheckCircle,
  Clock,
  FileText,
  ChevronDown,
  ChevronUp,
  Info,
  Handshake,
  Zap,
  Award
} from 'lucide-react';

interface CollaborativeContent {
  contentId: string;
  contentTitle: string;
  contentThumbnail: string;
  creators: {
    userId: string;
    name: string;
    avatar: string;
    role: string;
    ownershipPercentage: number;
    earningsToDate: number;
  }[];
  totalRevenue: number;
  yourEarnings: number;
  yourOwnership: number;
  status: 'active' | 'pending' | 'completed';
  agreementDate: string;
  revenueBreakdown: {
    source: string;
    amount: number;
    date: string;
  }[];
}

interface FacePinCollaborativeEarningsProps {
  userId: string;
  onClose?: () => void;
}

export function FacePinCollaborativeEarnings({ userId, onClose }: FacePinCollaborativeEarningsProps) {
  const [expandedContent, setExpandedContent] = useState<string | null>(null);

  const mockCollaborativeContent: CollaborativeContent[] = [
    {
      contentId: '1',
      contentTitle: 'Summer Fashion Campaign 2025',
      contentThumbnail: '🎬',
      creators: [
        { userId: '1', name: 'You', avatar: '👤', role: 'Featured Model', ownershipPercentage: 15, earningsToDate: 450 },
        { userId: '2', name: 'Sarah Chen', avatar: '👩', role: 'Creator', ownershipPercentage: 50, earningsToDate: 1500 },
        { userId: '3', name: 'Brand: FashionCo', avatar: '🏢', role: 'Sponsor', ownershipPercentage: 35, earningsToDate: 1050 }
      ],
      totalRevenue: 3000,
      yourEarnings: 450,
      yourOwnership: 15,
      status: 'active',
      agreementDate: '2025-06-15',
      revenueBreakdown: [
        { source: 'Affiliate Sales', amount: 200, date: '2025-10-10' },
        { source: 'Product Clicks', amount: 150, date: '2025-10-12' },
        { source: 'View Milestones', amount: 100, date: '2025-10-15' }
      ]
    },
    {
      contentId: '2',
      contentTitle: 'Workout Tutorial Series',
      contentThumbnail: '💪',
      creators: [
        { userId: '1', name: 'You', avatar: '👤', role: 'Featured Athlete', ownershipPercentage: 20, earningsToDate: 280 },
        { userId: '4', name: 'Mike Johnson', avatar: '👨', role: 'Creator', ownershipPercentage: 60, earningsToDate: 840 },
        { userId: '5', name: 'Brand: FitGear', avatar: '🏋️', role: 'Sponsor', ownershipPercentage: 20, earningsToDate: 280 }
      ],
      totalRevenue: 1400,
      yourEarnings: 280,
      yourOwnership: 20,
      status: 'active',
      agreementDate: '2025-08-20',
      revenueBreakdown: [
        { source: 'Affiliate Sales', amount: 180, date: '2025-10-08' },
        { source: 'Brand Partnership', amount: 100, date: '2025-10-14' }
      ]
    },
    {
      contentId: '3',
      contentTitle: 'Street Style Documentary',
      contentThumbnail: '📸',
      creators: [
        { userId: '1', name: 'You', avatar: '👤', role: 'Featured Subject', ownershipPercentage: 10, earningsToDate: 95 },
        { userId: '6', name: 'Emma Wilson', avatar: '👩‍🎨', role: 'Creator', ownershipPercentage: 70, earningsToDate: 665 },
        { userId: '7', name: 'Alex Kim', avatar: '👨‍🎨', role: 'Co-Creator', ownershipPercentage: 20, earningsToDate: 190 }
      ],
      totalRevenue: 950,
      yourEarnings: 95,
      yourOwnership: 10,
      status: 'pending',
      agreementDate: '2025-09-30',
      revenueBreakdown: [
        { source: 'View Milestones', amount: 95, date: '2025-10-16' }
      ]
    }
  ];

  const totalEarnings = mockCollaborativeContent.reduce((sum, content) => sum + content.yourEarnings, 0);
  const activeCollabs = mockCollaborativeContent.filter(c => c.status === 'active').length;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
      >
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Handshake className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Collaborative Earnings</h2>
                <p className="text-sm text-white/80">Track your co-ownership revenue from shared content</p>
              </div>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              >
                ×
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-5 w-5 text-emerald-200" />
                <span className="text-sm text-white/80">Total Earnings</span>
              </div>
              <p className="text-3xl font-bold">${totalEarnings}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-5 w-5 text-emerald-200" />
                <span className="text-sm text-white/80">Active Collabs</span>
              </div>
              <p className="text-3xl font-bold">{activeCollabs}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-emerald-200" />
                <span className="text-sm text-white/80">Avg. Ownership</span>
              </div>
              <p className="text-3xl font-bold">
                {Math.round(mockCollaborativeContent.reduce((sum, c) => sum + c.yourOwnership, 0) / mockCollaborativeContent.length)}%
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 max-h-[calc(90vh-280px)] overflow-y-auto">
          <div className="mb-6">
            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-4 border border-blue-500/20">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-white/80">
                  <p className="font-semibold mb-1">How Face Pin Collaborative Earnings Work</p>
                  <p className="text-xs text-white/60">
                    When your face appears in sponsored or monetized content, Face Pin automatically tracks revenue and distributes your agreed-upon ownership percentage. All agreements are transparent and logged on the blockchain.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {mockCollaborativeContent.map((content) => (
              <motion.div
                key={content.contentId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden"
              >
                <div
                  className="p-4 cursor-pointer hover:bg-white/5 transition-colors"
                  onClick={() => setExpandedContent(expandedContent === content.contentId ? null : content.contentId)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-3xl">
                        {content.contentThumbnail}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-white font-semibold">{content.contentTitle}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            content.status === 'active' ? 'bg-green-500/20 text-green-400' :
                            content.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {content.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-white/60">
                          <span>{content.creators.length} collaborators</span>
                          <span>•</span>
                          <span>Your ownership: {content.yourOwnership}%</span>
                          <span>•</span>
                          <span>Agreement: {new Date(content.agreementDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-2xl font-bold text-emerald-400">${content.yourEarnings}</p>
                      <p className="text-xs text-white/60">Your earnings</p>
                      {expandedContent === content.contentId ? (
                        <ChevronUp className="h-5 w-5 text-white/40 mt-2" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-white/40 mt-2" />
                      )}
                    </div>
                  </div>
                </div>

                {expandedContent === content.contentId && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-white/10"
                  >
                    <div className="p-4 space-y-4">
                      <div>
                        <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          Collaborators & Ownership Split
                        </h4>
                        <div className="space-y-2">
                          {content.creators.map((creator) => (
                            <div key={creator.userId} className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">{creator.avatar}</span>
                                <div>
                                  <p className="text-white font-medium">{creator.name}</p>
                                  <p className="text-xs text-white/60">{creator.role}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-white font-semibold">{creator.ownershipPercentage}%</p>
                                <p className="text-xs text-white/60">${creator.earningsToDate} earned</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                          <DollarSign className="h-4 w-4" />
                          Revenue Breakdown
                        </h4>
                        <div className="space-y-2">
                          {content.revenueBreakdown.map((revenue, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                              <div className="flex items-center gap-3">
                                <Zap className="h-4 w-4 text-yellow-400" />
                                <div>
                                  <p className="text-white text-sm">{revenue.source}</p>
                                  <p className="text-xs text-white/60">{new Date(revenue.date).toLocaleDateString()}</p>
                                </div>
                              </div>
                              <p className="text-emerald-400 font-semibold">${revenue.amount}</p>
                            </div>
                          ))}
                        </div>
                        <div className="mt-3 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-lg p-3 border border-emerald-500/20">
                          <div className="flex items-center justify-between">
                            <span className="text-white/80 text-sm">Total Revenue</span>
                            <span className="text-white font-bold text-lg">${content.totalRevenue}</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10">
                        <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl py-3 font-semibold hover:from-emerald-600 hover:to-teal-600 transition-all flex items-center justify-center gap-2">
                          <FileText className="h-5 w-5" />
                          View Full Agreement
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-6 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-2xl p-4 border border-purple-500/20">
            <div className="flex items-start gap-3">
              <Award className="h-5 w-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-white/80">
                <p className="font-semibold mb-1">Blockchain-Verified Agreements</p>
                <p className="text-xs text-white/60">
                  All collaborative earnings agreements are recorded on-chain for transparency. Revenue splits are automatically calculated and distributed based on your Face Pin appearances.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
