import React, { useState } from 'react';
import { Beaker, Sparkles, Zap, TrendingUp, Lock, Eye, Radio, Layers, Brain, Globe } from 'lucide-react';

interface ExperimentalFeature {
  id: string;
  name: string;
  description: string;
  status: 'alpha' | 'beta' | 'research';
  icon: React.ElementType;
  gradient: string;
  estimatedLaunch: string;
  participants?: number;
}

export default function FinePOSEYLabs() {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);

  const experiments: ExperimentalFeature[] = [
    {
      id: 'neural-taste',
      name: 'Neural Taste Prediction',
      description: 'Advanced AI that predicts taste evolution 6 months ahead based on micro-signals and cultural momentum',
      status: 'alpha',
      icon: Brain,
      gradient: 'from-purple-500 to-blue-500',
      estimatedLaunch: 'Q4 2026',
      participants: 234
    },
    {
      id: 'live-cultural',
      name: 'Live Cultural Moments',
      description: 'Real-time streaming of cultural events with instant POV creation and clone tracking',
      status: 'beta',
      icon: Radio,
      gradient: 'from-red-500 to-orange-500',
      estimatedLaunch: 'Q2 2026',
      participants: 1240
    },
    {
      id: 'quantum-style',
      name: 'Quantum Style Nodes',
      description: 'Multi-dimensional style mapping that exists in multiple cultural contexts simultaneously',
      status: 'research',
      icon: Layers,
      gradient: 'from-cyan-500 to-blue-500',
      estimatedLaunch: 'Q1 2027'
    },
    {
      id: 'pov-telepresence',
      name: 'POV Telepresence',
      description: 'Immersive VR experiences that transport you into the exact moment and location of any POV',
      status: 'research',
      icon: Eye,
      gradient: 'from-green-500 to-teal-500',
      estimatedLaunch: 'Q3 2027'
    },
    {
      id: 'global-taste-mesh',
      name: 'Global Taste Mesh',
      description: 'Decentralized network where taste data is collectively owned and monetized by contributors',
      status: 'alpha',
      icon: Globe,
      gradient: 'from-yellow-500 to-amber-500',
      estimatedLaunch: 'Q4 2026',
      participants: 89
    },
    {
      id: 'clone-futures',
      name: 'Clone Futures Market',
      description: 'Trade derivatives based on predicted future clone performance and viral trajectory',
      status: 'beta',
      icon: TrendingUp,
      gradient: 'from-indigo-500 to-purple-500',
      estimatedLaunch: 'Q3 2026',
      participants: 567
    }
  ];

  const getStatusBadge = (status: ExperimentalFeature['status']) => {
    const badges = {
      alpha: { bg: 'bg-red-500/20', text: 'text-red-400', label: 'Alpha' },
      beta: { bg: 'bg-yellow-500/20', text: 'text-yellow-400', label: 'Beta' },
      research: { bg: 'bg-blue-500/20', text: 'text-blue-400', label: 'Research' }
    };
    const badge = badges[status];
    return (
      <span className={`${badge.bg} ${badge.text} px-3 py-1 rounded-full text-xs font-medium`}>
        {badge.label}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full mb-6">
            <Beaker className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            FinePOSEY Labs
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Experimental features pushing the boundaries of cultural technology and taste prediction
          </p>
        </div>

        <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/30 mb-12">
          <div className="flex items-start gap-4">
            <Zap className="w-8 h-8 text-cyan-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold mb-2">Join the Cutting Edge</h3>
              <p className="text-gray-300 mb-4">
                FinePOSEY Labs is where we test experimental features before they're ready for
                mainstream use. Early adopters get exclusive access, influence product direction,
                and earn bonus rewards for providing feedback.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/10 rounded-lg px-4 py-2">
                  <div className="text-sm text-gray-400">Active Experiments</div>
                  <div className="text-2xl font-bold">{experiments.length}</div>
                </div>
                <div className="bg-white/10 rounded-lg px-4 py-2">
                  <div className="text-sm text-gray-400">Total Participants</div>
                  <div className="text-2xl font-bold">
                    {experiments.reduce((sum, exp) => sum + (exp.participants || 0), 0)}
                  </div>
                </div>
                <div className="bg-white/10 rounded-lg px-4 py-2">
                  <div className="text-sm text-gray-400">Bonus Tokens</div>
                  <div className="text-2xl font-bold">2x-5x</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {experiments.map((experiment) => {
            const Icon = experiment.icon;
            return (
              <div
                key={experiment.id}
                className={`bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 hover:border-white/30 transition-all cursor-pointer ${
                  selectedFeature === experiment.id ? 'ring-2 ring-cyan-500' : ''
                }`}
                onClick={() => setSelectedFeature(experiment.id)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${experiment.gradient} rounded-xl flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  {getStatusBadge(experiment.status)}
                </div>

                <h3 className="text-xl font-bold mb-2">{experiment.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{experiment.description}</p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Launch</span>
                    <span className="font-medium">{experiment.estimatedLaunch}</span>
                  </div>
                  {experiment.participants && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Participants</span>
                      <span className="font-medium text-cyan-400">{experiment.participants}</span>
                    </div>
                  )}
                </div>

                {experiment.status === 'research' ? (
                  <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                    <Lock className="w-4 h-4" />
                    <span>In research phase</span>
                  </div>
                ) : (
                  <button className="mt-4 w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all font-medium">
                    Request Access
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-yellow-400" />
            <h3 className="text-2xl font-bold">How Labs Work</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h4 className="font-bold mb-2">Apply for Access</h4>
              <p className="text-sm text-gray-400">
                Request to join experiments based on your TasteRank and activity level.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h4 className="font-bold mb-2">Test Features</h4>
              <p className="text-sm text-gray-400">
                Get early access to cutting-edge features before public release.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h4 className="font-bold mb-2">Provide Feedback</h4>
              <p className="text-sm text-gray-400">
                Share insights and help shape the future of FinePOSEY.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">4</span>
              </div>
              <h4 className="font-bold mb-2">Earn Rewards</h4>
              <p className="text-sm text-gray-400">
                Get bonus tokens and exclusive badges for participation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
