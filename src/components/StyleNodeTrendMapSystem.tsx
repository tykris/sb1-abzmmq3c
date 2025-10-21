import React, { useState } from 'react';
import { Sparkles, Shirt, MapPin, TrendingUp, Lock, Eye, Shield, Zap, Award, Globe, Users, Tag, Camera, Heart, Star, ChevronRight, Palette, Package } from 'lucide-react';

interface StyleNode {
  id: string;
  facePinId: string;
  name: string;
  registeredAt: string;
  look: {
    hair: string;
    makeup: string;
    silhouette: string;
  };
  thumbnail: string;
  licensingStatus: 'open' | 'restricted' | 'exclusive';
  attributionCount: number;
  earningsTotal: number;
}

interface WardrobeItem {
  id: string;
  facePinId: string;
  name: string;
  brand: string;
  category: string;
  color: string;
  image: string;
  detectedFrom: string;
  consentGiven: boolean;
  wornCount: number;
  resaleValue: number;
  fitSuggestions: number;
}

interface TrendSignal {
  id: string;
  location: string;
  latitude: number;
  longitude: number;
  trend: string;
  signalStrength: number;
  uniqueFacePins: number;
  culturalContext: string;
  emergingDate: string;
}

export const StyleNodeTrendMapSystem: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'style-nodes' | 'wardrobe-ai' | 'trend-map'>('style-nodes');

  const [styleNodes] = useState<StyleNode[]>([
    {
      id: 'sn1',
      facePinId: 'fp_001',
      name: 'Minimalist Chic',
      registeredAt: '2024-03-15',
      look: {
        hair: 'Sleek low bun',
        makeup: 'Natural glow',
        silhouette: 'Tailored monochrome'
      },
      thumbnail: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
      licensingStatus: 'open',
      attributionCount: 247,
      earningsTotal: 12350
    },
    {
      id: 'sn2',
      facePinId: 'fp_002',
      name: 'Urban Streetwear',
      registeredAt: '2024-04-02',
      look: {
        hair: 'Box braids',
        makeup: 'Bold lips',
        silhouette: 'Oversized layers'
      },
      thumbnail: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg',
      licensingStatus: 'open',
      attributionCount: 892,
      earningsTotal: 44600
    },
    {
      id: 'sn3',
      facePinId: 'fp_003',
      name: 'Bohemian Luxe',
      registeredAt: '2024-05-20',
      look: {
        hair: 'Loose waves',
        makeup: 'Bronzed goddess',
        silhouette: 'Flowing fabrics'
      },
      thumbnail: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
      licensingStatus: 'restricted',
      attributionCount: 534,
      earningsTotal: 32040
    }
  ]);

  const [wardrobeItems] = useState<WardrobeItem[]>([
    {
      id: 'w1',
      facePinId: 'fp_001',
      name: 'Tailored Blazer',
      brand: 'Theory',
      category: 'Outerwear',
      color: 'Black',
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
      detectedFrom: 'NYC Street Style POV',
      consentGiven: true,
      wornCount: 23,
      resaleValue: 450,
      fitSuggestions: 12
    },
    {
      id: 'w2',
      facePinId: 'fp_001',
      name: 'Wide-Leg Trousers',
      brand: 'Everlane',
      category: 'Bottoms',
      color: 'Ivory',
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
      detectedFrom: 'Office Look POV',
      consentGiven: true,
      wornCount: 18,
      resaleValue: 120,
      fitSuggestions: 8
    },
    {
      id: 'w3',
      facePinId: 'fp_002',
      name: 'Oversized Hoodie',
      brand: 'Nike',
      category: 'Streetwear',
      color: 'Neon Green',
      image: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg',
      detectedFrom: 'Brooklyn Hangout',
      consentGiven: true,
      wornCount: 42,
      resaleValue: 85,
      fitSuggestions: 25
    }
  ]);

  const [trendSignals] = useState<TrendSignal[]>([
    {
      id: 'ts1',
      location: 'Tokyo, Japan',
      latitude: 35.6762,
      longitude: 139.6503,
      trend: 'Y2K Revival + Tech Fabrics',
      signalStrength: 0.94,
      uniqueFacePins: 1247,
      culturalContext: 'Harajuku street fashion meets function',
      emergingDate: '2024-09-15'
    },
    {
      id: 'ts2',
      location: 'Lagos, Nigeria',
      latitude: 6.5244,
      longitude: 3.3792,
      trend: 'Afrofuturism + Traditional Textiles',
      signalStrength: 0.88,
      uniqueFacePins: 892,
      culturalContext: 'Modern Ankara prints with metallic accents',
      emergingDate: '2024-10-03'
    },
    {
      id: 'ts3',
      location: 'Paris, France',
      latitude: 48.8566,
      longitude: 2.3522,
      trend: 'Quiet Luxury + Sustainable Materials',
      signalStrength: 0.91,
      uniqueFacePins: 1534,
      culturalContext: 'Understated elegance with ethical sourcing',
      emergingDate: '2024-08-22'
    },
    {
      id: 'ts4',
      location: 'Seoul, South Korea',
      latitude: 37.5665,
      longitude: 126.9780,
      trend: 'Gender-Neutral Workwear',
      signalStrength: 0.85,
      uniqueFacePins: 1089,
      culturalContext: 'Professional attire without gender boundaries',
      emergingDate: '2024-09-28'
    }
  ]);

  const getLicensingColor = (status: string) => {
    switch (status) {
      case 'open': return 'text-green-600 bg-green-100';
      case 'restricted': return 'text-yellow-600 bg-yellow-100';
      case 'exclusive': return 'text-blue-600 bg-blue-100';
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
              <Sparkles className="h-7 w-7 text-purple-600 mr-3" />
              Style Intelligence System
            </h2>
            <p className="text-gray-600 mt-1">
              Style Nodes, AI Wardrobe, and global TrendMap with privacy-first telemetry
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm text-gray-600">Style Nodes</div>
              <div className="text-2xl font-bold text-purple-600">{styleNodes.length}</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Global Trends</div>
              <div className="text-2xl font-bold text-blue-600">{trendSignals.length}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('style-nodes')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'style-nodes'
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center">
              <Award className="h-4 w-4 mr-2" />
              Style Node™ IP
            </div>
          </button>
          <button
            onClick={() => setActiveTab('wardrobe-ai')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'wardrobe-ai'
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center">
              <Shirt className="h-4 w-4 mr-2" />
              Wardrobe AI™
            </div>
          </button>
          <button
            onClick={() => setActiveTab('trend-map')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'trend-map'
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              TrendMap™
            </div>
          </button>
        </div>
      </div>

      {/* Style Node Tab */}
      {activeTab === 'style-nodes' && (
        <div className="space-y-4">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-start">
              <Award className="h-5 w-5 text-purple-600 mr-3 mt-0.5" />
              <div>
                <h3 className="font-semibold text-gray-900">Style Node™ IP Protection</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Face Pin locks "who" to "which look" (hair, makeup, silhouette). If a Style Node is registered,
                  Face Pin + Node co-enforce attribution and licensing. You own your signature style.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {styleNodes.map((node) => (
              <div key={node.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-purple-500 transition-colors">
                <div className="relative aspect-[3/4]">
                  <img
                    src={node.thumbnail}
                    alt={node.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-purple-600 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center">
                    <Shield className="h-3 w-3 mr-1" />
                    Registered
                  </div>
                  <div className="absolute top-2 right-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getLicensingColor(node.licensingStatus)}`}>
                      {node.licensingStatus.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{node.name}</h3>

                  {/* Look Details */}
                  <div className="space-y-2 mb-4">
                    <div className="text-sm">
                      <span className="text-gray-600">Hair:</span>
                      <span className="text-gray-900 font-medium ml-2">{node.look.hair}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Makeup:</span>
                      <span className="text-gray-900 font-medium ml-2">{node.look.makeup}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Silhouette:</span>
                      <span className="text-gray-900 font-medium ml-2">{node.look.silhouette}</span>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-2">
                      <div className="text-xs text-gray-600">Attributions</div>
                      <div className="text-lg font-bold text-gray-900">{node.attributionCount}</div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-2">
                      <div className="text-xs text-gray-600">Earnings</div>
                      <div className="text-lg font-bold text-green-600">${node.earningsTotal.toLocaleString()}</div>
                    </div>
                  </div>

                  {/* Face Pin ID */}
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-2 mb-3">
                    <div className="text-xs text-purple-600 mb-1">Face Pin Co-Enforcement</div>
                    <div className="text-xs font-mono text-gray-900">{node.facePinId}</div>
                  </div>

                  <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium text-sm">
                    Manage Node
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Register New Style Node */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Register New Style Node</h3>
                <p className="text-sm text-gray-600">
                  Lock your signature look and enable attribution tracking + licensing
                </p>
              </div>
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium flex items-center">
                <Camera className="h-4 w-4 mr-2" />
                Capture Look
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Wardrobe AI Tab */}
      {activeTab === 'wardrobe-ai' && (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <Shirt className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
              <div>
                <h3 className="font-semibold text-gray-900">Wardrobe AI™ Auto-Parse</h3>
                <p className="text-sm text-gray-600 mt-1">
                  When your Face Pin appears in a fit, items are auto-parsed into your digital closet (with consent).
                  Powers fit suggestions, outfit history, and future resale opportunities.
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <Shirt className="h-5 w-5 text-gray-600" />
                <TrendingUp className="h-4 w-4 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{wardrobeItems.length}</div>
              <div className="text-sm text-gray-600">Items</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <Eye className="h-5 w-5 text-gray-600" />
                <TrendingUp className="h-4 w-4 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">
                {wardrobeItems.reduce((sum, item) => sum + item.wornCount, 0)}
              </div>
              <div className="text-sm text-gray-600">Worn Count</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <Zap className="h-5 w-5 text-gray-600" />
                <TrendingUp className="h-4 w-4 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">
                {wardrobeItems.reduce((sum, item) => sum + item.fitSuggestions, 0)}
              </div>
              <div className="text-sm text-gray-600">Fit Suggestions</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <Package className="h-5 w-5 text-gray-600" />
                <TrendingUp className="h-4 w-4 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">
                ${wardrobeItems.reduce((sum, item) => sum + item.resaleValue, 0)}
              </div>
              <div className="text-sm text-gray-600">Resale Value</div>
            </div>
          </div>

          {/* Wardrobe Items */}
          <div className="grid grid-cols-1 gap-3">
            {wardrobeItems.map((item) => (
              <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.brand} • {item.category}</p>
                      </div>
                      {item.consentGiven && (
                        <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full font-medium flex items-center">
                          <Shield className="h-3 w-3 mr-1" />
                          Consented
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-5 gap-2 text-xs">
                      <div className="bg-gray-50 border border-gray-200 rounded p-2">
                        <div className="text-gray-600">Color</div>
                        <div className="font-semibold text-gray-900">{item.color}</div>
                      </div>
                      <div className="bg-gray-50 border border-gray-200 rounded p-2">
                        <div className="text-gray-600">Detected From</div>
                        <div className="font-semibold text-gray-900 truncate">{item.detectedFrom}</div>
                      </div>
                      <div className="bg-gray-50 border border-gray-200 rounded p-2">
                        <div className="text-gray-600">Worn</div>
                        <div className="font-semibold text-gray-900">{item.wornCount}x</div>
                      </div>
                      <div className="bg-gray-50 border border-gray-200 rounded p-2">
                        <div className="text-gray-600">Resale</div>
                        <div className="font-semibold text-green-600">${item.resaleValue}</div>
                      </div>
                      <div className="bg-gray-50 border border-gray-200 rounded p-2">
                        <div className="text-gray-600">Suggestions</div>
                        <div className="font-semibold text-purple-600">{item.fitSuggestions}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2">
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap">
                      View Fits
                    </button>
                    <button className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap">
                      List for Resale
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TrendMap Tab */}
      {activeTab === 'trend-map' && (
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start">
              <Globe className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
              <div>
                <h3 className="font-semibold text-gray-900">TrendMap™ Geo-Cultural Telemetry</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Faces + looks + places = accurate trend signals. Cities and subcultures get real-time style intelligence
                  without sacrificing personal privacy. Only Face Pin IDs tracked, never identities.
                </p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="relative h-96 bg-gray-100">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">Interactive TrendMap™ Visualization</p>
                  <p className="text-sm text-gray-500 mt-1">Global trend signals plotted by location</p>
                </div>
              </div>

              {/* Signal Markers */}
              {trendSignals.map((signal, idx) => (
                <div
                  key={signal.id}
                  className="absolute bg-blue-600 rounded-full w-4 h-4 animate-pulse cursor-pointer"
                  style={{
                    left: `${20 + idx * 20}%`,
                    top: `${30 + idx * 10}%`
                  }}
                  title={signal.location}
                />
              ))}
            </div>
          </div>

          {/* Trend Signals */}
          <div className="grid grid-cols-1 gap-4">
            {trendSignals.map((signal) => (
              <div key={signal.id} className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <MapPin className="h-6 w-6 text-blue-600 mr-3" />
                    <div>
                      <h3 className="font-bold text-xl text-gray-900">{signal.location}</h3>
                      <p className="text-sm text-gray-600">Emerging since {signal.emergingDate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Signal Strength</div>
                    <div className="text-3xl font-bold text-blue-600">{(signal.signalStrength * 100).toFixed(0)}%</div>
                  </div>
                </div>

                {/* Trend Name */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-blue-600 font-medium mb-1">Trend Signature</div>
                      <div className="text-lg font-bold text-gray-900">{signal.trend}</div>
                    </div>
                    <TrendingUp className="h-8 w-8 text-blue-600" />
                  </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                    <div className="text-xs text-gray-600 mb-1 flex items-center">
                      <Users className="h-3 w-3 mr-1" />
                      Unique Face Pins
                    </div>
                    <div className="text-xl font-bold text-gray-900">{signal.uniqueFacePins.toLocaleString()}</div>
                    <div className="text-xs text-gray-600 mt-1">Privacy-preserved IDs only</div>
                  </div>

                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                    <div className="text-xs text-gray-600 mb-1 flex items-center">
                      <Globe className="h-3 w-3 mr-1" />
                      Cultural Context
                    </div>
                    <div className="text-sm font-semibold text-gray-900">{signal.culturalContext}</div>
                  </div>
                </div>

                {/* Signal Strength Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                    <span>Signal Strength</span>
                    <span>{(signal.signalStrength * 100).toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-600 to-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${signal.signalStrength * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium text-sm">
                    View Trend Details
                  </button>
                  <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 py-2 rounded-lg font-medium text-sm">
                    Export Data
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
