import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, Sparkles, Calendar, Award, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { useTasteQuiz } from '../hooks/useTasteQuiz';

interface ProfileChange {
  field: string;
  label: string;
  oldValue: string | number;
  newValue: string | number;
  changeType: 'upgrade' | 'downgrade' | 'neutral' | 'new';
  impact: string;
}

export const TasteProfileComparison: React.FC = () => {
  const { profileHistory, getProfileEvolution } = useTasteQuiz();
  const [evolution, setEvolution] = useState<any[]>([]);
  const [selectedComparison, setSelectedComparison] = useState<number>(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadEvolution();
  }, []);

  const loadEvolution = async () => {
    setIsLoading(true);
    const data = await getProfileEvolution();
    setEvolution(data);
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl shadow-premium p-8">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      </div>
    );
  }

  if (profileHistory.length < 2) {
    return (
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8 text-center">
        <Sparkles className="w-16 h-16 text-purple-600 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Take Another Quiz to See Your Evolution
        </h3>
        <p className="text-gray-600">
          Complete more quizzes to track how your taste profile changes over time
        </p>
      </div>
    );
  }

  const currentProfile = profileHistory[0];
  const previousProfile = profileHistory[1];

  const calculateChanges = (): ProfileChange[] => {
    const changes: ProfileChange[] = [];

    if (currentProfile.primaryStyle !== previousProfile.primaryStyle) {
      changes.push({
        field: 'primaryStyle',
        label: 'Primary Style',
        oldValue: previousProfile.primaryStyle,
        newValue: currentProfile.primaryStyle,
        changeType: 'upgrade',
        impact: 'Major shift in your core aesthetic',
      });
    }

    const priceChange = currentProfile.priceRange.min - previousProfile.priceRange.min;
    if (Math.abs(priceChange) > 10) {
      changes.push({
        field: 'priceRange',
        label: 'Budget Range',
        oldValue: `$${previousProfile.priceRange.min}-$${previousProfile.priceRange.max}`,
        newValue: `$${currentProfile.priceRange.min}-$${currentProfile.priceRange.max}`,
        changeType: priceChange > 0 ? 'upgrade' : 'downgrade',
        impact: priceChange > 0 ? 'Moving towards premium items' : 'More budget-conscious choices',
      });
    }

    const newBrands = currentProfile.brands.filter(b => !previousProfile.brands.includes(b));
    if (newBrands.length > 0) {
      changes.push({
        field: 'brands',
        label: 'New Brands',
        oldValue: previousProfile.brands.length,
        newValue: currentProfile.brands.length,
        changeType: 'new',
        impact: `Discovered ${newBrands.length} new brand${newBrands.length > 1 ? 's' : ''}`,
      });
    }

    const confidenceChange = currentProfile.confidenceScore - previousProfile.confidenceScore;
    if (Math.abs(confidenceChange) > 5) {
      changes.push({
        field: 'confidence',
        label: 'Confidence Score',
        oldValue: `${previousProfile.confidenceScore}%`,
        newValue: `${currentProfile.confidenceScore}%`,
        changeType: confidenceChange > 0 ? 'upgrade' : 'neutral',
        impact: confidenceChange > 0 ? 'More refined preferences' : 'Exploring new styles',
      });
    }

    return changes;
  };

  const changes = calculateChanges();

  const getChangeIcon = (type: string) => {
    switch (type) {
      case 'upgrade':
        return <TrendingUp className="w-5 h-5 text-green-600" />;
      case 'downgrade':
        return <TrendingDown className="w-5 h-5 text-blue-600" />;
      case 'new':
        return <Sparkles className="w-5 h-5 text-purple-600" />;
      default:
        return <Minus className="w-5 h-5 text-gray-600" />;
    }
  };

  const getChangeColor = (type: string) => {
    switch (type) {
      case 'upgrade':
        return 'border-green-200 bg-green-50';
      case 'downgrade':
        return 'border-blue-200 bg-blue-50';
      case 'new':
        return 'border-purple-200 bg-purple-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-premium overflow-hidden"
      >
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Taste Profile Evolution</h2>
              <p className="text-purple-100">
                See how your style has evolved over {profileHistory.length} quiz{profileHistory.length > 1 ? 'zes' : ''}
              </p>
            </div>
            <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
              <Calendar className="w-8 h-8" />
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="text-sm text-gray-600">
              Comparing {new Date(currentProfile.createdAt).toLocaleDateString()} vs{' '}
              {new Date(previousProfile.createdAt).toLocaleDateString()}
            </div>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-purple-600 font-medium hover:text-purple-700 transition-colors"
            >
              {isExpanded ? 'Show Less' : 'Show More'}
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          <div className="grid gap-4">
            <AnimatePresence>
              {changes.slice(0, isExpanded ? undefined : 3).map((change, index) => (
                <motion.div
                  key={change.field}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className={`border-2 rounded-2xl p-5 ${getChangeColor(change.changeType)}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1">{getChangeIcon(change.changeType)}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{change.label}</h3>
                        <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                          {change.changeType}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm text-gray-600 line-through">{change.oldValue}</span>
                        <ArrowRight className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-semibold text-gray-900">{change.newValue}</span>
                      </div>
                      <p className="text-sm text-gray-600">{change.impact}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {changes.length === 0 && (
            <div className="text-center py-8">
              <Award className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Consistent Taste</h3>
              <p className="text-gray-600">Your style preferences have remained stable</p>
            </div>
          )}
        </div>
      </motion.div>

      {evolution.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-premium p-8"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-purple-600" />
            Evolution Insights
          </h3>
          <div className="space-y-4">
            {evolution.slice(0, 3).map((evo, index) => (
              <div key={evo.id} className="border-l-4 border-purple-600 pl-4 py-2">
                <p className="text-sm text-gray-600 mb-1">
                  {new Date(evo.created_at).toLocaleDateString()}
                </p>
                <p className="text-gray-900">{evo.evolution_summary || 'Profile updated'}</p>
                {evo.style_shift_magnitude > 50 && (
                  <p className="text-sm text-purple-600 mt-1 font-medium">
                    Major style shift detected
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8"
      >
        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-purple-600" />
          Your Taste Journey
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {profileHistory.length}
            </div>
            <p className="text-gray-600">Total Quizzes</p>
          </div>
          <div className="bg-white rounded-2xl p-6">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {changes.length}
            </div>
            <p className="text-gray-600">Recent Changes</p>
          </div>
          <div className="bg-white rounded-2xl p-6">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {currentProfile.confidenceScore}%
            </div>
            <p className="text-gray-600">Current Confidence</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
