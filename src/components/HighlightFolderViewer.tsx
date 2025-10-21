import React, { useState, useRef, useEffect } from 'react';
import {
  Play, Pause, SkipForward, SkipBack, ShoppingBag, Eye, Clock, Users,
  Star, Share2, Heart, X, ChevronUp, Sparkles, TrendingUp, Tag,
  Search, Copy, Zap, CheckCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { HighlightFolder, POVChain, POVSegment } from '../types/collaborativePOV';
import { CloneCommerceCheckout } from './CloneCommerceCheckout';
import { livingProductService } from '../services/livingProductService';

interface HighlightFolderViewerProps {
  folder: HighlightFolder;
  povChain: POVChain;
  onClose: () => void;
  className?: string;
}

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
  isLive?: boolean;
  lastCloneTimestamp?: Date;
  trendingScore?: number;
  visuallySimilarItems?: string[];
}

interface MomentMap {
  timestamp: number;
  products: string[];
  description: string;
  thumbnailUrl: string;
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

export const HighlightFolderViewer: React.FC<HighlightFolderViewerProps> = ({
  folder,
  povChain,
  onClose,
  className = ''
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentNodeIndex, setCurrentNodeIndex] = useState(0);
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
  const [showCloneCheckout, setShowCloneCheckout] = useState(false);
  const [selectedCloneItem, setSelectedCloneItem] = useState<any>(null);
  const [showMomentMap, setShowMomentMap] = useState(false);
  const [momentMaps, setMomentMaps] = useState<MomentMap[]>([]);
  const [showVisualSearch, setShowVisualSearch] = useState(false);
  const [liveCloneUpdates, setLiveCloneUpdates] = useState<Record<string, number>>({});
  const [realtimeCloneActivity, setRealtimeCloneActivity] = useState<string | null>(null);

  const currentSegment = povChain.povSegments[currentNodeIndex];
  const isLastNode = currentNodeIndex === povChain.povSegments.length - 1;
  const isFirstNode = currentNodeIndex === 0;

  // Convert POV segment products to immersive products format
  const products: Product[] = currentSegment?.shoppableItems.map((item, idx) => ({
    id: item.id,
    name: item.name,
    brand: item.brand || 'Unknown Brand',
    price: item.price,
    currency: item.currency,
    imageUrl: item.imageUrl || 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
    position: { x: 30 + (idx * 20), y: 40 + (idx * 10) }, // Distribute across screen
    timestamp: idx * 3, // Spread across video timeline
    cloneCount: Math.floor(Math.random() * 100) + 10,
    peerHighlights: Math.floor(Math.random() * 50) + 5,
    averageRating: 4 + Math.random(),
    culturalOrigin: item.culturalOrigin,
    quickFacts: ['True to size', 'Premium quality', 'Fast shipping', 'Ethically sourced']
  })) || [];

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

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play();
    }

    // Simulate AI detection after 1 second
    setTimeout(() => {
      const itemNames = currentSegment?.shoppableItems.map(item =>
        `${item.brand || ''} ${item.name}`.trim()
      ) || [];
      setDetectedItems(itemNames.slice(0, 3));
    }, 1000);
  }, [currentNodeIndex, currentSegment]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (videoRef.current && isPlaying) {
        setCurrentTime(videoRef.current.currentTime);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Generate AI-powered Moment Map on load
  useEffect(() => {
    const maps: MomentMap[] = products.map((product, idx) => ({
      timestamp: product.timestamp,
      products: [product.id],
      description: `${product.brand} ${product.name} featured`,
      thumbnailUrl: product.imageUrl
    }));
    setMomentMaps(maps);
  }, [currentSegment]);

  // Simulate real-time clone count updates (WebSocket simulation)
  useEffect(() => {
    const interval = setInterval(() => {
      products.forEach(product => {
        if (Math.random() > 0.95) { // 5% chance per second
          setLiveCloneUpdates(prev => ({
            ...prev,
            [product.id]: (prev[product.id] || product.cloneCount) + 1
          }));
          setRealtimeCloneActivity(`Someone just cloned ${product.brand} ${product.name}!`);
          setTimeout(() => setRealtimeCloneActivity(null), 3000);
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [products]);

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

  const handleNext = () => {
    if (!isLastNode) {
      setCurrentNodeIndex(prev => prev + 1);
      setIsPlaying(true);
      setCurrentTime(0);
    }
  };

  const handlePrevious = () => {
    if (!isFirstNode) {
      setCurrentNodeIndex(prev => prev - 1);
      setIsPlaying(true);
      setCurrentTime(0);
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
    setSelectedProduct(product);
    setShowSmartDrawer(true);
  };

  const handleClone = (productId: string) => {
    setActiveCloneAnimation(productId);
    setTimeout(() => setActiveCloneAnimation(null), 1500);

    // Trigger legacy clone checkout
    const product = products.find(p => p.id === productId);
    if (product) {
      const cloneItem = {
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        currency: product.currency,
        imageUrl: product.imageUrl,
        culturalOrigin: product.culturalOrigin,
        productId: product.id,
        povNodeId: currentSegment.id,
        affiliateCommission: 15,
        royaltyPercentage: 5,
        creatorId: currentSegment.creatorId,
        creatorName: currentSegment.creatorName
      };
      setSelectedCloneItem(cloneItem);
      setShowCloneCheckout(true);
      setShowSmartDrawer(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Get visible products based on current time
  const visibleProducts = products.filter(p =>
    Math.abs(currentTime - p.timestamp) < 5
  );

  return (
    <div className={`fixed inset-0 z-50 bg-black ${className}`}>
      {/* Video Canvas */}
      <div className="relative h-full w-full flex items-center justify-center">
        {currentSegment?.mediaType === 'video' ? (
          <video
            ref={videoRef}
            src={currentSegment.mediaUrl}
            className="max-h-full max-w-full object-contain"
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onEnded={handleNext}
            loop={isLastNode}
          />
        ) : (
          <img
            src={currentSegment?.mediaUrl}
            alt={currentSegment?.caption}
            className="max-h-full max-w-full object-contain"
          />
        )}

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
                <div className="absolute inset-0 rounded-full bg-white opacity-30 animate-ping" />
                <div className="relative w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg border-2 border-white/50">
                  <ShoppingBag className="w-5 h-5 text-gray-900" />
                </div>

                {hoveredHotspot === product.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-xl shadow-2xl p-3 pointer-events-none z-10"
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
                        const product = products.find(p => p.name.includes(item.split(' ').slice(-1)[0]));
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
              <img
                src={currentSegment?.creatorAvatar || folder.coverImage}
                alt={currentSegment?.creatorName}
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <div>
                <div className="text-white font-bold">{currentSegment?.creatorName}</div>
                <div className="text-white/80 text-sm">{folder.name}</div>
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

        {/* POV Chain Navigation */}
        <div className="absolute top-20 left-4 right-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {povChain.povSegments.map((segment, idx) => (
              <button
                key={segment.id}
                onClick={() => setCurrentNodeIndex(idx)}
                className={`flex-shrink-0 px-3 py-2 rounded-full text-xs font-medium transition-all ${
                  idx === currentNodeIndex
                    ? 'bg-white text-gray-900'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                Node {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
          <div className="flex items-center justify-between mb-4">
            {/* Left: Playback Controls */}
            <div className="flex items-center gap-3">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handlePrevious}
                disabled={isFirstNode}
                className={`w-12 h-12 rounded-full backdrop-blur-sm flex items-center justify-center transition-all ${
                  isFirstNode
                    ? 'bg-white/10 opacity-30 cursor-not-allowed'
                    : 'bg-white/20 hover:bg-white/30'
                }`}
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
                onClick={handleNext}
                disabled={isLastNode}
                className={`w-12 h-12 rounded-full backdrop-blur-sm flex items-center justify-center transition-all ${
                  isLastNode
                    ? 'bg-white/10 opacity-30 cursor-not-allowed'
                    : 'bg-white/20 hover:bg-white/30'
                }`}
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

          {/* Progress Bar with Draggable Control */}
          <div className="bg-black/40 backdrop-blur-xl rounded-full p-2">
            <div className="flex justify-between text-white/80 text-xs mb-1 px-2">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
            <div
              className="h-1.5 bg-white/30 rounded-full overflow-visible relative cursor-pointer"
              onClick={handleTimelineClick}
              onMouseDown={handleTimelineDrag}
              onTouchStart={handleTimelineDrag}
            >
              <motion.div
                className="h-full bg-white rounded-full relative"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              >
                {/* Draggable Thumb */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg cursor-grab active:cursor-grabbing active:scale-125 transition-transform" />
              </motion.div>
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
              <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />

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
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-xs text-green-600">LIVE</span>
                    </div>
                  </div>
                  <motion.div
                    key={liveCloneUpdates[selectedProduct.id] || selectedProduct.cloneCount}
                    initial={{ scale: 1.5, color: '#10b981' }}
                    animate={{ scale: 1, color: '#111827' }}
                    className="text-3xl font-bold"
                  >
                    {liveCloneUpdates[selectedProduct.id] || selectedProduct.cloneCount}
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
                <button
                  onClick={() => {
                    setShowSmartDrawer(false);
                    setShowVisualSearch(true);
                  }}
                  className="flex items-center justify-center gap-2 border-2 border-gray-900 text-gray-900 rounded-xl py-4 font-bold hover:bg-gray-50 transition-all"
                >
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
                    <span className="font-bold">{selectedProduct.averageRating.toFixed(1)}</span>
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

      {/* Moment Map Timeline Scrubber */}
      <AnimatePresence>
        {showMomentMap && momentMaps.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="absolute bottom-24 left-0 right-0 px-4"
          >
            <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-4 border border-white/20">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-white font-bold text-sm">Moment Map</h4>
                <button
                  onClick={() => setShowMomentMap(false)}
                  className="text-white/60 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                {momentMaps.map((moment, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (videoRef.current) {
                        videoRef.current.currentTime = moment.timestamp;
                        setCurrentTime(moment.timestamp);
                      }
                    }}
                    className="flex-shrink-0 w-24 group"
                  >
                    <div className="relative rounded-lg overflow-hidden mb-1">
                      <img
                        src={moment.thumbnailUrl}
                        alt={moment.description}
                        className="w-full h-16 object-cover group-hover:scale-110 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                      <div className="absolute bottom-1 right-1 bg-black/60 rounded px-1 text-white text-xs">
                        {formatTime(moment.timestamp)}
                      </div>
                    </div>
                    <div className="text-white text-xs text-center truncate">
                      {moment.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visual Search Panel - "More Like This" */}
      <AnimatePresence>
        {showVisualSearch && selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-end"
            onClick={() => setShowVisualSearch(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="w-full bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />

              <h3 className="text-xl font-bold text-gray-900 mb-2">More Like This</h3>
              <p className="text-sm text-gray-600 mb-6">
                Visual AI found {Math.floor(Math.random() * 20) + 15} similar items
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div key={item} className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
                    <img
                      src={`https://images.pexels.com/photos/${1926769 + item}/pexels-photo-${1926769 + item}.jpeg?w=300`}
                      alt={`Similar item ${item}`}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-3">
                      <div className="text-xs text-gray-500 mb-1">
                        {['Prada', 'Gucci', 'Dior', 'Chanel'][Math.floor(Math.random() * 4)]}
                      </div>
                      <div className="text-sm font-bold text-gray-900 mb-2">
                        ${Math.floor(Math.random() * 400) + 100}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <TrendingUp className="w-3 h-3" />
                        <span>{Math.floor(Math.random() * 100) + 10} clones</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowVisualSearch(false)}
                className="w-full py-3 text-gray-600 font-medium"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Real-time Clone Activity Notification */}
      <AnimatePresence>
        {realtimeCloneActivity && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-1/2 -translate-x-1/2 z-50"
          >
            <div className="bg-green-500 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                <Zap className="w-5 h-5 fill-current" />
              </motion.div>
              <span className="font-bold text-sm">{realtimeCloneActivity}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Moment Map Toggle Button */}
      <button
        onClick={() => setShowMomentMap(!showMomentMap)}
        className="absolute bottom-32 right-4 bg-white/20 backdrop-blur-sm rounded-full p-3 hover:bg-white/30 transition-all"
      >
        <Clock className="w-5 h-5 text-white" />
      </button>

      {/* Clone Commerce Checkout */}
      {selectedCloneItem && (
        <CloneCommerceCheckout
          item={selectedCloneItem}
          isOpen={showCloneCheckout}
          onClose={() => {
            setShowCloneCheckout(false);
            setSelectedCloneItem(null);
          }}
          onComplete={(orderData) => {
            console.log('Clone purchase completed:', orderData);
            setShowCloneCheckout(false);
            setSelectedCloneItem(null);
          }}
        />
      )}
    </div>
  );
};
