import { useState } from 'react';
import { AlertTriangle, CheckCircle, X, Award, TrendingUp, DollarSign, Users, Sparkles, Utensils, BookOpen, Play, CreditCard as Edit, ShoppingBag } from 'lucide-react';

type Step = 'overview' | 'ai_scan' | 'attribution' | 'clique' | 'ambassador' | 'publish' | 'results';

export default function McDonaldsJapanScenario() {
  const [currentStep, setCurrentStep] = useState<Step>('overview');
  const [attributionText, setAttributionText] = useState('');
  const [framingRevision, setFramingRevision] = useState('tradition');

  const stepProgress = {
    overview: 0,
    ai_scan: 1,
    attribution: 2,
    clique: 3,
    ambassador: 4,
    publish: 5,
    results: 6,
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
            <Utensils className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">McDonald's in Japan: Full Quality Control Flow</h2>
            <p className="text-sm text-gray-600">Campaign: "POV: A Taste of Tradition" - Matcha Burger Launch</p>
          </div>
        </div>

        <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-yellow-700" />
            <p className="font-semibold text-yellow-900">Cultural Stakes: MEDIUM</p>
          </div>
          <p className="text-sm text-yellow-800">
            Japanese tea ceremony references detected. Sacred ritual context requires careful handling.
            Attribution and proper framing required to avoid cultural appropriation.
          </p>
        </div>

        <div className="flex items-center gap-2 mb-6">
          {(['overview', 'ai_scan', 'attribution', 'clique', 'ambassador', 'publish', 'results'] as Step[]).map((step, index) => (
            <div key={step} className="flex items-center flex-1">
              <button
                onClick={() => setCurrentStep(step)}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                  currentStep === step
                    ? 'bg-red-600 text-white'
                    : stepProgress[currentStep] > stepProgress[step]
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {step === 'overview' && '📋 Overview'}
                {step === 'ai_scan' && '🤖 AI Scan'}
                {step === 'attribution' && '✍️ Attribution'}
                {step === 'clique' && '👥 Clique Test'}
                {step === 'ambassador' && '🏆 Ambassador'}
                {step === 'publish' && '🚀 Publish'}
                {step === 'results' && '📊 Results'}
              </button>
              {index < 6 && (
                <div className={`w-4 h-0.5 ${stepProgress[currentStep] > index ? 'bg-green-500' : 'bg-gray-300'}`} />
              )}
            </div>
          ))}
        </div>

        {currentStep === 'overview' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 bg-yellow-400 rounded-lg flex items-center justify-center">
                  <span className="text-red-600 text-3xl font-black">M</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">McDonald's Japan</h3>
                  <p className="text-red-100">Tokyo, Japan</p>
                </div>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <p className="font-semibold mb-2">Campaign: "POV: A Taste of Tradition"</p>
                <p className="text-sm text-red-100">
                  Limited-time "Matcha Burger" launch. Combines traditional Japanese matcha with Western fast food.
                  Goal: Position McDonald's as respectful of Japanese culinary heritage while offering fusion innovation.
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
                  <li>• AI catches sacred tea ceremony references</li>
                  <li>• Community guides proper "fusion" framing</li>
                  <li>• Ambassador validates educational approach</li>
                  <li>• Campaign approved with "Community Validated" badge</li>
                  <li>• TasteRank™ boost for respectful messaging</li>
                  <li>• 1M+ sales with minimal backlash</li>
                </ul>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <X className="w-5 h-5 text-red-600" />
                  <p className="font-semibold text-red-900">Without System</p>
                </div>
                <ul className="text-sm text-red-800 space-y-1">
                  <li>• Launch with "tradition" framing</li>
                  <li>• Social media outrage: "Disrespects tea ceremony"</li>
                  <li>• Japanese customers organize boycott</li>
                  <li>• International media coverage of insensitivity</li>
                  <li>• Campaign pulled within 72 hours</li>
                  <li>• Brand reputation damage in Asian markets</li>
                </ul>
              </div>
            </div>

            <button
              onClick={() => setCurrentStep('ai_scan')}
              className="w-full py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700"
            >
              Start Quality Control Flow →
            </button>
          </div>
        )}

        {currentStep === 'ai_scan' && (
          <div className="space-y-4">
            <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-yellow-900">Stage 1: AI Authenticity Scan</h3>
                  <p className="text-sm text-yellow-700">Cultural content detected - Attribution required</p>
                </div>
              </div>

              <div className="bg-white border border-yellow-300 rounded-lg p-4 mb-4">
                <p className="font-medium text-gray-900 mb-3">Detected Cultural References:</p>
                <div className="space-y-3">
                  <div className="bg-red-50 border-2 border-red-300 rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-red-900">Japanese Tea Ceremony</p>
                        <p className="text-sm text-red-700">Sacred ritual context - UNESCO Intangible Cultural Heritage</p>
                        <p className="text-xs text-red-600 mt-1">Category: Traditional Japanese Customs</p>
                      </div>
                      <span className="px-3 py-1 bg-red-200 text-red-800 rounded-full text-xs font-medium">
                        HIGH SENSITIVITY
                      </span>
                    </div>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-yellow-900">Matcha Traditional Preparation</p>
                        <p className="text-sm text-yellow-700">Traditional whisking methods and ceremonial context</p>
                        <p className="text-xs text-yellow-600 mt-1">Category: Culinary Heritage</p>
                      </div>
                      <span className="px-3 py-1 bg-yellow-200 text-yellow-800 rounded-full text-xs font-medium">
                        MEDIUM SENSITIVITY
                      </span>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-300 rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-blue-900">Washoku (Japanese Cuisine)</p>
                        <p className="text-sm text-blue-700">Traditional dietary culture of the Japanese</p>
                        <p className="text-xs text-blue-600 mt-1">Category: UNESCO Heritage (2013)</p>
                      </div>
                      <span className="px-3 py-1 bg-blue-200 text-blue-800 rounded-full text-xs font-medium">
                        MEDIUM SENSITIVITY
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-300 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <p className="font-semibold text-orange-900">Severity Assessment: MEDIUM</p>
                </div>
                <p className="text-sm text-orange-800 mb-3">
                  Campaign references sacred ritual (tea ceremony) in commercial context. This requires:
                </p>
                <div className="bg-white rounded-lg p-3 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-orange-600" />
                    <span className="text-gray-700"><strong>Attribution Required:</strong> Credit Japanese tea tradition properly</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-orange-600" />
                    <span className="text-gray-700"><strong>Framing Guidance:</strong> Position as "fusion" not "tradition"</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-orange-600" />
                    <span className="text-gray-700"><strong>Educational Layer:</strong> Include brief cultural context</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-orange-600" />
                    <span className="text-gray-700"><strong>Community Review:</strong> Tokyo Foodies Clique+ validation</span>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <X className="w-5 h-5 text-red-600" />
                  <p className="font-semibold text-red-900">Cannot Publish Without Attribution</p>
                </div>
                <p className="text-sm text-red-800">
                  Sacred cultural elements detected. Brand must complete attribution template and community validation before campaign can proceed.
                </p>
              </div>
            </div>

            <button
              onClick={() => setCurrentStep('attribution')}
              className="w-full py-3 bg-yellow-600 text-white rounded-lg font-semibold hover:bg-yellow-700"
            >
              Continue to Attribution Template →
            </button>
          </div>
        )}

        {currentStep === 'attribution' && (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <Edit className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-green-900">Stage 2: Attribution Template Builder</h3>
                  <p className="text-sm text-green-700">Add proper cultural attribution to your campaign</p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-blue-900">AI-Suggested Attribution for Food/Cuisine Campaigns:</p>
                  <button
                    onClick={() => setAttributionText("Inspired by Japan's tea culture. Respectfully adapted into a new culinary POV. This is a modern fusion creation, not a traditional preparation.")}
                    className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Use Template
                  </button>
                </div>
                <div className="bg-white rounded-lg p-3 border border-blue-300">
                  <p className="text-sm text-blue-900 italic">
                    "Inspired by Japan's tea culture. Respectfully adapted into a new culinary POV. This is a modern fusion creation, not a traditional preparation."
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Attribution Statement:</label>
                <textarea
                  value={attributionText}
                  onChange={(e) => setAttributionText(e.target.value)}
                  placeholder="Enter your attribution statement..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Credit Japanese tea tradition properly. Position as "fusion" not "tradition".
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
                <p className="font-medium text-gray-900 mb-3">Attribution Requirements for Cuisine Campaigns:</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700"><strong>Acknowledge Origins:</strong> Name the cultural tradition (e.g., "Japanese tea culture")</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700"><strong>Clarify Adaptation:</strong> State this is "inspired by" not "authentic"</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700"><strong>Use "Fusion" Language:</strong> Position as modern interpretation, not traditional</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700"><strong>Show Respect:</strong> Avoid trivializing sacred practices</span>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  <p className="font-semibold text-yellow-900">Key Framing Distinction</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-red-50 border border-red-300 rounded-lg p-3">
                    <p className="text-sm font-semibold text-red-900 mb-1">❌ Avoid "Tradition" Framing:</p>
                    <p className="text-xs text-red-700">"Traditional matcha preparation" - implies authentic ceremonial practice</p>
                  </div>
                  <div className="bg-green-50 border border-green-300 rounded-lg p-3">
                    <p className="text-sm font-semibold text-green-900 mb-1">✅ Use "Fusion" Framing:</p>
                    <p className="text-xs text-green-700">"Modern fusion inspired by tea culture" - clarifies contemporary adaptation</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setCurrentStep('clique')}
                disabled={!attributionText}
                className={`w-full py-3 rounded-lg font-semibold ${
                  !attributionText
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                Submit Attribution & Continue to Clique+ Test →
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
                  <h3 className="text-xl font-bold text-purple-900">Stage 3: Clique+ Community Test</h3>
                  <p className="text-sm text-purple-700">Tokyo Foodies Clique Reviews Campaign</p>
                </div>
              </div>

              <div className="bg-white border border-purple-200 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-semibold text-gray-900">Tokyo Foodies Clique</p>
                    <p className="text-sm text-gray-600">18 food culture experts from Tokyo</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Initial Approval</p>
                    <p className="text-3xl font-bold text-yellow-600">62%</p>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                    <p className="font-semibold text-yellow-900">Issue Flagged: Framing Problem</p>
                  </div>
                  <p className="text-sm text-yellow-800 mb-3">
                    Community identified problematic language in campaign messaging:
                  </p>
                  <div className="bg-white rounded-lg p-3 space-y-2">
                    <div className="flex items-start gap-2">
                      <X className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">"Don't trivialize tea ceremony"</p>
                        <p className="text-xs text-gray-600">Using sacred ritual imagery to sell fast food is disrespectful</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <X className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">"Position as 'fusion' not 'tradition'"</p>
                        <p className="text-xs text-gray-600">Current framing suggests authentic traditional preparation</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">"Clarify this is modern culinary innovation"</p>
                        <p className="text-xs text-gray-600">Make it clear this is contemporary fusion, not ceremonial practice</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="font-semibold text-blue-900 mb-2">Recommended Framing Revision:</p>
                  <div className="bg-white rounded-lg p-3">
                    <p className="text-sm text-gray-900 mb-2"><strong>Before:</strong></p>
                    <p className="text-sm text-gray-700 mb-3 italic">"Experience traditional Japanese matcha in a new way"</p>
                    <p className="text-sm text-gray-900 mb-2"><strong>After (Fusion Framing):</strong></p>
                    <p className="text-sm text-green-700 italic font-medium">
                      "Modern fusion innovation inspired by Japan's tea culture. A respectful blend of East meets West culinary traditions."
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
                <p className="font-medium text-gray-900 mb-3">Select Campaign Framing:</p>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 bg-red-50 border-2 border-red-300 rounded-lg cursor-pointer">
                    <input
                      type="radio"
                      name="framing"
                      value="tradition"
                      checked={framingRevision === 'tradition'}
                      onChange={(e) => setFramingRevision(e.target.value)}
                      className="w-4 h-4 text-red-600"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-red-900">❌ "Tradition" Framing (Not Recommended)</p>
                      <p className="text-sm text-red-700">Implies authentic ceremonial practice - will likely be rejected</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-green-50 border-2 border-green-500 rounded-lg cursor-pointer">
                    <input
                      type="radio"
                      name="framing"
                      value="fusion"
                      checked={framingRevision === 'fusion'}
                      onChange={(e) => setFramingRevision(e.target.value)}
                      className="w-4 h-4 text-green-600"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-green-900">✅ "Fusion with Respect" Framing (Recommended)</p>
                      <p className="text-sm text-green-700">Clarifies modern adaptation - shows cultural sensitivity</p>
                    </div>
                  </label>
                </div>
              </div>

              <button
                onClick={() => setCurrentStep('ambassador')}
                disabled={framingRevision !== 'fusion'}
                className={`w-full py-3 rounded-lg font-semibold ${
                  framingRevision !== 'fusion'
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-purple-600 text-white hover:bg-purple-700'
                }`}
              >
                {framingRevision !== 'fusion' ? 'Select Fusion Framing to Continue' : 'Submit Revision to Ambassador →'}
              </button>
            </div>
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
                  <h3 className="text-xl font-bold text-orange-900">Stage 4: Ambassador Review</h3>
                  <p className="text-sm text-orange-700">Japanese Cultural Ambassador validates revised framing</p>
                </div>
              </div>

              <div className="bg-white border border-orange-200 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
                    <Award className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Chef Takashi Yamamoto</p>
                    <p className="text-sm text-gray-600">Culinary Ambassador & Japanese Food Culture Expert</p>
                    <p className="text-xs text-gray-500 mt-1">UNESCO Washoku Heritage Advocate</p>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <p className="text-sm font-medium text-blue-900 mb-2">Ambassador Review Statement:</p>
                  <p className="text-sm text-gray-700 italic">
                    "Excellent revision by McDonald's Japan. The updated 'Fusion with Respect' framing appropriately positions this as modern culinary innovation rather than claiming traditional authenticity. The attribution statement properly credits Japanese tea culture while clarifying this is a contemporary adaptation. The educational layer about tea ceremony context shows genuine respect for cultural heritage. This campaign demonstrates how global brands can engage with local traditions responsibly. Approved with endorsement."
                  </p>
                </div>

                <div className="bg-green-50 border-2 border-green-500 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                    <div>
                      <p className="text-lg font-bold text-green-900">✅ Approved: "Fusion with Respect"</p>
                      <p className="text-sm text-green-700">Campaign meets cultural standards and respects sacred traditions</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
                <p className="font-semibold text-green-900 mb-3">Badges & Incentives Earned:</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white border-2 border-green-500 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <p className="font-medium text-green-900">Community Validated</p>
                    </div>
                    <p className="text-xs text-green-700">Approved by Tokyo Foodies Clique</p>
                  </div>
                  <div className="bg-white border border-green-300 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <BookOpen className="w-5 h-5 text-green-600" />
                      <p className="font-medium text-green-900">Educational Campaign</p>
                    </div>
                    <p className="text-xs text-green-700">Includes cultural context layer</p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setCurrentStep('publish')}
              className="w-full py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
            >
              Approve Campaign for Publishing →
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
                  <p className="text-green-100">Live with Community Validated badge</p>
                </div>
              </div>

              <div className="bg-white/20 rounded-lg p-4 mb-4">
                <div className="aspect-[16/9] bg-gradient-to-br from-red-500 to-yellow-400 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <Play className="w-16 h-16 text-white opacity-80" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <p className="text-sm font-medium text-gray-900">POV: A Taste of Tradition</p>
                  </div>
                  <div className="absolute top-4 right-4 flex gap-2">
                    <div className="bg-green-500 px-3 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle className="w-4 h-4 text-white" />
                      <span className="text-white text-xs font-medium">Community Validated</span>
                    </div>
                    <div className="bg-blue-500 px-3 py-1 rounded-full flex items-center gap-1">
                      <BookOpen className="w-4 h-4 text-white" />
                      <span className="text-white text-xs font-medium">Educational</span>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3">
                    <p className="text-white font-semibold text-sm mb-1">@McDonaldsJapan</p>
                    <p className="text-white text-xs">
                      {attributionText || "Inspired by Japan's tea culture. Respectfully adapted into a new culinary POV. This is a modern fusion creation, not a traditional preparation."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <TrendingUp className="w-6 h-6 mx-auto mb-1" />
                  <p className="text-2xl font-bold">3.2x</p>
                  <p className="text-xs text-green-100">TasteRank™ Boost</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <Users className="w-6 h-6 mx-auto mb-1" />
                  <p className="text-2xl font-bold">8.7M</p>
                  <p className="text-xs text-green-100">Expected Reach</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <BookOpen className="w-6 h-6 mx-auto mb-1" />
                  <p className="text-2xl font-bold">+25</p>
                  <p className="text-xs text-green-100">Trust Score</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <p className="font-semibold text-blue-900">Positive Incentive: TasteRank™ Algorithm Boost</p>
              </div>
              <p className="text-sm text-blue-800 mb-3">
                Campaign boosted in TasteRank™ because of respectful educational layer. Your POV will receive:
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-900">3.2x algorithm visibility boost</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-900">Featured in "Educational POVs" category</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-900">Priority placement in Tokyo region</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-900">+25 Trust Score (increases brand credibility)</span>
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
                <DollarSign className="w-12 h-12" />
                <div>
                  <h3 className="text-2xl font-bold">Stage 6: Campaign Results</h3>
                  <p className="text-green-100">Success with minimal backlash</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-sm text-green-100 mb-1">Total Sales</p>
                  <p className="text-4xl font-bold">1.2M+</p>
                  <p className="text-xs text-green-100 mt-1">Matcha Burgers sold</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-sm text-green-100 mb-1">Campaign Reach</p>
                  <p className="text-4xl font-bold">9.3M</p>
                  <p className="text-xs text-green-100 mt-1">Users reached</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-sm text-green-100 mb-1">Sentiment</p>
                  <p className="text-4xl font-bold">94%</p>
                  <p className="text-xs text-green-100 mt-1">Positive reception</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/20 rounded-lg p-3">
                  <p className="text-sm mb-1">Clone Rate</p>
                  <p className="text-2xl font-bold">18.4%</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <p className="text-sm mb-1">Educational Engagement</p>
                  <p className="text-2xl font-bold">2.1M</p>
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
                  <li>• Campaign sells 1.2M+ items</li>
                  <li>• 94% positive sentiment</li>
                  <li>• Framed as "fusion appreciation"</li>
                  <li>• Minimal backlash (3% negative)</li>
                  <li>• Educational layer engages 2.1M users</li>
                  <li>• TasteRank™ boost drives 3.2x visibility</li>
                  <li>• Brand trust score increases +25</li>
                  <li>• Featured as model for respectful marketing</li>
                </ul>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <X className="w-6 h-6 text-red-600" />
                  <p className="font-semibold text-red-900">❌ Without System</p>
                </div>
                <ul className="text-sm text-red-800 space-y-2">
                  <li>• Launch with "tradition" framing</li>
                  <li>• Social media outrage within 12 hours</li>
                  <li>• "McDonald's disrespects tea ceremony" trends</li>
                  <li>• Japanese customers organize boycott</li>
                  <li>• Campaign pulled within 72 hours</li>
                  <li>• International media coverage</li>
                  <li>• Brand reputation damage across Asia</li>
                  <li>• Estimated loss: $3.2M + brand equity</li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h4 className="font-bold text-blue-900 mb-4">Key Success Factors:</h4>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3">
                  <p className="font-medium text-gray-900 mb-1">1. AI Early Detection</p>
                  <p className="text-sm text-gray-700">Caught sacred tea ceremony references before launch, preventing cultural insensitivity</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <p className="font-medium text-gray-900 mb-1">2. Community-Guided Framing</p>
                  <p className="text-sm text-gray-700">Tokyo Foodies Clique+ identified "fusion" vs "tradition" distinction, saving campaign from backlash</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <p className="font-medium text-gray-900 mb-1">3. Ambassador Validation</p>
                  <p className="text-sm text-gray-700">Expert endorsement of "Fusion with Respect" approach gave campaign credibility</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <p className="font-medium text-gray-900 mb-1">4. Educational Layer Incentive</p>
                  <p className="text-sm text-gray-700">TasteRank™ algorithm boost for respectful cultural education drove 3.2x visibility</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
              <h4 className="text-lg font-bold mb-3">System Impact Summary</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-300 mb-2"><strong>Brand Benefits:</strong></p>
                  <ul className="space-y-1 text-gray-400">
                    <li>• Avoided major PR crisis</li>
                    <li>• Gained cultural credibility</li>
                    <li>• 3.2x algorithm boost</li>
                    <li>• +25 trust score increase</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-300 mb-2"><strong>Community Benefits:</strong></p>
                  <ul className="space-y-1 text-gray-400">
                    <li>• Cultural traditions protected</li>
                    <li>• Educational layer reached 2.1M</li>
                    <li>• Local validation empowered</li>
                    <li>• Sacred practices respected</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
