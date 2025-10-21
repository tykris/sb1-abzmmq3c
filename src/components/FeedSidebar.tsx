import React from 'react';
import TrendingCreatorsSidebar from './TrendingCreatorsSidebar';
import LiveConversationsSection from './LiveConversationsSection';
import CoShoppingPrompt from './CoShoppingPrompt';

interface FeedSidebarProps {
  feedId: string;
  className?: string;
}

export const FeedSidebar: React.FC<FeedSidebarProps> = ({ feedId, className = '' }) => {
  return (
    <aside className={`hidden md:block md:w-72 lg:w-80 flex-shrink-0 ${className}`}>
      <div className="sticky top-24 space-y-4">

        {/* Trending Creators */}
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">🌟 Trending Creators</h3>
            <span className="text-xs text-gray-500 dark:text-gray-400">Top 3</span>
          </div>
          <TrendingCreatorsSidebar feedId={feedId} compact={false} />
        </div>

        {/* Live Conversations */}
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">💬 Live Conversations</h3>
            <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              Active
            </div>
          </div>
          <LiveConversationsSection feedId={feedId} compact={false} />
        </div>

        {/* Co-Shopping Prompt */}
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">🛒 Shop Together</h3>
            <span className="text-xs text-gray-500 dark:text-gray-400">New</span>
          </div>
          <CoShoppingPrompt feedId={feedId} />
        </div>

      </div>
    </aside>
  );
};

export default FeedSidebar;
