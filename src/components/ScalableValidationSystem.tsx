import { Zap, Users, Bot, TrendingUp, CheckCircle, AlertTriangle, Clock, Shield } from 'lucide-react';

export default function ScalableValidationSystem() {
  const validationMetrics = {
    dailyUploads: 2400000,
    aiProcessed: 2400000,
    aiAutoApproved: 1680000,
    humanReviewQueued: 720000,
    ambassadorReviewQueued: 48000,
    councilReviewQueued: 120,
  };

  const aiTiers = [
    {
      name: 'Tier 1: AI Auto-Approve',
      icon: Bot,
      color: 'green',
      percentage: 70,
      volume: 1680000,
      description: 'POVs with no cultural flags or low-risk elements',
      criteria: [
        'No cultural keywords detected',
        'Generic product/lifestyle content',
        'No religious/sacred imagery',
        'Standard fashion/food/travel without specific traditions',
      ],
      processingTime: '< 2 seconds',
    },
    {
      name: 'Tier 2: Community Fast-Track',
      icon: Users,
      color: 'yellow',
      percentage: 25,
      volume: 600000,
      description: 'POVs flagged for cultural elements, routed to Clique+ validators',
      criteria: [
        'Cultural keywords detected',
        'Attribution required',
        'Local tradition references',
        'Fashion/food with cultural significance',
      ],
      processingTime: '2-12 hours',
    },
    {
      name: 'Tier 3: Ambassador Review',
      icon: Shield,
      color: 'orange',
      percentage: 4.9,
      volume: 117600,
      description: 'POVs with moderate cultural stakes or community escalation',
      criteria: [
        'Clique+ flagged "Needs Context"',
        'Medium-high cultural sensitivity',
        'Indigenous traditions involved',
        'Brand campaigns with cultural partnerships',
      ],
      processingTime: '12-48 hours',
    },
    {
      name: 'Tier 4: Council Oversight',
      icon: AlertTriangle,
      color: 'red',
      percentage: 0.1,
      volume: 2400,
      description: 'Sacred spaces, high-risk appropriation, religious contexts',
      criteria: [
        'Sacred sites detected (mosques, temples)',
        'Religious ceremonies or rituals',
        'High-risk cultural appropriation',
        'Legal/regulatory flags',
      ],
      processingTime: '24-72 hours',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Scalable Validation System</h2>
            <p className="text-sm text-gray-600">Hybrid AI + human validation for millions of daily POVs</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg p-6 mb-6">
          <h3 className="font-bold text-lg mb-3">Risk: Validation Bottlenecks</h3>
          <p className="text-red-100 text-sm mb-4">
            Manual ambassador review cannot scale to millions of uploads per day. System would collapse under volume.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-2xl font-bold mb-1">2.4M</p>
              <p className="text-xs text-red-100">Daily POV uploads (at scale)</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-2xl font-bold mb-1">48 hours</p>
              <p className="text-xs text-red-100">Average human review time</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-2xl font-bold mb-1">❌ Impossible</p>
              <p className="text-xs text-red-100">With manual-only validation</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
          <h3 className="font-bold text-green-900 mb-4">Solution: 4-Tier Hybrid Validation</h3>
          <p className="text-sm text-green-700 mb-4">
            AI handles 70% instantly. Human validators focus only on culturally-sensitive POVs (30%).
          </p>
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-green-100 rounded p-2 text-center">
              <p className="text-2xl font-bold text-green-900">70%</p>
              <p className="text-xs text-green-700 mt-1">AI Auto</p>
            </div>
            <div className="bg-yellow-100 rounded p-2 text-center">
              <p className="text-2xl font-bold text-yellow-900">25%</p>
              <p className="text-xs text-yellow-700 mt-1">Community</p>
            </div>
            <div className="bg-orange-100 rounded p-2 text-center">
              <p className="text-2xl font-bold text-orange-900">4.9%</p>
              <p className="text-xs text-orange-700 mt-1">Ambassador</p>
            </div>
            <div className="bg-red-100 rounded p-2 text-center">
              <p className="text-2xl font-bold text-red-900">0.1%</p>
              <p className="text-xs text-red-700 mt-1">Council</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {aiTiers.map((tier, index) => {
            const Icon = tier.icon;
            const bgColor = `bg-${tier.color}-50`;
            const borderColor = `border-${tier.color}-200`;
            const textColor = `text-${tier.color}-900`;
            const iconBg = `bg-${tier.color}-500`;

            return (
              <div key={index} className={`${bgColor} border-2 ${borderColor} rounded-lg p-6`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 ${iconBg} rounded-full flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className={`font-bold ${textColor}`}>{tier.name}</h4>
                      <p className="text-sm text-gray-700">{tier.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-3xl font-bold ${textColor}`}>{tier.percentage}%</p>
                    <p className="text-xs text-gray-600 mt-1">{(tier.volume / 1000).toFixed(0)}K/day</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-3">
                    <p className="text-xs font-semibold text-gray-900 mb-2">Routing Criteria:</p>
                    <ul className="space-y-1">
                      {tier.criteria.map((criterion, i) => (
                        <li key={i} className="text-xs text-gray-700 flex items-start gap-2">
                          <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{criterion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white rounded-lg p-3">
                    <p className="text-xs font-semibold text-gray-900 mb-2">Processing Time:</p>
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="w-4 h-4 text-gray-600" />
                      <p className="text-sm font-bold text-gray-900">{tier.processingTime}</p>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${iconBg}`}
                        style={{ width: `${tier.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-bold text-gray-900 mb-4">Daily Volume Breakdown</h3>
          <div className="space-y-3">
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-green-600" />
                  <p className="font-medium text-green-900">AI Auto-Approved</p>
                </div>
                <p className="text-lg font-bold text-green-600">
                  {(validationMetrics.aiAutoApproved / 1000000).toFixed(1)}M
                </p>
              </div>
              <p className="text-xs text-green-700">No human intervention needed</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-yellow-600" />
                  <p className="font-medium text-yellow-900">Clique+ Review</p>
                </div>
                <p className="text-lg font-bold text-yellow-600">
                  {(validationMetrics.humanReviewQueued / 1000).toFixed(0)}K
                </p>
              </div>
              <p className="text-xs text-yellow-700">Distributed across global validators</p>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-orange-600" />
                  <p className="font-medium text-orange-900">Ambassador Review</p>
                </div>
                <p className="text-lg font-bold text-orange-600">
                  {(validationMetrics.ambassadorReviewQueued / 1000).toFixed(0)}K
                </p>
              </div>
              <p className="text-xs text-orange-700">Expert cultural evaluation</p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <p className="font-medium text-red-900">Council Oversight</p>
                </div>
                <p className="text-lg font-bold text-red-600">
                  {validationMetrics.councilReviewQueued}
                </p>
              </div>
              <p className="text-xs text-red-700">Sacred/high-risk content only</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-bold text-gray-900 mb-4">Why Hybrid Validation Scales</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">AI Handles Volume</p>
                <p className="text-xs text-gray-600">70% auto-approved in seconds, zero bottleneck</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Community Distributes Load</p>
                <p className="text-xs text-gray-600">600K Clique+ validators worldwide share review work</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Experts Focus on Quality</p>
                <p className="text-xs text-gray-600">Ambassadors only review 4.9% highest cultural stakes</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Council for Exceptions</p>
                <p className="text-xs text-gray-600">0.1% sacred content gets highest oversight</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-6">
        <h3 className="font-bold text-lg mb-4">AI Confidence Scoring</h3>
        <p className="text-blue-100 text-sm mb-4">
          AI assigns confidence scores to every POV. Low confidence = escalate to human review.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="bg-white/20 rounded-lg p-3">
            <p className="text-2xl font-bold mb-1">95-100%</p>
            <p className="text-xs text-blue-100">Auto-approve (no cultural flags)</p>
          </div>
          <div className="bg-white/20 rounded-lg p-3">
            <p className="text-2xl font-bold mb-1">70-94%</p>
            <p className="text-xs text-blue-100">Clique+ validation required</p>
          </div>
          <div className="bg-white/20 rounded-lg p-3">
            <p className="text-2xl font-bold mb-1">50-69%</p>
            <p className="text-xs text-blue-100">Ambassador review required</p>
          </div>
          <div className="bg-white/20 rounded-lg p-3">
            <p className="text-2xl font-bold mb-1">Below 50%</p>
            <p className="text-xs text-blue-100">Council escalation or block</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
        <h3 className="font-bold text-lg mb-4">Validator Incentives: Why People Participate</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">💰 Financial Rewards</p>
            <p className="text-gray-300 text-xs">
              Validators earn from revenue splits (10% pool). More validations = more earnings.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🏆 Status & Reputation</p>
            <p className="text-gray-300 text-xs">
              Top validators earn badges, become Ambassadors, gain platform influence.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🌍 Cultural Impact</p>
            <p className="text-gray-300 text-xs">
              Protecting culture feels meaningful. People care about representation.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">⚡ Gamification</p>
            <p className="text-gray-300 text-xs">
              Streaks, leaderboards, achievement systems make validation engaging.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
