/**
 * LOOPRank™ Calculation Showcase
 * Interactive demonstration of scoring algorithm
 */

import React, { useState } from 'react';
import {
  Calculator,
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
  Sparkles,
  ChevronRight,
  Play,
  RefreshCw,
} from 'lucide-react';

interface FactorInput {
  code: string;
  name: string;
  value: number;
  weight: number;
  max: number;
  icon: React.ReactNode;
  description: string;
}

export default function LOOPRankCalculationShowcase() {
  const [factors, setFactors] = useState<FactorInput[]>([
    {
      code: 'F1',
      name: 'Peer Interaction',
      value: 80,
      weight: 1.0,
      max: 100,
      icon: <Users className="w-5 h-5" />,
      description: 'Peer activity is core to relevance',
    },
    {
      code: 'F2',
      name: 'Clone Spread',
      value: 60,
      weight: 1.2,
      max: 100,
      icon: <GitBranch className="w-5 h-5" />,
      description: 'Clones = cultural spread',
    },
    {
      code: 'F3',
      name: 'Remix Frequency',
      value: 45,
      weight: 0.9,
      max: 100,
      icon: <Repeat className="w-5 h-5" />,
      description: 'Shows remixability',
    },
    {
      code: 'F4',
      name: 'Time Delta',
      value: -10,
      weight: 0.5,
      max: 50,
      icon: <Clock className="w-5 h-5" />,
      description: 'Slight decay, but old ≠ bad',
    },
    {
      code: 'F5',
      name: 'Style Node Resurgence',
      value: 45,
      weight: 1.1,
      max: 75,
      icon: <Flame className="w-5 h-5" />,
      description: 'Shows aesthetic resurgence',
    },
    {
      code: 'F6',
      name: 'TrendMap Relevance',
      value: 30,
      weight: 0.8,
      max: 75,
      icon: <MapPin className="w-5 h-5" />,
      description: 'Local cultural match',
    },
    {
      code: 'F7',
      name: 'TasteGraph Match',
      value: 75,
      weight: 1.3,
      max: 100,
      icon: <Target className="w-5 h-5" />,
      description: 'Personalized alignment to user taste',
    },
    {
      code: 'F8',
      name: 'Earnings Impact',
      value: 40,
      weight: 1.5,
      max: 100,
      icon: <DollarSign className="w-5 h-5" />,
      description: 'Monetization boosts value',
    },
    {
      code: 'F9',
      name: 'Peer Trust',
      value: 70,
      weight: 1.0,
      max: 100,
      icon: <Shield className="w-5 h-5" />,
      description: 'Social proof and trust layer',
    },
    {
      code: 'F10',
      name: 'Face Pin Approvals',
      value: 15,
      weight: 0.6,
      max: 50,
      icon: <Tag className="w-5 h-5" />,
      description: 'Identity linkage and approval',
    },
    {
      code: 'F11',
      name: 'CATCH-UP Recall',
      value: 35,
      weight: 0.7,
      max: 75,
      icon: <History className="w-5 h-5" />,
      description: 'Indicates systemic importance',
    },
  ]);

  const [showCalculation, setShowCalculation] = useState(false);
  const [animateScore, setAnimateScore] = useState(false);

  const calculateLOOPRank = () => {
    let weightedSum = 0;
    let maxPossible = 0;

    factors.forEach((factor) => {
      const normalizedValue = factor.code === 'F4' ? factor.value + 50 : factor.value;
      weightedSum += normalizedValue * factor.weight;
      maxPossible += factor.max * factor.weight;
    });

    const normalizedScore = (weightedSum / maxPossible) * 100;
    return Math.round(normalizedScore * 10) / 10;
  };

  const getBadgeInfo = (score: number) => {
    if (score >= 90) return { label: 'Timeless Memory', emoji: '🌟', color: 'from-yellow-500 to-amber-600' };
    if (score >= 75) return { label: 'High Impact Memory', emoji: '🔁', color: 'from-blue-500 to-cyan-600' };
    if (score >= 50) return { label: 'Recurring Cultural Thread', emoji: '📎', color: 'from-purple-500 to-blue-600' };
    return { label: 'Dormant / Archive Mode', emoji: '🗃', color: 'from-gray-500 to-slate-600' };
  };

  const updateFactorValue = (code: string, value: number) => {
    setFactors((prev) =>
      prev.map((f) => (f.code === code ? { ...f, value } : f))
    );
  };

  const randomizeValues = () => {
    setFactors((prev) =>
      prev.map((f) => ({
        ...f,
        value: f.code === 'F4'
          ? Math.floor(Math.random() * 100) - 50
          : Math.floor(Math.random() * f.max),
      }))
    );
    setAnimateScore(true);
    setTimeout(() => setAnimateScore(false), 500);
  };

  const loopRankScore = calculateLOOPRank();
  const badgeInfo = getBadgeInfo(loopRankScore);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-600 rounded-2xl p-8 text-white">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <Calculator className="w-12 h-12" />
            <div>
              <h1 className="text-3xl font-bold mb-2">LOOPRank™ Calculator</h1>
              <p className="text-blue-100">
                Interactive demonstration of the cultural memory scoring algorithm
              </p>
            </div>
          </div>

          <button
            onClick={randomizeValues}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg font-medium transition-all flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Randomize
          </button>
        </div>

        {/* Live Score Display */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-blue-100 mb-1">Current LOOPRank™ Score</div>
              <div
                className={`text-6xl font-bold transition-all duration-500 ${
                  animateScore ? 'scale-110' : 'scale-100'
                }`}
              >
                {loopRankScore}
              </div>
              <div className="text-lg text-blue-100 mt-2">out of 100</div>
            </div>

            <div className="text-right">
              <div className="text-7xl mb-2">{badgeInfo.emoji}</div>
              <div className="text-lg font-bold">{badgeInfo.label}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Factor Inputs */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Adjust Scoring Factors</h2>
          <button
            onClick={() => setShowCalculation(!showCalculation)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
          >
            {showCalculation ? 'Hide' : 'Show'} Calculation
            <ChevronRight className={`w-4 h-4 transition-transform ${showCalculation ? 'rotate-90' : ''}`} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {factors.map((factor) => {
            const weightedScore = (factor.code === 'F4' ? factor.value + 50 : factor.value) * factor.weight;
            const contribution = (weightedScore / factors.reduce((sum, f) => sum + f.max * f.weight, 0)) * 100;

            return (
              <div
                key={factor.code}
                className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-blue-300 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="text-blue-600">{factor.icon}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">{factor.name}</span>
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-mono">
                          {factor.code}
                        </span>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">{factor.description}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm text-gray-600">Weight</div>
                    <div className="font-bold text-gray-900">{factor.weight}×</div>
                  </div>
                </div>

                {/* Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      Value: <span className="font-semibold text-gray-900">{factor.value}</span>
                    </span>
                    <span className="text-gray-600">
                      Range: {factor.code === 'F4' ? '-50' : '0'} to {factor.max}
                    </span>
                  </div>

                  <input
                    type="range"
                    min={factor.code === 'F4' ? -50 : 0}
                    max={factor.max}
                    value={factor.value}
                    onChange={(e) => updateFactorValue(factor.code, Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-600">
                      Weighted: <span className="font-semibold">{weightedScore.toFixed(1)}</span>
                    </span>
                    <span className="text-blue-600 font-semibold">
                      {contribution.toFixed(1)}% contribution
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Calculation Breakdown */}
      {showCalculation && (
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border-2 border-blue-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Calculator className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-bold text-gray-900">Calculation Breakdown</h3>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 px-3 font-bold text-gray-900">Factor</th>
                  <th className="text-right py-2 px-3 font-bold text-gray-900">Value</th>
                  <th className="text-right py-2 px-3 font-bold text-gray-900">Weight</th>
                  <th className="text-right py-2 px-3 font-bold text-gray-900">Weighted Score</th>
                </tr>
              </thead>
              <tbody>
                {factors.map((factor) => {
                  const normalizedValue = factor.code === 'F4' ? factor.value + 50 : factor.value;
                  const weightedScore = normalizedValue * factor.weight;

                  return (
                    <tr key={factor.code} className="border-b border-gray-100">
                      <td className="py-2 px-3 font-medium text-gray-700">
                        {factor.code} ({factor.name})
                      </td>
                      <td className="text-right py-2 px-3 text-gray-600">{factor.value}</td>
                      <td className="text-right py-2 px-3 text-gray-600">{factor.weight}×</td>
                      <td className="text-right py-2 px-3 font-semibold text-blue-600">
                        {weightedScore.toFixed(1)}
                      </td>
                    </tr>
                  );
                })}
                <tr className="font-bold bg-gray-50">
                  <td className="py-3 px-3 text-gray-900">TOTAL</td>
                  <td className="text-right py-3 px-3"></td>
                  <td className="text-right py-3 px-3"></td>
                  <td className="text-right py-3 px-3 text-blue-600">
                    {factors.reduce((sum, f) => {
                      const normalizedValue = f.code === 'F4' ? f.value + 50 : f.value;
                      return sum + normalizedValue * f.weight;
                    }, 0).toFixed(1)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-2">Formula:</div>
              <div className="font-mono text-sm bg-gray-50 p-3 rounded border border-gray-200">
                LOOPRank = (Σ Weighted Scores / Σ Maximum Possible) × 100
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-2">Calculation:</div>
              <div className="font-mono text-sm space-y-1">
                <div>
                  Sum of Weighted Scores ={' '}
                  <span className="font-bold text-blue-600">
                    {factors.reduce((sum, f) => {
                      const normalizedValue = f.code === 'F4' ? f.value + 50 : f.value;
                      return sum + normalizedValue * f.weight;
                    }, 0).toFixed(1)}
                  </span>
                </div>
                <div>
                  Maximum Possible ={' '}
                  <span className="font-bold text-gray-600">
                    {factors.reduce((sum, f) => sum + f.max * f.weight, 0).toFixed(1)}
                  </span>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  LOOPRank Score ={' '}
                  <span className="font-bold text-purple-600 text-lg">{loopRankScore}</span> / 100
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Example Use Case */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Sample Use Case</h3>

        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 border border-purple-200">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-gray-900 mb-2">
                Folder: "Quiet Luxury NYE 2023"
              </h4>
              <div className="text-sm text-gray-700 space-y-2">
                <p>
                  <strong>LOOPRank Score:</strong> {loopRankScore} → {badgeInfo.label}
                </p>
                <p>
                  <strong>Recommended Action:</strong>{' '}
                  {loopRankScore >= 75
                    ? 'Resurface via LOOP Card'
                    : loopRankScore >= 50
                    ? 'Feature in Taste Feed'
                    : 'Continue Monitoring'}
                </p>
                <p className="text-xs text-gray-600 mt-3">
                  This memory is {loopRankScore >= 90 ? 'performing exceptionally well' : loopRankScore >= 75 ? 'showing high impact' : loopRankScore >= 50 ? 'maintaining steady engagement' : 'currently dormant'} and{' '}
                  {loopRankScore >= 75 ? 'should be actively promoted' : 'may benefit from refreshed content or context'}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
