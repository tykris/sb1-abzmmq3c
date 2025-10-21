import React, { useState } from 'react';
import { Home, Search, Plus, Sparkles, User, Brain, Grid2x2 as Grid, Sun, Moon, SunMoon, Layers, Zap, Wallet } from 'lucide-react';
import MainMenuPage from '../pages/MainMenuPage';
import { useTheme } from '../context/ThemeContext';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string, feedCategory?: string) => void;
  className?: string;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentPage,
  onPageChange,
  className = ''
}) => {
  const [showMainMenu, setShowMainMenu] = useState(false);
  const { theme, effectiveTheme, toggleTheme } = useTheme();

  const getThemeIcon = () => {
    if (theme === 'light') return Sun;
    if (theme === 'dark') return Moon;
    return SunMoon; // Auto mode
  };

  const ThemeIcon = getThemeIcon();

  const navItems = [
    { id: 'feed', label: 'Home', icon: Home },
    { id: 'discover', label: 'Discover', icon: Search },
    { id: 'feed-plus', label: 'Feed+', icon: Zap },
    { id: 'feeds', label: 'Feeds', icon: Layers },
    { id: 'menu', label: 'Menu', icon: Grid, isMenu: true },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <>
      {/* Main Menu Modal */}
      {showMainMenu && (
        <div className="fixed inset-0 z-[100] bg-black bg-opacity-50 backdrop-blur-sm animate-fade-in">
          <div className="absolute inset-0 overflow-y-auto">
            <MainMenuPage onPageChange={(page) => {
              setShowMainMenu(false);
              onPageChange(page);
            }} />
          </div>
          <button
            onClick={() => setShowMainMenu(false)}
            className="fixed top-4 right-4 z-[101] w-12 h-12 rounded-full bg-white bg-opacity-10 backdrop-blur-xl border border-white border-opacity-20 flex items-center justify-center text-white hover:bg-opacity-20 transition-all"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      <nav className={`fixed bottom-0 left-0 right-0 z-50 glass-nav border-t border-gray-100 dark:border-gray-800 shadow-floating ${className}`}>
      <div className="flex justify-between items-end h-28 px-4 max-w-2xl mx-auto pb-2">
        {/* Theme Toggle - Left Side */}
        <button
          onClick={toggleTheme}
          className="flex flex-col items-center justify-end space-y-1 tesla-transition touch-target relative apple-hover group h-full"
          title={`Theme: ${theme === 'auto' ? 'Auto (follows system)' : theme}`}
        >
          <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-gray-200 dark:group-hover:bg-gray-700 tesla-transition">
            <ThemeIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </div>
          <span className="text-[10px] font-bold text-gray-600 dark:text-gray-300">
            {theme === 'auto' ? 'Auto' : theme === 'light' ? 'Light' : 'Dark'}
          </span>
        </button>

        {/* Navigation Items - Center */}
        <div className="flex justify-around items-end flex-1 px-1 gap-0.5 h-full pb-0">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.isMenu) {
                  setShowMainMenu(true);
                } else {
                  onPageChange(item.id);
                }
              }}
              className={`flex flex-col items-center justify-end space-y-1 tesla-transition touch-target relative apple-hover min-w-0 h-full ${
                item.isMenu
                  ? 'relative'
                  : isActive
                    ? 'text-gray-900 dark:text-white scale-105 premium-float'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {item.isMenu ? (
                <>
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-900 via-gray-800 to-black dark:from-gray-700 dark:via-gray-600 dark:to-gray-800 rounded-2xl flex items-center justify-center shadow-premium hover:shadow-tesla tesla-transition apple-hover">
                    <IconComponent className="w-6 h-6 text-white drop-shadow-lg" />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl opacity-0 hover:opacity-100 tesla-transition"></div>
                  </div>
                  <span className="text-[10px] font-bold text-gray-600 dark:text-gray-300">
                    {item.label}
                  </span>
                </>
              ) : (
                <>
                  <div className="w-12 h-12 flex items-center justify-center">
                    <IconComponent className={`w-6 h-6 tesla-transition drop-shadow-sm ${
                      isActive ? 'scale-110 text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'
                    }`} />
                  </div>
                  <span className={`text-[10px] font-bold tesla-transition truncate max-w-[60px] ${
                    isActive ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-300'
                  }`}>
                    {item.label}
                  </span>
                  {isActive && (
                    <div className="w-1.5 h-1.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full absolute -bottom-1 apple-pulse shadow-floating" />
                  )}
                </>
              )}
            </button>
          );
        })}
        </div>

        {/* Wallet - Right Side */}
        <button
          onClick={() => onPageChange('wallet')}
          className="flex flex-col items-center justify-end space-y-1 tesla-transition touch-target relative apple-hover group h-full"
        >
          <div className={`w-12 h-12 rounded-full flex items-center justify-center group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/30 tesla-transition ${
            currentPage === 'wallet' ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-gray-100 dark:bg-gray-800'
          }`}>
            <Wallet className={`w-5 h-5 tesla-transition ${
              currentPage === 'wallet' ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-700 dark:text-gray-300'
            }`} />
          </div>
          <span className={`text-[10px] font-bold tesla-transition ${
            currentPage === 'wallet' ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-600 dark:text-gray-300'
          }`}>
            Wallet
          </span>
        </button>
      </div>
    </nav>
    </>
  );
};