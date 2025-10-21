import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { GlobalSearch } from './GlobalSearch';

interface SearchHeaderProps {
  onResultClick?: (result: any) => void;
  onPageChange?: (page: string) => void;
  transparent?: boolean;
}

export const SearchHeader: React.FC<SearchHeaderProps> = ({ onResultClick, onPageChange, transparent = false }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleResultClick = (result: any) => {
    if (onResultClick) {
      onResultClick(result);
    }
    setIsSearchOpen(false);
  };

  return (
    <>
      <div className={`fixed top-0 left-0 right-0 z-40 backdrop-blur-xl shadow-sm ${
        transparent
          ? 'bg-black/40 border-b border-white/10'
          : 'bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800'
      }`}>
        <div className="max-w-2xl mx-auto px-4 py-3">
          <button
            onClick={() => setIsSearchOpen(true)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
              transparent
                ? 'bg-white/10 border border-white/20 hover:border-white/40'
                : 'bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600'
            }`}
          >
            <Search className={`w-5 h-5 transition-colors ${
              transparent
                ? 'text-white/60 group-hover:text-white'
                : 'text-gray-400 group-hover:text-purple-500 dark:group-hover:text-purple-400'
            }`} />
            <span className={`text-left flex-1 ${
              transparent
                ? 'text-white/70'
                : 'text-gray-500 dark:text-gray-400'
            }`}>
              Search features, content, creators...
            </span>
            <kbd className={`hidden sm:inline-block px-2 py-1 text-xs font-semibold rounded ${
              transparent
                ? 'text-white/70 bg-white/10 border border-white/20'
                : 'text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600'
            }`}>
              ⌘K
            </kbd>
          </button>
        </div>
      </div>

      <GlobalSearch
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onResultClick={handleResultClick}
        onPageChange={onPageChange}
      />
    </>
  );
};
