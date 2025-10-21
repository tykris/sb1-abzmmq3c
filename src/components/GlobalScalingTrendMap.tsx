import { useState } from 'react';
import { MapPin, TrendingUp, Globe, Users, Zap, ChevronRight, Eye, Heart, Award } from 'lucide-react';

interface TrendLayer {
  id: string;
  name: string;
  type: 'local' | 'regional' | 'global';
  location: string;
  trends: TrendItem[];
  authenticityScore: number;
  color: string;
}

interface TrendItem {
  id: string;
  title: string;
  creator: string;
  views: number;
  clones: number;
  authenticityScore: number;
  culturalContext: string;
  promoted: boolean;
}

export default function GlobalScalingTrendMap() {
  const [selectedLayer, setSelectedLayer] = useState<'local' | 'regional' | 'global'>('local');
  const [selectedRegion, setSelectedRegion] = useState<string>('lagos');

  const trendLayers: Record<string, TrendLayer> = {
    lagos_local: {
      id: 'lagos_local',
      name: 'Lagos Local',
      type: 'local',
      location: 'Lagos, Nigeria',
      authenticityScore: 94,
      color: 'blue',
      trends: [
        {
          id: 't1',
          title: 'Adire Revival - Traditional Indigo Dyeing',
          creator: 'Nike Davies-Okundaye',
          views: 847000,
          clones: 12400,
          authenticityScore: 98,
          culturalContext: 'Yoruba textile tradition with 500+ year history',
          promoted: true,
        },
        {
          id: 't2',
          title: 'Danfo Bus Fashion - Street Style Evolution',
          creator: '@LagosStreetStyle',
          views: 623000,
          clones: 8700,
          authenticityScore: 92,
          culturalContext: 'Local commuter culture meets contemporary design',
          promoted: false,
        },
        {
          id: 't3',
          title: 'Owambe Party Looks - Aso Ebi Coordination',
          creator: '@OwambeQueens',
          views: 441000,
          clones: 6200,
          authenticityScore: 96,
          culturalContext: 'Nigerian celebration uniform tradition',
          promoted: false,
        },
      ],
    },
    west_africa_regional: {
      id: 'west_africa_regional',
      name: 'West African Culture Zone',
      type: 'regional',
      location: 'West Africa',
      authenticityScore: 89,
      color: 'orange',
      trends: [
        {
          id: 'r1',
          title: 'Pan-African Textile Renaissance',
          creator: 'Multiple Creators',
          views: 3200000,
          clones: 42000,
          authenticityScore: 91,
          culturalContext: 'Cross-cultural textile traditions from Nigeria, Ghana, Senegal',
          promoted: true,
        },
        {
          id: 'r2',
          title: 'Afrobeats Fashion Movement',
          creator: '@AfrobeatStyle',
          views: 2800000,
          clones: 38000,
          authenticityScore: 87,
          culturalContext: 'Music-driven fashion evolution across West Africa',
          promoted: false,
        },
      ],
    },
    global: {
      id: 'global',
      name: 'Global TrendMap',
      type: 'global',
      location: 'Worldwide',
      authenticityScore: 82,
      color: 'purple',
      trends: [
        {
          id: 'g1',
          title: 'Cultural Textile Revival - Global Movement',
          creator: 'Cross-Cultural Collective',
          views: 12400000,
          clones: 187000,
          authenticityScore: 85,
          culturalContext: 'Adire (Nigeria), Batik (Indonesia), Shibori (Japan) converging',
          promoted: true,
        },
      ],
    },
  };

  const getCurrentLayer = () => {
    if (selectedLayer === 'local') return trendLayers.lagos_local;
    if (selectedLayer === 'regional') return trendLayers.west_africa_regional;
    return trendLayers.global;
  };

  const currentLayer = getCurrentLayer();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Global Scaling TrendMap™</h2>
            <p className="text-sm text-gray-600">Multi-layer architecture for cultural authenticity at scale</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg p-6 mb-6">
          <h3 className="font-bold text-lg mb-3">The Challenge: Maintaining Authenticity at Scale</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-medium mb-1">❌ Risk: Cultural Flattening</p>
              <p className="text-red-100 text-xs">Local POVs drowned by global megatrends</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-medium mb-1">❌ Risk: Context Loss</p>
              <p className="text-red-100 text-xs">POVs misinterpreted without cultural background</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-medium mb-1">❌ Risk: Language Barriers</p>
              <p className="text-red-100 text-xs">Non-English POVs under-discovered</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-medium mb-1">❌ Risk: Validation Bottlenecks</p>
              <p className="text-red-100 text-xs">Manual review can't scale to millions</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
          <h3 className="font-bold text-green-900 mb-4">Solution: Multi-Layer TrendMap Architecture</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-blue-900">Layer 1: Local (City/Region)</p>
                <p className="text-sm text-blue-700">POVs trend first inside their local geography → Lagos feeds Lagos</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-orange-900">Layer 2: Regional (Culture Zones)</p>
                <p className="text-sm text-orange-700">Successful POVs elevate to broader zones (West African Streetwear)</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-purple-900">Layer 3: Global</p>
                <p className="text-sm text-purple-700">Only POVs sustaining authenticity + cross-cultural resonance reach global</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 rounded-lg p-4 mb-6">
          <p className="text-sm font-medium text-gray-900 mb-3">Select TrendMap Layer:</p>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setSelectedLayer('local')}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedLayer === 'local'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300 bg-white hover:border-blue-300'
              }`}
            >
              <MapPin className={`w-6 h-6 mx-auto mb-2 ${selectedLayer === 'local' ? 'text-blue-600' : 'text-gray-400'}`} />
              <p className={`font-semibold text-sm ${selectedLayer === 'local' ? 'text-blue-900' : 'text-gray-700'}`}>
                Local
              </p>
              <p className="text-xs text-gray-600 mt-1">City/Region</p>
            </button>

            <button
              onClick={() => setSelectedLayer('regional')}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedLayer === 'regional'
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-gray-300 bg-white hover:border-orange-300'
              }`}
            >
              <Users className={`w-6 h-6 mx-auto mb-2 ${selectedLayer === 'regional' ? 'text-orange-600' : 'text-gray-400'}`} />
              <p className={`font-semibold text-sm ${selectedLayer === 'regional' ? 'text-orange-900' : 'text-gray-700'}`}>
                Regional
              </p>
              <p className="text-xs text-gray-600 mt-1">Culture Zones</p>
            </button>

            <button
              onClick={() => setSelectedLayer('global')}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedLayer === 'global'
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-300 bg-white hover:border-purple-300'
              }`}
            >
              <Globe className={`w-6 h-6 mx-auto mb-2 ${selectedLayer === 'global' ? 'text-purple-600' : 'text-gray-400'}`} />
              <p className={`font-semibold text-sm ${selectedLayer === 'global' ? 'text-purple-900' : 'text-gray-700'}`}>
                Global
              </p>
              <p className="text-xs text-gray-600 mt-1">Worldwide</p>
            </button>
          </div>
        </div>

        <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-gray-900">{currentLayer.name}</h3>
              <p className="text-sm text-gray-600">{currentLayer.location}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-1">Authenticity Score</p>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500"
                    style={{ width: `${currentLayer.authenticityScore}%` }}
                  />
                </div>
                <span className="font-bold text-green-600">{currentLayer.authenticityScore}%</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {currentLayer.trends.map((trend) => (
              <div
                key={trend.id}
                className={`border-2 rounded-lg p-4 ${
                  trend.promoted
                    ? 'border-green-300 bg-green-50'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-bold text-gray-900">{trend.title}</h4>
                      {trend.promoted && (
                        <span className="px-2 py-0.5 bg-green-600 text-white rounded-full text-xs font-medium flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          Promoted
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">by {trend.creator}</p>
                    <p className="text-xs text-gray-700 bg-blue-50 border border-blue-200 rounded p-2">
                      📚 Cultural Context: {trend.culturalContext}
                    </p>
                  </div>
                  <div className="text-right ml-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Award className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-semibold text-green-600">{trend.authenticityScore}%</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 rounded p-2">
                    <div className="flex items-center gap-2 mb-1">
                      <Eye className="w-4 h-4 text-gray-600" />
                      <p className="text-xs text-gray-600">Views</p>
                    </div>
                    <p className="font-bold text-gray-900">{(trend.views / 1000).toFixed(0)}K</p>
                  </div>
                  <div className="bg-gray-50 rounded p-2">
                    <div className="flex items-center gap-2 mb-1">
                      <Heart className="w-4 h-4 text-gray-600" />
                      <p className="text-xs text-gray-600">Clones</p>
                    </div>
                    <p className="font-bold text-gray-900">{(trend.clones / 1000).toFixed(1)}K</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="font-bold text-gray-900 mb-4">Promotion Logic: Local → Regional → Global</h3>
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                1
              </div>
              <p className="font-semibold text-blue-900">Start Local</p>
            </div>
            <p className="text-sm text-blue-700 mb-2">
              All POVs begin in their local TrendMap (Lagos, Tokyo, Paris). Algorithm prioritizes local-first discovery.
            </p>
            <div className="bg-white rounded p-2">
              <p className="text-xs text-blue-800">
                <strong>Threshold:</strong> Must hit 70% authenticity score + 100K local views to be eligible for promotion
              </p>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                2
              </div>
              <p className="font-semibold text-orange-900">Elevate to Regional</p>
            </div>
            <p className="text-sm text-orange-700 mb-2">
              High-performing local POVs promoted to culture zones (West African Streetwear, East Asian Minimalism).
            </p>
            <div className="bg-white rounded p-2">
              <p className="text-xs text-orange-800">
                <strong>Threshold:</strong> Must maintain 80% authenticity + cross-culture resonance + 500K views
              </p>
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                3
              </div>
              <p className="font-semibold text-purple-900">Reach Global</p>
            </div>
            <p className="text-sm text-purple-700 mb-2">
              Only POVs that sustain cultural integrity while resonating globally reach worldwide TrendMap.
            </p>
            <div className="bg-white rounded p-2">
              <p className="text-xs text-purple-800">
                <strong>Threshold:</strong> 85% authenticity + multilingual context + 2M+ views + educational value
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
        <h3 className="font-bold text-lg mb-4">Why This Prevents Cultural Flattening</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🏠 Local-First Discovery</p>
            <p className="text-gray-300 text-xs">
              Lagos users see Lagos trends first. Minority cultures aren't drowned by global mega-trends.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">📊 Authenticity Gating</p>
            <p className="text-gray-300 text-xs">
              POVs must maintain high authenticity scores to move up layers. Cultural dilution = blocked promotion.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🌍 Earned Global Reach</p>
            <p className="text-gray-300 text-xs">
              Global visibility is earned, not automatic. Only culturally-rich POVs cross layers.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">📚 Context Preservation</p>
            <p className="text-gray-300 text-xs">
              Every promoted POV carries cultural context layer, preventing misinterpretation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
