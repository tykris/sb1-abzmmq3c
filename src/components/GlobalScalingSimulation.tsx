import { useState } from 'react';
import { Play, MapPin, Users, TrendingUp, Globe, Award, Database, DollarSign, CheckCircle, ArrowRight, ChevronRight } from 'lucide-react';
import { Phase4Content, Phase5Content, Phase6Content, Phase7Content } from './GlobalScalingSimulationPhases';

interface SimulationPhase {
  id: number;
  name: string;
  status: 'completed' | 'active' | 'pending';
  timestamp: string;
  details: string;
}

export default function GlobalScalingSimulation() {
  const [currentPhase, setCurrentPhase] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  const phases: SimulationPhase[] = [
    {
      id: 1,
      name: 'Local Origin - Lagos',
      status: currentPhase >= 1 ? 'completed' : 'pending',
      timestamp: '2025-06-15 09:30 AM',
      details: 'Maya creates POV with wardrobe AI and attribution',
    },
    {
      id: 2,
      name: 'Local Validation',
      status: currentPhase >= 2 ? 'completed' : currentPhase === 2 ? 'active' : 'pending',
      timestamp: '2025-06-15 02:45 PM',
      details: 'Lagos Clique+ validators review and endorse',
    },
    {
      id: 3,
      name: 'Regional Lift - West Africa',
      status: currentPhase >= 3 ? 'completed' : currentPhase === 3 ? 'active' : 'pending',
      timestamp: '2025-06-17 11:20 AM',
      details: 'POV trends across West Africa, clone tree branches',
    },
    {
      id: 4,
      name: 'Global Visibility - Paris/NYC',
      status: currentPhase >= 4 ? 'completed' : currentPhase === 4 ? 'active' : 'pending',
      timestamp: '2025-06-19 08:15 AM',
      details: 'Taste AI detects global resonance, diaspora adoption',
    },
    {
      id: 5,
      name: 'Brand Integration - Nike',
      status: currentPhase >= 5 ? 'completed' : currentPhase === 5 ? 'active' : 'pending',
      timestamp: '2025-06-20 03:00 PM',
      details: 'Nike partnership with quality control enforcement',
    },
    {
      id: 6,
      name: 'Monetization & Royalty Routing',
      status: currentPhase >= 6 ? 'completed' : currentPhase === 6 ? 'active' : 'pending',
      timestamp: '2025-06-25 10:00 AM',
      details: 'Clone Commerce revenue distributed to all stakeholders',
    },
    {
      id: 7,
      name: 'LOOP™ Memory Archive',
      status: currentPhase >= 7 ? 'completed' : currentPhase === 7 ? 'active' : 'pending',
      timestamp: '2025-06-25 10:05 AM',
      details: 'Full journey archived with attribution preserved',
    },
  ];

  const playSimulation = () => {
    setIsPlaying(true);
    let phase = 1;
    const interval = setInterval(() => {
      phase++;
      setCurrentPhase(phase);
      if (phase >= 7) {
        clearInterval(interval);
        setIsPlaying(false);
      }
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
              <Play className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Global Scaling Simulation</h2>
              <p className="text-sm text-gray-600">Nigerian Streetwear POV: Local → Regional → Global</p>
            </div>
          </div>
          <button
            onClick={playSimulation}
            disabled={isPlaying}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold ${
              isPlaying
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-orange-600 to-red-600 text-white hover:from-orange-700 hover:to-red-700'
            }`}
          >
            <Play className="w-5 h-5" />
            {isPlaying ? 'Playing...' : 'Run Simulation'}
          </button>
        </div>

        <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg p-6 mb-6">
          <h3 className="font-bold text-lg mb-3">Test Case: Nigerian Streetwear POV</h3>
          <p className="text-orange-100 text-sm mb-4">
            Watch how a single cultural POV scales from Lagos to global markets while maintaining authenticity, attribution, and community benefit.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-semibold mb-1">Creator</p>
              <p className="text-xs text-orange-100">Maya, 22, Lagos-based fashion creator</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-semibold mb-1">Content</p>
              <p className="text-xs text-orange-100">Getting ready for Lagos Streetwear Festival</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-semibold mb-1">Journey</p>
              <p className="text-xs text-orange-100">6 phases from local to global archive</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {phases.map((phase, index) => (
            <div key={phase.id}>
              <div
                className={`border-2 rounded-lg p-6 transition-all ${
                  phase.status === 'completed'
                    ? 'border-green-300 bg-green-50'
                    : phase.status === 'active'
                    ? 'border-orange-300 bg-orange-50 animate-pulse'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                        phase.status === 'completed'
                          ? 'bg-green-500'
                          : phase.status === 'active'
                          ? 'bg-orange-500'
                          : 'bg-gray-400'
                      }`}
                    >
                      {phase.status === 'completed' ? <CheckCircle className="w-6 h-6" /> : phase.id}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{phase.name}</h3>
                      <p className="text-sm text-gray-600">{phase.details}</p>
                    </div>
                  </div>
                  {phase.status === 'completed' && (
                    <div className="text-xs text-gray-500">{phase.timestamp}</div>
                  )}
                </div>

                {phase.status !== 'pending' && (
                  <div className="mt-4">
                    {phase.id === 1 && <Phase1Content />}
                    {phase.id === 2 && <Phase2Content />}
                    {phase.id === 3 && <Phase3Content />}
                    {phase.id === 4 && <Phase4Content />}
                    {phase.id === 5 && <Phase5Content />}
                    {phase.id === 6 && <Phase6Content />}
                    {phase.id === 7 && <Phase7Content />}
                  </div>
                )}
              </div>

              {index < phases.length - 1 && (
                <div className="flex justify-center py-2">
                  <ChevronRight className="w-6 h-6 text-gray-400 rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <RevenueDistributionSummary />
      <SimulationInsights />
    </div>
  );
}

function Phase1Content() {
  return (
    <div className="bg-white border border-green-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-2 mb-3">
        <MapPin className="w-5 h-5 text-blue-600" />
        <h4 className="font-semibold text-gray-900">Phase 1: Local Origin - Lagos</h4>
      </div>

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 mt-0.5">
            1
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Maya films POV</p>
            <p className="text-xs text-gray-600">"Getting ready for Lagos Streetwear Festival" - 45 second video</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 mt-0.5">
            2
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Wardrobe AI™ tags outfit</p>
            <div className="mt-1 flex flex-wrap gap-1">
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs">Orange Theory Jacket</span>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs">Lagos-based designer</span>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs">Adire-inspired print</span>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 mt-0.5">
            3
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">AI prompts attribution</p>
            <div className="mt-1 bg-blue-50 border border-blue-200 rounded p-2">
              <p className="text-xs text-blue-800 italic">
                "This jacket is by Orange Theory Lagos. Credit them?" → Maya confirms ✓
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-0.5">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-green-900">POV published to TrendMap: Lagos</p>
            <p className="text-xs text-green-700">✅ Authenticity anchored at source</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Phase2Content() {
  return (
    <div className="bg-white border border-green-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-2 mb-3">
        <Users className="w-5 h-5 text-purple-600" />
        <h4 className="font-semibold text-gray-900">Phase 2: Local Validation</h4>
      </div>

      <div className="space-y-2">
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
          <p className="text-sm font-semibold text-purple-900 mb-2">Lagos Clique+ Validation</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-white rounded p-2">
              <p className="text-xs text-gray-600">Authentic</p>
              <p className="text-lg font-bold text-green-600">88%</p>
            </div>
            <div className="bg-white rounded p-2">
              <p className="text-xs text-gray-600">Needs Context</p>
              <p className="text-lg font-bold text-yellow-600">12%</p>
            </div>
          </div>
          <p className="text-xs text-purple-700 mt-2">24 Lagos-based validators reviewed in 5.2 hours</p>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 mt-0.5">
            !</div>
          <div>
            <p className="text-sm font-medium text-gray-900">Community Feedback</p>
            <p className="text-xs text-gray-600 italic">
              "Add more context about Afrobeat movement influence on Lagos streetwear"
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 mt-0.5">
            ✎
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Maya edits caption</p>
            <div className="mt-1 bg-gray-50 border border-gray-200 rounded p-2">
              <p className="text-xs text-gray-700">
                Original: "Getting ready for Lagos Streetwear Festival"
              </p>
              <p className="text-xs text-gray-700 font-semibold mt-1">
                Updated: "Inspired by Afrobeat movement + local tailoring traditions. Getting ready for Lagos Streetwear Festival 🇳🇬"
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-0.5">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-green-900">Cultural Ambassador Endorsement</p>
            <div className="mt-1 flex items-center gap-2">
              <span className="px-3 py-1 bg-green-600 text-white rounded-full text-xs font-medium">
                Culturally Endorsed
              </span>
              <span className="text-xs text-gray-600">by Nike Davies-Okundaye</span>
            </div>
            <p className="text-xs text-green-700 mt-1">✅ POV approved with community validation</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Phase3Content() {
  return (
    <div className="bg-white border border-green-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp className="w-5 h-5 text-orange-600" />
        <h4 className="font-semibold text-gray-900">Phase 3: Regional Lift - West Africa</h4>
      </div>

      <div className="space-y-2">
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
          <p className="text-sm font-semibold text-orange-900 mb-2">TrendMap Promotion</p>
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-orange-600" />
            <span className="text-sm text-orange-800">Lagos → West Africa Regional Layer</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white rounded p-2 text-center">
              <p className="text-xs text-gray-600">Views</p>
              <p className="text-lg font-bold text-orange-900">247K</p>
            </div>
            <div className="bg-white rounded p-2 text-center">
              <p className="text-xs text-gray-600">Clones</p>
              <p className="text-lg font-bold text-orange-900">3.4K</p>
            </div>
            <div className="bg-white rounded p-2 text-center">
              <p className="text-xs text-gray-600">Authenticity</p>
              <p className="text-lg font-bold text-green-600">91%</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm font-semibold text-blue-900 mb-3">Clone Tree™ Branching</p>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                1
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Lagos Original - Maya</p>
                <p className="text-xs text-gray-600">Orange Theory jacket + Adire-inspired styling</p>
              </div>
              <span className="px-2 py-1 bg-blue-600 text-white rounded-full text-xs">Origin</span>
            </div>

            <div className="ml-8 flex items-center gap-2">
              <ArrowRight className="w-4 h-4 text-gray-400" />
              <div className="flex-1 border-l-2 border-blue-300 pl-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    2
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Accra Remix - Kwame</p>
                    <p className="text-xs text-gray-600">Added Kente cloth accessories + local Accra brands</p>
                  </div>
                  <span className="px-2 py-1 bg-green-600 text-white rounded-full text-xs">Clone</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    3
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Dakar Adaptation - Fatou</p>
                    <p className="text-xs text-gray-600">Senegalese tailoring + Maya's styling concept</p>
                  </div>
                  <span className="px-2 py-1 bg-purple-600 text-white rounded-full text-xs">Clone</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-0.5">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-green-900">LOOP™ Memory stores lineage</p>
            <p className="text-xs text-green-700">
              ✅ Culture expands regionally while lineage stays intact. All clones credit Maya.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SimulationInsights() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
          <CheckCircle className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">Simulation Insights</h3>
          <p className="text-sm text-gray-600">What worked & lessons learned from global scaling</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-5">
          <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            What Worked
          </h4>
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-3">
              <p className="font-semibold text-gray-900 text-sm mb-1">1. Local-First Validation Prevented Flattening</p>
              <p className="text-xs text-gray-700">
                Starting with Lagos Clique+ validation (88% authentic) anchored cultural authenticity before global scaling. Community verification ensured Maya's POV remained true to Nigerian streetwear roots.
              </p>
            </div>

            <div className="bg-white rounded-lg p-3">
              <p className="font-semibold text-gray-900 text-sm mb-1">2. Contextual Overlays & Translation Preserved Meaning Globally</p>
              <p className="text-xs text-gray-700">
                Paris viewers saw "Lagos Streetwear Festival POV — inspired by Afrobeat + Nigerian tailoring" in French. Education embedded in discovery ensured 94% attribution retention across all markets.
              </p>
            </div>

            <div className="bg-white rounded-lg p-3">
              <p className="font-semibold text-gray-900 text-sm mb-1">3. Brand Geo-Splitting Enforcement Ensured Nike Localized Authentically</p>
              <p className="text-xs text-gray-700">
                AI detected global campaign and required regional co-creators (Maya + Kwame). Clique+ validators (92% Lagos, 89% Accra approval) prevented cultural appropriation through mandatory quality control.
              </p>
            </div>

            <div className="bg-white rounded-lg p-3">
              <p className="font-semibold text-gray-900 text-sm mb-1">4. Clone Tree + LOOP Memory Anchored Cultural Lineage Across Borders</p>
              <p className="text-xs text-gray-700">
                Complete graph (Maya → Kwame → Nike → Vogue) stored permanently. One year later, Vogue licensing ($380K) automatically routed royalties to all original stakeholders without renegotiation.
              </p>
            </div>

            <div className="bg-white rounded-lg p-3">
              <p className="font-semibold text-gray-900 text-sm mb-1">5. Smart Contracts Routed Royalties Fairly to All Stakeholders</p>
              <p className="text-xs text-gray-700">
                Maya earned 30% ($720K) as origin creator. Kwame earned 15% ($360K) for regional adaptation. Validators shared 10% ($240K). No disputes, no manual splits — automated fairness.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-5">
          <h4 className="font-bold text-yellow-900 mb-4 flex items-center gap-2">
            <Award className="w-5 h-5" />
            Stress-Test Learnings
          </h4>
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-3">
              <p className="font-semibold text-yellow-900 text-sm mb-1">⚠️ 1. Need Fast-Lane Validation for Time-Sensitive Brand Launches</p>
              <p className="text-xs text-gray-700">
                Nike campaign took 5 days from detection to approval. Some brands need 24-48 hour turnaround. Solution: Priority validation tier with 3x Culture Token rewards for rapid response.
              </p>
            </div>

            <div className="bg-white rounded-lg p-3">
              <p className="font-semibold text-yellow-900 text-sm mb-1">⚠️ 2. Must Grow Ambassador Network Coverage</p>
              <p className="text-xs text-gray-700">
                Strong coverage in Lagos/Accra, but gaps in smaller cultures and rural traditions. Need to recruit ambassadors in: rural Ghana villages, Senegalese craft communities, Ethiopian fashion collectives.
              </p>
            </div>

            <div className="bg-white rounded-lg p-3">
              <p className="font-semibold text-yellow-900 text-sm mb-1">⚠️ 3. Education Prompts Should Be More Interactive</p>
              <p className="text-xs text-gray-700">
                Current overlay: "Lagos Streetwear Festival POV — inspired by Afrobeat + Nigerian tailoring" is passive. Better: "Tap to learn about Afrobeat fashion roots" with micro-learning modal. 78% of Paris viewers skipped reading full context.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg p-6">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle className="w-8 h-8" />
            <h4 className="font-bold text-xl">Result: FinePOSEY Doesn't Just Scale Trends — It Scales Cultural Integrity</h4>
          </div>
          <p className="text-green-100 text-sm mb-4">
            Every step from Lagos to Paris to Vogue licensing remains anchored to its authentic origin. Maya earned $872K total (initial campaign + Vogue), Kwame earned $436K, and 127 community validators shared $240K — all automatically.
          </p>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-bold text-2xl mb-1">94%</p>
              <p className="text-xs text-green-100">Attribution Retention</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-bold text-2xl mb-1">$2.78M</p>
              <p className="text-xs text-green-100">Total Value Created</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-bold text-2xl mb-1">127</p>
              <p className="text-xs text-green-100">Community Validators</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RevenueDistributionSummary() {
  const totalRevenue = 2400000;
  const mayaShare = 720000; // 30%
  const regionalCreators = 360000; // 15% (4 regional creators)
  const validators = 240000; // 10%
  const nike = 960000; // 40%
  const platform = 120000; // 5%

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
          <DollarSign className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">Revenue Distribution Summary</h3>
          <p className="text-sm text-gray-600">Smart contract splits across all stakeholders</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg p-6 mb-6">
        <p className="text-green-100 text-sm mb-1">Total Campaign Revenue</p>
        <p className="text-5xl font-bold">${(totalRevenue / 1000000).toFixed(1)}M</p>
        <p className="text-xs text-green-100 mt-2">From 187K clones across 5 global markets</p>
      </div>

      <div className="space-y-3">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-600" />
              <p className="font-semibold text-blue-900">Maya (Original Creator)</p>
            </div>
            <p className="text-2xl font-bold text-blue-900">30%</p>
          </div>
          <p className="text-3xl font-bold text-blue-900 mb-1">${(mayaShare / 1000).toFixed(0)}K</p>
          <p className="text-xs text-blue-700">
            Direct compensation for creating original concept + ongoing royalties
          </p>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-orange-600" />
              <p className="font-semibold text-orange-900">Regional Creators (4)</p>
            </div>
            <p className="text-2xl font-bold text-orange-900">15%</p>
          </div>
          <p className="text-3xl font-bold text-orange-900 mb-1">${(regionalCreators / 1000).toFixed(0)}K</p>
          <p className="text-xs text-orange-700">
            $90K each for NYC, London, Tokyo, São Paulo variants
          </p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600" />
              <p className="font-semibold text-purple-900">Validators (Clique+ & Ambassadors)</p>
            </div>
            <p className="text-2xl font-bold text-purple-900">10%</p>
          </div>
          <p className="text-3xl font-bold text-purple-900 mb-1">${(validators / 1000).toFixed(0)}K</p>
          <p className="text-xs text-purple-700">
            Distributed among 127 validators who reviewed across all phases
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-gray-600" />
              <p className="font-semibold text-gray-900">Nike (Brand)</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">40%</p>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">${(nike / 1000).toFixed(0)}K</p>
          <p className="text-xs text-gray-700">
            Campaign investment, marketing, production, and distribution
          </p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="font-semibold text-green-900">Platform</p>
            </div>
            <p className="text-2xl font-bold text-green-900">5%</p>
          </div>
          <p className="text-3xl font-bold text-green-900 mb-1">${(platform / 1000).toFixed(0)}K</p>
          <p className="text-xs text-green-700">
            Infrastructure, AI systems, validation tools, LOOP™ archival
          </p>
        </div>
      </div>

      <div className="mt-6 bg-green-100 border border-green-300 rounded-lg p-4">
        <CheckCircle className="w-6 h-6 text-green-600 mb-2" />
        <p className="font-semibold text-green-900 mb-2">✅ Cultural Authenticity Maintained</p>
        <ul className="space-y-1 text-xs text-green-800">
          <li>• Maya retains 30% as original creator (higher than typical influencer deals)</li>
          <li>• Regional creators compensated fairly ($90K each for localization work)</li>
          <li>• Community validators earned from their cultural expertise</li>
          <li>• Attribution preserved across all 5 markets (94% retention rate)</li>
          <li>• LOOP™ archive ensures ongoing royalties for future uses</li>
        </ul>
      </div>
    </div>
  );
}
