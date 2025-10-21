import React, { useState } from 'react';
import { ArrowLeft, Play, Pause, ChevronRight, TrendingUp, Zap, Users, DollarSign, Globe, GitBranch, Target, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CloneDemoPageProps {
  onNavigate: (page: string) => void;
}

interface DemoStep {
  day: string;
  hour?: string;
  title: string;
  description: string;
  metrics: {
    clones: number;
    earnings: number;
    countries: number;
    score: number;
  };
  events: {
    icon: React.ReactNode;
    title: string;
    detail: string;
    amount?: string;
  }[];
}

const CloneDemoPage: React.FC<CloneDemoPageProps> = ({ onNavigate }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [autoPlayInterval, setAutoPlayInterval] = useState<NodeJS.Timeout | null>(null);

  const sarahScenario: DemoStep[] = [
    {
      day: 'Day 1',
      hour: 'Hour 0',
      title: 'Sarah Creates Content',
      description: 'Sarah posts her outfit POV from Lagos, Nigeria. The system automatically marks it as cloneable.',
      metrics: { clones: 0, earnings: 0, countries: 1, score: 0 },
      events: [
        { icon: <CheckCircle className="w-4 h-4" />, title: 'Content Posted', detail: 'Lagos Fashion District Outfit' },
        { icon: <Target className="w-4 h-4" />, title: 'Clone Button Added', detail: 'Visible to all viewers' },
        { icon: <GitBranch className="w-4 h-4" />, title: 'Clone Tree Initialized', detail: 'Generation 0 (Origin)' },
      ]
    },
    {
      day: 'Day 1',
      hour: 'Hour 2',
      title: 'First Clone by John',
      description: 'John in NYC discovers Sarah\'s content and clicks "Buy New" for $280.',
      metrics: { clones: 1, earnings: 168, countries: 2, score: 45 },
      events: [
        { icon: <Users className="w-4 h-4" />, title: 'John Clones', detail: 'New York City, USA', amount: '$280' },
        { icon: <DollarSign className="w-4 h-4" />, title: 'Sarah Earns', detail: '60% Attribution', amount: '+$168' },
        { icon: <TrendingUp className="w-4 h-4" />, title: 'Clone Score Updated', detail: 'Velocity: 0.5/hr, Score: 45' },
        { icon: <Globe className="w-4 h-4" />, title: 'Geographic Spread', detail: '2 countries tracked' },
      ]
    },
    {
      day: 'Day 1',
      hour: 'Hour 5',
      title: 'Second Generation Clone',
      description: 'Emma in London sees John\'s clone and creates a remix with her personal style.',
      metrics: { clones: 2, earnings: 238, countries: 3, score: 62 },
      events: [
        { icon: <Users className="w-4 h-4" />, title: 'Emma Remixes', detail: 'London, UK', amount: '$280' },
        { icon: <DollarSign className="w-4 h-4" />, title: 'Multi-Level Payout', detail: 'Sarah: $168, John: $70' },
        { icon: <GitBranch className="w-4 h-4" />, title: 'Tree Expands', detail: 'Generation 2 branch created' },
        { icon: <TrendingUp className="w-4 h-4" />, title: 'Score Increases', detail: 'Depth bonus: +17 points' },
      ]
    },
    {
      day: 'Day 2',
      title: 'Viral Spread',
      description: '50 more clones across 7 countries. Content gains trending status.',
      metrics: { clones: 52, earnings: 8736, countries: 7, score: 82 },
      events: [
        { icon: <Zap className="w-4 h-4" />, title: 'Trending Badge', detail: 'Score > 70 unlocked' },
        { icon: <Globe className="w-4 h-4" />, title: 'Global Reach', detail: '7 countries, 4 continents' },
        { icon: <TrendingUp className="w-4 h-4" />, title: 'Velocity Spike', detail: '2.17 clones/hour' },
        { icon: <DollarSign className="w-4 h-4" />, title: 'Earnings Milestone', detail: 'Total: $8,736', amount: '+$8,568' },
      ]
    },
    {
      day: 'Week 1',
      title: 'Sustained Earnings',
      description: 'Sarah\'s content continues earning passive royalties from all downstream clones.',
      metrics: { clones: 234, earnings: 39312, countries: 15, score: 95 },
      events: [
        { icon: <GitBranch className="w-4 h-4" />, title: 'Deep Tree', detail: '8 generations, 234 nodes' },
        { icon: <Globe className="w-4 h-4" />, title: 'Global Impact', detail: '15 countries across 5 continents' },
        { icon: <DollarSign className="w-4 h-4" />, title: 'Total Earnings', detail: '60% of all purchases', amount: '$39,312' },
        { icon: <TrendingUp className="w-4 h-4" />, title: 'Influence Score', detail: 'Top 5% creators' },
      ]
    }
  ];

  const handlePlayPause = () => {
    if (isPlaying) {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        setAutoPlayInterval(null);
      }
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      const interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= sarahScenario.length - 1) {
            clearInterval(interval);
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 3000);
      setAutoPlayInterval(interval);
    }
  };

  const handleStepClick = (index: number) => {
    if (autoPlayInterval) {
      clearInterval(autoPlayInterval);
      setAutoPlayInterval(null);
      setIsPlaying(false);
    }
    setCurrentStep(index);
  };

  const currentStepData = sarahScenario[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
            <h1 className="text-xl font-bold text-gray-900">Clone System Demo</h1>
            <div className="w-20" />
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4">
            <GitBranch className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            See How Creators Earn with Clone System
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Follow Sarah's journey from posting content to earning $39,312 in passive royalties through the clone attribution system.
          </p>
        </div>

        {/* Main Demo Area */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Story Progression */}
          <div className="space-y-6">
            {/* Current Step Card */}
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-8 border-2 border-blue-500"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-sm font-semibold text-blue-600 mb-1">
                    {currentStepData.hour ? `${currentStepData.day} • ${currentStepData.hour}` : currentStepData.day}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {currentStepData.title}
                  </h3>
                </div>
                <div className="text-3xl">
                  {currentStep === 0 ? '🎨' : currentStep === 1 ? '🛍️' : currentStep === 2 ? '✨' : currentStep === 3 ? '🔥' : '🏆'}
                </div>
              </div>

              <p className="text-gray-600 text-lg mb-6">
                {currentStepData.description}
              </p>

              {/* Events List */}
              <div className="space-y-3">
                {currentStepData.events.map((event, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                      {event.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900">{event.title}</div>
                      <div className="text-sm text-gray-500">{event.detail}</div>
                    </div>
                    {event.amount && (
                      <div className="flex-shrink-0 font-bold text-green-600">
                        {event.amount}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Timeline Navigation */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-900">Journey Timeline</h4>
                <button
                  onClick={handlePlayPause}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>Auto Play</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-2">
                {sarahScenario.map((step, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleStepClick(idx)}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      currentStep === idx
                        ? 'bg-blue-50 border-2 border-blue-500'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          currentStep === idx ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                        }`}>
                          {idx + 1}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{step.title}</div>
                          <div className="text-xs text-gray-500">{step.hour ? `${step.day} • ${step.hour}` : step.day}</div>
                        </div>
                      </div>
                      <ChevronRight className={`w-5 h-5 transition-transform ${
                        currentStep === idx ? 'text-blue-600 translate-x-1' : 'text-gray-400'
                      }`} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Metrics */}
          <div className="space-y-6">
            {/* Metrics Dashboard */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h4 className="font-semibold text-gray-900 mb-6">Live Metrics</h4>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <motion.div
                  key={`clones-${currentStepData.metrics.clones}`}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6"
                >
                  <div className="flex items-center justify-between mb-2">
                    <GitBranch className="w-6 h-6 text-blue-600" />
                    <span className="text-2xl">🔄</span>
                  </div>
                  <div className="text-3xl font-bold text-blue-900 mb-1">
                    {currentStepData.metrics.clones}
                  </div>
                  <div className="text-sm font-medium text-blue-700">
                    Total Clones
                  </div>
                </motion.div>

                <motion.div
                  key={`earnings-${currentStepData.metrics.earnings}`}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6"
                >
                  <div className="flex items-center justify-between mb-2">
                    <DollarSign className="w-6 h-6 text-green-600" />
                    <span className="text-2xl">💰</span>
                  </div>
                  <div className="text-3xl font-bold text-green-900 mb-1">
                    ${currentStepData.metrics.earnings.toLocaleString()}
                  </div>
                  <div className="text-sm font-medium text-green-700">
                    Sarah's Earnings
                  </div>
                </motion.div>

                <motion.div
                  key={`countries-${currentStepData.metrics.countries}`}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Globe className="w-6 h-6 text-purple-600" />
                    <span className="text-2xl">🌍</span>
                  </div>
                  <div className="text-3xl font-bold text-purple-900 mb-1">
                    {currentStepData.metrics.countries}
                  </div>
                  <div className="text-sm font-medium text-purple-700">
                    Countries
                  </div>
                </motion.div>

                <motion.div
                  key={`score-${currentStepData.metrics.score}`}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6"
                >
                  <div className="flex items-center justify-between mb-2">
                    <TrendingUp className="w-6 h-6 text-orange-600" />
                    {currentStepData.metrics.score > 70 && <span className="text-2xl">🔥</span>}
                  </div>
                  <div className="text-3xl font-bold text-orange-900 mb-1">
                    {currentStepData.metrics.score}/100
                  </div>
                  <div className="text-sm font-medium text-orange-700">
                    Clone Score
                  </div>
                </motion.div>
              </div>

              {/* Attribution Breakdown */}
              <div className="border-t border-gray-200 pt-6">
                <h5 className="font-semibold text-gray-900 mb-4">Revenue Attribution</h5>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                        60%
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Origin Creator (Sarah)</div>
                        <div className="text-sm text-gray-500">Always earns from all clones</div>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-blue-900">
                      ${Math.round(currentStepData.metrics.earnings).toLocaleString()}
                    </div>
                  </div>

                  {currentStep >= 2 && (
                    <>
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                            25%
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">Direct Cloner (John)</div>
                            <div className="text-sm text-gray-500">Earns from downstream</div>
                          </div>
                        </div>
                        <div className="text-lg font-bold text-green-900">
                          ${Math.round(currentStepData.metrics.earnings * 0.25 / 0.6).toLocaleString()}
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                            15%
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">2nd Generation (Emma)</div>
                            <div className="text-sm text-gray-500">Earns from remixes</div>
                          </div>
                        </div>
                        <div className="text-lg font-bold text-purple-900">
                          ${Math.round(currentStepData.metrics.earnings * 0.15 / 0.6).toLocaleString()}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-lg p-8 text-white">
              <h4 className="font-bold text-xl mb-4">Key Takeaways</h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <strong>Passive Income:</strong> Sarah earns 60% from every clone, forever
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <strong>Multi-Level Attribution:</strong> Up to 3 generations earn simultaneously
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <strong>Global Reach:</strong> Geographic spread increases visibility & score
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <strong>Automatic Payment:</strong> All royalties distributed instantly
                  </div>
                </div>
              </div>

              <button
                onClick={() => onNavigate('home')}
                className="w-full mt-6 bg-white hover:bg-gray-50 text-blue-600 font-semibold py-3 rounded-lg transition-colors"
              >
                Start Creating & Earning
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CloneDemoPage;
