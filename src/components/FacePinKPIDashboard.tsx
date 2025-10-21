import React, { useState, useEffect } from 'react';
import {
  Activity,
  Clock,
  CheckCircle,
  Shield,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  Users,
  Globe,
  Zap,
  Target,
  Award
} from 'lucide-react';
import { motion } from 'framer-motion';

interface KPIMetrics {
  consentTurnaroundAvg: number;
  autoApprovalRate: number;
  rightsCleanCoverage: number;
  avgRoyaltyPerFacePin: number;
  disputeRate: number;
  avgResolutionTime: number;
  culturalCarryIndex: number;
  totalConsents: number;
  activeFacePins: number;
}

interface ConsentMetric {
  date: string;
  count: number;
  autoApproved: number;
  avgTurnaround: number;
}

export const FacePinKPIDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<KPIMetrics>({
    consentTurnaroundAvg: 0,
    autoApprovalRate: 0,
    rightsCleanCoverage: 0,
    avgRoyaltyPerFacePin: 0,
    disputeRate: 0,
    avgResolutionTime: 0,
    culturalCarryIndex: 0,
    totalConsents: 0,
    activeFacePins: 0
  });

  const [timeframe, setTimeframe] = useState<'24h' | '7d' | '30d' | 'all'>('7d');
  const [consentTrend, setConsentTrend] = useState<ConsentMetric[]>([]);

  useEffect(() => {
    loadKPIMetrics();
  }, [timeframe]);

  const loadKPIMetrics = async () => {
    // Simulated data - in production, fetch from Supabase
    setMetrics({
      consentTurnaroundAvg: 127, // seconds
      autoApprovalRate: 78.5,
      rightsCleanCoverage: 94.2,
      avgRoyaltyPerFacePin: 24.50,
      disputeRate: 0.8,
      avgResolutionTime: 4.2, // hours
      culturalCarryIndex: 8.7,
      totalConsents: 15847,
      activeFacePins: 12456
    });

    // Simulated trend data
    setConsentTrend([
      { date: '2024-10-11', count: 1247, autoApproved: 982, avgTurnaround: 132 },
      { date: '2024-10-12', count: 1389, autoApproved: 1098, avgTurnaround: 128 },
      { date: '2024-10-13', count: 1456, autoApproved: 1145, avgTurnaround: 125 },
      { date: '2024-10-14', count: 1523, autoApproved: 1201, avgTurnaround: 123 },
      { date: '2024-10-15', count: 1612, autoApproved: 1267, avgTurnaround: 127 },
      { date: '2024-10-16', count: 1701, autoApproved: 1338, avgTurnaround: 130 },
      { date: '2024-10-17', count: 1789, autoApproved: 1401, avgTurnaround: 126 }
    ]);
  };

  const kpiCards = [
    {
      title: 'Consent Turnaround',
      value: `${metrics.consentTurnaroundAvg}s`,
      subtitle: 'Avg response time',
      icon: Clock,
      color: 'blue',
      trend: -5.2,
      target: '< 120s'
    },
    {
      title: 'Auto-Approval Rate',
      value: `${metrics.autoApprovalRate}%`,
      subtitle: 'By policy rules',
      icon: Zap,
      color: 'green',
      trend: 3.8,
      target: '> 75%'
    },
    {
      title: 'Rights-Clean Coverage',
      value: `${metrics.rightsCleanCoverage}%`,
      subtitle: 'Eligible for brands',
      icon: Shield,
      color: 'purple',
      trend: 2.1,
      target: '> 90%'
    },
    {
      title: 'Avg Royalty/FacePin',
      value: `$${metrics.avgRoyaltyPerFacePin}`,
      subtitle: 'Per month',
      icon: DollarSign,
      color: 'yellow',
      trend: 12.5,
      target: '> $20'
    },
    {
      title: 'Dispute Rate',
      value: `${metrics.disputeRate}%`,
      subtitle: 'Of all consents',
      icon: AlertTriangle,
      color: 'red',
      trend: -1.2,
      target: '< 2%'
    },
    {
      title: 'Resolution Time',
      value: `${metrics.avgResolutionTime}h`,
      subtitle: 'Avg dispute resolution',
      icon: CheckCircle,
      color: 'teal',
      trend: -8.3,
      target: '< 8h'
    },
    {
      title: 'Cultural Carry Index',
      value: metrics.culturalCarryIndex.toFixed(1),
      subtitle: 'TrendMap spread',
      icon: Globe,
      color: 'blue',
      trend: 15.7,
      target: '> 7.0'
    },
    {
      title: 'Active FacePins',
      value: metrics.activeFacePins.toLocaleString(),
      subtitle: 'Registered users',
      icon: Users,
      color: 'purple',
      trend: 4.2,
      target: null
    }
  ];

  const colorClasses = {
    blue: 'from-blue-500 to-cyan-500',
    green: 'from-green-500 to-emerald-500',
    purple: 'from-purple-500 to-blue-500',
    yellow: 'from-yellow-500 to-orange-500',
    red: 'from-red-500 to-orange-500',
    teal: 'from-teal-500 to-cyan-500'
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Face Pin™ KPI Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Real-time metrics for identity protection, consent, and monetization
            </p>
          </div>

          {/* Timeframe Selector */}
          <div className="flex gap-2">
            {(['24h', '7d', '30d', 'all'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  timeframe === tf
                    ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {tf === 'all' ? 'All Time' : tf.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpiCards.map((kpi, index) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[kpi.color as keyof typeof colorClasses]} flex items-center justify-center`}>
                <kpi.icon className="w-6 h-6 text-white" />
              </div>

              {kpi.trend !== undefined && (
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  kpi.trend > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendingUp className={`w-4 h-4 ${kpi.trend < 0 ? 'rotate-180' : ''}`} />
                  {Math.abs(kpi.trend)}%
                </div>
              )}
            </div>

            <div className="mb-2">
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {kpi.value}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {kpi.subtitle}
              </div>
            </div>

            {kpi.target && (
              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 pt-3 border-t border-gray-100 dark:border-gray-700">
                <Target className="w-3 h-3" />
                Target: {kpi.target}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Detailed Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Consent Workflow */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Consent Workflow
            </h2>
            <Activity className="w-5 h-5 text-gray-400" />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <div>
                <div className="font-medium text-gray-900 dark:text-white">Auto-Approved</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">By policy rules</div>
              </div>
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {metrics.autoApprovalRate}%
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <div>
                <div className="font-medium text-gray-900 dark:text-white">Manual Review</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Requiring approval</div>
              </div>
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {(100 - metrics.autoApprovalRate).toFixed(1)}%
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                Avg Turnaround Time
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">
                  {metrics.consentTurnaroundAvg}s
                </span>
                <span className="text-sm text-green-600 dark:text-green-400">
                  -5.2% vs last week
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Rights Coverage */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Rights-Clean Coverage
            </h2>
            <Shield className="w-5 h-5 text-gray-400" />
          </div>

          <div className="mb-6">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-bold text-gray-900 dark:text-white">
                {metrics.rightsCleanCoverage}%
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                of content
              </span>
            </div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${metrics.rightsCleanCoverage}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                Brand Eligible
              </div>
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                92.8%
              </div>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                Commercial Ready
              </div>
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                89.5%
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <div className="flex items-center gap-2 text-sm text-green-700 dark:text-green-400">
              <CheckCircle className="w-4 h-4" />
              <span className="font-medium">100% consented content can earn from brand deals</span>
            </div>
          </div>
        </div>

        {/* Royalty Performance */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Royalty Performance
            </h2>
            <DollarSign className="w-5 h-5 text-gray-400" />
          </div>

          <div className="space-y-4">
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                Avg Per FacePin (Monthly)
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">
                  ${metrics.avgRoyaltyPerFacePin}
                </span>
                <span className="text-sm text-green-600 dark:text-green-400 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +12.5%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Creator</div>
                <div className="text-lg font-bold text-blue-600 dark:text-blue-400">$18.20</div>
              </div>
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-center">
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Featured</div>
                <div className="text-lg font-bold text-purple-600 dark:text-purple-400">$32.40</div>
              </div>
              <div className="p-3 bg-teal-50 dark:bg-teal-900/20 rounded-lg text-center">
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Background</div>
                <div className="text-lg font-bold text-teal-600 dark:text-teal-400">$8.15</div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600 dark:text-gray-400">Commercial</span>
                <span className="font-medium text-gray-900 dark:text-white">45%</span>
              </div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600 dark:text-gray-400">Brand Deals</span>
                <span className="font-medium text-gray-900 dark:text-white">32%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Editorial</span>
                <span className="font-medium text-gray-900 dark:text-white">23%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cultural Carry Index */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Cultural Carry Index
            </h2>
            <Globe className="w-5 h-5 text-gray-400" />
          </div>

          <div className="mb-6">
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              TrendMap Spread Score
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-bold text-gray-900 dark:text-white">
                {metrics.culturalCarryIndex}
              </span>
              <div className="flex items-center gap-1 text-sm font-medium text-green-600 dark:text-green-400">
                <TrendingUp className="w-4 h-4" />
                +15.7%
              </div>
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Out of 10.0 maximum
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <span className="text-sm text-gray-700 dark:text-gray-300">Avg Clone Count</span>
              <span className="font-bold text-blue-600 dark:text-blue-400">127</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <span className="text-sm text-gray-700 dark:text-gray-300">Geographic Spread</span>
              <span className="font-bold text-purple-600 dark:text-purple-400">34 locales</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
              <span className="text-sm text-gray-700 dark:text-gray-300">LOOP Memories</span>
              <span className="font-bold text-teal-600 dark:text-teal-400">892</span>
            </div>
          </div>

          <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
            <div className="flex items-center gap-2 text-sm">
              <Award className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-gray-700 dark:text-gray-300">
                Top 5% most traveled FacePins
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Dispute Resolution */}
      <div className="mt-6 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Dispute Resolution
          </h2>
          <AlertTriangle className="w-5 h-5 text-gray-400" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl">
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Dispute Rate</div>
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {metrics.disputeRate}%
            </div>
            <div className="text-xs text-green-600 dark:text-green-400 mt-1">-1.2% vs last week</div>
          </div>

          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Avg Resolution</div>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {metrics.avgResolutionTime}h
            </div>
            <div className="text-xs text-green-600 dark:text-green-400 mt-1">-8.3% faster</div>
          </div>

          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Valid Claims</div>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              67%
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Successfully resolved</div>
          </div>

          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Active Cases</div>
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              23
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Under review</div>
          </div>
        </div>
      </div>
    </div>
  );
};
