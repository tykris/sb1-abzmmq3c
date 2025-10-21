/**
 * Monetization Tier Dashboard
 * LOOPRank-based earning potential and tier management
 */

import React, { useState } from 'react';
import {
  Award,
  DollarSign,
  TrendingUp,
  Crown,
  Zap,
  Tag,
  Gift,
  ArrowUpRight,
  Info,
  Lock,
  Unlock,
  Star,
  Target,
  ShoppingBag,
  FileText,
  Sparkles,
  ChevronRight,
} from 'lucide-react';

interface TierConfig {
  code: string;
  name: string;
  label: string;
  emoji: string;
  loopRankMin: number;
  loopRankMax: number;
  licensingPercentage: number;
  affiliateMultiplier: number;
  platformFee: number;
  benefits: string[];
  color: string;
  gradient: string;
}

interface MemoryTierAssignment {
  id: string;
  memoryName: string;
  currentTier: string;
  currentLoopRank: number;
  licensingPrice: number;
  monthlyEstimate: number;
  lifetimeEarnings: number;
  isMarketplaceEligible: boolean;
}

export default function MonetizationTierDashboard() {
  const [currentUserTier] = useState<string>('tier_a');
  const [currentLoopRank] = useState(88);

  const tiers: TierConfig[] = [
    {
      code: 'tier_s',
      name: 'Tier S',
      label: 'Timeless IP',
      emoji: '🌟',
      loopRankMin: 90,
      loopRankMax: 100,
      licensingPercentage: 25,
      affiliateMultiplier: 2.0,
      platformFee: 5,
      benefits: [
        'Cultural Grant Invitations',
        'Style Node Fast Track',
        '7-day Feed Pin Priority',
        'Exclusive Licensing Access',
      ],
      color: 'yellow',
      gradient: 'from-yellow-500 to-amber-600',
    },
    {
      code: 'tier_a',
      name: 'Tier A',
      label: 'High Influence',
      emoji: '🔁',
      loopRankMin: 75,
      loopRankMax: 89,
      licensingPercentage: 20,
      affiliateMultiplier: 1.5,
      platformFee: 7,
      benefits: [
        'Style Node Fast Track',
        'Peer Picks Circulation',
        'Enhanced Visibility',
      ],
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-600',
    },
    {
      code: 'tier_b',
      name: 'Tier B',
      label: 'Recurrent Style',
      emoji: '📎',
      loopRankMin: 50,
      loopRankMax: 74,
      licensingPercentage: 15,
      affiliateMultiplier: 1.2,
      platformFee: 10,
      benefits: [
        '"From Your Past" Carousels',
        'Standard Licensing',
      ],
      color: 'purple',
      gradient: 'from-purple-500 to-blue-600',
    },
    {
      code: 'tier_c',
      name: 'Tier C',
      label: 'Dormant Asset',
      emoji: '🗃',
      loopRankMin: 0,
      loopRankMax: 49,
      licensingPercentage: 10,
      affiliateMultiplier: 1.0,
      platformFee: 12,
      benefits: [
        'Basic Monetization',
        'Reactivation Eligible',
      ],
      color: 'gray',
      gradient: 'from-gray-500 to-slate-600',
    },
  ];

  const memories: MemoryTierAssignment[] = [
    { id: '1', memoryName: 'City Core 2023', currentTier: 'tier_s', currentLoopRank: 91, licensingPrice: 68.85, monthlyEstimate: 145, lifetimeEarnings: 1823, isMarketplaceEligible: true },
    { id: '2', memoryName: 'Quiet Luxury NYE', currentTier: 'tier_a', currentLoopRank: 88, licensingPrice: 57.20, monthlyEstimate: 98, lifetimeEarnings: 1245, isMarketplaceEligible: true },
    { id: '3', memoryName: 'Tokyo Minimalist', currentTier: 'tier_a', currentLoopRank: 82, licensingPrice: 53.30, monthlyEstimate: 72, lifetimeEarnings: 892, isMarketplaceEligible: true },
    { id: '4', memoryName: 'Red Beret Paris', currentTier: 'tier_a', currentLoopRank: 76, licensingPrice: 49.40, monthlyEstimate: 54, lifetimeEarnings: 567, isMarketplaceEligible: true },
    { id: '5', memoryName: 'Casual Friday', currentTier: 'tier_b', currentLoopRank: 68, licensingPrice: 37.40, monthlyEstimate: 28, lifetimeEarnings: 234, isMarketplaceEligible: false },
  ];

  const currentTierConfig = tiers.find(t => t.code === currentUserTier)!;
  const nextTierConfig = tiers.find(t => t.loopRankMin > currentLoopRank);
  const pointsToNextTier = nextTierConfig ? nextTierConfig.loopRankMin - currentLoopRank : 0;

  const calculatePrice = (loopRank: number, tier: string) => {
    const baseRate = 50;
    const tierConfig = tiers.find(t => t.code === tier)!;
    const tierMultiplier = tier === 'tier_s' ? 1.5 : tier === 'tier_a' ? 1.3 : tier === 'tier_b' ? 1.1 : 1.0;
    return baseRate * (loopRank / 100) * tierMultiplier;
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
          <Crown className="w-8 h-8 text-yellow-600" />
          Monetization Tiers
        </h1>
        <p className="text-gray-600">Scale your earning potential with cultural impact</p>
      </div>

      {/* Current Tier Status */}
      <div className={`bg-gradient-to-br ${currentTierConfig.gradient} rounded-2xl p-8 text-white`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="text-6xl">{currentTierConfig.emoji}</div>
            <div>
              <div className="text-sm text-white/80 mb-1">Your Current Tier</div>
              <h2 className="text-4xl font-bold mb-1">{currentTierConfig.name}</h2>
              <p className="text-xl text-white/90">{currentTierConfig.label}</p>
            </div>
          </div>

          <div className="text-right">
            <div className="text-sm text-white/80 mb-1">LOOPRank™</div>
            <div className="text-5xl font-bold">{currentLoopRank}</div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                <FileText className="w-4 h-4" />
                Licensing Royalty
              </div>
              <div className="text-3xl font-bold">{currentTierConfig.licensingPercentage}%</div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                <ShoppingBag className="w-4 h-4" />
                Affiliate Multiplier
              </div>
              <div className="text-3xl font-bold">{currentTierConfig.affiliateMultiplier}×</div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                <DollarSign className="w-4 h-4" />
                Platform Fee
              </div>
              <div className="text-3xl font-bold">{currentTierConfig.platformFee}%</div>
            </div>
          </div>
        </div>

        {nextTierConfig && (
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-white/80">
              {pointsToNextTier} points to {nextTierConfig.name}
            </span>
            <div className="flex-1 mx-4 h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all"
                style={{ width: `${((currentLoopRank - currentTierConfig.loopRankMin) / (currentTierConfig.loopRankMax - currentTierConfig.loopRankMin)) * 100}%` }}
              />
            </div>
            <span className="font-medium">{Math.round(((currentLoopRank - currentTierConfig.loopRankMin) / (currentTierConfig.loopRankMax - currentTierConfig.loopRankMin)) * 100)}%</span>
          </div>
        )}
      </div>

      {/* Tier Comparison */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Award className="w-6 h-6 text-blue-600" />
          All Tiers Overview
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {tiers.map((tier) => {
            const isCurrentTier = tier.code === currentUserTier;
            const isLocked = tier.loopRankMin > currentLoopRank;

            return (
              <div
                key={tier.code}
                className={`
                  relative rounded-xl border-2 p-6 transition-all
                  ${isCurrentTier
                    ? `border-${tier.color}-500 bg-${tier.color}-50 shadow-lg`
                    : isLocked
                    ? 'border-gray-200 bg-gray-50 opacity-60'
                    : 'border-gray-200 hover:border-gray-300'}
                `}
              >
                {isCurrentTier && (
                  <div className="absolute -top-3 -right-3">
                    <div className={`px-3 py-1 bg-gradient-to-r ${tier.gradient} text-white text-xs font-bold rounded-full shadow-lg`}>
                      CURRENT
                    </div>
                  </div>
                )}

                {isLocked && (
                  <div className="absolute top-4 right-4">
                    <Lock className="w-5 h-5 text-gray-400" />
                  </div>
                )}

                <div className="text-center mb-4">
                  <div className="text-5xl mb-2">{tier.emoji}</div>
                  <h3 className="font-bold text-xl text-gray-900 mb-1">{tier.name}</h3>
                  <p className="text-sm text-gray-600">{tier.label}</p>
                  <div className="mt-2 text-xs text-gray-500">
                    LOOPRank {tier.loopRankMin}–{tier.loopRankMax}
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Licensing</span>
                    <span className="font-bold text-gray-900">{tier.licensingPercentage}%</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Affiliate</span>
                    <span className="font-bold text-gray-900">{tier.affiliateMultiplier}×</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Platform Fee</span>
                    <span className="font-bold text-gray-900">{tier.platformFee}%</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="text-xs font-semibold text-gray-700 mb-2">BENEFITS</div>
                  <ul className="space-y-1">
                    {tier.benefits.map((benefit, index) => (
                      <li key={index} className="text-xs text-gray-600 flex items-start gap-1">
                        <Star className="w-3 h-3 flex-shrink-0 mt-0.5 text-gray-400" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pricing Calculator */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-green-600" />
          Licensing Price Calculator
        </h2>

        <div className="bg-white rounded-lg p-6 mb-4">
          <div className="text-center mb-6">
            <div className="text-sm text-gray-600 mb-2">Formula</div>
            <div className="font-mono text-lg text-gray-900 bg-gray-50 p-3 rounded">
              base_rate × (LOOPRank ÷ 100) × tier_multiplier
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-1">Base Rate</div>
              <div className="text-3xl font-bold text-gray-900">$50</div>
            </div>

            <div className="text-center">
              <div className="text-sm text-gray-600 mb-1">Your LOOPRank Factor</div>
              <div className="text-3xl font-bold text-blue-600">{(currentLoopRank / 100).toFixed(2)}</div>
            </div>

            <div className="text-center">
              <div className="text-sm text-gray-600 mb-1">Tier Multiplier</div>
              <div className="text-3xl font-bold text-purple-600">
                {currentUserTier === 'tier_s' ? '1.5' : currentUserTier === 'tier_a' ? '1.3' : currentUserTier === 'tier_b' ? '1.1' : '1.0'}×
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 text-center">
            <div className="text-sm text-gray-600 mb-2">Your Licensing Price</div>
            <div className="text-5xl font-bold text-green-600">
              ${calculatePrice(currentLoopRank, currentUserTier).toFixed(2)}
            </div>
          </div>
        </div>

        <div className="text-sm text-gray-600 text-center">
          Price automatically adjusts as your LOOPRank changes
        </div>
      </div>

      {/* Memory Tier Assignments */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Tag className="w-6 h-6 text-purple-600" />
          Your Memory Tiers
        </h2>

        <div className="space-y-3">
          {memories.map((memory) => {
            const tierConfig = tiers.find(t => t.code === memory.currentTier)!;

            return (
              <div
                key={memory.id}
                className="flex items-center justify-between p-4 rounded-lg border-2 border-gray-200 hover:border-purple-300 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className={`text-4xl`}>{tierConfig.emoji}</div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-gray-900">{memory.memoryName}</h3>
                      {memory.isMarketplaceEligible && (
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                          MARKETPLACE
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Award className="w-3 h-3" />
                        LOOPRank {memory.currentLoopRank}
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        ${memory.licensingPrice.toFixed(2)} license
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="w-3 h-3" />
                        ${memory.monthlyEstimate}/mo est.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm text-gray-600 mb-1">Lifetime</div>
                  <div className="text-2xl font-bold text-gray-900">
                    ${memory.lifetimeEarnings.toLocaleString()}
                  </div>
                  <button className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                    View Details
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tier S Cultural Grant (if eligible) */}
      {currentUserTier === 'tier_s' && (
        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl border-2 border-yellow-300 p-6">
          <div className="flex items-start gap-4">
            <Gift className="w-12 h-12 text-yellow-600 flex-shrink-0" />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                🎉 You're Eligible for a Cultural Grant!
              </h2>
              <p className="text-gray-700 mb-4">
                As a Tier S creator, you qualify for our Cultural Impact Award program.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm text-gray-600 mb-1">Award Amount</div>
                  <div className="text-2xl font-bold text-green-600">$500</div>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm text-gray-600 mb-1">Culture Tokens</div>
                  <div className="text-2xl font-bold text-purple-600">5,000</div>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm text-gray-600 mb-1">Status</div>
                  <div className="text-sm font-semibold text-yellow-600">INVITED</div>
                </div>
              </div>

              <button className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 text-white font-bold rounded-lg hover:shadow-lg transition-all flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Claim Your Grant
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
