import { useState } from 'react';
import { Play, AlertTriangle, CheckCircle, Users, Sparkles, Award, TrendingUp, ArrowRight, MapPin, ShoppingBag, Globe, Zap, DollarSign, Archive, Clock } from 'lucide-react';
import type {
  BrandCampaignIdea,
  AIAuthenticityResult,
  CliqueTestResult,
  CliqueFeedback,
  AmbassadorReview,
  CampaignRevision,
  FinalApproval,
  PerformanceMetrics,
  RevenueDistribution,
  GeographicSales,
  CulturalMemoryCapsule,
  LOOPMemoryEvolution,
} from '../types/brandSimulation';

export default function DiorLagosSimulation() {
  const [currentPhase, setCurrentPhase] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const campaignIdea: BrandCampaignIdea = {
    brand_name: 'Dior',
    campaign_title: 'POV: Lagos Street Elegance',
    campaign_goal: 'Highlight Dior tailoring in the context of Nigerian cultural fashion during Lagos Fashion Week',
    target_location: 'Lagos, Nigeria',
    cultural_elements_referenced: ['Aso Oke fabric', 'Lagos street market', 'Ankara patterns', 'Nigerian tailoring'],
    risk_level: 'medium',
    risk_description: 'Could feel like appropriation or elitist disruption of local culture if not handled respectfully',
  };

  const aiScanResult: AIAuthenticityResult = {
    scan_id: 'ai-scan-001',
    detected_terms: ['Aso Oke fabric', 'Lagos street market', 'Ankara patterns', 'Nigerian fashion heritage'],
    cultural_flags: [
      {
        term: 'Aso Oke fabric',
        culture: 'Nigerian (Yoruba)',
        context_required: true,
        sensitivity_level: 'high',
      },
      {
        term: 'Ankara patterns',
        culture: 'West African',
        context_required: true,
        sensitivity_level: 'medium',
      },
    ],
    attribution_required: true,
    suggested_attribution: 'This campaign was created in collaboration with Lagos-based designers [Name]. Inspired by traditional Aso Oke and Ankara heritage, celebrating Nigerian craftsmanship.',
    severity_level: 'medium',
    recommendation: 'require_changes',
    authenticity_score: 62,
    concerns: [
      'References Nigerian cultural textiles without attribution',
      'Risk of appearing extractive rather than collaborative',
      'Missing local creator partnerships',
    ],
    suggestions: [
      'Partner with Lagos-based designers and artisans',
      'Add clear attribution to traditional craft origins',
      'Include shots of actual street culture and local markets',
      'Highlight Nigerian tailors and their expertise',
    ],
  };

  const cliqueTestResult: CliqueTestResult = {
    test_id: 'clique-test-001',
    clique_name: 'Lagos Fashion Curators',
    clique_location: 'Lagos, Nigeria',
    total_reviewers: 12,
    votes_authentic: 8,
    votes_feels_off: 1,
    votes_needs_context: 3,
    votes_inappropriate: 0,
    approval_rate: 67,
    top_feedback: [
      'Love the collaboration approach, but needs more local creator visibility',
      'Appreciate the attribution, but show the artisans, not just their work',
      'Include more shots of actual street culture, not just runway',
      'The Dior x Nigerian fusion works, but give credit where due',
    ],
    required_changes: [
      'Feature Lagos artisans prominently in the campaign',
      'Show street markets and local fashion scene authentically',
      'Add behind-the-scenes of collaboration process',
      'Ensure Nigerian creators share in campaign benefits',
    ],
    overall_verdict: 'needs_revision',
  };

  const cliqueFeedback: CliqueFeedback[] = [
    {
      reviewer_id: '1',
      reviewer_name: 'Adeola O.',
      reviewer_type: 'local_creator',
      vote: 'authentic',
      feedback_text: 'Beautiful collaboration! Just need to see more of the artisans who make Aso Oke possible.',
      specific_suggestions: ['Feature the weavers', 'Show market scenes', 'Share the process'],
      cultural_accuracy_rating: 4,
      would_share: true,
    },
    {
      reviewer_id: '2',
      reviewer_name: 'Chidi A.',
      reviewer_type: 'cultural_expert',
      vote: 'needs_context',
      feedback_text: 'Good intent but needs deeper context. Aso Oke is sacred for many families—explain the significance.',
      specific_suggestions: ['Add cultural education', 'Explain textile significance', 'Show respect for tradition'],
      cultural_accuracy_rating: 3,
      would_share: false,
    },
    {
      reviewer_id: '3',
      reviewer_name: 'Blessing N.',
      reviewer_type: 'fashion_tastemaker',
      vote: 'authentic',
      feedback_text: 'This is how luxury x culture should work. Just make sure profits flow back to the community.',
      specific_suggestions: ['Revenue sharing', 'Long-term partnerships', 'Community investment'],
      cultural_accuracy_rating: 5,
      would_share: true,
    },
  ];

  const revision: CampaignRevision = {
    revision_number: 1,
    changes_made: [
      'Added feature segment highlighting Lagos artisan collective',
      'Included behind-the-scenes collaboration footage',
      'Added market street scenes showing authentic fashion culture',
      'Updated attribution with specific artisan names and studios',
      'Committed to revenue sharing model with local partners',
    ],
    addressed_feedback: [
      'Featured artisans prominently',
      'Added cultural context education',
      'Showed authentic street scenes',
      'Transparent about collaboration process',
    ],
    new_attribution: 'Created in partnership with Aso Oke Collective Lagos, master artisans: Folake Coker, Nike Davies-Okundaye, and Deola Sagoe. Celebrating Nigerian textile heritage and modern tailoring excellence.',
    new_content_elements: [
      'Artisan interview segments',
      'Market walkthrough with local designers',
      'Behind-the-scenes collaboration process',
      'Cultural education module on Aso Oke significance',
    ],
    revised_at: new Date().toISOString(),
  };

  const ambassadorReview: AmbassadorReview = {
    ambassador_id: 'amb-001',
    ambassador_name: 'Chimamanda N. (Cultural Ambassador)',
    cultural_expertise: 'Nigerian Fashion & Cultural Heritage',
    endorsement_status: 'needs_revision',
    cultural_accuracy_score: 85,
    respect_score: 88,
    attribution_quality_score: 90,
    concerns_raised: ['Overuse of sacred textile patterns in final scene', 'Missing marketplace collaboration visibility'],
    required_changes: ['Replace final runway scene with marketplace collaboration shot', 'Reduce ceremonial Aso Oke usage to respectful amount'],
    ambassador_statement: 'Representation is fair and collaboration is genuine. However, avoid overuse of sacred textile patterns—some Aso Oke designs are reserved for ceremonies. Suggest replacing final scene with marketplace collaboration shot to show living culture.',
    public_endorsement: false,
  };

  const ambassadorReview2: AmbassadorReview = {
    ambassador_id: 'amb-002',
    ambassador_name: 'Chimamanda N. (Cultural Ambassador)',
    cultural_expertise: 'Nigerian Fashion & Cultural Heritage',
    endorsement_status: 'endorsed',
    cultural_accuracy_score: 95,
    respect_score: 97,
    attribution_quality_score: 93,
    concerns_raised: [],
    required_changes: [],
    ambassador_statement: 'Excellent revision! Dior has shown exceptional respect for Nigerian heritage by addressing sacred textile concerns and highlighting marketplace collaboration. This demonstrates how global brands can engage authentically with cultural traditions. Approved for Ambassador Endorsement Badge.',
    public_endorsement: true,
  };

  const revision2: CampaignRevision = {
    revision_number: 2,
    changes_made: [
      'Replaced final runway scene with Lagos marketplace collaboration footage',
      'Reduced ceremonial Aso Oke patterns to appropriate context',
      'Added interviews with textile historians explaining sacred vs everyday patterns',
      'Increased focus on living cultural exchange',
    ],
    addressed_feedback: [
      'Sacred textile patterns now used appropriately',
      'Marketplace collaboration prominently featured',
      'Educational context added for cultural sensitivity',
    ],
    new_attribution: 'Created in partnership with Aso Oke Collective Lagos, master artisans: Folake Coker, Nike Davies-Okundaye, and Deola Sagoe. Celebrating Nigerian textile heritage and modern tailoring excellence. Special thanks to Dr. Yemi Alade for cultural guidance on sacred patterns.',
    new_content_elements: [
      'Marketplace collaboration finale',
      'Textile historian interviews',
      'Sacred vs everyday pattern education',
      'Living culture showcase',
    ],
    revised_at: new Date().toISOString(),
  };

  const finalApproval: FinalApproval = {
    approved: true,
    approved_at: new Date().toISOString(),
    approval_tier: 'ambassador_certified',
    badges_earned: ['Culturally Endorsed', 'Community Favorite', 'Ethical Partner'],
    algorithm_boost_level: 'high',
    boost_multiplier: 2.5,
    estimated_reach: 3500000,
    trust_score_impact: 15,
  };

  const performanceMetrics: PerformanceMetrics = {
    views: 4200000,
    engagement_rate: 8.3,
    clone_rate: 12.7,
    community_sentiment: 'positive',
    tone_deaf_flags: 2,
    appreciation_reactions: 187000,
    creator_collaborations_generated: 47,
    revenue_generated: 2800000,
    cultural_impact_score: 88,
  };

  const revenueDistribution: RevenueDistribution = {
    total_revenue: 1200000,
    distribution: {
      brand_share: 600000,
      brand_percentage: 50,
      local_designers_share: 240000,
      local_designers_percentage: 20,
      clique_validators_share: 120000,
      clique_validators_percentage: 10,
      platform_share: 240000,
      platform_percentage: 20,
    },
    beneficiaries: [
      { type: 'brand', name: 'Dior', amount: 600000, percentage: 50 },
      { type: 'designer', name: 'Folake Coker', amount: 80000, percentage: 6.67 },
      { type: 'designer', name: 'Nike Davies-Okundaye', amount: 80000, percentage: 6.67 },
      { type: 'designer', name: 'Deola Sagoe', amount: 80000, percentage: 6.67 },
      { type: 'validator', name: 'Lagos Fashion Curators (Clique+)', amount: 120000, percentage: 10 },
      { type: 'platform', name: 'FinePOSEY', amount: 240000, percentage: 20 },
    ],
    smart_contract_id: 'SC-DIOR-LAGOS-001',
    distribution_status: 'completed',
    distributed_at: new Date().toISOString(),
  };

  const geographicSales: GeographicSales[] = [
    { location: 'Lagos, Nigeria', sales_amount: 450000, units_sold: 1200, top_items: ['Aso Oke Blazer', 'Ankara Dress', 'Street Elegance Set'] },
    { location: 'Paris, France', sales_amount: 520000, units_sold: 980, top_items: ['Designer Fusion Look', 'Cultural Collab Set'] },
    { location: 'New York, USA', sales_amount: 230000, units_sold: 650, top_items: ['Lagos Street POV', 'Nigerian Heritage Collection'] },
  ];

  const culturalMemory: CulturalMemoryCapsule = {
    capsule_id: 'MEM-DIOR-LAGOS-2025',
    campaign_title: 'POV: Lagos Street Elegance',
    brand_name: 'Dior',
    cultural_context: 'Nigerian Fashion Heritage x Luxury Tailoring during Lagos Fashion Week 2025',
    original_creators: ['Folake Coker', 'Nike Davies-Okundaye', 'Deola Sagoe'],
    cultural_advisors: ['Dr. Yemi Alade (Textile Historian)', 'Chimamanda N. (Cultural Ambassador)'],
    archival_date: new Date().toISOString(),
    license_terms: {
      reusable: true,
      attribution_required: true,
      royalty_structure: '20% to original creators, 10% to validators',
      territory_restrictions: [],
    },
    content_preserved: {
      pov_content: ['Campaign video', 'Behind-the-scenes footage', 'Artisan interviews'],
      collaboration_footage: ['Marketplace collaboration', 'Textile workshop sessions'],
      cultural_education: ['Aso Oke significance module', 'Sacred vs everyday patterns guide'],
      attribution_records: ['Full creator credits', 'Collaboration agreements', 'Revenue sharing contracts'],
    },
    future_licensing: {
      available_for_license: true,
      minimum_attribution_required: 'Must credit: Dior x Aso Oke Collective Lagos (2025)',
      ongoing_royalty_rate: 15,
      beneficiaries: ['Folake Coker', 'Nike Davies-Okundaye', 'Deola Sagoe', 'Cultural Education Fund'],
    },
  };

  const loopEvolution: LOOPMemoryEvolution = {
    original_campaign_id: 'DIOR-LAGOS-2025',
    years_elapsed: 1,
    continued_royalties: 85000,
    total_lifetime_value: 1285000,
    licensing_events: [
      {
        date: '2026-03-15',
        licensee: 'Vogue Italia',
        license_type: 'Editorial Use',
        revenue_generated: 25000,
        royalties_distributed: 5000,
      },
      {
        date: '2026-07-22',
        licensee: 'Lagos Fashion Academy',
        license_type: 'Educational',
        revenue_generated: 15000,
        royalties_distributed: 3000,
      },
      {
        date: '2026-10-10',
        licensee: 'Dior (Re-license)',
        license_type: 'Campaign Extension',
        revenue_generated: 180000,
        royalties_distributed: 27000,
      },
    ],
    cultural_impact_over_time: [
      { year: 2025, references_in_culture: 47, derivative_works: 12, educational_uses: 3 },
      { year: 2026, references_in_culture: 89, derivative_works: 28, educational_uses: 15 },
    ],
  };

  const phases = [
    {
      title: 'Phase 1: Brand Ideation',
      icon: Sparkles,
      color: 'blue',
      data: campaignIdea,
    },
    {
      title: 'Phase 2: AI Authenticity Scan',
      icon: AlertTriangle,
      color: 'yellow',
      data: aiScanResult,
    },
    {
      title: 'Phase 3: Clique+ Community Test',
      icon: Users,
      color: 'purple',
      data: { test: cliqueTestResult, feedback: cliqueFeedback },
    },
    {
      title: 'Phase 4: Campaign Revision #1',
      icon: CheckCircle,
      color: 'green',
      data: revision,
    },
    {
      title: 'Phase 5: Ambassador Validation (Round 1)',
      icon: Award,
      color: 'orange',
      data: ambassadorReview,
    },
    {
      title: 'Phase 6: Campaign Revision #2',
      icon: CheckCircle,
      color: 'green',
      data: revision2,
    },
    {
      title: 'Phase 7: Ambassador Endorsement',
      icon: Award,
      color: 'green',
      data: ambassadorReview2,
    },
    {
      title: 'Phase 8: Global Rollout',
      icon: Globe,
      color: 'blue',
      data: { type: 'global_rollout' },
    },
    {
      title: 'Phase 9: Final Approval & Launch',
      icon: TrendingUp,
      color: 'green',
      data: finalApproval,
    },
    {
      title: 'Phase 10: Positive Incentives & Results',
      icon: Zap,
      color: 'purple',
      data: performanceMetrics,
    },
    {
      title: 'Phase 11: Monetization & Royalty Distribution',
      icon: DollarSign,
      color: 'green',
      data: { revenue: revenueDistribution, sales: geographicSales },
    },
    {
      title: 'Phase 12: LOOP Memory & Evolution',
      icon: Archive,
      color: 'blue',
      data: { memory: culturalMemory, evolution: loopEvolution },
    },
  ];

  const handleNext = () => {
    if (currentPhase < phases.length - 1) {
      setCurrentPhase(currentPhase + 1);
    }
  };

  const handlePrevious = () => {
    if (currentPhase > 0) {
      setCurrentPhase(currentPhase - 1);
    }
  };

  const handlePlaySimulation = () => {
    setIsPlaying(true);
    setCurrentPhase(0);

    const interval = setInterval(() => {
      setCurrentPhase(prev => {
        if (prev >= phases.length - 1) {
          clearInterval(interval);
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3000);
  };

  const currentPhaseData = phases[currentPhase];
  const Icon = currentPhaseData.icon;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dior Lagos Campaign Simulation</h1>
            <p className="text-gray-300">Brand Quality Control System in Action</p>
          </div>
          <button
            onClick={handlePlaySimulation}
            disabled={isPlaying}
            className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 ${
              isPlaying
                ? 'bg-gray-600 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            <Play className="w-5 h-5" />
            {isPlaying ? 'Playing...' : 'Play Simulation'}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-2">
          {phases.map((phase, index) => (
            <div
              key={index}
              className={`flex-1 h-2 rounded-full transition-all ${
                index <= currentPhase ? 'bg-green-500' : 'bg-gray-700'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
          <span>Idea</span>
          <span>AI</span>
          <span>Clique</span>
          <span>Rev1</span>
          <span>Amb1</span>
          <span>Rev2</span>
          <span>Amb2</span>
          <span>Roll</span>
          <span>Launch</span>
          <span>Results</span>
          <span>$$$</span>
          <span>LOOP</span>
        </div>
      </div>

      {/* Current Phase Display */}
      <div className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden">
        <div className={`bg-${currentPhaseData.color}-50 border-b-2 border-${currentPhaseData.color}-200 px-6 py-4`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 bg-${currentPhaseData.color}-500 rounded-full flex items-center justify-center`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">{currentPhaseData.title}</h2>
          </div>
        </div>

        <div className="p-6">
          {/* Phase Content */}
          {currentPhase === 0 && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Campaign Overview</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-600">Brand:</span>
                    <span className="ml-2 text-gray-900">{campaignIdea.brand_name}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Title:</span>
                    <span className="ml-2 text-gray-900">{campaignIdea.campaign_title}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Goal:</span>
                    <p className="mt-1 text-gray-900">{campaignIdea.campaign_goal}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Location:</span>
                    <span className="ml-2 text-gray-900">{campaignIdea.target_location}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Cultural Elements</h3>
                <div className="flex flex-wrap gap-2">
                  {campaignIdea.cultural_elements_referenced.map((element, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {element}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-yellow-900">Risk Assessment: {campaignIdea.risk_level.toUpperCase()}</p>
                    <p className="text-sm text-yellow-800 mt-1">{campaignIdea.risk_description}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

{currentPhase === 1 && (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">AI Analysis Complete</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Authenticity Score:</span>
                    <span className="text-2xl font-bold text-yellow-600">{aiScanResult.authenticity_score}%</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Detected Cultural Terms:</p>
                  <div className="flex flex-wrap gap-2">
                    {aiScanResult.detected_terms.map((term, i) => (
                      <span key={i} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                        {term}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {aiScanResult.cultural_flags.map((flag, i) => (
                    <div key={i} className="bg-white border border-gray-200 rounded-lg p-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{flag.term}</p>
                          <p className="text-sm text-gray-600">{flag.culture} tradition</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          flag.sensitivity_level === 'high'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {flag.sensitivity_level} sensitivity
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="font-semibold text-yellow-900 mb-2">⚠️ Attribution Required</p>
                <p className="text-sm text-yellow-800 mb-3">Suggested Template:</p>
                <div className="bg-white border border-yellow-300 rounded-lg p-3">
                  <p className="text-sm text-gray-900 italic">{aiScanResult.suggested_attribution}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">AI Recommendations:</h3>
                <ul className="space-y-2">
                  {aiScanResult.suggestions.map((suggestion, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {currentPhase === 2 && (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{cliqueTestResult.clique_name}</h3>
                    <p className="text-sm text-gray-600">{cliqueTestResult.clique_location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Approval Rate</p>
                    <p className="text-3xl font-bold text-purple-600">{cliqueTestResult.approval_rate}%</p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  <div className="bg-green-100 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-green-700">{cliqueTestResult.votes_authentic}</p>
                    <p className="text-xs text-green-600">Authentic</p>
                  </div>
                  <div className="bg-yellow-100 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-yellow-700">{cliqueTestResult.votes_needs_context}</p>
                    <p className="text-xs text-yellow-600">Needs Context</p>
                  </div>
                  <div className="bg-red-100 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-red-700">{cliqueTestResult.votes_feels_off}</p>
                    <p className="text-xs text-red-600">Feels Off</p>
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-gray-700">{cliqueTestResult.votes_inappropriate}</p>
                    <p className="text-xs text-gray-600">Inappropriate</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Sample Community Feedback:</h3>
                <div className="space-y-3">
                  {cliqueFeedback.map((feedback, i) => (
                    <div key={i} className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium text-gray-900">{feedback.reviewer_name}</p>
                          <p className="text-xs text-gray-500 capitalize">{feedback.reviewer_type.replace('_', ' ')}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          feedback.vote === 'authentic'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {feedback.vote.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{feedback.feedback_text}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Rating:</span>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, j) => (
                            <div
                              key={j}
                              className={`w-3 h-3 rounded-full ${
                                j < feedback.cultural_accuracy_rating ? 'bg-yellow-400' : 'bg-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="font-semibold text-yellow-900 mb-2">Required Changes:</p>
                <ul className="space-y-1">
                  {cliqueTestResult.required_changes.map((change, i) => (
                    <li key={i} className="text-sm text-yellow-800 flex items-start gap-2">
                      <span>•</span>
                      <span>{change}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {currentPhase === 3 && (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="font-semibold text-green-900 mb-2">✓ Revision #{revision.revision_number} Complete</p>
                <p className="text-sm text-green-700">Campaign updated based on community feedback</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Changes Made:</h3>
                <ul className="space-y-2">
                  {revision.changes_made.map((change, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{change}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Updated Attribution:</h3>
                <p className="text-sm text-gray-700 italic">{revision.new_attribution}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">New Content Elements:</h3>
                <div className="grid grid-cols-2 gap-2">
                  {revision.new_content_elements.map((element, i) => (
                    <div key={i} className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-sm text-blue-900">{element}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentPhase === 4 && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Award className="w-8 h-8 text-orange-600" />
                  <div>
                    <h3 className="font-semibold text-orange-900">{ambassadorReview.ambassador_name}</h3>
                    <p className="text-sm text-orange-700">{ambassadorReview.cultural_expertise}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-white rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-yellow-600">{ambassadorReview.cultural_accuracy_score}</p>
                    <p className="text-xs text-gray-600">Cultural Accuracy</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-yellow-600">{ambassadorReview.respect_score}</p>
                    <p className="text-xs text-gray-600">Respect Score</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-green-600">{ambassadorReview.attribution_quality_score}</p>
                    <p className="text-xs text-gray-600">Attribution Quality</p>
                  </div>
                </div>

                <div className="px-4 py-2 rounded-full inline-flex items-center gap-2 bg-yellow-500 text-white">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="font-semibold capitalize">{ambassadorReview.endorsement_status.replace('_', ' ')}</span>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Ambassador Feedback:</h3>
                <p className="text-gray-700 leading-relaxed mb-4">{ambassadorReview.ambassador_statement}</p>

                {ambassadorReview.concerns_raised.length > 0 && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-3">
                    <h4 className="text-sm font-semibold text-yellow-900 mb-2">Concerns Raised:</h4>
                    <ul className="space-y-1">
                      {ambassadorReview.concerns_raised.map((concern, i) => (
                        <li key={i} className="text-sm text-yellow-800 flex items-start gap-2">
                          <span>•</span>
                          <span>{concern}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {ambassadorReview.required_changes.length > 0 && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <h4 className="text-sm font-semibold text-blue-900 mb-2">Required Changes:</h4>
                    <ul className="space-y-1">
                      {ambassadorReview.required_changes.map((change, i) => (
                        <li key={i} className="text-sm text-blue-800 flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span>{change}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {currentPhase === 5 && (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="font-semibold text-green-900 mb-2">✓ Revision #{revision2.revision_number} Complete</p>
                <p className="text-sm text-green-700">Campaign updated based on Ambassador feedback</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Changes Made:</h3>
                <ul className="space-y-2">
                  {revision2.changes_made.map((change, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{change}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Updated Attribution:</h3>
                <p className="text-sm text-gray-700 italic">{revision2.new_attribution}</p>
              </div>
            </div>
          )}

          {currentPhase === 6 && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Award className="w-8 h-8 text-green-600" />
                  <div>
                    <h3 className="font-semibold text-green-900">{ambassadorReview2.ambassador_name}</h3>
                    <p className="text-sm text-green-700">{ambassadorReview2.cultural_expertise}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-white rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-green-600">{ambassadorReview2.cultural_accuracy_score}</p>
                    <p className="text-xs text-gray-600">Cultural Accuracy</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-green-600">{ambassadorReview2.respect_score}</p>
                    <p className="text-xs text-gray-600">Respect Score</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-green-600">{ambassadorReview2.attribution_quality_score}</p>
                    <p className="text-xs text-gray-600">Attribution Quality</p>
                  </div>
                </div>

                <div className="px-4 py-2 rounded-full inline-flex items-center gap-2 bg-green-500 text-white mb-4">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold">ENDORSED</span>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Ambassador Statement:</h3>
                <p className="text-gray-700 leading-relaxed">{ambassadorReview2.ambassador_statement}</p>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <Award className="w-6 h-6 text-green-600" />
                  <p className="font-semibold text-green-900">Ambassador Endorsement Badge Granted!</p>
                </div>
                <p className="text-sm text-green-700 mt-1">This campaign will display the Cultural Ambassador Certification badge publicly</p>
              </div>
            </div>
          )}

          {currentPhase === 7 && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-10 h-10" />
                  <div>
                    <h3 className="text-2xl font-bold">Global Rollout Initiated</h3>
                    <p className="text-blue-100">POV published across FinePOSEY ecosystem</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white/20 rounded-lg p-3">
                    <MapPin className="w-6 h-6 mb-2" />
                    <p className="text-sm text-blue-100 mb-1">POV Feed</p>
                    <p className="text-xs text-white">Under "Global Fashion POVs"</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3">
                    <TrendingUp className="w-6 h-6 mb-2" />
                    <p className="text-sm text-blue-100 mb-1">TrendMap</p>
                    <p className="text-xs text-white">Featured on Lagos cultural map</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3">
                    <ShoppingBag className="w-6 h-6 mb-2" />
                    <p className="text-sm text-blue-100 mb-1">Clone Commerce</p>
                    <p className="text-xs text-white">One-click clone available</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Campaign Visibility:</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <Users className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">POV Feed Placement</p>
                      <p className="text-sm text-gray-600">Featured in "Global Fashion POVs" category with Ambassador badge</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                    <MapPin className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">TrendMap Snapshot</p>
                      <p className="text-sm text-gray-600">Highlighted on Lagos cultural map showing Dior x Nigerian designer collaboration</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                    <ShoppingBag className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Clone Commerce Integration</p>
                      <p className="text-sm text-gray-600">Tagged outfits available for one-click clone. Viewers can see credited Nigerian designers in tag cards.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-yellow-900 mb-1">Cultural Credit Transparency</h4>
                    <p className="text-sm text-yellow-800">
                      Every product tag displays: Folake Coker, Nike Davies-Okundaye, and Deola Sagoe as credited collaborators.
                      Viewers can click through to see artisan profiles and learn about Aso Oke heritage.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentPhase === 8 && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-12 h-12" />
                    <div>
                      <h3 className="text-2xl font-bold">Campaign Approved!</h3>
                      <p className="text-green-100">Ready for launch with {finalApproval.approval_tier} status</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-green-100">Trust Score Impact</p>
                    <p className="text-3xl font-bold">+{finalApproval.trust_score_impact}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white/20 rounded-lg p-3 text-center">
                    <p className="text-3xl font-bold">{finalApproval.boost_multiplier}x</p>
                    <p className="text-sm text-green-100">Algorithm Boost</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3 text-center">
                    <p className="text-3xl font-bold">{(finalApproval.estimated_reach / 1000000).toFixed(1)}M</p>
                    <p className="text-sm text-green-100">Est. Reach</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3 text-center">
                    <p className="text-3xl font-bold">{finalApproval.badges_earned.length}</p>
                    <p className="text-sm text-green-100">Badges Earned</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Badges Earned:</h3>
                <div className="flex flex-wrap gap-2">
                  {finalApproval.badges_earned.map((badge, i) => (
                    <div key={i} className="px-4 py-2 bg-yellow-100 border border-yellow-300 rounded-lg flex items-center gap-2">
                      <Award className="w-5 h-5 text-yellow-600" />
                      <span className="font-medium text-yellow-900">{badge}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">TasteRank™ Boost Active</h3>
                <p className="text-sm text-blue-800">
                  This campaign qualifies for <strong className="uppercase">{finalApproval.algorithm_boost_level}</strong> algorithm
                  boost due to exceptional cultural authenticity and community validation.
                </p>
              </div>
            </div>
          )}

          {currentPhase === 9 && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-6">
                <h3 className="text-2xl font-bold mb-4">Positive Incentives & Performance Results</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white/20 rounded-lg p-4">
                    <p className="text-3xl font-bold">{(performanceMetrics.views / 1000000).toFixed(1)}M</p>
                    <p className="text-sm text-green-100">Total Views</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <p className="text-3xl font-bold">{performanceMetrics.engagement_rate}%</p>
                    <p className="text-sm text-green-100">Engagement Rate</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <p className="text-3xl font-bold">{performanceMetrics.clone_rate}%</p>
                    <p className="text-sm text-green-100">Clone Rate</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <p className="text-3xl font-bold">{performanceMetrics.cultural_impact_score}</p>
                    <p className="text-sm text-green-100">Cultural Impact</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Community Response</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Sentiment</span>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium capitalize">
                        {performanceMetrics.community_sentiment}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Appreciation Reactions</span>
                      <span className="font-bold text-gray-900">{performanceMetrics.appreciation_reactions.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Tone-Deaf Flags</span>
                      <span className="font-bold text-green-600">{performanceMetrics.tone_deaf_flags}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Business Impact</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Revenue Generated</span>
                      <span className="font-bold text-gray-900">${(performanceMetrics.revenue_generated / 1000000).toFixed(1)}M</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Creator Collaborations</span>
                      <span className="font-bold text-gray-900">{performanceMetrics.creator_collaborations_generated}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">ROI</span>
                      <span className="font-bold text-green-600">↑ {((performanceMetrics.revenue_generated / 500000 - 1) * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-green-900 mb-1">Success: Revenue + Cultural Authenticity</h4>
                    <p className="text-sm text-green-800">
                      Dior achieved strong ROI ({((performanceMetrics.revenue_generated / 500000 - 1) * 100).toFixed(0)}% return) while maintaining
                      high cultural respect (88 cultural impact score, only 2 tone-deaf flags from 4.2M views).
                      This campaign demonstrates how brands can succeed commercially without compromising cultural authenticity.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="w-8 h-8 text-yellow-600" />
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Featured Case Study</h4>
                    <p className="text-gray-600">FinePOSEY Global Showcase</p>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 mb-4">
                  <h5 className="font-semibold text-gray-900 mb-2">"Dior Bridges Luxury and Lagos Street Culture"</h5>
                  <p className="text-sm text-gray-700 mb-3">
                    This campaign showcases exemplary brand-culture collaboration: Dior worked directly with Lagos artisans,
                    respected sacred textile traditions, ensured community benefit through revenue sharing, and earned Ambassador
                    certification. The result: 460% ROI with 88 cultural impact score.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Community Benefit</span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">Authentic Collaboration</span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">Cultural Respect</span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">Strong ROI</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-lg p-3 text-center">
                    <Award className="w-6 h-6 text-yellow-600 mx-auto mb-1" />
                    <p className="text-xs text-gray-600 mb-1">Badges Earned</p>
                    <p className="font-bold text-gray-900">3</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 text-center">
                    <TrendingUp className="w-6 h-6 text-green-600 mx-auto mb-1" />
                    <p className="text-xs text-gray-600 mb-1">TasteRank Boost</p>
                    <p className="font-bold text-gray-900">2.5x</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 text-center">
                    <Sparkles className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                    <p className="text-xs text-gray-600 mb-1">Trust Score</p>
                    <p className="font-bold text-gray-900">+15</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 text-center">
                    <Users className="w-6 h-6 text-purple-600 mx-auto mb-1" />
                    <p className="text-xs text-gray-600 mb-1">Global Reach</p>
                    <p className="font-bold text-gray-900">23 countries</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentPhase === 10 && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <DollarSign className="w-10 h-10" />
                  <div>
                    <h3 className="text-2xl font-bold">Monetization & Royalty Distribution</h3>
                    <p className="text-green-100">Smart contract auto-routes revenue fairly</p>
                  </div>
                </div>

                <div className="bg-white/20 rounded-lg p-4 mb-4">
                  <div className="text-center mb-2">
                    <p className="text-sm text-green-100 mb-1">Total Clone Sales Revenue</p>
                    <p className="text-5xl font-bold">${(revenueDistribution.total_revenue / 1000000).toFixed(1)}M</p>
                  </div>
                  <p className="text-xs text-green-100 text-center">Smart Contract: {revenueDistribution.smart_contract_id}</p>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  <div className="bg-white/20 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold">{revenueDistribution.distribution.brand_percentage}%</p>
                    <p className="text-xs text-green-100">Dior</p>
                    <p className="text-sm font-bold mt-1">${(revenueDistribution.distribution.brand_share / 1000).toFixed(0)}K</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold">{revenueDistribution.distribution.local_designers_percentage}%</p>
                    <p className="text-xs text-green-100">Local Designers</p>
                    <p className="text-sm font-bold mt-1">${(revenueDistribution.distribution.local_designers_share / 1000).toFixed(0)}K</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold">{revenueDistribution.distribution.clique_validators_percentage}%</p>
                    <p className="text-xs text-green-100">Clique+ Validators</p>
                    <p className="text-sm font-bold mt-1">${(revenueDistribution.distribution.clique_validators_share / 1000).toFixed(0)}K</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold">{revenueDistribution.distribution.platform_percentage}%</p>
                    <p className="text-xs text-green-100">FinePOSEY</p>
                    <p className="text-sm font-bold mt-1">${(revenueDistribution.distribution.platform_share / 1000).toFixed(0)}K</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Beneficiary Distribution:</h4>
                <div className="space-y-2">
                  {revenueDistribution.beneficiaries.map((beneficiary, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          beneficiary.type === 'brand' ? 'bg-blue-100' :
                          beneficiary.type === 'designer' ? 'bg-green-100' :
                          beneficiary.type === 'validator' ? 'bg-purple-100' :
                          'bg-gray-100'
                        }`}>
                          {beneficiary.type === 'brand' && <ShoppingBag className="w-5 h-5 text-blue-600" />}
                          {beneficiary.type === 'designer' && <Users className="w-5 h-5 text-green-600" />}
                          {beneficiary.type === 'validator' && <CheckCircle className="w-5 h-5 text-purple-600" />}
                          {beneficiary.type === 'platform' && <Sparkles className="w-5 h-5 text-gray-600" />}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{beneficiary.name}</p>
                          <p className="text-xs text-gray-500 capitalize">{beneficiary.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">${beneficiary.amount.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">{beneficiary.percentage.toFixed(2)}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Geographic Sales Breakdown:</h4>
                <div className="space-y-3">
                  {geographicSales.map((sale, i) => (
                    <div key={i} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-600" />
                          <span className="font-medium text-gray-900">{sale.location}</span>
                        </div>
                        <span className="font-bold text-gray-900">${sale.sales_amount.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{sale.units_sold} units sold</span>
                        <span className="text-gray-500">Top: {sale.top_items[0]}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-green-900 mb-1">Fair Revenue Distribution Complete</h4>
                    <p className="text-sm text-green-800">
                      Both Dior and Lagos culture directly profit from the campaign. Smart contracts auto-routed
                      $240K to local designers, $120K to Clique+ validators who validated the POV. Everyone wins.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentPhase === 11 && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Archive className="w-10 h-10" />
                  <div>
                    <h3 className="text-2xl font-bold">LOOP™ Memory & Cultural Evolution</h3>
                    <p className="text-blue-100">Campaign archived as Cultural Memory Capsule</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white/20 rounded-lg p-3 text-center">
                    <Clock className="w-6 h-6 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{loopEvolution.years_elapsed} Year</p>
                    <p className="text-xs text-blue-100">Since Launch</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3 text-center">
                    <DollarSign className="w-6 h-6 mx-auto mb-2" />
                    <p className="text-2xl font-bold">${(loopEvolution.continued_royalties / 1000).toFixed(0)}K</p>
                    <p className="text-xs text-blue-100">Continued Royalties</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3 text-center">
                    <TrendingUp className="w-6 h-6 mx-auto mb-2" />
                    <p className="text-2xl font-bold">${(loopEvolution.total_lifetime_value / 1000000).toFixed(2)}M</p>
                    <p className="text-xs text-blue-100">Total Lifetime Value</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Cultural Memory Capsule:</h4>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-3">
                  <div className="flex items-center gap-2 mb-3">
                    <Archive className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-blue-900">ID: {culturalMemory.capsule_id}</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2"><strong>Context:</strong> {culturalMemory.cultural_context}</p>
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Original Creators:</p>
                      <div className="space-y-1">
                        {culturalMemory.original_creators.map((creator, i) => (
                          <p key={i} className="text-sm text-gray-900">• {creator}</p>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Cultural Advisors:</p>
                      <div className="space-y-1">
                        {culturalMemory.cultural_advisors.map((advisor, i) => (
                          <p key={i} className="text-sm text-gray-900">• {advisor}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <h5 className="text-sm font-semibold text-green-900 mb-2">Future Licensing Terms:</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">Available for License:</span>
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">Ongoing Royalty Rate:</span>
                      <span className="font-medium text-green-900">{culturalMemory.future_licensing.ongoing_royalty_rate}%</span>
                    </div>
                    <p className="text-xs text-gray-600 italic mt-2">
                      {culturalMemory.future_licensing.minimum_attribution_required}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Licensing Events (Year 2):</h4>
                <div className="space-y-3">
                  {loopEvolution.licensing_events.map((event, i) => (
                    <div key={i} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{event.licensee}</span>
                        <span className="text-sm font-bold text-green-600">${event.revenue_generated.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{event.license_type}</span>
                        <span className="text-gray-500">Royalties: ${event.royalties_distributed.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-yellow-900 mb-1">Nigerian Designers Continue to Benefit</h4>
                    <p className="text-sm text-yellow-800 mb-3">
                      One year later, Dior can re-license the campaign with attribution intact. Nigerian designers
                      benefit from continued royalties. Campaign becomes part of global cultural history.
                    </p>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-white rounded-lg p-2 text-center">
                        <p className="text-lg font-bold text-gray-900">89</p>
                        <p className="text-xs text-gray-600">Cultural References (2026)</p>
                      </div>
                      <div className="bg-white rounded-lg p-2 text-center">
                        <p className="text-lg font-bold text-gray-900">28</p>
                        <p className="text-xs text-gray-600">Derivative Works</p>
                      </div>
                      <div className="bg-white rounded-lg p-2 text-center">
                        <p className="text-lg font-bold text-gray-900">15</p>
                        <p className="text-xs text-gray-600">Educational Uses</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
                <h4 className="text-xl font-bold mb-4">Key Learnings from Simulation</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-200"><strong className="text-white">Multi-layer validation</strong> (AI → Clique+ → Ambassador) prevented cultural missteps</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-200"><strong className="text-white">Attribution templates + badges</strong> made authenticity visible to users</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-200"><strong className="text-white">Royalty routing</strong> ensures culture is compensated, not just used</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-200"><strong className="text-white">TrendMap + LOOP Memory</strong> preserve the Lagos campaign as part of global cultural history</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/20">
                  <h5 className="text-lg font-bold mb-3">✅ Outcome</h5>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/10 rounded-lg p-3">
                      <p className="text-sm font-medium mb-1">Dior wins</p>
                      <p className="text-xs text-gray-300">Authentic entry into Lagos culture, no backlash</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-3">
                      <p className="text-sm font-medium mb-1">Local creators win</p>
                      <p className="text-xs text-gray-300">Paid, credited, amplified globally</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-3">
                      <p className="text-sm font-medium mb-1">Community wins</p>
                      <p className="text-xs text-gray-300">Respectful representation, not extraction</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-3">
                      <p className="text-sm font-medium mb-1">FinePOSEY wins</p>
                      <p className="text-xs text-gray-300">Gold standard for authentic brand-culture partnerships</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentPhase === 0}
          className={`px-6 py-3 rounded-lg font-medium ${
            currentPhase === 0
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          Previous Phase
        </button>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Phase {currentPhase + 1} of {phases.length}
          </p>
        </div>

        <button
          onClick={handleNext}
          disabled={currentPhase === phases.length - 1}
          className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 ${
            currentPhase === phases.length - 1
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-black text-white hover:bg-gray-800'
          }`}
        >
          Next Phase
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
