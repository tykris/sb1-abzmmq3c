import React, { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Play, Pause, ShoppingBag, BarChart3, Zap, Eye, Copy, Globe } from 'lucide-react';
import { useInteractionTracker } from '../hooks/useInteractionTracker';
import { WardrobeAITagging } from './WardrobeAITagging';
import { CloneCommerceCheckout } from './CloneCommerceCheckout';
import { LiveCloneCounter } from './LiveCloneCounter';
import { TrendVelocityBadge } from './TrendVelocityBadge';
import { POVARTryOn } from './POVARTryOn';
import { Shoppable360POV } from './Shoppable360POV';

interface FeedItemProps {
  id: string;
  type: 'video' | 'image';
  url: string;
  thumbnail?: string;
  title: string;
  creator: {
    id: string;
    name: string;
    avatar: string;
    isVerified?: boolean;
  };
  tags: string[];
  likes: number;
  comments: number;
  isLiked?: boolean;
  isSaved?: boolean;
  onHandoff?: () => void;
  metadata?: {
    colors?: string[];
    brands?: string[];
    style?: string[];
    category?: string;
    price?: number;
    mood?: string;
    occasion?: string;
    povChainId?: string;
    chainStatus?: string;
    nodeNumber?: number;
    chainTitle?: string;
    hasMemoryPalace?: boolean;
    memoryPalaceId?: string;
  };
}

export const FeedItem: React.FC<FeedItemProps> = ({
  id,
  type,
  url,
  thumbnail,
  title,
  creator,
  tags,
  likes,
  comments,
  isLiked = false,
  isSaved = false,
  onHandoff,
  metadata
}) => {
  const [liked, setLiked] = useState(isLiked);
  const [saved, setSaved] = useState(isSaved);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showHotspots, setShowHotspots] = useState(false);
  const [showCloneCheckout, setShowCloneCheckout] = useState(false);
  const [selectedCloneItem, setSelectedCloneItem] = useState<any>(null);
  const [viewStartTime, setViewStartTime] = useState<number | null>(null);
  const [liveCloneCount, setLiveCloneCount] = useState(234); // Mock initial count
  const [analyticsData, setAnalyticsData] = useState({
    impressions: 0,
    hotspotViews: 0,
    conversionRate: 0
  });
  const [showARTryOn, setShowARTryOn] = useState(false);
  const [show360POV, setShow360POV] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const itemRef = useRef<HTMLDivElement>(null);
  
  const {
    trackView,
    trackLike,
    trackSave,
    trackShare,
    trackInteraction
  } = useInteractionTracker();

  // Track view when item comes into viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const startTime = Date.now();
            setViewStartTime(startTime);
            trackView(id, type, 0, 'feed');
            
            // Update analytics - impression tracking
            setAnalyticsData(prev => ({
              ...prev,
              impressions: prev.impressions + 1
            }));
          } else {
            if (viewStartTime) {
              const duration = Date.now() - viewStartTime;
              trackView(id, type, duration, 'feed');
              setViewStartTime(null);
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => {
      if (itemRef.current) {
        observer.unobserve(itemRef.current);
      }
      if (viewStartTime) {
        const duration = Date.now() - viewStartTime;
        trackView(id, type, duration, 'feed');
      }
    };
  }, [id, type, trackView, viewStartTime]);

  const handleLike = () => {
    const newLikedState = !liked;
    setLiked(newLikedState);
    
    if (newLikedState) {
      trackLike(id, type, metadata);
    } else {
      trackInteraction(id, type, 'like', { ...metadata, action: 'unlike' });
    }
  };

  const handleSave = () => {
    const newSavedState = !saved;
    setSaved(newSavedState);
    
    if (newSavedState) {
      trackSave(id, type, metadata);
    } else {
      trackInteraction(id, type, 'save', { ...metadata, action: 'unsave' });
    }
  };

  const handleShare = () => {
    trackShare(id, type, 'native_share');
    
    if (navigator.share) {
      navigator.share({
        title: title,
        text: `Check out this ${type} by ${creator.name}`,
        url: window.location.href
      }).catch((error) => {
        console.log('Share failed:', error);
        // Fallback to clipboard if share fails
        navigator.clipboard.writeText(window.location.href).catch(() => {
          console.log('Clipboard access also failed');
        });
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href).catch(() => {
        console.log('Clipboard access failed');
      });
    }
  };

  const handleComment = () => {
    trackInteraction(id, type, 'comment', metadata);
  };

  const handleCreatorClick = () => {
    trackInteraction(creator.id, 'folder', 'follow_creator', {
      creatorName: creator.name,
      fromContent: id
    });
  };

  const handleTagClick = (tag: string) => {
    trackInteraction(tag, 'folder', 'search', {
      searchQuery: tag,
      source: 'tag_click'
    });
  };

  const handleHotspotsToggle = () => {
    setShowHotspots(!showHotspots);
    
    // Track hotspot interaction for analytics
    setAnalyticsData(prev => ({
      ...prev,
      hotspotViews: prev.hotspotViews + 1,
      conversionRate: prev.hotspotViews > 0 ? (prev.hotspotViews / prev.impressions) * 100 : 0
    }));
    
    trackInteraction(id, type, 'view', { 
      ...metadata, 
      action: 'toggle_hotspots',
      hotspotsVisible: !showHotspots 
    });
  };

  const handleCloneItem = (tagId: string, size?: string, color?: string) => {
    // Create clone item from metadata
    const cloneItem = {
      id: tagId,
      name: title,
      brand: metadata?.brands?.[0] || 'Unknown Brand',
      price: metadata?.price || 150,
      currency: 'USD' as const,
      imageUrl: url,
      size,
      color,
      productId: `product_${id}`,
      povNodeId: id,
      affiliateCommission: 15,
      royaltyPercentage: 5,
      creatorId: creator.id,
      creatorName: creator.name
    };
    
    setSelectedCloneItem(cloneItem);
    setShowCloneCheckout(true);
    
    trackInteraction(id, type, 'add_to_cart', {
      ...metadata,
      cloneItem: tagId,
      size,
      color
    });
  };

  const handleShopItem = (tagId: string) => {
    trackInteraction(id, type, 'purchase', {
      ...metadata,
      shopItem: tagId,
      source: 'hotspot_click'
    });
  };

  const handleCloneComplete = (orderData: any) => {
    console.log('Clone purchase completed:', orderData);
    setShowCloneCheckout(false);
    setSelectedCloneItem(null);
    
    // Update conversion analytics
    setAnalyticsData(prev => ({
      ...prev,
      conversionRate: ((prev.hotspotViews + 1) / Math.max(prev.impressions, 1)) * 100
    }));
    
    // Track successful clone purchase for analytics
    trackInteraction(id, type, 'purchase', {
      ...metadata,
      cloneOrderId: orderData.cloneOrderId,
      totalPaid: orderData.totalPaid,
      paymentMethod: orderData.paymentMethod
    });
  };
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div ref={itemRef} className="premium-card gpu-accelerated will-change-transform">
      {/* Creator Header */}
      <div className="flex items-center pb-6">
        <button onClick={handleCreatorClick} className="flex items-center flex-1 premium-interactive">
          <img
            src={creator.avatar}
            alt={creator.name}
            className="w-14 h-14 rounded-3xl object-cover shadow-apple"
          />
          <div className="ml-5 text-left">
            <div className="flex items-center">
              <span className="text-headline text-xl text-gray-900">{creator.name}</span>
              {creator.isVerified && (
                <div className="w-5 h-5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full ml-3 flex items-center justify-center shadow-floating">
                  <div className="w-2.5 h-2.5 bg-white rounded-full" />
                </div>
              )}
            </div>
          </div>
        </button>
        <button className="p-3 hover:bg-gray-100 rounded-2xl tesla-transition hover-scale touch-target apple-hover">
          <MoreHorizontal className="w-6 h-6 text-gray-500" />
        </button>
      </div>

      {/* Content */}
      <div className="relative mb-8 gpu-accelerated">
        {type === 'video' ? (
          <div className="relative">
            <video
              ref={videoRef}
              src={url}
              poster={thumbnail}
              className="w-full aspect-[4/5] object-cover rounded-apple-3xl premium-interactive shadow-tesla"
              loop
              muted
              playsInline
            />
            <button
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 tesla-transition rounded-apple-3xl premium-interactive backdrop-premium"
            >
              {isPlaying ? (
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-premium shadow-floating premium-float">
                  <Pause className="w-12 h-12 text-white drop-shadow-lg" />
                </div>
              ) : (
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-premium shadow-floating premium-float">
                  <Play className="w-12 h-12 text-white drop-shadow-lg ml-1" />
                </div>
              )}
            </button>
            
            {/* Live Clone Counter for Images */}
            <div className="absolute bottom-4 right-4">
              <LiveCloneCounter
                contentId={id}
                itemId={`item_${id}`}
                itemName={title}
                initialCloneCount={liveCloneCount}
                onCloneUpdate={(count) => setLiveCloneCount(count)}
              />
            </div>
            
            {/* Wardrobe AI™ Hotspots Toggle */}
            <button
              onClick={handleHotspotsToggle}
              className="absolute bottom-16 right-4 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full flex items-center space-x-2 hover:bg-black/70 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-sm font-medium">
                {showHotspots ? 'Hide Items' : 'Shop Look'}
              </span>
            </button>
            
            {/* Live Clone Counter */}
            <div className="absolute bottom-4 right-4">
              <LiveCloneCounter
                contentId={id}
                itemId={`item_${id}`}
                itemName={title}
                initialCloneCount={liveCloneCount}
                onCloneUpdate={(count) => setLiveCloneCount(count)}
              />
            </div>
            
            {/* Trend Velocity Badge */}
            <div className="absolute top-4 right-4">
              <TrendVelocityBadge
                productId={`product_${id}`}
                productName={title}
                povNodeId={id}
              />
            </div>
            
            {/* Dynamic Hotspot Overlay */}
            {showHotspots && (
              <div className="absolute inset-0">
                <WardrobeAITagging
                  mediaUrl={url}
                  mediaType="video"
                  isCreator={false}
                  tags={[
                    {
                      id: 'tag_1',
                      name: title,
                      brand: metadata?.brands?.[0] || 'Designer Brand',
                      price: metadata?.price || 280,
                      currency: 'USD',
                      position: { x: 60, y: 40 },
                      imageUrl: url,
                      affiliateLink: '#',
                      cloneEnabled: true,
                      inStock: true,
                      sizes: ['XS', 'S', 'M', 'L', 'XL'],
                      colors: ['black', 'white', 'navy'],
                      productId: `product_${id}`,
                      povNodeId: id
                    }
                  ]}
                  onCloneItem={handleCloneItem}
                  onShopItem={handleShopItem}
                />
              </div>
            )}
          </div>
        ) : (
          <div className="relative">
            <img
              src={url}
              alt={title}
              className="w-full aspect-[4/5] object-cover rounded-apple-3xl premium-interactive shadow-tesla"
            />
            
            {/* Shop Look Button for Images */}
            <button
              onClick={handleHotspotsToggle}
              className="absolute bottom-16 right-4 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full flex items-center space-x-2 hover:bg-black/70 transition-colors shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-sm font-medium">
                {showHotspots ? 'Hide Items' : 'Shop Look'}
              </span>
              {analyticsData.hotspotViews > 0 && (
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              )}
            </button>
            
            {/* AR Try-On Button */}
            <button
              onClick={() => setShowARTryOn(true)}
              className="absolute bottom-16 left-4 bg-purple-600 text-white px-4 py-2 rounded-full flex items-center space-x-2 hover:bg-purple-700 transition-colors shadow-lg"
            >
              <Eye className="w-4 h-4" />
              <span className="text-sm font-medium">AR Try-On</span>
            </button>
            
            {/* 360° POV Button */}
            <button
              onClick={() => setShow360POV(true)}
              className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-full flex items-center space-x-2 hover:bg-blue-700 transition-colors shadow-lg"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">360° View</span>
            </button>
            
            {/* Dynamic Hotspot Overlay for Images */}
            {showHotspots && (
              <div className="absolute inset-0">
                <WardrobeAITagging
                  mediaUrl={url}
                  mediaType="image"
                  isCreator={false}
                  tags={[
                    {
                      id: 'tag_1',
                      name: title,
                      brand: metadata?.brands?.[0] || 'Designer Brand',
                      price: metadata?.price || 280,
                      currency: 'USD',
                      position: { x: 50, y: 50 },
                      imageUrl: url,
                      affiliateLink: '#',
                      cloneEnabled: true,
                      inStock: true,
                      sizes: ['XS', 'S', 'M', 'L', 'XL'],
                      colors: ['black', 'white', 'navy'],
                      productId: `product_${id}`,
                      povNodeId: id
                    }
                  ]}
                  onCloneItem={handleCloneItem}
                  onShopItem={handleShopItem}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Automatic Monetization Indicator */}
      {metadata?.povChainId && (
        <div className="mb-4 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
          <div className="flex items-center space-x-2 mb-2">
            <Zap className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-900">Auto-Monetization Active</span>
          </div>
          <div className="text-xs text-green-700 space-y-1">
            <div>• Affiliate links automatically embedded</div>
            <div>• Clone commerce enabled for all tagged items</div>
            <div>• Royalties distributed via smart contract</div>
            <div>• Licensed story pack available for brands</div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-10">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-3 tesla-transition hover-scale touch-target apple-hover ${
                liked ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
              }`}
            >
              <Heart className={`w-8 h-8 tesla-transition ${
                liked ? 'fill-current scale-110 drop-shadow-lg' : ''
              }`} />
              <span className="text-apple-body font-semibold">{likes + (liked && !isLiked ? 1 : 0)}</span>
            </button>
            
            <button
              onClick={handleComment}
              className="flex items-center space-x-3 text-gray-600 hover:text-gray-800 tesla-transition hover-scale touch-target apple-hover"
            >
              <MessageCircle className="w-8 h-8" />
              <span className="text-apple-body font-semibold">{comments}</span>
            </button>
            
            <button
              onClick={handleShare}
              className="flex items-center space-x-3 text-gray-600 hover:text-gray-800 tesla-transition hover-scale touch-target apple-hover"
            >
              <Share2 className="w-8 h-8" />
            </button>
          </div>
          
          <button
            onClick={handleSave}
            className={`p-3 rounded-2xl tesla-transition hover-scale touch-target apple-hover ${
              saved ? 'text-blue-500 bg-blue-50' : 'text-gray-600 hover:text-blue-500 hover:bg-blue-50'
            }`}
          >
            <Bookmark className={`w-8 h-8 tesla-transition ${
              saved ? 'fill-current' : ''
            }`} />
          </button>
        </div>
      </div>

      {/* Clone Commerce Checkout Modal */}
      {showCloneCheckout && selectedCloneItem && (
        <CloneCommerceCheckout
          item={selectedCloneItem}
          isOpen={showCloneCheckout}
          onClose={() => {
            setShowCloneCheckout(false);
            setSelectedCloneItem(null);
          }}
          onComplete={handleCloneComplete}
        />
      )}

      {/* AR Try-On Modal */}
      {showARTryOn && (
        <POVARTryOn
          isOpen={showARTryOn}
          onClose={() => setShowARTryOn(false)}
          productId={`product_${id}`}
          productName={title}
          productImage={url}
          povNodeId={id}
        />
      )}

      {/* 360° POV Modal */}
      {show360POV && (
        <Shoppable360POV
          isOpen={show360POV}
          onClose={() => setShow360POV(false)}
          productId={`product_${id}`}
          productName={title}
          povNodeId={id}
          onCloneItem={handleCloneItem}
        />
      )}
    </div>
  );
};