import { useState, useCallback, useEffect } from 'react';
import { TasteEvolution, DailyQuiz, RatingItem, StyleDeck, TasteInsight, CultureTokenActivity } from '../types/tasteLab';
import { useAppContext } from '../context/AppContext';
import { useInteractionTracker } from './useInteractionTracker';

interface UseTasteLabReturn {
  tasteEvolution: TasteEvolution[];
  dailyQuiz: DailyQuiz | null;
  weeklyQuiz: DailyQuiz | null;
  ratingItems: RatingItem[];
  styleDecks: StyleDeck[];
  tasteInsights: TasteInsight[];
  tokenActivity: CultureTokenActivity[];
  isLoading: boolean;
  
  // Actions
  completeDailyQuiz: (quizId: string, responses: any[]) => Promise<void>;
  rateItem: (itemId: string, rating: number) => Promise<void>;
  createStyleDeck: (deck: Omit<StyleDeck, 'id' | 'createdAt' | 'updatedAt' | 'likes' | 'saves'>) => Promise<void>;
  updateStyleDeck: (deckId: string, updates: Partial<StyleDeck>) => Promise<void>;
  deleteStyleDeck: (deckId: string) => Promise<void>;
  generateTasteInsights: () => Promise<void>;
  exportTasteProfile: () => Promise<string>;
}

export const useTasteLab = (): UseTasteLabReturn => {
  const [tasteEvolution, setTasteEvolution] = useState<TasteEvolution[]>([]);
  const [dailyQuiz, setDailyQuiz] = useState<DailyQuiz | null>(null);
  const [weeklyQuiz, setWeeklyQuiz] = useState<DailyQuiz | null>(null);
  const [ratingItems, setRatingItems] = useState<RatingItem[]>([]);
  const [styleDecks, setStyleDecks] = useState<StyleDeck[]>([]);
  const [tasteInsights, setTasteInsights] = useState<TasteInsight[]>([]);
  const [tokenActivity, setTokenActivity] = useState<CultureTokenActivity[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const { state, addCultureTokens } = useAppContext();
  const { trackInteraction } = useInteractionTracker();

  // Load data on mount
  useEffect(() => {
    loadTasteLabData();
  }, []);

  const loadTasteLabData = async () => {
    setIsLoading(true);
    try {
      // Load from localStorage for demo - in production this would be from your backend
      const savedEvolution = localStorage.getItem('taste_evolution');
      const savedDecks = localStorage.getItem('style_decks');
      const savedInsights = localStorage.getItem('taste_insights');
      const savedActivity = localStorage.getItem('token_activity');

      if (savedEvolution) setTasteEvolution(JSON.parse(savedEvolution));
      if (savedDecks) setStyleDecks(JSON.parse(savedDecks));
      if (savedInsights) {
        const parsedInsights = JSON.parse(savedInsights);
        // Convert createdAt strings back to Date objects
        const insightsWithDates = parsedInsights.map((insight: any) => ({
          ...insight,
          createdAt: new Date(insight.createdAt)
        }));
        setTasteInsights(insightsWithDates);
      }
      if (savedActivity) setTokenActivity(JSON.parse(savedActivity));

      // Generate daily quiz
      await generateDailyQuiz();
      
      // Generate rating items
      generateRatingItems();
      
      // Generate initial insights if none exist
      if (!savedInsights) {
        await generateTasteInsights();
      }
    } catch (error) {
      console.error('Failed to load taste lab data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateDailyQuiz = async () => {
    const today = new Date().toDateString();
    const existingQuiz = localStorage.getItem(`daily_quiz_${today}`);
    
    if (existingQuiz) {
      setDailyQuiz(JSON.parse(existingQuiz));
      return;
    }

    // Generate new daily quiz
    const quiz: DailyQuiz = {
      id: `daily_${Date.now()}`,
      date: new Date(),
      type: 'daily',
      completed: false,
      reward: 10,
      theme: getDailyTheme(),
      questions: generateDailyQuestions()
    };

    setDailyQuiz(quiz);
    try {
      localStorage.setItem(`daily_quiz_${today}`, JSON.stringify(quiz));
    } catch (error) {
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        console.warn('localStorage quota exceeded, daily quiz will not be persisted');
        // Clear older daily quizzes to free up space
        const keys = Object.keys(localStorage);
        const dailyQuizKeys = keys.filter(key => key.startsWith('daily_quiz_')).sort();
        // Remove oldest daily quiz entries (keep only last 7 days)
        if (dailyQuizKeys.length > 7) {
          for (let i = 0; i < dailyQuizKeys.length - 7; i++) {
            localStorage.removeItem(dailyQuizKeys[i]);
          }
          // Try saving again after cleanup
          try {
            localStorage.setItem(`daily_quiz_${today}`, JSON.stringify(quiz));
          } catch (retryError) {
            console.warn('Still unable to save daily quiz after cleanup');
          }
        }
      } else {
        console.error('Error saving daily quiz:', error);
      }
    }
  };

  const getDailyTheme = (): string => {
    const themes = [
      'Color Psychology',
      'Cultural Fusion',
      'Seasonal Trends',
      'Mood Expression',
      'Luxury vs. Minimalism',
      'Street Style Evolution',
      'Sustainable Fashion'
    ];
    return themes[Math.floor(Math.random() * themes.length)];
  };

  const generateDailyQuestions = () => {
    // Simplified daily questions - in production these would be more sophisticated
    return [
      {
        id: 'daily_1',
        type: 'single-choice' as const,
        category: 'mood' as const,
        question: 'How are you feeling about your style today?',
        options: [
          { id: 'confident', text: 'Confident & Bold', value: 'confident' },
          { id: 'creative', text: 'Creative & Experimental', value: 'creative' },
          { id: 'minimal', text: 'Minimal & Clean', value: 'minimal' },
          { id: 'romantic', text: 'Soft & Romantic', value: 'romantic' }
        ],
        required: true
      },
      {
        id: 'daily_2',
        type: 'scale' as const,
        category: 'vibe' as const,
        question: 'Rate your energy level today',
        scaleMin: 1,
        scaleMax: 10,
        scaleLabels: ['Calm & Peaceful', 'Energetic & Dynamic'],
        required: true
      }
    ];
  };

  const generateRatingItems = () => {
    const items: RatingItem[] = [
      {
        id: 'visual_1',
        type: 'visual',
        content: {
          title: 'Milan Street Style',
          description: 'Minimalist luxury aesthetic',
          imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
          metadata: { style: 'minimalist', location: 'milan' }
        }
      },
      {
        id: 'color_1',
        type: 'color',
        content: {
          title: 'Digital Lavender',
          description: 'Trending color of the season',
          imageUrl: 'https://images.pexels.com/photos/4210782/pexels-photo-4210782.jpeg',
          metadata: { color: 'lavender', trend: 'rising' }
        }
      },
      {
        id: 'vibe_1',
        type: 'vibe',
        content: {
          title: 'Tokyo Rooftop Dinner',
          description: 'Intimate cultural moment',
          imageUrl: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
          metadata: { mood: 'intimate', location: 'tokyo' }
        }
      }
    ];
    setRatingItems(items);
  };

  const completeDailyQuiz = useCallback(async (quizId: string, responses: any[]) => {
    if (!dailyQuiz || dailyQuiz.id !== quizId) return;

    const updatedQuiz = { ...dailyQuiz, completed: true };
    setDailyQuiz(updatedQuiz);

    // Save completion
    const today = new Date().toDateString();
    localStorage.setItem(`daily_quiz_${today}`, JSON.stringify(updatedQuiz));

    // Award tokens
    addCultureTokens(dailyQuiz.reward);

    // Track activity
    const activity: CultureTokenActivity = {
      id: `activity_${Date.now()}`,
      userId: state.user?.id || '',
      activity: 'Daily Quiz Completed',
      tokensEarned: dailyQuiz.reward,
      timestamp: new Date(),
      details: { quizTheme: dailyQuiz.theme }
    };

    const updatedActivity = [...tokenActivity, activity];
    setTokenActivity(updatedActivity);
    localStorage.setItem('token_activity', JSON.stringify(updatedActivity));

    // Track interaction
    trackInteraction('daily_quiz', 'folder', 'rate', {
      quizTheme: dailyQuiz.theme,
      tokensEarned: dailyQuiz.reward
    });
  }, [dailyQuiz, addCultureTokens, state.user, tokenActivity, trackInteraction]);

  const rateItem = useCallback(async (itemId: string, rating: number) => {
    const updatedItems = ratingItems.map(item => 
      item.id === itemId ? { ...item, userRating: rating } : item
    );
    setRatingItems(updatedItems);

    // Award tokens for rating
    addCultureTokens(2);

    // Track rating activity
    const activity: CultureTokenActivity = {
      id: `activity_${Date.now()}`,
      userId: state.user?.id || '',
      activity: 'Item Rated',
      tokensEarned: 2,
      timestamp: new Date(),
      details: { itemId, rating }
    };

    const updatedActivity = [...tokenActivity, activity];
    setTokenActivity(updatedActivity);
    localStorage.setItem('token_activity', JSON.stringify(updatedActivity));

    // Track interaction
    trackInteraction(itemId, 'folder', 'rate', { rating });
  }, [ratingItems, addCultureTokens, state.user, tokenActivity, trackInteraction]);

  const createStyleDeck = useCallback(async (deckData: Omit<StyleDeck, 'id' | 'createdAt' | 'updatedAt' | 'likes' | 'saves'>) => {
    const newDeck: StyleDeck = {
      ...deckData,
      id: `deck_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      likes: 0,
      saves: 0
    };

    const updatedDecks = [...styleDecks, newDeck];
    setStyleDecks(updatedDecks);
    localStorage.setItem('style_decks', JSON.stringify(updatedDecks));

    // Award tokens for creation
    addCultureTokens(15);

    // Track activity
    const activity: CultureTokenActivity = {
      id: `activity_${Date.now()}`,
      userId: state.user?.id || '',
      activity: 'Style Deck Created',
      tokensEarned: 15,
      timestamp: new Date(),
      details: { deckName: newDeck.name, theme: newDeck.theme }
    };

    const updatedActivity = [...tokenActivity, activity];
    setTokenActivity(updatedActivity);
    localStorage.setItem('token_activity', JSON.stringify(updatedActivity));

    // Track interaction
    trackInteraction(newDeck.id, 'folder', 'save', {
      deckTheme: newDeck.theme,
      itemCount: newDeck.items.length
    });
  }, [styleDecks, addCultureTokens, state.user, tokenActivity, trackInteraction]);

  const updateStyleDeck = useCallback(async (deckId: string, updates: Partial<StyleDeck>) => {
    const updatedDecks = styleDecks.map(deck => 
      deck.id === deckId ? { ...deck, ...updates, updatedAt: new Date() } : deck
    );
    setStyleDecks(updatedDecks);
    localStorage.setItem('style_decks', JSON.stringify(updatedDecks));
  }, [styleDecks]);

  const deleteStyleDeck = useCallback(async (deckId: string) => {
    const updatedDecks = styleDecks.filter(deck => deck.id !== deckId);
    setStyleDecks(updatedDecks);
    localStorage.setItem('style_decks', JSON.stringify(updatedDecks));

    // Track deletion
    trackInteraction(deckId, 'folder', 'save', { action: 'delete' });
  }, [styleDecks, trackInteraction]);

  const generateTasteInsights = useCallback(async () => {
    // Generate insights based on user's interaction history and taste profile
    const insights: TasteInsight[] = [
      {
        id: 'insight_1',
        type: 'evolution',
        title: 'Your Style is Evolving',
        description: 'You\'ve been gravitating towards more minimalist aesthetics lately, showing a 23% increase in engagement with clean, simple designs.',
        confidence: 0.85,
        data: { trend: 'minimalist', increase: 23 },
        actionable: true,
        actions: ['Explore minimalist brands', 'Curate a minimalist style deck'],
        createdAt: new Date()
      },
      {
        id: 'insight_2',
        type: 'cultural',
        title: 'Cultural Curiosity Rising',
        description: 'Your engagement with Japanese and Scandinavian design elements has increased significantly this month.',
        confidence: 0.78,
        data: { cultures: ['japanese', 'scandinavian'], engagement: 'high' },
        actionable: true,
        actions: ['Discover more Japanese fashion', 'Explore Nordic minimalism'],
        createdAt: new Date()
      },
      {
        id: 'insight_3',
        type: 'seasonal',
        title: 'Seasonal Shift Detected',
        description: 'Your color preferences are shifting towards warmer tones, aligning with seasonal trends.',
        confidence: 0.72,
        data: { colorShift: 'warmer', season: 'current' },
        actionable: false,
        createdAt: new Date()
      }
    ];

    setTasteInsights(insights);
    localStorage.setItem('taste_insights', JSON.stringify(insights));
  }, []);

  const exportTasteProfile = useCallback(async (): Promise<string> => {
    const exportData = {
      userId: state.user?.id,
      exportDate: new Date(),
      tasteProfile: state.user?.tasteProfile,
      tasteEvolution,
      styleDecks,
      tasteInsights,
      interactionSummary: {
        totalInteractions: state.user?.interactionHistory?.length || 0,
        behaviorPatterns: state.user?.behaviorPatterns || [],
        cultureTokens: state.user?.cultureTokens || 0
      }
    };

    // Track export
    trackInteraction('taste_export', 'folder', 'share', {
      exportType: 'full_profile'
    });

    return JSON.stringify(exportData, null, 2);
  }, [state.user, tasteEvolution, styleDecks, tasteInsights, trackInteraction]);

  return {
    tasteEvolution,
    dailyQuiz,
    weeklyQuiz,
    ratingItems,
    styleDecks,
    tasteInsights,
    tokenActivity,
    isLoading,
    completeDailyQuiz,
    rateItem,
    createStyleDeck,
    updateStyleDeck,
    deleteStyleDeck,
    generateTasteInsights,
    exportTasteProfile
  };
};