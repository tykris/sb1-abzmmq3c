import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

export interface SocialStats {
  likes: number;
  comments: number;
  saves: number;
  isLiked: boolean;
  isSaved: boolean;
}

export function useSocialActions(contentId: string, contentType: string) {
  const { user } = useAuth();
  const [stats, setStats] = useState<SocialStats>({
    likes: 0,
    comments: 0,
    saves: 0,
    isLiked: false,
    isSaved: false,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (contentId) {
      fetchStats();
    }
  }, [contentId, user]);

  const fetchStats = async () => {
    try {
      setLoading(true);

      // Fetch likes count
      const { count: likesCount } = await supabase
        .from('likes')
        .select('*', { count: 'exact', head: true })
        .eq('content_id', contentId);

      // Fetch comments count
      const { count: commentsCount } = await supabase
        .from('comments')
        .select('*', { count: 'exact', head: true })
        .eq('content_id', contentId);

      // Fetch saves count (user's own saves only)
      const { count: savesCount } = await supabase
        .from('saves')
        .select('*', { count: 'exact', head: true })
        .eq('content_id', contentId)
        .eq('user_id', user?.id || '');

      // Check if user has liked
      let isLiked = false;
      if (user) {
        const { data: likeData } = await supabase
          .from('likes')
          .select('id')
          .eq('content_id', contentId)
          .eq('user_id', user.id)
          .maybeSingle();
        isLiked = !!likeData;
      }

      // Check if user has saved
      let isSaved = false;
      if (user) {
        const { data: saveData} = await supabase
          .from('saves')
          .select('id')
          .eq('content_id', contentId)
          .eq('user_id', user.id)
          .maybeSingle();
        isSaved = !!saveData;
      }

      setStats({
        likes: likesCount || 0,
        comments: commentsCount || 0,
        saves: savesCount || 0,
        isLiked,
        isSaved,
      });
    } catch (error) {
      console.error('Error fetching social stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleLike = useCallback(async () => {
    if (!user) {
      alert('Please sign in to like content');
      return;
    }

    try {
      if (stats.isLiked) {
        // Unlike
        await supabase
          .from('likes')
          .delete()
          .eq('content_id', contentId)
          .eq('user_id', user.id);

        setStats(prev => ({
          ...prev,
          likes: Math.max(0, prev.likes - 1),
          isLiked: false,
        }));
      } else {
        // Like
        await supabase
          .from('likes')
          .insert({
            user_id: user.id,
            content_id: contentId,
          });

        setStats(prev => ({
          ...prev,
          likes: prev.likes + 1,
          isLiked: true,
        }));
      }
    } catch (error) {
      console.error('Error toggling like:', error);
      // Revert optimistic update
      await fetchStats();
    }
  }, [user, contentId, contentType, stats.isLiked]);

  const toggleSave = useCallback(async () => {
    if (!user) {
      alert('Please sign in to save content');
      return;
    }

    try {
      if (stats.isSaved) {
        // Unsave
        await supabase
          .from('saves')
          .delete()
          .eq('content_id', contentId)
          .eq('user_id', user.id);

        setStats(prev => ({
          ...prev,
          saves: Math.max(0, prev.saves - 1),
          isSaved: false,
        }));
      } else {
        // Save
        await supabase
          .from('saves')
          .insert({
            user_id: user.id,
            content_id: contentId,
          });

        setStats(prev => ({
          ...prev,
          saves: prev.saves + 1,
          isSaved: true,
        }));
      }
    } catch (error) {
      console.error('Error toggling save:', error);
      // Revert optimistic update
      await fetchStats();
    }
  }, [user, contentId, contentType, stats.isSaved]);

  const addComment = useCallback(async (commentText: string, parentCommentId?: string) => {
    if (!user) {
      throw new Error('Must be logged in to comment');
    }

    try {
      const { data, error } = await supabase
        .from('comments')
        .insert({
          user_id: user.id,
          content_id: contentId,
          text: commentText,
        })
        .select()
        .single();

      if (error) throw error;

      setStats(prev => ({
        ...prev,
        comments: prev.comments + 1,
      }));

      return data;
    } catch (error) {
      console.error('Error adding comment:', error);
      throw error;
    }
  }, [user, contentId, contentType]);

  return {
    stats,
    loading,
    toggleLike,
    toggleSave,
    addComment,
    refetch: fetchStats,
  };
}

export function useProductLike(productId: string) {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (productId) {
      fetchLikeStatus();
    }
  }, [productId, user]);

  const fetchLikeStatus = async () => {
    try {
      setLoading(true);

      // Get total likes count
      const { count } = await supabase
        .from('product_likes')
        .select('*', { count: 'exact', head: true })
        .eq('product_id', productId);

      setLikesCount(count || 0);

      // Check if user has liked
      if (user) {
        const { data } = await supabase
          .from('product_likes')
          .select('id')
          .eq('product_id', productId)
          .eq('user_id', user.id)
          .maybeSingle();

        setIsLiked(!!data);
      }
    } catch (error) {
      console.error('Error fetching product like status:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleLike = useCallback(async () => {
    if (!user) {
      alert('Please sign in to like products');
      return;
    }

    try {
      if (isLiked) {
        await supabase
          .from('product_likes')
          .delete()
          .eq('product_id', productId)
          .eq('user_id', user.id);

        setIsLiked(false);
        setLikesCount(prev => Math.max(0, prev - 1));
      } else {
        await supabase
          .from('product_likes')
          .insert({
            user_id: user.id,
            product_id: productId,
          });

        setIsLiked(true);
        setLikesCount(prev => prev + 1);
      }
    } catch (error) {
      console.error('Error toggling product like:', error);
      await fetchLikeStatus();
    }
  }, [user, productId, isLiked]);

  return {
    isLiked,
    likesCount,
    loading,
    toggleLike,
  };
}

export function useFollowUser(targetUserId: string) {
  const { user } = useAuth();
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && targetUserId) {
      checkFollowStatus();
    }
  }, [user, targetUserId]);

  const checkFollowStatus = async () => {
    if (!user || !targetUserId) return;

    try {
      setLoading(true);
      const { data } = await supabase
        .from('follows')
        .select('id')
        .eq('follower_id', user.id)
        .eq('following_id', targetUserId)
        .maybeSingle();

      setIsFollowing(!!data);
    } catch (error) {
      console.error('Error checking follow status:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFollow = useCallback(async () => {
    if (!user) {
      alert('Please sign in to follow users');
      return;
    }

    try {
      if (isFollowing) {
        await supabase
          .from('follows')
          .delete()
          .eq('follower_id', user.id)
          .eq('following_id', targetUserId);

        setIsFollowing(false);
      } else {
        await supabase
          .from('follows')
          .insert({
            follower_id: user.id,
            following_id: targetUserId,
          });

        setIsFollowing(true);
      }
    } catch (error) {
      console.error('Error toggling follow:', error);
      await checkFollowStatus();
    }
  }, [user, targetUserId, isFollowing]);

  return {
    isFollowing,
    loading,
    toggleFollow,
  };
}
