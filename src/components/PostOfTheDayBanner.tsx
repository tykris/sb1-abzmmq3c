import React, { useState, useEffect } from 'react';
import { Star, TrendingUp, Heart, MessageCircle, Share2, Award } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface PostOfTheDay {
  id: string;
  content_id: string;
  featured_date: string;
  selection_method: string;
  overall_score: number;
  creator_id: string;
  impressions: number;
  engagement_rate: number;
  content?: {
    title: string;
    description: string;
    image_url: string;
    creator_name: string;
    creator_avatar: string;
  };
}

interface PostOfTheDayBannerProps {
  feedId: string;
  onViewPost?: (contentId: string) => void;
  className?: string;
}

export const PostOfTheDayBanner: React.FC<PostOfTheDayBannerProps> = ({
  feedId,
  onViewPost,
  className = ''
}) => {
  const [post, setPost] = useState<PostOfTheDay | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPostOfTheDay();
  }, [feedId]);

  const loadPostOfTheDay = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];

      const { data, error } = await supabase
        .from('taste_feed_post_of_the_day')
        .select('*')
        .eq('feed_id', feedId)
        .eq('featured_date', today)
        .eq('is_featured', true)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setPost({
          ...data,
          content: {
            title: 'Featured Content',
            description: 'This amazing post was selected as Post of the Day!',
            image_url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d',
            creator_name: 'Featured Creator',
            creator_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=featured'
          }
        });
      }
    } catch (error) {
      console.error('Error loading post of the day:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getSelectionMethodBadge = (method: string) => {
    const badges: Record<string, { label: string; color: string; icon: JSX.Element }> = {
      algorithm: { label: 'AI Selected', color: 'bg-purple-500', icon: <Star className="w-3 h-3" /> },
      community_vote: { label: 'Community Pick', color: 'bg-blue-500', icon: <Heart className="w-3 h-3" /> },
      editorial: { label: "Editor's Choice", color: 'bg-green-500', icon: <Award className="w-3 h-3" /> },
      brand_featured: { label: 'Brand Featured', color: 'bg-pink-500', icon: <TrendingUp className="w-3 h-3" /> }
    };
    return badges[method] || badges.algorithm;
  };

  if (isLoading) {
    return (
      <div className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded-2xl h-48 ${className}`} />
    );
  }

  if (!post) {
    return null;
  }

  const badge = getSelectionMethodBadge(post.selection_method);

  return (
    <div className={`relative overflow-hidden rounded-2xl shadow-xl ${className}`}>
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={post.content?.image_url}
          alt="Post of the Day"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-6">
        {/* Top Badge */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-1 ${badge.color} text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg`}>
              {badge.icon}
              <span>{badge.label}</span>
            </div>
            <div className="flex items-center gap-1 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
              <Star className="w-3 h-3" fill="currentColor" />
              <span>Post of the Day</span>
            </div>
          </div>
        </div>

        {/* Creator Info */}
        <div className="flex items-center gap-3 mb-4">
          <img
            src={post.content?.creator_avatar}
            alt={post.content?.creator_name}
            className="w-12 h-12 rounded-full border-2 border-white shadow-lg"
          />
          <div>
            <div className="text-white font-semibold">{post.content?.creator_name}</div>
            <div className="text-white text-opacity-80 text-sm">Featured Creator</div>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-2xl font-bold text-white mb-2">
          {post.content?.title}
        </h3>
        <p className="text-white text-opacity-90 text-sm mb-6 line-clamp-2">
          {post.content?.description}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-6 mb-6">
          <div className="flex items-center gap-2 text-white">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">{(post.impressions / 1000).toFixed(1)}K views</span>
          </div>
          <div className="flex items-center gap-2 text-white">
            <Heart className="w-4 h-4" />
            <span className="text-sm font-medium">{post.engagement_rate.toFixed(1)}% engagement</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onViewPost?.(post.content_id)}
          className="w-full px-6 py-3 bg-white text-gray-900 font-semibold rounded-xl hover:bg-opacity-90 transition-all flex items-center justify-center gap-2"
        >
          <Star className="w-5 h-5 text-yellow-500" fill="currentColor" />
          <span>View Featured Post</span>
        </button>
      </div>

      {/* Corner Decoration */}
      <div className="absolute top-4 right-4">
        <div className="w-16 h-16 rounded-full bg-yellow-500 flex items-center justify-center shadow-lg animate-pulse">
          <Award className="w-8 h-8 text-white" />
        </div>
      </div>
    </div>
  );
};

export default PostOfTheDayBanner;
