import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, MessageCircle, Share2, ShoppingBag, MoreVertical, Volume2, VolumeX, ChevronDown, ChevronUp, Bookmark, Copy, Play, Pause, Tag, Sparkles, TrendingUp } from 'lucide-react';
import type { FeedContentItem } from './TasteFeedContent';
import { SharePopup } from './SharePopup';
import { CommentSheet } from './CommentSheet';
import { CloneRemixSheet } from './CloneRemixSheet';
import EnhancedProductSheet from './EnhancedProductSheet';

interface ImmersiveContentViewerProps {
  content: FeedContentItem[];
  initialIndex: number;
  onClose: () => void;
  onLoadMore?: () => void;
  hasMore?: boolean;
  category?: string;
}

const ImmersiveContentViewer: React.FC<ImmersiveContentViewerProps> = ({
  content,
  initialIndex,
  onClose,
  onLoadMore,
  hasMore = false,
  category = ''
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showClone, setShowClone] = useState(false);
  const [showProducts, setShowProducts] = useState(false);
  const [showDetails, setShowDetails] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const minSwipeDistance = 50;

  const currentItem = content[currentIndex];
  const isVideo = currentItem?.media.type === 'video';

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowUp' && currentIndex > 0) handlePrevious();
      if (e.key === 'ArrowDown' && currentIndex < content.length - 1) handleNext();
      if (e.key === 'ArrowLeft' && currentIndex > 0) handlePrevious();
      if (e.key === 'ArrowRight' && currentIndex < content.length - 1) handleNext();
      if (e.key === ' ') {
        e.preventDefault();
        togglePlayPause();
      }
      if (e.key === 'm' || e.key === 'M') toggleMute();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, content.length, onClose]);

  // Auto-play videos
  useEffect(() => {
    if (isVideo && videoRef.current) {
      videoRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [currentIndex, isVideo]);

  // Preload adjacent content
  useEffect(() => {
    const preloadNext = () => {
      if (currentIndex < content.length - 5 && onLoadMore && hasMore) {
        onLoadMore();
      }
    };
    preloadNext();
  }, [currentIndex, content.length, onLoadMore, hasMore]);

  // Touch handlers for swipe
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientY);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientY);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isUpSwipe = distance > minSwipeDistance;
    const isDownSwipe = distance < -minSwipeDistance;

    if (isUpSwipe && currentIndex < content.length - 1) {
      handleNext();
    } else if (isDownSwipe && currentIndex > 0) {
      handlePrevious();
    } else if (isDownSwipe && currentIndex === 0) {
      onClose();
    }
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setShowDetails(true);
      setIsPlaying(true);
    }
  }, [currentIndex]);

  const handleNext = useCallback(() => {
    if (currentIndex < content.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowDetails(true);
      setIsPlaying(true);
    }
  }, [currentIndex, content.length]);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  if (!currentItem) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-black"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Header - Always Visible */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/90 via-black/50 to-transparent p-4 safe-area-top">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all hover:scale-110"
          >
            <ChevronDown className="w-6 h-6 text-white" />
          </button>

          {/* Creator Info */}
          <div className="flex items-center gap-3 flex-1 mx-4">
            <img
              src={currentItem.creator.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentItem.creator.id}`}
              alt={currentItem.creator.name}
              className="w-10 h-10 rounded-full border-2 border-white shadow-lg"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-white font-semibold truncate">{currentItem.creator.name}</span>
                {currentItem.creator.isVerified && (
                  <span className="text-blue-400 flex-shrink-0">✓</span>
                )}
                {currentItem.metadata.isTrending && (
                  <div className="flex items-center gap-1 bg-red-500/90 px-2 py-0.5 rounded-full">
                    <TrendingUp className="w-3 h-3 text-white" />
                    <span className="text-[10px] font-bold text-white">TRENDING</span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs text-white/70">
                <span>{currentItem.metadata.timestamp}</span>
                {currentItem.metadata.location && (
                  <>
                    <span>•</span>
                    <span className="truncate">{currentItem.metadata.location}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {isVideo && (
              <>
                <button
                  onClick={togglePlayPause}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 text-white" />
                  ) : (
                    <Play className="w-5 h-5 text-white" />
                  )}
                </button>
                <button
                  onClick={toggleMute}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all"
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5 text-white" />
                  ) : (
                    <Volume2 className="w-5 h-5 text-white" />
                  )}
                </button>
              </>
            )}
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all"
            >
              <MoreVertical className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Category Badge */}
        {category && (
          <div className="mt-2 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <Sparkles className="w-3 h-3 text-white" />
              <span className="text-xs font-medium text-white">{category}</span>
            </div>
          </div>
        )}
      </div>

      {/* Main Content - Vertical Scroll */}
      <div className="h-full flex items-center justify-center relative">
        {isVideo ? (
          <video
            ref={videoRef}
            src={currentItem.media.thumbnailUrl}
            className="h-full w-full object-contain"
            loop
            playsInline
            muted={isMuted}
            autoPlay
            onClick={togglePlayPause}
          />
        ) : (
          <img
            src={currentItem.media.thumbnailUrl}
            alt={currentItem.title}
            className="h-full w-full object-contain"
            loading="eager"
          />
        )}

        {/* Product Tag Hotspots */}
        {currentItem.commerce.productCount > 0 && (
          <>
            <button
              onClick={() => setShowProducts(true)}
              className="absolute top-1/4 right-1/4 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg animate-pulse hover:scale-110 transition-transform"
            >
              <Tag className="w-4 h-4 text-gray-900" />
            </button>
            <button
              onClick={() => setShowProducts(true)}
              className="absolute bottom-1/3 left-1/3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg animate-pulse hover:scale-110 transition-transform"
              style={{ animationDelay: '0.3s' }}
            >
              <Tag className="w-4 h-4 text-gray-900" />
            </button>
          </>
        )}

        {/* Swipe Hint */}
        {currentIndex === 0 && (
          <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce pointer-events-none">
            <ChevronUp className="w-8 h-8 text-white/60" />
            <span className="text-sm text-white/60 font-medium">Swipe up for next</span>
          </div>
        )}
      </div>

      {/* Vertical Navigation Hints */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-10">
        {currentIndex > 0 && (
          <button
            onClick={handlePrevious}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all hover:scale-110"
            title="Previous (Arrow Up)"
          >
            <ChevronUp className="w-5 h-5 text-white" />
          </button>
        )}

        {/* Current Position Indicator */}
        <div className="flex flex-col items-center gap-1">
          <div className="text-xs text-white/60 font-medium">
            {currentIndex + 1}/{content.length}
          </div>
        </div>

        {currentIndex < content.length - 1 && (
          <button
            onClick={handleNext}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all hover:scale-110"
            title="Next (Arrow Down)"
          >
            <ChevronDown className="w-5 h-5 text-white" />
          </button>
        )}
      </div>

      {/* Bottom Details - Slidable */}
      <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/95 to-transparent transition-transform duration-300 safe-area-bottom ${
        showDetails ? 'translate-y-0' : 'translate-y-full'
      }`}>
        <div className="max-w-2xl mx-auto px-4 pt-6 pb-8">
          {/* Title & Description */}
          <div className="mb-4">
            <h2 className="text-xl font-bold text-white mb-2 line-clamp-2">{currentItem.title}</h2>
            <p className="text-white/80 text-sm line-clamp-3">{currentItem.description}</p>
          </div>

          {/* Engagement Stats */}
          <div className="flex items-center gap-4 text-white/70 text-sm mb-4">
            <div className="flex items-center gap-1">
              <span className="font-medium text-white">{formatNumber(currentItem.engagement.views)}</span>
              <span>views</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-medium text-white">{formatNumber(currentItem.engagement.saves)}</span>
              <span>saves</span>
            </div>
            {currentItem.metadata.isCloneable && (
              <div className="flex items-center gap-1">
                <span className="font-medium text-white">{formatNumber(currentItem.engagement.clones)}</span>
                <span>clones</span>
              </div>
            )}
          </div>

          {/* Action Buttons - Vertical Stack */}
          <div className="space-y-3">
            {/* Like */}
            <button
              onClick={() => setIsLiked(!isLiked)}
              className="w-full flex items-center justify-between px-4 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl transition-all"
            >
              <div className="flex items-center gap-3">
                <Heart className={`w-6 h-6 ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                <span className="text-white font-medium">Like</span>
              </div>
              <span className="text-white/80 font-medium">{formatNumber(currentItem.engagement.likes + (isLiked ? 1 : 0))}</span>
            </button>

            {/* Comment */}
            <button
              onClick={() => setShowComments(true)}
              className="w-full flex items-center justify-between px-4 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl transition-all"
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="w-6 h-6 text-white" />
                <span className="text-white font-medium">Comment</span>
              </div>
              <span className="text-white/80 font-medium">{formatNumber(currentItem.engagement.comments)}</span>
            </button>

            {/* Share */}
            <button
              onClick={() => setShowShare(true)}
              className="w-full flex items-center justify-between px-4 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl transition-all"
            >
              <div className="flex items-center gap-3">
                <Share2 className="w-6 h-6 text-white" />
                <span className="text-white font-medium">Share</span>
              </div>
              <span className="text-white/80 font-medium">{formatNumber(currentItem.engagement.shares)}</span>
            </button>

            {/* Save */}
            <button
              onClick={() => setIsSaved(!isSaved)}
              className="w-full flex items-center justify-between px-4 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl transition-all"
            >
              <div className="flex items-center gap-3">
                <Bookmark className={`w-6 h-6 ${isSaved ? 'fill-yellow-500 text-yellow-500' : 'text-white'}`} />
                <span className="text-white font-medium">Save</span>
              </div>
            </button>

            {/* Clone/Remix */}
            {currentItem.metadata.isCloneable && (
              <button
                onClick={() => setShowClone(true)}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-xl transition-all shadow-lg"
              >
                <Copy className="w-6 h-6 text-white" />
                <span className="text-white font-bold">Clone/Remix</span>
              </button>
            )}

            {/* Shop */}
            {currentItem.commerce.productCount > 0 && (
              <button
                onClick={() => setShowProducts(true)}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 rounded-xl transition-all shadow-lg"
              >
                <ShoppingBag className="w-6 h-6 text-white" />
                <span className="text-white font-bold">Shop {currentItem.commerce.productCount} Items</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <CommentSheet
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        postTitle={currentItem.title}
        contentId={currentItem.id}
        contentType="highlight"
      />

      <SharePopup
        isOpen={showShare}
        onClose={() => setShowShare(false)}
        contentId={currentItem.id}
        contentTitle={currentItem.title}
        contentType="highlight"
      />

      {currentItem.metadata.isCloneable && (
        <CloneRemixSheet
          isOpen={showClone}
          onClose={() => setShowClone(false)}
          originalContent={{
            id: currentItem.id,
            title: currentItem.title,
            thumbnailUrl: currentItem.media.thumbnailUrl,
            creator: currentItem.creator.name,
            type: currentItem.type as any
          }}
        />
      )}

      {currentItem.commerce.productCount > 0 && (
        <EnhancedProductSheet
          isOpen={showProducts}
          onClose={() => setShowProducts(false)}
          contentId={currentItem.id}
          products={[]}
        />
      )}
    </div>
  );
};

export default ImmersiveContentViewer;
