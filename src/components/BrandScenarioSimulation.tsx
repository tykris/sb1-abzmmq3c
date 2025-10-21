import { useState } from 'react';
import { AlertTriangle, CheckCircle, X, Award, TrendingUp, DollarSign, Users, Sparkles, ShoppingBag, Utensils, Home } from 'lucide-react';

type Industry = 'luxury_fashion' | 'food_dining' | 'travel_hospitality';

interface ScenarioData {
  brand: string;
  location: string;
  industry: Industry;
  campaignTitle: string;
  campaignGoal: string;
  culturalStakes: 'high' | 'medium' | 'low';
  aiScanFlags: string[];
  cliqueVote: {
    authentic: number;
    needsContext: number;
    feelsOff: number;
    toneDeal: number;
    percentage: number;
  };
  cliqueFeedback: string[];
  ambassadorReview: {
    name: string;
    expertise: string;
    advice: string;
    decision: 'approve' | 'suggest_edits' | 'reject';
  };
  publishOutcome: 'approved' | 'rejected';
  badges: string[];
  revenueSplit: {
    brand: number;
    localCreators: number;
    validators: number;
    platform: number;
  };
  withoutSystem: string;
}

export default function BrandScenarioSimulation() {
  const [selectedScenario, setSelectedScenario] = useState<Industry>('luxury_fashion');
  const [currentStep, setCurrentStep] = useState<'overview' | 'ai_scan' | 'clique' | 'ambassador' | 'result'>('overview');

  const scenarios: Record<Industry, ScenarioData> = {
    luxury_fashion: {
      brand: 'Dior',
      location: 'Lagos, Nigeria',
      industry: 'luxury_fashion',
      campaignTitle: 'POV: Lagos Street Elegance',
      campaignGoal: 'Highlight Dior tailoring with Nigerian street culture',
      culturalStakes: 'high',
      aiScanFlags: ['Aso Oke traditional fabric', 'Ankara patterns', 'Lagos street market culture', 'Sacred textile references'],
      cliqueVote: {
        authentic: 9,
        needsContext: 2,
        feelsOff: 1,
        toneDeal: 0,
        percentage: 72,
      },
      cliqueFeedback: [
        'Ask for more street-level shots showing real market context',
        'Feature Lagos artisans prominently in the campaign',
        'Show collaboration process behind-the-scenes',
      ],
      ambassadorReview: {
        name: 'Chimamanda N.',
        expertise: 'Nigerian Fashion & Cultural Heritage Expert',
        advice: 'Remove sacred textile references (Aso Oke ceremonial patterns). These are reserved for specific traditional ceremonies. Replace with contemporary Ankara designs.',
        decision: 'suggest_edits',
      },
      publishOutcome: 'approved',
      badges: ['Culturally Endorsed', 'Community Favorite', 'Ethical Partner'],
      revenueSplit: {
        brand: 50,
        localCreators: 20,
        validators: 10,
        platform: 20,
      },
      withoutSystem: 'Dior risks appropriation backlash. Community outrage over sacred textile misuse. Campaign pulled within 48 hours. Brand reputation damage.',
    },
    food_dining: {
      brand: "McDonald's",
      location: 'Tokyo, Japan',
      industry: 'food_dining',
      campaignTitle: 'POV: Teriyaki Meets Golden Arches',
      campaignGoal: 'Fusion of Japanese culinary tradition with McDonald\'s menu',
      culturalStakes: 'medium',
      aiScanFlags: ['Teriyaki preparation methods', 'Traditional Japanese plating', 'Tea ceremony aesthetics', 'Washoku UNESCO heritage'],
      cliqueVote: {
        authentic: 7,
        needsContext: 4,
        feelsOff: 2,
        toneDeal: 1,
        percentage: 58,
      },
      cliqueFeedback: [
        'Avoid showing Western chefs preparing traditional Japanese dishes',
        'Partner with local Tokyo chefs for credibility',
        'Don\'t trivialize tea ceremony aesthetics for fast food marketing',
      ],
      ambassadorReview: {
        name: 'Chef Takashi Yamamoto',
        expertise: 'Culinary Ambassador & Washoku Heritage Advocate',
        advice: 'Significant issues. Tea ceremony should not be used to sell burgers. This crosses into sacred cultural practice. Recommend focusing on modern fusion food culture instead of traditional ceremonies.',
        decision: 'reject',
      },
      publishOutcome: 'rejected',
      badges: [],
      revenueSplit: {
        brand: 0,
        localCreators: 0,
        validators: 0,
        platform: 0,
      },
      withoutSystem: 'McDonald\'s faces severe backlash in Japan. Disrespectful use of tea ceremony imagery. Boycotts organized. International media coverage of cultural insensitivity.',
    },
    travel_hospitality: {
      brand: 'Airbnb',
      location: 'Marrakech, Morocco',
      industry: 'travel_hospitality',
      campaignTitle: 'POV: Riad Revival Experience',
      campaignGoal: 'Showcase traditional Moroccan riads renovated as Airbnb stays',
      culturalStakes: 'high',
      aiScanFlags: ['Traditional riad architecture', 'Moroccan tilework (zellij)', 'Islamic geometric patterns', 'Local artisan craftsmanship'],
      cliqueVote: {
        authentic: 10,
        needsContext: 2,
        feelsOff: 0,
        toneDeal: 0,
        percentage: 83,
      },
      cliqueFeedback: [
        'Perfect! Shows real collaboration with local artisans',
        'Feature the restoration process and artisan interviews',
        'Highlight revenue-sharing model with Marrakech families',
      ],
      ambassadorReview: {
        name: 'Fatima El-Amrani',
        expertise: 'Moroccan Architecture & Heritage Preservation Expert',
        advice: 'Excellent work. Airbnb has authentically partnered with local families and artisans. The campaign respects traditional architecture while showing economic benefit to the community. Approved with high endorsement.',
        decision: 'approve',
      },
      publishOutcome: 'approved',
      badges: ['Culturally Endorsed', 'Heritage Partner', 'Community Impact'],
      revenueSplit: {
        brand: 45,
        localCreators: 25,
        validators: 10,
        platform: 20,
      },
      withoutSystem: 'Risk of gentrification criticism. Accusation of exploiting traditional spaces for profit without community benefit. Local displacement concerns.',
    },
  };

  const currentScenario = scenarios[selectedScenario];

  const getIndustryIcon = (industry: Industry) => {
    switch (industry) {
      case 'luxury_fashion':
        return <ShoppingBag className="w-6 h-6" />;
      case 'food_dining':
        return <Utensils className="w-6 h-6" />;
      case 'travel_hospitality':
        return <Home className="w-6 h-6" />;
    }
  };

  const getStakesColor = (stakes: string) => {
    switch (stakes) {
      case 'high':
        return 'text-red-700 bg-red-100 border-red-300';
      case 'medium':
        return 'text-yellow-700 bg-yellow-100 border-yellow-300';
      case 'low':
        return 'text-green-700 bg-green-100 border-green-300';
      default:
        return 'text-gray-700 bg-gray-100 border-gray-300';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Multi-Scenario Brand Quality Control Simulation</h2>
            <p className="text-sm text-gray-600">Stress-test the system across different industries and cultural contexts</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <button
            onClick={() => { setSelectedScenario('luxury_fashion'); setCurrentStep('overview'); }}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedScenario === 'luxury_fashion'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-blue-300'
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                selectedScenario === 'luxury_fashion' ? 'bg-blue-500' : 'bg-gray-100'
              }`}>
                <ShoppingBag className={`w-5 h-5 ${selectedScenario === 'luxury_fashion' ? 'text-white' : 'text-gray-600'}`} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">Luxury Fashion</p>
                <p className="text-xs text-gray-600">Dior in Lagos</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded-full">High Stakes</span>
            </div>
          </button>

          <button
            onClick={() => { setSelectedScenario('food_dining'); setCurrentStep('overview'); }}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedScenario === 'food_dining'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-blue-300'
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                selectedScenario === 'food_dining' ? 'bg-blue-500' : 'bg-gray-100'
              }`}>
                <Utensils className={`w-5 h-5 ${selectedScenario === 'food_dining' ? 'text-white' : 'text-gray-600'}`} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">Food & Dining</p>
                <p className="text-xs text-gray-600">McDonald's in Tokyo</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full">Medium Stakes</span>
            </div>
          </button>

          <button
            onClick={() => { setSelectedScenario('travel_hospitality'); setCurrentStep('overview'); }}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedScenario === 'travel_hospitality'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-blue-300'
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                selectedScenario === 'travel_hospitality' ? 'bg-blue-500' : 'bg-gray-100'
              }`}>
                <Home className={`w-5 h-5 ${selectedScenario === 'travel_hospitality' ? 'text-white' : 'text-gray-600'}`} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">Travel & Hospitality</p>
                <p className="text-xs text-gray-600">Airbnb in Marrakech</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded-full">High Stakes</span>
            </div>
          </button>
        </div>

        <div className="flex items-center gap-2 mb-6">
          {['overview', 'ai_scan', 'clique', 'ambassador', 'result'].map((step, index) => (
            <button
              key={step}
              onClick={() => setCurrentStep(step as any)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentStep === step
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {step === 'overview' && 'Overview'}
              {step === 'ai_scan' && 'AI Scan'}
              {step === 'clique' && 'Clique Test'}
              {step === 'ambassador' && 'Ambassador'}
              {step === 'result' && 'Result'}
            </button>
          ))}
        </div>

        {currentStep === 'overview' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                {getIndustryIcon(currentScenario.industry)}
                <div>
                  <h3 className="text-2xl font-bold">{currentScenario.brand}</h3>
                  <p className="text-gray-300">{currentScenario.location}</p>
                </div>
              </div>
              <p className="text-lg mb-2">{currentScenario.campaignTitle}</p>
              <p className="text-gray-300 text-sm">{currentScenario.campaignGoal}</p>
            </div>

            <div className={`border-2 rounded-lg p-4 ${getStakesColor(currentScenario.culturalStakes)}`}>
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5" />
                <p className="font-semibold capitalize">Cultural Stakes: {currentScenario.culturalStakes}</p>
              </div>
              <p className="text-sm">
                {currentScenario.culturalStakes === 'high' && 'High risk of cultural appropriation. Sacred traditions involved. Strong community oversight required.'}
                {currentScenario.culturalStakes === 'medium' && 'Moderate cultural sensitivity. Traditional practices referenced. Community input valuable.'}
                {currentScenario.culturalStakes === 'low' && 'Lower cultural risk. Modern interpretations. Standard review sufficient.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="font-semibold text-blue-900 mb-2">With Quality Control System:</p>
                <p className="text-sm text-blue-800">
                  Multi-layer validation catches issues early. Community + experts guide authentic representation. Fair compensation ensures local benefit.
                </p>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="font-semibold text-red-900 mb-2">Without System:</p>
                <p className="text-sm text-red-800">{currentScenario.withoutSystem}</p>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'ai_scan' && (
          <div className="space-y-4">
            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-8 h-8 text-yellow-600" />
                <div>
                  <h3 className="text-xl font-bold text-yellow-900">AI Authenticity Scan Results</h3>
                  <p className="text-sm text-yellow-700">Cultural content detected - Attribution required</p>
                </div>
              </div>

              <div className="bg-white border border-yellow-300 rounded-lg p-4 mb-4">
                <p className="font-medium text-gray-900 mb-3">Detected Cultural Elements:</p>
                <div className="space-y-2">
                  {currentScenario.aiScanFlags.map((flag, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 bg-yellow-50 rounded-lg">
                      <AlertTriangle className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                      <span className="text-sm text-gray-900">{flag}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <X className="w-5 h-5 text-red-600" />
                  <p className="font-semibold text-red-900">Cannot Publish Without Attribution</p>
                </div>
                <p className="text-sm text-red-800">
                  {currentScenario.aiScanFlags.length} cultural elements flagged. Brand must add proper attribution and collaborate with local experts before proceeding.
                </p>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'clique' && (
          <div className="space-y-4">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-8 h-8 text-purple-600" />
                <div>
                  <h3 className="text-xl font-bold text-purple-900">Clique+ Community Test</h3>
                  <p className="text-sm text-purple-700">Local validators review campaign authenticity</p>
                </div>
              </div>

              <div className="bg-white border border-purple-200 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <p className="font-semibold text-gray-900">Community Vote Results</p>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Approval Rate</p>
                    <p className="text-3xl font-bold text-purple-600">{currentScenario.cliqueVote.percentage}%</p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-3 mb-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                    <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-1" />
                    <p className="text-2xl font-bold text-green-700">{currentScenario.cliqueVote.authentic}</p>
                    <p className="text-xs text-gray-600">Authentic</p>
                  </div>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-center">
                    <AlertTriangle className="w-6 h-6 text-yellow-600 mx-auto mb-1" />
                    <p className="text-2xl font-bold text-yellow-700">{currentScenario.cliqueVote.needsContext}</p>
                    <p className="text-xs text-gray-600">Needs Context</p>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
                    <X className="w-6 h-6 text-red-600 mx-auto mb-1" />
                    <p className="text-2xl font-bold text-red-700">{currentScenario.cliqueVote.feelsOff}</p>
                    <p className="text-xs text-gray-600">Feels Off</p>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
                    <X className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                    <p className="text-2xl font-bold text-gray-700">{currentScenario.cliqueVote.toneDeal}</p>
                    <p className="text-xs text-gray-600">Tone-Deaf</p>
                  </div>
                </div>

                <div className={`rounded-lg p-3 ${
                  currentScenario.cliqueVote.percentage >= 70 ? 'bg-green-50' : 'bg-yellow-50'
                }`}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-700">Minimum Threshold Required:</span>
                    <span className="font-medium text-gray-900">70% Authentic or Above</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${currentScenario.cliqueVote.percentage >= 70 ? 'bg-green-500' : 'bg-yellow-500'}`}
                      style={{ width: `${currentScenario.cliqueVote.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    {currentScenario.cliqueVote.percentage >= 70
                      ? `✅ Passed threshold at ${currentScenario.cliqueVote.percentage}%`
                      : `⚠️ Below threshold at ${currentScenario.cliqueVote.percentage}% - Ambassador review required`}
                  </p>
                </div>
              </div>

              <div className="bg-white border border-purple-200 rounded-lg p-4">
                <p className="font-semibold text-purple-900 mb-3">Community Feedback:</p>
                <div className="space-y-2">
                  {currentScenario.cliqueFeedback.map((feedback, i) => (
                    <div key={i} className="flex items-start gap-2 p-2 bg-purple-50 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feedback}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'ambassador' && (
          <div className="space-y-4">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-8 h-8 text-orange-600" />
                <div>
                  <h3 className="text-xl font-bold text-orange-900">Cultural Ambassador Review</h3>
                  <p className="text-sm text-orange-700">Expert validation and guidance</p>
                </div>
              </div>

              <div className="bg-white border border-orange-200 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
                    <Award className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{currentScenario.ambassadorReview.name}</p>
                    <p className="text-sm text-gray-600">{currentScenario.ambassadorReview.expertise}</p>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <p className="text-sm font-medium text-blue-900 mb-2">Ambassador Advice:</p>
                  <p className="text-sm text-gray-700 italic">{currentScenario.ambassadorReview.advice}</p>
                </div>

                <div className={`rounded-lg p-4 border-2 ${
                  currentScenario.ambassadorReview.decision === 'approve' ? 'bg-green-50 border-green-500' :
                  currentScenario.ambassadorReview.decision === 'suggest_edits' ? 'bg-yellow-50 border-yellow-500' :
                  'bg-red-50 border-red-500'
                }`}>
                  <div className="flex items-center gap-2">
                    {currentScenario.ambassadorReview.decision === 'approve' && <CheckCircle className="w-6 h-6 text-green-600" />}
                    {currentScenario.ambassadorReview.decision === 'suggest_edits' && <AlertTriangle className="w-6 h-6 text-yellow-600" />}
                    {currentScenario.ambassadorReview.decision === 'reject' && <X className="w-6 h-6 text-red-600" />}
                    <div>
                      <p className="font-semibold text-gray-900 capitalize">
                        {currentScenario.ambassadorReview.decision === 'approve' && 'Approved ✅'}
                        {currentScenario.ambassadorReview.decision === 'suggest_edits' && 'Suggested Edits ✍️'}
                        {currentScenario.ambassadorReview.decision === 'reject' && 'Rejected ❌'}
                      </p>
                      <p className="text-sm text-gray-700">
                        {currentScenario.ambassadorReview.decision === 'approve' && 'Campaign meets cultural standards'}
                        {currentScenario.ambassadorReview.decision === 'suggest_edits' && 'Revisions needed before approval'}
                        {currentScenario.ambassadorReview.decision === 'reject' && 'Significant cultural issues - cannot proceed'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'result' && (
          <div className="space-y-4">
            {currentScenario.publishOutcome === 'approved' ? (
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-10 h-10" />
                  <div>
                    <h3 className="text-2xl font-bold">Campaign Approved!</h3>
                    <p className="text-green-100">Published with cultural certification</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  {currentScenario.badges.map((badge, i) => (
                    <div key={i} className="bg-white/20 rounded-lg p-3 text-center">
                      <Award className="w-6 h-6 mx-auto mb-1" />
                      <p className="text-sm font-medium">{badge}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white/20 rounded-lg p-4">
                  <p className="font-semibold mb-3">Revenue Split (Smart Contract):</p>
                  <div className="grid grid-cols-4 gap-2">
                    <div>
                      <p className="text-sm text-green-100">Brand</p>
                      <p className="text-2xl font-bold">{currentScenario.revenueSplit.brand}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-green-100">Creators</p>
                      <p className="text-2xl font-bold">{currentScenario.revenueSplit.localCreators}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-green-100">Validators</p>
                      <p className="text-2xl font-bold">{currentScenario.revenueSplit.validators}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-green-100">Platform</p>
                      <p className="text-2xl font-bold">{currentScenario.revenueSplit.platform}%</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <X className="w-10 h-10" />
                  <div>
                    <h3 className="text-2xl font-bold">Campaign Rejected</h3>
                    <p className="text-red-100">Cannot proceed due to cultural concerns</p>
                  </div>
                </div>

                <div className="bg-white/20 rounded-lg p-4">
                  <p className="font-semibold mb-2">System Protected Against:</p>
                  <p className="text-sm text-red-100">{currentScenario.withoutSystem}</p>
                </div>
              </div>
            )}

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h4 className="font-bold text-gray-900 mb-4">Outcome Analysis:</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="font-semibold text-green-900 mb-1">✅ With Quality Control</p>
                    <ul className="text-sm text-green-800 space-y-1">
                      <li>• Multi-layer validation catches issues</li>
                      <li>• Community + experts guide authenticity</li>
                      <li>• Fair compensation ensures local benefit</li>
                      <li>• Brand earns credibility + trust</li>
                    </ul>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="font-semibold text-red-900 mb-1">❌ Without System</p>
                    <p className="text-sm text-red-800">{currentScenario.withoutSystem}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
