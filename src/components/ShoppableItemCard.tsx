import React from 'react';
import { ShoppingCart, Heart, Users, Star, TrendingUp, ExternalLink } from 'lucide-react';

interface ShoppableItem {
  id: string;
  item_name: string;
  item_description?: string;
  item_type: string;
  price: number;
  original_price?: number;
  discount_percentage?: number;
  source_type: string;
  clone_tree_depth?: number;
  wardrobe_ai_tagged?: boolean;
  is_bookable?: boolean;
  booking_platform?: string;
  purchased_by_peers?: string[];
  peer_review_count?: number;
  peer_review_avg_rating?: number;
  brand_name?: string;
  image_urls?: string[];
  in_stock?: boolean;
}

interface ShoppableItemCardProps {
  item: ShoppableItem;
  onAddToCart?: (itemId: string) => void;
  onViewDetails?: (itemId: string) => void;
  compact?: boolean;
  className?: string;
}

export const ShoppableItemCard: React.FC<ShoppableItemCardProps> = ({
  item,
  onAddToCart,
  onViewDetails,
  compact = false,
  className = ''
}) => {
  const getSourceBadge = (source: string) => {
    const badges: Record<string, { label: string; color: string; icon?: JSX.Element }> = {
      clone_tree: { label: `Clone Tree (L${item.clone_tree_depth})`, color: 'bg-purple-500' },
      wardrobe_ai: { label: 'Wardrobe AI', color: 'bg-blue-500' },
      service_marketplace: { label: item.booking_platform || 'Service', color: 'bg-green-500' },
      direct: { label: 'Direct', color: 'bg-gray-500' }
    };
    return badges[source] || badges.direct;
  };

  const sourceBadge = getSourceBadge(item.source_type);
  const hasDiscount = item.original_price && item.original_price > item.price;
  const peerCount = item.purchased_by_peers?.length || 0;

  if (compact) {
    return (
      <div className={`bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow hover:shadow-lg transition-all ${className}`}>
        <div className="flex gap-3 p-3">
          {/* Image */}
          <div className="w-20 h-20 flex-shrink-0 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
            {item.image_urls && item.image_urls[0] ? (
              <img src={item.image_urls[0]} alt={item.item_name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <ShoppingCart className="w-8 h-8 text-gray-400" />
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm text-gray-900 dark:text-white truncate">
              {item.item_name}
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
              {item.brand_name}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="font-bold text-gray-900 dark:text-white">
                ${item.price}
              </span>
              {hasDiscount && (
                <span className="text-xs text-gray-500 line-through">
                  ${item.original_price}
                </span>
              )}
            </div>
          </div>

          {/* Action */}
          <button
            onClick={() => onAddToCart?.(item.id)}
            className="flex-shrink-0 w-10 h-10 rounded-lg bg-purple-500 text-white flex items-center justify-center hover:bg-purple-600 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all ${className}`}>
      {/* Image */}
      <div className="relative aspect-square bg-gray-200 dark:bg-gray-700">
        {item.image_urls && item.image_urls[0] ? (
          <img src={item.image_urls[0]} alt={item.item_name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ShoppingCart className="w-16 h-16 text-gray-400" />
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <div className={`${sourceBadge.color} text-white px-2 py-1 rounded-full text-xs font-medium`}>
            {sourceBadge.label}
          </div>
          {hasDiscount && (
            <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              {item.discount_percentage}% OFF
            </div>
          )}
          {item.wardrobe_ai_tagged && (
            <div className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              AI Match
            </div>
          )}
        </div>

        {/* Stock Status */}
        {!item.in_stock && (
          <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
            <span className="text-white font-semibold text-lg">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Brand & Title */}
        <div>
          {item.brand_name && (
            <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide">
              {item.brand_name}
            </p>
          )}
          <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2">
            {item.item_name}
          </h3>
        </div>

        {/* Description */}
        {item.item_description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
            {item.item_description}
          </p>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-gray-900 dark:text-white">
            ${item.price}
          </span>
          {hasDiscount && (
            <>
              <span className="text-sm text-gray-500 line-through">
                ${item.original_price}
              </span>
              <span className="text-sm text-red-500 font-semibold">
                Save ${(item.original_price! - item.price).toFixed(2)}
              </span>
            </>
          )}
        </div>

        {/* Social Proof */}
        {(peerCount > 0 || (item.peer_review_count && item.peer_review_count > 0)) && (
          <div className="flex items-center gap-4 py-2 border-t border-gray-200 dark:border-gray-700">
            {peerCount > 0 && (
              <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                <Users className="w-4 h-4" />
                <span>{peerCount} friends bought this</span>
              </div>
            )}
            {item.peer_review_count && item.peer_review_count > 0 && (
              <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                <Star className="w-4 h-4 text-yellow-500" fill="currentColor" />
                <span>{item.peer_review_avg_rating?.toFixed(1)} ({item.peer_review_count})</span>
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => onAddToCart?.(item.id)}
            disabled={!item.in_stock}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{item.is_bookable ? 'Book Now' : 'Add to Cart'}</span>
          </button>
          <button
            onClick={() => onViewDetails?.(item.id)}
            className="px-4 py-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-lg hover:border-purple-500 transition-all"
          >
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShoppableItemCard;
