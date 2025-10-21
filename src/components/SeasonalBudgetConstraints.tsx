import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DollarSign, TrendingUp, AlertCircle, CheckCircle, Plane, Home, UtensilsCrossed, Sparkles, Info } from 'lucide-react';
import { BudgetEngine } from '../services/budgetEngine';

interface BudgetConstraintsProps {
  partySize: number;
  nights: number;
  onComplete: (data: any) => void;
  onBack: () => void;
}

const HARD_CONSTRAINTS = [
  { key: 'accessible_room', label: 'Accessible Room', category: 'accessibility', icon: '♿' },
  { key: 'no_overnight_flights', label: 'No Overnight Flights', category: 'travel', icon: '✈️' },
  { key: 'stroller_friendly', label: 'Stroller Friendly', category: 'accessibility', icon: '🚼' },
  { key: 'refundable_only', label: 'Refundable Only', category: 'booking', icon: '↩️' },
  { key: 'wheelchair_accessible', label: 'Wheelchair Access', category: 'accessibility', icon: '♿' },
  { key: 'elevator_required', label: 'Elevator Required', category: 'accessibility', icon: '🛗' },
  { key: 'direct_flights_only', label: 'Direct Flights Only', category: 'travel', icon: '🛫' },
  { key: 'free_cancellation', label: 'Free Cancellation', category: 'booking', icon: '🔓' },
  { key: 'ground_floor_only', label: 'Ground Floor Only', category: 'accessibility', icon: '🏠' },
  { key: 'pet_friendly', label: 'Pet Friendly', category: 'amenities', icon: '🐕' },
  { key: 'kosher_required', label: 'Kosher Food', category: 'dietary', icon: '🍽️' },
  { key: 'halal_required', label: 'Halal Food', category: 'dietary', icon: '🍽️' }
];

export const SeasonalBudgetConstraints: React.FC<BudgetConstraintsProps> = ({
  partySize,
  nights,
  onComplete,
  onBack
}) => {
  const [budget, setBudget] = useState(3000);
  const [budgetType, setBudgetType] = useState<'total' | 'per_person'>('total');
  const [customSplits, setCustomSplits] = useState(false);

  const [splitPercentages, setSplitPercentages] = useState({
    flights: 45,
    stay: 30,
    food: 15,
    activities: 10
  });

  const [hardConstraints, setHardConstraints] = useState<Record<string, boolean>>({});
  const [brandPrefs, setBrandPrefs] = useState({ preferred: '', avoid: '' });

  const [tradeoffs, setTradeoffs] = useState({
    comfort_vs_price: 0.5,
    spontaneity_vs_prebooked: 0.5
  });

  const [feasibility, setFeasibility] = useState<any>(null);
  const [showPlanOptions, setShowPlanOptions] = useState(false);
  const [planOptions, setPlanOptions] = useState<any[]>([]);

  const calculatedBudget = budgetType === 'per_person' ? budget * partySize : budget;
  const budgetSplit = BudgetEngine.calculateSplit(
    calculatedBudget,
    splitPercentages.flights,
    splitPercentages.stay,
    splitPercentages.food,
    splitPercentages.activities
  );

  useEffect(() => {
    analyzeFeasibility();
  }, [budget, budgetType, partySize]);

  const analyzeFeasibility = async () => {
    const confidence = BudgetEngine.calculateConfidenceScore(
      calculatedBudget,
      [],
      0,
      partySize
    );

    const isFeasible = confidence >= 0.60;

    setFeasibility({
      is_feasible: isFeasible,
      confidence_score: confidence,
      feasibility_score: confidence
    });

    if (!isFeasible) {
      const options = await BudgetEngine.generatePlanOptions(
        'temp-id',
        calculatedBudget,
        nights,
        partySize
      );
      setPlanOptions(options);
    }
  };

  const toggleConstraint = (key: string) => {
    setHardConstraints(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleComplete = async () => {
    const data = {
      budget: calculatedBudget,
      budget_type: budgetType,
      budget_breakdown: budgetSplit,
      split_percentages: splitPercentages,
      hard_constraints: hardConstraints,
      brand_preferences: brandPrefs,
      tradeoffs: tradeoffs,
      feasibility: feasibility
    };

    onComplete(data);
  };

  const getFeasibilityColor = (score: number) => {
    if (score >= 0.80) return 'text-green-600 dark:text-green-400';
    if (score >= 0.60) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getFeasibilityBg = (score: number) => {
    if (score >= 0.80) return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
    if (score >= 0.60) return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800';
    return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="premium-card p-8 shadow-premium"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">💰</div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Budget & Constraints
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Set your budget and preferences
          </p>
        </div>

        {/* Budget Input Section */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Total Budget</h3>

          {/* Budget Type Toggle */}
          <div className="flex gap-3 mb-4">
            <button
              onClick={() => setBudgetType('total')}
              className={`flex-1 py-3 rounded-apple-xl font-medium tesla-transition ${
                budgetType === 'total'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              Total Budget
            </button>
            <button
              onClick={() => setBudgetType('per_person')}
              className={`flex-1 py-3 rounded-apple-xl font-medium tesla-transition ${
                budgetType === 'per_person'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              Per Person
            </button>
          </div>

          {/* Budget Slider */}
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">$500</span>
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                ${budget.toLocaleString()}
                {budgetType === 'per_person' && (
                  <span className="text-lg text-gray-500 dark:text-gray-400 ml-2">
                    / person
                  </span>
                )}
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">$10,000</span>
            </div>
            <input
              type="range"
              min="500"
              max="10000"
              step="100"
              value={budget}
              onChange={(e) => setBudget(parseInt(e.target.value))}
              className="w-full h-3 bg-gradient-to-r from-red-400 via-yellow-400 to-green-400 rounded-full appearance-none cursor-pointer"
            />
            {budgetType === 'per_person' && (
              <div className="text-center mt-3 text-sm text-gray-600 dark:text-gray-400">
                Total: ${calculatedBudget.toLocaleString()} ({partySize} people)
              </div>
            )}
          </div>
        </div>

        {/* Smart Split Suggestions */}
        <div className="mb-8 p-6 bg-gray-50 dark:bg-gray-700 rounded-apple-2xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Budget Breakdown
            </h3>
            <button
              onClick={() => setCustomSplits(!customSplits)}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              {customSplits ? 'Use Smart Split' : 'Customize'}
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { key: 'flights', label: 'Flights', icon: Plane, color: 'bg-blue-100 dark:bg-blue-900/30' },
              { key: 'stay', label: 'Stay', icon: Home, color: 'bg-green-100 dark:bg-green-900/30' },
              { key: 'food', label: 'Food', icon: UtensilsCrossed, color: 'bg-orange-100 dark:bg-orange-900/30' },
              { key: 'activities', label: 'Activities', icon: Sparkles, color: 'bg-purple-100 dark:bg-purple-900/30' }
            ].map(({ key, label, icon: Icon, color }) => (
              <div key={key} className={`p-4 rounded-apple-xl ${color}`}>
                <Icon className="w-6 h-6 mb-2 text-gray-700 dark:text-gray-300" />
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">{label}</div>
                {customSplits ? (
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={splitPercentages[key as keyof typeof splitPercentages]}
                    onChange={(e) => setSplitPercentages(prev => ({
                      ...prev,
                      [key]: parseInt(e.target.value) || 0
                    }))}
                    className="w-full px-2 py-1 rounded bg-white dark:bg-gray-800 text-sm"
                  />
                ) : (
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {splitPercentages[key as keyof typeof splitPercentages]}%
                  </div>
                )}
                <div className="text-xl font-bold text-gray-900 dark:text-white mt-1">
                  ${budgetSplit[key as keyof typeof budgetSplit].toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feasibility Check */}
        {feasibility && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className={`mb-8 p-6 rounded-apple-2xl border-2 ${getFeasibilityBg(feasibility.confidence_score)}`}
          >
            <div className="flex items-center gap-3 mb-3">
              {feasibility.is_feasible ? (
                <CheckCircle className={`w-6 h-6 ${getFeasibilityColor(feasibility.confidence_score)}`} />
              ) : (
                <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
              )}
              <div>
                <div className={`font-bold ${getFeasibilityColor(feasibility.confidence_score)}`}>
                  {feasibility.is_feasible ? 'Budget Looks Good!' : 'Budget May Be Tight'}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Confidence: {(feasibility.confidence_score * 100).toFixed(0)}%
                </div>
              </div>
            </div>

            {!feasibility.is_feasible && (
              <button
                onClick={() => setShowPlanOptions(!showPlanOptions)}
                className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-apple-xl hover:bg-blue-700 tesla-transition text-sm"
              >
                View Plan Options
              </button>
            )}
          </motion.div>
        )}

        {/* Plan Options (when infeasible) */}
        <AnimatePresence>
          {showPlanOptions && planOptions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-apple-2xl"
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                💡 Plan Options to Make This Work
              </h3>
              <div className="space-y-3">
                {planOptions.slice(0, 5).map((option, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-white dark:bg-gray-800 rounded-apple-xl flex items-center justify-between"
                  >
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {option.description}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Impact: +{(option.feasibility_impact * 100).toFixed(0)}% feasibility
                        {option.budget_impact !== 0 && (
                          <span className={option.budget_impact > 0 ? 'text-red-600' : 'text-green-600'}>
                            {' • '}
                            {option.budget_impact > 0 ? '+' : ''}
                            ${Math.abs(option.budget_impact).toFixed(0)}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-2xl">
                      {option.priority_score >= 0.9 ? '🌟' : option.priority_score >= 0.8 ? '⭐' : '✨'}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hard Constraints */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Hard Constraints</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {HARD_CONSTRAINTS.map((constraint) => {
              const isSelected = hardConstraints[constraint.key];
              return (
                <button
                  key={constraint.key}
                  onClick={() => toggleConstraint(constraint.key)}
                  className={`p-4 rounded-apple-xl text-left tesla-transition ${
                    isSelected
                      ? 'bg-blue-600 text-white border-2 border-blue-600'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-2 border-transparent'
                  }`}
                >
                  <div className="text-2xl mb-2">{constraint.icon}</div>
                  <div className="text-sm font-medium">{constraint.label}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Trade-off Sliders */}
        <div className="mb-8 p-6 bg-gray-50 dark:bg-gray-700 rounded-apple-2xl">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Trade-offs</h3>

          <div className="space-y-6">
            {/* Comfort vs Price */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Max Price Savings</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">Max Comfort</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={tradeoffs.comfort_vs_price}
                onChange={(e) => setTradeoffs(prev => ({
                  ...prev,
                  comfort_vs_price: parseFloat(e.target.value)
                }))}
                className="w-full"
              />
              <div className="text-center text-sm font-medium text-gray-700 dark:text-gray-300 mt-2">
                {tradeoffs.comfort_vs_price < 0.3 ? 'Budget Focused' :
                 tradeoffs.comfort_vs_price > 0.7 ? 'Comfort Focused' : 'Balanced'}
              </div>
            </div>

            {/* Spontaneity vs Pre-booked */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">All Pre-booked</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">Max Flexibility</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={tradeoffs.spontaneity_vs_prebooked}
                onChange={(e) => setTradeoffs(prev => ({
                  ...prev,
                  spontaneity_vs_prebooked: parseFloat(e.target.value)
                }))}
                className="w-full"
              />
              <div className="text-center text-sm font-medium text-gray-700 dark:text-gray-300 mt-2">
                {tradeoffs.spontaneity_vs_prebooked < 0.3 ? 'Structured Plan' :
                 tradeoffs.spontaneity_vs_prebooked > 0.7 ? 'Spontaneous' : 'Balanced'}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onBack}
            className="px-8 py-4 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-apple-2xl font-bold hover:bg-gray-300 dark:hover:bg-gray-600 tesla-transition"
          >
            ← Back
          </button>
          <button
            onClick={handleComplete}
            className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-apple-2xl font-bold shadow-tesla hover:shadow-premium tesla-transition hover-scale"
          >
            Complete Personalization →
          </button>
        </div>
      </motion.div>
    </div>
  );
};
