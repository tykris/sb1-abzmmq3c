import { Star, Shield, TrendingUp, Award, AlertTriangle, ExternalLink, CheckCircle } from 'lucide-react';
import type { BrandWithDetails } from '../types/brandQuality';

interface BrandProfileCardProps {
  brand: BrandWithDetails;
  onViewDetails?: () => void;
  showFullDetails?: boolean;
}

export default function BrandProfileCard({ brand, onViewDetails, showFullDetails = false }: BrandProfileCardProps) {
  const getVerificationColor = () => {
    if (!brand.verification) return 'bg-gray-100 text-gray-700';

    const colors = {
      premium_verified: 'bg-purple-100 text-purple-700',
      verified: 'bg-blue-100 text-blue-700',
      community_trusted: 'bg-green-100 text-green-700',
      under_review: 'bg-yellow-100 text-yellow-700',
      pending: 'bg-gray-100 text-gray-700',
    };

    return colors[brand.verification.verification_status as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  const getTierColor = () => {
    const colors = {
      luxury: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      premium: 'bg-purple-100 text-purple-800 border-purple-200',
      mid_tier: 'bg-blue-100 text-blue-800 border-blue-200',
      indie: 'bg-green-100 text-green-800 border-green-200',
      emerging: 'bg-gray-100 text-gray-800 border-gray-200',
    };

    return colors[brand.brand_tier];
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      {/* Banner */}
      {brand.banner_url && (
        <div className="h-32 bg-gradient-to-r from-gray-100 to-gray-200 relative">
          <img
            src={brand.banner_url}
            alt={`${brand.brand_name} banner`}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className={`p-6 ${!brand.banner_url ? 'pt-8' : ''}`}>
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          {brand.logo_url && (
            <img
              src={brand.logo_url}
              alt={brand.brand_name}
              className={`w-16 h-16 rounded-lg object-cover border-2 border-white ${
                brand.banner_url ? '-mt-10' : ''
              }`}
            />
          )}
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{brand.brand_name}</h3>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded-full border font-medium capitalize ${getTierColor()}`}>
                    {brand.brand_tier.replace('_', ' ')}
                  </span>
                  <span className="text-xs text-gray-500 capitalize">{brand.brand_type}</span>
                </div>
              </div>

              {/* Verification Badge */}
              {brand.verification && brand.verification.verification_status !== 'pending' && (
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getVerificationColor()}`}>
                  <CheckCircle className="w-3 h-3 inline mr-1" />
                  {brand.verification.verification_tier === 'premium' ? 'Premium' : 'Verified'}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bio */}
        {brand.brand_bio && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {brand.brand_bio}
          </p>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-gray-200">
          {/* Quality Score */}
          {brand.quality_score && (
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Shield className="w-4 h-4 text-gray-600" />
                <span className="text-lg font-bold text-gray-900">
                  {brand.quality_score.overall_score}
                </span>
              </div>
              <p className="text-xs text-gray-500">Quality Score</p>
            </div>
          )}

          {/* Rating */}
          {brand.average_rating && (
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-lg font-bold text-gray-900">
                  {brand.average_rating.toFixed(1)}
                </span>
              </div>
              <p className="text-xs text-gray-500">{brand.review_count} reviews</p>
            </div>
          )}

          {/* Campaigns */}
          {brand.quality_score && (
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendingUp className="w-4 h-4 text-gray-600" />
                <span className="text-lg font-bold text-gray-900">
                  {brand.quality_score.completed_campaigns}
                </span>
              </div>
              <p className="text-xs text-gray-500">Campaigns</p>
            </div>
          )}
        </div>

        {/* Trust Badges */}
        {brand.trust_badges && brand.trust_badges.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {brand.trust_badges.slice(0, 3).map((badge) => (
              <div
                key={badge.id}
                className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-50 border border-yellow-200 rounded-full text-xs font-medium text-yellow-800"
              >
                <Award className="w-3 h-3" />
                {badge.badge_name}
              </div>
            ))}
          </div>
        )}

        {/* Brand Values */}
        {brand.brand_values && brand.brand_values.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {brand.brand_values.slice(0, 4).map((value) => (
              <span
                key={value}
                className="px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-700 capitalize"
              >
                {value}
              </span>
            ))}
          </div>
        )}

        {/* Warning if blocked */}
        {brand.is_blocked && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-red-700">
                This brand is currently restricted. View details for more information.
              </p>
            </div>
          </div>
        )}

        {/* Additional Details (if showFullDetails) */}
        {showFullDetails && (
          <div className="space-y-3 mb-4 pt-4 border-t border-gray-200">
            {brand.headquarters_country && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Headquarters:</span>
                <span className="font-medium text-gray-900">{brand.headquarters_country}</span>
              </div>
            )}

            {brand.founded_year && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Founded:</span>
                <span className="font-medium text-gray-900">{brand.founded_year}</span>
              </div>
            )}

            {brand.company_size && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Company Size:</span>
                <span className="font-medium text-gray-900 capitalize">{brand.company_size}</span>
              </div>
            )}

            {brand.quality_score && (
              <div className="grid grid-cols-2 gap-2 mt-3">
                <div className="bg-gray-50 rounded-lg p-2">
                  <p className="text-xs text-gray-600">Payment Score</p>
                  <p className="text-lg font-bold text-gray-900">
                    {brand.quality_score.payment_reliability_score}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-2">
                  <p className="text-xs text-gray-600">Communication</p>
                  <p className="text-lg font-bold text-gray-900">
                    {brand.quality_score.communication_score}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          {onViewDetails && (
            <button
              onClick={onViewDetails}
              className="flex-1 py-2.5 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              View Full Profile
            </button>
          )}

          {brand.website_url && (
            <a
              href={brand.website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
            >
              <ExternalLink className="w-4 h-4 text-gray-600" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
