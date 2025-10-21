import { useState } from 'react';
import { Network, TrendingUp, Users, Award, Globe, Sparkles, Target, Zap } from 'lucide-react';

interface CulturalImpact {
  id: string;
  type: 'style_node' | 'trend_spark' | 'creator_support' | 'cultural_bridge' | 'validator';
  title: string;
  description: string;
  impactScore: number;
  rippleEffect: number;
  region: string;
  date: Date;
}

export default function LOOPCulturalFootprint() {
  const [selectedImpactType, setSelectedImpactType] = useState<string>('all');

  const impactTypes = {
    style_node: {
      icon: Sparkles,
      label: 'Style Node',
      color: 'from-purple-500 to-purple-600',
      description: 'You created or popularized a distinct style element',
    },
    trend_spark: {
      icon: Zap,
      label: 'Trend Spark',
      color: 'from-orange-500 to-orange-600',
      description: 'You ignited a cultural trend that spread',
    },
    creator_support: {
      icon: Users,
      label: 'Creator Support',
      color: 'from-blue-500 to-blue-600',
      description: 'You validated and supported emerging creators',
    },
    cultural_bridge: {
      icon: Globe,
      label: 'Cultural Bridge',
      color: 'from-green-500 to-green-600',
      description: 'You connected different cultural communities',
    },
    validator: {
      icon: Award,
      label: 'Validator',
      color: 'from-blue-500 to-blue-600',
      description: 'You authenticated cultural content for the community',
    },
  };

  const mockImpacts: CulturalImpact[] = [
    {
      id: '1',
      type: 'style_node',
      title: 'Minimalist Streetwear Aesthetic',
      description: 'Your clean, monochrome street style became a reference point for 247 creators',
      impactScore: 892,
      rippleEffect: 247,
      region: 'North America',
      date: new Date('2025-08-15'),
    },
    {
      id: '2',
      type: 'trend_spark',
      title: 'Sustainable Fashion Friday',
      description: 'Your weekly sustainable outfit posts sparked a movement across 3 continents',
      impactScore: 1450,
      rippleEffect: 589,
      region: 'Global',
      date: new Date('2025-07-01'),
    },
    {
      id: '3',
      type: 'creator_support',
      title: 'Emerging Designer Spotlight',
      description: 'Your validation helped 12 emerging designers gain traction',
      impactScore: 650,
      rippleEffect: 124,
      region: 'Europe',
      date: new Date('2025-09-10'),
    },
    {
      id: '4',
      type: 'cultural_bridge',
      title: 'Afro-Asian Fusion Aesthetic',
      description: 'You bridged West African and East Asian style communities',
      impactScore: 1120,
      rippleEffect: 340,
      region: 'Multi-Regional',
      date: new Date('2025-06-20'),
    },
    {
      id: '5',
      type: 'validator',
      title: 'Lagos Fashion Week Authentication',
      description: 'Your cultural validation protected 18 designs from appropriation',
      impactScore: 780,
      rippleEffect: 95,
      region: 'West Africa',
      date: new Date('2025-09-25'),
    },
  ];

  const totalImpactScore = mockImpacts.reduce((sum, impact) => sum + impact.impactScore, 0);
  const totalRippleEffect = mockImpacts.reduce((sum, impact) => sum + impact.rippleEffect, 0);

  const filteredImpacts = selectedImpactType === 'all'
    ? mockImpacts
    : mockImpacts.filter(impact => impact.type === selectedImpactType);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-600 to-orange-600 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <Network className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Cultural Footprint</h1>
            <p className="text-white/90">Your impact on global style and culture</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Target className="w-5 h-5" />
              <p className="text-sm opacity-90">Total Impact Score</p>
            </div>
            <p className="text-3xl font-bold">{totalImpactScore.toLocaleString()}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-5 h-5" />
              <p className="text-sm opacity-90">Ripple Effect</p>
            </div>
            <p className="text-3xl font-bold">{totalRippleEffect.toLocaleString()}</p>
            <p className="text-xs opacity-75 mt-1">people influenced</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Globe className="w-5 h-5" />
              <p className="text-sm opacity-90">Global Reach</p>
            </div>
            <p className="text-3xl font-bold">18</p>
            <p className="text-xs opacity-75 mt-1">countries</p>
          </div>
        </div>
      </div>

      {/* What is Cultural Footprint */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">🧑🏾‍🎤 What is Cultural Footprint?</h2>
        <p className="text-gray-700 mb-4">
          Your Cultural Footprint tracks <span className="font-semibold">what style nodes, trends, or creators you've supported or sparked</span>.
          It measures your impact on the cultural ecosystem and shows how your taste and validation ripples through communities.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {(Object.entries(impactTypes) as [keyof typeof impactTypes, typeof impactTypes[keyof typeof impactTypes]][]).map(([type, config]) => {
            const Icon = config.icon;
            const count = mockImpacts.filter(i => i.type === type).length;

            return (
              <div key={type} className={`bg-gradient-to-br ${config.color} rounded-lg p-4 text-white`}>
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-5 h-5" />
                  <p className="font-semibold text-sm">{config.label}</p>
                </div>
                <p className="text-xs opacity-90 mb-2">{config.description}</p>
                <p className="text-2xl font-bold">{count}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Impact Type Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedImpactType('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedImpactType === 'all'
              ? 'bg-purple-600 text-white'
              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}
        >
          All Impact
        </button>
        {(Object.entries(impactTypes) as [string, typeof impactTypes[keyof typeof impactTypes]][]).map(([type, config]) => (
          <button
            key={type}
            onClick={() => setSelectedImpactType(type)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedImpactType === type
                ? 'bg-purple-600 text-white'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {config.label}
          </button>
        ))}
      </div>

      {/* Impact Cards */}
      <div className="space-y-4">
        {filteredImpacts.map((impact) => {
          const config = impactTypes[impact.type];
          const Icon = config.icon;

          return (
            <div key={impact.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:border-purple-300 transition-colors">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${config.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-gray-900">{impact.title}</h3>
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                          {config.label}
                        </span>
                      </div>
                      <p className="text-gray-600">{impact.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 mt-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Impact Score</p>
                      <p className="text-2xl font-bold text-gray-900">{impact.impactScore.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Ripple Effect</p>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <p className="text-2xl font-bold text-gray-900">{impact.rippleEffect}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Region</p>
                      <div className="flex items-center gap-1">
                        <Globe className="w-4 h-4 text-blue-600" />
                        <p className="font-semibold text-gray-900">{impact.region}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Date</p>
                      <p className="font-semibold text-gray-900">
                        {impact.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Impact Visualization */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <h3 className="text-xl font-bold mb-4">📊 Your Cultural Impact Over Time</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-white/80 mb-4">Impact by Type</p>
            <div className="space-y-3">
              {(Object.entries(impactTypes) as [keyof typeof impactTypes, typeof impactTypes[keyof typeof impactTypes]][]).map(([type, config]) => {
                const typeImpacts = mockImpacts.filter(i => i.type === type);
                const typeScore = typeImpacts.reduce((sum, i) => sum + i.impactScore, 0);
                const percentage = (typeScore / totalImpactScore) * 100;

                return (
                  <div key={type}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm">{config.label}</span>
                      <span className="text-sm font-semibold">{Math.round(percentage)}%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div
                        className={`bg-gradient-to-r ${config.color} h-2 rounded-full transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm text-white/80 mb-4">Growth Trajectory</p>
            <div className="space-y-3">
              <div className="bg-white/10 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  <p className="font-semibold">Impact Growth</p>
                </div>
                <p className="text-3xl font-bold">+127%</p>
                <p className="text-xs text-white/70 mt-1">vs. last quarter</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-blue-400" />
                  <p className="font-semibold">Influence Reach</p>
                </div>
                <p className="text-3xl font-bold">{totalRippleEffect.toLocaleString()}</p>
                <p className="text-xs text-white/70 mt-1">people influenced</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
          <p className="text-sm text-white/90">
            <span className="font-semibold">Your cultural footprint is growing.</span> You're making a meaningful impact on global style and culture.
            Keep validating, supporting, and sparking trends — your influence ripples further than you know.
          </p>
        </div>
      </div>
    </div>
  );
}
