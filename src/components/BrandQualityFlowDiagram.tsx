import { useState } from 'react';
import { Upload, Cpu, AlertTriangle, Users, Award, Shield, CheckCircle, X, CreditCard as Edit, Clock, ArrowRight, Info } from 'lucide-react';

type Severity = 'none' | 'low_medium' | 'high' | 'sacred';
type Scenario = 'dior_lagos' | 'mcdonalds_tokyo' | 'airbnb_morocco' | null;

interface FlowStep {
  id: string;
  title: string;
  icon: any;
  description: string;
  severityPaths?: {
    none?: string;
    low_medium?: string;
    high?: string;
    sacred?: string;
  };
}

export default function BrandQualityFlowDiagram() {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(null);
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const flowSteps: FlowStep[] = [
    {
      id: 'upload',
      title: 'Step 1: Brand Upload',
      icon: Upload,
      description: 'Brand uploads POV draft (video, caption, tags, collaborators)',
    },
    {
      id: 'ai_scan',
      title: 'Step 2: AI Authenticity Scan',
      icon: Cpu,
      description: 'Detects cultural signals (keywords, symbols, geo-locations, dress, rituals)',
      severityPaths: {
        none: 'No Cultural Flag: Auto-pass → Publish',
        low_medium: 'Attribution Required (Fashion, Food)',
        high: 'Review Required (Travel)',
        sacred: 'Auto-block or Council Review (Sacred Spaces)',
      },
    },
    {
      id: 'attribution',
      title: 'Step 3: Attribution Prompt',
      icon: Edit,
      description: 'Auto-suggested attributions, tradition tagging, collaborator linking',
    },
    {
      id: 'clique',
      title: 'Step 4: Clique+ Community Test',
      icon: Users,
      description: 'Local validators review (2-24 hours depending on severity)',
    },
    {
      id: 'ambassador',
      title: 'Step 5: Ambassador Review',
      icon: Award,
      description: 'Cultural experts approve, suggest edits, or reject with education',
    },
    {
      id: 'council',
      title: 'Step 6: Council Review (Special)',
      icon: Shield,
      description: 'Highest oversight for sacred spaces and religious contexts',
    },
    {
      id: 'publish',
      title: 'Step 7: Publish',
      icon: CheckCircle,
      description: 'Campaign goes live with badges, attribution, and algorithm boost',
    },
  ];

  const scenarioFlows = {
    dior_lagos: {
      name: 'Dior / Lagos (Fashion)',
      severity: 'high' as Severity,
      color: 'blue',
      steps: ['upload', 'ai_scan', 'attribution', 'clique', 'ambassador', 'publish'],
      skipSteps: ['council'],
      timeline: '48 hours',
    },
    mcdonalds_tokyo: {
      name: "McDonald's / Tokyo (Food)",
      severity: 'low_medium' as Severity,
      color: 'red',
      steps: ['upload', 'ai_scan', 'attribution', 'clique', 'ambassador', 'publish'],
      skipSteps: ['council'],
      timeline: '24 hours',
    },
    airbnb_morocco: {
      name: 'Airbnb / Morocco (Travel)',
      severity: 'sacred' as Severity,
      color: 'purple',
      steps: ['upload', 'ai_scan', 'attribution', 'clique', 'ambassador', 'council', 'publish'],
      skipSteps: [],
      timeline: '72 hours',
    },
  };

  const currentFlow = selectedScenario ? scenarioFlows[selectedScenario] : null;

  const getSeverityColor = (severity: Severity) => {
    switch (severity) {
      case 'none':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'low_medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'high':
        return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'sacred':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getScenarioColor = (scenario: string) => {
    switch (scenario) {
      case 'blue':
        return 'bg-blue-500';
      case 'red':
        return 'bg-red-500';
      case 'purple':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <ArrowRight className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Brand POV Quality Control – Unified UX Flow</h2>
            <p className="text-sm text-gray-600">Visual flow diagram with severity-based branching across all scenarios</p>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-2">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-900 mb-1">Interactive Flow Diagram</p>
              <p className="text-xs text-blue-800">
                Select a scenario below to see its specific path through the quality control system.
                Hover over steps for detailed information. Green paths show active routes, gray paths show skipped steps.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <button
            onClick={() => setSelectedScenario('dior_lagos')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedScenario === 'dior_lagos'
                ? 'border-blue-500 bg-blue-50 shadow-lg'
                : 'border-gray-200 bg-white hover:border-blue-300'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                selectedScenario === 'dior_lagos' ? 'bg-blue-500' : 'bg-gray-200'
              }`}>
                <span className={`text-sm font-bold ${selectedScenario === 'dior_lagos' ? 'text-white' : 'text-gray-600'}`}>1</span>
              </div>
              <p className="font-semibold text-gray-900">Dior / Lagos</p>
            </div>
            <p className="text-xs text-gray-600 mb-2">Luxury Fashion</p>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full text-xs">High Stakes</span>
              <span className="text-xs text-gray-500">48h</span>
            </div>
          </button>

          <button
            onClick={() => setSelectedScenario('mcdonalds_tokyo')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedScenario === 'mcdonalds_tokyo'
                ? 'border-red-500 bg-red-50 shadow-lg'
                : 'border-gray-200 bg-white hover:border-red-300'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                selectedScenario === 'mcdonalds_tokyo' ? 'bg-red-500' : 'bg-gray-200'
              }`}>
                <span className={`text-sm font-bold ${selectedScenario === 'mcdonalds_tokyo' ? 'text-white' : 'text-gray-600'}`}>2</span>
              </div>
              <p className="font-semibold text-gray-900">McDonald's / Tokyo</p>
            </div>
            <p className="text-xs text-gray-600 mb-2">Food & Dining</p>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full text-xs">Medium Stakes</span>
              <span className="text-xs text-gray-500">24h</span>
            </div>
          </button>

          <button
            onClick={() => setSelectedScenario('airbnb_morocco')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedScenario === 'airbnb_morocco'
                ? 'border-purple-500 bg-purple-50 shadow-lg'
                : 'border-gray-200 bg-white hover:border-purple-300'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                selectedScenario === 'airbnb_morocco' ? 'bg-purple-500' : 'bg-gray-200'
              }`}>
                <span className={`text-sm font-bold ${selectedScenario === 'airbnb_morocco' ? 'text-white' : 'text-gray-600'}`}>3</span>
              </div>
              <p className="font-semibold text-gray-900">Airbnb / Morocco</p>
            </div>
            <p className="text-xs text-gray-600 mb-2">Travel & Hospitality</p>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-red-200 text-red-800 rounded-full text-xs font-medium">Very High</span>
              <span className="text-xs text-gray-500">72h</span>
            </div>
          </button>
        </div>

        {!selectedScenario && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
            <ArrowRight className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 font-medium mb-1">Select a scenario above to visualize its flow</p>
            <p className="text-sm text-gray-500">Each scenario follows a different path based on cultural stakes</p>
          </div>
        )}

        {selectedScenario && currentFlow && (
          <div className="space-y-6">
            <div className={`${getScenarioColor(currentFlow.color)} bg-opacity-10 border-2 ${getScenarioColor(currentFlow.color)} border-opacity-30 rounded-lg p-4`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-gray-900 mb-1">{currentFlow.name}</p>
                  <p className="text-sm text-gray-700">
                    {currentFlow.steps.length} steps • {currentFlow.timeline} average processing time
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-600 mb-1">Severity Level</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(currentFlow.severity)}`}>
                    {currentFlow.severity === 'sacred' ? 'Sacred Spaces' :
                     currentFlow.severity === 'high' ? 'High Stakes' :
                     currentFlow.severity === 'low_medium' ? 'Medium Stakes' : 'Low Stakes'}
                  </span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="space-y-4">
                {flowSteps.map((step, index) => {
                  const isActive = currentFlow.steps.includes(step.id);
                  const isSkipped = currentFlow.skipSteps.includes(step.id);
                  const Icon = step.icon;

                  return (
                    <div key={step.id} className="relative">
                      <div
                        onMouseEnter={() => setHoveredStep(step.id)}
                        onMouseLeave={() => setHoveredStep(null)}
                        className={`relative border-2 rounded-lg p-4 transition-all ${
                          isSkipped
                            ? 'border-gray-200 bg-gray-50 opacity-40'
                            : isActive
                            ? hoveredStep === step.id
                              ? `border-${currentFlow.color}-500 bg-${currentFlow.color}-50 shadow-lg`
                              : `border-${currentFlow.color}-300 bg-${currentFlow.color}-50`
                            : 'border-gray-200 bg-white'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                            isSkipped
                              ? 'bg-gray-200'
                              : isActive
                              ? getScenarioColor(currentFlow.color)
                              : 'bg-gray-200'
                          }`}>
                            <Icon className={`w-6 h-6 ${isSkipped ? 'text-gray-400' : isActive ? 'text-white' : 'text-gray-400'}`} />
                          </div>

                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className={`font-bold ${isSkipped ? 'text-gray-400' : 'text-gray-900'}`}>
                                {step.title}
                              </h3>
                              {isSkipped && (
                                <span className="px-2 py-0.5 bg-gray-200 text-gray-600 rounded-full text-xs">
                                  Skipped
                                </span>
                              )}
                              {isActive && step.id === 'ai_scan' && (
                                <button
                                  onClick={() => setActiveTooltip(activeTooltip === 'ai_scan' ? null : 'ai_scan')}
                                  className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs hover:bg-blue-200"
                                >
                                  View Severity Paths
                                </button>
                              )}
                            </div>
                            <p className={`text-sm ${isSkipped ? 'text-gray-400' : 'text-gray-700'}`}>
                              {step.description}
                            </p>

                            {activeTooltip === 'ai_scan' && step.id === 'ai_scan' && step.severityPaths && (
                              <div className="mt-3 bg-white border border-gray-200 rounded-lg p-3 space-y-2">
                                <p className="text-xs font-semibold text-gray-900 mb-2">Severity-Based Routing:</p>
                                <div className={`p-2 rounded-lg border ${getSeverityColor('none')}`}>
                                  <p className="text-xs font-medium">✅ {step.severityPaths.none}</p>
                                </div>
                                <div className={`p-2 rounded-lg border ${getSeverityColor('low_medium')}`}>
                                  <p className="text-xs font-medium">⚠️ {step.severityPaths.low_medium}</p>
                                </div>
                                <div className={`p-2 rounded-lg border ${getSeverityColor('high')}`}>
                                  <p className="text-xs font-medium">⏳ {step.severityPaths.high}</p>
                                </div>
                                <div className={`p-2 rounded-lg border ${getSeverityColor('sacred')}`}>
                                  <p className="text-xs font-medium">🚫 {step.severityPaths.sacred}</p>
                                </div>
                              </div>
                            )}

                            {isActive && step.id === 'attribution' && (
                              <div className="mt-3 bg-white border border-gray-200 rounded-lg p-3">
                                <p className="text-xs font-semibold text-gray-900 mb-2">UI Components:</p>
                                <ul className="space-y-1 text-xs text-gray-700">
                                  <li>• Auto-suggested cultural attributions</li>
                                  <li>• Dropdown of traditions, languages, people to credit</li>
                                  <li>• Optional collaborator tagging</li>
                                  <li>• Brand must complete to continue</li>
                                </ul>
                              </div>
                            )}

                            {isActive && step.id === 'clique' && (
                              <div className="mt-3 bg-white border border-gray-200 rounded-lg p-3">
                                <p className="text-xs font-semibold text-gray-900 mb-2">Feedback Options:</p>
                                <div className="flex gap-2">
                                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">✅ Authentic</span>
                                  <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs">⚠️ Needs Context</span>
                                  <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs">❌ Tone-Deaf</span>
                                </div>
                                <p className="text-xs text-gray-600 mt-2">
                                  Time Window: 2-24 hours (severity-dependent)
                                </p>
                              </div>
                            )}

                            {isActive && step.id === 'ambassador' && (
                              <div className="mt-3 bg-white border border-gray-200 rounded-lg p-3">
                                <p className="text-xs font-semibold text-gray-900 mb-2">Ambassador Decisions:</p>
                                <ul className="space-y-1 text-xs text-gray-700">
                                  <li>• <span className="text-green-600 font-medium">Approve ✅</span> (with optional endorsement badge)</li>
                                  <li>• <span className="text-yellow-600 font-medium">Suggest Edits ✍️</span> (add context, remove imagery)</li>
                                  <li>• <span className="text-red-600 font-medium">Reject ❌</span> (with educational notes)</li>
                                </ul>
                              </div>
                            )}

                            {isActive && step.id === 'council' && (
                              <div className="mt-3 bg-white border border-red-200 rounded-lg p-3">
                                <div className="flex items-center gap-2 mb-2">
                                  <Shield className="w-4 h-4 text-red-600" />
                                  <p className="text-xs font-semibold text-red-900">Special Case: Highest Oversight</p>
                                </div>
                                <p className="text-xs text-red-800 mb-2">
                                  Only triggered for sacred spaces, religious contexts, or potential serious cultural harm.
                                </p>
                                <div className="grid grid-cols-3 gap-2">
                                  <div className="bg-red-50 rounded p-2">
                                    <p className="text-xs font-medium text-red-900">Islamic Scholar</p>
                                  </div>
                                  <div className="bg-red-50 rounded p-2">
                                    <p className="text-xs font-medium text-red-900">Berber Elder</p>
                                  </div>
                                  <div className="bg-red-50 rounded p-2">
                                    <p className="text-xs font-medium text-red-900">Heritage Expert</p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {index < flowSteps.length - 1 && (
                        <div className="flex justify-center py-2">
                          <div className={`w-0.5 h-8 ${
                            isActive && currentFlow.steps.includes(flowSteps[index + 1].id)
                              ? getScenarioColor(currentFlow.color)
                              : 'bg-gray-300'
                          }`} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg p-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-8 h-8" />
                <div>
                  <p className="font-bold text-lg">Flow Complete</p>
                  <p className="text-sm text-green-100">
                    Campaign published with full validation, badges, and community trust
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="font-bold text-gray-900 mb-4">Severity-Based Branching Logic</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className={`border-2 rounded-lg p-3 ${getSeverityColor('none')}`}>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5" />
                <p className="font-semibold">✅ No Cultural Flag</p>
              </div>
              <p className="text-xs mb-2">Auto-pass → straight to Publish</p>
              <p className="text-xs opacity-75">Example: Generic product shots, no cultural elements</p>
            </div>

            <div className={`border-2 rounded-lg p-3 ${getSeverityColor('low_medium')}`}>
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5" />
                <p className="font-semibold">⚠️ Low/Medium Severity</p>
              </div>
              <p className="text-xs mb-2">Attribution Required</p>
              <p className="text-xs opacity-75">Example: Dior fashion, McDonald's matcha - cultural reference but not sacred</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className={`border-2 rounded-lg p-3 ${getSeverityColor('high')}`}>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5" />
                <p className="font-semibold">⏳ High Severity</p>
              </div>
              <p className="text-xs mb-2">Full Review Required (AI + Clique + Ambassador)</p>
              <p className="text-xs opacity-75">Example: Airbnb travel - indigenous traditions, power dynamics</p>
            </div>

            <div className={`border-2 rounded-lg p-3 ${getSeverityColor('sacred')}`}>
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5" />
                <p className="font-semibold">🚫 Sacred Spaces</p>
              </div>
              <p className="text-xs mb-2">Auto-block or Council Review</p>
              <p className="text-xs opacity-75">Example: Filming inside mosque - requires highest oversight</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
        <h3 className="font-bold text-lg mb-4">Design & Dev Export Notes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🎨 For Figma/Design:</p>
            <ul className="space-y-1 text-gray-300 text-xs">
              <li>• Each step = reusable component with icon, title, description</li>
              <li>• Connector lines change color based on active path</li>
              <li>• Severity badges use consistent color system</li>
              <li>• Hover states reveal additional context</li>
            </ul>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">💻 For Development:</p>
            <ul className="space-y-1 text-gray-300 text-xs">
              <li>• Flow state stored in database per campaign</li>
              <li>• Real-time progress tracking via websockets</li>
              <li>• Step completion triggers next step unlock</li>
              <li>• Severity auto-calculated by AI, overrideable by admins</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
