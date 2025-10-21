import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, Users, Sparkles, Heart, Plane, Gift, ChevronRight, Filter, ShoppingBag,
  UserPlus, X, Check, MapPin, TrendingUp, Award, Shirt, Home, Music, BookOpen,
  Sun, Moon, Star, Zap, Globe, Package
} from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { CartSidebar } from '../components/CartSidebar';
import { supabase } from '../lib/supabase';
import { SearchHeader } from '../components/SearchHeader';

interface SeasonalTheme {
  id: string;
  name: string;
  slug: string;
  emoji: string;
  description: string;
  cultural_significance: string;
  color: string;
  gradient: string;
  icon: any;
  activation_end: string;
}

export const SEASONAL_THEMES: SeasonalTheme[] = [
  {
    id: '1',
    name: 'Vacation Season',
    slug: 'vacation-season',
    emoji: '🏝',
    description: 'Resort wear, luggage & travel essentials',
    cultural_significance: 'Global travel trends, summer/winter breaks',
    color: 'from-cyan-500 to-blue-600',
    gradient: 'bg-gradient-to-br from-cyan-500 to-blue-600',
    icon: Plane,
    activation_end: '90 days'
  },
  {
    id: '2',
    name: 'Wedding Week',
    slug: 'wedding-week',
    emoji: '💍',
    description: 'Elegant dresses, suits & thoughtful gifts',
    cultural_significance: 'Cultural wedding traditions worldwide',
    color: 'from-pink-500 to-rose-600',
    gradient: 'bg-gradient-to-br from-pink-500 to-rose-600',
    icon: Heart,
    activation_end: '365 days'
  },
  {
    id: '3',
    name: 'Festival Fits',
    slug: 'festival-fits',
    emoji: '🎡',
    description: 'Bold outfits, accessories & survival gear',
    cultural_significance: 'Music festivals, cultural celebrations',
    color: 'from-purple-500 to-indigo-600',
    gradient: 'bg-gradient-to-br from-purple-500 to-indigo-600',
    icon: Music,
    activation_end: '180 days'
  },
  {
    id: '4',
    name: 'Modest Style Month',
    slug: 'modest-style-month',
    emoji: '🧕🏽',
    description: 'Elegant modest fashion celebrating diversity',
    cultural_significance: 'Ramadan, modest fashion movements',
    color: 'from-emerald-500 to-teal-600',
    gradient: 'bg-gradient-to-br from-emerald-500 to-teal-600',
    icon: Star,
    activation_end: '60 days'
  },
  {
    id: '5',
    name: 'Home Reset Season',
    slug: 'home-reset-season',
    emoji: '🏠',
    description: 'Interior refresh, organization & wellness',
    cultural_significance: 'New Year, spring cleaning, life transitions',
    color: 'from-amber-500 to-orange-600',
    gradient: 'bg-gradient-to-br from-amber-500 to-orange-600',
    icon: Home,
    activation_end: '120 days'
  },
  {
    id: '6',
    name: 'Back to School',
    slug: 'back-to-school',
    emoji: '📚',
    description: 'Student essentials, dorm setup & academic style',
    cultural_significance: 'Academic year globally (Aug-Sep)',
    color: 'from-blue-500 to-purple-600',
    gradient: 'bg-gradient-to-br from-blue-500 to-purple-600',
    icon: BookOpen,
    activation_end: '60 days'
  }
];

interface TrendMapLocation {
  city: string;
  country: string;
  trend_score: number;
  top_items: string[];
}

interface SeasonalHubPageEnhancedProps {
  onPageChange?: (page: string) => void;
}

const SeasonalHubPageEnhanced: React.FC<SeasonalHubPageEnhancedProps> = ({ onPageChange }) => {
  const [selectedTheme, setSelectedTheme] = useState<SeasonalTheme | null>(null);
  const [step, setStep] = useState(1); // 1: Theme Selection, 2: Personalization, 3: Browse Products
  const [personalization, setPersonalization] = useState({
    who: '',
    when: '',
    vibe: '',
    budget_min: 0,
    budget_max: 10000
  });
  const [trendMapData, setTrendMapData] = useState<TrendMapLocation[]>([]);
  const [tasteAIScore, setTasteAIScore] = useState(0);
  const [showCoShopping, setShowCoShopping] = useState(false);
  const [sessionCode, setSessionCode] = useState('');

  const { addToCart, isCartOpen, setIsCartOpen } = useCart();

  // Load geographic trend data
  useEffect(() => {
    if (selectedTheme) {
      loadTrendMapData(selectedTheme.id);
      calculateTasteAIScore();
    }
  }, [selectedTheme]);

  const loadTrendMapData = async (collectionId: string) => {
    const { data } = await supabase
      .from('seasonal_geographic_trends')
      .select('*')
      .eq('collection_id', collectionId)
      .order('trend_score', { ascending: false })
      .limit(5);

    if (data) setTrendMapData(data);
  };

  const calculateTasteAIScore = () => {
    // Simulate Taste AI calculation
    const score = Math.random() * 0.5 + 0.5;
    setTasteAIScore(score);
  };

  const generateSessionCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setSessionCode(code);
    setShowCoShopping(true);
  };

  const logLOOPMemory = async (memoryType: string, context: any) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user || !selectedTheme) return;

    await supabase.from('seasonal_loop_memories').insert({
      user_id: user.id,
      collection_id: selectedTheme.id,
      memory_type: memoryType,
      content_data: context,
      memory_strength: tasteAIScore
    });
  };

  const handleThemeSelect = async (theme: SeasonalTheme) => {
    setSelectedTheme(theme);
    setStep(2);
    await logLOOPMemory('view', { theme: theme.name, action: 'theme_selection' });
  };

  const handlePersonalizationComplete = async () => {
    setStep(3);
    await logLOOPMemory('interaction', {
      theme: selectedTheme?.name,
      personalization,
      taste_ai_score: tasteAIScore
    });
  };

  if (step === 1) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
        <SearchHeader onResultClick={() => {}} onPageChange={onPageChange} />

        <div className="max-w-7xl mx-auto px-4 pt-24 pb-32">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
                🌤️ Seasonal Hub™
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Your living cultural calendar. Discover curated collections for every moment.
              </p>
            </motion.div>

            {/* System Integration Badges */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {[
                { icon: Sparkles, label: 'Taste AI™', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' },
                { icon: MapPin, label: 'TrendMap™', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' },
                { icon: TrendingUp, label: 'Clone Tree™', color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' },
                { icon: Shirt, label: 'Wardrobe AI™', color: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300' },
                { icon: Zap, label: 'PARA™', color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300' },
                { icon: Award, label: 'LOOP™ Memory', color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300' }
              ].map((badge, idx) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={badge.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`${badge.color} px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2`}
                  >
                    <Icon className="w-4 h-4" />
                    {badge.label}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Seasonal Themes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SEASONAL_THEMES.map((theme, index) => {
              const Icon = theme.icon;
              return (
                <motion.button
                  key={theme.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleThemeSelect(theme)}
                  className="group relative overflow-hidden rounded-apple-3xl p-8 text-left tesla-transition hover:scale-105 hover:shadow-2xl"
                >
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 ${theme.gradient} opacity-90 group-hover:opacity-100 transition-opacity`} />

                  {/* Content */}
                  <div className="relative z-10 text-white">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-5xl mb-2">{theme.emoji}</div>
                      <Icon className="w-8 h-8 opacity-80" />
                    </div>

                    <h3 className="text-2xl font-bold mb-2">{theme.name}</h3>
                    <p className="text-white/90 text-sm mb-4">{theme.description}</p>

                    <div className="flex items-center gap-2 text-xs text-white/80">
                      <Globe className="w-3 h-3" />
                      <span>{theme.cultural_significance}</span>
                    </div>

                    {/* Active Duration */}
                    <div className="mt-4 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs inline-block">
                      Active for {theme.activation_end}
                    </div>

                    {/* Hover Arrow */}
                    <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 tesla-transition">
                      <ChevronRight className="w-8 h-8" />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* TrendMap Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-12 premium-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Global Trends Live</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Lagos 🇳🇬', 'Tokyo 🇯🇵', 'Paris 🇫🇷', 'New York 🇺🇸'].map((city, idx) => (
                <div key={city} className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-apple-xl">
                  <div className="text-3xl mb-2">🔥</div>
                  <div className="font-bold text-gray-900 dark:text-white">{city}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Trending Now</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Continue to personalization and product browsing steps...
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <SearchHeader onResultClick={() => {}} onPageChange={onPageChange} />
      <div className="max-w-4xl mx-auto px-4 pt-24 pb-32">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {selectedTheme?.emoji} {selectedTheme?.name}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Personalization in progress... (Step {step}/3)
          </p>

          {/* Taste AI Score Display */}
          <div className="inline-block px-6 py-3 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-8">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <span className="font-bold text-purple-900 dark:text-purple-100">
                Taste AI Match: {(tasteAIScore * 100).toFixed(0)}%
              </span>
            </div>
          </div>

          {/* Implementation of Steps 2 & 3 would continue here... */}
          <button
            onClick={() => onPageChange?.('feed')}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-apple-2xl font-bold shadow-tesla hover:shadow-premium tesla-transition hover-scale"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeasonalHubPageEnhanced;
