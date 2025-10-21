/**
 * Marketplace Licensing Modal
 * Contract preview, rights selection, and purchase flow
 */

import React, { useState } from 'react';
import {
  X,
  FileText,
  Shield,
  DollarSign,
  Check,
  AlertCircle,
  Sparkles,
  GitBranch,
  MapPin,
  Clock,
  Award,
  Users,
} from 'lucide-react';

interface MarketplaceListing {
  id: string;
  listingNumber: string;
  memoryName: string;
  ownerName: string;
  ownerVerified: boolean;
  looprank: number;
  tier: string;
  tierEmoji: string;
  licensingPrice: number;
  styleNodes: string[];
  originRegion: string;
  influenceRegions: string[];
  totalClones: number;
  remixCountries: number;
  licensingTypes: string[];
  culturalLineage: string;
}

interface LicensingModalProps {
  listing: MarketplaceListing;
  onClose: () => void;
}

export default function MarketplaceLicensingModal({ listing, onClose }: LicensingModalProps) {
  const [licenseType, setLicenseType] = useState<'organic' | 'commercial'>('organic');
  const [selectedRights, setSelectedRights] = useState<string[]>(['remix_only']);
  const [duration, setDuration] = useState('6_months');
  const [paymentMethod, setPaymentMethod] = useState<'culture_tokens' | 'fiat'>('culture_tokens');
  const [showPlatformClause, setShowPlatformClause] = useState(false);

  const rightsOptions = [
    { id: 'remix_only', label: 'Remix Only', price: listing.licensingPrice, description: 'Create remixes for personal use' },
    { id: 'commercial_use', label: 'Commercial Use', price: listing.licensingPrice * 1.5, description: 'Use in commercial projects' },
    { id: 'resale_rights', label: 'Resale Rights', price: listing.licensingPrice * 2, description: 'Resell licensed content' },
    { id: 'all_rights', label: 'All Rights', price: listing.licensingPrice * 2.5, description: 'Full licensing with all permissions' },
  ];

  const durationOptions = [
    { id: '6_months', label: '6 Months', multiplier: 1.0 },
    { id: '1_year', label: '1 Year', multiplier: 1.8 },
    { id: '2_years', label: '2 Years', multiplier: 3.2 },
    { id: 'perpetual', label: 'Perpetual', multiplier: 5.0 },
  ];

  const calculatePrice = () => {
    const typeMultiplier = licenseType === 'organic' ? 1.0 : 2.0;
    const selectedOption = rightsOptions.find(r => selectedRights.includes(r.id));
    const basePrice = (selectedOption?.price || listing.licensingPrice) * typeMultiplier;
    const durationMultiplier = durationOptions.find(d => d.id === duration)?.multiplier || 1;
    return basePrice * durationMultiplier;
  };

  const platformShare = finalPrice * 0.20;
  const creatorShare = finalPrice * 0.25;
  const contributorShare = finalPrice * 0.08;
  const licenseeValue = finalPrice - platformShare - creatorShare - contributorShare;

  const finalPrice = calculatePrice();
  const cultureTokens = Math.floor(finalPrice * 100);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">License Memory</h2>
            <p className="text-gray-600">{listing.memoryName}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* License Type Selection */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Select License Type</h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setLicenseType('organic')}
                className={`
                  p-6 rounded-xl border-2 text-left transition-all relative
                  ${licenseType === 'organic'
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'}
                `}
              >
                {licenseType === 'organic' && (
                  <div className="absolute top-3 right-3">
                    <Check className="w-5 h-5 text-green-600" />
                  </div>
                )}
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div className="font-bold text-gray-900 mb-2">Organic License</div>
                <p className="text-sm text-gray-600 mb-3">For remixing, reposting, re-threading by peers (non-commercial)</p>
                <div className="text-2xl font-bold text-green-600">1.0× multiplier</div>
                <p className="text-xs text-gray-500 mt-1">Community use</p>
              </button>

              <button
                onClick={() => setLicenseType('commercial')}
                className={`
                  p-6 rounded-xl border-2 text-left transition-all relative
                  ${licenseType === 'commercial'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'}
                `}
              >
                {licenseType === 'commercial' && (
                  <div className="absolute top-3 right-3">
                    <Check className="w-5 h-5 text-blue-600" />
                  </div>
                )}
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div className="font-bold text-gray-900 mb-2">Commercial License</div>
                <p className="text-sm text-gray-600 mb-3">For ad campaigns, branded content, resale bundles</p>
                <div className="text-2xl font-bold text-blue-600">2.0× multiplier</div>
                <p className="text-xs text-gray-500 mt-1">Requires Face Pin approval</p>
              </button>
            </div>

            {licenseType === 'commercial' && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900">
                    <span className="font-bold block mb-1">Commercial License Requirements</span>
                    Face Pin™ verification required for all commercial use. Increased licensing fee applies (1.5-2.5× multiplier).
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* Memory Info Card */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border-2 border-blue-200 p-6">
            <div className="flex items-start gap-4">
              <div className="text-6xl">{listing.tierEmoji}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{listing.memoryName}</h3>
                  {listing.ownerVerified && (
                    <Shield className="w-5 h-5 text-blue-600" title="Face Pin Verified" />
                  )}
                </div>
                <p className="text-gray-600 mb-3">by @{listing.ownerName}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <div className="text-gray-600 mb-1">LOOPRank™</div>
                    <div className="font-bold text-blue-600 text-lg">{listing.looprank}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">Total Clones</div>
                    <div className="font-bold text-gray-900">{listing.totalClones}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">Origin</div>
                    <div className="font-bold text-gray-900">{listing.originRegion}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">Reach</div>
                    <div className="font-bold text-gray-900">{listing.influenceRegions.length} regions</div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-blue-200">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <GitBranch className="w-4 h-4" />
                    <span>{listing.culturalLineage}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contract Summary */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-green-600" />
              Auto-Generated License Agreement
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Contract Number</span>
                <span className="font-mono font-bold text-gray-900">{listing.listingNumber}-LIC</span>
              </div>

              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Licensor</span>
                <span className="font-bold text-gray-900">@{listing.ownerName}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Memory Asset</span>
                <span className="font-bold text-gray-900">{listing.memoryName}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">LOOPRank Score</span>
                <span className="font-bold text-blue-600">{listing.looprank}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Cultural Origin Credit</span>
                <span className="font-bold text-green-600">Required</span>
              </div>
            </div>
          </div>

          {/* Rights Selection */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Select Licensing Rights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {rightsOptions.map((option) => {
                const isSelected = selectedRights.includes(option.id);
                const isAvailable = listing.licensingTypes.includes(option.id) || option.id === 'remix_only';

                return (
                  <button
                    key={option.id}
                    onClick={() => {
                      if (isAvailable) {
                        setSelectedRights([option.id]);
                      }
                    }}
                    disabled={!isAvailable}
                    className={`
                      p-4 rounded-lg border-2 text-left transition-all relative
                      ${isSelected
                        ? 'border-blue-500 bg-blue-50'
                        : isAvailable
                        ? 'border-gray-200 hover:border-gray-300'
                        : 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed'}
                    `}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2">
                        <Check className="w-5 h-5 text-blue-600" />
                      </div>
                    )}

                    <div className="font-bold text-gray-900 mb-1">{option.label}</div>
                    <p className="text-xs text-gray-600 mb-2">{option.description}</p>
                    <div className="text-lg font-bold text-green-600">
                      ${option.price.toFixed(2)}
                    </div>
                    {!isAvailable && (
                      <div className="text-xs text-red-600 mt-1">Not available</div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Duration Selection */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">License Duration</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {durationOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setDuration(option.id)}
                  className={`
                    p-4 rounded-lg border-2 text-center transition-all
                    ${duration === option.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'}
                  `}
                >
                  <div className="font-bold text-gray-900 mb-1">{option.label}</div>
                  <div className="text-xs text-gray-600">{option.multiplier}x</div>
                </button>
              ))}
            </div>
          </div>

          {/* Face Pin Notice */}
          {listing.ownerVerified && (
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 flex items-start gap-3">
              <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-bold text-green-900 mb-1">Face Pin™ Verified</div>
                <p className="text-green-700">
                  All image and IP usage rights have been pre-verified through Face Pin consent layer.
                  You're cleared to use any faces or personal IP in this memory.
                </p>
              </div>
            </div>
          )}

          {/* IMMUTABLE PLATFORM SHARE CLAUSE - SECTION 7 */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl p-6 border-2 border-gray-700">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-gray-900" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-bold">SECTION 7 — PLATFORM SHARE</h3>
                  <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
                    IMMUTABLE
                  </span>
                </div>
                <div className="text-sm text-gray-300 mb-3">
                  This clause is non-negotiable and locked into all smart contract templates
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 mb-4">
              <p className="text-sm text-white leading-relaxed">
                The <span className="font-bold">FinePOSEY platform receives a fixed 20% share</span> of all revenue generated from this license agreement, including:
              </p>
              <ul className="mt-3 space-y-2 text-sm text-gray-200">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Upfront licensing fees</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Ongoing affiliate or resale revenue</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Paid clone distribution</span>
                </li>
              </ul>
            </div>

            <div className="flex items-start gap-2 text-sm text-yellow-300">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <p>
                This share is <span className="font-bold">non-negotiable</span> and locked into all smart contract templates to preserve consistency, fairness, and platform-wide economic balance.
              </p>
            </div>

            <button
              onClick={() => setShowPlatformClause(!showPlatformClause)}
              className="mt-4 w-full px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/30 rounded-lg text-sm font-medium transition-colors"
            >
              {showPlatformClause ? 'Hide' : 'Show'} Full Contract Terms
            </button>

            {showPlatformClause && (
              <div className="mt-4 p-4 bg-white/5 rounded-lg border border-white/20 text-xs text-gray-300 space-y-2">
                <div className="font-bold text-white mb-2">Complete Platform Share Clause:</div>
                <p className="leading-relaxed">
                  Section 7 of this Smart Licensing Contract establishes that FinePOSEY, as the platform provider, shall receive exactly twenty percent (20%) of all gross revenue generated under this agreement. This percentage is calculated from the total transaction value before any other distributions are made. The platform share covers infrastructure costs, smart contract execution, payment processing, dispute resolution, cultural IP protection systems, Face Pin™ verification services, and ongoing platform maintenance. This clause cannot be modified, waived, or renegotiated under any circumstances. Any attempt to circumvent, reduce, or eliminate the platform share constitutes a material breach of this agreement and may result in immediate termination of the license and legal action.
                </p>
                <div className="pt-2 border-t border-white/20 mt-3">
                  <p className="text-yellow-300 font-medium">
                    ⚠️ This clause is marked as <span className="font-bold">NON-EDITABLE</span> in the contract builder UI and stored in blockchain-ready metadata for permanent verification.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Price Breakdown */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Price Breakdown</h3>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Base Rate (LOOPRank {listing.looprank})</span>
                <span className="font-bold text-gray-900">${listing.licensingPrice.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Selected Rights</span>
                <span className="font-bold text-gray-900">
                  {rightsOptions.find(r => selectedRights.includes(r.id))?.label}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Duration Multiplier</span>
                <span className="font-bold text-gray-900">
                  {durationOptions.find(d => d.id === duration)?.multiplier}x
                </span>
              </div>

              <div className="border-t border-gray-300 pt-3 flex justify-between">
                <span className="font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-green-600">${finalPrice.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="border-t border-gray-300 pt-4">
              <h4 className="font-bold text-gray-900 mb-3">Payment Method</h4>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPaymentMethod('culture_tokens')}
                  className={`
                    p-4 rounded-lg border-2 transition-all
                    ${paymentMethod === 'culture_tokens'
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'}
                  `}
                >
                  <Sparkles className="w-5 h-5 mx-auto mb-2 text-purple-600" />
                  <div className="font-bold text-gray-900 text-sm mb-1">Culture Tokens</div>
                  <div className="text-lg font-bold text-purple-600">{cultureTokens.toLocaleString()}</div>
                </button>

                <button
                  onClick={() => setPaymentMethod('fiat')}
                  className={`
                    p-4 rounded-lg border-2 transition-all
                    ${paymentMethod === 'fiat'
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'}
                  `}
                >
                  <DollarSign className="w-5 h-5 mx-auto mb-2 text-green-600" />
                  <div className="font-bold text-gray-900 text-sm mb-1">USD</div>
                  <div className="text-lg font-bold text-green-600">${finalPrice.toFixed(2)}</div>
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-bold"
            >
              Cancel
            </button>
            <button
              className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all font-bold"
            >
              Confirm & License
            </button>
          </div>

          {/* Terms Notice */}
          <p className="text-xs text-center text-gray-500">
            By confirming, you agree to the LOOP™ Licensing Terms and the memory creator's usage guidelines.
            All licenses are bound to the smart contract and Clone Tree™ lineage tracking.
          </p>
        </div>
      </div>
    </div>
  );
}
