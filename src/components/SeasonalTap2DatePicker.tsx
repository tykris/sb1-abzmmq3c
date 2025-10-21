import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, DollarSign, TrendingDown, TrendingUp, AlertCircle } from 'lucide-react';

interface DateWindow {
  preferred_start_date: string;
  preferred_end_date: string;
  flexible_days: number;
  date_flexibility: 'strict' | 'moderate' | 'flexible';
  price_range: { min: number; max: number };
}

interface PriceHeatmapDay {
  date: string;
  price_level: 'low' | 'medium' | 'high' | 'peak';
  avg_price: number;
  demand_level: string;
  events: string[];
}

interface SeasonalTap2Props {
  onComplete: (dateWindow: DateWindow) => void;
  onBack: () => void;
}

export const SeasonalTap2DatePicker: React.FC<SeasonalTap2Props> = ({ onComplete, onBack }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [flexDays, setFlexDays] = useState(3);
  const [flexibility, setFlexibility] = useState<'strict' | 'moderate' | 'flexible'>('moderate');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 5000 });
  const [heatmapData, setHeatmapData] = useState<PriceHeatmapDay[]>([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date());

  useEffect(() => {
    generateMockHeatmap();
  }, [selectedMonth]);

  const generateMockHeatmap = () => {
    const days: PriceHeatmapDay[] = [];
    const startOfMonth = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), 1);
    const endOfMonth = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1, 0);

    for (let d = new Date(startOfMonth); d <= endOfMonth; d.setDate(d.getDate() + 1)) {
      const dayOfWeek = d.getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

      let price_level: 'low' | 'medium' | 'high' | 'peak';
      let avg_price: number;

      if (isWeekend) {
        price_level = Math.random() > 0.5 ? 'high' : 'peak';
        avg_price = 800 + Math.random() * 400;
      } else {
        price_level = Math.random() > 0.7 ? 'medium' : 'low';
        avg_price = 400 + Math.random() * 300;
      }

      days.push({
        date: d.toISOString().split('T')[0],
        price_level,
        avg_price: Math.round(avg_price),
        demand_level: isWeekend ? 'high' : 'moderate',
        events: []
      });
    }
    setHeatmapData(days);
  };

  const getPriceLevelColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-400 dark:bg-green-600';
      case 'medium': return 'bg-yellow-400 dark:bg-yellow-600';
      case 'high': return 'bg-orange-400 dark:bg-orange-600';
      case 'peak': return 'bg-red-400 dark:bg-red-600';
      default: return 'bg-gray-300 dark:bg-gray-700';
    }
  };

  const getPriceLevelIcon = (level: string) => {
    if (level === 'low') return <TrendingDown className="w-3 h-3" />;
    if (level === 'high' || level === 'peak') return <TrendingUp className="w-3 h-3" />;
    return <DollarSign className="w-3 h-3" />;
  };

  const handleDateSelect = (date: string) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate('');
    } else {
      if (date >= startDate) {
        setEndDate(date);
      } else {
        setStartDate(date);
        setEndDate(startDate);
      }
    }
  };

  const handleComplete = () => {
    if (!startDate || !endDate) return;

    const dateWindow: DateWindow = {
      preferred_start_date: startDate,
      preferred_end_date: endDate,
      flexible_days: flexDays,
      date_flexibility: flexibility,
      price_range: priceRange
    };
    onComplete(dateWindow);
  };

  const flexibilityOptions = [
    { value: 'strict', label: 'Strict', description: 'Exact dates only', color: 'red' },
    { value: 'moderate', label: 'Moderate', description: `±${flexDays} days`, color: 'blue' },
    { value: 'flexible', label: 'Flexible', description: 'Best price wins', color: 'green' }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="premium-card p-8 shadow-premium"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">📅</div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            When Are You Going?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Tap 2 of 3 — Pick dates with price insights
          </p>
        </div>

        {/* Flexibility Options */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {flexibilityOptions.map((option) => (
            <motion.button
              key={option.value}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setFlexibility(option.value as any)}
              className={`p-4 rounded-apple-2xl border-2 tesla-transition ${
                flexibility === option.value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="font-bold text-gray-900 dark:text-white mb-1">
                {option.label}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {option.description}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Flexibility Slider (for moderate/flexible) */}
        {flexibility !== 'strict' && (
          <div className="mb-8 p-6 bg-gray-50 dark:bg-gray-700 rounded-apple-2xl">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Flexible by ±{flexDays} days
            </label>
            <input
              type="range"
              min="1"
              max="7"
              value={flexDays}
              onChange={(e) => setFlexDays(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-apple-lg appearance-none cursor-pointer dark:bg-gray-600"
            />
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-2">
              <span>1 day</span>
              <span>7 days</span>
            </div>
          </div>
        )}

        {/* Price Legend */}
        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-apple-2xl">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-400"></div>
              <span className="text-sm text-gray-700 dark:text-gray-300">Low Price</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-yellow-400"></div>
              <span className="text-sm text-gray-700 dark:text-gray-300">Medium</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-orange-400"></div>
              <span className="text-sm text-gray-700 dark:text-gray-300">High</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-red-400"></div>
              <span className="text-sm text-gray-700 dark:text-gray-300">Peak</span>
            </div>
          </div>
        </div>

        {/* Calendar Grid with Price Heatmap */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              {selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1))}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-apple-xl hover:bg-gray-300 dark:hover:bg-gray-600 tesla-transition"
              >
                ←
              </button>
              <button
                onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1))}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-apple-xl hover:bg-gray-300 dark:hover:bg-gray-600 tesla-transition"
              >
                →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-sm font-bold text-gray-600 dark:text-gray-400 py-2">
                {day}
              </div>
            ))}

            {heatmapData.map((day, index) => {
              const date = new Date(day.date);
              const dayOfMonth = date.getDate();
              const isSelected = day.date === startDate || day.date === endDate;
              const isInRange = startDate && endDate && day.date >= startDate && day.date <= endDate;

              return (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleDateSelect(day.date)}
                  className={`relative p-3 rounded-apple-xl tesla-transition ${getPriceLevelColor(day.price_level)} ${
                    isSelected ? 'ring-4 ring-blue-500' : ''
                  } ${isInRange ? 'ring-2 ring-blue-300' : ''}`}
                >
                  <div className="text-sm font-bold text-white">{dayOfMonth}</div>
                  <div className="text-xs text-white flex items-center justify-center mt-1">
                    {getPriceLevelIcon(day.price_level)}
                  </div>
                  <div className="text-xs text-white font-bold mt-1">
                    ${day.avg_price}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Selected Dates Summary */}
        {startDate && endDate && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-6 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-apple-2xl"
          >
            <div className="flex items-center gap-3 mb-3">
              <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <div className="font-bold text-gray-900 dark:text-white">Selected Dates</div>
            </div>
            <div className="text-gray-700 dark:text-gray-300">
              {new Date(startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              {' → '}
              {new Date(endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
            {flexibility !== 'strict' && (
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Plus ±{flexDays} days flexibility for better pricing
              </div>
            )}
          </motion.div>
        )}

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
            disabled={!startDate || !endDate}
            className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-apple-2xl font-bold shadow-tesla hover:shadow-premium tesla-transition hover-scale disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next: Set Your Vibe →
          </button>
        </div>
      </motion.div>
    </div>
  );
};
