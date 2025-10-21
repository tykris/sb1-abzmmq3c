import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useHapticFeedback } from '../hooks/useHapticFeedback';

interface DoubleTapLikeProps {
  children: React.ReactNode;
  onLike?: () => void;
  isLiked?: boolean;
}

const DoubleTapLike: React.FC<DoubleTapLikeProps> = ({
  children,
  onLike,
  isLiked = false
}) => {
  const [showHeart, setShowHeart] = useState(false);
  const lastTap = useRef<number>(0);
  const tapTimeout = useRef<NodeJS.Timeout | null>(null);
  const { trigger } = useHapticFeedback();

  const handleTap = () => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;
    
    if (now - lastTap.current < DOUBLE_TAP_DELAY) {
      // Double tap detected
      if (tapTimeout.current) {
        clearTimeout(tapTimeout.current);
        tapTimeout.current = null;
      }
      
      if (!isLiked && onLike) {
        trigger('success');
        onLike();
      }
      
      // Show heart animation
      setShowHeart(true);
      setTimeout(() => setShowHeart(false), 1000);
    } else {
      // First tap
      if (tapTimeout.current) {
        clearTimeout(tapTimeout.current);
      }
      
      tapTimeout.current = setTimeout(() => {
        // Single tap actions could go here
        tapTimeout.current = null;
      }, DOUBLE_TAP_DELAY);
    }
    
    lastTap.current = now;
  };

  return (
    <div className="relative" onClick={handleTap}>
      {children}
      
      <AnimatePresence>
        {showHeart && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            <Heart className="h-24 w-24 text-blue-500 fill-current" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DoubleTapLike;