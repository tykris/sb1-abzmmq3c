import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Eye, Users, Globe, Sparkles, Brain, ShoppingBag, Crown, Target, Zap, Camera, Heart, Star, Clock, MapPin, Palette, Tag, DollarSign, Share2, CheckCircle } from 'lucide-react';

interface JourneyStep {
  id: string;
  title: string;
  description: string;
  userType: 'individual' | 'clique_member' | 'brand' | 'creator';
  systemsInvolved: string[];
  userActions: string[];
  aiProcessing: string[];
  monetizationTriggers: string[];
  collaborationPoints: string[];
  duration: number; // seconds
  screenshot?: string;
  insights: string[];
}

interface UserJourneySimulationProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UserJourneySimulation: React.FC<UserJourneySimulationProps> = ({
  isOpen,
  onClose
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [selectedPath, setSelectedPath] = useState<'individual' | 'collaborative' | 'brand_sponsored'>('individual');

  const journeySteps: Record<string, JourneyStep[]> = {
    individual: [
      {
        id: 'step_1_ideation',
        title: '💡 Ideation Trigger',
        description: 'User just purchased Prada red dress. POV AI detects optimal creative moment.',
        userType: 'individual',
        systemsInvolved: ['Wardrobe AI™', 'TasteGraph™', 'POV Intelligence'],
        userActions: ['Opens FinePOSEY app', 'Sees smart POV prompt notification'],
        aiProcessing: [
          'Wardrobe AI™ scans recent purchase',
          'TasteGraph™ analyzes user aesthetic preferences',
          'POV Intelligence generates contextual prompts',
          'Cultural Intelligence checks for cultural moments'
        ],
        monetizationTriggers: ['Purchase detected → POV opportunity'],
        collaborationPoints: [],
        duration: 15,
        insights: [
          'AI detects 89% engagement boost potential',
          'Mirror POV approach 87% unique vs existing content',
          'Cultural heritage angle 96% resonance with user taste'
        ]
      },
      {
        id: 'step_2_prompt_selection',
        title: '🎯 AI Prompt Selection',
        description: 'User reviews 5 AI-generated POV concepts, selects "Cultural Heritage Mirror POV".',
        userType: 'individual',
        systemsInvolved: ['POV Engine', 'Clone Tree™ Analysis', 'Differentiation AI'],
        userActions: [
          'Swipes through POV concepts',
          'Reviews uniqueness scores',
          'Selects heritage appreciation angle'
        ],
        aiProcessing: [
          'Generates 5 contextual prompts from different AI sources',
          'Analyzes existing POV saturation (67% store try-ons)',
          'Identifies cultural heritage gap (only 3% coverage)',
          'Calculates engagement predictions'
        ],
        monetizationTriggers: ['+15 Culture Tokens for using AI suggestions'],
        collaborationPoints: [],
        duration: 45,
        insights: [
          'Heritage POV 94% unique vs existing content',
          'Estimated 93% engagement vs 67% for store POVs',
          'Cultural education content trending +78%'
        ]
      },
      {
        id: 'step_3_clique_detection',
        title: '👥 Taste AI Clique Matching',
        description: 'Taste AI detects user aesthetic matches "Cultural Curators" Clique (94% alignment).',
        userType: 'individual',
        systemsInvolved: ['Taste AI Matching', 'Clique Intelligence', 'Cultural Alignment'],
        userActions: ['Receives Clique invitation', 'Reviews Clique aesthetic filter'],
        aiProcessing: [
          'Analyzes user POV concept against Clique aesthetics',
          'Calculates 94% alignment with Cultural Curators',
          'Identifies shared values: heritage appreciation, quality craftsmanship',
          'Predicts 2.3x engagement boost within Clique network'
        ],
        monetizationTriggers: ['Clique membership → access to brand challenges'],
        collaborationPoints: ['Invitation to Cultural Curators Clique'],
        duration: 30,
        insights: [
          'POV concept perfectly aligns with Clique aesthetic filter',
          'Clique members 2.3x more likely to adopt POV',
          'Access to COS brand partnership worth $5,000'
        ]
      },
      {
        id: 'step_4_clique_join',
        title: '🏛️ Clique Integration',
        description: 'User joins Cultural Curators Clique, gains access to shared POV lenses and brand challenges.',
        userType: 'clique_member',
        systemsInvolved: ['Clique Management', 'POV Lens Library', 'Brand Partnership Hub'],
        userActions: [
          'Joins Cultural Curators Clique',
          'Accesses shared POV lenses',
          'Sees COS brand challenge opportunity'
        ],
        aiProcessing: [
          'Integrates user into Clique aesthetic filter',
          'Unlocks 23 shared POV concepts',
          'Activates brand partnership eligibility',
          'Updates TasteGraph™ with Clique influence'
        ],
        monetizationTriggers: [
          '+25 Culture Tokens for joining Clique',
          'Access to $5,000 COS brand challenge',
          'Shared royalties from Clique POV adoptions'
        ],
        collaborationPoints: [
          'Access to 1,247 Clique members',
          'Shared POV concept library',
          'Collaborative brand challenges'
        ],
        duration: 60,
        insights: [
          'Clique membership unlocks premium monetization',
          'Shared aesthetic filter improves POV success rate',
          'Community validation before global launch'
        ]
      },
      {
        id: 'step_5_brand_challenge',
        title: '👑 Brand Challenge Activation',
        description: 'COS "Sustainable Minimalism" challenge appears - perfect match for user POV concept.',
        userType: 'clique_member',
        systemsInvolved: ['Brand Partnership Engine', 'Smart Contract Layer', 'Challenge Management'],
        userActions: [
          'Reviews COS challenge requirements',
          'Sees $3,000 first prize opportunity',
          'Decides to participate with heritage POV'
        ],
        aiProcessing: [
          'Matches user POV concept to brand challenge',
          'Calculates 97% brand alignment score',
          'Predicts high success probability',
          'Prepares Smart Contract for royalty distribution'
        ],
        monetizationTriggers: [
          'Potential $3,000 prize money',
          'Brand partnership opportunity',
          'Ongoing royalties from POV adoption'
        ],
        collaborationPoints: ['Clique-exclusive brand challenge'],
        duration: 90,
        insights: [
          'POV concept 97% aligned with COS brand values',
          'Challenge participation could lead to ongoing partnership',
          'Smart Contract ready for automatic royalty distribution'
        ]
      },
      {
        id: 'step_6_pov_creation',
        title: '🎬 POV Creation Process',
        description: 'User films heritage appreciation POV using AI-optimized setup and cultural context.',
        userType: 'clique_member',
        systemsInvolved: ['POV Camera Interface', 'Cultural Context AI', 'Scene Analysis'],
        userActions: [
          'Opens POV Camera with heritage prompt',
          'Films in natural daylight (AI suggested)',
          'Includes cultural context narration'
        ],
        aiProcessing: [
          'Real-time scene analysis for cultural elements',
          'Wardrobe AI™ detects and tags Prada dress',
          'Cultural Intelligence validates respectful approach',
          'Authenticity scoring: 95% (Face Pin™ + cultural context)'
        ],
        monetizationTriggers: ['Auto-tagging enables Clone Commerce™'],
        collaborationPoints: ['POV ready for Clique sharing'],
        duration: 180,
        insights: [
          'Natural lighting creates 95% uniqueness score',
          'Cultural context adds 20% authenticity boost',
          'Auto-tagged items ready for instant shopping'
        ]
      },
      {
        id: 'step_7_ai_optimization',
        title: '🧠 AI Content Optimization',
        description: 'POV AI analyzes content and suggests optimizations for maximum impact.',
        userType: 'clique_member',
        systemsInvolved: ['POV Performance Predictor', 'Cultural Sensitivity AI', 'Timing Optimizer'],
        userActions: [
          'Reviews AI optimization suggestions',
          'Accepts cultural attribution recommendations',
          'Schedules for optimal Clique activity window'
        ],
        aiProcessing: [
          'Predicts 96% viral probability',
          'Validates cultural sensitivity (100% appropriate)',
          'Calculates optimal timing: 7:30 PM Tuesday',
          'Prepares LOOP™ Memory metadata for indexing'
        ],
        monetizationTriggers: ['Optimization increases monetization potential'],
        collaborationPoints: ['Ready for Clique pre-launch validation'],
        duration: 120,
        insights: [
          'AI optimization increases engagement prediction to 96%',
          'Cultural sensitivity validation ensures respectful representation',
          'Optimal timing provides 34% engagement boost'
        ]
      },
      {
        id: 'step_8_clique_preview',
        title: '👀 Clique Pre-Launch Validation',
        description: 'POV shared with Cultural Curators Clique for feedback before global launch.',
        userType: 'clique_member',
        systemsInvolved: ['Clique Preview System', 'Community Validation', 'Feedback Analytics'],
        userActions: [
          'Shares POV with Clique for feedback',
          'Receives validation from cultural experts',
          'Incorporates community suggestions'
        ],
        aiProcessing: [
          'Analyzes Clique member feedback sentiment',
          'Identifies improvement suggestions',
          'Updates POV performance predictions',
          'Validates cultural authenticity through community'
        ],
        monetizationTriggers: ['Community validation increases brand appeal'],
        collaborationPoints: [
          'Clique member feedback integration',
          'Cultural expert validation',
          'Community pre-approval'
        ],
        duration: 240,
        insights: [
          'Clique validation increases success probability to 98%',
          'Community feedback improves cultural authenticity',
          'Pre-launch validation reduces risk for brand sponsors'
        ]
      },
      {
        id: 'step_9_style_node_registration',
        title: '🏛️ Style Node™ Registration',
        description: 'POV concept registered as Style Node™ for IP protection and licensing.',
        userType: 'clique_member',
        systemsInvolved: ['Style Node Registry™', 'Smart Contract Layer', 'IP Protection'],
        userActions: [
          'Registers "Heritage Mirror POV" as Style Node™',
          'Sets licensing terms and royalty rates',
          'Activates IP protection'
        ],
        aiProcessing: [
          'Validates POV uniqueness for Style Node eligibility',
          'Generates smart contract for IP protection',
          'Calculates licensing value potential',
          'Registers on blockchain for immutable ownership'
        ],
        monetizationTriggers: [
          '+200 Culture Tokens for Style Node registration',
          'Ongoing licensing revenue potential',
          'IP protection for future monetization'
        ],
        collaborationPoints: ['Clique members can license Style Node'],
        duration: 180,
        insights: [
          'Style Node registration creates ongoing revenue stream',
          'IP protection ensures creator attribution',
          'Licensing potential: $25 per usage'
        ]
      },
      {
        id: 'step_10_global_publish',
        title: '🌍 Global Publication',
        description: 'POV published globally with full monetization stack active.',
        userType: 'clique_member',
        systemsInvolved: ['Global Feed', 'Clone Commerce™', 'TrendMap™', 'Analytics Engine'],
        userActions: [
          'Publishes POV to global feed',
          'Activates all monetization features',
          'Monitors real-time performance'
        ],
        aiProcessing: [
          'Distributes POV across global feed algorithm',
          'Activates Clone Commerce™ for tagged items',
          'Begins TrendMap™ velocity tracking',
          'Starts real-time analytics collection'
        ],
        monetizationTriggers: [
          'Clone Commerce™ active for instant shopping',
          'Affiliate commissions from product sales',
          'Style Node licensing revenue',
          'Brand challenge prize eligibility'
        ],
        collaborationPoints: [
          'Global audience engagement',
          'Cross-Clique adoption potential',
          'Brand sponsor visibility'
        ],
        duration: 30,
        insights: [
          'POV goes live with full monetization stack',
          'Real-time tracking across all revenue streams',
          'Global reach with Clique amplification'
        ]
      },
      {
        id: 'step_11_viral_spread',
        title: '🚀 Viral Adoption & Monetization',
        description: 'POV spreads across network, generates clones, and triggers automatic payouts.',
        userType: 'clique_member',
        systemsInvolved: ['Clone Tree™', 'Smart Contract Execution', 'Revenue Distribution', 'TrendMap™'],
        userActions: [
          'Monitors POV performance dashboard',
          'Receives automatic royalty payments',
          'Watches Clone Tree™ growth'
        ],
        aiProcessing: [
          'Tracks POV adoption across 23 clones',
          'Executes smart contracts for royalty distribution',
          'Updates TrendMap™ with velocity data',
          'Analyzes cross-cultural adoption patterns'
        ],
        monetizationTriggers: [
          '$890 in automatic royalties',
          '156 Clone Commerce™ transactions',
          '$3,000 COS challenge prize',
          'Ongoing Style Node licensing'
        ],
        collaborationPoints: [
          'Cross-Clique adoption',
          'Global cultural spread',
          'Brand partnership activation'
        ],
        duration: 300,
        insights: [
          'POV generates $4,890 total revenue',
          'Spreads to 3 different cultural communities',
          'Establishes creator as cultural influencer'
        ]
      },
      {
        id: 'step_12_memory_palace',
        title: '🏛️ Memory Palace Creation',
        description: 'POV transforms into persistent Memory Palace for ongoing cultural exploration.',
        userType: 'clique_member',
        systemsInvolved: ['Memory Palace Engine', 'Cultural Artifact System', 'Collaborative Spaces'],
        userActions: [
          'Converts POV to Memory Palace',
          'Adds cultural artifacts and context',
          'Invites community contributions'
        ],
        aiProcessing: [
          'Generates 3D spatial layout from POV content',
          'Creates cultural artifacts from tagged items',
          'Establishes memory anchors for emotional resonance',
          'Activates AI narrator for cultural education'
        ],
        monetizationTriggers: [
          '+100 Culture Tokens for Memory Palace creation',
          'Shoppable memories for experience booking',
          'Cultural licensing opportunities'
        ],
        collaborationPoints: [
          'Community memory contributions',
          'Collaborative cultural storytelling',
          'Cross-cultural dialogue spaces'
        ],
        duration: 240,
        insights: [
          'Memory Palace creates persistent cultural value',
          'Community contributions deepen cultural understanding',
          'Ongoing monetization through cultural experiences'
        ]
      }
    ],
    collaborative: [
      {
        id: 'collab_1_chain_initiation',
        title: '🔗 POV Chain Initiation',
        description: 'User starts "Milan Fashion Week Journey" POV Chain, inviting Clique members.',
        userType: 'clique_member',
        systemsInvolved: ['POV Chain Engine', 'Clique Collaboration', 'Handoff System'],
        userActions: [
          'Creates POV Chain template',
          'Invites Maya (front row) and Alex (after-party)',
          'Films backstage preparation segment'
        ],
        aiProcessing: [
          'Suggests optimal POV Chain structure',
          'Identifies best Clique members for each segment',
          'Validates Face Pin™ permissions for handoffs',
          'Prepares Clone Tree™ nodes for each segment'
        ],
        monetizationTriggers: ['+50 Culture Tokens for Chain creation'],
        collaborationPoints: [
          'Maya Chen - Front row coverage specialist',
          'Alex Designer - After-party access',
          'Clique member skill matching'
        ],
        duration: 180,
        insights: [
          'POV Chains create 3.4x more engagement than single POVs',
          'Collaborative content has 89% higher cultural resonance',
          'Multi-perspective storytelling increases brand value'
        ]
      },
      {
        id: 'collab_2_handoff_execution',
        title: '🤝 POV Handoff to Maya',
        description: 'Seamless handoff to Maya for front row coverage with cultural continuity.',
        userType: 'clique_member',
        systemsInvolved: ['POV Handoff System', 'Cultural Continuity AI', 'Clone Tree™ Lineage'],
        userActions: [
          'Initiates handoff to Maya',
          'Provides cultural context and styling notes',
          'Maya accepts and continues narrative'
        ],
        aiProcessing: [
          'Ensures cultural narrative continuity',
          'Validates Maya\'s Face Pin™ for backstage access',
          'Creates Clone Tree™ node #2 in lineage',
          'Maintains aesthetic consistency across creators'
        ],
        monetizationTriggers: ['+30 Culture Tokens for successful handoff'],
        collaborationPoints: [
          'Maya\'s front row perspective',
          'Shared cultural narrative',
          'Cross-creator audience expansion'
        ],
        duration: 120,
        insights: [
          'Handoff maintains 92% cultural continuity',
          'Maya\'s audience adds 2,100 new potential viewers',
          'Multi-creator content increases brand appeal'
        ]
      },
      {
        id: 'collab_3_brand_integration',
        title: '🏢 Brand Sponsor Integration',
        description: 'Dior notices POV Chain performance, offers sponsorship for complete runway experience.',
        userType: 'clique_member',
        systemsInvolved: ['Brand Intelligence', 'Sponsorship Engine', 'Smart Contract Execution'],
        userActions: [
          'Receives Dior sponsorship offer',
          'Negotiates terms through platform',
          'Accepts $15,000 sponsorship deal'
        ],
        aiProcessing: [
          'Brand Intelligence identifies high-performing POV Chain',
          'Calculates brand alignment score: 94%',
          'Generates smart contract for sponsorship terms',
          'Activates automatic royalty distribution'
        ],
        monetizationTriggers: [
          '$15,000 Dior sponsorship',
          'Revenue split: 40% creator, 20% collaborators, 20% Clique, 20% platform',
          'Ongoing royalties from POV Chain licensing'
        ],
        collaborationPoints: [
          'Revenue sharing with Maya and Alex',
          'Clique receives 20% for community value',
          'Brand partnership for future collaborations'
        ],
        duration: 300,
        insights: [
          'POV Chain attracts premium brand sponsorship',
          'Collaborative content commands higher rates',
          'Smart contracts ensure transparent revenue sharing'
        ]
      }
    ],
    brand_sponsored: [
      {
        id: 'brand_1_campaign_creation',
        title: '🎯 Brand Campaign Creation',
        description: 'COS creates "Sustainable Minimalism" POV challenge targeting Cultural Curators Clique.',
        userType: 'brand',
        systemsInvolved: ['Brand Dashboard', 'Clique Targeting', 'POV Challenge Engine'],
        userActions: [
          'COS identifies Cultural Curators Clique',
          'Creates targeted POV challenge',
          'Sets $10,000 prize pool'
        ],
        aiProcessing: [
          'Analyzes Clique aesthetic alignment: 94%',
          'Identifies 1,247 eligible participants',
          'Generates POV guidelines for brand consistency',
          'Predicts 89% participation rate'
        ],
        monetizationTriggers: ['$10,000 challenge budget allocation'],
        collaborationPoints: ['Exclusive Clique+™ access'],
        duration: 240,
        insights: [
          'Clique targeting provides 94% brand alignment',
          'Micro-community testing before global launch',
          'Higher ROI than traditional influencer marketing'
        ]
      },
      {
        id: 'brand_2_clique_activation',
        title: '⚡ Clique+™ Activation',
        description: 'Challenge goes live exclusively in Cultural Curators Clique, members create POVs.',
        userType: 'brand',
        systemsInvolved: ['Clique+™ Distribution', 'POV Velocity Tracking', 'Brand Analytics'],
        userActions: [
          'Monitors challenge participation',
          'Reviews POV submissions in real-time',
          'Tracks brand alignment scores'
        ],
        aiProcessing: [
          'Distributes challenge to 1,247 Clique members',
          'Tracks POV creation velocity: 23 POVs in 48 hours',
          'Analyzes brand message consistency (COS aesthetic guidelines)',
          'Measures cultural authenticity scores'
        ],
        monetizationTriggers: ['POV submissions drive catalog traffic'],
        collaborationPoints: ['1,247 Clique members participating'],
        duration: 2880, // 48 hours
        insights: [
          '23 POVs created in 48 hours',
          '89% maintain brand aesthetic guidelines',
          '156% increase in COS catalog traffic'
        ]
      },
      {
        id: 'brand_3_global_rollout',
        title: '🌍 Global Campaign Rollout',
        description: 'Best Clique POVs selected for global campaign with full monetization activation.',
        userType: 'brand',
        systemsInvolved: ['Global Distribution', 'Clone Commerce™', 'Revenue Attribution'],
        userActions: [
          'Selects top 5 POVs for global campaign',
          'Activates Clone Commerce™ integration',
          'Launches global sustainable minimalism campaign'
        ],
        aiProcessing: [
          'Ranks POVs by engagement and brand alignment',
          'Activates global feed distribution',
          'Enables Clone Commerce™ for all tagged items',
          'Begins revenue attribution tracking'
        ],
        monetizationTriggers: [
          'Global campaign drives $125,000 in sales',
          'Clone Commerce™ generates $45,000 additional revenue',
          'POV creators earn $25,000 in royalties'
        ],
        collaborationPoints: [
          'Global audience engagement',
          'Cross-cultural POV adoption',
          'International brand recognition'
        ],
        duration: 604800, // 1 week
        insights: [
          'Clique-tested POVs perform 340% better globally',
          'Cultural authenticity drives international appeal',
          'POV-driven commerce generates $170,000 total revenue'
        ]
      }
    ]
  };

  const currentJourney = journeySteps[selectedPath];
  const currentStepData = currentJourney[currentStep];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying) {
      interval = setInterval(() => {
        if (currentStep < currentJourney.length - 1) {
          setCurrentStep(prev => prev + 1);
        } else {
          setIsPlaying(false);
        }
      }, (currentStepData?.duration || 60) * 1000 / playbackSpeed);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, currentStep, currentJourney.length, currentStepData?.duration, playbackSpeed]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    if (currentStep < currentJourney.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const getUserTypeIcon = (userType: string) => {
    switch (userType) {
      case 'individual': return Eye;
      case 'clique_member': return Users;
      case 'brand': return Crown;
      case 'creator': return Star;
      default: return Sparkles;
    }
  };

  const getUserTypeColor = (userType: string) => {
    switch (userType) {
      case 'individual': return 'from-blue-500 to-cyan-500';
      case 'clique_member': return 'from-purple-500 to-blue-500';
      case 'brand': return 'from-green-500 to-emerald-500';
      case 'creator': return 'from-orange-500 to-red-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Complete User Journey Simulation</h2>
              <p className="text-gray-600">From ideation to viral monetization</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Journey Path Selector */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex space-x-4">
            {[
              { id: 'individual', label: 'Individual Creator', icon: Eye, description: 'Solo POV creation journey' },
              { id: 'collaborative', label: 'Collaborative Chain', icon: Users, description: 'Multi-creator POV Chain' },
              { id: 'brand_sponsored', label: 'Brand Campaign', icon: Crown, description: 'Brand-sponsored POV challenge' }
            ].map(({ id, label, icon: Icon, description }) => (
              <button
                key={id}
                onClick={() => {
                  setSelectedPath(id as typeof selectedPath);
                  setCurrentStep(0);
                  setIsPlaying(false);
                }}
                className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                  selectedPath === id
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <Icon className={`w-5 h-5 ${
                    selectedPath === id ? 'text-purple-600' : 'text-gray-600'
                  }`} />
                  <span className={`font-semibold ${
                    selectedPath === id ? 'text-purple-900' : 'text-gray-900'
                  }`}>
                    {label}
                  </span>
                </div>
                <p className={`text-sm ${
                  selectedPath === id ? 'text-purple-700' : 'text-gray-600'
                }`}>
                  {description}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Playback Controls */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <SkipBack className="w-5 h-5" />
              </button>
              
              <button
                onClick={handlePlayPause}
                className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full hover:from-purple-700 hover:to-blue-700 transition-colors"
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
              </button>
              
              <button
                onClick={handleNext}
                disabled={currentStep === currentJourney.length - 1}
                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <SkipForward className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center space-x-4">
              <select
                value={playbackSpeed}
                onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
              >
                <option value={0.5}>0.5x Speed</option>
                <option value={1}>1x Speed</option>
                <option value={2}>2x Speed</option>
                <option value={5}>5x Speed</option>
              </select>
              
              <div className="text-sm text-gray-600">
                Step {currentStep + 1} of {currentJourney.length}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / currentJourney.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Current Step Display */}
        {currentStepData && (
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Step Overview */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${getUserTypeColor(currentStepData.userType)} rounded-full flex items-center justify-center`}>
                    {(() => {
                      const IconComponent = getUserTypeIcon(currentStepData.userType);
                      return <IconComponent className="w-6 h-6 text-white" />;
                    })()}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{currentStepData.title}</h3>
                    <p className="text-gray-600 capitalize">{currentStepData.userType.replace('_', ' ')} perspective</p>
                  </div>
                </div>

                <p className="text-lg text-gray-700">{currentStepData.description}</p>

                {/* User Actions */}
                <div className="bg-blue-50 rounded-xl p-4">
                  <h4 className="font-semibold text-blue-900 mb-3">User Actions</h4>
                  <div className="space-y-2">
                    {currentStepData.userActions.map((action, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-blue-800">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>{action}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Collaboration Points */}
                {currentStepData.collaborationPoints.length > 0 && (
                  <div className="bg-purple-50 rounded-xl p-4">
                    <h4 className="font-semibold text-purple-900 mb-3">Collaboration</h4>
                    <div className="space-y-2">
                      {currentStepData.collaborationPoints.map((point, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm text-purple-800">
                          <Users className="w-3 h-3" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Technical Details */}
              <div className="space-y-6">
                {/* Systems Involved */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Systems Involved</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {currentStepData.systemsInvolved.map((system, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-gray-700">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>{system}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Processing */}
                <div className="bg-indigo-50 rounded-xl p-4">
                  <h4 className="font-semibold text-indigo-900 mb-3">AI Processing</h4>
                  <div className="space-y-2">
                    {currentStepData.aiProcessing.map((process, index) => (
                      <div key={index} className="flex items-start space-x-2 text-sm text-indigo-800">
                        <Brain className="w-3 h-3 mt-0.5" />
                        <span>{process}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Monetization Triggers */}
                <div className="bg-green-50 rounded-xl p-4">
                  <h4 className="font-semibold text-green-900 mb-3">Monetization</h4>
                  <div className="space-y-2">
                    {currentStepData.monetizationTriggers.map((trigger, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-green-800">
                        <DollarSign className="w-3 h-3" />
                        <span>{trigger}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Insights */}
                <div className="bg-yellow-50 rounded-xl p-4">
                  <h4 className="font-semibold text-yellow-900 mb-3">Key Insights</h4>
                  <div className="space-y-2">
                    {currentStepData.insights.map((insight, index) => (
                      <div key={index} className="flex items-start space-x-2 text-sm text-yellow-800">
                        <Target className="w-3 h-3 mt-0.5" />
                        <span>{insight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step Timeline */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-900">Journey Timeline</h4>
                <div className="text-sm text-gray-600">
                  Duration: {currentStepData.duration < 60 ? `${currentStepData.duration}s` : 
                           currentStepData.duration < 3600 ? `${Math.floor(currentStepData.duration / 60)}m` :
                           currentStepData.duration < 86400 ? `${Math.floor(currentStepData.duration / 3600)}h` :
                           `${Math.floor(currentStepData.duration / 86400)}d`}
                </div>
              </div>
              
              <div className="flex space-x-2 overflow-x-auto">
                {currentJourney.map((step, index) => (
                  <button
                    key={step.id}
                    onClick={() => setCurrentStep(index)}
                    className={`flex-shrink-0 p-3 rounded-lg border-2 transition-all ${
                      index === currentStep
                        ? 'border-purple-500 bg-purple-50'
                        : index < currentStep
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                        index === currentStep
                          ? 'bg-purple-500 text-white'
                          : index < currentStep
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-200 text-gray-600'
                      }`}>
                        {index < currentStep ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <span className="text-xs font-bold">{index + 1}</span>
                        )}
                      </div>
                      <div className="text-xs font-medium text-gray-900 max-w-20 truncate">
                        {step.title.replace(/[^\w\s]/g, '').trim()}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};