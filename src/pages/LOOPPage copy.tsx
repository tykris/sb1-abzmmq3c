import { useState, useEffect } from 'react';
import { Brain, Clock, Network, ArrowLeft, MessageSquare, Users, Shield, DollarSign, Layers, Award, HelpCircle } from 'lucide-react';
import LOOPMemoryDashboard from '../components/LOOPMemoryDashboard';
import LOOPTimeMachine from '../components/LOOPTimeMachine';
import LOOPCulturalFootprint from '../components/LOOPCulturalFootprint';
import LOOPHangoutRecall from '../components/LOOPHangoutRecall';
import LOOPConversationThreads from '../components/LOOPConversationThreads';
import LOOPPrivacyControls from '../components/LOOPPrivacyControls';
import LOOPMonetizationDashboard from '../components/LOOPMonetizationDashboard';
import FacePinConsentManager from '../components/FacePinConsentManager';
import LOOPMemoryLayers from '../components/LOOPMemoryLayers';
import LOOPRankDashboard from '../components/LOOPRankDashboard';
import LOOPOnboardingTour from '../components/LOOPOnboardingTour';
import LOOPQuickStartGuide from '../components/LOOPQuickStartGuide';
import { Navigation } from '../components/Navigation';
import { FloatingActionMenu } from '../components/FloatingActionMenu';

type LOOPView = 'dashboard' | 'timemachine' | 'footprint' | 'hangouts' | 'conversations' | 'privacy' | 'monetization' | 'consent' | 'layers' | 'looprank';

interface LOOPPageProps {
  initialView?: LOOPView;
  onBack?: () => void;
  onPageChange?: (page: string) => void;
}

export default function LOOPPage({ initialView = 'dashboard', onBack, onPageChange }: LOOPPageProps) {
  const [currentView, setCurrentView] = useState<LOOPView>(initialView);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showQuickStart, setShowQuickStart] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  useEffect(() => {
    const onboardingStatus = localStorage.getItem('loop_onboarding_completed');
    if (!onboardingStatus) {
      setShowOnboarding(true);
    } else {
      setHasCompletedOnboarding(true);
    }
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('loop_onboarding_completed', 'true');
    setShowOnboarding(false);
    setHasCompletedOnboarding(true);
  };

  const handleOnboardingSkip = () => {
    localStorage.setItem('loop_onboarding_completed', 'skipped');
    setShowOnboarding(false);
    setHasCompletedOnboarding(true);
  };

  const handleStartTour = () => {
    setShowQuickStart(false);
    setShowOnboarding(true);
  };

  const views = {
    dashboard: {
      component: LOOPMemoryDashboard,
      icon: Brain,
      title: 'Memory Dashboard',
      description: 'Your complete cultural memory graph',
    },
    layers: {
      component: LOOPMemoryLayers,
      icon: Layers,
      title: 'Memory Layers',
      description: '5 ways your memory reconnects you',
    },
    looprank: {
      component: LOOPRankDashboard,
      icon: Award,
      title: 'LOOPRank™',
      description: 'Your cultural influence score',
    },
    timemachine: {
      component: LOOPTimeMachine,
      icon: Clock,
      title: 'Time Machine',
      description: 'Travel through your memory timeline',
    },
    footprint: {
      component: LOOPCulturalFootprint,
      icon: Network,
      title: 'Cultural Footprint',
      description: 'Your impact on global culture',
    },
    hangouts: {
      component: LOOPHangoutRecall,
      icon: Users,
      title: 'Hangout Recall',
      description: 'Relive your cultural events',
    },
    conversations: {
      component: LOOPConversationThreads,
      icon: MessageSquare,
      title: 'Conversations',
      description: 'Your evolving Style Voice™',
    },
    monetization: {
      component: LOOPMonetizationDashboard,
      icon: DollarSign,
      title: 'Monetization',
      description: 'Your memory generates revenue',
    },
    consent: {
      component: FacePinConsentManager,
      icon: Shield,
      title: 'Consent',
      description: 'Face Pin™ consent management',
    },
    privacy: {
      component: LOOPPrivacyControls,
      icon: Shield,
      title: 'Privacy',
      description: 'Control your memory visibility',
    },
  };

  const CurrentComponent = views[currentView].component;
  const CurrentIcon = views[currentView].icon;

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Back Button */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-on-dark-secondary hover:text-on-dark transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                <CurrentIcon className="w-5 h-5 text-on-dark" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-on-dark">{views[currentView].title}</h1>
              </div>
            </div>

            <div className="w-20"></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pb-12 pt-8">
        <CurrentComponent />
      </div>

      {/* Onboarding Tour */}
      {showOnboarding && (
        <LOOPOnboardingTour
          onComplete={handleOnboardingComplete}
          onSkip={handleOnboardingSkip}
        />
      )}

      {/* Quick Start Guide */}
      {showQuickStart && (
        <LOOPQuickStartGuide
          onClose={() => setShowQuickStart(false)}
          onStartTour={handleStartTour}
        />
      )}

      {/* Floating Action Menu */}
      {onPageChange && (
        <div className="fixed bottom-32 right-6 z-50">
          <FloatingActionMenu
            onFacePin={() => onPageChange('facepin-page')}
            onWardrobe={() => onPageChange('wardrobe')}
            onStyleAssist={() => onPageChange('style-assist')}
            onLoop={() => onPageChange('loop')}
            onPOVCamera={() => onPageChange('feed')}
            onLOOPRank={() => onPageChange('looprank')}
            onContentUpload={() => onPageChange('content-architecture')}
          />
        </div>
      )}

      {/* Navigation Footer */}
      {onPageChange && (
        <Navigation
          currentPage="loop"
          onPageChange={onPageChange}
          className="fixed bottom-0 left-0 right-0"
        />
      )}
    </div>
  );
}
