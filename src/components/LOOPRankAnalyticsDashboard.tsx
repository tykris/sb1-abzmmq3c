/**
 * LOOPRank™ Analytics Dashboard
 * Comprehensive cultural memory scoring visualization
 */

import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  Users,
  GitBranch,
  Repeat,
  Clock,
  Flame,
  MapPin,
  Target,
  DollarSign,
  Shield,
  Tag,
  History,
  BarChart3,
  Activity,
  Award,
  Sparkles,
  ChevronRight,
  Info,
  Zap,
} from 'lucide-react';
import { useLOOPRank } from '../hooks/useLOOPRank';
import {
  LOOPRankBadge,
  LOOPRankTierCard,
  LOOPRankCompactDisplay,
  LOOPRankLeaderboardEntry,
  LOOPRankGlowEffect,
} from './LOOPRankBadge';
import type { LOOPRankFactor, LOOPRankDashboardData } from '../types/looprank';

interface LOOPRankAnalyticsDashboardProps {
  memoryObjectId?: string;
  userId?: string;
  viewMode?: 'detailed' | 'compact';
}

export default function LOOPRankAnalyticsDashboard({
  memoryObjectId,
  userId = 'current-user',
  viewMode = 'detailed',
}: LOOPRankAnalyticsDashboardProps) {
  const {
    calculateLOOPRank,
    getCalculationHistory,
    fetchTrendingMemories,
    trendingMemories,
    isCalculating,
  } = useLOOPRank();

  const [dashboardData, setDashboardData] = useState<LOOPRankDashboardData | null>(null);
  const [selectedTab, setSelectedTab] = useState<'overview' | 'factors' | 'history' | 'trending'>(
    'overview'
  );
  const [showFactorDetails, setShowFactorDetails] = useState(false);

  useEffect(() => {
    if (memoryObjectId) {
      loadDashboardData();
    } else {
      fetchTrendingMemories();
    }
  }, [memoryObjectId]);

  const loadDashboardData = async () => {
    if (!memoryObjectId) return;

    const data = await calculateLOOPRank(memoryObjectId);
    if (data) {
      setDashboardData(data);
      const history = await getCalculationHistory(memoryObjectId);
      setDashboardData((prev) => (prev ? { ...prev, calculation_history: history } : null));
    }
  };

  const factorDefinitions: LOOPRankFactor[] = [
    {
      code: 'F1',
      name: 'Peer Interaction Velocity',
      score: dashboardData?.factor_scores.f1_peer_interaction || 0,
      weight: 0.15,
      min_score: 0,
      max_score: 100,
      description: 'How many users engaged since memory creation',
      icon: <Users className="w-5 h-5" />,
    },
    {
      code: 'F2',
      name: 'Clone Tree Spread',
      score: dashboardData?.factor_scores.f2_clone_tree_spread || 0,
      weight: 0.12,
      min_score: 0,
      max_score: 100,
      description: 'Number of unique downstream clones from this memory',
      icon: <GitBranch className="w-5 h-5" />,
    },
    {
      code: 'F3',
      name: 'Remix Frequency',
      score: dashboardData?.factor_scores.f3_remix_frequency || 0,
      weight: 0.10,
      min_score: 0,
      max_score: 100,
      description: 'Number of remixes, forks, or folder adaptations',
      icon: <Repeat className="w-5 h-5" />,
    },
    {
      code: 'F4',
      name: 'Time Delta',
      score: dashboardData?.factor_scores.f4_time_delta || 0,
      weight: 0.08,
      min_score: -50,
      max_score: 50,
      description: 'Age since original post (decays after peak)',
      icon: <Clock className="w-5 h-5" />,
    },
    {
      code: 'F5',
      name: 'Style Node Resurgence',
      score: dashboardData?.factor_scores.f5_style_resurgence || 0,
      weight: 0.09,
      min_score: 0,
      max_score: 75,
      description: 'If memory aesthetic is currently trending',
      icon: <Flame className="w-5 h-5" />,
    },
    {
      code: 'F6',
      name: 'TrendMap Relevance',
      score: dashboardData?.factor_scores.f6_trendmap_relevance || 0,
      weight: 0.08,
      min_score: 0,
      max_score: 75,
      description: 'Location-based style velocity',
      icon: <MapPin className="w-5 h-5" />,
    },
    {
      code: 'F7',
      name: 'TasteGraph Alignment',
      score: dashboardData?.factor_scores.f7_tastegraph_alignment || 0,
      weight: 0.14,
      min_score: 0,
      max_score: 100,
      description: 'Match to user current taste evolution',
      icon: <Target className="w-5 h-5" />,
    },
    {
      code: 'F8',
      name: 'Earnings Impact',
      score: dashboardData?.factor_scores.f8_earnings_impact || 0,
      weight: 0.12,
      min_score: 0,
      max_score: 100,
      description: 'Money earned through clones, sales, or reshares',
      icon: <DollarSign className="w-5 h-5" />,
    },
    {
      code: 'F9',
      name: 'Peer Trust Score',
      score: dashboardData?.factor_scores.f9_peer_trust || 0,
      weight: 0.08,
      min_score: 0,
      max_score: 100,
      description: 'Peer reviews and endorsements linked to memory',
      icon: <Shield className="w-5 h-5" />,
    },
    {
      code: 'F10',
      name: 'Face Pin Approvals',
      score: dashboardData?.factor_scores.f10_facepin_approvals || 0,
      weight: 0.04,
      min_score: 0,
      max_score: 50,
      description: 'Number of approved tags from trusted users',
      icon: <Tag className="w-5 h-5" />,
    },
    {
      code: 'F11',
      name: 'CATCH-UP Recall Frequency',
      score: dashboardData?.factor_scores.f11_recall_frequency || 0,
      weight: 0.10,
      min_score: 0,
      max_score: 75,
      description: 'How many times memory was looped back into visibility',
      icon: <History className="w-5 h-5" />,
    },
  ];

  const renderOverviewTab = () => {
    if (!dashboardData) {
      return (
        <div className="text-center py-12 text-gray-500">
          <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p>No memory object selected</p>
          <p className="text-sm mt-2">Select a memory to view its LOOPRank™ analytics</p>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {/* Current Rank Card */}
        <LOOPRankGlowEffect tier={dashboardData.memory_object.rank_tier}>
          <LOOPRankTierCard
            tier={dashboardData.memory_object.rank_tier}
            rank={dashboardData.memory_object.current_rank}
            showProgress={true}
          />
        </LOOPRankGlowEffect>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center gap-2 text-blue-600 mb-1">
              <Activity className="w-4 h-4" />
              <span className="text-sm font-medium">Calculations</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {dashboardData.memory_object.calculation_count}
            </div>
            <div className="text-xs text-gray-600 mt-1">
              Last: {new Date(dashboardData.memory_object.last_calculated_at).toLocaleDateString()}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center gap-2 text-purple-600 mb-1">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">Visibility Boost</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              +{Math.round(dashboardData.memory_object.visibility_boost)}%
            </div>
            <div className="text-xs text-gray-600 mt-1">
              {dashboardData.memory_object.is_trending ? '🔥 Trending Now' : 'Standard priority'}
            </div>
          </div>
        </div>

        {/* Factor Summary Bars */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-gray-600" />
            Factor Contribution
          </h3>

          <div className="space-y-3">
            {factorDefinitions
              .sort((a, b) => b.weight - a.weight)
              .slice(0, 5)
              .map((factor) => {
                const contribution = factor.score * factor.weight;
                const maxContribution = factor.max_score * factor.weight;
                const percentage = (contribution / maxContribution) * 100;

                return (
                  <div key={factor.code}>
                    <div className="flex justify-between text-sm mb-1">
                      <div className="flex items-center gap-2">
                        {factor.icon}
                        <span className="font-medium text-gray-700">{factor.name}</span>
                      </div>
                      <span className="text-gray-600">
                        {Math.round(contribution)} / {Math.round(maxContribution)}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>

          <button
            onClick={() => setSelectedTab('factors')}
            className="mt-4 w-full flex items-center justify-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            View all 11 factors
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Active Boosts */}
        {dashboardData.active_boosts && dashboardData.active_boosts.length > 0 && (
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg border-2 border-yellow-300 p-4">
            <h3 className="font-bold text-amber-900 mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Active Boosts
            </h3>
            <div className="space-y-2">
              {dashboardData.active_boosts.map((boost) => (
                <div
                  key={boost.id}
                  className="flex items-center justify-between bg-white rounded-lg p-3"
                >
                  <div>
                    <div className="font-medium text-gray-900">{boost.boost_type}</div>
                    <div className="text-sm text-gray-600">{boost.reason}</div>
                  </div>
                  <div className="text-lg font-bold text-amber-600">+{boost.boost_value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderFactorsTab = () => {
    if (!dashboardData) return null;

    return (
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-gray-700">
              <p className="font-medium text-gray-900 mb-1">
                LOOPRank™ = Σ(Wi × Fi) × 10
              </p>
              <p>
                Each factor (Fi) is scored within its range, multiplied by its weight (Wi), then
                scaled to create a score from 0-1000.
              </p>
            </div>
          </div>
        </div>

        {factorDefinitions.map((factor) => {
          const normalizedScore =
            factor.min_score < 0
              ? ((factor.score - factor.min_score) / (factor.max_score - factor.min_score)) * 100
              : (factor.score / factor.max_score) * 100;
          const contribution = factor.score * factor.weight * 10;

          return (
            <div
              key={factor.code}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3 flex-1">
                  <div className="text-gray-600 mt-1">{factor.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-gray-900">{factor.name}</h4>
                      <span className="px-2 py-0.5 bg-gray-100 rounded text-xs font-mono text-gray-600">
                        {factor.code}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{factor.description}</p>

                    {/* Score Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>
                          Score: {Math.round(factor.score)} / {factor.max_score}
                        </span>
                        <span>Weight: {(factor.weight * 100).toFixed(0)}%</span>
                      </div>
                      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
                          style={{ width: `${normalizedScore}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-right ml-4">
                  <div className="text-2xl font-bold text-gray-900">
                    {Math.round(contribution)}
                  </div>
                  <div className="text-xs text-gray-500">contribution</div>
                </div>
              </div>

              {/* Factor-specific details */}
              {showFactorDetails && (
                <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-3 gap-3 text-sm">
                  {factor.code === 'F1' && dashboardData.factor_scores && (
                    <>
                      <div>
                        <div className="text-gray-600">Likes</div>
                        <div className="font-semibold">{dashboardData.factor_scores.f1_likes_count}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Comments</div>
                        <div className="font-semibold">{dashboardData.factor_scores.f1_comments_count}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Shares</div>
                        <div className="font-semibold">{dashboardData.factor_scores.f1_shares_count}</div>
                      </div>
                    </>
                  )}
                  {factor.code === 'F2' && dashboardData.factor_scores && (
                    <>
                      <div>
                        <div className="text-gray-600">Direct Clones</div>
                        <div className="font-semibold">{dashboardData.factor_scores.f2_direct_clones}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Downstream</div>
                        <div className="font-semibold">{dashboardData.factor_scores.f2_downstream_clones}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Unique Cloners</div>
                        <div className="font-semibold">{dashboardData.factor_scores.f2_unique_cloners}</div>
                      </div>
                    </>
                  )}
                  {factor.code === 'F8' && dashboardData.factor_scores && (
                    <>
                      <div>
                        <div className="text-gray-600">Total Earnings</div>
                        <div className="font-semibold">${dashboardData.factor_scores.f8_total_earnings.toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Clone Revenue</div>
                        <div className="font-semibold">${dashboardData.factor_scores.f8_clone_earnings.toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Licensing</div>
                        <div className="font-semibold">${dashboardData.factor_scores.f8_license_earnings.toFixed(2)}</div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}

        <button
          onClick={() => setShowFactorDetails(!showFactorDetails)}
          className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-700 font-medium transition-colors"
        >
          {showFactorDetails ? 'Hide' : 'Show'} Detailed Metrics
        </button>
      </div>
    );
  };

  const renderHistoryTab = () => {
    if (!dashboardData || !dashboardData.calculation_history.length) {
      return (
        <div className="text-center py-12 text-gray-500">
          <History className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p>No calculation history available</p>
        </div>
      );
    }

    return (
      <div className="space-y-3">
        {dashboardData.calculation_history.map((entry, index) => {
          const isIncrease = entry.rank_change > 0;
          const isTierChange = entry.previous_tier !== entry.new_tier;

          return (
            <div
              key={entry.id}
              className={`
                rounded-lg border p-4 transition-all hover:shadow-md
                ${isTierChange ? 'bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200' : 'bg-white border-gray-200'}
              `}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono text-gray-500">
                    #{dashboardData.calculation_history.length - index}
                  </span>
                  <span className="text-sm text-gray-600">
                    {new Date(entry.calculated_at).toLocaleDateString()}{' '}
                    {new Date(entry.calculated_at).toLocaleTimeString()}
                  </span>
                </div>
                <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                  {entry.calculation_trigger}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <LOOPRankCompactDisplay
                    tier={entry.previous_tier}
                    rank={entry.previous_rank}
                  />
                  <span className="text-gray-400">→</span>
                  <LOOPRankCompactDisplay tier={entry.new_tier} rank={entry.new_rank} />
                </div>

                <div
                  className={`
                    flex items-center gap-1 px-2 py-1 rounded-full text-sm font-semibold
                    ${isIncrease ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}
                  `}
                >
                  <TrendingUp
                    className={`w-4 h-4 ${!isIncrease ? 'rotate-180' : ''}`}
                  />
                  {isIncrease ? '+' : ''}
                  {Math.round(entry.rank_change)}
                </div>
              </div>

              {isTierChange && (
                <div className="mt-2 flex items-center gap-2 text-sm font-medium text-purple-700">
                  <Award className="w-4 h-4" />
                  Tier upgraded: {entry.previous_tier} → {entry.new_tier}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderTrendingTab = () => {
    return (
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-4 border border-orange-200">
          <div className="flex items-center gap-2 text-orange-700 mb-2">
            <Flame className="w-5 h-5" />
            <h3 className="font-bold">Trending Memories</h3>
          </div>
          <p className="text-sm text-gray-600">
            Memories with highest velocity and cultural impact right now
          </p>
        </div>

        {trendingMemories.map((item) => (
          <LOOPRankLeaderboardEntry
            key={item.memory_object.id}
            position={item.trending_rank}
            tier={item.memory_object.rank_tier}
            rank={item.memory_object.current_rank}
            label={`Memory ${item.memory_object.object_type} #${item.memory_object.id.slice(0, 8)}`}
            isCurrentUser={item.memory_object.user_id === userId}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="text-4xl">🔢</div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">LOOPRank™ Analytics</h1>
            <p className="text-gray-600">Cultural Memory Scoring Engine</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6 border-b border-gray-200">
        {[
          { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
          { id: 'factors', label: 'All Factors', icon: <Activity className="w-4 h-4" /> },
          { id: 'history', label: 'History', icon: <History className="w-4 h-4" /> },
          { id: 'trending', label: 'Trending', icon: <Flame className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id as any)}
            className={`
              flex items-center gap-2 px-4 py-2 font-medium transition-colors
              ${
                selectedTab === tab.id
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }
            `}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Loading State */}
      {isCalculating && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Calculating LOOPRank™...</p>
        </div>
      )}

      {/* Tab Content */}
      {!isCalculating && (
        <div>
          {selectedTab === 'overview' && renderOverviewTab()}
          {selectedTab === 'factors' && renderFactorsTab()}
          {selectedTab === 'history' && renderHistoryTab()}
          {selectedTab === 'trending' && renderTrendingTab()}
        </div>
      )}
    </div>
  );
}
