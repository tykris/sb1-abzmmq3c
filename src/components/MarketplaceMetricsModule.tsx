/**
 * Marketplace Metrics Module
 * Buyer insights: reach, spread, conversion, monetization
 */

import React from 'react';
import {
  TrendingUp,
  Globe,
  Target,
  DollarSign,
  Users,
  Eye,
  GitBranch,
  MapPin,
  Award,
  Activity,
  BarChart3,
} from 'lucide-react';

interface MarketplaceListing {
  id: string;
  memoryName: string;
  looprank: number;
  totalClones: number;
  totalRemixes: number;
  remixCountries: number;
  viewsCount: number;
  pastReach: number;
  cloneConversionRate: number;
  monetizationHistory: number;
  originRegion: string;
  influenceRegions: string[];
}

interface MetricsModuleProps {
  listing: MarketplaceListing;
}

export default function MarketplaceMetricsModule({ listing }: MetricsModuleProps) {
  const avgReachPerClone = Math.floor(listing.pastReach / listing.totalClones);
  const estimatedMonthlyEarnings = listing.monetizationHistory / 12;

  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <BarChart3 className="w-6 h-6 text-blue-600" />
        Buyer Insights & Performance Metrics
      </h3>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <Eye className="w-4 h-4" />
            <span className="text-xs font-semibold">PAST REACH</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{listing.pastReach.toLocaleString()}</div>
          <div className="text-xs text-gray-600 mt-1">total impressions</div>
        </div>

        <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
          <div className="flex items-center gap-2 text-purple-600 mb-2">
            <Globe className="w-4 h-4" />
            <span className="text-xs font-semibold">GEOGRAPHIC SPREAD</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{listing.influenceRegions.length}</div>
          <div className="text-xs text-gray-600 mt-1">regions reached</div>
        </div>

        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-2 text-green-600 mb-2">
            <Target className="w-4 h-4" />
            <span className="text-xs font-semibold">CLONE CONVERSION</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{listing.cloneConversionRate}%</div>
          <div className="text-xs text-gray-600 mt-1">engagement rate</div>
        </div>

        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <div className="flex items-center gap-2 text-yellow-600 mb-2">
            <DollarSign className="w-4 h-4" />
            <span className="text-xs font-semibold">MONETIZATION</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">${listing.monetizationHistory.toFixed(0)}</div>
          <div className="text-xs text-gray-600 mt-1">lifetime earnings</div>
        </div>
      </div>

      {/* Detailed Breakdown */}
      <div className="space-y-4">
        {/* Past Reach Details */}
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-bold text-gray-900 flex items-center gap-2">
              <Eye className="w-5 h-5 text-blue-600" />
              Past Reach Analysis
            </h4>
            <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">
              {listing.pastReach.toLocaleString()} total
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-gray-600 mb-1">Views</div>
              <div className="font-bold text-gray-900">{listing.viewsCount.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-gray-600 mb-1">Avg per Clone</div>
              <div className="font-bold text-gray-900">{avgReachPerClone.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-gray-600 mb-1">Reach Velocity</div>
              <div className="font-bold text-green-600">+{Math.floor(listing.cloneConversionRate)}%</div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-blue-200">
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <Activity className="w-4 h-4" />
              <span>
                This memory reached <span className="font-bold text-gray-900">{listing.pastReach.toLocaleString()}</span> people across{' '}
                <span className="font-bold text-gray-900">{listing.influenceRegions.length} regions</span>
              </span>
            </div>
          </div>
        </div>

        {/* Geographic Spread */}
        <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-bold text-gray-900 flex items-center gap-2">
              <Globe className="w-5 h-5 text-purple-600" />
              Geographic Spread
            </h4>
            <span className="px-3 py-1 bg-purple-600 text-white text-xs font-bold rounded-full">
              {listing.remixCountries} countries
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Origin</span>
              <span className="font-bold text-gray-900 flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {listing.originRegion}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Influence Regions</span>
              <span className="font-bold text-gray-900">{listing.influenceRegions.length}</span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Remix Countries</span>
              <span className="font-bold text-gray-900">{listing.remixCountries}</span>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-purple-200">
            <div className="flex flex-wrap gap-2">
              {listing.influenceRegions.map((region, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-white border border-purple-200 text-xs font-medium text-purple-900 rounded-full"
                >
                  {region}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Clone Conversion Rate */}
        <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-bold text-gray-900 flex items-center gap-2">
              <Target className="w-5 h-5 text-green-600" />
              Clone Conversion Rate
            </h4>
            <span className="px-3 py-1 bg-green-600 text-white text-xs font-bold rounded-full">
              {listing.cloneConversionRate}%
            </span>
          </div>

          <div className="space-y-2 mb-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Total Clones</span>
              <span className="font-bold text-gray-900">{listing.totalClones}</span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Total Remixes</span>
              <span className="font-bold text-gray-900">{listing.totalRemixes}</span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Engagement Quality</span>
              <span className="font-bold text-green-600">
                {listing.cloneConversionRate >= 8 ? 'Excellent' : listing.cloneConversionRate >= 6 ? 'Good' : 'Moderate'}
              </span>
            </div>
          </div>

          {/* Conversion Bar */}
          <div className="space-y-2">
            <div className="text-xs text-gray-600 mb-1">Conversion Performance</div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-full transition-all"
                style={{ width: `${Math.min(listing.cloneConversionRate * 10, 100)}%` }}
              />
            </div>
            <div className="text-xs text-gray-600">
              {listing.cloneConversionRate >= 8 && '🔥 High engagement - proven cultural impact'}
              {listing.cloneConversionRate >= 6 && listing.cloneConversionRate < 8 && '✨ Strong performance - reliable choice'}
              {listing.cloneConversionRate < 6 && '📊 Growing momentum - early adopter opportunity'}
            </div>
          </div>
        </div>

        {/* Monetization History */}
        <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-bold text-gray-900 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-yellow-600" />
              Monetization History
            </h4>
            <span className="px-3 py-1 bg-yellow-600 text-white text-xs font-bold rounded-full">
              ${listing.monetizationHistory.toFixed(2)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <div className="text-gray-600 text-sm mb-1">Lifetime Earnings</div>
              <div className="text-xl font-bold text-gray-900">${listing.monetizationHistory.toFixed(2)}</div>
            </div>

            <div>
              <div className="text-gray-600 text-sm mb-1">Est. Monthly</div>
              <div className="text-xl font-bold text-gray-900">${estimatedMonthlyEarnings.toFixed(2)}</div>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Per Clone Value</span>
              <span className="font-bold text-gray-900">
                ${(listing.monetizationHistory / listing.totalClones).toFixed(2)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-600">LOOPRank Impact</span>
              <span className="font-bold text-blue-600">
                {listing.looprank >= 90 ? 'Timeless' : listing.looprank >= 75 ? 'High Value' : 'Growing'}
              </span>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-yellow-200">
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <TrendingUp className="w-4 h-4" />
              <span>
                Revenue potential: <span className="font-bold text-yellow-700">
                  ${(listing.monetizationHistory / listing.totalClones * 5).toFixed(2)}
                </span> projected for 5 additional clones
              </span>
            </div>
          </div>
        </div>

        {/* Investment Quality Score */}
        <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-bold flex items-center gap-2">
              <Award className="w-5 h-5" />
              Investment Quality Score
            </h4>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-xs font-bold rounded-full">
              {((listing.looprank + listing.cloneConversionRate * 5) / 2).toFixed(1)}/100
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="text-center">
              <div className="text-white/80 mb-1">Cultural Impact</div>
              <div className="text-2xl font-bold">{listing.looprank}</div>
            </div>

            <div className="text-center">
              <div className="text-white/80 mb-1">Market Proven</div>
              <div className="text-2xl font-bold">{listing.totalClones}</div>
            </div>

            <div className="text-center">
              <div className="text-white/80 mb-1">ROI Potential</div>
              <div className="text-2xl font-bold">{listing.cloneConversionRate}%</div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-white/20 text-sm text-white/90">
            💡 This memory has demonstrated strong cultural resonance and consistent monetization,
            making it a reliable investment for licensing.
          </div>
        </div>
      </div>
    </div>
  );
}
