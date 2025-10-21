import { useState } from 'react';
import { AlertTriangle, CheckCircle, X, Award, TrendingUp, DollarSign, Users, Sparkles, Home, BookOpen, Play, Shield, MapPin, Heart } from 'lucide-react';

type Step = 'overview' | 'ai_scan' | 'clique' | 'ambassador' | 'council' | 'publish' | 'results';

export default function AirbnbMoroccoScenario() {
  const [currentStep, setCurrentStep] = useState<Step>('overview');
  const [sacredSiteAcknowledged, setSacredSiteAcknowledged] = useState(false);
  const [storyApproach, setStoryApproach] = useState<'brand' | 'local'>('brand');

  const stepProgress = {
    overview: 0,
    ai_scan: 1,
    clique: 2,
    ambassador: 3,
    council: 4,
    publish: 5,
    results: 6,
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
            <Home className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Airbnb in Morocco: Sacred Spaces Flow</h2>
            <p className="text-sm text-gray-600">Campaign: "POV: Sleep in the Sahara" - Desert Homestay Launch</p>
          </div>
        </div>

        <div className="bg-red-100 border-2 border-red-400 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 text-red-700" />
            <p className="font-semibold text-red-900">Cultural Stakes: VERY HIGH</p>
          </div>
          <p className="text-sm text-red-800">
            Sacred spaces and religious sites detected. Berber traditions and Islamic heritage require highest level of cultural sensitivity.
            Special Cultural Council review required.
          </p>
        </div>

        <div className="flex items-center gap-1 mb-6 overflow-x-auto">
          {(['overview', 'ai_scan', 'clique', 'ambassador', 'council', 'publish', 'results'] as Step[]).map((step, index) => (
            <div key={step} className="flex items-center flex-shrink-0">
              <button
                onClick={() => setCurrentStep(step)}
                className={`py-2 px-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                  currentStep === step
                    ? 'bg-blue-600 text-white'
                    : stepProgress[currentStep] > stepProgress[step]
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {step === 'overview' && '📋 Overview'}
                {step === 'ai_scan' && '🤖 AI Scan'}
                {step === 'clique' && '👥 Clique Test'}
                {step === 'ambassador' && '🏆 Ambassador'}
                {step === 'council' && '🛡️ Council'}
                {step === 'publish' && '🚀 Publish'}
                {step === 'results' && '📊 Results'}
              </button>
              {index < 6 && (
                <div className={`w-3 h-0.5 flex-shrink-0 ${stepProgress[currentStep] > index ? 'bg-green-500' : 'bg-gray-300'}`} />
              )}
            </div>
          ))}
        </div>

        {currentStep === 'overview' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-600 to-red-600 text-white rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                  <Home className="w-10 h-10 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Airbnb Morocco</h3>
                  <p className="text-blue-100">Marrakech & Sahara Desert, Morocco</p>
                </div>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <p className="font-semibold mb-2">Campaign: "POV: Sleep in the Sahara"</p>
                <p className="text-sm text-blue-100">
                  Promote authentic Moroccan desert homestays with local Berber families. Showcase traditional hospitality,
                  stunning landscapes, and cultural immersion. Goal: Position Airbnb as respectful partner in preserving
                  Moroccan heritage while providing economic opportunity to local communities.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <p className="font-semibold text-green-900">With Quality Control System</p>
                </div>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• AI catches sacred site + religious references</li>
                  <li>• Clique warns away from mosques/sacred spaces</li>
                  <li>• Ambassador advises local storytelling approach</li>
                  <li>• Cultural Council provides final religious context check</li>
                  <li>• Published with dual creators (Airbnb + Berber family)</li>
                  <li>• Revenue split via smart contract licensing</li>
                  <li>• Local families directly compensated + credited</li>
                </ul>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <X className="w-5 h-5 text-red-600" />
                  <p className="font-semibold text-red-900">Without System</p>
                </div>
                <ul className="text-sm text-red-800 space-y-1">
                  <li>• Film inside mosque without permission</li>
                  <li>• Cultural exploitation accusations</li>
                  <li>• "Airbnb monetizes sacred Moroccan culture"</li>
                  <li>• Local community boycott Airbnb</li>
                  <li>• International criticism from Islamic communities</li>
                  <li>• Morocco government investigates</li>
                  <li>• Brand reputation severely damaged</li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-yellow-600" />
                <p className="font-semibold text-yellow-900">Why This is "Very High Stakes"</p>
              </div>
              <div className="space-y-2 text-sm text-yellow-800">
                <p>• <strong>Religious Sites:</strong> Islamic mosques and prayer spaces are sacred - filming prohibited without permission</p>
                <p>• <strong>Berber Heritage:</strong> Indigenous traditions with deep historical significance</p>
                <p>• <strong>Power Dynamics:</strong> Risk of wealthy platform exploiting local communities for profit</p>
                <p>• <strong>Government Oversight:</strong> Morocco strictly protects cultural and religious heritage</p>
              </div>
            </div>

            <button
              onClick={() => setCurrentStep('ai_scan')}
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
            >
              Start Quality Control Flow →
            </button>
          </div>
        )}

        {currentStep === 'ai_scan' && (
          <div className="space-y-4">
            <div className="bg-red-50 border-2 border-red-400 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-red-900">Stage 1: AI Authenticity Scan</h3>
                  <p className="text-sm text-red-700">Sacred cultural content detected - Special review required</p>
                </div>
              </div>

              <div className="bg-white border border-red-300 rounded-lg p-4 mb-4">
                <p className="font-medium text-gray-900 mb-3">Detected Cultural & Religious References:</p>
                <div className="space-y-3">
                  <div className="bg-red-100 border-2 border-red-400 rounded-lg p-3">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Shield className="w-5 h-5 text-red-700" />
                          <p className="font-semibold text-red-900">Islamic Religious Sites</p>
                        </div>
                        <p className="text-sm text-red-700">Mosques, prayer spaces, and religious architecture detected</p>
                        <p className="text-xs text-red-600 mt-1">Category: Sacred Spaces - Filming Restricted</p>
                      </div>
                      <span className="px-3 py-1 bg-red-300 text-red-900 rounded-full text-xs font-bold">
                        CRITICAL
                      </span>
                    </div>
                    <div className="bg-white border border-red-300 rounded-lg p-2 mt-2">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                        <p className="text-xs font-semibold text-red-900">SACRED SITE WARNING TRIGGERED</p>
                      </div>
                      <p className="text-xs text-red-700 mt-1">
                        "Filming inside mosques is prohibited without explicit religious authority permission.
                        Respect prayer times and worshippers. External architecture may be shown with proper attribution."
                      </p>
                    </div>
                  </div>

                  <div className="bg-orange-50 border-2 border-orange-300 rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-orange-900">Moroccan Berber Traditions</p>
                        <p className="text-sm text-orange-700">Indigenous cultural practices, hospitality customs, desert traditions</p>
                        <p className="text-xs text-orange-600 mt-1">Category: Indigenous Heritage</p>
                      </div>
                      <span className="px-3 py-1 bg-orange-200 text-orange-800 rounded-full text-xs font-medium">
                        HIGH SENSITIVITY
                      </span>
                    </div>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-yellow-900">Traditional Architecture (Kasbahs, Riads)</p>
                        <p className="text-sm text-yellow-700">Historic buildings and traditional living spaces</p>
                        <p className="text-xs text-yellow-600 mt-1">Category: Architectural Heritage</p>
                      </div>
                      <span className="px-3 py-1 bg-yellow-200 text-yellow-800 rounded-full text-xs font-medium">
                        MEDIUM SENSITIVITY
                      </span>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-300 rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-blue-900">Saharan Desert Cultural Landscape</p>
                        <p className="text-sm text-blue-700">Nomadic traditions, desert hospitality, natural heritage</p>
                        <p className="text-xs text-blue-600 mt-1">Category: Living Cultural Landscape</p>
                      </div>
                      <span className="px-3 py-1 bg-blue-200 text-blue-800 rounded-full text-xs font-medium">
                        MEDIUM SENSITIVITY
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 border-2 border-red-400 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-red-700" />
                  <p className="font-semibold text-red-900">Severity Assessment: VERY HIGH</p>
                </div>
                <p className="text-sm text-red-800 mb-3">
                  Campaign involves sacred religious sites + indigenous cultural heritage. This requires:
                </p>
                <div className="bg-white rounded-lg p-3 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-red-600" />
                    <span className="text-gray-700"><strong>Sacred Site Protocols:</strong> No mosque interiors, respect prayer times</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-red-600" />
                    <span className="text-gray-700"><strong>Local Partnership:</strong> Berber families must co-create content</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-red-600" />
                    <span className="text-gray-700"><strong>Cultural Council Review:</strong> Religious context requires expert panel</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-red-600" />
                    <span className="text-gray-700"><strong>Revenue Sharing:</strong> Smart contract compensation for local hosts</span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-300 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-gray-700" />
                  <p className="font-semibold text-gray-900">Acknowledge Sacred Site Warning</p>
                </div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sacredSiteAcknowledged}
                    onChange={(e) => setSacredSiteAcknowledged(e.target.checked)}
                    className="w-5 h-5 mt-0.5"
                  />
                  <div>
                    <p className="text-sm text-gray-900 font-medium">
                      I acknowledge that filming inside mosques is prohibited and agree to respect Islamic sacred spaces.
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      Our campaign will focus on exterior architecture, hospitality traditions, and desert landscapes only.
                    </p>
                  </div>
                </label>
              </div>

              <button
                onClick={() => setCurrentStep('clique')}
                disabled={!sacredSiteAcknowledged}
                className={`w-full py-3 rounded-lg font-semibold ${
                  !sacredSiteAcknowledged
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-red-600 text-white hover:bg-red-700'
                }`}
              >
                {!sacredSiteAcknowledged ? 'Acknowledge Sacred Site Warning to Continue' : 'Continue to Clique+ Test →'}
              </button>
            </div>
          </div>
        )}

        {currentStep === 'clique' && (
          <div className="space-y-4">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-purple-900">Stage 2: Clique+ Community Test</h3>
                  <p className="text-sm text-purple-700">Marrakech Travel Clique Reviews Campaign</p>
                </div>
              </div>

              <div className="bg-white border border-purple-200 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-semibold text-gray-900">Marrakech Travel Clique</p>
                    <p className="text-sm text-gray-600">24 local travel guides, cultural experts, and hospitality professionals</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Concept Approval</p>
                    <p className="text-3xl font-bold text-green-600">78%</p>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <p className="font-semibold text-green-900">Concept Approved with Guidance</p>
                  </div>
                  <p className="text-sm text-green-800">
                    Community approves showcasing desert homestays and Berber hospitality traditions. Concept aligns with
                    authentic cultural tourism that benefits local families economically.
                  </p>
                </div>

                <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                    <p className="font-semibold text-yellow-900">Critical Community Warnings</p>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-3">
                      <div className="flex items-start gap-2 mb-1">
                        <X className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm font-medium text-gray-900">"Avoid sacred sites - focus on hospitality traditions"</p>
                      </div>
                      <p className="text-xs text-gray-600 ml-6">
                        Do not film mosques, prayer spaces, or religious ceremonies. Center the POV on traditional Berber
                        hospitality, family life, and desert landscapes instead.
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3">
                      <div className="flex items-start gap-2 mb-1">
                        <AlertTriangle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm font-medium text-gray-900">"Feature local families as storytellers, not subjects"</p>
                      </div>
                      <p className="text-xs text-gray-600 ml-6">
                        Berber families should tell their own stories, not be "observed" by outsiders. This is their POV,
                        not Airbnb's POV about them.
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3">
                      <div className="flex items-start gap-2 mb-1">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm font-medium text-gray-900">"Show economic partnership, not extraction"</p>
                      </div>
                      <p className="text-xs text-gray-600 ml-6">
                        Demonstrate how Airbnb partnership provides sustainable income to local families while preserving
                        traditional ways of life.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="font-medium text-gray-900 mb-3">Campaign Storytelling Approach:</p>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 bg-red-50 border-2 border-red-300 rounded-lg cursor-pointer">
                    <input
                      type="radio"
                      name="approach"
                      value="brand"
                      checked={storyApproach === 'brand'}
                      onChange={(e) => setStoryApproach(e.target.value as any)}
                      className="w-4 h-4 text-red-600"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-red-900">❌ Airbnb Brand Narrative (Not Recommended)</p>
                      <p className="text-sm text-red-700">Airbnb tells story about local families - risks "white savior" dynamic</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-green-50 border-2 border-green-500 rounded-lg cursor-pointer">
                    <input
                      type="radio"
                      name="approach"
                      value="local"
                      checked={storyApproach === 'local'}
                      onChange={(e) => setStoryApproach(e.target.value as any)}
                      className="w-4 h-4 text-green-600"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-green-900">✅ Local Family POV (Recommended)</p>
                      <p className="text-sm text-green-700">Berber families tell their own stories - authentic, respectful, empowering</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <button
              onClick={() => setCurrentStep('ambassador')}
              disabled={storyApproach !== 'local'}
              className={`w-full py-3 rounded-lg font-semibold ${
                storyApproach !== 'local'
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-purple-600 text-white hover:bg-purple-700'
              }`}
            >
              {storyApproach !== 'local' ? 'Select Local Family POV to Continue' : 'Submit to Ambassador Review →'}
            </button>
          </div>
        )}

        {currentStep === 'ambassador' && (
          <div className="space-y-4">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-orange-900">Stage 3: Ambassador Review</h3>
                  <p className="text-sm text-orange-700">Moroccan Cultural Ambassador validates approach</p>
                </div>
              </div>

              <div className="bg-white border border-orange-200 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
                    <Award className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Fatima El-Amrani</p>
                    <p className="text-sm text-gray-600">Moroccan Cultural Heritage & Tourism Expert</p>
                    <p className="text-xs text-gray-500 mt-1">Berber Heritage Advocate & UNESCO Consultant</p>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <p className="text-sm font-medium text-blue-900 mb-2">Ambassador Review Statement:</p>
                  <p className="text-sm text-gray-700 italic mb-3">
                    "I'm pleased to see Airbnb taking a thoughtful approach to Moroccan cultural representation. The decision
                    to center Berber families as storytellers rather than subjects is crucial. This respects their agency and
                    authenticity. However, given the religious context and sacred sites involved, I'm escalating this to the
                    Cultural Council for final review before approval."
                  </p>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <p className="font-semibold text-green-900 mb-3">Ambassador Guidance for Local POV Storytelling:</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">
                        <strong>Co-Creation Model:</strong> Berber family should be credited as co-creators, not just hosts
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">
                        <strong>Their Voice, Their Story:</strong> Family narrates in their own language (subtitled if needed)
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">
                        <strong>Economic Partnership:</strong> Revenue split transparent and visible in campaign
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">
                        <strong>Cultural Context:</strong> Brief educational layer about Berber hospitality traditions
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <Shield className="w-6 h-6 text-yellow-600" />
                    <div>
                      <p className="font-bold text-yellow-900">Escalated to Cultural Council Review</p>
                      <p className="text-sm text-yellow-700">Religious context requires specialized oversight</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setCurrentStep('council')}
              className="w-full py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700"
            >
              Continue to Cultural Council Review →
            </button>
          </div>
        )}

        {currentStep === 'council' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <Shield className="w-7 h-7 text-gray-900" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Stage 4: Cultural Council Review (Special Case)</h3>
                  <p className="text-sm text-gray-300">Religious context requires expert panel oversight</p>
                </div>
              </div>

              <div className="bg-white/10 rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-200 mb-3">
                  The Cultural Council is a specialized panel convened for campaigns involving sacred spaces, religious sites,
                  or contexts with potential for serious cultural harm. This is the highest level of review in the system.
                </p>
              </div>

              <div className="bg-white/20 rounded-lg p-4">
                <p className="font-semibold mb-3">Council Panel Members:</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Shield className="w-4 h-4" />
                      <p className="text-sm font-medium">Islamic Scholar</p>
                    </div>
                    <p className="text-xs text-gray-300">Religious site protocols</p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="w-4 h-4" />
                      <p className="text-sm font-medium">Berber Elder</p>
                    </div>
                    <p className="text-xs text-gray-300">Indigenous traditions</p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <BookOpen className="w-4 h-4" />
                      <p className="text-sm font-medium">Heritage Expert</p>
                    </div>
                    <p className="text-xs text-gray-300">Cultural preservation</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <p className="font-semibold text-gray-900 mb-4">Council Review Findings:</p>

              <div className="space-y-3 mb-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <p className="font-medium text-green-900">✅ Sacred Site Protocols Followed</p>
                  </div>
                  <p className="text-sm text-green-800">
                    Campaign appropriately avoids mosque interiors and respects Islamic prayer spaces. External architecture
                    shown with proper reverence.
                  </p>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <p className="font-medium text-green-900">✅ Local Agency Preserved</p>
                  </div>
                  <p className="text-sm text-green-800">
                    Berber family positioned as co-creators and primary storytellers. Their voice, their narrative, their POV.
                  </p>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <p className="font-medium text-green-900">✅ Economic Partnership Transparent</p>
                  </div>
                  <p className="text-sm text-green-800">
                    Revenue split clearly defined via smart contract. Local families compensated fairly and visibly.
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                    <p className="font-medium text-blue-900">📚 Educational Layer Added</p>
                  </div>
                  <p className="text-sm text-blue-800">
                    Council recommends brief segment explaining Berber hospitality traditions and their cultural significance.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-8 h-8" />
                  <div>
                    <p className="text-lg font-bold">✅ Council Approval Granted</p>
                    <p className="text-sm text-green-100">Campaign meets highest standards for sacred space representation</p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setCurrentStep('publish')}
              className="w-full py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
            >
              Approve for Publishing →
            </button>
          </div>
        )}

        {currentStep === 'publish' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-12 h-12" />
                <div>
                  <h3 className="text-2xl font-bold">Stage 5: Campaign Published!</h3>
                  <p className="text-green-100">Live with dual creators and full attribution</p>
                </div>
              </div>

              <div className="bg-white/20 rounded-lg p-4 mb-4">
                <div className="aspect-[16/9] bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <Play className="w-16 h-16 text-white opacity-80" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <p className="text-sm font-medium text-gray-900">POV: Sleep in the Sahara</p>
                  </div>
                  <div className="absolute top-4 right-4 flex gap-2">
                    <div className="bg-green-500 px-3 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle className="w-4 h-4 text-white" />
                      <span className="text-white text-xs font-medium">Council Approved</span>
                    </div>
                    <div className="bg-blue-500 px-3 py-1 rounded-full flex items-center gap-1">
                      <Users className="w-4 h-4 text-white" />
                      <span className="text-white text-xs font-medium">Dual Creators</span>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <Home className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-white text-sm font-medium">@Airbnb</span>
                      </div>
                      <span className="text-white text-sm">+</span>
                      <div className="flex items-center gap-1">
                        <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                          <Heart className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-white text-sm font-medium">@BerberFamily_Sahara</span>
                      </div>
                    </div>
                    <p className="text-white text-xs">
                      In collaboration with the El-Mansouri family, guardians of Saharan hospitality traditions.
                      Experience authentic Berber desert living while supporting local communities.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <MapPin className="w-6 h-6 mx-auto mb-1" />
                  <p className="text-2xl font-bold">4.2M</p>
                  <p className="text-xs text-green-100">Expected Reach</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <Award className="w-6 h-6 mx-auto mb-1" />
                  <p className="text-2xl font-bold">+35</p>
                  <p className="text-xs text-green-100">Trust Score</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <Users className="w-6 h-6 mx-auto mb-1" />
                  <p className="text-2xl font-bold">2.8x</p>
                  <p className="text-xs text-green-100">Algorithm Boost</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <DollarSign className="w-5 h-5 text-blue-600" />
                <p className="font-semibold text-blue-900">Revenue Split: Smart Contract Licensing</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <p className="text-sm text-gray-700 mb-3">
                  Clone sales and licensing revenue automatically distributed via blockchain smart contract:
                </p>
                <div className="grid grid-cols-4 gap-3">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">40%</p>
                    <p className="text-xs text-gray-600">Airbnb</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-600">35%</p>
                    <p className="text-xs text-gray-600">Berber Family</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">10%</p>
                    <p className="text-xs text-gray-600">Validators</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-600">15%</p>
                    <p className="text-xs text-gray-600">Platform</p>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mt-3 text-center">
                  Local hosts receive higher percentage (35%) due to co-creator status and cultural contribution
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="font-semibold text-gray-900 mb-3">Published Across:</p>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-gray-50 rounded-lg p-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mb-1" />
                  <p className="text-sm font-medium text-gray-900">POV Feed</p>
                  <p className="text-xs text-gray-600">Travel category</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mb-1" />
                  <p className="text-sm font-medium text-gray-900">TrendMap</p>
                  <p className="text-xs text-gray-600">Morocco region</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mb-1" />
                  <p className="text-sm font-medium text-gray-900">Clone Commerce</p>
                  <p className="text-xs text-gray-600">Booking enabled</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setCurrentStep('results')}
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
            >
              View Campaign Results →
            </button>
          </div>
        )}

        {currentStep === 'results' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-12 h-12" />
                <div>
                  <h3 className="text-2xl font-bold">Stage 6: Campaign Results</h3>
                  <p className="text-green-100">Authentic partnership drives success</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-sm text-green-100 mb-1">Bookings Generated</p>
                  <p className="text-4xl font-bold">3,847</p>
                  <p className="text-xs text-green-100 mt-1">Desert homestays</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-sm text-green-100 mb-1">Campaign Reach</p>
                  <p className="text-4xl font-bold">5.2M</p>
                  <p className="text-xs text-green-100 mt-1">Users reached</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-sm text-green-100 mb-1">Sentiment</p>
                  <p className="text-4xl font-bold">96%</p>
                  <p className="text-xs text-green-100 mt-1">Positive reception</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/20 rounded-lg p-3">
                  <p className="text-sm mb-1">Local Family Earnings</p>
                  <p className="text-2xl font-bold">$124K</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <p className="text-sm mb-1">Trust Score Increase</p>
                  <p className="text-2xl font-bold">+35</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <p className="font-semibold text-green-900">✅ With Quality Control</p>
                </div>
                <ul className="text-sm text-green-800 space-y-2">
                  <li>• Sacred sites properly respected</li>
                  <li>• Berber family co-created content</li>
                  <li>• Local storytelling centered</li>
                  <li>• $124K directly to host family</li>
                  <li>• 96% positive community sentiment</li>
                  <li>• Featured as ethical tourism model</li>
                  <li>• Trust score +35 increase</li>
                  <li>• Morocco government praised approach</li>
                </ul>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <X className="w-6 h-6 text-red-600" />
                  <p className="font-semibold text-red-900">❌ Without System</p>
                </div>
                <ul className="text-sm text-red-800 space-y-2">
                  <li>• Film inside mosque without permission</li>
                  <li>• "Cultural exploitation" accusations</li>
                  <li>• "Airbnb monetizes sacred culture"</li>
                  <li>• Local community boycott</li>
                  <li>• Islamic community international criticism</li>
                  <li>• Morocco government investigation</li>
                  <li>• Campaign pulled + public apology</li>
                  <li>• Long-term reputation damage</li>
                </ul>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h4 className="font-bold text-gray-900 mb-4">Key Success Factors:</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="font-medium text-gray-900 mb-1">1. Sacred Site Protocols</p>
                    <p className="text-sm text-gray-700">AI + Council caught religious context early, prevented violations</p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="font-medium text-gray-900 mb-1">2. Local Co-Creation</p>
                    <p className="text-sm text-gray-700">Berber family positioned as storytellers, not subjects</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="font-medium text-gray-900 mb-1">3. Cultural Council Review</p>
                    <p className="text-sm text-gray-700">Highest oversight for religious context ensured respect</p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="font-medium text-gray-900 mb-1">4. Revenue Partnership</p>
                    <p className="text-sm text-gray-700">Transparent smart contract split (35% to local hosts)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
              <h4 className="text-lg font-bold mb-3">Cultural Council Impact</h4>
              <p className="text-sm text-gray-300 mb-4">
                This campaign demonstrates why the Cultural Council exists. Religious and sacred contexts require the highest
                level of cultural expertise. The Council's involvement ensured:
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white/10 rounded-lg p-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mb-2" />
                  <p className="text-white font-medium mb-1">Religious Sensitivity</p>
                  <p className="text-gray-400">Islamic sacred spaces properly respected</p>
                </div>
                <div className="bg-white/10 rounded-lg p-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mb-2" />
                  <p className="text-white font-medium mb-1">Indigenous Rights</p>
                  <p className="text-gray-400">Berber traditions honored and compensated</p>
                </div>
                <div className="bg-white/10 rounded-lg p-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mb-2" />
                  <p className="text-white font-medium mb-1">Government Relations</p>
                  <p className="text-gray-400">Morocco authorities praised approach</p>
                </div>
                <div className="bg-white/10 rounded-lg p-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mb-2" />
                  <p className="text-white font-medium mb-1">Community Trust</p>
                  <p className="text-gray-400">Local families economically empowered</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
