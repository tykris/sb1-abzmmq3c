import React, { useState, useRef, useEffect } from 'react';
import { ShoppingBag, Tag, Star, Zap, Eye, DollarSign, Plus, X, ChevronLeft, ChevronRight, Cpu, Wifi, Database } from 'lucide-react';
import { ManualProductTaggingForm } from './ManualProductTaggingForm';
import { AuthenticityConfidenceMeter } from './AuthenticityConfidenceMeter';
import { VerifiedPurchaseBadge } from './VerifiedPurchaseBadge';
import { useInteractionTracker } from '../hooks/useInteractionTracker';

interface WardrobeTag {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: 'USD' | 'tokens';
  position: { x: number; y: number };
  imageUrl: string;
  affiliateLink: string;
  cloneEnabled: boolean;
  inStock: boolean;
  sizes: string[];
  colors: string[];
  culturalOrigin?: string;
  productId: string;
  povNodeId: string;
  cloneGeneration?: number;
  originalCloneId?: string;
  viralScore?: number;
  resaleListings?: number;
}

interface WardrobeAITaggingProps {
  mediaUrl: string;
  mediaType: 'video' | 'image';
  tags: WardrobeTag[];
  onCloneItem: (tagId: string, size?: string, color?: string) => void;
  onShopItem: (tagId: string) => void;
  onViewInCloset?: (tagId: string) => void;
  onAddManualTag?: (tagData: any) => void;
  isCreator?: boolean;
  className?: string;
}

export const WardrobeAITagging: React.FC<WardrobeAITaggingProps> = ({
  mediaUrl,
  mediaType,
  tags,
  onCloneItem,
  onShopItem,
  onViewInCloset,
  onAddManualTag,
  isCreator = false,
  className = ''
}) => {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [showAllTags, setShowAllTags] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [overlappingTags, setOverlappingTags] = useState<WardrobeTag[]>([]);
  const [currentOverlapIndex, setCurrentOverlapIndex] = useState(0);
  const [impressionLogged, setImpressionLogged] = useState<Set<string>>(new Set());
  const [aiProcessingStatus, setAiProcessingStatus] = useState<'scanning' | 'matching' | 'ready'>('ready');
  const [skuMatchConfidence, setSkuMatchConfidence] = useState<Record<string, number>>({});
  const [realTimePricing, setRealTimePricing] = useState<Record<string, number>>({});
  const [showManualTagging, setShowManualTagging] = useState(false);
  const [manualTagPosition, setManualTagPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { trackImpression, trackHotspotView, trackCloneAttempt } = useInteractionTracker();

  // Simulate real-time Wardrobe AI™ processing
  useEffect(() => {
    if (tags.length > 0) {
      simulateAIProcessing();
    }
  }, [tags]);

  const simulateAIProcessing = async () => {
    setAiProcessingStatus('scanning');
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setAiProcessingStatus('matching');
    // Simulate SKU matching with confidence scores
    const confidenceScores: Record<string, number> = {};
    const pricingUpdates: Record<string, number> = {};
    
    tags.forEach(tag => {
      confidenceScores[tag.id] = 0.85 + Math.random() * 0.14; // 85-99% confidence
      pricingUpdates[tag.id] = tag.price + (Math.random() - 0.5) * 20; // ±$20 price variation
    });
    
    setSkuMatchConfidence(confidenceScores);
    setRealTimePricing(pricingUpdates);
    
    await new Promise(resolve => setTimeout(resolve, 600));
    setAiProcessingStatus('ready');
  };

  // Auto-detect overlapping tags at same position
  useEffect(() => {
    if (activeTag) {
      const activeTagData = tags.find(t => t.id === activeTag);
      if (activeTagData) {
        const overlapping = tags.filter(tag => 
          Math.abs(tag.position.x - activeTagData.position.x) < 5 &&
          Math.abs(tag.position.y - activeTagData.position.y) < 5
        );
        setOverlappingTags(overlapping);
        setCurrentOverlapIndex(overlapping.findIndex(t => t.id === activeTag));
      }
    }
  }, [activeTag, tags]);

  const handleTagClick = (tagId: string) => {
    setActiveTag(activeTag === tagId ? null : tagId);
    
    const tag = tags.find(t => t.id === tagId);
    if (tag) {
      // Track hotspot view for analytics
      trackHotspotView(tag.povNodeId, tag.position, tag.productId);
    }
    
    if (!impressionLogged.has(tagId)) {
      // Log impression event for Wardrobe AI™ Service
      trackImpression(tagId, 'product', `impression_${Date.now()}`);
      setImpressionLogged(prev => new Set(prev).add(tagId));
    }
  };

  const handleClone = (tag: WardrobeTag) => {
    onCloneItem(tag.id, selectedSize, selectedColor);
    setActiveTag(null);
    setSelectedSize('');
    setSelectedColor('');
  };

  const handleShop = (tag: WardrobeTag) => {
    onShopItem(tag.id);
    // Open affiliate link in new tab
    window.open(tag.affiliateLink, '_blank');
  };

  const handleViewInCloset = (tag: WardrobeTag) => {
    onViewInCloset?.(tag.id);
  };

  const handleOverlapNavigation = (direction: 'prev' | 'next') => {
    if (overlappingTags.length <= 1) return;
    
    let newIndex;
    if (direction === 'prev') {
      newIndex = currentOverlapIndex > 0 ? currentOverlapIndex - 1 : overlappingTags.length - 1;
    } else {
      newIndex = currentOverlapIndex < overlappingTags.length - 1 ? currentOverlapIndex + 1 : 0;
    }
    
    setCurrentOverlapIndex(newIndex);
    setActiveTag(overlappingTags[newIndex].id);
  };

  const handleMediaClick = (event: React.MouseEvent) => {
    if (!isCreator) return;
    
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    
    setManualTagPosition({ x, y });
    setShowManualTagging(true);
  };

  const handleAddManualTag = (tagData: any) => {
    // Convert ManualTagData to WardrobeTag format
    const wardrobeTag: WardrobeTag = {
      id: tagData.id,
      name: tagData.name,
      brand: tagData.brand,
      price: tagData.price || 0,
      currency: tagData.currency as 'USD' | 'tokens' || 'USD',
      position: tagData.position,
      imageUrl: tagData.imageUrl || 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
      affiliateLink: tagData.productUrl || '#',
      cloneEnabled: !!tagData.skuId, // Enable cloning if SKU matched
      inStock: true, // Default to true for manual tags
      sizes: ['XS', 'S', 'M', 'L', 'XL'], // Default sizes
      colors: ['black', 'white', 'navy'], // Default colors
      productId: tagData.skuId || `manual_${tagData.id}`,
      povNodeId: 'current_pov_node',
      type: 'manual',
      provenance: tagData.source === 'receipt' ? 'creator_tagged_with_suggestion' : 
                  tagData.source === 'catalog' ? 'creator_tagged_with_suggestion' :
                  'creator_tagged_freeform',
      skuId: tagData.skuId,
      url: tagData.productUrl,
      brandId: tagData.brandId,
      confidence: tagData.confidence,
      creatorId: 'demo-user',
      timestamp: Date.now(),
      receiptRef: tagData.receiptRef,
      verifiedPurchase: !!tagData.receiptRef
    };

    if (onAddManualTag) {
      onAddManualTag(wardrobeTag);
    }
    setShowManualTagging(false);
  };

  const getCurrentTag = () => {
    if (overlappingTags.length > 0) {
      return overlappingTags[currentOverlapIndex];
    }
    return tags.find(t => t.id === activeTag);
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Media Display */}
      <div className="relative">
        {mediaType === 'video' ? (
          <video
            src={mediaUrl}
            className="w-full aspect-[9/16] object-cover rounded-2xl"
            controls
            muted
            onClick={handleMediaClick}
          />
        ) : (
          <img
            src={mediaUrl}
            alt="Tagged content"
            className="w-full aspect-[9/16] object-cover rounded-2xl"
            onClick={handleMediaClick}
          />
        )}

        {/* Wardrobe AI™ Hot-spots */}
        {(showAllTags || activeTag) && tags.map((tag) => (
          <button
            key={tag.id}
            onClick={() => handleTagClick(tag.id)}
            className={`absolute w-8 h-8 rounded-full border-2 flex items-center justify-center hover:scale-110 transition-all duration-200 shadow-lg relative ${
              activeTag === tag.id 
                ? 'bg-purple-500 border-purple-600 animate-pulse' 
                : 'bg-white border-purple-500 hover:bg-purple-50'
            }`}
            style={{
              left: `${tag.position.x}%`,
              top: `${tag.position.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <ShoppingBag className={`w-4 h-4 ${
              activeTag === tag.id ? 'text-white' : 'text-purple-600'
            }`} />
            
            {/* Creator Tagged Indicator */}
            {tag.type === 'manual' && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center border border-white">
                <Tag className="w-2 h-2 text-white" />
              </div>
            )}
            
            {/* Pulse animation for new tags */}
            {!impressionLogged.has(tag.id) && (
              <div className="absolute inset-0 bg-purple-500 rounded-full animate-ping opacity-75" />
            )}
          </button>
        ))}

        {/* Toggle Tags Button */}
        <button
          onClick={() => setShowAllTags(!showAllTags)}
          className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full flex items-center space-x-2 hover:bg-black/70 transition-colors"
        >
          <Tag className="w-4 h-4" />
          <span className="text-sm font-medium">
            {showAllTags ? 'Hide Tags' : `${tags.length} Items`}
          </span>
        </button>

        {/* Manual Tagging Button for Creators */}
        {isCreator && (
          <button
            onClick={() => setShowManualTagging(true)}
            className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full flex items-center space-x-2 hover:bg-black/70 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">Add Tag</span>
          </button>
        )}

        {/* Wardrobe AI™ Badge */}
        <div className="absolute top-4 left-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-2 rounded-full flex items-center space-x-2 shadow-lg">
          <Zap className="w-4 h-4" />
          <span className="text-sm font-bold">Wardrobe AI™</span>
          <div className={`w-2 h-2 rounded-full ${
            aiProcessingStatus === 'scanning' ? 'bg-yellow-300 animate-pulse' :
            aiProcessingStatus === 'matching' ? 'bg-blue-300 animate-pulse' :
            'bg-green-300'
          }`} />
        </div>
        
        {/* Frictionless Shopping Indicator */}
        <div className="absolute top-16 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-2 rounded-lg flex items-center space-x-2">
          <ShoppingBag className="w-4 h-4" />
          <span className="text-sm font-medium">Tap any item to shop instantly</span>
        </div>
        
        {/* AI Processing Status */}
        {aiProcessingStatus !== 'ready' && (
          <div className="absolute top-16 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-2 rounded-lg flex items-center space-x-2">
            <Cpu className="w-4 h-4 animate-pulse" />
            <span className="text-sm">
              {aiProcessingStatus === 'scanning' ? 'Computer Vision Scanning...' : 'SKU Matching...'}
            </span>
          </div>
        )}
      </div>

      {/* Manual Product Tagging Form */}
      <ManualProductTaggingForm
        isOpen={showManualTagging}
        onClose={() => setShowManualTagging(false)}
        onAddTag={handleAddManualTag}
        position={manualTagPosition}
        mediaUrl={mediaUrl}
        mediaType={mediaType}
      />

      {/* Active Tag Card */}
      {activeTag && (
        <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl border border-gray-100 animate-slide-up">
          {(() => {
            const tag = getCurrentTag();
            if (!tag) return null;

            return (
              <>
                <div className="p-6">
                  {/* Overlap Navigation */}
                  {overlappingTags.length > 1 && (
                    <div className="flex items-center justify-between mb-4">
                      <button
                        onClick={() => handleOverlapNavigation('prev')}
                        className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-sm text-gray-600">
                        {currentOverlapIndex + 1} of {overlappingTags.length} items
                      </span>
                      <button
                        onClick={() => handleOverlapNavigation('next')}
                        className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={tag.imageUrl}
                        alt={tag.name}
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                      <div>
                        <h3 className="font-bold text-gray-900">{tag.name}</h3>
                        <p className="text-gray-600">{tag.brand}</p>
                        <div className="text-lg font-bold text-purple-600">
                          {tag.currency === 'USD' ? '$' : ''}{tag.price}
                          {tag.currency === 'tokens' ? ' tokens' : ''}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveTag(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="mb-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Database className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-900">Wardrobe AI™ Analysis</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Wifi className="w-3 h-3 text-green-500" />
                        <span className="text-xs text-green-600">Live</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <div className="text-blue-700 font-medium">SKU Match:</div>
                        <div className="text-blue-600">{Math.round((skuMatchConfidence[tag.id] || 0.9) * 100)}%</div>
                      </div>
                      <div>
                        <div className="text-blue-700 font-medium">Live Price:</div>
                        <div className="text-blue-600">${Math.round(realTimePricing[tag.id] || tag.price)}</div>
                      </div>
                    </div>
                    <div className="mt-2 text-xs text-blue-700">
                      Computer Vision + Product Catalogue Integration
                    </div>
                  </div>

                  {/* Authenticity Confidence Meter */}
                  <div className="mb-4">
                    <AuthenticityConfidenceMeter
                      productId={tag.productId}
                      tagData={{
                        name: tag.name,
                        brand: tag.brand,
                        imageUrl: tag.imageUrl,
                        provenance: tag.provenance || 'ai_computer_vision',
                        receiptRef: tag.receiptRef,
                        skuId: tag.skuId,
                        confidence: skuMatchConfidence[tag.id] || 0.9
                      }}
                    />
                  </div>

                  {/* Verified Purchase Badge */}
                  <div className="mb-4">
                    <VerifiedPurchaseBadge
                      productId={tag.productId}
                      productName={tag.name}
                      brand={tag.brand}
                      hasReceipt={!!tag.receiptRef}
                      receiptRef={tag.receiptRef}
                      isCreator={isCreator}
                      onVerificationUpdate={(verified, newReceiptRef) => {
                        console.log('Verification updated:', { verified, newReceiptRef });
                        // In production, this would update the tag data
                      }}
                    />
                  </div>
                  {/* Clone Generation Info */}
                  {tag.cloneGeneration && (
                    <div className="mb-4 p-3 bg-purple-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-purple-900">
                          Clone Generation {tag.cloneGeneration}
                        </span>
                        {tag.viralScore && (
                          <div className="flex items-center space-x-1">
                            <Star className="w-3 h-3 text-yellow-500" />
                            <span className="text-sm text-purple-700">{tag.viralScore} viral score</span>
                          </div>
                        )}
                      </div>
                      {tag.resaleListings && tag.resaleListings > 0 && (
                        <div className="text-xs text-purple-700 mt-1">
                          {tag.resaleListings} resale listings available
                        </div>
                      )}
                    </div>
                  )}

                  {/* Size Selection */}
                  {tag.sizes.length > 0 && (
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
                      <div className="flex flex-wrap gap-2">
                        {tag.sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`px-3 py-2 rounded-lg border transition-colors ${
                              selectedSize === size
                                ? 'border-purple-500 bg-purple-50 text-purple-700'
                                : 'border-gray-300 hover:border-gray-400'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Color Selection */}
                  {tag.colors.length > 0 && (
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                      <div className="flex flex-wrap gap-2">
                        {tag.colors.map((color) => (
                          <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className={`px-3 py-2 rounded-lg border transition-colors capitalize ${
                              selectedColor === color
                                ? 'border-purple-500 bg-purple-50 text-purple-700'
                                : 'border-gray-300 hover:border-gray-400'
                            }`}
                          >
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Cultural Origin */}
                  {tag.culturalOrigin && (
                    <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                      <div className="text-sm font-medium text-blue-900">Cultural Heritage</div>
                      <div className="text-sm text-blue-700">{tag.culturalOrigin}</div>
                    </div>
                  )}

                  {/* Stock Status */}
                  <div className="mb-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      tag.inStock 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {tag.inStock ? '✓ In Stock' : '⚠ Out of Stock'}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <div className="flex space-x-3">
                      {tag.cloneEnabled && (
                        <button
                          onClick={() => {
                            trackCloneAttempt(tag.povNodeId, tag.productId, {
                              price: tag.price,
                              brand: tag.brand,
                              inStock: tag.inStock
                            });
                            onCloneItem(tag.id, selectedSize, selectedColor);
                          }}
                          disabled={!tag.inStock}
                          className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium flex items-center justify-center space-x-2"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Clone This Look</span>
                        </button>
                      )}
                      <button
                        onClick={() => {
                          trackInteraction(tag.povNodeId, 'product', 'view', {
                            productSKU: tag.productId,
                            affiliateClick: true
                          });
                          handleShop(tag);
                        }}
                        className="flex-1 border border-purple-600 text-purple-600 py-3 rounded-xl hover:bg-purple-50 transition-colors font-medium flex items-center justify-center space-x-2"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Shop Now</span>
                      </button>
                    </div>

                    {/* View in Closet Option */}
                    {onViewInCloset && (
                      <button
                        onClick={() => handleViewInCloset(tag)}
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg transition-colors font-medium flex items-center justify-center space-x-2"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View in Digital Closet</span>
                      </button>
                    )}
                  </div>

                  {/* Real-time Price/Stock Info */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-gray-700">System Status</span>
                        <div className="flex items-center space-x-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-xs text-green-600">All Systems Active</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="text-center">
                          <div className="text-purple-600 font-medium">Wardrobe AI™</div>
                          <div className="text-gray-600">SKU Matched</div>
                        </div>
                        <div className="text-center">
                          <div className="text-blue-600 font-medium">Clone Commerce™</div>
                          <div className="text-gray-600">Engine Ready</div>
                        </div>
                        <div className="text-center">
                          <div className="text-green-600 font-medium">Smart Contract</div>
                          <div className="text-gray-600">Standby</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-2 text-xs text-gray-500 text-center">
                  Frictionless shopping experience powered by integrated AI services
                </div>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
};