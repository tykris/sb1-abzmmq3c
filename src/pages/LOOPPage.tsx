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
import { PageHeader } from '../components/PageHeader';

type LOOPView = 'dashboard' | 'timemachine' | 'footprint' | 'hangouts' | 'conversations' | 'privacy' | 'monetization' | 'consent' | 'layers' | 'looprank';

interface LOOPPageProps {
  initialView?: LOOPView;
  onPageChange?: (page: string) => void;
}

export default function LOOPPage({ initialView = 'dashboard', onPageChange }: LOOPPageProps) {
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

  return (
    <div className="min-h-screen bg-white">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 opacity-30" />
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-gradient-to-br from-blue-400 to-purple-400 opacity-20"
              style={{
                width: Math.random() * 6 + 2 + 'px',
                height: Math.random() * 6 + 2 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animation: `float ${Math.random() * 10 + 10}s infinite ease-in-out`,
                animationDelay: Math.random() * 5 + 's',
              }}
            />
          ))}
        </div>
      </div>

      <PageHeader
        title="LOOP Memory"
        subtitle="Your personal context engine"
        onBack={() => onPageChange?.('feed')}
        showBack={true}
      />
      {/* Content */}
      <div className="pb-32 pt-20 relative z-10">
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
    </div>
  );
}
