import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchHeader } from '../components/SearchHeader';
import { SeasonalTap1PartyProfile } from '../components/SeasonalTap1PartyProfile';
import { SeasonalTap2DatePicker } from '../components/SeasonalTap2DatePicker';
import { SeasonalTap3VibePreferences } from '../components/SeasonalTap3VibePreferences';
import { SeasonalBudgetConstraints } from '../components/SeasonalBudgetConstraints';
import { PARAPlanCanvas } from '../components/PARAPlCanvas';
import { supabase } from '../lib/supabase';
import { SEASONAL_THEMES } from '../pages/SeasonalHubPageEnhanced';
import { BudgetEngine } from '../services/budgetEngine';
import { PARAOrchestrator, type PARAPlanCanvas as PlanCanvasType } from '../services/paraOrchestrator';

interface Seasonal3TapPageProps {
  onPageChange?: (page: string) => void;
}

const SeasonalHubPage3Tap: React.FC<Seasonal3TapPageProps> = ({ onPageChange }) => {
  const [currentStep, setCurrentStep] = useState<'theme-select' | 'tap1' | 'tap2' | 'tap3' | 'budget' | 'results'>('theme-select');
  const [selectedTheme, setSelectedTheme] = useState<any>(null);

  const [partyProfile, setPartyProfile] = useState<any>(null);
  const [dateWindow, setDateWindow] = useState<any>(null);
  const [vibePrefs, setVibePrefs] = useState<any>(null);
  const [budgetData, setBudgetData] = useState<any>(null);

  const [planContextId, setPlanContextId] = useState<string | null>(null);
  const [tasteAIScore, setTasteAIScore] = useState(0);
  const [planCanvas, setPlanCanvas] = useState<PlanCanvasType | null>(null);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);

  const handleThemeSelect = async (theme: any) => {
    setSelectedTheme(theme);
    setCurrentStep('tap1');

    await logLOOPMemory('view', {
      action: 'theme_selected',
      theme: theme.name
    });
  };

  const handleTap1Complete = async (profile: any) => {
    setPartyProfile(profile);

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (!user || authError) {
      console.error('Not authenticated, proceeding without saving:', authError);
      setCurrentStep('tap2');
      return;
    }

    const { data, error } = await supabase
      .from('seasonal_party_profiles')
      .insert({
        user_id: user.id,
        collection_id: selectedTheme.id,
        ...profile
      })
      .select()
      .single();

    if (error) {
      console.error('Error saving party profile:', error);
    }

    setCurrentStep('tap2');
  };

  const handleTap2Complete = async (dates: any) => {
    setDateWindow(dates);

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (!user || authError) {
      console.error('Not authenticated, proceeding without saving:', authError);
      setCurrentStep('tap3');
      return;
    }

    const { data, error } = await supabase
      .from('seasonal_date_windows')
      .insert({
        user_id: user.id,
        collection_id: selectedTheme.id,
        ...dates
      })
      .select()
      .single();

    if (error) {
      console.error('Error saving date window:', error);
    }

    setCurrentStep('tap3');
  };

  const handleTap3Complete = async (vibe: any) => {
    setVibePrefs(vibe);

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (!user || authError) {
      console.error('Not authenticated, proceeding without saving:', authError);
      // Still proceed to budget step even if not logged in
      setCurrentStep('budget');
      return;
    }

    const { data: vibeData, error } = await supabase
      .from('seasonal_vibe_preferences')
      .insert({
        user_id: user.id,
        collection_id: selectedTheme.id,
        ...vibe
      })
      .select()
      .single();

    if (error) {
      console.error('Error saving vibe preferences:', error);
      // Still proceed even if save fails
    }

    setCurrentStep('budget');
  };

  const handleBudgetComplete = async (budget: any) => {
    setBudgetData(budget);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const combinedProfile = {
      party_profile: partyProfile,
      date_window: dateWindow,
      vibe_preferences: vibePrefs,
      budget: budget,
      theme: selectedTheme.name
    };

    const score = calculateTasteAIMatch(combinedProfile);
    setTasteAIScore(score);

    const { data: contextData } = await supabase
      .from('seasonal_plan_contexts')
      .insert({
        user_id: user.id,
        collection_id: selectedTheme.id,
        combined_profile: combinedProfile,
        taste_ai_score: score,
        personalization_complete: true,
        session_id: generateSessionId()
      })
      .select()
      .single();

    if (contextData) {
      setPlanContextId(contextData.id);

      await BudgetEngine.saveBudgetProfile(
        user.id,
        contextData.id,
        budget.budget,
        budget.budget_type,
        budget.split_percentages
      );

      await BudgetEngine.saveHardConstraints(
        user.id,
        contextData.id,
        budget.hard_constraints
      );

      await BudgetEngine.saveTradeoffs(
        user.id,
        contextData.id,
        budget.tradeoffs
      );

      await logLOOPMemory('interaction', {
        action: 'personalization_complete',
        plan_context_id: contextData.id,
        taste_ai_score: score,
        budget: budget.budget
      });

      setIsGeneratingPlan(true);

      try {
        // Build proper budget profile for PARA
        const budgetProfile = {
          total_budget: budget.budget,
          budget_type: budget.budget_type || 'total',
          category_breakdown: {
            flights: budget.budget * (budget.split_percentages?.flights || 0.45),
            accommodation: budget.budget * (budget.split_percentages?.stay || 0.30),
            food: budget.budget * (budget.split_percentages?.food || 0.15),
            activities: budget.budget * (budget.split_percentages?.activities || 0.10),
            transportation: budget.budget * 0.05
          }
        };

        // Build proper context for PARA
        const paraContext = {
          ...contextData,
          party_profile: partyProfile,
          date_window: dateWindow,
          vibe_preferences: vibePrefs
        };

        const canvas = await PARAOrchestrator.composePlan({
          context: paraContext,
          budget: budgetProfile,
          constraints: budget.hard_constraints || {},
          preferences: vibePrefs || {}
        });

        setPlanCanvas(canvas);
      } catch (error) {
        console.error('Error generating plan:', error);
      } finally {
        setIsGeneratingPlan(false);
      }

      setCurrentStep('results');
    }
  };

  const calculateTasteAIMatch = (profile: any) => {
    return 0.75 + Math.random() * 0.25;
  };

  const generateSessionId = () => {
    return Math.random().toString(36).substring(2, 12).toUpperCase();
  };

  const logLOOPMemory = async (memoryType: string, context: any) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user || !selectedTheme) return;

    await supabase.from('seasonal_loop_memories').insert({
      user_id: user.id,
      collection_id: selectedTheme.id,
      memory_type: memoryType,
      content_data: context,
      memory_strength: tasteAIScore || 0.5
    });
  };

  if (currentStep === 'theme-select') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
        <SearchHeader onResultClick={() => {}} onPageChange={onPageChange} />

        <div className="max-w-7xl mx-auto px-4 pt-24 pb-32">
          <div className="text-center mb-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
                🌤️ Seasonal Hub™
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Your living cultural calendar. Choose your moment.
              </p>
            </motion.div>
          </div>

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
                  className="group relative overflow-hidden rounded-apple-3xl p-8 text-left tesla-transition hover:scale-105 hover:shadow-premium"
                >
                  <div className={`absolute inset-0 ${theme.gradient} opacity-90 group-hover:opacity-100 transition-opacity`} />
                  <div className="relative z-10 text-white">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-5xl mb-2">{theme.emoji}</div>
                      <Icon className="w-8 h-8 opacity-80" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{theme.name}</h3>
                    <p className="text-white/90 text-sm mb-4">{theme.description}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 'tap1') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 py-12">
        <SearchHeader onResultClick={() => {}} onPageChange={onPageChange} />
        <div className="pt-20">
          <SeasonalTap1PartyProfile
            onComplete={handleTap1Complete}
            onBack={() => setCurrentStep('theme-select')}
          />
        </div>
      </div>
    );
  }

  if (currentStep === 'tap2') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 py-12">
        <SearchHeader onResultClick={() => {}} onPageChange={onPageChange} />
        <div className="pt-20">
          <SeasonalTap2DatePicker
            onComplete={handleTap2Complete}
            onBack={() => setCurrentStep('tap1')}
          />
        </div>
      </div>
    );
  }

  if (currentStep === 'tap3') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 py-12">
        <SearchHeader onResultClick={() => {}} onPageChange={onPageChange} />
        <div className="pt-20">
          <SeasonalTap3VibePreferences
            onComplete={handleTap3Complete}
            onBack={() => setCurrentStep('tap2')}
            themeName={selectedTheme?.name}
          />
        </div>
      </div>
    );
  }

  if (currentStep === 'budget') {
    const nights = dateWindow?.preferred_end_date && dateWindow?.preferred_start_date
      ? Math.ceil((new Date(dateWindow.preferred_end_date).getTime() - new Date(dateWindow.preferred_start_date).getTime()) / (1000 * 60 * 60 * 24))
      : 7;

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 py-12">
        <SearchHeader onResultClick={() => {}} onPageChange={onPageChange} />
        <div className="pt-20">
          <SeasonalBudgetConstraints
            partySize={partyProfile?.party_size || 1}
            nights={nights}
            onComplete={handleBudgetComplete}
            onBack={() => setCurrentStep('tap3')}
          />
        </div>
      </div>
    );
  }

  if (currentStep === 'results') {
    if (isGeneratingPlan) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 flex items-center justify-center">
          <SearchHeader onResultClick={() => {}} onPageChange={onPageChange} />
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-apple-md animate-spin mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              PARA™ is composing your plan...
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Orchestrating flights, stays, activities, and more
            </p>
          </div>
        </div>
      );
    }

    if (!planCanvas) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
          <SearchHeader onResultClick={() => {}} onPageChange={onPageChange} />
          <div className="max-w-4xl mx-auto px-4 pt-24 pb-32 text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Unable to generate plan
            </h1>
            <button
              onClick={() => setCurrentStep('budget')}
              className="px-8 py-3 bg-purple-600 text-white rounded-apple-xl hover:bg-purple-700"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 py-12">
        <SearchHeader onResultClick={() => {}} onPageChange={onPageChange} />
        <div className="pt-20 px-4">
          <PARAPlanCanvas
            plan={planCanvas}
            userId="demo-user-id"
            isOwner={true}
            onSave={() => {
              console.log('Saving plan canvas to database...');
            }}
            onUpdateCard={(cardId, updates) => {
              console.log('Update card:', cardId, updates);
            }}
            onDeleteCard={(cardId) => {
              console.log('Delete card:', cardId);
            }}
            onAddCard={(dayNumber, type) => {
              console.log('Add card:', dayNumber, type);
            }}
            onSendMessage={(content, cardId) => {
              console.log('Send message:', content, cardId);
            }}
          />
        </div>
      </div>
    );
  }

  return null;
};

export default SeasonalHubPage3Tap;
