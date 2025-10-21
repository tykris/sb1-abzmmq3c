import React from 'react';
import { Navigation } from '../components/Navigation';
import { FloatingActionMenu } from '../components/FloatingActionMenu';
import { FestivalFitsEarningsExample } from '../components/FestivalFitsEarningsExample';
import { ArrowLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const FestivalFitsExamplePage: React.FC = () => {
  const { theme } = useAppContext();

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Navigation />

      <div className="pt-16 pb-24 px-4 max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back
        </button>

        <FestivalFitsEarningsExample />
      </div>

      <FloatingActionMenu />
    </div>
  );
};
