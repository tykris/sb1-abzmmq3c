import React, { useState, useRef, useEffect } from 'react';
import { Heart, Bookmark, Share2, MoreHorizontal, Repeat } from 'lucide-react';

interface SwipeableCardProps {
  children: React.ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onDoubleTap?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export const SwipeableCard: React.FC<SwipeableCardProps> = ({
  children,
  onSwipeLeft,
  onSwipeRight,
  onDoubleTap,
  className = '',
  style
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [lastTap, setLastTap] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const startTime = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    startX.current = e.touches[0].clientX;
    startTime.current = Date.now();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const offset = currentX - startX.current;
    setDragOffset(offset);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    
    // Add haptic feedback for successful swipes
    if (Math.abs(dragOffset) > 100 && navigator.vibrate) {
      navigator.vibrate(30);
    }
    
    const swipeTime = Date.now() - startTime.current;
    const isQuickSwipe = swipeTime < 300;
    
    if (Math.abs(dragOffset) > 100) {
      if (dragOffset > 0 && onSwipeRight) {
        onSwipeRight();
      } else if (dragOffset < 0 && onSwipeLeft) {
        onSwipeLeft();
      }
    }
    
    setDragOffset(0);
  };

  const handleClick = () => {
    const now = Date.now();
    const timeDiff = now - lastTap;
    
    if (timeDiff < 300 && timeDiff > 0) {
      // Double tap detected
      onDoubleTap?.();
    }
    
    setLastTap(now);
  };

  return (
    <div
      ref={cardRef}
      className={`relative tesla-transition gpu-accelerated ${className}`}
      style={{
        transform: `translateX(${dragOffset}px)`,
        opacity: isDragging ? 0.98 : 1,
        filter: isDragging ? 'brightness(0.99)' : 'none',
        scale: isDragging ? '0.99' : '1',
        ...style
      }}
      onScroll={(e) => e.stopPropagation()}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onClick={handleClick}
    >
      {children}
      
      {/* Swipe Indicators */}
      {isDragging && (
        <>
          {dragOffset > 50 && (
            <div className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-green-500 text-white p-3 rounded-full opacity-90 shadow-lg animate-pulse">
              <Heart className="w-6 h-6 fill-current" />
            </div>
          )}
          {dragOffset < -50 && (
            <div className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-purple-500 text-white p-3 rounded-full opacity-90 shadow-lg animate-pulse">
              <Bookmark className="w-6 h-6 fill-current" />
            </div>
          )}
        </>
      )}
    </div>
  );
};