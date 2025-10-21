import { useState } from 'react';
import { Play, Coffee, Scan, AlertTriangle, Users, Award, Globe, Eye, DollarSign, Database, CheckCircle, XCircle, ArrowDown, TrendingUp, Sparkles } from 'lucide-react';

interface Phase {
  id: number;
  title: string;
  status: 'pending' | 'active' | 'completed';
}

export default function McDonaldsJapanScenarioNew() {
  const [currentPhase, setCurrentPhase] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  const phases: Phase[] = [
    { id: 1, title: 'Local Origin - Tokyo', status: currentPhase >= 1 ? 'completed' : 'pending' },
    { id: 2, title: 'Cultural Validation', status: currentPhase >= 2 ? 'completed' : currentPhase === 2 ? 'active' : 'pending' },
    { id: 3, title: 'Regional → Global', status: currentPhase >= 3 ? 'completed' : currentPhase === 3 ? 'active' : 'pending' },
    { id: 4, title: 'Brand Integration', status: currentPhase >= 4 ? 'completed' : currentPhase === 4 ? 'active' : 'pending' },
    { id: 5, title: 'Monetization & LOOP™', status: currentPhase >= 5 ? 'completed' : currentPhase === 5 ? 'active' : 'pending' },
  ];

  const playScenario = () => {
    setIsPlaying(true);
    let phase = 1;
    const interval = setInterval(() => {
      phase++;
      setCurrentPhase(phase);
      if (phase >= 5) {
        clearInterval(interval);
        setIsPlaying(false);
      }
    }, 2500);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-yellow-500 rounded-full flex items-center justify-center">
              <Coffee className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Food & Dining: McDonald's in Japan</h2>
              <p className="text-sm text-gray-600">Matcha Burger - Cultural Sensitivity Flow</p>
            </div>
          </div>
          <button
            onClick={playScenario}
            disabled={isPlaying}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold ${
              isPlaying
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-red-600 to-yellow-600 text-white hover:from-red-700 hover:to-yellow-700'
            }`}
          >
            <Play className="w-5 h-5" />
            {isPlaying ? 'Playing...' : 'Play Scenario'}
          </button>
        </div>

        <div className="grid grid-cols-5 gap-3 mb-6">
          {phases.map((phase) => (
            <div key={phase.id} className="text-center">
              <div
                className={`w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center font-bold text-sm ${
                  phase.status === 'completed'
                    ? 'bg-green-500 text-white'
                    : phase.status === 'active'
                    ? 'bg-yellow-500 text-white animate-pulse'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {phase.status === 'completed' ? <CheckCircle className="w-5 h-5" /> : phase.id}
              </div>
              <p className={`text-xs ${phase.status === 'pending' ? 'text-gray-500' : 'text-gray-900 font-medium'}`}>
                {phase.title}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {currentPhase >= 1 && <Phase1Content />}
          {currentPhase >= 2 && <Phase2Content />}
          {currentPhase >= 3 && <Phase3Content />}
          {currentPhase >= 4 && <Phase4Content />}
          {currentPhase >= 5 && <Phase5Content />}
        </div>

        {currentPhase >= 5 && <ResultSummary />}
      </div>
    </div>
  );
}

function Phase1Content() {
  return (
    <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
          <Coffee className="w-5 h-5 text-white" />
        </div>
        <h3 className="font-bold text-gray-900">Phase 1: Local Origin - Tokyo</h3>
      </div>

      <div className="space-y-3">
        <div className="bg-white rounded-lg p-4">
          <p className="text-sm font-semibold text-gray-900 mb-2">POV Posted:</p>
          <div className="bg-gradient-to-r from-red-100 to-yellow-100 border border-yellow-300 rounded-lg p-3 mb-3">
            <p className="text-sm font-bold text-gray-900 mb-1">"POV: Trying McDonald's Matcha Burger in Tokyo"</p>
            <p className="text-xs text-gray-600">
              45-second video of creator biting into green-colored burger with matcha-infused bun
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-blue-50 rounded p-2 text-center">
              <p className="text-xs text-gray-600">Location</p>
              <p className="text-sm font-bold text-gray-900">Shibuya, Tokyo</p>
            </div>
            <div className="bg-blue-50 rounded p-2 text-center">
              <p className="text-xs text-gray-600">Product</p>
              <p className="text-sm font-bold text-gray-900">Matcha Burger</p>
            </div>
            <div className="bg-blue-50 rounded p-2 text-center">
              <p className="text-xs text-gray-600">Initial Views</p>
              <p className="text-sm font-bold text-blue-900">2.4K</p>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Scan className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-yellow-900 mb-2">⚠️ AI Detects Cultural Overlap</p>
              <div className="bg-white rounded p-3 mb-2">
                <p className="text-xs text-gray-700 mb-2">
                  <span className="font-semibold">Cultural Context AI™ Analysis:</span>
                </p>
                <div className="space-y-1">
                  <p className="text-xs text-gray-700">• Keyword: "Matcha" detected</p>
                  <p className="text-xs text-gray-700">• Cultural Context: Japanese tea ceremony traditions</p>
                  <p className="text-xs text-gray-700">• Sensitivity Level: HIGH (sacred cultural practice)</p>
                  <p className="text-xs text-gray-700">• Tone Risk: Possible trivialization detected</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-yellow-100 rounded p-2">
                <AlertTriangle className="w-4 h-4 text-yellow-800" />
                <p className="text-xs font-semibold text-yellow-900">Attribution + Cultural Review Required</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Phase2Content() {
  return (
    <div className="bg-orange-50 border-2 border-orange-300 rounded-lg p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
          <Users className="w-5 h-5 text-white" />
        </div>
        <h3 className="font-bold text-gray-900">Phase 2: Cultural Validation</h3>
      </div>

      <div className="space-y-3">
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-5 h-5 text-orange-600" />
            <p className="text-sm font-semibold text-gray-900">Tokyo Foodies Clique+ Review</p>
          </div>

          <div className="bg-red-50 border-2 border-red-300 rounded-lg p-3 mb-3">
            <div className="flex items-start gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <div>
                <p className="font-semibold text-red-900 mb-1">Tone Risk Flagged</p>
                <p className="text-xs text-red-800 mb-2">
                  Community validators concerned about potential disrespect to tea ceremony traditions
                </p>
              </div>
            </div>

            <div className="bg-white rounded p-3">
              <p className="text-xs font-semibold text-gray-900 mb-2">Validator Feedback (27 reviews):</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-700">
                    "Using matcha in fast food trivializes 500+ year tea ceremony tradition" - @TokyoTraditions
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-700">
                    "Need to frame as modern fusion, not casual appropriation" - @MatsuriMaven
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-700">
                    "If repositioned as appreciation of matcha innovation, could work" - @TokyoFoodie
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-100 border border-blue-300 rounded p-3">
            <p className="text-xs font-semibold text-blue-900 mb-2">Recommended Reframe:</p>
            <p className="text-xs text-blue-800 italic">
              "Don't trivialize tea ceremony, frame as fusion." → Change caption to emphasize modern culinary innovation while respecting traditional matcha heritage.
            </p>
          </div>
        </div>

        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-5 h-5 text-green-600" />
            <p className="text-sm font-semibold text-gray-900">Ambassador Review</p>
          </div>

          <div className="space-y-2">
            <div className="bg-white rounded p-3">
              <p className="text-xs text-gray-700 mb-2">
                <span className="font-semibold">Cultural Ambassador:</span> Dr. Yuki Tanaka (Japanese Culinary Heritage Expert)
              </p>
              <p className="text-xs text-gray-700 mb-3">
                Reviewed revised caption emphasizing "Matcha-Inspired Fusion" rather than direct tea ceremony connection.
              </p>
              <div className="bg-green-100 rounded p-2">
                <p className="text-xs font-semibold text-green-900">✅ Approved After Repositioning</p>
                <p className="text-xs text-green-800 mt-1">
                  "Revised framing respects tradition while celebrating modern fusion cuisine. This shows appreciation, not appropriation."
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between bg-gradient-to-r from-green-100 to-blue-100 rounded-lg p-3">
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-green-600" />
                <p className="font-bold text-gray-900">Badge Earned:</p>
              </div>
              <span className="px-3 py-1 bg-green-600 text-white text-sm font-bold rounded-full">
                Community Validated
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Phase3Content() {
  return (
    <div className="bg-purple-50 border-2 border-purple-300 rounded-lg p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
          <Globe className="w-5 h-5 text-white" />
        </div>
        <h3 className="font-bold text-gray-900">Phase 3: Regional → Global Distribution</h3>
      </div>

      <div className="space-y-3">
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <p className="text-sm font-semibold text-gray-900">POV Spreads Across Japan</p>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-3">
            <div className="bg-purple-50 rounded p-2 text-center">
              <p className="text-xs text-gray-600">Tokyo Views</p>
              <p className="text-sm font-bold text-purple-900">124K</p>
            </div>
            <div className="bg-purple-50 rounded p-2 text-center">
              <p className="text-xs text-gray-600">Osaka Clones</p>
              <p className="text-sm font-bold text-purple-900">3.2K</p>
            </div>
            <div className="bg-purple-50 rounded p-2 text-center">
              <p className="text-xs text-gray-600">Kyoto Clones</p>
              <p className="text-sm font-bold text-purple-900">1.8K</p>
            </div>
          </div>

          <div className="bg-blue-100 border border-blue-300 rounded p-3">
            <p className="text-xs font-semibold text-blue-900 mb-2">TrendMap Elevation:</p>
            <p className="text-xs text-blue-800">
              Local (Tokyo) → Regional (All Japan) → **East Asia Feeds** (Korea, Taiwan, China)
            </p>
          </div>
        </div>

        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Eye className="w-5 h-5 text-green-600" />
            <p className="text-sm font-semibold text-gray-900">Global Layer Adds Cultural Overlays</p>
          </div>

          <div className="space-y-2">
            <div className="bg-white rounded p-3">
              <p className="text-xs font-semibold text-gray-900 mb-2">Contextual AI™ Adds Education:</p>
              <div className="bg-gradient-to-r from-green-100 to-blue-100 border border-green-300 rounded p-3">
                <p className="text-xs text-green-900 italic mb-2">
                  "Fusion inspired by matcha traditions, not formal tea ceremony."
                </p>
                <p className="text-xs text-gray-700">
                  Automatically appended to all global distributions to preserve cultural context
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white rounded p-2">
                <p className="text-xs text-gray-600 mb-1">Korea Feed</p>
                <p className="text-xs font-medium text-gray-900">Auto-translated + context</p>
              </div>
              <div className="bg-white rounded p-2">
                <p className="text-xs text-gray-600 mb-1">Taiwan Feed</p>
                <p className="text-xs font-medium text-gray-900">Auto-translated + context</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Phase4Content() {
  return (
    <div className="bg-red-50 border-2 border-red-300 rounded-lg p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
          <Award className="w-5 h-5 text-white" />
        </div>
        <h3 className="font-bold text-gray-900">Phase 4: Brand Integration - McDonald's Campaign</h3>
      </div>

      <div className="space-y-3">
        <div className="bg-white rounded-lg p-4">
          <p className="text-sm font-semibold text-gray-900 mb-3">McDonald's Global Campaign Seeded</p>

          <div className="bg-yellow-50 border border-yellow-300 rounded p-3 mb-3">
            <p className="text-xs font-semibold text-yellow-900 mb-2">System Enforces Localization:</p>
            <p className="text-xs text-yellow-800">
              Before global rollout, AI requires region-specific variants with proper cultural framing
            </p>
          </div>

          <div className="space-y-2">
            <div className="bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-300 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-gray-900">Europe Variant</p>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <p className="text-xs text-gray-700 italic mb-1">
                "McDonald's Japan-inspired matcha fusion burger - celebrating modern culinary innovation"
              </p>
              <p className="text-xs text-gray-600">
                Context emphasizes inspiration, not authenticity. Translated to German, French, Spanish.
              </p>
            </div>

            <div className="bg-gradient-to-r from-green-100 to-yellow-100 border border-green-300 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-gray-900">US Variant</p>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <p className="text-xs text-gray-700 italic mb-1">
                "Taste Tokyo's matcha innovation - a modern twist on traditional flavors"
              </p>
              <p className="text-xs text-gray-600">
                Educational overlay: "Tap to learn about matcha's cultural significance in Japan"
              </p>
            </div>

            <div className="bg-gradient-to-r from-red-100 to-orange-100 border border-red-300 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-gray-900">East Asia Variant</p>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <p className="text-xs text-gray-700 italic mb-1">
                Original Japanese caption preserved with regional translations + cultural ambassador endorsement badge
              </p>
              <p className="text-xs text-gray-600">
                Korea, Taiwan, China variants maintain full context and attribution
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between bg-green-50 border border-green-300 rounded-lg p-3">
          <p className="text-sm font-semibold text-green-900">All Variants Approved</p>
          <span className="px-3 py-1 bg-green-600 text-white text-xs font-bold rounded-full">
            Culturally Endorsed
          </span>
        </div>
      </div>
    </div>
  );
}

function Phase5Content() {
  return (
    <div className="bg-green-50 border-2 border-green-300 rounded-lg p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
          <DollarSign className="w-5 h-5 text-white" />
        </div>
        <h3 className="font-bold text-gray-900">Phase 5: Monetization & LOOP™ Memory</h3>
      </div>

      <div className="space-y-3">
        <div className="bg-white rounded-lg p-4">
          <p className="text-sm font-semibold text-gray-900 mb-3">Campaign Performance</p>

          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-green-50 rounded p-3 text-center">
              <DollarSign className="w-6 h-6 text-green-600 mx-auto mb-1" />
              <p className="text-xs text-gray-600">Product Sales</p>
              <p className="text-lg font-bold text-green-900">1.2M+</p>
            </div>
            <div className="bg-blue-50 rounded p-3 text-center">
              <TrendingUp className="w-6 h-6 text-blue-600 mx-auto mb-1" />
              <p className="text-xs text-gray-600">Global Views</p>
              <p className="text-lg font-bold text-blue-900">8.7M</p>
            </div>
            <div className="bg-purple-50 rounded p-3 text-center">
              <Sparkles className="w-6 h-6 text-purple-600 mx-auto mb-1" />
              <p className="text-xs text-gray-600">Authenticity Score</p>
              <p className="text-lg font-bold text-purple-900">91%</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-100 to-orange-100 border border-yellow-300 rounded-lg p-4">
            <p className="text-sm font-semibold text-gray-900 mb-3">Culture Tokens™ Distribution</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-white rounded p-2">
                <span className="text-xs text-gray-700">Tokyo Foodies Clique+ (27 validators)</span>
                <span className="text-xs font-bold text-yellow-900">2,700 tokens</span>
              </div>
              <div className="flex items-center justify-between bg-white rounded p-2">
                <span className="text-xs text-gray-700">Dr. Yuki Tanaka (Ambassador)</span>
                <span className="text-xs font-bold text-yellow-900">1,500 tokens</span>
              </div>
              <div className="flex items-center justify-between bg-white rounded p-2">
                <span className="text-xs text-gray-700">Regional validators (East Asia)</span>
                <span className="text-xs font-bold text-yellow-900">1,200 tokens</span>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              Tokens redeemable for platform benefits, priority validation roles, and cultural education courses
            </p>
          </div>
        </div>

        <div className="bg-purple-50 border-2 border-purple-300 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Database className="w-5 h-5 text-purple-600" />
            <p className="text-sm font-semibold text-gray-900">LOOP™ Memory Anchoring</p>
          </div>

          <div className="bg-white rounded p-3">
            <p className="text-xs font-medium text-gray-900 mb-2">Archive ID: LOOP-2025-842</p>
            <p className="text-xs text-gray-600 mb-3">
              Complete journey preserved: Original POV → Tone risk flag → Community reframe → Ambassador approval → Global rollout with localized variants
            </p>

            <div className="bg-blue-50 rounded p-3 mb-2">
              <p className="text-xs font-semibold text-blue-900 mb-1">Future Use Case:</p>
              <p className="text-xs text-blue-800">
                McDonald's references this campaign in cultural marketing case studies. Educational institutions license POV lineage for teaching respectful fusion cuisine marketing.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <p className="text-xs font-medium text-green-800">
                POV lineage preserved permanently with all validation records
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultSummary() {
  return (
    <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl p-6 mt-6">
      <div className="flex items-center gap-3 mb-4">
        <CheckCircle className="w-8 h-8" />
        <h3 className="font-bold text-xl">Result: McDonald's Avoids Backlash</h3>
      </div>

      <div className="space-y-3">
        <div className="bg-white/20 rounded-lg p-4">
          <p className="font-semibold mb-2">✅ Positioned as Fusion Appreciation, Not Appropriation</p>
          <p className="text-sm text-green-100">
            Community validation ensured respectful framing. Campaign emphasized modern culinary innovation while honoring traditional matcha heritage.
          </p>
        </div>

        <div className="bg-white/20 rounded-lg p-4">
          <p className="font-semibold mb-2">✅ Cultural Context Preserved Globally</p>
          <p className="text-sm text-green-100">
            Every market received localized variants with educational overlays. 91% authenticity score maintained across all regions.
          </p>
        </div>

        <div className="bg-white/20 rounded-lg p-4">
          <p className="font-semibold mb-2">✅ Community Rewarded for Gatekeeping</p>
          <p className="text-sm text-green-100">
            Tokyo Clique+ validators earned Culture Tokens for preventing tone-deaf rollout. Their feedback transformed potential controversy into respectful celebration.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-white/30 rounded-lg p-3 text-center">
            <p className="font-bold text-2xl mb-1">0</p>
            <p className="text-xs text-green-100">Cultural Backlash Incidents</p>
          </div>
          <div className="bg-white/30 rounded-lg p-3 text-center">
            <p className="font-bold text-2xl mb-1">1.2M+</p>
            <p className="text-xs text-green-100">Products Sold</p>
          </div>
          <div className="bg-white/30 rounded-lg p-3 text-center">
            <p className="font-bold text-2xl mb-1">91%</p>
            <p className="text-xs text-green-100">Authenticity Score</p>
          </div>
        </div>
      </div>
    </div>
  );
}
