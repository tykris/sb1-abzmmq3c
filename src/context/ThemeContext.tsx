import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

type Theme = 'light' | 'dark' | 'auto';

interface ThemeContextType {
  theme: Theme;
  effectiveTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>('light');
  const [effectiveTheme, setEffectiveTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    loadTheme();

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (theme === 'auto') {
        updateEffectiveTheme('auto');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    updateEffectiveTheme(theme);
    saveTheme(theme);
  }, [theme]);

  const loadTheme = async () => {
    try {
      // Try to load from Supabase if user is authenticated
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        const { data } = await supabase
          .from('user_preferences')
          .select('theme')
          .eq('user_id', user.id)
          .maybeSingle();

        if (data?.theme) {
          setThemeState(data.theme as Theme);
          return;
        }
      }

      // Fallback to localStorage
      const saved = localStorage.getItem('posey-theme') as Theme;
      if (saved && ['light', 'dark', 'auto'].includes(saved)) {
        setThemeState(saved);
      }
    } catch (error) {
      console.error('Error loading theme:', error);
      // Use localStorage fallback
      const saved = localStorage.getItem('posey-theme') as Theme;
      if (saved) setThemeState(saved);
    }
  };

  const saveTheme = async (newTheme: Theme) => {
    try {
      // Save to localStorage immediately
      localStorage.setItem('posey-theme', newTheme);

      // Save to Supabase if user is authenticated
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        await supabase
          .from('user_preferences')
          .upsert({
            user_id: user.id,
            theme: newTheme,
            updated_at: new Date().toISOString()
          }, {
            onConflict: 'user_id'
          });
      }
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  const updateEffectiveTheme = (themeValue: Theme) => {
    let effective: 'light' | 'dark' = 'light';

    if (themeValue === 'auto') {
      const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
      effective = isDarkMode ? 'dark' : 'light';
    } else {
      effective = themeValue;
    }

    setEffectiveTheme(effective);

    // Update document class for CSS
    if (effective === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    const next: Theme = theme === 'light' ? 'dark' : theme === 'dark' ? 'auto' : 'light';
    setTheme(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, effectiveTheme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
