import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { TasteProfile, QuizResult } from '../types/taste';
import { UserInteraction, TasteSignal, BehaviorPattern } from '../types/interactions';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  coins: number;
  cultureTokens: number;
  tasteProfile?: TasteProfile;
  onboardingCompleted: boolean;
  onboardingProgress: string | null;
  createdAt: Date;
  interactionHistory: UserInteraction[];
  behaviorPatterns: BehaviorPattern[];
  lastActiveAt: Date;
  // FinePOSEY Wallet integration
  walletAddress?: string;
  walletBalance?: {
    USD: number;
    tokens: number;
    pendingPayouts: number;
  };
  // Analytics tracking
  sessionMetrics?: {
    totalImpressions: number;
    hotspotInteractions: number;
    cloneAttempts: number;
    conversionRate: number;
  };
  monetizationConsent?: {
    monetizeGraph: boolean;
    externalPartnerships: boolean;
    precisionAdvertising: boolean;
  };
}

interface AppState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  theme: 'light' | 'dark';
  tasteSignals: TasteSignal[];
  interactionQueue: UserInteraction[];
}

type AppAction = 
  | { type: 'SET_USER'; payload: User }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_THEME'; payload: 'light' | 'dark' }
  | { type: 'COMPLETE_TASTE_QUIZ'; payload: QuizResult }
  | { type: 'ADD_CULTURE_TOKENS'; payload: number }
  | { type: 'ADD_COINS'; payload: number }
  | { type: 'COMPLETE_ONBOARDING' }
  | { type: 'SET_ONBOARDING_PROGRESS'; payload: string | null }
  | { type: 'ADD_INTERACTION'; payload: UserInteraction }
  | { type: 'PROCESS_TASTE_SIGNALS'; payload: TasteSignal[] }
  | { type: 'UPDATE_BEHAVIOR_PATTERNS'; payload: BehaviorPattern[] }
  | { type: 'UPDATE_LAST_ACTIVE' };

const initialState: AppState = {
  user: {
    id: 'demo-user',
    name: 'Demo User',
    email: 'demo@fineposey.com',
    coins: 100,
    cultureTokens: 50,
    onboardingCompleted: false,
    onboardingProgress: null,
    createdAt: new Date(),
    interactionHistory: [],
    behaviorPatterns: [],
    lastActiveAt: new Date(),
    walletAddress: 'fp_demo_wallet_' + Math.random().toString(36).substr(2, 9),
    walletBalance: {
      USD: 2450,
      tokens: 50,
      pendingPayouts: 125
    },
    sessionMetrics: {
      totalImpressions: 0,
      hotspotInteractions: 0,
      cloneAttempts: 0,
      conversionRate: 0
    },
    monetizationConsent: {
      monetizeGraph: false,
      externalPartnerships: false,
      precisionAdvertising: false
    }
  },
  isLoading: false,
  error: null,
  theme: 'light',
  tasteSignals: [],
  interactionQueue: []
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'UPDATE_USER':
      return { 
        ...state, 
        user: state.user ? { ...state.user, ...action.payload } : null 
      };
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    
    case 'COMPLETE_TASTE_QUIZ':
      if (!state.user) return state;
      
      const newTasteProfile: TasteProfile = {
        id: `taste-${state.user.id}-${Date.now()}`,
        userId: state.user.id,
        ...action.payload.tasteProfile,
        createdAt: new Date(),
        updatedAt: new Date(),
        evolutionScore: 1
      } as TasteProfile;

      return {
        ...state,
        user: {
          ...state.user,
          tasteProfile: newTasteProfile,
          cultureTokens: state.user.cultureTokens + 25, // Reward for completing quiz
          monetizationConsent: action.payload.monetizationConsent || state.user.monetizationConsent
        }
      };
    
    case 'ADD_CULTURE_TOKENS':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          cultureTokens: state.user.cultureTokens + action.payload
        }
      };
    
    case 'ADD_COINS':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          coins: state.user.coins + action.payload
        }
      };
    
    case 'ADD_INTERACTION':
      if (!state.user) return state;
      
      return {
        ...state,
        user: {
          ...state.user,
          interactionHistory: [...state.user.interactionHistory, action.payload],
          lastActiveAt: new Date()
        },
        interactionQueue: [...state.interactionQueue, action.payload]
      };
    
    case 'PROCESS_TASTE_SIGNALS':
      return {
        ...state,
        tasteSignals: [...state.tasteSignals, ...action.payload],
        interactionQueue: [] // Clear queue after processing
      };
    
    case 'UPDATE_BEHAVIOR_PATTERNS':
      if (!state.user) return state;
      
      return {
        ...state,
        user: {
          ...state.user,
          behaviorPatterns: action.payload
        }
      };
    
    case 'UPDATE_LAST_ACTIVE':
      if (!state.user) return state;
      
      return {
        ...state,
        user: {
          ...state.user,
          lastActiveAt: new Date()
        }
      };
    
    case 'COMPLETE_ONBOARDING':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          onboardingCompleted: true,
          onboardingProgress: 'completed'
        }
      };
    
    case 'SET_ONBOARDING_PROGRESS':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          onboardingProgress: action.payload
        }
      };
    
    default:
      return state;
  }
};

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  // Helper functions
  completeTasteQuiz: (result: QuizResult) => void;
  addCultureTokens: (amount: number) => void;
  addCoins: (amount: number) => void;
  completeOnboarding: () => void;
  updateUser: (updates: Partial<User>) => void;
  addInteraction: (interaction: UserInteraction) => void;
  processTasteSignals: (signals: TasteSignal[]) => void;
  updateBehaviorPatterns: (patterns: BehaviorPattern[]) => void;
  updateLastActive: () => void;
  setOnboardingProgress: (step: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const completeTasteQuiz = (result: QuizResult) => {
    dispatch({ type: 'COMPLETE_TASTE_QUIZ', payload: result });
  };

  const addCultureTokens = (amount: number) => {
    dispatch({ type: 'ADD_CULTURE_TOKENS', payload: amount });
  };

  const addCoins = (amount: number) => {
    dispatch({ type: 'ADD_COINS', payload: amount });
  };

  const completeOnboarding = () => {
    dispatch({ type: 'COMPLETE_ONBOARDING' });
  };

  const updateUser = (updates: Partial<User>) => {
    dispatch({ type: 'UPDATE_USER', payload: updates });
  };

  const addInteraction = (interaction: UserInteraction) => {
    dispatch({ type: 'ADD_INTERACTION', payload: interaction });
  };

  const processTasteSignals = (signals: TasteSignal[]) => {
    dispatch({ type: 'PROCESS_TASTE_SIGNALS', payload: signals });
  };

  const updateBehaviorPatterns = (patterns: BehaviorPattern[]) => {
    dispatch({ type: 'UPDATE_BEHAVIOR_PATTERNS', payload: patterns });
  };

  const updateLastActive = () => {
    dispatch({ type: 'UPDATE_LAST_ACTIVE' });
  };

  const setOnboardingProgress = (step: string | null) => {
    dispatch({ type: 'SET_ONBOARDING_PROGRESS', payload: step });
  };

  const value: AppContextType = {
    state,
    dispatch,
    completeTasteQuiz,
    addCultureTokens,
    addCoins,
    completeOnboarding,
    updateUser,
    addInteraction,
    processTasteSignals,
    updateBehaviorPatterns,
    updateLastActive,
    setOnboardingProgress
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};