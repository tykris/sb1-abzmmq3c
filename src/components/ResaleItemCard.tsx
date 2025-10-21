import React, { useState } from 'react';
import { Heart, MessageCircle, MapPin, Clock, Star, Tag, TrendingUp, User, Globe } from 'lucide-react';
import { ResaleItem } from '../types/marketplace';

interface ResaleItemCardProps {
  item: ResaleItem;
  onPurchase: (itemId: string) => void;
  onMakeOffer: (itemId: string, price: number, message?: string) => void;
  onLike?: (itemId: string) => void;
  showTasteMatch?: boolean;
  isOwner?: boolean;
}

export const ResaleItemCard: React.FC<ResaleItemCardProps> = ({
  item,
  onPurchase,
  onMakeOffer,
  onLike,
  showTasteMatch = true,
  isOwner = false
}) => {
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerPrice, setOfferPrice] = useState(Math.round(item.resalePrice * 0.9));
  const [offerMessage, setOfferMessage] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  const getConditionColor = (condition: ResaleItem['condition']) => {
    switch (condition) {
      case 'new': return 'bg-green-100 text-green-700';
      case 'like_new': return 'bg-blue-100 text-blue-700';
      case 'good': return 'bg-yellow-100 text-yellow-700';
      case 'fair': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleMakeOffer = () => {
    onMakeOffer(item.id, offerPrice, offerMessage);
    setShowOfferModal(false);
    setOfferMessage('');
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike?.(item.id);
  };

  const discountPercentage = Math.round(((item.originalPrice - item.resalePrice) / item.originalPrice) * 100);

  return (
    <>
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-200 border border-gray-100">
        {/* Image */}
        <div className="relative h-64">
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col space-y-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getConditionColor(item.condition)}`}>
              {item.condition.replace('_', ' ')}
            </span>
            {discountPercentage > 0 && (
              <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                -{discountPercentage}%
              </span>
            )}
          </div>

          {/* Taste Match Score */}
          {showTasteMatch && (
            <div className="absolute top-3 right-3 bg-purple-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
              <TrendingUp className="w-3 h-3" />
              <span>{Math.round(item.tasteMatchScore * 100)}% match</span>
            </div>
          )}

          {/* Like Button */}
          <button
            onClick={handleLike}
            className="absolute bottom-3 right-3 w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg"
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''} text-white`} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </div>
          </div>

          {/* Brand and Size */}
          <div className="flex items-center space-x-4 mb-3 text-sm">
            <span className="font-medium text-gray-900">{item.brand}</span>
            <span className="text-gray-600">Size {item.size}</span>
            <span className="text-gray-600">Worn {item.wearCount}x</span>
            {item.sellerReputationScore && (
              <div className="flex items-center space-x-1">
                <Star className="w-3 h-3 text-yellow-500" />
                <span className="text-gray-600">{item.sellerReputationScore}/100</span>
              </div>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-2xl font-bold text-purple-600">${item.resalePrice}</div>
              {item.originalPrice > item.resalePrice && (
                <div className="text-sm text-gray-500 line-through">${item.originalPrice}</div>
              )}
            </div>
            {item.negotiable && (
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                Negotiable
              </span>
            )}
          </div>

          {/* Location and Shipping */}
          <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>{item.location}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{item.shippingOptions.includes('express') ? 'Fast shipping' : 'Standard shipping'}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs flex items-center space-x-1"
              >
                <Tag className="w-3 h-3" />
                <span>{tag}</span>
              </span>
            ))}
          </div>

          {(item.culturalRelevanceScore || item.seasonalDemandScore) && (
            <div className="flex items-center space-x-2 mb-4">
              {item.culturalRelevanceScore && item.culturalRelevanceScore > 0.8 && (
                <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                  <Globe className="w-3 h-3" />
                  <span>Culturally Trending</span>
                </span>
              )}
              {item.seasonalDemandScore && item.seasonalDemandScore > 0.8 && (
                <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>High Seasonal Demand</span>
                </span>
              )}
            </div>
          )}

          {/* AI Recommendation Reasons */}
          {showTasteMatch && item.aiRecommendationReason.length > 0 && (
            <div className="bg-purple-50 rounded-lg p-3 mb-4">
              <div className="text-sm font-medium text-purple-900 mb-2">Why this matches you:</div>
              <div className="space-y-1">
                {item.aiRecommendationReason.slice(0, 2).map((reason, index) => (
                  <div key={index} className="flex items-start space-x-2 text-sm text-purple-700">
                    <div className="w-1 h-1 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>{reason}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          {!isOwner && (
            <div className="flex space-x-3">
              {item.negotiable ? (
                <>
                  <button
                    onClick={() => setShowOfferModal(true)}
                    className="flex-1 border border-purple-600 text-purple-600 py-3 rounded-lg hover:bg-purple-50 transition-colors font-medium"
                  >
                    Make Offer
                  </button>
                  <button
                    onClick={() => onPurchase(item.id)}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium"
                  >
                    Buy Now
                  </button>
                </>
              ) : (
                <button
                  onClick={() => onPurchase(item.id)}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium"
                >
                  Buy Now
                </button>
              )}
            </div>
          )}

          {/* Seller Info */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <User className="w-4 h-4" />
              <span>Listed {item.listedAt.toLocaleDateString()}</span>
              {item.trendingScore > 0.8 && (
                <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-medium ml-auto">
                  Trending
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Make Offer Modal */}
      {showOfferModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Make an Offer</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Offer Price
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                    <input
                      type="number"
                      value={offerPrice}
                      onChange={(e) => setOfferPrice(parseInt(e.target.value) || 0)}
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      min={Math.round(item.resalePrice * 0.5)}
                      max={item.resalePrice}
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Listed price: ${item.resalePrice}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message (optional)
                  </label>
                  <textarea
                    value={offerMessage}
                    onChange={(e) => setOfferMessage(e.target.value)}
                    placeholder="Hi! I love this piece and would like to make an offer..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowOfferModal(false)}
                  className="flex-1 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleMakeOffer}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium"
                >
                  Send Offer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};