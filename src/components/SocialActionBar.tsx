import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Bookmark, Share2, Send } from 'lucide-react';
import { useSocialActions } from '../hooks/useSocialActions';

interface SocialActionBarProps {
  contentId: string;
  contentType: string;
  onCommentClick?: () => void;
  onShareClick?: () => void;
  showCounts?: boolean;
  className?: string;
}

export const SocialActionBar: React.FC<SocialActionBarProps> = ({
  contentId,
  contentType,
  onCommentClick,
  onShareClick,
  showCounts = true,
  className = '',
}) => {
  const { stats, loading, toggleLike, toggleSave } = useSocialActions(contentId, contentType);
  const [showLikeAnimation, setShowLikeAnimation] = useState(false);

  const handleLike = async () => {
    await toggleLike();
    if (!stats.isLiked) {
      setShowLikeAnimation(true);
      setTimeout(() => setShowLikeAnimation(false), 600);
    }
  };

  const formatCount = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {/* Like Button */}
      <div className="flex items-center gap-1.5 relative">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleLike}
          disabled={loading}
          className="relative group"
        >
          <Heart
            className={`w-6 h-6 transition-all ${
              stats.isLiked
                ? 'fill-red-500 text-red-500'
                : 'text-gray-700 dark:text-gray-300 group-hover:text-red-500'
            }`}
          />

          {/* Like Animation */}
          <AnimatePresence>
            {showLikeAnimation && (
              <motion.div
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <Heart className="w-6 h-6 fill-red-500 text-red-500" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {showCounts && (
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {formatCount(stats.likes)}
          </span>
        )}
      </div>

      {/* Comment Button */}
      <div className="flex items-center gap-1.5">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onCommentClick}
          className="group"
        >
          <MessageCircle className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-blue-500 transition-colors" />
        </motion.button>

        {showCounts && (
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {formatCount(stats.comments)}
          </span>
        )}
      </div>

      {/* Save Button */}
      <div className="flex items-center gap-1.5">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleSave}
          disabled={loading}
          className="group"
        >
          <Bookmark
            className={`w-6 h-6 transition-all ${
              stats.isSaved
                ? 'fill-yellow-500 text-yellow-500'
                : 'text-gray-700 dark:text-gray-300 group-hover:text-yellow-500'
            }`}
          />
        </motion.button>

        {showCounts && stats.saves > 0 && (
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {formatCount(stats.saves)}
          </span>
        )}
      </div>

      {/* Share Button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={onShareClick}
        className="ml-auto group"
      >
        <Send className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-purple-500 transition-colors" />
      </motion.button>
    </div>
  );
};
