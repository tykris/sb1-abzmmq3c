/**
 * LOOPRank™ Badge Component
 * Displays tier badge with rank score for memory objects
 */

import React from 'react';
import { Trophy, TrendingUp, Sparkles } from 'lucide-react';
import type { LOOPRankBadgeProps } from '../types/looprank';

const tierConfig = {
  Emerging: {
    icon: '🗃',
    gradient: 'from-gray-500 to-slate-600',
    textColor: 'text-gray-600',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-200',
    description: 'Dormant / Archive Mode',
    scoreRange: '0-49',
  },
  Notable: {
    icon: '📎',
    gradient: 'from-purple-500 to-blue-600',
    textColor: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    description: 'Recurring Cultural Thread',
    scoreRange: '50-74',
  },
  Influential: {
    icon: '🔁',
    gradient: 'from-blue-500 to-cyan-600',
    textColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    description: 'High Impact Memory',
    scoreRange: '75-89',
  },
  Iconic: {
    icon: '🌟',
    gradient: 'from-yellow-500 to-amber-600',
    textColor: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    description: 'Timeless Memory',
    scoreRange: '90-100',
  },
};

export function LOOPRankBadge({
  tier,
  rank,
  size = 'md',
  showScore = true,
  showTierName = true,
  animated = false,
}: LOOPRankBadgeProps) {
  const config = tierConfig[tier];

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  const iconSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  return (
    <div
      className={`
        inline-flex items-center gap-1.5 rounded-full border-2
        ${config.bgColor} ${config.borderColor} ${sizeClasses[size]}
        ${animated ? 'animate-pulse' : ''}
        transition-all duration-300 hover:scale-105
      `}
    >
      <span className={iconSizes[size]}>{config.icon}</span>

      {showTierName && (
        <span className={`font-bold ${config.textColor}`}>{tier}</span>
      )}

      {showScore && (
        <span className={`font-semibold ${config.textColor}`}>
          {Math.round(rank)}
        </span>
      )}
    </div>
  );
}

export function LOOPRankMiniIndicator({
  tier,
  rank,
}: {
  tier: LOOPRankBadgeProps['tier'];
  rank: number;
}) {
  const config = tierConfig[tier];

  return (
    <div
      className={`
        inline-flex items-center gap-1 px-2 py-0.5 rounded-full
        ${config.bgColor} ${config.borderColor} border
        text-xs font-medium ${config.textColor}
      `}
    >
      <span className="text-sm">{config.icon}</span>
      <span>{Math.round(rank)}</span>
    </div>
  );
}

export function LOOPRankTierCard({
  tier,
  rank,
  showProgress = true,
}: {
  tier: LOOPRankBadgeProps['tier'];
  rank: number;
  showProgress?: boolean;
}) {
  const config = tierConfig[tier];

  const tierThresholds = {
    Emerging: { min: 0, max: 49.99 },
    Notable: { min: 50, max: 74.99 },
    Influential: { min: 75, max: 89.99 },
    Iconic: { min: 90, max: 100 },
  };

  const threshold = tierThresholds[tier];
  const progress = ((rank - threshold.min) / (threshold.max - threshold.min)) * 100;
  const nextTier = tier === 'Iconic' ? null : Object.keys(tierThresholds)[
    Object.keys(tierThresholds).indexOf(tier) + 1
  ];

  return (
    <div
      className={`
        rounded-xl border-2 ${config.borderColor} ${config.bgColor} p-4
        transition-all duration-300 hover:shadow-lg
      `}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-3xl">{config.icon}</span>
          <div>
            <h3 className={`font-bold text-lg ${config.textColor}`}>{tier}</h3>
            <p className="text-xs text-gray-600">{config.description}</p>
          </div>
        </div>

        <div className={`text-right`}>
          <div className={`text-2xl font-bold ${config.textColor}`}>
            {Math.round(rank)}
          </div>
          <div className="text-xs text-gray-500">LOOPRank</div>
        </div>
      </div>

      {showProgress && nextTier && (
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-gray-600">
            <span>Progress to {nextTier}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${config.gradient} transition-all duration-500`}
              style={{ width: `${Math.min(100, progress)}%` }}
            />
          </div>
          <div className="text-xs text-gray-500">
            {threshold.max - rank} points to next tier
          </div>
        </div>
      )}
    </div>
  );
}

export function LOOPRankCompactDisplay({
  tier,
  rank,
  trendChange,
}: {
  tier: LOOPRankBadgeProps['tier'];
  rank: number;
  trendChange?: number;
}) {
  const config = tierConfig[tier];
  const isPositive = trendChange && trendChange > 0;
  const isNegative = trendChange && trendChange < 0;

  return (
    <div className="flex items-center gap-2">
      <LOOPRankMiniIndicator tier={tier} rank={rank} />

      {trendChange !== undefined && trendChange !== 0 && (
        <div
          className={`
            flex items-center gap-0.5 text-xs font-medium
            ${isPositive ? 'text-green-600' : isNegative ? 'text-red-600' : 'text-gray-600'}
          `}
        >
          <TrendingUp className={`w-3 h-3 ${isNegative ? 'rotate-180' : ''}`} />
          <span>{Math.abs(trendChange)}</span>
        </div>
      )}
    </div>
  );
}

export function LOOPRankLeaderboardEntry({
  position,
  tier,
  rank,
  label,
  isCurrentUser = false,
}: {
  position: number;
  tier: LOOPRankBadgeProps['tier'];
  rank: number;
  label: string;
  isCurrentUser?: boolean;
}) {
  const config = tierConfig[tier];

  const positionBadge = position <= 3 ? (
    <div
      className={`
        w-8 h-8 rounded-full flex items-center justify-center font-bold text-white
        ${position === 1 ? 'bg-yellow-500' : position === 2 ? 'bg-gray-400' : 'bg-orange-600'}
      `}
    >
      {position}
    </div>
  ) : (
    <div className="w-8 h-8 rounded-full flex items-center justify-center font-semibold text-gray-600 bg-gray-100">
      {position}
    </div>
  );

  return (
    <div
      className={`
        flex items-center gap-3 p-3 rounded-lg
        ${isCurrentUser ? `${config.bgColor} border-2 ${config.borderColor}` : 'bg-gray-50 border border-gray-200'}
        transition-all duration-300 hover:shadow-md
      `}
    >
      {positionBadge}

      <div className="flex-1 min-w-0">
        <div className="font-medium text-gray-900 truncate">{label}</div>
        <div className="text-xs text-gray-500">
          {position === 1 && '🏆 Top Ranked'}
          {position === 2 && '🥈 Second Place'}
          {position === 3 && '🥉 Third Place'}
          {position > 3 && isCurrentUser && '📍 Your Ranking'}
        </div>
      </div>

      <LOOPRankMiniIndicator tier={tier} rank={rank} />

      {position === 1 && (
        <Trophy className="w-5 h-5 text-yellow-500 animate-pulse" />
      )}
    </div>
  );
}

export function LOOPRankGlowEffect({
  tier,
  children,
}: {
  tier: LOOPRankBadgeProps['tier'];
  children: React.ReactNode;
}) {
  const config = tierConfig[tier];

  return (
    <div className="relative">
      {tier === 'Iconic' && (
        <>
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-lg blur opacity-30 animate-pulse" />
          <Sparkles className="absolute top-0 right-0 w-5 h-5 text-yellow-500 animate-bounce" />
        </>
      )}
      {tier === 'Influential' && (
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-lg blur opacity-20" />
      )}
      <div className="relative">{children}</div>
    </div>
  );
}
