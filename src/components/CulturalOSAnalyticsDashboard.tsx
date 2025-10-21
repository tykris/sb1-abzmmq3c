import { TrendingUp, Globe, DollarSign, Users, Award, CheckCircle, Activity } from 'lucide-react';

export default function CulturalOSAnalyticsDashboard() {
  const metrics = {
    culturalDiversityIndex: 68,
    crossCulturalAttributionRate: 94,
    localCreatorRevenueShare: 27,
    communityValidationParticipation: 647000,
    nonWesternPOVsPercentage: 68,
    attributionRetentionGlobal: 94,
    localFirstTrendingPercentage: 82,
    avgAuthenticityScore: 87,
  };

  const regionalBreakdown = [
    { region: 'West Africa', percentage: 18, povCount: 432000, color: 'orange' },
    { region: 'East Asia', percentage: 22, povCount: 528000, color: 'red' },
    { region: 'South Asia', percentage: 14, povCount: 336000, color: 'purple' },
    { region: 'Latin America', percentage: 9, povCount: 216000, color: 'green' },
    { region: 'Middle East', percentage: 5, povCount: 120000, color: 'blue' },
    { region: 'North America', percentage: 19, povCount: 456000, color: 'gray' },
    { region: 'Europe', percentage: 13, povCount: 312000, color: 'indigo' },
  ];

  const revenueSharing = {
    totalGlobalRevenue: 847000000,
    localCreators: 228690000,
    cliquesValidators: 84700000,
    platformInfrastructure: 127050000,
    brands: 406560000,
  };

  const validationMetrics = {
    totalValidations: 2847000,
    peerValidators: 647000,
    trainedPeers: 48200,
    ambassadors: 2380,
    avgValidationTime: '8.4 hours',
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Cultural OS Analytics Dashboard</h2>
            <p className="text-sm text-gray-600">Success metrics proving culture scales without erasure</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-6">
            <div className="flex items-center gap-2 mb-3">
              <Globe className="w-6 h-6" />
              <p className="text-sm text-blue-100">Cultural Diversity Index</p>
            </div>
            <p className="text-4xl font-bold mb-1">{metrics.culturalDiversityIndex}%</p>
            <p className="text-xs text-blue-100">Non-Western POVs in global feed</p>
            <div className="mt-3 pt-3 border-t border-white/20">
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs">+12% from last quarter</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg p-6">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-6 h-6" />
              <p className="text-sm text-green-100">Attribution Rate</p>
            </div>
            <p className="text-4xl font-bold mb-1">{metrics.crossCulturalAttributionRate}%</p>
            <p className="text-xs text-green-100">Global POVs retain full attribution</p>
            <div className="mt-3 pt-3 border-t border-white/20">
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs">+8% from last quarter</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg p-6">
            <div className="flex items-center gap-2 mb-3">
              <DollarSign className="w-6 h-6" />
              <p className="text-sm text-purple-100">Creator Revenue Share</p>
            </div>
            <p className="text-4xl font-bold mb-1">{metrics.localCreatorRevenueShare}%</p>
            <p className="text-xs text-purple-100">Of global revenue to local creators</p>
            <div className="mt-3 pt-3 border-t border-white/20">
              <div className="flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                <span className="text-xs">$229M distributed</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg p-6">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-6 h-6" />
              <p className="text-sm text-orange-100">Validation Network</p>
            </div>
            <p className="text-4xl font-bold mb-1">{(metrics.communityValidationParticipation / 1000).toFixed(0)}K</p>
            <p className="text-xs text-orange-100">Active community validators</p>
            <div className="mt-3 pt-3 border-t border-white/20">
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs">+23% from last quarter</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg p-6 mb-6">
          <h3 className="font-bold text-lg mb-3">✅ Outcome Delivered</h3>
          <p className="text-indigo-100 text-sm mb-4">
            FinePOSEY becomes the first global platform that scales culture without erasing it.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-semibold mb-1">🏠 Local Stays Local-First</p>
              <p className="text-xs text-indigo-100">
                {metrics.localFirstTrendingPercentage}% of POVs trend locally before regional/global elevation
              </p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-semibold mb-1">🌍 Global Respects Context</p>
              <p className="text-xs text-indigo-100">
                {metrics.crossCulturalAttributionRate}% of cross-border POVs retain cultural context layers
              </p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-semibold mb-1">💰 Communities Get Paid</p>
              <p className="text-xs text-indigo-100">
                ${(revenueSharing.localCreators / 1000000).toFixed(0)}M distributed to local creators when culture travels
              </p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-semibold mb-1">🚫 Brands Can't Fake Culture</p>
              <p className="text-xs text-indigo-100">
                100% of global campaigns require localized variants with attribution
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-bold text-gray-900 mb-4">Regional POV Distribution</h3>
            <div className="space-y-3">
              {regionalBreakdown.map((region) => (
                <div key={region.region}>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-gray-900">{region.region}</p>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900">{region.percentage}%</p>
                      <p className="text-xs text-gray-600">{(region.povCount / 1000).toFixed(0)}K POVs</p>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-${region.color}-500`}
                      style={{ width: `${region.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded">
              <p className="text-xs text-green-800">
                <strong>Target Achieved:</strong> Non-Western regions represent {metrics.nonWesternPOVsPercentage}% of global feed, exceeding 65% diversity goal.
              </p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-bold text-gray-900 mb-4">Revenue Distribution</h3>
            <div className="space-y-4">
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-orange-600" />
                    <p className="font-semibold text-orange-900">Local Creators</p>
                  </div>
                  <p className="text-lg font-bold text-orange-900">27%</p>
                </div>
                <p className="text-2xl font-bold text-orange-900 mb-1">
                  ${(revenueSharing.localCreators / 1000000).toFixed(0)}M
                </p>
                <p className="text-xs text-orange-700">
                  Direct compensation when their culture scales globally
                </p>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-purple-600" />
                    <p className="font-semibold text-purple-900">Validators</p>
                  </div>
                  <p className="text-lg font-bold text-purple-900">10%</p>
                </div>
                <p className="text-2xl font-bold text-purple-900 mb-1">
                  ${(revenueSharing.cliquesValidators / 1000000).toFixed(0)}M
                </p>
                <p className="text-xs text-purple-700">
                  Clique+ network for quality validation work
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded p-3">
                  <p className="text-xs text-gray-600 mb-1">Platform</p>
                  <p className="font-bold text-gray-900">${(revenueSharing.platformInfrastructure / 1000000).toFixed(0)}M</p>
                  <p className="text-xs text-gray-600">15%</p>
                </div>
                <div className="bg-gray-50 rounded p-3">
                  <p className="text-xs text-gray-600 mb-1">Brands</p>
                  <p className="font-bold text-gray-900">${(revenueSharing.brands / 1000000).toFixed(0)}M</p>
                  <p className="text-xs text-gray-600">48%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-bold text-gray-900 mb-4">Validation Network Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <p className="text-sm text-blue-600 mb-2">Total Validations</p>
              <p className="text-2xl font-bold text-blue-900">{(validationMetrics.totalValidations / 1000000).toFixed(1)}M</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <p className="text-sm text-green-600 mb-2">Peer Validators</p>
              <p className="text-2xl font-bold text-green-900">{(validationMetrics.peerValidators / 1000).toFixed(0)}K</p>
            </div>
            <div className="bg-orange-50 rounded-lg p-4 text-center">
              <p className="text-sm text-orange-600 mb-2">Trained Peers</p>
              <p className="text-2xl font-bold text-orange-900">{(validationMetrics.trainedPeers / 1000).toFixed(1)}K</p>
            </div>
            <div className="bg-red-50 rounded-lg p-4 text-center">
              <p className="text-sm text-red-600 mb-2">Ambassadors</p>
              <p className="text-2xl font-bold text-red-900">{(validationMetrics.ambassadors / 1000).toFixed(1)}K</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 text-center">
              <p className="text-sm text-purple-600 mb-2">Avg Time</p>
              <p className="text-2xl font-bold text-purple-900">{validationMetrics.avgValidationTime}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <CheckCircle className="w-6 h-6 text-green-600 mb-2" />
              <p className="font-semibold text-green-900 mb-1">Quality Maintained</p>
              <p className="text-xs text-green-700">
                Avg authenticity score of {metrics.avgAuthenticityScore}% across all validated POVs
              </p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <TrendingUp className="w-6 h-6 text-blue-600 mb-2" />
              <p className="font-semibold text-blue-900 mb-1">Network Growing</p>
              <p className="text-xs text-blue-700">
                +23% validators joined this quarter, capacity scales with demand
              </p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <Users className="w-6 h-6 text-purple-600 mb-2" />
              <p className="font-semibold text-purple-900 mb-1">Distributed Load</p>
              <p className="text-xs text-purple-700">
                No bottleneck: 70% AI auto-approved, 30% human-reviewed in parallel
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
        <h3 className="font-bold text-lg mb-4">Success Metrics Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <Globe className="w-6 h-6" />
              </div>
              <p className="font-semibold text-lg">Cultural Diversity Index</p>
            </div>
            <p className="text-gray-300 text-xs mb-2">
              <strong>Metric:</strong> % of POVs in global feed from non-Western/local origins
            </p>
            <p className="text-2xl font-bold mb-1">{metrics.culturalDiversityIndex}%</p>
            <p className="text-gray-300 text-xs">
              Target: 65%+ to ensure minority cultures aren't drowned by global trends
            </p>
          </div>

          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6" />
              </div>
              <p className="font-semibold text-lg">Attribution Rate</p>
            </div>
            <p className="text-gray-300 text-xs mb-2">
              <strong>Metric:</strong> % of POVs shared globally that retain full attribution context
            </p>
            <p className="text-2xl font-bold mb-1">{metrics.crossCulturalAttributionRate}%</p>
            <p className="text-gray-300 text-xs">
              Target: 90%+ to prevent cultural context loss at scale
            </p>
          </div>

          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
              <p className="font-semibold text-lg">Creator Revenue Share</p>
            </div>
            <p className="text-gray-300 text-xs mb-2">
              <strong>Metric:</strong> % of global campaign revenue redistributed to local collaborators
            </p>
            <p className="text-2xl font-bold mb-1">{metrics.localCreatorRevenueShare}%</p>
            <p className="text-gray-300 text-xs">
              Target: 25%+ to align incentives and reward cultural custodians
            </p>
          </div>

          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <p className="font-semibold text-lg">Validation Participation</p>
            </div>
            <p className="text-gray-300 text-xs mb-2">
              <strong>Metric:</strong> # of peer validators engaged in cultural sensitivity checks
            </p>
            <p className="text-2xl font-bold mb-1">{(metrics.communityValidationParticipation / 1000).toFixed(0)}K</p>
            <p className="text-gray-300 text-xs">
              Target: 500K+ to distribute validation load and prevent bottlenecks
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
