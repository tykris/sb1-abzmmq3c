import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Eye,
  CheckCircle,
  DollarSign,
  TrendingUp,
  Shield,
  Users,
  Trophy,
  Zap,
  Info,
  RefreshCw
} from 'lucide-react';
import { supabase } from '../lib/supabase';

interface PresenceScoreData {
  total_score: number;
  appearance_frequency: number;
  approval_rate: number;
  monetization_rate: number;
  earnings_generated: number;
  cultural_influence: number;
  authenticity_trust: number;
  collaboration_count: number;
  looprank_factor_10: number;
  last_calculated_at: string;
}

interface FacePinPresenceScoreCalculatorProps {
  pinId: string;
  userId: string;
  onScoreCalculated?: (score: number) => void;
}

export const FacePinPresenceScoreCalculator: React.FC<FacePinPresenceScoreCalculatorProps> = ({
  pinId,
  userId,
  onScoreCalculated
}) => {
  const [presenceScore, setPresenceScore] = useState<PresenceScoreData | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadPresenceScore = async () => {
    try {
      const { data, error } = await supabase
        .from('face_pin_presence_score')
        .select('*')
        .eq('pin_id', pinId)
        .maybeSingle();

      if (error) throw error;
      setPresenceScore(data);
    } catch (err) {
      console.error('Error loading presence score:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateScore = async () => {
    setIsCalculating(true);
    try {
      const { data, error } = await supabase.rpc('calculate_presence_score', {
        p_pin_id: pinId
      });

      if (error) throw error;

      await loadPresenceScore();

      if (onScoreCalculated && data) {
        onScoreCalculated(data);
      }
    } catch (err) {
      console.error('Error calculating presence score:', err);
    } finally {
      setIsCalculating(false);
    }
  };

  useEffect(() => {
    loadPresenceScore();
  }, [pinId]);

  const scoreBreakdown = [
    {
      icon: Eye,
      label: 'Appearance Frequency',
      value: presenceScore?.appearance_frequency || 0,
      max: 200,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-500',
      description: 'How often your face appears across content'
    },
    {
      icon: CheckCircle,
      label: 'Approval Rate',
      value: presenceScore?.approval_rate || 0,
      max: 150,
      color: 'text-green-500',
      bgColor: 'bg-green-500',
      description: 'Percentage of approvals vs rejections'
    },
    {
      icon: DollarSign,
      label: 'Monetization Rate',
      value: presenceScore?.monetization_rate || 0,
      max: 100,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500',
      description: 'Percentage opting into royalties'
    },
    {
      icon: TrendingUp,
      label: 'Earnings Generated',
      value: presenceScore?.earnings_generated || 0,
      max: 200,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500',
      description: 'Total revenue contribution'
    },
    {
      icon: Zap,
      label: 'Cultural Influence',
      value: presenceScore?.cultural_influence || 0,
      max: 150,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500',
      description: 'Trend-setting appearances'
    },
    {
      icon: Shield,
      label: 'Authenticity Trust',
      value: presenceScore?.authenticity_trust || 0,
      max: 100,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500',
      description: 'Verified vs fake reports'
    },
    {
      icon: Users,
      label: 'Collaboration Count',
      value: presenceScore?.collaboration_count || 0,
      max: 100,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500',
      description: 'Cross-creator appearances'
    }
  ];

  const totalScore = presenceScore?.total_score || 0;
  const maxTotalScore = 1000;
  const scorePercentage = (totalScore / maxTotalScore) * 100;

  const getScoreTier = (score: number) => {
    if (score >= 800) return { tier: 'Legendary', color: 'text-yellow-400', emoji: '👑' };
    if (score >= 600) return { tier: 'Elite', color: 'text-purple-400', emoji: '💎' };
    if (score >= 400) return { tier: 'Rising Star', color: 'text-cyan-400', emoji: '⭐' };
    if (score >= 200) return { tier: 'Active', color: 'text-green-400', emoji: '✨' };
    return { tier: 'Beginner', color: 'text-gray-400', emoji: '🌱' };
  };

  const scoreTier = getScoreTier(totalScore);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <RefreshCw className="w-6 h-6 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-purple-500 to-cyan-500 rounded-3xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-medium opacity-90">Face Pin™ Presence Score</h3>
            <p className="text-xs opacity-75 mt-1">Feeds into TasteRank™ & LOOPRank™</p>
          </div>
          <button
            onClick={calculateScore}
            disabled={isCalculating}
            className="p-2 hover:bg-white/20 rounded-full transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 ${isCalculating ? 'animate-spin' : ''}`} />
          </button>
        </div>

        <div className="text-center py-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-6xl font-black mb-2"
          >
            {Math.round(totalScore)}
          </motion.div>
          <div className="text-lg opacity-90">out of {maxTotalScore}</div>

          <div className={`text-2xl font-bold mt-3 ${scoreTier.color}`}>
            {scoreTier.emoji} {scoreTier.tier}
          </div>
        </div>

        <div className="mt-4 bg-white/20 rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${scorePercentage}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-white rounded-full"
          />
        </div>

        {presenceScore && (
          <div className="mt-4 text-xs opacity-75 text-center">
            Last calculated: {new Date(presenceScore.last_calculated_at).toLocaleDateString()}
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <h4 className="font-bold text-gray-900 dark:text-white">Score Breakdown</h4>
        </div>

        {scoreBreakdown.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${item.bgColor} bg-opacity-10`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">
                    {item.label}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${item.color}`}>
                  {Math.round(item.value)}
                </p>
                <p className="text-xs text-gray-400">/{item.max}</p>
              </div>
            </div>

            <div className="mt-2 bg-gray-100 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(item.value / item.max) * 100}%` }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`h-full ${item.bgColor} rounded-full`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {presenceScore && presenceScore.looprank_factor_10 > 0 && (
        <div className="bg-gradient-to-r from-cyan-50 to-purple-50 dark:from-cyan-900/20 dark:to-purple-900/20 rounded-2xl p-4 border border-cyan-200 dark:border-cyan-800">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-cyan-600 dark:text-cyan-400 mt-0.5" />
            <div>
              <h5 className="font-semibold text-gray-900 dark:text-white mb-1">
                LOOPRank™ Integration
              </h5>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Your Face Pin Presence Score contributes <span className="font-bold text-cyan-600 dark:text-cyan-400">
                  {presenceScore.looprank_factor_10.toFixed(1)} points
                </span> to your overall LOOPRank™ score (Factor 10).
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4">
        <h5 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          <Info className="w-4 h-4" />
          How to Improve Your Score
        </h5>
        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-cyan-500 mt-0.5">•</span>
            <span>Approve more appearance requests to increase your approval rate</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">•</span>
            <span>Opt into monetization to earn from your appearances</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-500 mt-0.5">•</span>
            <span>Collaborate with more creators to boost collaboration count</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-500 mt-0.5">•</span>
            <span>Create trend-setting content to increase cultural influence</span>
          </li>
        </ul>
      </div>
    </div>
  );
};
