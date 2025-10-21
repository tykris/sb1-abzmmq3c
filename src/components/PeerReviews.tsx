import React, { useState } from 'react';
import { Star, ThumbsUp, Camera, Shield, CheckCircle, Eye, MapPin, Calendar, Award } from 'lucide-react';

interface PeerReview {
  id: string;
  reviewer: {
    id: string;
    name: string;
    avatar: string;
    credibilityScore: number;
    badges: string[];
    reviewCount: number;
  };
  target: {
    type: 'place' | 'product' | 'service' | 'event' | 'experience';
    id: string;
    name: string;
    category: string;
    imageUrl: string;
    location?: string;
  };
  review: {
    rating: number;
    title: string;
    text: string;
    timestamp: string;
    verified: boolean;
  };
  evidence: {
    photos: string[];
    videos: string[];
    receipt?: boolean;
    visited?: boolean;
  };
  engagement: {
    helpful: number;
    replies: number;
    saves: number;
  };
  trustSignals: {
    verifiedPurchase: boolean;
    verifiedVisit: boolean;
    photographic: boolean;
    localExpert: boolean;
  };
}

export const PeerReviews: React.FC = () => {
  const [reviews] = useState<PeerReview[]>([
    {
      id: 'review_1',
      reviewer: {
        id: 'reviewer_1',
        name: 'Amara Okonkwo',
        avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100',
        credibilityScore: 967,
        badges: ['Local Expert', 'Verified Visitor', 'Top Reviewer'],
        reviewCount: 234
      },
      target: {
        type: 'place',
        id: 'place_1',
        name: 'Sky Lounge Lagos',
        category: 'Rooftop Dining',
        imageUrl: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
        location: 'Victoria Island, Lagos'
      },
      review: {
        rating: 5,
        title: 'Best rooftop experience in Lagos, hands down',
        text: 'Visited last weekend for my birthday dinner. The sunset views over the lagoon are breathtaking, service was impeccable, and the fusion menu exceeded expectations. Book the corner table near the bar for the best views. Worth every naira.',
        timestamp: '3 days ago',
        verified: true
      },
      evidence: {
        photos: [
          'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=400',
          'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=400',
          'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=400'
        ],
        videos: [],
        receipt: true,
        visited: true
      },
      engagement: {
        helpful: 189,
        replies: 23,
        saves: 67
      },
      trustSignals: {
        verifiedPurchase: true,
        verifiedVisit: true,
        photographic: true,
        localExpert: true
      }
    },
    {
      id: 'review_2',
      reviewer: {
        id: 'reviewer_2',
        name: 'Sophie Chen',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
        credibilityScore: 934,
        badges: ['Fashion Expert', 'Verified Purchase', 'Trendsetter'],
        reviewCount: 156
      },
      target: {
        type: 'product',
        id: 'product_1',
        name: 'The Row Margaux Bag',
        category: 'Luxury Handbag',
        imageUrl: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
        location: 'Online'
      },
      review: {
        rating: 5,
        title: 'Investment piece that lives up to the hype',
        text: 'After months of consideration, finally pulled the trigger. The craftsmanship is extraordinary—every stitch is perfect. Size 15 is ideal for daily use (laptop, wallet, essentials). Leather patina developing beautifully after 3 months. Zero regrets.',
        timestamp: '1 week ago',
        verified: true
      },
      evidence: {
        photos: [
          'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
          'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400'
        ],
        videos: [],
        receipt: true,
        visited: false
      },
      engagement: {
        helpful: 312,
        replies: 45,
        saves: 234
      },
      trustSignals: {
        verifiedPurchase: true,
        verifiedVisit: false,
        photographic: true,
        localExpert: false
      }
    },
    {
      id: 'review_3',
      reviewer: {
        id: 'reviewer_3',
        name: 'Marcus Johnson',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
        credibilityScore: 892,
        badges: ['Sneakerhead', 'Verified Purchase', 'Early Adopter'],
        reviewCount: 189
      },
      target: {
        type: 'service',
        id: 'service_1',
        name: 'StockX Authentication',
        category: 'Sneaker Verification',
        imageUrl: 'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=800',
        location: 'Global'
      },
      review: {
        rating: 4,
        title: 'Reliable but slower than advertised',
        text: 'Used StockX for 3 purchases this year. Authentication is thorough and legitimate—received detailed reports each time. Main issue: shipping took 12-14 days vs promised 7-10. Customer service responsive when I inquired. Still trust them over other platforms.',
        timestamp: '2 weeks ago',
        verified: true
      },
      evidence: {
        photos: [
          'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=400'
        ],
        videos: [],
        receipt: true,
        visited: false
      },
      engagement: {
        helpful: 256,
        replies: 34,
        saves: 112
      },
      trustSignals: {
        verifiedPurchase: true,
        verifiedVisit: false,
        photographic: true,
        localExpert: false
      }
    }
  ]);

  const [helpfulReviews, setHelpfulReviews] = useState<Set<string>>(new Set());

  const handleHelpful = (reviewId: string) => {
    setHelpfulReviews(prev => {
      const newSet = new Set(prev);
      if (newSet.has(reviewId)) {
        newSet.delete(reviewId);
      } else {
        newSet.add(reviewId);
      }
      return newSet;
    });
  };

  const getCredibilityColor = (score: number) => {
    if (score >= 950) return 'text-green-600 dark:text-green-400';
    if (score >= 900) return 'text-blue-600 dark:text-blue-400';
    if (score >= 850) return 'text-purple-600 dark:text-purple-400';
    return 'text-gray-600 dark:text-gray-400';
  };

  const getTargetIcon = (type: string) => {
    switch (type) {
      case 'place':
        return MapPin;
      case 'event':
        return Calendar;
      case 'product':
      case 'service':
      default:
        return Star;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-500" />
            Peer Reviews
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Verified cultural feedback from trusted reviewers
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => {
          const isHelpful = helpfulReviews.has(review.id);
          const TargetIcon = getTargetIcon(review.target.type);
          const credibilityColor = getCredibilityColor(review.reviewer.credibilityScore);

          return (
            <div
              key={review.id}
              className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="p-4">
                <div className="flex items-start gap-3 mb-4">
                  <img
                    src={review.reviewer.avatar}
                    alt={review.reviewer.name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-amber-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-gray-900 dark:text-white">
                        {review.reviewer.name}
                      </p>
                      {review.review.verified && (
                        <CheckCircle className="w-4 h-4 text-blue-500" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className={`w-4 h-4 ${credibilityColor}`} />
                      <span className={`text-sm font-bold ${credibilityColor}`}>
                        {review.reviewer.credibilityScore}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        · {review.reviewer.reviewCount} reviews
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {review.reviewer.badges.map((badge) => (
                        <span
                          key={badge}
                          className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded-full text-xs font-semibold"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {review.review.timestamp}
                  </span>
                </div>

                <div className="mb-4">
                  <div className="flex items-start gap-3">
                    <img
                      src={review.target.imageUrl}
                      alt={review.target.name}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <TargetIcon className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {review.target.name}
                        </p>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                        {review.target.category}
                      </p>
                      {review.target.location && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {review.target.location}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < review.review.rating
                              ? 'fill-amber-500 text-amber-500'
                              : 'text-gray-300 dark:text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {review.review.title}
                  </h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {review.review.text}
                  </p>
                </div>

                {review.evidence.photos.length > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Camera className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                        Photo Evidence
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {review.evidence.photos.map((photo, index) => (
                        <img
                          key={index}
                          src={photo}
                          alt={`Evidence ${index + 1}`}
                          className="w-full aspect-square rounded-lg object-cover cursor-pointer hover:opacity-90 transition-opacity"
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex flex-wrap gap-2">
                    {review.trustSignals.verifiedPurchase && (
                      <div className="flex items-center gap-1 bg-green-50 dark:bg-green-900/20 px-3 py-1.5 rounded-full">
                        <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                        <span className="text-xs font-semibold text-green-700 dark:text-green-300">
                          Verified Purchase
                        </span>
                      </div>
                    )}
                    {review.trustSignals.verifiedVisit && (
                      <div className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-full">
                        <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                          Verified Visit
                        </span>
                      </div>
                    )}
                    {review.trustSignals.photographic && (
                      <div className="flex items-center gap-1 bg-purple-50 dark:bg-purple-900/20 px-3 py-1.5 rounded-full">
                        <Camera className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">
                          Photo Evidence
                        </span>
                      </div>
                    )}
                    {review.trustSignals.localExpert && (
                      <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-900/20 px-3 py-1.5 rounded-full">
                        <Award className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                          Local Expert
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <button
                    onClick={() => handleHelpful(review.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all ${
                      isHelpful
                        ? 'bg-amber-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span className="text-sm">
                      {isHelpful ? 'Helpful!' : 'Helpful'} ({review.engagement.helpful + (isHelpful ? 1 : 0)})
                    </span>
                  </button>

                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{review.engagement.replies}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      <span>{review.engagement.saves}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
