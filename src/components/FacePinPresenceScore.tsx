import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  CheckCircle,
  DollarSign,
  Sparkles,
  Shield,
  Users,
  X,
  Info,
  Award
} from 'lucide-react';

interface PresenceScore {
  total_score: number;
  appearance_frequency: number;
  approval_rate: number;
  monetization_rate: number;
  earnings_generated: number;
  cultural_influence: number;
  authenticity_trust: number;
  collaboration_count: number;
  looprank_factor_10: number;
}

interface FacePinPresenceScoreProps {
  pinId: string;
  userId: string;
  onClose: () => void;
}

const mockScore: PresenceScore = {
  total_score: 742,
  appearance_frequency: 168,
  approval_rate: 135,
  monetization_rate: 85,
  earnings_generated: 147,
  cultural_influence: 92,
  authenticity_trust: 100,
  collaboration_count: 75,
  looprank_factor_10: 74.2,
};

const scoreComponents = [
  {
    key: 'appearance_frequency',
    label: 'Appearance Frequency',
    icon: TrendingUp,
    max: 200,
    color: 'blue',
    description: 'How often your face appears in content',
  },
  {
    key: 'approval_rate',
    label: 'Approval Rate',
    icon: CheckCircle,
    max: 150,
    color: 'green',
    description: 'Percentage of approvals vs rejections',
  },
  {
    key: 'monetization_rate',
    label: 'Monetization Rate',
    icon: DollarSign,
    max: 100,
    color: 'emerald',
    description: 'How often you opt into royalties',
  },
  {
    key: 'earnings_generated',
    label: 'Earnings Generated',
    icon: DollarSign,
    max: 200,
    color: 'green',
    description: 'Total revenue contribution',
  },
  {
    key: 'cultural_influence',
    label: 'Cultural Influence',
    icon: Sparkles,
    max: 150,
    color: 'purple',
    description: 'Trend-setting appearances',
  },
  {
    key: 'authenticity_trust',
    label: 'Authenticity Trust',
    icon: Shield,
    max: 100,
    color: 'blue',
    description: 'Verified vs fake reports ratio',
  },
  {
    key: 'collaboration_count',
    label: 'Collaboration Count',
    icon: Users,
    max: 100,
    color: 'blue',
    description: 'Cross-creator appearances',
  },
];

export function FacePinPresenceScore({ pinId, userId, onClose }: FacePinPresenceScoreProps) {
  const getScoreLevel = (score: number) => {
    if (score >= 800) return { label: 'Elite', color: 'purple', gradient: 'from-purple-500 to-blue-500' };
    if (score >= 600) return { label: 'Expert', color: 'blue', gradient: 'from-blue-500 to-cyan-500' };
    if (score >= 400) return { label: 'Advanced', color: 'green', gradient: 'from-green-500 to-emerald-500' };
    if (score >= 200) return { label: 'Intermediate', color: 'yellow', gradient: 'from-yellow-500 to-orange-500' };
    return { label: 'Beginner', color: 'gray', gradient: 'from-gray-500 to-gray-600' };
  };

  const scoreLevel = getScoreLevel(mockScore.total_score);
  const percentageOfMax = (mockScore.total_score / 1000) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className={`bg-gradient-to-r ${scoreLevel.gradient} p-6`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">Presence Score</h2>
              <p className="text-white/90 text-sm">Your Face Pin influence rating</p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>

          {/* Score Circle */}
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="relative w-40 h-40">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="white"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 70}`}
                    strokeDashoffset={`${2 * Math.PI * 70 * (1 - percentageOfMax / 100)}`}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <div className="text-4xl font-bold text-white">{mockScore.total_score}</div>
                  <div className="text-white/80 text-sm">/ 1000</div>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="h-5 w-5 text-white" />
                  <span className="text-white/80 text-sm">Level</span>
                </div>
                <div className="text-2xl font-bold text-white">{scoreLevel.label}</div>
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-white" />
                  <span className="text-white/80 text-sm">LOOPRank Factor</span>
                </div>
                <div className="text-2xl font-bold text-white">{mockScore.looprank_factor_10.toFixed(1)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="overflow-y-auto p-6" style={{ maxHeight: 'calc(90vh - 320px)' }}>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">About Presence Score</h3>
                <p className="text-sm text-blue-800">
                  Your Presence Score (0-1000) measures your digital identity influence across the platform.
                  It feeds into LOOPRank™ as Factor 10 and boosts content visibility in TasteRank™.
                </p>
              </div>
            </div>
          </div>

          <h3 className="text-sm font-semibold text-gray-900 mb-4">Score Components</h3>

          <div className="space-y-4">
            {scoreComponents.map((component) => {
              const value = mockScore[component.key as keyof PresenceScore] as number;
              const percentage = (value / component.max) * 100;
              const Icon = component.icon;

              return (
                <motion.div
                  key={component.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gray-50 rounded-xl p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3 flex-1">
                      <div className={`w-10 h-10 rounded-lg bg-${component.color}-100 flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`h-5 w-5 text-${component.color}-600`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900">{component.label}</div>
                        <div className="text-xs text-gray-600 mt-0.5">{component.description}</div>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0 ml-4">
                      <div className="font-bold text-gray-900">{value.toFixed(0)}</div>
                      <div className="text-xs text-gray-500">/ {component.max}</div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className={`absolute inset-y-0 left-0 bg-gradient-to-r from-${component.color}-400 to-${component.color}-600 rounded-full`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* How to Improve */}
          <div className="mt-6 bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-4">
            <h3 className="font-semibold text-purple-900 mb-3">How to Improve Your Score</h3>
            <ul className="space-y-2 text-sm text-purple-800">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-purple-600 flex-shrink-0 mt-0.5" />
                <span>Approve more appearance requests to boost approval rate</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-purple-600 flex-shrink-0 mt-0.5" />
                <span>Opt into monetization to increase earnings potential</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-purple-600 flex-shrink-0 mt-0.5" />
                <span>Collaborate with diverse creators to grow your network</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-purple-600 flex-shrink-0 mt-0.5" />
                <span>Maintain authenticity by reporting fake accounts</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
