import { useState } from 'react';
import { Brain, Award, Clock, DollarSign, Shield, Users, Network, X, ChevronRight, ChevronLeft, Check } from 'lucide-react';

interface LOOPOnboardingTourProps {
  onComplete: () => void;
  onSkip: () => void;
}

export default function LOOPOnboardingTour({ onComplete, onSkip }: LOOPOnboardingTourProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      icon: Brain,
      title: 'Welcome to LOOP™',
      subtitle: 'Your Cultural Memory Engine',
      description: 'LOOP™ captures, organizes, and monetizes every cultural moment you create and experience. From POVs you post to conversations you have, nothing is forgotten.',
      color: 'from-purple-500 to-blue-500',
      highlights: [
        'Every interaction becomes memory',
        'Your cultural footprint grows over time',
        'Memories generate ongoing value'
      ]
    },
    {
      icon: Brain,
      title: 'Memory Dashboard',
      subtitle: 'Your Cultural Memory Graph',
      description: 'See all your captured moments in one place. POVs, clones, Face Pins, conversations, and cultural events form an interconnected memory network.',
      color: 'from-blue-500 to-purple-500',
      highlights: [
        'Visual memory timeline',
        'Connection mapping',
        'Searchable memory archive'
      ]
    },
    {
      icon: Award,
      title: 'LOOPRank™ Score',
      subtitle: 'Your Cultural Influence',
      description: 'LOOPRank measures your cultural impact across the platform. Earn points through authenticity, community engagement, taste leadership, and memory depth.',
      color: 'from-yellow-500 to-orange-500',
      highlights: [
        'Real-time influence scoring',
        'Tier-based recognition',
        'Unlock premium features'
      ]
    },
    {
      icon: Clock,
      title: 'Time Machine',
      subtitle: 'Travel Your Memory Timeline',
      description: 'Jump back to any moment in your cultural journey. See what you wore, who you met, what trends you started, and how your style evolved.',
      color: 'from-cyan-500 to-blue-500',
      highlights: [
        'Date-based memory recall',
        'Context reconstruction',
        'See your evolution'
      ]
    },
    {
      icon: DollarSign,
      title: 'Monetization Engine',
      subtitle: 'Your Memory Generates Revenue',
      description: 'Earn from your cultural contributions. Original POVs earn royalties when cloned. High LOOPRank unlocks licensing deals. Memories become assets.',
      color: 'from-green-500 to-emerald-500',
      highlights: [
        'Clone Tree™ royalties',
        'Brand licensing opportunities',
        'Memory licensing marketplace'
      ]
    },
    {
      icon: Network,
      title: 'Cultural Footprint',
      subtitle: 'See Your Global Impact',
      description: 'Track how your style influences culture worldwide. See where your POVs spread, which cliques adopt your taste, and your trendsetting power.',
      color: 'from-blue-500 to-red-500',
      highlights: [
        'Geographic spread visualization',
        'Influence heatmaps',
        'Trend velocity tracking'
      ]
    },
    {
      icon: Shield,
      title: 'You Own Your Memory',
      subtitle: 'Complete Privacy Control',
      description: 'You decide what memories are shared, who can license them, and how they generate value. Full consent management for Face Pins and memory access.',
      color: 'from-gray-700 to-gray-900',
      highlights: [
        'Granular privacy controls',
        'Consent-based Face Pin™',
        'Revocable memory licensing'
      ]
    }
  ];

  const currentStepData = steps[currentStep];
  const Icon = currentStepData.icon;
  const isLastStep = currentStep === steps.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden">
        {/* Header */}
        <div className={`bg-gradient-to-r ${currentStepData.color} p-8 text-white relative`}>
          <button
            onClick={onSkip}
            className="absolute top-4 right-4 w-8 h-8 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center">
              <Icon className="w-9 h-9 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">{currentStepData.title}</h2>
              <p className="text-white text-opacity-90 text-sm mt-1">{currentStepData.subtitle}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            {currentStepData.description}
          </p>

          {/* Highlights */}
          <div className="space-y-3 mb-8">
            {currentStepData.highlights.map((highlight, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className={`w-6 h-6 bg-gradient-to-r ${currentStepData.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-800 font-medium">{highlight}</span>
              </div>
            ))}
          </div>

          {/* Progress Dots */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentStep
                    ? 'w-8 bg-gradient-to-r ' + currentStepData.color
                    : 'w-2 bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                currentStep === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>

            <div className="text-sm text-gray-500 font-medium">
              {currentStep + 1} of {steps.length}
            </div>

            <button
              onClick={handleNext}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all bg-gradient-to-r ${currentStepData.color} text-white hover:shadow-lg`}
            >
              {isLastStep ? (
                <>
                  Get Started
                  <Check className="w-5 h-5" />
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>

          {/* Skip Button */}
          {!isLastStep && (
            <div className="text-center mt-4">
              <button
                onClick={onSkip}
                className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                Skip tour
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
