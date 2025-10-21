import { useState } from 'react';
import { Upload, Scan, MapPin, Users, Award, TrendingUp, GitBranch, Database, Globe, Eye, DollarSign, CheckCircle, XCircle, AlertTriangle, ArrowDown, ChevronRight, Play } from 'lucide-react';

interface FlowNode {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  branches?: { label: string; description: string; outcome: string }[];
  details?: string[];
}

export default function GlobalScalingSystemFlow() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const flowNodes: FlowNode[] = [
    {
      id: 'upload',
      title: 'Creator Uploads POV in Lagos',
      description: 'Maya films "Getting ready for Lagos Streetwear Festival" POV',
      icon: Upload,
      color: 'blue',
      details: [
        '45-second video captured',
        'Orange Theory jacket + local artisan brands visible',
        'Afrobeat music playing in background',
      ],
    },
    {
      id: 'ai-scan',
      title: 'AI Scan + Attribution Required?',
      description: 'Wardrobe AI™ detects products and prompts attribution',
      icon: Scan,
      color: 'purple',
      branches: [
        {
          label: 'No Flag',
          description: 'No commercial products detected',
          outcome: 'Publish locally without attribution',
        },
        {
          label: 'Flag Detected',
          description: 'Commercial products found (Orange Theory jacket)',
          outcome: 'Attribution prompt + Clique+ validation required',
        },
      ],
    },
    {
      id: 'local-trendmap',
      title: 'Local TrendMap: Lagos Feed',
      description: 'POV published to Lagos geographic layer for local discovery',
      icon: MapPin,
      color: 'orange',
      details: [
        'Visible to Lagos-based users first',
        'TrendMap Layer: Local (10km radius)',
        'Initial engagement from local community',
      ],
    },
    {
      id: 'clique-validation',
      title: 'Clique+ Validation',
      description: 'Lagos Clique+ validators review for cultural authenticity',
      icon: Users,
      color: 'green',
      branches: [
        {
          label: 'Approved (88%)',
          description: 'Validators confirm authentic Nigerian streetwear',
          outcome: '"Culturally Endorsed" badge awarded',
        },
        {
          label: 'Needs Context (12%)',
          description: 'Validators suggest adding Afrobeat context',
          outcome: 'Creator adds edits, re-submitted for approval',
        },
        {
          label: 'Rejected',
          description: 'POV deemed inauthentic or appropriative',
          outcome: 'POV blocked or requires major revision',
        },
      ],
    },
    {
      id: 'regional-elevation',
      title: 'Regional Elevation: West Africa TrendMap',
      description: 'POV trends up to West Africa regional layer',
      icon: TrendingUp,
      color: 'yellow',
      details: [
        'Now visible across Ghana, Nigeria, Senegal, Benin',
        'TrendMap Layer: Regional (West Africa)',
        '247K views, 3.4K clones within 48 hours',
      ],
    },
    {
      id: 'clone-tree',
      title: 'Clone Tree Expansion',
      description: 'Regional creators adapt Maya\'s POV with local twists',
      icon: GitBranch,
      color: 'teal',
      details: [
        'Node 1: Lagos (Maya) - Original with Orange Theory jacket',
        'Node 2: Accra (Kwame) - Added Kente cloth accessories',
        'Node 3: Dakar (Fatou) - Incorporated Senegalese tailoring',
        'Revenue split + attribution stored in smart contracts',
      ],
    },
    {
      id: 'loop-anchoring',
      title: 'LOOP™ Memory Anchoring',
      description: 'Complete journey stored with cultural lineage preserved',
      icon: Database,
      color: 'purple',
      details: [
        'Archive ID: LOOP-2025-247 created',
        'Stores: Origin (Lagos), attribution, all clones',
        'Preserves lineage for future licensing opportunities',
        'Immutable record with smart contract routing',
      ],
    },
    {
      id: 'global-elevation',
      title: 'Global Elevation: Worldwide TrendMap',
      description: 'Taste AI™ detects global resonance signals (Paris, NYC)',
      icon: Globe,
      color: 'blue',
      details: [
        'Paris Clique+ reviews: 2.4K positive signals',
        'NYC Clique+ reviews: 3.8K interest markers',
        'Diaspora adoption: 847 clones from Nigerian diaspora',
        'TrendMap Layer: Global (Streetwear category)',
      ],
    },
    {
      id: 'contextual-ai',
      title: 'Contextual AI Layer',
      description: 'Adds educational overlays for global audiences',
      icon: Eye,
      color: 'indigo',
      details: [
        'Cultural notes: "Inspired by Afrobeat + Nigerian tailoring"',
        'Auto-translation: French captions in Paris feed',
        'Educational overlay: "Tap to Learn More" about Lagos streetwear',
        'Preserves meaning across cultural boundaries',
      ],
    },
    {
      id: 'brand-portal',
      title: 'Brand Portal Integration',
      description: 'Nike discovers trending POV and proposes collaboration',
      icon: Award,
      color: 'red',
      branches: [
        {
          label: 'Global Campaign Detected',
          description: 'Nike wants to launch across 5 markets',
          outcome: 'AI enforces Geo-Split: local collabs required',
        },
        {
          label: 'Quality Control Layer',
          description: 'System requires Maya + Kwame co-creation',
          outcome: 'Clique+ review (92% Lagos, 89% Accra) + Ambassador endorsement',
        },
      ],
    },
    {
      id: 'brand-campaign',
      title: 'Brand POV Campaign',
      description: 'Nike campaign launches with multiple regional versions',
      icon: CheckCircle,
      color: 'green',
      details: [
        'Multiple regional versions created',
        'All variants authenticated & badged "Culturally Endorsed"',
        'Clone Commerce tags: Nike sneakers + local artisan jacket',
        'Full attribution to Maya + Kwame in all markets',
      ],
    },
    {
      id: 'global-distribution',
      title: 'Global Distribution',
      description: 'POV appears in global feeds with boosted visibility',
      icon: TrendingUp,
      color: 'blue',
      details: [
        '12.4M global views across all markets',
        'Boosted in TasteRank™ algorithm',
        'TrendMap shows evolution: Lagos → Accra → Paris → NYC',
        '94% attribution retention rate',
      ],
    },
    {
      id: 'revenue-routing',
      title: 'Revenue Routing (Smart Contracts)',
      description: 'Automated fair compensation to all stakeholders',
      icon: DollarSign,
      color: 'green',
      details: [
        'Maya (origin POV): 30% = $720K',
        'Kwame (regional remix): 15% = $360K',
        'Clique+ validators: 10% = $240K (127 validators)',
        'Nike (brand partner): 40% = $960K',
        'FinePOSEY (platform): 5% = $120K',
      ],
    },
    {
      id: 'loop-capsule',
      title: 'LOOP™ Memory: Cultural Capsule',
      description: 'Entire campaign chain preserved for perpetual value',
      icon: Database,
      color: 'purple',
      details: [
        'Preserves entire campaign chain permanently',
        'Future licensing enabled (e.g., Vogue $380K one year later)',
        'Attribution + royalties embedded in perpetuity',
        'Maya earns $152K from Vogue automatically via smart contract',
      ],
    },
  ];

  const animateFlow = () => {
    setIsAnimating(true);
    let index = 0;
    const interval = setInterval(() => {
      setActiveNode(flowNodes[index].id);
      index++;
      if (index >= flowNodes.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIsAnimating(false);
          setActiveNode(null);
        }, 2000);
      }
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Global Scaling System Flow</h2>
              <p className="text-sm text-gray-600">Local → Regional → Global → Brand → LOOP™ Memory</p>
            </div>
          </div>
          <button
            onClick={animateFlow}
            disabled={isAnimating}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold ${
              isAnimating
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700'
            }`}
          >
            <Play className="w-5 h-5" />
            {isAnimating ? 'Playing...' : 'Animate Flow'}
          </button>
        </div>

        <div className="space-y-3">
          {flowNodes.map((node, index) => {
            const Icon = node.icon;
            const isActive = activeNode === node.id;
            const bgColor =
              node.color === 'blue' ? 'bg-blue-50 border-blue-300' :
              node.color === 'purple' ? 'bg-purple-50 border-purple-300' :
              node.color === 'orange' ? 'bg-orange-50 border-orange-300' :
              node.color === 'green' ? 'bg-green-50 border-green-300' :
              node.color === 'yellow' ? 'bg-yellow-50 border-yellow-300' :
              node.color === 'teal' ? 'bg-teal-50 border-teal-300' :
              node.color === 'indigo' ? 'bg-indigo-50 border-indigo-300' :
              node.color === 'red' ? 'bg-red-50 border-red-300' :
              'bg-gray-50 border-gray-300';

            const iconColor =
              node.color === 'blue' ? 'text-blue-600' :
              node.color === 'purple' ? 'text-purple-600' :
              node.color === 'orange' ? 'text-orange-600' :
              node.color === 'green' ? 'text-green-600' :
              node.color === 'yellow' ? 'text-yellow-600' :
              node.color === 'teal' ? 'text-teal-600' :
              node.color === 'indigo' ? 'text-indigo-600' :
              node.color === 'red' ? 'text-red-600' :
              'text-gray-600';

            return (
              <div key={node.id}>
                <div
                  onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    isActive
                      ? `${bgColor} shadow-lg scale-105`
                      : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isActive ? 'bg-white shadow-md' : 'bg-gray-100'
                      }`}>
                        <Icon className={`w-5 h-5 ${iconColor}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-gray-900">{node.title}</h3>
                          {isActive && (
                            <span className="px-2 py-0.5 bg-blue-600 text-white text-xs rounded-full animate-pulse">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{node.description}</p>

                        {node.branches && (
                          <div className="space-y-2 mt-3">
                            {node.branches.map((branch, branchIndex) => (
                              <div key={branchIndex} className="bg-white border border-gray-200 rounded p-3">
                                <div className="flex items-start gap-2">
                                  <ChevronRight className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
                                  <div>
                                    <p className="text-xs font-semibold text-gray-900">{branch.label}</p>
                                    <p className="text-xs text-gray-600 mt-0.5">{branch.description}</p>
                                    <p className="text-xs text-green-700 mt-1 flex items-center gap-1">
                                      <CheckCircle className="w-3 h-3" />
                                      {branch.outcome}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {isActive && node.details && (
                          <div className="mt-3 bg-white rounded-lg p-3 border border-gray-200">
                            <p className="text-xs font-semibold text-gray-900 mb-2">Details:</p>
                            <div className="space-y-1">
                              {node.details.map((detail, detailIndex) => (
                                <div key={detailIndex} className="flex items-start gap-2">
                                  <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                                  <p className="text-xs text-gray-700">{detail}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {index < flowNodes.length - 1 && (
                  <div className="flex justify-center py-2">
                    <ArrowDown className={`w-6 h-6 ${isActive ? 'text-blue-600 animate-bounce' : 'text-gray-400'}`} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl p-6">
        <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
          <CheckCircle className="w-6 h-6" />
          Key Design Principles
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white/20 rounded-lg p-4">
            <p className="font-semibold mb-2">Local-first discovery</p>
            <p className="text-sm text-green-100">Prevents cultural flattening by starting validation at source</p>
          </div>
          <div className="bg-white/20 rounded-lg p-4">
            <p className="font-semibold mb-2">Clique+ & Ambassador validation</p>
            <p className="text-sm text-green-100">Community ensures authenticity before scaling</p>
          </div>
          <div className="bg-white/20 rounded-lg p-4">
            <p className="font-semibold mb-2">Contextual AI overlays</p>
            <p className="text-sm text-green-100">Makes global feeds educational, not extractive</p>
          </div>
          <div className="bg-white/20 rounded-lg p-4">
            <p className="font-semibold mb-2">Geo-splitting enforcement</p>
            <p className="text-sm text-green-100">Forces brands to localize authentically with co-creators</p>
          </div>
          <div className="bg-white/20 rounded-lg p-4 md:col-span-2">
            <p className="font-semibold mb-2">LOOP™ anchoring</p>
            <p className="text-sm text-green-100">Keeps lineage + royalties intact forever with smart contracts</p>
          </div>
        </div>
      </div>
    </div>
  );
}
