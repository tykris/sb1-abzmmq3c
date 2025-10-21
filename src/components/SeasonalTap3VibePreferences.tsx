import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, Mountain, Palmtree, DollarSign, Users, Volume2, VolumeX } from 'lucide-react';

interface VibePreferences {
  relax_vs_adventure: number;
  culture_vs_nightlife: number;
  luxury_vs_value: number;
  quiet_vs_social: number;
  must_haves: string[];
  nice_to_haves: string[];
  deal_breakers: string[];
}

interface SeasonalTap3Props {
  onComplete: (vibePrefs: VibePreferences) => void;
  onBack: () => void;
  themeName?: string;
}

const MUST_HAVE_OPTIONS = [
  { key: 'snorkeling', label: 'Snorkeling', icon: '🤿', category: 'activities' },
  { key: 'spa', label: 'Spa & Wellness', icon: '🧖', category: 'activities' },
  { key: 'kids_club', label: 'Kids Club', icon: '👶', category: 'activities' },
  { key: 'nightlife', label: 'Nightlife', icon: '🌃', category: 'activities' },
  { key: 'vegan', label: 'Vegan Options', icon: '🥗', category: 'dietary' },
  { key: 'halal', label: 'Halal Food', icon: '🍽️', category: 'dietary' },
  { key: 'kosher', label: 'Kosher Food', icon: '🍽️', category: 'dietary' },
  { key: 'allergy_friendly', label: 'Allergy Friendly', icon: '🥙', category: 'dietary' },
  { key: 'wheelchair', label: 'Wheelchair Access', icon: '♿', category: 'accessibility' },
  { key: 'low_steps', label: 'Low Steps (≤200/day)', icon: '🚶', category: 'accessibility' },
  { key: 'elevator', label: 'Elevator Access', icon: '🛗', category: 'accessibility' },
  { key: 'hearing_assist', label: 'Hearing Assistance', icon: '👂', category: 'accessibility' },
  { key: 'pool', label: 'Swimming Pool', icon: '🏊', category: 'amenities' },
  { key: 'gym', label: 'Fitness Center', icon: '💪', category: 'amenities' },
  { key: 'wifi', label: 'High-Speed WiFi', icon: '📶', category: 'amenities' },
  { key: 'workspace', label: 'Work Space', icon: '💻', category: 'amenities' }
];

export const SeasonalTap3VibePreferences: React.FC<SeasonalTap3Props> = ({
  onComplete,
  onBack,
  themeName = 'your experience'
}) => {
  const [vibes, setVibes] = useState({
    relax_vs_adventure: 0.5,
    culture_vs_nightlife: 0.5,
    luxury_vs_value: 0.5,
    quiet_vs_social: 0.5
  });

  const [mustHaves, setMustHaves] = useState<string[]>([]);
  const [niceToHaves, setNiceToHaves] = useState<string[]>([]);
  const [dealBreakers, setDealBreakers] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('activities');

  const vibeSliders = [
    {
      key: 'relax_vs_adventure',
      leftLabel: 'Relax',
      rightLabel: 'Adventure',
      leftIcon: <Palmtree className="w-5 h-5" />,
      rightIcon: <Mountain className="w-5 h-5" />,
      leftColor: 'from-blue-500 to-cyan-500',
      rightColor: 'from-orange-500 to-red-500'
    },
    {
      key: 'culture_vs_nightlife',
      leftLabel: 'Culture',
      rightLabel: 'Nightlife',
      leftIcon: <Sparkles className="w-5 h-5" />,
      rightIcon: <Volume2 className="w-5 h-5" />,
      leftColor: 'from-purple-500 to-pink-500',
      rightColor: 'from-yellow-500 to-orange-500'
    },
    {
      key: 'luxury_vs_value',
      leftLabel: 'Luxury',
      rightLabel: 'Value',
      leftIcon: <Sparkles className="w-5 h-5" />,
      rightIcon: <DollarSign className="w-5 h-5" />,
      leftColor: 'from-amber-500 to-yellow-500',
      rightColor: 'from-green-500 to-emerald-500'
    },
    {
      key: 'quiet_vs_social',
      leftLabel: 'Quiet',
      rightLabel: 'Social',
      leftIcon: <VolumeX className="w-5 h-5" />,
      rightIcon: <Users className="w-5 h-5" />,
      leftColor: 'from-gray-500 to-slate-500',
      rightColor: 'from-blue-500 to-purple-500'
    }
  ];

  const handleSliderChange = (key: string, value: number) => {
    setVibes({ ...vibes, [key]: value });
  };

  const toggleMustHave = (option: string) => {
    if (mustHaves.includes(option)) {
      setMustHaves(mustHaves.filter(o => o !== option));
    } else {
      setMustHaves([...mustHaves, option]);
      setNiceToHaves(niceToHaves.filter(o => o !== option));
      setDealBreakers(dealBreakers.filter(o => o !== option));
    }
  };

  const toggleNiceToHave = (option: string) => {
    if (niceToHaves.includes(option)) {
      setNiceToHaves(niceToHaves.filter(o => o !== option));
    } else {
      setNiceToHaves([...niceToHaves, option]);
      setMustHaves(mustHaves.filter(o => o !== option));
      setDealBreakers(dealBreakers.filter(o => o !== option));
    }
  };

  const toggleDealBreaker = (option: string) => {
    if (dealBreakers.includes(option)) {
      setDealBreakers(dealBreakers.filter(o => o !== option));
    } else {
      setDealBreakers([...dealBreakers, option]);
      setMustHaves(mustHaves.filter(o => o !== option));
      setNiceToHaves(niceToHaves.filter(o => o !== option));
    }
  };

  const handleComplete = () => {
    const preferences: VibePreferences = {
      ...vibes,
      must_haves: mustHaves,
      nice_to_haves: niceToHaves,
      deal_breakers: dealBreakers
    };
    onComplete(preferences);
  };

  const categories = [
    { value: 'activities', label: 'Activities', icon: '🎯' },
    { value: 'dietary', label: 'Dietary', icon: '🍽️' },
    { value: 'accessibility', label: 'Accessibility', icon: '♿' },
    { value: 'amenities', label: 'Amenities', icon: '⭐' }
  ];

  const filteredOptions = MUST_HAVE_OPTIONS.filter(opt => opt.category === selectedCategory);

  return (
    <div className="w-full max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="premium-card p-8 shadow-premium"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">✨</div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            What's Your Vibe?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Tap 3 of 3 — Customize {themeName}
          </p>
        </div>

        {/* Vibe Sliders */}
        <div className="mb-12 space-y-8">
          {vibeSliders.map((slider) => {
            const value = vibes[slider.key as keyof typeof vibes];
            return (
              <div key={slider.key} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    {slider.leftIcon}
                    <span className="font-medium">{slider.leftLabel}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <span className="font-medium">{slider.rightLabel}</span>
                    {slider.rightIcon}
                  </div>
                </div>

                <div className="relative h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className={`absolute inset-y-0 left-0 bg-gradient-to-r ${
                      value < 0.5 ? slider.leftColor : slider.rightColor
                    }`}
                    initial={{ width: '50%' }}
                    animate={{ width: `${value * 100}%` }}
                  />
                </div>

                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={value}
                  onChange={(e) => handleSliderChange(slider.key, parseFloat(e.target.value))}
                  className="w-full h-2 bg-transparent appearance-none cursor-pointer relative z-10 -mt-5"
                  style={{
                    WebkitAppearance: 'none',
                    background: 'transparent'
                  }}
                />

                <div className="text-center text-sm font-medium text-gray-600 dark:text-gray-400">
                  {value < 0.3 ? `More ${slider.leftLabel}` : value > 0.7 ? `More ${slider.rightLabel}` : 'Balanced'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Must-Haves Section */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Must-Haves & Preferences
          </h3>

          {/* Category Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-apple-xl whitespace-nowrap tesla-transition ${
                  selectedCategory === cat.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {filteredOptions.map((option) => {
              const isMustHave = mustHaves.includes(option.key);
              const isNiceToHave = niceToHaves.includes(option.key);
              const isDealBreaker = dealBreakers.includes(option.key);

              return (
                <div key={option.key} className="space-y-2">
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-apple-xl">
                    <div className="text-3xl mb-2">{option.icon}</div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {option.label}
                    </div>
                  </div>

                  <div className="flex gap-1">
                    <button
                      onClick={() => toggleMustHave(option.key)}
                      className={`flex-1 text-xs py-1 rounded-apple-lg tesla-transition ${
                        isMustHave
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      Must
                    </button>
                    <button
                      onClick={() => toggleNiceToHave(option.key)}
                      className={`flex-1 text-xs py-1 rounded-apple-lg tesla-transition ${
                        isNiceToHave
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      Nice
                    </button>
                    <button
                      onClick={() => toggleDealBreaker(option.key)}
                      className={`flex-1 text-xs py-1 rounded-apple-lg tesla-transition ${
                        isDealBreaker
                          ? 'bg-red-600 text-white'
                          : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary */}
        {(mustHaves.length > 0 || niceToHaves.length > 0) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-6 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-apple-2xl"
          >
            <div className="flex items-center gap-3 mb-3">
              <Check className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <div className="font-bold text-gray-900 dark:text-white">Your Preferences</div>
            </div>
            {mustHaves.length > 0 && (
              <div className="mb-2">
                <span className="text-sm font-bold text-green-600 dark:text-green-400">Must-Haves: </span>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {mustHaves.map(key => MUST_HAVE_OPTIONS.find(o => o.key === key)?.label).join(', ')}
                </span>
              </div>
            )}
            {niceToHaves.length > 0 && (
              <div>
                <span className="text-sm font-bold text-blue-600 dark:text-blue-400">Nice-to-Haves: </span>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {niceToHaves.map(key => MUST_HAVE_OPTIONS.find(o => o.key === key)?.label).join(', ')}
                </span>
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
            className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-apple-2xl font-bold shadow-tesla hover:shadow-premium tesla-transition hover-scale"
          >
            See My Recommendations ✨
          </button>
        </div>
      </motion.div>
    </div>
  );
};
