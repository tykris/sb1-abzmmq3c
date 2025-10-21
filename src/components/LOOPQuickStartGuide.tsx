import { Brain, Award, Clock, DollarSign, Shield, Users, Network, MessageSquare, Layers, X } from 'lucide-react';

interface LOOPQuickStartGuideProps {
  onClose: () => void;
  onStartTour: () => void;
}

export default function LOOPQuickStartGuide({ onClose, onStartTour }: LOOPQuickStartGuideProps) {
  const features = [
    {
      icon: Brain,
      title: 'Memory Dashboard',
      description: 'See all your captured cultural moments',
      color: 'bg-purple-500'
    },
    {
      icon: Layers,
      title: 'Memory Layers',
      description: '5 ways your memory reconnects you',
      color: 'bg-indigo-500'
    },
    {
      icon: Award,
      title: 'LOOPRank™',
      description: 'Your cultural influence score',
      color: 'bg-yellow-500'
    },
    {
      icon: Clock,
      title: 'Time Machine',
      description: 'Travel through your memory timeline',
      color: 'bg-cyan-500'
    },
    {
      icon: Network,
      title: 'Cultural Footprint',
      description: 'Track your global impact',
      color: 'bg-blue-500'
    },
    {
      icon: Users,
      title: 'Hangout Recall',
      description: 'Relive your cultural events',
      color: 'bg-blue-500'
    },
    {
      icon: MessageSquare,
      title: 'Conversations',
      description: 'Your evolving Style Voice™',
      color: 'bg-green-500'
    },
    {
      icon: DollarSign,
      title: 'Monetization',
      description: 'Your memory generates revenue',
      color: 'bg-emerald-500'
    },
    {
      icon: Shield,
      title: 'Privacy & Consent',
      description: 'Full control over your memory',
      color: 'bg-gray-700'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">LOOP™ Quick Start</h2>
                <p className="text-sm text-white text-opacity-90">Your Cultural Memory Engine</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Overview */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-3">What is LOOP™?</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              LOOP™ is your personal Cultural Memory Engine that captures, organizes, and monetizes every cultural moment you create and experience. From POVs you post to conversations you have, nothing is forgotten.
            </p>
            <div className="flex gap-3">
              <button
                onClick={onStartTour}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Take the Full Tour
              </button>
              <button
                onClick={onClose}
                className="flex-1 bg-white border-2 border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all"
              >
                Explore on My Own
              </button>
            </div>
          </div>

          {/* Features Grid */}
          <h3 className="text-lg font-bold text-gray-900 mb-4">LOOP™ Features</h3>
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 ${feature.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Key Concepts */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Key Concepts</h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <strong className="text-gray-900">Memory Capture:</strong>
                  <span className="text-gray-700"> Every POV, clone, conversation, and interaction is automatically saved</span>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <strong className="text-gray-900">LOOPRank™:</strong>
                  <span className="text-gray-700"> Measures your cultural influence through authenticity, engagement, and taste leadership</span>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <strong className="text-gray-900">Monetization:</strong>
                  <span className="text-gray-700"> Earn from Clone Tree™ royalties and memory licensing opportunities</span>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <strong className="text-gray-900">Privacy First:</strong>
                  <span className="text-gray-700"> You own your memory and control who can access or license it</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
