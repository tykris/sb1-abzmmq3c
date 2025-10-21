import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface QuizAnswer {
  questionId: string;
  answer: any;
  timestamp: number;
}

interface QuizSession {
  id: string;
  userId: string;
  startedAt: string;
  completedAt?: string;
  durationSeconds?: number;
  questionsAnswered: number;
  totalQuestions: number;
}

interface TasteProfile {
  id: string;
  primaryStyle: string;
  secondaryStyles: string[];
  priceRange: { min: number; max: number };
  brands: string[];
  colors: string[];
  occasions: string[];
  confidenceScore: number;
  createdAt: string;
}

interface QuizResult {
  category: string;
  score: number;
  confidence: number;
  insights: string[];
}

export const useTasteQuiz = () => {
  const [currentSession, setCurrentSession] = useState<QuizSession | null>(null);
  const [activeProfile, setActiveProfile] = useState<TasteProfile | null>(null);
  const [profileHistory, setProfileHistory] = useState<TasteProfile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadActiveProfile();
    loadProfileHistory();
  }, []);

  const loadActiveProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('taste_profiles')
        .select('*')
        .eq('user_id', user.id)
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setActiveProfile({
          id: data.id,
          primaryStyle: data.primary_style,
          secondaryStyles: data.secondary_styles || [],
          priceRange: {
            min: data.price_range_min,
            max: data.price_range_max,
          },
          brands: data.preferred_brands || [],
          colors: data.color_palette || [],
          occasions: data.occasions || [],
          confidenceScore: data.confidence_score,
          createdAt: data.created_at,
        });
      }
    } catch (err) {
      console.error('Error loading active profile:', err);
    }
  };

  const loadProfileHistory = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('taste_profiles')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) throw error;

      if (data) {
        setProfileHistory(
          data.map((profile) => ({
            id: profile.id,
            primaryStyle: profile.primary_style,
            secondaryStyles: profile.secondary_styles || [],
            priceRange: {
              min: profile.price_range_min,
              max: profile.price_range_max,
            },
            brands: profile.preferred_brands || [],
            colors: profile.color_palette || [],
            occasions: profile.occasions || [],
            confidenceScore: profile.confidence_score,
            createdAt: profile.created_at,
          }))
        );
      }
    } catch (err) {
      console.error('Error loading profile history:', err);
    }
  };

  const startQuizSession = async (totalQuestions: number): Promise<string | null> => {
    try {
      setIsLoading(true);
      setError(null);

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('taste_quiz_sessions')
        .insert({
          user_id: user.id,
          total_questions: totalQuestions,
          questions_answered: 0,
          raw_answers: {},
        })
        .select()
        .single();

      if (error) throw error;

      setCurrentSession({
        id: data.id,
        userId: data.user_id,
        startedAt: data.started_at,
        questionsAnswered: 0,
        totalQuestions,
      });

      return data.id;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to start quiz session';
      setError(message);
      console.error('Error starting quiz session:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const saveQuizAnswers = async (
    sessionId: string,
    answers: Record<string, any>
  ): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('taste_quiz_sessions')
        .update({
          raw_answers: answers,
          questions_answered: Object.keys(answers).length,
        })
        .eq('id', sessionId);

      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Error saving quiz answers:', err);
      return false;
    }
  };

  const completeQuizSession = async (
    sessionId: string,
    results: QuizResult[],
    profile: Omit<TasteProfile, 'id' | 'createdAt'>
  ): Promise<boolean> => {
    try {
      setIsLoading(true);
      setError(null);

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const startTime = currentSession?.startedAt
        ? new Date(currentSession.startedAt).getTime()
        : Date.now();
      const durationSeconds = Math.floor((Date.now() - startTime) / 1000);

      const { error: sessionError } = await supabase
        .from('taste_quiz_sessions')
        .update({
          completed_at: new Date().toISOString(),
          duration_seconds: durationSeconds,
        })
        .eq('id', sessionId);

      if (sessionError) throw sessionError;

      const resultsToInsert = results.map((result) => ({
        session_id: sessionId,
        user_id: user.id,
        category: result.category,
        score: result.score,
        confidence: result.confidence,
        insights: result.insights,
      }));

      const { error: resultsError } = await supabase
        .from('taste_quiz_results')
        .insert(resultsToInsert);

      if (resultsError) throw resultsError;

      const { data: profileData, error: profileError } = await supabase
        .from('taste_profiles')
        .insert({
          session_id: sessionId,
          user_id: user.id,
          primary_style: profile.primaryStyle,
          secondary_styles: profile.secondaryStyles,
          price_range_min: profile.priceRange.min,
          price_range_max: profile.priceRange.max,
          preferred_brands: profile.brands,
          color_palette: profile.colors,
          occasions: profile.occasions,
          confidence_score: profile.confidenceScore,
          is_active: true,
        })
        .select()
        .single();

      if (profileError) throw profileError;

      await supabase.rpc('calculate_profile_evolution', {
        p_user_id: user.id,
        p_new_profile_id: profileData.id,
      });

      await loadActiveProfile();
      await loadProfileHistory();

      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to complete quiz';
      setError(message);
      console.error('Error completing quiz session:', err);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const getQuizStats = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;

      const { data, error } = await supabase.rpc('get_user_quiz_stats', {
        p_user_id: user.id,
      });

      if (error) throw error;
      return data[0] || null;
    } catch (err) {
      console.error('Error fetching quiz stats:', err);
      return null;
    }
  };

  const getProfileEvolution = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];

      const { data, error } = await supabase
        .from('taste_profile_evolution')
        .select(`
          *,
          previous_profile:taste_profiles!taste_profile_evolution_previous_profile_id_fkey(*),
          current_profile:taste_profiles!taste_profile_evolution_current_profile_id_fkey(*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Error fetching profile evolution:', err);
      return [];
    }
  };

  return {
    currentSession,
    activeProfile,
    profileHistory,
    isLoading,
    error,
    startQuizSession,
    saveQuizAnswers,
    completeQuizSession,
    getQuizStats,
    getProfileEvolution,
    refreshProfile: loadActiveProfile,
  };
};
