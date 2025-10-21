import React, { useState } from 'react';
import { Shield, DollarSign, Sparkles, Play, Layers, TrendingUp, Target, CheckCircle, Clock, Award, Film, Zap, Users, MapPin, Heart, Eye, ShoppingBag, Tag } from 'lucide-react';

interface RightsCleanMedia {
  id: string;
  thumbnail: string;
  duration: number;
  facePinCount: number;
  allConsented: boolean;
  commercialReady: boolean;
  contexts: string[];
  mood: string;
  location: string;
  averageRoyaltyRate: number;
  totalRoyaltyCost: number;
  bidCount: number;
  topBid: number;
}

interface ContextBid {
  id: string;
  brandName: string;
  brandLogo: string;
  bidAmount: number;
  targetContexts: string[];
  targetMood: string;
  targetLocation?: string;
  guaranteed: boolean;
  status: 'active' | 'winning' | 'outbid';
}

interface StorySequence {
  id: string;
  title: string;
  clipCount: number;
  totalDuration: number;
  totalFacePins: number;
  cascadingRoyalties: number;
  contexts: string[];
  status: 'draft' | 'assembling' | 'ready' | 'published';
}

export const BrandAdTechIntegration: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'bidding' | 'sequencer'>('inventory');

  const [rightsCleanInventory] = useState<RightsCleanMedia[]>([
    {
      id: 'media1',
      thumbnail: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
      duration: 15,
      facePinCount: 3,
      allConsented: true,
      commercialReady: true,
      contexts: ['luxury', 'fashion', 'urban'],
      mood: 'confident',
      location: 'New York, USA',
      averageRoyaltyRate: 0.08,
      totalRoyaltyCost: 240,
      bidCount: 12,
      topBid: 1200
    },
    {
      id: 'media2',
      thumbnail: 'https://images.pexels.com/photos/1366630/pexels-photo-1366630.jpeg',
      duration: 8,
      facePinCount: 2,
      allConsented: true,
      commercialReady: true,
      contexts: ['lifestyle', 'wellness', 'nature'],
      mood: 'serene',
      location: 'Bali, Indonesia',
      averageRoyaltyRate: 0.06,
      totalRoyaltyCost: 120,
      bidCount: 8,
      topBid: 800
    },
    {
      id: 'media3',
      thumbnail: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg',
      duration: 12,
      facePinCount: 4,
      allConsented: true,
      commercialReady: true,
      contexts: ['celebration', 'social', 'nightlife'],
      mood: 'energetic',
      location: 'Dubai, UAE',
      averageRoyaltyRate: 0.10,
      totalRoyaltyCost: 480,
      bidCount: 15,
      topBid: 2400
    }
  ]);

  const [contextBids] = useState<ContextBid[]>([
    {
      id: 'bid1',
      brandName: 'Nike',
      brandLogo: '🏃',
      bidAmount: 1500,
      targetContexts: ['athletic', 'urban', 'fashion'],
      targetMood: 'energetic',
      targetLocation: 'Global',
      guaranteed: true,
      status: 'winning'
    },
    {
      id: 'bid2',
      brandName: 'Dior',
      brandLogo: '👗',
      bidAmount: 2400,
      targetContexts: ['luxury', 'fashion', 'elegant'],
      targetMood: 'confident',
      guaranteed: true,
      status: 'winning'
    },
    {
      id: 'bid3',
      brandName: 'Apple',
      brandLogo: '🍎',
      bidAmount: 1800,
      targetContexts: ['tech', 'lifestyle', 'minimalist'],
      targetMood: 'innovative',
      guaranteed: true,
      status: 'active'
    }
  ]);

  const [storySequences] = useState<StorySequence[]>([
    {
      id: 'seq1',
      title: 'Urban Fashion Journey',
      clipCount: 5,
      totalDuration: 45,
      totalFacePins: 12,
      cascadingRoyalties: 960,
      contexts: ['fashion', 'urban', 'luxury', 'lifestyle'],
      status: 'ready'
    },
    {
      id: 'seq2',
      title: 'Wellness Retreat Story',
      clipCount: 3,
      totalDuration: 30,
      totalFacePins: 6,
      cascadingRoyalties: 420,
      contexts: ['wellness', 'nature', 'serene'],
      status: 'assembling'
    },
    {
      id: 'seq3',
      title: 'Night Out Experience',
      clipCount: 7,
      totalDuration: 60,
      totalFacePins: 18,
      cascadingRoyalties: 1440,
      contexts: ['nightlife', 'celebration', 'social'],
      status: 'draft'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'winning': return 'text-green-600 bg-green-100';
      case 'active': return 'text-blue-600 bg-blue-100';
      case 'outbid': return 'text-red-600 bg-red-100';
      case 'ready': return 'text-green-600 bg-green-100';
      case 'assembling': return 'text-yellow-600 bg-yellow-100';
      case 'draft': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <Sparkles className="h-7 w-7 text-blue-600 mr-3" />
              Brand & AdTech Integration
            </h2>
            <p className="text-gray-600 mt-1">
              Rights-clean inventory, context bidding, and multi-clip story assembly
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm text-gray-600">Total Inventory</div>
              <div className="text-2xl font-bold text-gray-900">{rightsCleanInventory.length}</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Active Bids</div>
              <div className="text-2xl font-bold text-blue-600">{contextBids.length}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'inventory'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center">
              <Shield className="h-4 w-4 mr-2" />
              Rights-Clean Inventory
            </div>
          </button>
          <button
            onClick={() => setActiveTab('bidding')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'bidding'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center">
              <Target className="h-4 w-4 mr-2" />
              Context Rank Bidding
            </div>
          </button>
          <button
            onClick={() => setActiveTab('sequencer')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'sequencer'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center">
              <Film className="h-4 w-4 mr-2" />
              Story Sequencer™
            </div>
          </button>
        </div>
      </div>

      {/* Rights-Clean Inventory Tab */}
      {activeTab === 'inventory' && (
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
              <div>
                <h3 className="font-semibold text-gray-900">Rights-Clean Guarantee</h3>
                <p className="text-sm text-gray-600 mt-1">
                  All media with Face Pin commercial scopes = instantly licensable inventory.
                  No clearance chaos, no legal delays. Every face consented and paid automatically.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {rightsCleanInventory.map((media) => (
              <div key={media.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-blue-500 transition-colors">
                <div className="relative aspect-video">
                  <img
                    src={media.thumbnail}
                    alt="Media thumbnail"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center">
                    <Shield className="h-3 w-3 mr-1" />
                    Rights-Clean
                  </div>
                  <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {media.duration}s
                  </div>
                  <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center">
                    <Users className="h-3 w-3 mr-1" />
                    {media.facePinCount} Face Pins
                  </div>
                </div>

                <div className="p-4">
                  {/* Contexts */}
                  <div className="mb-3">
                    <div className="text-xs text-gray-600 mb-1">Contexts</div>
                    <div className="flex flex-wrap gap-1">
                      {media.contexts.map((context, idx) => (
                        <span key={idx} className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                          {context}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Mood & Location */}
                  <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                    <div>
                      <div className="text-gray-600">Mood</div>
                      <div className="font-medium text-gray-900 capitalize flex items-center">
                        <Heart className="h-3 w-3 mr-1" />
                        {media.mood}
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-600">Location</div>
                      <div className="font-medium text-gray-900 flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {media.location.split(',')[0]}
                      </div>
                    </div>
                  </div>

                  {/* Royalty Cost */}
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-600">Total Royalty Cost</span>
                      <span className="text-sm font-bold text-gray-900">${media.totalRoyaltyCost}</span>
                    </div>
                    <div className="text-xs text-gray-600">
                      {media.averageRoyaltyRate * 100}% per Face Pin × {media.facePinCount} people
                    </div>
                  </div>

                  {/* Bidding Status */}
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-xs text-gray-600">Current Bids</div>
                      <div className="font-bold text-blue-600">{media.bidCount}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-600">Top Bid</div>
                      <div className="font-bold text-green-600">${media.topBid}</div>
                    </div>
                  </div>

                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium text-sm">
                    License Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Context Rank Bidding Tab */}
      {activeTab === 'bidding' && (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <Target className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
              <div>
                <h3 className="font-semibold text-gray-900">Context Rank Bidding</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Brands bid on context (look, locale, mood) with the guarantee that all faces are
                  consented and paid. Winning bids get instant access to matching rights-clean inventory.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {contextBids.map((bid) => (
              <div key={bid.id} className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="h-16 w-16 bg-gray-100 rounded-xl flex items-center justify-center text-3xl mr-4">
                      {bid.brandLogo}
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-gray-900">{bid.brandName}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(bid.status)}`}>
                          {bid.status.toUpperCase()}
                        </span>
                        {bid.guaranteed && (
                          <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full font-medium flex items-center">
                            <Shield className="h-3 w-3 mr-1" />
                            Guaranteed
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Bid Amount</div>
                    <div className="text-3xl font-bold text-blue-600">${bid.bidAmount.toLocaleString()}</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <div className="text-xs text-gray-600 mb-2 flex items-center">
                      <Tag className="h-3 w-3 mr-1" />
                      Target Contexts
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {bid.targetContexts.map((context, idx) => (
                        <span key={idx} className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                          {context}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <div className="text-xs text-gray-600 mb-2 flex items-center">
                      <Heart className="h-3 w-3 mr-1" />
                      Target Mood
                    </div>
                    <div className="font-semibold text-gray-900 capitalize">{bid.targetMood}</div>
                  </div>

                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <div className="text-xs text-gray-600 mb-2 flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      Location
                    </div>
                    <div className="font-semibold text-gray-900">{bid.targetLocation}</div>
                  </div>
                </div>

                <div className="flex space-x-2 mt-4">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium text-sm">
                    View Matches ({Math.floor(Math.random() * 10) + 5})
                  </button>
                  <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 py-2 rounded-lg font-medium text-sm">
                    Adjust Bid
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Story Sequencer Tab */}
      {activeTab === 'sequencer' && (
        <div className="space-y-4">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-start">
              <Film className="h-5 w-5 text-purple-600 mr-3 mt-0.5" />
              <div>
                <h3 className="font-semibold text-gray-900">Story Sequencer™</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Assemble multi-clip ad stories from rights-clean fragments. Royalties automatically
                  cascade to every Face Pin in the sequence. One-click assembly, zero clearance delays.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {storySequences.map((sequence) => (
              <div key={sequence.id} className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-xl text-gray-900">{sequence.title}</h3>
                    <div className="flex items-center space-x-2 mt-2">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(sequence.status)}`}>
                        {sequence.status.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-600">
                        {sequence.clipCount} clips • {sequence.totalDuration}s
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Cascading Royalties</div>
                    <div className="text-3xl font-bold text-purple-600">${sequence.cascadingRoyalties}</div>
                    <div className="text-xs text-gray-600 mt-1">{sequence.totalFacePins} Face Pins</div>
                  </div>
                </div>

                {/* Contexts */}
                <div className="mb-4">
                  <div className="text-xs text-gray-600 mb-2">Story Contexts</div>
                  <div className="flex flex-wrap gap-1">
                    {sequence.contexts.map((context, idx) => (
                      <span key={idx} className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full">
                        {context}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Clips Preview */}
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900">Clip Sequence</span>
                    <span className="text-xs text-gray-600">{sequence.clipCount} clips</span>
                  </div>
                  <div className="flex space-x-2 overflow-x-auto">
                    {[...Array(sequence.clipCount)].map((_, idx) => (
                      <div key={idx} className="relative flex-shrink-0">
                        <div className="w-24 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Play className="h-6 w-6 text-gray-400" />
                        </div>
                        <div className="absolute top-1 left-1 bg-black/70 text-white text-xs px-1 rounded">
                          {idx + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Royalty Breakdown */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                    <div className="text-xs text-gray-600 mb-1">Per Clip Avg</div>
                    <div className="font-bold text-gray-900">
                      ${Math.floor(sequence.cascadingRoyalties / sequence.clipCount)}
                    </div>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                    <div className="text-xs text-gray-600 mb-1">Per Face Pin</div>
                    <div className="font-bold text-gray-900">
                      ${Math.floor(sequence.cascadingRoyalties / sequence.totalFacePins)}
                    </div>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                    <div className="text-xs text-gray-600 mb-1">Platform Fee</div>
                    <div className="font-bold text-gray-900">
                      ${Math.floor(sequence.cascadingRoyalties * 0.2)}
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  {sequence.status === 'draft' && (
                    <>
                      <button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium text-sm">
                        Start Assembly
                      </button>
                      <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 py-2 rounded-lg font-medium text-sm">
                        Edit Sequence
                      </button>
                    </>
                  )}
                  {sequence.status === 'assembling' && (
                    <button className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white py-2 rounded-lg font-medium text-sm flex items-center justify-center">
                      <Clock className="h-4 w-4 mr-2 animate-spin" />
                      Assembling...
                    </button>
                  )}
                  {sequence.status === 'ready' && (
                    <>
                      <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium text-sm">
                        Publish Story
                      </button>
                      <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium text-sm">
                        Preview
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
