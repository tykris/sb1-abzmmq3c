import React, { useState } from 'react';
import { Award, TrendingUp, Lock, Unlock, Copy, Star, Users, Eye, DollarSign, Shield, CheckCircle, Zap, GitBranch } from 'lucide-react';

interface StyleNode {
  id: string;
  registryId: string;
  creator: {
    id: string;
    name: string;
    avatar: string;
    isVerified: boolean;
    credibilityScore: number;
  };
  node: {
    type: 'look' | 'move' | 'sound' | 'technique' | 'aesthetic';
    name: string;
    description: string;
    mediaUrl: string;
    thumbnailUrl: string;
    registrationDate: string;
  };
  signature: {
    culturalOrigin?: string;
    keyElements: string[];
    howToIdentify: string[];
    uniqueness: string;
  };
  licensing: {
    status: 'open' | 'licensed' | 'exclusive';
    type: 'free' | 'attribution' | 'commercial' | 'exclusive';
    terms: {
      allowCommercialUse: boolean;
      allowRemixing: boolean;
      requiresAttribution: boolean;
      royaltyRate?: string;
      price?: string;
    };
    licenses: {
      issued: number;
      active: number;
      revenue: string;
    };
  };
  peerEndorsements: {
    count: number;
    thisMonth: number;
    topEndorsers: {
      id: string;
      name: string;
      avatar: string;
      credibilityScore: number;
    }[];
  };
  cloneMetrics: {
    totalClones: number;
    verifiedClones: number;
    cloneVelocity: string;
    geographicSpread: string[];
  };
  engagement: {
    views: number;
    saves: number;
    learners: number;
    inspired: number;
  };
  verification: {
    isVerified: boolean;
    verificationLevel: 'pending' | 'community' | 'expert' | 'official';
    verifiedBy?: string;
  };
  blockchain?: {
    nftAddress: string;
    mintDate: string;
    chain: string;
  };
}

export const StyleNodeShowcase: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<string>('all');

  const [nodes] = useState<StyleNode[]>([
    {
      id: 'node_1',
      registryId: 'SN-2025-001234',
      creator: {
        id: 'creator_1',
        name: 'Amara Williams',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true,
        credibilityScore: 967
      },
      node: {
        type: 'move',
        name: 'The Lagos Slide',
        description: 'A signature dance move blending traditional Yoruba footwork with modern street dance flow',
        mediaUrl: 'https://images.pexels.com/photos/3621952/pexels-photo-3621952.jpeg?auto=compress&cs=tinysrgb&w=800',
        thumbnailUrl: 'https://images.pexels.com/photos/3621952/pexels-photo-3621952.jpeg?auto=compress&cs=tinysrgb&w=400',
        registrationDate: 'September 20, 2025'
      },
      signature: {
        culturalOrigin: 'Lagos, Nigeria',
        keyElements: ['Triple-step footwork', 'Hip isolation', 'Arm wave sequence', 'Cultural hand gestures'],
        howToIdentify: ['Starts with traditional Yoruba stance', 'Signature three-beat rhythm', 'Ends with modern freeze pose'],
        uniqueness: 'First dance move to officially bridge traditional Yoruba dance with contemporary street styles'
      },
      licensing: {
        status: 'licensed',
        type: 'commercial',
        terms: {
          allowCommercialUse: true,
          allowRemixing: true,
          requiresAttribution: true,
          royaltyRate: '5% of commercial revenue',
          price: '$500 per commercial license'
        },
        licenses: {
          issued: 234,
          active: 198,
          revenue: '$117,000'
        }
      },
      peerEndorsements: {
        count: 892,
        thisMonth: 234,
        topEndorsers: [
          {
            id: 'endorser_1',
            name: 'Kofi Mensah',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 945
          },
          {
            id: 'endorser_2',
            name: 'Zara Okafor',
            avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 923
          }
        ]
      },
      cloneMetrics: {
        totalClones: 4567,
        verifiedClones: 3234,
        cloneVelocity: '+340 this week',
        geographicSpread: ['Lagos', 'Accra', 'London', 'New York', 'Toronto']
      },
      engagement: {
        views: 567890,
        saves: 45678,
        learners: 12345,
        inspired: 3456
      },
      verification: {
        isVerified: true,
        verificationLevel: 'expert',
        verifiedBy: 'Cultural Dance Council'
      },
      blockchain: {
        nftAddress: '0x1234...5678',
        mintDate: 'September 20, 2025',
        chain: 'Polygon'
      }
    },
    {
      id: 'node_2',
      registryId: 'SN-2025-001567',
      creator: {
        id: 'creator_2',
        name: 'Sofia Romano',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true,
        credibilityScore: 945
      },
      node: {
        type: 'look',
        name: 'Milan Layered Minimalism',
        description: 'A signature styling approach combining luxury minimalism with strategic layering techniques',
        mediaUrl: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
        thumbnailUrl: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
        registrationDate: 'October 5, 2025'
      },
      signature: {
        culturalOrigin: 'Milan, Italy',
        keyElements: ['Neutral color palette', 'Asymmetric layering', 'Texture mixing', 'Tailored-meets-relaxed fit'],
        howToIdentify: ['Base layer always oversized', 'Maximum 3 neutral tones', 'One statement accessory', 'Never matching sets'],
        uniqueness: 'Revolutionary approach to making minimalism feel dynamic and textured'
      },
      licensing: {
        status: 'licensed',
        type: 'attribution',
        terms: {
          allowCommercialUse: true,
          allowRemixing: true,
          requiresAttribution: true,
          royaltyRate: '3% of influencer earnings',
          price: 'Free with attribution'
        },
        licenses: {
          issued: 1567,
          active: 1423,
          revenue: '$45,600'
        }
      },
      peerEndorsements: {
        count: 1456,
        thisMonth: 567,
        topEndorsers: [
          {
            id: 'endorser_3',
            name: 'Emma Laurent',
            avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 892
          }
        ]
      },
      cloneMetrics: {
        totalClones: 8934,
        verifiedClones: 6234,
        cloneVelocity: '+456 this week',
        geographicSpread: ['Milan', 'Paris', 'New York', 'Tokyo', 'Copenhagen']
      },
      engagement: {
        views: 890456,
        saves: 67890,
        learners: 23456,
        inspired: 8934
      },
      verification: {
        isVerified: true,
        verificationLevel: 'official',
        verifiedBy: 'Milan Fashion Institute'
      },
      blockchain: {
        nftAddress: '0x9876...4321',
        mintDate: 'October 5, 2025',
        chain: 'Ethereum'
      }
    },
    {
      id: 'node_3',
      registryId: 'SN-2025-001890',
      creator: {
        id: 'creator_3',
        name: 'Kenji Sato',
        avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true,
        credibilityScore: 934
      },
      node: {
        type: 'technique',
        name: 'Wabi-Sabi Digital Photography',
        description: 'Photography technique embracing imperfection and natural light in urban settings',
        mediaUrl: 'https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=800',
        thumbnailUrl: 'https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=400',
        registrationDate: 'October 12, 2025'
      },
      signature: {
        culturalOrigin: 'Tokyo, Japan',
        keyElements: ['No artificial lighting', 'Embrace motion blur', 'Find beauty in decay', 'Natural grain preferred'],
        howToIdentify: ['Soft natural shadows', 'Slight imperfections celebrated', 'Warm undertones', 'Asymmetric composition'],
        uniqueness: 'Bridges traditional Japanese aesthetic philosophy with modern digital photography'
      },
      licensing: {
        status: 'open',
        type: 'free',
        terms: {
          allowCommercialUse: true,
          allowRemixing: true,
          requiresAttribution: true,
          price: 'Free'
        },
        licenses: {
          issued: 3456,
          active: 3234,
          revenue: '$0'
        }
      },
      peerEndorsements: {
        count: 2345,
        thisMonth: 890,
        topEndorsers: [
          {
            id: 'endorser_4',
            name: 'Yuki Tanaka',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 923
          }
        ]
      },
      cloneMetrics: {
        totalClones: 12456,
        verifiedClones: 9234,
        cloneVelocity: '+678 this week',
        geographicSpread: ['Tokyo', 'Kyoto', 'Seoul', 'Singapore', 'Portland']
      },
      engagement: {
        views: 1234567,
        saves: 89012,
        learners: 34567,
        inspired: 12345
      },
      verification: {
        isVerified: true,
        verificationLevel: 'community',
        verifiedBy: 'Photography Collective'
      }
    }
  ]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'move': return '💃';
      case 'look': return '👗';
      case 'sound': return '🎵';
      case 'technique': return '📸';
      case 'aesthetic': return '🎨';
      default: return '✨';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'move': return 'from-purple-500 to-blue-500';
      case 'look': return 'from-blue-500 to-cyan-500';
      case 'sound': return 'from-green-500 to-teal-500';
      case 'technique': return 'from-orange-500 to-red-500';
      case 'aesthetic': return 'from-indigo-500 to-purple-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getLicenseIcon = (status: string) => {
    switch (status) {
      case 'open': return <Unlock className="w-4 h-4" />;
      case 'licensed': return <Lock className="w-4 h-4" />;
      case 'exclusive': return <Shield className="w-4 h-4" />;
      default: return <Award className="w-4 h-4" />;
    }
  };

  const filteredNodes = filterType === 'all'
    ? nodes
    : nodes.filter(node => node.node.type === filterType);

  return (
    <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
              <Award className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Style Node Showcase</h3>
              <p className="text-sm text-gray-500">Registered cultural signatures & trends</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full text-sm font-medium">
              {filteredNodes.length} Nodes
            </span>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto">
          {['all', 'move', 'look', 'sound', 'technique', 'aesthetic'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                filterType === type
                  ? 'bg-gradient-to-r from-yellow-600 to-orange-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type === 'all' ? 'All Types' : `${getTypeIcon(type)} ${type.charAt(0).toUpperCase() + type.slice(1)}`}
            </button>
          ))}
        </div>
      </div>

      {/* Node Grid */}
      <div className="p-6 grid grid-cols-1 gap-6">
        {filteredNodes.map((node) => (
          <div
            key={node.id}
            className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all cursor-pointer"
            onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
          >
            <div className="flex gap-4 p-4">
              {/* Node Preview */}
              <div className="relative flex-shrink-0">
                <img
                  src={node.node.thumbnailUrl}
                  alt={node.node.name}
                  className="w-48 h-48 object-cover rounded-xl"
                />
                <div className={`absolute top-2 left-2 px-3 py-1 bg-gradient-to-r ${getTypeColor(node.node.type)} rounded-lg flex items-center gap-1`}>
                  <span className="text-xl">{getTypeIcon(node.node.type)}</span>
                  <span className="text-xs font-medium text-white capitalize">{node.node.type}</span>
                </div>
                {node.verification.isVerified && (
                  <div className="absolute top-2 right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>

              {/* Node Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">{node.node.name}</h4>
                      <span className="px-2 py-0.5 bg-gray-100 rounded text-xs font-mono text-gray-600">
                        {node.registryId}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{node.node.description}</p>

                    {/* Creator */}
                    <div className="flex items-center gap-2 mb-3">
                      <img
                        src={node.creator.avatar}
                        alt={node.creator.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="text-sm font-medium text-gray-900">{node.creator.name}</span>
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-green-50 rounded-full">
                        <Star className="w-3 h-3 text-green-600" />
                        <span className="text-xs font-semibold text-green-700">{node.creator.credibilityScore}</span>
                      </div>
                    </div>
                  </div>

                  {/* Licensing Status */}
                  <div className="text-right flex-shrink-0">
                    <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-sm font-medium ${
                      node.licensing.status === 'open' ? 'bg-green-50 text-green-700' :
                      node.licensing.status === 'licensed' ? 'bg-blue-50 text-blue-700' :
                      'bg-purple-50 text-purple-700'
                    }`}>
                      {getLicenseIcon(node.licensing.status)}
                      <span className="capitalize">{node.licensing.status}</span>
                    </div>
                    {node.licensing.terms.price && (
                      <p className="text-sm font-semibold text-gray-900 mt-2">{node.licensing.terms.price}</p>
                    )}
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-4 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-gray-500">Total Clones</p>
                    <p className="text-lg font-semibold text-gray-900">{node.cloneMetrics.totalClones.toLocaleString()}</p>
                    <p className="text-xs text-green-600">{node.cloneMetrics.cloneVelocity}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Peer Endorsements</p>
                    <p className="text-lg font-semibold text-gray-900">{node.peerEndorsements.count.toLocaleString()}</p>
                    <p className="text-xs text-blue-600">+{node.peerEndorsements.thisMonth} this month</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Learners</p>
                    <p className="text-lg font-semibold text-gray-900">{node.engagement.learners.toLocaleString()}</p>
                    <p className="text-xs text-gray-600">{node.engagement.views.toLocaleString()} views</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Licenses</p>
                    <p className="text-lg font-semibold text-gray-900">{node.licensing.licenses.active}/{node.licensing.licenses.issued}</p>
                    {node.licensing.licenses.revenue !== '$0' && (
                      <p className="text-xs text-green-600">{node.licensing.licenses.revenue} earned</p>
                    )}
                  </div>
                </div>

                {/* Geographic Spread */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-gray-500">Trending in:</span>
                  <div className="flex gap-1 flex-wrap">
                    {node.cloneMetrics.geographicSpread.map((city) => (
                      <span key={city} className="px-2 py-0.5 bg-gray-100 rounded-full text-xs text-gray-700">
                        {city}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expanded Details */}
                {selectedNode === node.id && (
                  <div className="border-t border-gray-100 pt-4 mt-4 space-y-4">
                    {/* Signature Details */}
                    <div>
                      <h5 className="text-sm font-semibold text-gray-900 mb-2">Signature Elements</h5>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs font-medium text-gray-500 mb-1">Key Elements</p>
                          <ul className="space-y-1">
                            {node.signature.keyElements.map((element, idx) => (
                              <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                <span>{element}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 mb-1">How to Identify</p>
                          <ul className="space-y-1">
                            {node.signature.howToIdentify.map((identifier, idx) => (
                              <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                                <Eye className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                                <span>{identifier}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="mt-3 p-3 bg-yellow-50 rounded-lg">
                        <p className="text-xs font-medium text-yellow-900 mb-1">What makes it unique:</p>
                        <p className="text-sm text-yellow-800">{node.signature.uniqueness}</p>
                      </div>
                    </div>

                    {/* Licensing Terms */}
                    <div>
                      <h5 className="text-sm font-semibold text-gray-900 mb-2">Licensing Terms</h5>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${node.licensing.terms.allowCommercialUse ? 'bg-green-500' : 'bg-red-500'}`} />
                          <span className="text-sm text-gray-700">Commercial Use {node.licensing.terms.allowCommercialUse ? 'Allowed' : 'Not Allowed'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${node.licensing.terms.allowRemixing ? 'bg-green-500' : 'bg-red-500'}`} />
                          <span className="text-sm text-gray-700">Remixing {node.licensing.terms.allowRemixing ? 'Allowed' : 'Not Allowed'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${node.licensing.terms.requiresAttribution ? 'bg-blue-500' : 'bg-gray-400'}`} />
                          <span className="text-sm text-gray-700">Attribution {node.licensing.terms.requiresAttribution ? 'Required' : 'Optional'}</span>
                        </div>
                        {node.licensing.terms.royaltyRate && (
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-gray-700">Royalty: {node.licensing.terms.royaltyRate}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Top Endorsers */}
                    <div>
                      <h5 className="text-sm font-semibold text-gray-900 mb-2">Top Peer Endorsers</h5>
                      <div className="flex gap-3">
                        {node.peerEndorsements.topEndorsers.map((endorser) => (
                          <div key={endorser.id} className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
                            <img
                              src={endorser.avatar}
                              alt={endorser.name}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <div>
                              <p className="text-sm font-medium text-gray-900">{endorser.name}</p>
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-green-600" />
                                <span className="text-xs text-gray-600">{endorser.credibilityScore}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Blockchain Info */}
                    {node.blockchain && (
                      <div className="p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <GitBranch className="w-4 h-4 text-purple-600" />
                          <span className="text-sm font-semibold text-purple-900">Blockchain Verified</span>
                        </div>
                        <div className="grid grid-cols-3 gap-3 text-xs">
                          <div>
                            <p className="text-purple-600 font-medium">Chain</p>
                            <p className="text-purple-900">{node.blockchain.chain}</p>
                          </div>
                          <div>
                            <p className="text-purple-600 font-medium">NFT Address</p>
                            <p className="text-purple-900 font-mono">{node.blockchain.nftAddress}</p>
                          </div>
                          <div>
                            <p className="text-purple-600 font-medium">Mint Date</p>
                            <p className="text-purple-900">{node.blockchain.mintDate}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-3">
                      <button className="flex-1 px-4 py-3 bg-gradient-to-r from-yellow-600 to-orange-600 text-white rounded-xl font-medium hover:shadow-lg transition-all">
                        Clone This Node
                      </button>
                      <button className="flex-1 px-4 py-3 bg-white border-2 border-gray-200 text-gray-900 rounded-xl font-medium hover:bg-gray-50 transition-all">
                        Get License
                      </button>
                      <button className="px-4 py-3 bg-white border-2 border-gray-200 text-gray-900 rounded-xl font-medium hover:bg-gray-50 transition-all">
                        <Share2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-yellow-600" />
            <p className="text-sm text-gray-700">
              All Style Nodes are verified and protected by the POSEY Registry
            </p>
          </div>
          <button className="text-sm font-medium text-yellow-700 hover:text-yellow-800">
            Register Your Style Node →
          </button>
        </div>
      </div>
    </div>
  );
};
