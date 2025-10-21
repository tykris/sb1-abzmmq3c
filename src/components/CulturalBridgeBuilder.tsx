import React, { useState, useEffect } from 'react';
import { Award, TrendingUp, BookOpen, Users, Shield, Star, Trophy, Crown, Sparkles } from 'lucide-react';
import { CulturalBridgeScore, CulturalIncentive, IncentiveType } from '../types/culturalSensitivity';

export function CulturalBridgeBuilder({ userId }: { userId: string }) {
  const [bridgeScore, setBridgeScore] = useState<CulturalBridgeScore | null>(null);
  const [recentBadges, setRecentBadges] = useState<CulturalIncentive[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadBridgeScore();
  }, [userId]);

  const loadBridgeScore = async () => {
    setIsLoading(true);

    const mockScore: CulturalBridgeScore = {
      user_id: userId,
      total_score: 450,
      education_points: 150,
      attribution_points: 120,
      community_contribution_points: 100,
      ambassador_endorsement_points: 80,
      bridge_builder_tier: 'advocate',
      badges_earned: [],
      impact_metrics: {
        povs_with_attribution: 12,
        education_modules_completed: 3,
        community_validations_given: 8,
        positive_community_feedback: 25
      }
    };

    const mockBadges: CulturalIncentive[] = [
      {
        id: '1',
        user_id: userId,
        incentive_type: 'education_champion',
        earned_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        badge_tier: 'gold',
        points_awarded: 50,
        public_recognition: 'Completed 3 cultural education modules',
        unlocked_features: ['Advanced attribution templates', 'Cultural ambassador fast-track']
      },
      {
        id: '2',
        user_id: userId,
        incentive_type: 'respectful_creator',
        earned_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        badge_tier: 'silver',
        points_awarded: 30,
        public_recognition: 'Created 10 POVs with proper cultural attribution',
        unlocked_features: ['Cultural context badges on profile']
      },
      {
        id: '3',
        user_id: userId,
        incentive_type: 'cultural_bridge_builder',
        earned_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        badge_tier: 'bronze',
        points_awarded: 20,
        public_recognition: 'Helped 5 creators improve cultural sensitivity',
        unlocked_features: ['Community validator badge']
      }
    ];

    setBridgeScore(mockScore);
    setRecentBadges(mockBadges);
    setIsLoading(false);
  };

  const getTierInfo = (tier: string) => {
    const tiers = {
      novice: {
        name: 'Cultural Novice',
        icon: Shield,
        color: 'from-gray-400 to-gray-500',
        textColor: 'text-gray-700',
        next: 'learner',
        pointsNeeded: 100
      },
      learner: {
        name: 'Cultural Learner',
        icon: BookOpen,
        color: 'from-blue-400 to-blue-500',
        textColor: 'text-blue-700',
        next: 'advocate',
        pointsNeeded: 300
      },
      advocate: {
        name: 'Cultural Advocate',
        icon: Award,
        color: 'from-purple-400 to-purple-600',
        textColor: 'text-purple-700',
        next: 'ambassador',
        pointsNeeded: 600
      },
      ambassador: {
        name: 'Cultural Ambassador',
        icon: Trophy,
        color: 'from-yellow-400 to-orange-500',
        textColor: 'text-orange-700',
        next: 'cultural_guardian',
        pointsNeeded: 1000
      },
      cultural_guardian: {
        name: 'Cultural Guardian',
        icon: Crown,
        color: 'from-blue-400 to-red-500',
        textColor: 'text-red-700',
        next: null,
        pointsNeeded: null
      }
    };

    return tiers[tier as keyof typeof tiers] || tiers.novice;
  };

  const getBadgeIcon = (type: IncentiveType) => {
    const icons = {
      cultural_bridge_builder: Users,
      respectful_creator: Sparkles,
      education_champion: BookOpen,
      ambassador_endorsed: Star
    };
    return icons[type] || Award;
  };

  const getBadgeTierColor = (tier: string) => {
    const colors = {
      bronze: 'from-amber-700 to-amber-900',
      silver: 'from-gray-400 to-gray-600',
      gold: 'from-yellow-400 to-yellow-600',
      platinum: 'from-cyan-400 to-blue-500'
    };
    return colors[tier as keyof typeof colors] || colors.bronze;
  };

  if (isLoading) {
    return (
      <div className="animate-pulse bg-white rounded-2xl shadow-lg p-8">
        <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      </div>
    );
  }

  if (!bridgeScore) return null;

  const tierInfo = getTierInfo(bridgeScore.bridge_builder_tier);
  const TierIcon = tierInfo.icon;
  const progressToNext = tierInfo.pointsNeeded
    ? (bridgeScore.total_score / tierInfo.pointsNeeded) * 100
    : 100;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8 text-white">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Cultural Bridge Builder</h2>
              <p className="text-indigo-100">
                Building bridges between cultures through respect and education
              </p>
            </div>
            <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${tierInfo.color} flex items-center justify-center shadow-lg`}>
              <TierIcon className="w-10 h-10 text-white" />
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-sm text-indigo-100 mb-1">Current Tier</div>
                <div className="text-2xl font-bold">{tierInfo.name}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-indigo-100 mb-1">Total Score</div>
                <div className="text-4xl font-bold">{bridgeScore.total_score}</div>
              </div>
            </div>

            {tierInfo.next && (
              <>
                <div className="flex justify-between text-sm text-indigo-100 mb-2">
                  <span>Progress to {getTierInfo(tierInfo.next).name}</span>
                  <span>{bridgeScore.total_score} / {tierInfo.pointsNeeded}</span>
                </div>
                <div className="w-full bg-white/30 rounded-full h-3">
                  <div
                    className="bg-white rounded-full h-3 transition-all duration-500"
                    style={{ width: `${Math.min(progressToNext, 100)}%` }}
                  />
                </div>
              </>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-5 h-5" />
                <span className="text-sm text-indigo-100">Education</span>
              </div>
              <div className="text-2xl font-bold">{bridgeScore.education_points}</div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5" />
                <span className="text-sm text-indigo-100">Attribution</span>
              </div>
              <div className="text-2xl font-bold">{bridgeScore.attribution_points}</div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5" />
                <span className="text-sm text-indigo-100">Community</span>
              </div>
              <div className="text-2xl font-bold">{bridgeScore.community_contribution_points}</div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5" />
                <span className="text-sm text-indigo-100">Endorsed</span>
              </div>
              <div className="text-2xl font-bold">{bridgeScore.ambassador_endorsement_points}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-600" />
          Recent Badges Earned
        </h3>

        <div className="grid gap-4">
          {recentBadges.map((badge) => {
            const BadgeIcon = getBadgeIcon(badge.incentive_type);
            return (
              <div
                key={badge.id}
                className="border-2 border-gray-200 rounded-xl p-4 hover:border-indigo-300 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${getBadgeTierColor(badge.badge_tier)} flex items-center justify-center shadow-lg flex-shrink-0`}>
                    <BadgeIcon className="w-7 h-7 text-white" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900">
                        {badge.incentive_type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                        badge.badge_tier === 'platinum' ? 'bg-cyan-100 text-cyan-800' :
                        badge.badge_tier === 'gold' ? 'bg-yellow-100 text-yellow-800' :
                        badge.badge_tier === 'silver' ? 'bg-gray-100 text-gray-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {badge.badge_tier.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 mb-2">{badge.public_recognition}</p>

                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        +{badge.points_awarded} points
                      </span>
                      <span>
                        {new Date(badge.earned_at).toLocaleDateString()}
                      </span>
                    </div>

                    {badge.unlocked_features.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <div className="text-xs font-semibold text-gray-700 mb-2">Unlocked Features:</div>
                        <div className="flex flex-wrap gap-2">
                          {badge.unlocked_features.map((feature, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-green-50 text-green-700 rounded text-xs"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Impact Metrics</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
            <div className="text-3xl font-bold text-indigo-600 mb-1">
              {bridgeScore.impact_metrics.povs_with_attribution}
            </div>
            <div className="text-sm text-gray-600">POVs with Attribution</div>
          </div>

          <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl">
            <div className="text-3xl font-bold text-purple-600 mb-1">
              {bridgeScore.impact_metrics.education_modules_completed}
            </div>
            <div className="text-sm text-gray-600">Modules Completed</div>
          </div>

          <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
            <div className="text-3xl font-bold text-green-600 mb-1">
              {bridgeScore.impact_metrics.community_validations_given}
            </div>
            <div className="text-sm text-gray-600">Community Reviews</div>
          </div>

          <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl">
            <div className="text-3xl font-bold text-orange-600 mb-1">
              {bridgeScore.impact_metrics.positive_community_feedback}
            </div>
            <div className="text-sm text-gray-600">Positive Feedback</div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <Sparkles className="w-8 h-8 text-green-600 flex-shrink-0" />
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Keep Building Bridges!</h3>
            <p className="text-gray-700 mb-3">
              Every act of cultural respect, education, and community support earns you points and unlocks new features.
            </p>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Complete education modules: +50 points each</li>
              <li>• Add proper attribution to POVs: +10 points each</li>
              <li>• Provide community validations: +5 points each</li>
              <li>• Earn ambassador endorsements: +20 points each</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
