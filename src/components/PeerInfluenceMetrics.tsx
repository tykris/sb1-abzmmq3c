import React, { useState, useEffect } from 'react';
import { Users, TrendingUp, Target, Globe, Star, Eye, BarChart3, Zap } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useInteractionTracker } from '../hooks/useInteractionTracker';

interface InfluenceSource {
  source: 'clique_plus' | 'wider_network' | 'cross_cultural' | 'organic_discovery';
  percentage: number;
  count: number;
  growth: number;
  culturalAlignment: number;
}

interface CliqueInfluenceData {
  cliqueId: string;
  cliqueName: string;
  memberCount: number;
  influencePercentage: number;
  topMembers: CliqueMember[];
  culturalSpecialization: string[];
  engagementRate: number;
}

interface CliqueMember {
  userId: string;
  username: string;
  avatar: string;
  clonesFromCreator: number;
  culturalAlignment: number;
  lastInteraction: Date;
}

interface PeerInfluenceMetricsProps {
  creatorId?: string;
  contentId?: string;
  timeframe?: 'week' | 'month' | 'quarter';
  className?: string;
}

export const PeerInfluenceMetrics: React.FC<PeerInfluenceMetricsProps> = ({
  creatorId,
  contentId,
  timeframe = 'month',
  className = ''
}) => {
  const [influenceSources, setInfluenceSources] = useState<InfluenceSource[]>([]);
  const [cliqueData, setCliqueData] = useState<CliqueInfluenceData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedClique, setSelectedClique] = useState<CliqueInfluenceData | null>(null);

  const { state } = useAppContext();
  const { trackInteraction } = useInteractionTracker();

  useEffect(() => {
    loadInfluenceData();
  }, [creatorId, timeframe]);

  const loadInfluenceData = async () => {
    setIsLoading(true);
    
    // Simulate TasteGraph™ peer influence analysis
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockInfluenceSources: InfluenceSource[] = [
      {
        source: 'clique_plus',
        percentage: 45,
        count: 234,
        growth: 23,
        culturalAlignment: 0.92
      },
      {
        source: 'wider_network',
        percentage: 35,
        count: 182,
        growth: 15,
        culturalAlignment: 0.78
      },
      {
        source: 'cross_cultural',
        percentage: 15,
        count: 78,
        growth: 34,
        culturalAlignment: 0.85
      },
      {
        source: 'organic_discovery',
        percentage: 5,
        count: 26,
        growth: 8,
        culturalAlignment: 0.65
      }
    ];

    const mockCliqueData: CliqueInfluenceData[] = [
      {
        cliqueId: 'clique_minimalists',
        cliqueName: 'Minimalist Collective',
        memberCount: 1247,
        influencePercentage: 28,
        topMembers: [
          {
            userId: 'user_zen_aesthetic',
            username: 'zen_aesthetic',
            avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
            clonesFromCreator: 23,
            culturalAlignment: 0.94,
            lastInteraction: new Date(Date.now() - 2 * 60 * 60 * 1000)
          },
          {
            userId: 'user_minimal_maven',
            username: 'minimal_maven',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
            clonesFromCreator: 18,
            culturalAlignment: 0.89,
            lastInteraction: new Date(Date.now() - 5 * 60 * 60 * 1000)
          }
        ],
        culturalSpecialization: ['japanese-minimalism', 'scandinavian-design', 'sustainable-luxury'],
        engagementRate: 0.34
      },
      {
        cliqueId: 'clique_luxury',
        cliqueName: 'Luxury Enthusiasts',
        memberCount: 892,
        influencePercentage: 17,
        topMembers: [
          {
            userId: 'user_luxury_lover',
            username: 'luxury_connoisseur',
            avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
            clonesFromCreator: 15,
            culturalAlignment: 0.87,
            lastInteraction: new Date(Date.now() - 1 * 60 * 60 * 1000)
          }
        ],
        culturalSpecialization: ['italian-craftsmanship', 'french-elegance', 'luxury-heritage'],
        engagementRate: 0.28
      }
    ];

    setInfluenceSources(mockInfluenceSources);
    setCliqueData(mockCliqueData);
    setIsLoading(false);
  };

  const getSourceIcon = (source: InfluenceSource['source']) => {
    switch (source) {
      case 'clique_plus': return Users;
      case 'wider_network': return Globe;
      case 'cross_cultural': return Star;
      case 'organic_discovery': return Eye;
    }
  };

  const getSourceColor = (source: InfluenceSource['source']) => {
    switch (source) {
      case 'clique_plus': return 'from-purple-500 to-blue-500';
      case 'wider_network': return 'from-blue-500 to-cyan-500';
      case 'cross_cultural': return 'from-green-500 to-emerald-500';
      case 'organic_discovery': return 'from-orange-500 to-red-500';
    }
  };

  const getSourceName = (source: InfluenceSource['source']) => {
    switch (source) {
      case 'clique_plus': return 'Clique+™ Network';
      case 'wider_network': return 'Wider Network';
      case 'cross_cultural': return 'Cross-Cultural';
      case 'organic_discovery': return 'Organic Discovery';
    }
  };

  if (isLoading) {
    return (
      <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-12 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={`bg-white rounded-3xl shadow-lg p-8 border border-gray-100 ${className}`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Users className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Peer Influence Analytics</h2>
              <p className="text-gray-600">How your network drives clone behavior</p>
            </div>
          </div>
          
          {/* Timeframe Selector */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            {[
              { key: 'week', label: 'Week' },
              { key: 'month', label: 'Month' },
              { key: 'quarter', label: 'Quarter' }
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => loadInfluenceData()}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  timeframe === key
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Influence Sources Breakdown */}
        <div className="space-y-4 mb-8">
          <h3 className="text-lg font-semibold text-gray-900">Clone Source Analysis</h3>
          
          {influenceSources.map((source) => {
            const IconComponent = getSourceIcon(source.source);
            
            return (
              <div key={source.source} className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${getSourceColor(source.source)}`}>
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{getSourceName(source.source)}</h4>
                      <p className="text-sm text-gray-600">{source.count} clones</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-purple-600">{source.percentage}%</div>
                    <div className="text-sm text-green-600">+{source.growth}% growth</div>
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`bg-gradient-to-r ${getSourceColor(source.source)} h-3 rounded-full transition-all duration-1000`}
                      style={{ width: `${source.percentage}%` }}
                    />
                  </div>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Cultural Alignment:</span>
                  <span className="font-medium text-gray-900">
                    {Math.round(source.culturalAlignment * 100)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clique+™ Deep Dive */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-900">Clique+™ Influence Breakdown</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cliqueData.map((clique) => (
              <button
                key={clique.cliqueId}
                onClick={() => setSelectedClique(clique)}
                className="p-6 border border-gray-200 rounded-xl hover:border-purple-300 hover:shadow-lg transition-all duration-200 text-left"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-bold text-gray-900">{clique.cliqueName}</h4>
                    <p className="text-sm text-gray-600">{clique.memberCount.toLocaleString()} members</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-purple-600">{clique.influencePercentage}%</div>
                    <div className="text-sm text-gray-600">Influence</div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${clique.influencePercentage}%` }}
                    />
                  </div>
                </div>
                
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-gray-600">Engagement Rate:</span>
                  <span className="font-medium text-gray-900">
                    {Math.round(clique.engagementRate * 100)}%
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {clique.culturalSpecialization.slice(0, 2).map((spec) => (
                    <span
                      key={spec}
                      className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Network Effect Insights */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Network Effect Insights</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">2.3x</div>
              <div className="text-sm text-gray-600">Clique+™ Multiplier</div>
              <div className="text-xs text-blue-700">vs organic reach</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">89%</div>
              <div className="text-sm text-gray-600">Cultural Alignment</div>
              <div className="text-xs text-purple-700">within network</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">156s</div>
              <div className="text-sm text-gray-600">Avg Decision Time</div>
              <div className="text-xs text-green-700">network vs 240s organic</div>
            </div>
          </div>
        </div>
      </div>

      {/* Clique Detail Modal */}
      {selectedClique && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{selectedClique.cliqueName}</h3>
                    <p className="text-gray-600">{selectedClique.memberCount.toLocaleString()} members</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedClique(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Clique Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-purple-50 rounded-xl">
                  <div className="text-2xl font-bold text-purple-600">{selectedClique.influencePercentage}%</div>
                  <div className="text-sm text-gray-600">Your Influence</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <div className="text-2xl font-bold text-blue-600">
                    {Math.round(selectedClique.engagementRate * 100)}%
                  </div>
                  <div className="text-sm text-gray-600">Engagement Rate</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-xl">
                  <div className="text-2xl font-bold text-green-600">{selectedClique.memberCount}</div>
                  <div className="text-sm text-gray-600">Total Members</div>
                </div>
              </div>

              {/* Cultural Specialization */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Cultural Specialization</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedClique.culturalSpecialization.map((spec) => (
                    <span
                      key={spec}
                      className="px-3 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Top Members */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Most Influenced Members</h4>
                <div className="space-y-3">
                  {selectedClique.topMembers.map((member, index) => (
                    <div key={member.userId} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-center w-6 h-6 bg-purple-100 rounded-full">
                        <span className="text-purple-600 font-bold text-sm">#{index + 1}</span>
                      </div>
                      <img
                        src={member.avatar}
                        alt={member.username}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{member.username}</div>
                        <div className="text-sm text-gray-600">
                          {member.clonesFromCreator} clones • {Math.round(member.culturalAlignment * 100)}% alignment
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {Math.floor((Date.now() - member.lastInteraction.getTime()) / (1000 * 60 * 60))}h ago
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clique Insights */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4">
                <h4 className="font-semibold text-purple-900 mb-2">Clique+™ Insights</h4>
                <div className="space-y-2 text-sm text-purple-800">
                  <div>• Members clone 2.3x faster than general network</div>
                  <div>• High cultural alignment drives authentic adoption</div>
                  <div>• Cross-clique influence growing +34% this month</div>
                  <div>• Peak activity during evening hours (7-9 PM)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};