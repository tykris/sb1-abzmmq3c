import React, { useState, useRef } from 'react';
import { RefreshCw } from 'lucide-react';

interface PullToRefreshProps {
  onRefresh: () => Promise<void>;
  children: React.ReactNode;
  className?: string;
}

export const PullToRefresh: React.FC<PullToRefreshProps> = ({
  onRefresh,
  children,
  className = ''
}) => {
  const [isPulling, setIsPulling] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const startY = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (containerRef.current?.scrollTop === 0) {
      startY.current = e.touches[0].clientY;
      setIsPulling(true);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isPulling || isRefreshing) return;
    
    const currentY = e.touches[0].clientY;
    const distance = Math.max(0, currentY - startY.current);
    setPullDistance(Math.min(distance, 120));
  };

  const handleTouchEnd = async () => {
    if (!isPulling || isRefreshing) return;
    
    setIsPulling(false);
    
    if (pullDistance > 80) {
      setIsRefreshing(true);
      try {
        await onRefresh();
      } finally {
        setIsRefreshing(false);
      }
    }
    
    setPullDistance(0);
  };

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{
        transform: `translateY(${isPulling ? pullDistance * 0.5 : 0}px)`,
        transition: isPulling ? 'none' : 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
      }}
    >
      {/* Pull to Refresh Indicator */}
      {(isPulling || isRefreshing) && (
        <div className="absolute top-0 left-0 right-0 flex justify-center items-center h-20 bg-gradient-to-b from-white/90 to-transparent backdrop-blur-xl z-10 border-b border-gray-100/50">
          <div className={`flex items-center space-x-3 tesla-transition scale-in ${
            pullDistance > 80 || isRefreshing ? 'text-purple-600' : 'text-gray-400'
          }`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              pullDistance > 80 || isRefreshing ? 'bg-purple-100' : 'bg-gray-100'
            } tesla-transition`}>
              <RefreshCw className={`w-5 h-5 tesla-transition ${
                isRefreshing ? 'animate-spin' : pullDistance > 80 ? 'rotate-180 scale-110' : ''
              }`} />
            </div>
            <div className="text-center">
              <div className={`font-medium tesla-transition ${
                pullDistance > 80 || isRefreshing ? 'text-purple-900' : 'text-gray-600'
              }`}>
                {isRefreshing ? 'Refreshing...' : pullDistance > 80 ? 'Release to refresh' : 'Pull to refresh'}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {isRefreshing ? 'Getting fresh content' : 'Swipe down for new posts'}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {children}
    </div>
  );
};