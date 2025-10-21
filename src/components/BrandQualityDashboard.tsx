import { Shield, TrendingUp, TrendingDown, Star, AlertTriangle, CheckCircle, Clock, DollarSign, Users, Award } from 'lucide-react';
import type { BrandWithDetails, BrandQualityScore } from '../types/brandQuality';

interface BrandQualityDashboardProps {
  brand: BrandWithDetails;
  qualityScore: BrandQualityScore;
  showDetailedMetrics?: boolean;
}

export default function BrandQualityDashboard({ brand, qualityScore, showDetailedMetrics = true }: BrandQualityDashboardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-50 border-green-200';
    if (score >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'declining':
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getVerificationBadge = () => {
    if (!brand.verification) return null;

    const badges = {
      premium_verified: { label: 'Premium Verified', color: 'bg-purple-100 text-purple-700 border-purple-300' },
      verified: { label: 'Verified', color: 'bg-blue-100 text-blue-700 border-blue-300' },
      community_trusted: { label: 'Community Trusted', color: 'bg-green-100 text-green-700 border-green-300' },
      under_review: { label: 'Under Review', color: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
      pending: { label: 'Pending', color: 'bg-gray-100 text-gray-700 border-gray-300' },
    };

    const status = brand.verification.verification_status;
    const badge = badges[status as keyof typeof badges];

    if (!badge) return null;

    return (
      <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${badge.color}`}>
        <CheckCircle className="w-4 h-4" />
        {badge.label}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            {brand.logo_url && (
              <img
                src={brand.logo_url}
                alt={brand.brand_name}
                className="w-16 h-16 rounded-lg object-cover border border-gray-200"
              />
            )}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold text-gray-900">{brand.brand_name}</h2>
                {getVerificationBadge()}
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="capitalize">{brand.brand_tier} Brand</span>
                <span>•</span>
                <span className="capitalize">{brand.brand_type}</span>
                {brand.headquarters_country && (
                  <>
                    <span>•</span>
                    <span>{brand.headquarters_country}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          {brand.trust_badges && brand.trust_badges.length > 0 && (
            <div className="flex gap-2">
              {brand.trust_badges.slice(0, 3).map((badge) => (
                <div
                  key={badge.id}
                  className="group relative"
                  title={badge.badge_description}
                >
                  <Award className="w-6 h-6 text-yellow-500" />
                  <div className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {badge.badge_name}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Overall Quality Score */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-gray-700" />
              <div>
                <h3 className="text-sm font-medium text-gray-600">Overall Quality Score</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-3xl font-bold ${getScoreColor(qualityScore.overall_score)}`}>
                    {qualityScore.overall_score}
                  </span>
                  <span className="text-gray-500">/100</span>
                  {getTrendIcon(qualityScore.score_trend)}
                </div>
              </div>
            </div>

            {brand.average_rating && (
              <div className="text-right">
                <h3 className="text-sm font-medium text-gray-600">Creator Rating</h3>
                <div className="flex items-center gap-2 mt-1">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="text-2xl font-bold text-gray-900">{brand.average_rating.toFixed(1)}</span>
                  <span className="text-gray-500">({brand.review_count} reviews)</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detailed Metrics Grid */}
      {showDetailedMetrics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Reputation Score */}
          <div className={`rounded-xl border p-5 ${getScoreBg(qualityScore.reputation_score)}`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-gray-700">Reputation</h4>
              <Shield className="w-5 h-5 text-gray-600" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`text-3xl font-bold ${getScoreColor(qualityScore.reputation_score)}`}>
                {qualityScore.reputation_score}
              </span>
              <span className="text-gray-600">/100</span>
            </div>
          </div>

          {/* Payment Reliability */}
          <div className={`rounded-xl border p-5 ${getScoreBg(qualityScore.payment_reliability_score)}`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-gray-700">Payment Reliability</h4>
              <DollarSign className="w-5 h-5 text-gray-600" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`text-3xl font-bold ${getScoreColor(qualityScore.payment_reliability_score)}`}>
                {qualityScore.payment_reliability_score}
              </span>
              <span className="text-gray-600">/100</span>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              {qualityScore.payment_on_time_rate}% paid on time
            </p>
          </div>

          {/* Creator Satisfaction */}
          <div className={`rounded-xl border p-5 ${getScoreBg(qualityScore.creator_satisfaction_score)}`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-gray-700">Creator Satisfaction</h4>
              <Users className="w-5 h-5 text-gray-600" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`text-3xl font-bold ${getScoreColor(qualityScore.creator_satisfaction_score)}`}>
                {qualityScore.creator_satisfaction_score}
              </span>
              <span className="text-gray-600">/100</span>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              {qualityScore.creator_retention_rate}% work again
            </p>
          </div>

          {/* Communication Score */}
          <div className={`rounded-xl border p-5 ${getScoreBg(qualityScore.communication_score)}`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-gray-700">Communication</h4>
              <Clock className="w-5 h-5 text-gray-600" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`text-3xl font-bold ${getScoreColor(qualityScore.communication_score)}`}>
                {qualityScore.communication_score}
              </span>
              <span className="text-gray-600">/100</span>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              {qualityScore.response_time_hours}h avg response
            </p>
          </div>

          {/* Cultural Sensitivity */}
          <div className={`rounded-xl border p-5 ${getScoreBg(qualityScore.cultural_sensitivity_score)}`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-gray-700">Cultural Sensitivity</h4>
              <Shield className="w-5 h-5 text-gray-600" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`text-3xl font-bold ${getScoreColor(qualityScore.cultural_sensitivity_score)}`}>
                {qualityScore.cultural_sensitivity_score}
              </span>
              <span className="text-gray-600">/100</span>
            </div>
          </div>

          {/* Authenticity Score */}
          <div className={`rounded-xl border p-5 ${getScoreBg(qualityScore.authenticity_score)}`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-gray-700">Authenticity</h4>
              <CheckCircle className="w-5 h-5 text-gray-600" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`text-3xl font-bold ${getScoreColor(qualityScore.authenticity_score)}`}>
                {qualityScore.authenticity_score}
              </span>
              <span className="text-gray-600">/100</span>
            </div>
          </div>
        </div>
      )}

      {/* Campaign Performance */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-600">Completed Campaigns</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{qualityScore.completed_campaigns}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Disputed Campaigns</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{qualityScore.disputed_campaigns}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Avg POV Performance</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {(qualityScore.average_pov_performance / 1000).toFixed(1)}K
            </p>
            <p className="text-xs text-gray-500">views per POV</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Creator Retention</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {qualityScore.creator_retention_rate}%
            </p>
          </div>
        </div>
      </div>

      {/* Safety Warnings */}
      {brand.is_blocked && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-red-900 mb-1">Brand Restricted</h4>
              <p className="text-sm text-red-700">
                This brand is currently restricted on the platform. Please review safety reports before engaging.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Quality Trend Indicator */}
      <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getTrendIcon(qualityScore.score_trend)}
            <span className="text-sm font-medium text-gray-700 capitalize">
              Quality Trend: {qualityScore.score_trend}
            </span>
          </div>
          <span className="text-xs text-gray-500">
            Last updated: {new Date(qualityScore.last_updated).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
}
