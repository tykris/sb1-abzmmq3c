import React, { useState } from 'react';
import { Star, ThumbsUp, CheckCircle, ChevronDown, ChevronUp, Camera } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  photos?: string[];
  helpfulCount: number;
  createdAt: string;
  size?: string;
  color?: string;
}

interface PeerReviewsSectionProps {
  productId: string;
  reviews: Review[];
  avgRating: number;
  totalReviews: number;
  onSubmitReview?: (review: Partial<Review>) => void;
  onMarkHelpful?: (reviewId: string) => void;
}

const PeerReviewsSection: React.FC<PeerReviewsSectionProps> = ({
  reviews,
  avgRating,
  totalReviews,
  onSubmitReview,
  onMarkHelpful
}) => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [sortBy, setSortBy] = useState<'recent' | 'helpful' | 'rating'>('recent');
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [expandedReviews, setExpandedReviews] = useState<Set<string>>(new Set());

  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    comment: '',
    size: '',
    color: ''
  });

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: (reviews.filter(r => r.rating === rating).length / totalReviews) * 100
  }));

  const sortedReviews = [...reviews]
    .filter(r => filterRating === null || r.rating === filterRating)
    .sort((a, b) => {
      if (sortBy === 'helpful') return b.helpfulCount - a.helpfulCount;
      if (sortBy === 'rating') return b.rating - a.rating;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const toggleExpanded = (reviewId: string) => {
    const newExpanded = new Set(expandedReviews);
    if (newExpanded.has(reviewId)) {
      newExpanded.delete(reviewId);
    } else {
      newExpanded.add(reviewId);
    }
    setExpandedReviews(newExpanded);
  };

  const handleSubmitReview = () => {
    if (onSubmitReview && newReview.title && newReview.comment) {
      onSubmitReview(newReview);
      setNewReview({ rating: 5, title: '', comment: '', size: '', color: '' });
      setShowReviewForm(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Rating Overview */}
      <Card padding="lg">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left: Average Rating */}
          <div className="flex flex-col items-center justify-center text-center border-r border-gray-200">
            <div className="text-5xl font-bold text-gray-900 mb-2">{avgRating.toFixed(1)}</div>
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(avgRating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600">{totalReviews} reviews</p>
          </div>

          {/* Right: Rating Distribution */}
          <div className="space-y-2">
            {ratingDistribution.map(({ rating, count, percentage }) => (
              <button
                key={rating}
                onClick={() => setFilterRating(filterRating === rating ? null : rating)}
                className={`w-full flex items-center gap-3 group hover:bg-gray-50 p-2 rounded transition-colors ${
                  filterRating === rating ? 'bg-blue-50' : ''
                }`}
              >
                <span className="text-sm font-medium text-gray-700 w-16 flex items-center gap-1">
                  {rating} <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                </span>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-12 text-right">{count}</span>
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="recent">Most Recent</option>
            <option value="helpful">Most Helpful</option>
            <option value="rating">Highest Rating</option>
          </select>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setShowReviewForm(!showReviewForm)}
        >
          Write a Review
        </Button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <Card padding="lg" className="border-2 border-blue-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Write Your Review</h3>

          {/* Rating Selection */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setNewReview({ ...newReview, rating })}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 ${
                      rating <= newReview.rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Review Title</label>
            <input
              type="text"
              value={newReview.title}
              onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
              placeholder="Summarize your experience"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Comment */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
            <textarea
              value={newReview.comment}
              onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
              placeholder="Tell us what you think about this product"
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Optional: Size & Color */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Size (Optional)</label>
              <input
                type="text"
                value={newReview.size}
                onChange={(e) => setNewReview({ ...newReview, size: e.target.value })}
                placeholder="e.g., Medium"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Color (Optional)</label>
              <input
                type="text"
                value={newReview.color}
                onChange={(e) => setNewReview({ ...newReview, color: e.target.value })}
                placeholder="e.g., Black"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="primary"
              onClick={handleSubmitReview}
              disabled={!newReview.title || !newReview.comment}
            >
              Submit Review
            </Button>
            <Button variant="outline" onClick={() => setShowReviewForm(false)}>
              Cancel
            </Button>
          </div>
        </Card>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {sortedReviews.length === 0 && (
          <Card padding="lg" className="text-center">
            <p className="text-gray-600">No reviews match your filters</p>
          </Card>
        )}

        {sortedReviews.map((review) => {
          const isExpanded = expandedReviews.has(review.id);
          const commentPreview = review.comment.length > 200
            ? review.comment.substring(0, 200) + '...'
            : review.comment;

          return (
            <Card key={review.id} padding="lg">
              <div className="flex gap-4">
                <img
                  src={review.userAvatar}
                  alt={review.userName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-gray-900">{review.userName}</h4>
                        {review.verifiedPurchase && (
                          <span className="flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-700 text-xs rounded-full">
                            <CheckCircle className="w-3 h-3" />
                            Verified Purchase
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Review Content */}
                  <h5 className="font-semibold text-gray-900 mb-2">{review.title}</h5>

                  {review.size || review.color ? (
                    <div className="flex gap-3 text-sm text-gray-600 mb-2">
                      {review.size && <span>Size: {review.size}</span>}
                      {review.color && <span>Color: {review.color}</span>}
                    </div>
                  ) : null}

                  <p className="text-gray-700 whitespace-pre-wrap">
                    {isExpanded ? review.comment : commentPreview}
                  </p>

                  {review.comment.length > 200 && (
                    <button
                      onClick={() => toggleExpanded(review.id)}
                      className="text-blue-600 text-sm font-medium mt-2 flex items-center gap-1 hover:text-blue-700"
                    >
                      {isExpanded ? (
                        <>
                          Show Less <ChevronUp className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          Read More <ChevronDown className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  )}

                  {/* Photos */}
                  {review.photos && review.photos.length > 0 && (
                    <div className="flex gap-2 mt-3">
                      {review.photos.map((photo, idx) => (
                        <img
                          key={idx}
                          src={photo}
                          alt={`Review photo ${idx + 1}`}
                          className="w-20 h-20 object-cover rounded-lg cursor-pointer hover:opacity-75 transition-opacity"
                        />
                      ))}
                    </div>
                  )}

                  {/* Footer */}
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-200">
                    <button
                      onClick={() => onMarkHelpful?.(review.id)}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <ThumbsUp className="w-4 h-4" />
                      Helpful ({review.helpfulCount})
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default PeerReviewsSection;
