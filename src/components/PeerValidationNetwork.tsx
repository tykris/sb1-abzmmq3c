import { useState } from 'react';
import { Users, Award, TrendingUp, Coins, Shield, Star, CheckCircle, AlertTriangle, ChevronRight } from 'lucide-react';

interface Validator {
  id: string;
  name: string;
  tier: 'peer' | 'trained' | 'ambassador';
  trustScore: number;
  validationsCompleted: number;
  cultureTokensEarned: number;
  specialties: string[];
}

interface ValidationPyramid {
  tier: string;
  validators: number;
  capacity: number;
  avgTrustScore: number;
  color: string;
}

export default function PeerValidationNetwork() {
  const [selectedTier, setSelectedTier] = useState<'peer' | 'trained' | 'ambassador'>('peer');

  const validationPyramid: ValidationPyramid[] = [
    {
      tier: 'Ambassadors',
      validators: 2400,
      capacity: 120000,
      avgTrustScore: 95,
      color: 'red',
    },
    {
      tier: 'Trained Peers',
      validators: 48000,
      capacity: 480000,
      avgTrustScore: 85,
      color: 'orange',
    },
    {
      tier: 'Community Peers',
      validators: 600000,
      capacity: 1800000,
      avgTrustScore: 72,
      color: 'blue',
    },
  ];

  const validators: Record<string, Validator[]> = {
    peer: [
      {
        id: 'p1',
        name: 'Chika O.',
        tier: 'peer',
        trustScore: 68,
        validationsCompleted: 47,
        cultureTokensEarned: 235,
        specialties: ['Nigerian Fashion', 'Yoruba Culture'],
      },
      {
        id: 'p2',
        name: 'Kenji T.',
        tier: 'peer',
        trustScore: 71,
        validationsCompleted: 63,
        cultureTokensEarned: 315,
        specialties: ['Japanese Traditions', 'Tea Culture'],
      },
    ],
    trained: [
      {
        id: 't1',
        name: 'Amara N.',
        tier: 'trained',
        trustScore: 87,
        validationsCompleted: 342,
        cultureTokensEarned: 2140,
        specialties: ['West African Textiles', 'Fashion History'],
      },
      {
        id: 't2',
        name: 'Hassan M.',
        tier: 'trained',
        trustScore: 82,
        validationsCompleted: 289,
        cultureTokensEarned: 1805,
        specialties: ['Islamic Architecture', 'Middle Eastern Culture'],
      },
    ],
    ambassador: [
      {
        id: 'a1',
        name: 'Nike Davies-Okundaye',
        tier: 'ambassador',
        trustScore: 98,
        validationsCompleted: 847,
        cultureTokensEarned: 8470,
        specialties: ['Adire Mastery', 'Yoruba Textiles', 'Cultural Education'],
      },
      {
        id: 'a2',
        name: 'Dr. Yuki Tanaka',
        tier: 'ambassador',
        trustScore: 96,
        validationsCompleted: 723,
        cultureTokensEarned: 7230,
        specialties: ['Japanese Traditions', 'Tea Ceremony', 'Kimono History'],
      },
    ],
  };

  const currentValidators = validators[selectedTier];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Scaled Validation Network</h2>
            <p className="text-sm text-gray-600">Peer-to-ambassador validation pyramid with Culture Tokens™</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg p-6 mb-6">
          <h3 className="font-bold text-lg mb-3">Validation Pyramid Architecture</h3>
          <p className="text-green-100 text-sm mb-4">
            Creates tiered validation instead of bottlenecking at ambassadors. Millions of users act as first-line validators.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-2xl font-bold mb-1">600K</p>
              <p className="text-xs text-green-100">Community peer validators</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-2xl font-bold mb-1">48K</p>
              <p className="text-xs text-green-100">Trained peer validators</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-2xl font-bold mb-1">2.4K</p>
              <p className="text-xs text-green-100">Ambassador experts</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-4 text-center">Validation Pyramid</h3>
          <div className="space-y-2">
            {validationPyramid.map((level, index) => {
              const widthPercentage = 100 - (index * 25);
              return (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className={`bg-${level.color}-500 text-white rounded-lg p-4 transition-all hover:scale-105`}
                    style={{ width: `${widthPercentage}%` }}
                  >
                    <div className="text-center">
                      <p className="font-bold text-lg mb-1">{level.tier}</p>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <p className="opacity-90">Validators</p>
                          <p className="font-bold">{(level.validators / 1000).toFixed(level.validators >= 10000 ? 0 : 1)}K</p>
                        </div>
                        <div>
                          <p className="opacity-90">Capacity/Day</p>
                          <p className="font-bold">{(level.capacity / 1000).toFixed(0)}K</p>
                        </div>
                        <div>
                          <p className="opacity-90">Trust Score</p>
                          <p className="font-bold">{level.avgTrustScore}%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {index < validationPyramid.length - 1 && (
                    <ChevronRight className="w-6 h-6 text-gray-400 my-1 rotate-90" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <button
            onClick={() => setSelectedTier('peer')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedTier === 'peer'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 bg-white hover:border-blue-300'
            }`}
          >
            <Users className={`w-6 h-6 mx-auto mb-2 ${selectedTier === 'peer' ? 'text-blue-600' : 'text-gray-400'}`} />
            <p className={`font-semibold text-sm ${selectedTier === 'peer' ? 'text-blue-900' : 'text-gray-700'}`}>
              Community Peers
            </p>
            <p className="text-xs text-gray-600 mt-1">600K validators</p>
          </button>

          <button
            onClick={() => setSelectedTier('trained')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedTier === 'trained'
                ? 'border-orange-500 bg-orange-50'
                : 'border-gray-300 bg-white hover:border-orange-300'
            }`}
          >
            <Star className={`w-6 h-6 mx-auto mb-2 ${selectedTier === 'trained' ? 'text-orange-600' : 'text-gray-400'}`} />
            <p className={`font-semibold text-sm ${selectedTier === 'trained' ? 'text-orange-900' : 'text-gray-700'}`}>
              Trained Peers
            </p>
            <p className="text-xs text-gray-600 mt-1">48K validators</p>
          </button>

          <button
            onClick={() => setSelectedTier('ambassador')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedTier === 'ambassador'
                ? 'border-red-500 bg-red-50'
                : 'border-gray-300 bg-white hover:border-red-300'
            }`}
          >
            <Award className={`w-6 h-6 mx-auto mb-2 ${selectedTier === 'ambassador' ? 'text-red-600' : 'text-gray-400'}`} />
            <p className={`font-semibold text-sm ${selectedTier === 'ambassador' ? 'text-red-900' : 'text-gray-700'}`}>
              Ambassadors
            </p>
            <p className="text-xs text-gray-600 mt-1">2.4K validators</p>
          </button>
        </div>

        <div className="space-y-4">
          {currentValidators.map((validator) => (
            <div key={validator.id} className="bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    validator.tier === 'ambassador' ? 'bg-red-500' :
                    validator.tier === 'trained' ? 'bg-orange-500' :
                    'bg-blue-500'
                  }`}>
                    {validator.tier === 'ambassador' && <Award className="w-6 h-6 text-white" />}
                    {validator.tier === 'trained' && <Star className="w-6 h-6 text-white" />}
                    {validator.tier === 'peer' && <Users className="w-6 h-6 text-white" />}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{validator.name}</p>
                    <p className="text-xs text-gray-600 capitalize">{validator.tier} Validator</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-1">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-bold text-green-600">Trust: {validator.trustScore}%</span>
                  </div>
                  <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500"
                      style={{ width: `${validator.trustScore}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-3">
                <div className="bg-blue-50 rounded p-2">
                  <p className="text-xs text-blue-600 mb-1">Validations</p>
                  <p className="font-bold text-blue-900">{validator.validationsCompleted}</p>
                </div>
                <div className="bg-green-50 rounded p-2">
                  <div className="flex items-center gap-1 mb-1">
                    <Coins className="w-3 h-3 text-green-600" />
                    <p className="text-xs text-green-600">Culture Tokens™</p>
                  </div>
                  <p className="font-bold text-green-900">{validator.cultureTokensEarned}</p>
                </div>
                <div className="bg-purple-50 rounded p-2">
                  <p className="text-xs text-purple-600 mb-1">Specialties</p>
                  <p className="font-bold text-purple-900">{validator.specialties.length}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded p-2">
                <p className="text-xs font-semibold text-gray-900 mb-2">Areas of Expertise:</p>
                <div className="flex flex-wrap gap-1">
                  {validator.specialties.map((specialty, i) => (
                    <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-bold text-gray-900 mb-4">Confidence Banding System</h3>
          <p className="text-sm text-gray-700 mb-4">
            Trust scores determine auto-escalation. High-credibility peers can approve POVs without ambassador review.
          </p>
          <div className="space-y-3">
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-green-900">High Trust (85-100%)</p>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-xs text-green-700">
                Can approve POVs independently. Decisions trusted without escalation.
              </p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-yellow-900">Medium Trust (70-84%)</p>
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
              </div>
              <p className="text-xs text-yellow-700">
                Requires 3+ validators to agree. Escalates to trained peer if conflict.
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-red-900">Building Trust (&lt;70%)</p>
                <Users className="w-5 h-5 text-red-600" />
              </div>
              <p className="text-xs text-red-700">
                Limited validation power. Reviews co-signed by trained peer.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-bold text-gray-900 mb-4">Culture Tokens™ Incentives</h3>
          <p className="text-sm text-gray-700 mb-4">
            Validators earn tokens for accurate reviews. Tokens unlock rewards, status, and revenue share.
          </p>
          <div className="space-y-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Coins className="w-5 h-5 text-blue-600" />
                <p className="font-semibold text-blue-900">Earning Tokens</p>
              </div>
              <ul className="text-xs text-blue-700 space-y-1">
                <li>• 5 tokens per validated POV</li>
                <li>• 10 tokens if validation matches consensus</li>
                <li>• 25 tokens for detailed cultural notes</li>
                <li>• 50 tokens for catching misinformation</li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-green-600" />
                <p className="font-semibold text-green-900">Token Benefits</p>
              </div>
              <ul className="text-xs text-green-700 space-y-1">
                <li>• 500 tokens: Trained Peer status</li>
                <li>• 2,500 tokens: Ambassador nomination</li>
                <li>• 5,000 tokens: Revenue share eligibility</li>
                <li>• 10,000 tokens: Council voting rights</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-bold text-gray-900 mb-4">Ambassador Training Program</h3>
        <p className="text-sm text-gray-700 mb-4">
          Ambassadors train peer validators inside Cliques+ to lighten load and scale expertise.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="font-bold">1</span>
              </div>
              <p className="font-semibold">Recruitment</p>
            </div>
            <p className="text-xs text-blue-100">
              Ambassadors identify high-performing peers (70%+ trust) and invite to training cohorts.
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="font-bold">2</span>
              </div>
              <p className="font-semibold">Training Modules</p>
            </div>
            <p className="text-xs text-orange-100">
              4-week program covering cultural sensitivity, attribution standards, escalation protocols.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="font-bold">3</span>
              </div>
              <p className="font-semibold">Graduation</p>
            </div>
            <p className="text-xs text-green-100">
              Pass certification test (80%+) to become Trained Peer. Earn bonus tokens and increased validation capacity.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
        <h3 className="font-bold text-lg mb-4">Why Peer Validation Scales</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🌍 Distributed Globally</p>
            <p className="text-gray-300 text-xs">
              600K validators across every culture zone. Local validators review local content.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">⚡ Instant Capacity</p>
            <p className="text-gray-300 text-xs">
              Peers handle 1.8M POVs/day. Bottleneck eliminated through massive parallelization.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🎯 Quality Through Volume</p>
            <p className="text-gray-300 text-xs">
              Multiple validators review each POV. Consensus-based decisions reduce individual bias.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">💰 Self-Sustaining</p>
            <p className="text-gray-300 text-xs">
              Culture Tokens™ + revenue share make validation economically rewarding for participants.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
