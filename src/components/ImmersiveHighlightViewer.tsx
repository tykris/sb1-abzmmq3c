import React, { useState, useRef, useEffect } from 'react';
import {
  Play, Pause, SkipForward, SkipBack, ShoppingBag, Eye, Clock, Users,
  Star, Share2, Heart, X, ChevronUp, Sparkles, TrendingUp, Tag,
  Search, Copy, Zap, CheckCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { UniversalProductExplorer } from './UniversalProductExplorer';

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  imageUrl: string;
  position: { x: number; y: number };
  timestamp: number;
  cloneCount: number;
  peerHighlights: number;
  averageRating: number;
  culturalOrigin?: string;
  quickFacts?: string[];
}

interface PeerHighlight {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  imageUrl: string;
  context: string;
  facePinVerified: boolean;
  rating: number;
}

interface MomentMap {
  timestamp: number;
  title: string;
  products: string[];
  thumbnailUrl: string;
}

interface ImmersiveHighlightViewerProps {
  videoUrl: string;
  title: string;
  creatorName: string;
  creatorAvatar: string;
  creatorId?: string;
  products: Product[];
  onClose: () => void;
}

export const ImmersiveHighlightViewer: React.FC<ImmersiveHighlightViewerProps> = ({
  videoUrl,
  title,
  creatorName,
  creatorAvatar,
  creatorId,
  products,
  onClose
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showProductHotspots, setShowProductHotspots] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showSmartDrawer, setShowSmartDrawer] = useState(false);
  const [showPeerHighlights, setShowPeerHighlights] = useState(false);
  const [activeCloneAnimation, setActiveCloneAnimation] = useState<string | null>(null);
  const [detectedItems, setDetectedItems] = useState<string[]>([]);
  const [hoveredHotspot, setHoveredHotspot] = useState<string | null>(null);
  const [moreFromCreator, setMoreFromCreator] = useState<any[]>([]);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [showUniversalExplorer, setShowUniversalExplorer] = useState(false);
  const [explorerProduct, setExplorerProduct] = useState<Product | null>(null);

  // Mock peer highlights
  const peerHighlights: PeerHighlight[] = [
    {
      id: 'peer-1',
      userId: 'user-1',
      userName: 'Sarah Chen',
      userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=100',
      imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?w=300',
      context: 'Perfect for evening events',
      facePinVerified: true,
      rating: 5
    },
    {
      id: 'peer-2',
      userId: 'user-2',
      userName: 'Maya Johnson',
      userAvatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?w=100',
      imageUrl: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?w=300',
      context: 'True to size, stunning quality',
      facePinVerified: true,
      rating: 5
    },
    {
      id: 'peer-3',
      userId: 'user-3',
      userName: 'Aisha Malik',
      userAvatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?w=100',
      imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?w=300',
      context: 'Pairs well with black heels',
      facePinVerified: true,
      rating: 4
    }
  ];

  // Mock moment map
  const momentMap: MomentMap[] = [
    { timestamp: 0, title: 'Opening Look', products: ['dress', 'heels'], thumbnailUrl: videoUrl },
    { timestamp: 5, title: 'Close-up Details', products: ['bag', 'jewelry'], thumbnailUrl: videoUrl },
    { timestamp: 10, title: 'Full Outfit', products: ['dress', 'heels', 'bag'], thumbnailUrl: videoUrl }
  ];

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play();
    }

    // Simulate AI detection after 1 second
    setTimeout(() => {
      setDetectedItems(['Prada Red Mini Dress', 'Versace Gold Sandals', 'Chanel Classic Flap Bag']);
    }, 1000);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (videoRef.current && isPlaying) {
        setCurrentTime(videoRef.current.currentTime);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSkipForward = () => {
    if (videoRef.current) {
      const newTime = Math.min(currentTime + 10, duration);
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleSkipBackward = () => {
    if (videoRef.current) {
      const newTime = Math.max(currentTime - 10, 0);
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * duration;

    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleTimelineDrag = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const element = e.currentTarget;
    const rect = element.getBoundingClientRect();

    const updateTime = (clientX: number) => {
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, x / rect.width));
      const newTime = percentage * duration;

      if (videoRef.current) {
        videoRef.current.currentTime = newTime;
        setCurrentTime(newTime);
      }
    };

    const handleMove = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      updateTime(clientX);
    };

    const handleEnd = () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseup', handleEnd);
      document.removeEventListener('touchmove', handleMove);
      document.removeEventListener('touchend', handleEnd);
    };

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseup', handleEnd);
    document.addEventListener('touchmove', handleMove, { passive: false });
    document.addEventListener('touchend', handleEnd);
  };

  const handleProductClick = (product: Product) => {
    setExplorerProduct(product);
    setShowUniversalExplorer(true);
  };

  const handleClone = (productId: string) => {
    setActiveCloneAnimation(productId);
    setTimeout(() => setActiveCloneAnimation(null), 1500);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Swipe handlers for discovering more videos from creator
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientY);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientY;
    const diff = touchStart - touchEnd;

    // Swipe up to see more videos from creator
    if (diff > 50 && creatorId) {
      console.log('🔄 Swipe up detected - Load more from creator:', creatorId);
      // TODO: Fetch and transition to next video from same creator
    }
    setTouchStart(null);
  };

  // Get visible products based on current time
  const visibleProducts = products.filter(p =>
    Math.abs(currentTime - p.timestamp) < 3
  );

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* Video Canvas */}
      <div
        className="relative h-full w-full flex items-center justify-center"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <video
          ref={videoRef}
          src={videoUrl}
          className="max-h-full max-w-full object-contain"
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onEnded={() => setIsPlaying(false)}
          loop
        />

        {/* Interactive Product Hotspots */}
        <AnimatePresence>
          {showProductHotspots && visibleProducts.map((product) => (
            <motion.button
              key={product.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              className="absolute"
              style={{
                left: `${product.position.x}%`,
                top: `${product.position.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
              onClick={() => handleProductClick(product)}
              onMouseEnter={() => setHoveredHotspot(product.id)}
              onMouseLeave={() => setHoveredHotspot(null)}
            >
              <div className="relative">
                {/* Pulsing Ring */}
                <div className="absolute inset-0 rounded-full bg-white opacity-30 animate-ping" />

                {/* Hotspot Dot */}
                <div className="relative w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg border-2 border-white/50">
                  <ShoppingBag className="w-5 h-5 text-gray-900" />
                </div>

                {/* Hover Preview */}
                {hoveredHotspot === product.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-xl shadow-2xl p-3 pointer-events-none"
                  >
                    <img src={product.imageUrl} alt={product.name} className="w-full h-32 object-cover rounded-lg mb-2" />
                    <div className="text-xs font-bold text-gray-900">{product.brand}</div>
                    <div className="text-xs text-gray-600 truncate">{product.name}</div>
                    <div className="text-sm font-bold text-gray-900 mt-1">
                      {product.currency}{product.price}
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                      <Copy className="w-3 h-3" />
                      <span>{product.cloneCount} clones</span>
                    </div>
                  </motion.div>
                )}

                {/* Clone Animation */}
                {activeCloneAnimation === product.id && (
                  <motion.div
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 3, opacity: 0 }}
                    className="absolute inset-0 rounded-full bg-green-500"
                  />
                )}
              </div>
            </motion.button>
          ))}
        </AnimatePresence>

        {/* AI Context Bar */}
        <AnimatePresence>
          {detectedItems.length > 0 && (
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="absolute top-20 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4"
            >
              <div className="bg-black/40 backdrop-blur-xl rounded-full p-4 border border-white/20">
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
                  <Sparkles className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                  <span className="text-white text-sm font-medium flex-shrink-0">AI Detected:</span>
                  {detectedItems.map((item, idx) => (
                    <motion.button
                      key={idx}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: idx * 0.2 }}
                      className="flex items-center gap-1 bg-white/20 rounded-full px-3 py-1 text-white text-xs hover:bg-white/30 transition-all flex-shrink-0"
                      onClick={() => {
                        const product = products.find(p => p.name.includes(item.split(' ').slice(-2).join(' ')));
                        if (product) handleProductClick(product);
                      }}
                    >
                      <Tag className="w-3 h-3" />
                      {item}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/60 to-transparent">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={creatorAvatar} alt={creatorName} className="w-10 h-10 rounded-full border-2 border-white" />
              <div>
                <div className="text-white font-bold">{creatorName}</div>
                <div className="text-white/80 text-sm">{title}</div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Timeline Scrubber with Moment Map */}
        <div className="absolute bottom-32 left-0 right-0 px-4">
          <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-4 border border-white/20">
            {/* Moment Map Thumbnails */}
            <div className="flex gap-2 mb-3 overflow-x-auto scrollbar-hide">
              {momentMap.map((moment, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (videoRef.current) {
                      videoRef.current.currentTime = moment.timestamp;
                      setCurrentTime(moment.timestamp);
                    }
                  }}
                  className={`flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                    Math.abs(currentTime - moment.timestamp) < 3
                      ? 'border-white scale-110'
                      : 'border-white/30'
                  }`}
                >
                  <div className="relative w-20 h-20">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-1 left-1 text-white text-xs font-bold">
                      {formatTime(moment.timestamp)}
                    </div>
                    <div className="absolute top-1 right-1">
                      {moment.products.map((_, i) => (
                        <Tag key={i} className="w-3 h-3 text-white" />
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Timeline Bar with Draggable Thumb */}
            <div className="relative">
              <div
                className="h-2 bg-white/30 rounded-full cursor-pointer overflow-visible relative"
                onClick={handleTimelineClick}
                onMouseDown={handleTimelineDrag}
                onTouchStart={handleTimelineDrag}
              >
                <motion.div
                  className="h-full bg-white rounded-full relative"
                  style={{ width: `${(currentTime / duration) * 100}%` }}
                >
                  {/* Draggable Thumb */}
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg cursor-grab active:cursor-grabbing active:scale-125 transition-transform" />
                </motion.div>
              </div>
              <div className="flex justify-between mt-2 text-white/80 text-xs">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
          <div className="flex items-center justify-between">
            {/* Left: Playback Controls */}
            <div className="flex items-center gap-3">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleSkipBackward}
                className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all"
              >
                <SkipBack className="w-6 h-6 text-white" />
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handlePlayPause}
                className="w-14 h-14 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
              >
                {isPlaying ? <Pause className="w-7 h-7 text-gray-900" /> : <Play className="w-7 h-7 text-gray-900 ml-1" />}
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleSkipForward}
                className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all"
              >
                <SkipForward className="w-6 h-6 text-white" />
              </motion.button>
            </div>

            {/* Right: Action Buttons */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowPeerHighlights(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all"
              >
                <Users className="w-5 h-5" />
                <span className="text-sm font-medium">How Others Wore It</span>
              </button>

              <button className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all">
                <Heart className="w-5 h-5" />
              </button>

              <button className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Smart Drawer View */}
      <AnimatePresence>
        {showSmartDrawer && selectedProduct && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30 }}
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl max-h-[70vh] overflow-y-auto"
          >
            <div className="p-6">
              {/* Drag Handle */}
              <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />

              {/* Product Header */}
              <div className="flex gap-4 mb-6">
                <img
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.name}
                  className="w-24 h-24 object-cover rounded-xl"
                />
                <div className="flex-1">
                  <div className="text-sm text-gray-500">{selectedProduct.brand}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{selectedProduct.name}</h3>
                  <div className="text-2xl font-bold text-gray-900">
                    {selectedProduct.currency}{selectedProduct.price}
                  </div>
                </div>
              </div>

              {/* Live Clone Count */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 mb-6 border border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="font-bold text-gray-900">Live Clone Count</span>
                  </div>
                  <motion.div
                    key={selectedProduct.cloneCount}
                    initial={{ scale: 1.5, color: '#10b981' }}
                    animate={{ scale: 1, color: '#111827' }}
                    className="text-3xl font-bold"
                  >
                    {selectedProduct.cloneCount}
                  </motion.div>
                </div>
                <div className="text-sm text-gray-600">
                  purchases/resales derived from this product
                </div>
                <motion.div
                  className="mt-2 h-2 bg-green-200 rounded-full overflow-hidden"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                >
                  <motion.div
                    className="h-full bg-green-500"
                    animate={{ x: ['0%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>
              </div>

              {/* Quick Facts */}
              {selectedProduct.quickFacts && (
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {selectedProduct.quickFacts.map((fact, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      {fact}
                    </div>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  onClick={() => handleClone(selectedProduct.id)}
                  className="flex items-center justify-center gap-2 bg-gray-900 text-white rounded-xl py-4 font-bold hover:bg-gray-800 transition-all"
                >
                  <Zap className="w-5 h-5" />
                  Quick Purchase
                </button>
                <button className="flex items-center justify-center gap-2 border-2 border-gray-900 text-gray-900 rounded-xl py-4 font-bold hover:bg-gray-50 transition-all">
                  <Search className="w-5 h-5" />
                  More Like This
                </button>
              </div>

              {/* Peer Reviews Summary */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-gray-900">Peer Reviews</h4>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="font-bold">{selectedProduct.averageRating}</span>
                    <span className="text-sm text-gray-500">({selectedProduct.peerHighlights})</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-gray-700">"Best worn for night events"</div>
                  <div className="text-sm text-gray-700">"True to size"</div>
                  <div className="text-sm text-gray-700">"Pairs well with black heels"</div>
                </div>
              </div>

              <button
                onClick={() => setShowSmartDrawer(false)}
                className="w-full py-3 text-gray-600 font-medium"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Peer Highlights Modal */}
      <AnimatePresence>
        {showPeerHighlights && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-end"
            onClick={() => setShowPeerHighlights(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="w-full bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />

              <h3 className="text-xl font-bold text-gray-900 mb-6">How Others Wore It</h3>

              <div className="grid grid-cols-2 gap-4">
                {peerHighlights.map((highlight) => (
                  <div key={highlight.id} className="bg-white rounded-xl overflow-hidden border border-gray-200">
                    <div className="relative">
                      <img
                        src={highlight.imageUrl}
                        alt={highlight.userName}
                        className="w-full h-48 object-cover"
                      />
                      {highlight.facePinVerified && (
                        <div className="absolute top-2 right-2 bg-blue-500 rounded-full p-1">
                          <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <img
                          src={highlight.userAvatar}
                          alt={highlight.userName}
                          className="w-6 h-6 rounded-full"
                        />
                        <span className="text-sm font-bold text-gray-900">{highlight.userName}</span>
                      </div>
                      <div className="text-xs text-gray-600 mb-2">{highlight.context}</div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: highlight.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 text-yellow-500 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Discovery Hint - Swipe up for more from creator */}
      {creatorId && !showUniversalExplorer && (
        <div className="absolute bottom-4 left-0 right-0 flex flex-col items-center pointer-events-none">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-white/60 text-sm font-medium flex items-center gap-2"
          >
            <ChevronUp className="w-5 h-5" />
            <span>Swipe up for more from {creatorName}</span>
            <ChevronUp className="w-5 h-5" />
          </motion.div>
        </div>
      )}

      {/* Universal Product Explorer - Layer 2 */}
      <AnimatePresence>
        {showUniversalExplorer && explorerProduct && (
          <UniversalProductExplorer
            product={explorerProduct}
            onClose={() => setShowUniversalExplorer(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
