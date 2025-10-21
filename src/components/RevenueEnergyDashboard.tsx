import React, { useState } from 'react';
import { DollarSign, Zap, TrendingUp, TrendingDown, AlertCircle, BarChart2, Activity } from 'lucide-react';

interface PacingAnalytics {
  period: 'daily' | 'weekly' | 'monthly';
  povsPublished: number;
  totalRevenue: number;
  avgRevenuePerPOV: number;
  avgEngagementPerPOV: number;
  totalEnergyInvested: number;
  avgEnergyPerPOV: number;
  revenuePerEnergy: number;
  optimalFrequency: number;
  currentFrequency: number;
  frequencyRecommendation: 'increase' | 'maintain' | 'decrease';
  diminishingReturnsDetected: boolean;
  efficiencyScore: number;
}

export default function RevenueEnergyDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState<'daily' | 'weekly' | 'monthly'>('weekly');

  const analytics: PacingAnalytics = {
    period: 'weekly',
    povsPublished: 14,
    totalRevenue: 2840,
    avgRevenuePerPOV: 203,
    avgEngagementPerPOV: 1247,
    totalEnergyInvested: 98,
    avgEnergyPerPOV: 7,
    revenuePerEnergy: 29,
    optimalFrequency: 2.0,
    currentFrequency: 2.0,
    frequencyRecommendation: 'maintain',
    diminishingReturnsDetected: false,
    efficiencyScore: 92,
  };

  const comparisonData = {
    currentPace: {
      frequency: 2.0,
      revenueRetention: 92,
      energyCost: 7,
      label: 'Current (2x daily)',
    },
    alternativePaces: [
      {
        frequency: 1.0,
        revenueRetention: 88,
        energyCost: 5,
        label: 'Once daily',
        recommendation: 'Less pressure, similar revenue',
      },
      {
        frequency: 3.0,
        revenueRetention: 96,
        energyCost: 9,
        label: '3x daily',
        recommendation: 'Only 4% more revenue, 29% more energy',
      },
      {
        frequency: 0.5,
        revenueRetention: 72,
        energyCost: 3,
        label: 'Every other day',
        recommendation: 'Significant revenue drop',
      },
    ],
  };

  const topPerformingPOVs = [
    {
      id: '1',
      title: 'Japanese Street Style Fusion',
      revenue: 520,
      energyCost: 6,
      roi: 87,
      engagement: 3240,
    },
    {
      id: '2',
      title: 'Sustainable Fashion POV',
      revenue: 380,
      energyCost: 5,
      roi: 76,
      engagement: 2180,
    },
    {
      id: '3',
      title: 'Y2K Revival Guide',
      revenue: 290,
      energyCost: 4,
      roi: 73,
      engagement: 1890,
    },
  ];

  const getRecommendationColor = (rec: string) => {
    if (rec === 'maintain') return 'bg-green-50 border-green-300 text-green-900';
    if (rec === 'decrease') return 'bg-amber-50 border-amber-300 text-amber-900';
    return 'bg-blue-50 border-blue-300 text-blue-900';
  };

  const getRecommendationIcon = (rec: string) => {
    if (rec === 'maintain') return <Activity className="w-6 h-6 text-green-600" />;
    if (rec === 'decrease') return <TrendingDown className="w-6 h-6 text-amber-600" />;
    return <TrendingUp className="w-6 h-6 text-blue-600" />;
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <BarChart2 className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Revenue vs Energy Dashboard</h2>
          </div>
          <p className="text-gray-600">
            Understand the correlation between your POV output, revenue, and energy investment.
          </p>
        </div>

        <div className="flex items-center gap-2 mb-6">
          {(['daily', 'weekly', 'monthly'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-lg font-medium capitalize transition-all ${
                selectedPeriod === period
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {period}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-green-700" />
              <span className="text-sm font-semibold text-green-700">Total Revenue</span>
            </div>
            <div className="text-3xl font-bold text-green-900">${analytics.totalRevenue}</div>
            <div className="text-sm text-green-700 mt-1">${analytics.avgRevenuePerPOV}/POV avg</div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <BarChart2 className="w-5 h-5 text-blue-700" />
              <span className="text-sm font-semibold text-blue-700">POVs Published</span>
            </div>
            <div className="text-3xl font-bold text-blue-900">{analytics.povsPublished}</div>
            <div className="text-sm text-blue-700 mt-1">{analytics.currentFrequency}x daily</div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-4 border border-amber-200">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-amber-700" />
              <span className="text-sm font-semibold text-amber-700">Energy Invested</span>
            </div>
            <div className="text-3xl font-bold text-amber-900">{analytics.totalEnergyInvested}</div>
            <div className="text-sm text-amber-700 mt-1">{analytics.avgEnergyPerPOV}/POV avg</div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-purple-700" />
              <span className="text-sm font-semibold text-purple-700">Efficiency Score</span>
            </div>
            <div className="text-3xl font-bold text-purple-900">{analytics.efficiencyScore}</div>
            <div className="text-sm text-purple-700 mt-1">${analytics.revenuePerEnergy}/energy</div>
          </div>
        </div>

        <div className={`border-2 rounded-lg p-5 mb-6 ${getRecommendationColor(analytics.frequencyRecommendation)}`}>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              {getRecommendationIcon(analytics.frequencyRecommendation)}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-2">AI Pacing Recommendation</h3>
              {analytics.frequencyRecommendation === 'maintain' && (
                <p className="text-sm mb-3">
                  Your current pace of <strong>{analytics.currentFrequency}x daily</strong> is optimal.
                  You're maintaining <strong>{comparisonData.currentPace.revenueRetention}%</strong> of maximum
                  potential revenue with sustainable energy investment.
                </p>
              )}
              {analytics.frequencyRecommendation === 'decrease' && (
                <p className="text-sm mb-3">
                  Consider reducing to <strong>{analytics.optimalFrequency}x daily</strong>.
                  Analysis shows diminishing returns with minimal revenue impact but significant energy savings.
                </p>
              )}
              <div className="bg-white bg-opacity-60 rounded-lg p-3 text-sm">
                <strong>Key Insight:</strong> Publishing once daily maintains 88% of your revenue
                vs posting 3x daily, with 29% less energy cost.
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="col-span-2 bg-gray-50 rounded-lg p-5 border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Frequency Comparison</h3>
            <div className="space-y-3">
              <div className="bg-blue-100 border-2 border-blue-600 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-blue-900">{comparisonData.currentPace.label}</span>
                  <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full font-semibold">CURRENT</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <div className="text-2xl font-bold text-blue-900">{comparisonData.currentPace.revenueRetention}%</div>
                    <div className="text-blue-700">Revenue</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-900">{comparisonData.currentPace.energyCost}</div>
                    <div className="text-blue-700">Energy</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-900">{comparisonData.currentPace.frequency}x</div>
                    <div className="text-blue-700">Daily</div>
                  </div>
                </div>
              </div>

              {comparisonData.alternativePaces.map((pace, idx) => (
                <div key={idx} className="bg-white rounded-lg p-3 border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">{pace.label}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm mb-2">
                    <div>
                      <div className="text-xl font-bold text-gray-900">{pace.revenueRetention}%</div>
                      <div className="text-gray-600">Revenue</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-gray-900">{pace.energyCost}</div>
                      <div className="text-gray-600">Energy</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-gray-900">{pace.frequency}x</div>
                      <div className="text-gray-600">Daily</div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 italic">{pace.recommendation}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Top Performers</h3>
            <div className="space-y-3">
              {topPerformingPOVs.map((pov, idx) => (
                <div key={pov.id} className="bg-white rounded-lg p-3 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg font-bold text-gray-900">#{idx + 1}</span>
                    <span className="text-sm font-semibold text-gray-700 flex-1 truncate">{pov.title}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="font-bold text-green-700">${pov.revenue}</div>
                      <div className="text-gray-600">Revenue</div>
                    </div>
                    <div>
                      <div className="font-bold text-purple-700">{pov.roi}</div>
                      <div className="text-gray-600">ROI Score</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {analytics.diminishingReturnsDetected && (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-amber-900 mb-1">Diminishing Returns Detected</h3>
              <p className="text-sm text-amber-800">
                Increasing your POV frequency beyond {analytics.optimalFrequency}x daily shows minimal
                revenue gains but significant energy cost increases. Consider quality over quantity.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
