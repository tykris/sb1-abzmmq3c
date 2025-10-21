import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface Comment {
  id: string;
  content_id: string;
  content_type: string;
  user_id: string;
  comment_text: string;
  created_at: string;
  user?: {
    id: string;
    display_name: string;
    avatar_url: string | null;
  };
  likes_count?: number;
  is_liked?: boolean;
}

export function useComments(contentId: string, contentType: string, userId?: string) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchComments = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const { data: commentsData, error: commentsError } = await supabase
        .from('content_comments')
        .select(`
          *,
          user:users!content_comments_user_id_fkey (
            id,
            display_name,
            avatar_url
          )
        `)
        .eq('content_id', contentId)
        .eq('content_type', contentType)
        .order('created_at', { ascending: false });

      if (commentsError) throw commentsError;

      const commentsWithLikes = commentsData || [];
      setComments(commentsWithLikes);
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching comments:', err);
    } finally {
      setLoading(false);
    }
  }, [contentId, contentType]);

  useEffect(() => {
    if (contentId && contentType) {
      fetchComments();
    }
  }, [contentId, contentType, fetchComments]);

  const addComment = useCallback(async (commentText: string) => {
    if (!userId) {
      throw new Error('User must be logged in to comment');
    }

    if (!commentText.trim()) {
      throw new Error('Comment cannot be empty');
    }

    try {
      const { data, error: insertError } = await supabase
        .from('content_comments')
        .insert({
          content_id: contentId,
          content_type: contentType,
          user_id: userId,
          comment_text: commentText.trim()
        })
        .select(`
          *,
          user:users!content_comments_user_id_fkey (
            id,
            display_name,
            avatar_url
          )
        `)
        .single();

      if (insertError) throw insertError;

      setComments(prev => [data, ...prev]);
      return data;
    } catch (err) {
      console.error('Error adding comment:', err);
      throw err;
    }
  }, [contentId, contentType, userId]);

  const deleteComment = useCallback(async (commentId: string) => {
    if (!userId) {
      throw new Error('User must be logged in to delete comments');
    }

    try {
      const { error: deleteError } = await supabase
        .from('content_comments')
        .delete()
        .eq('id', commentId)
        .eq('user_id', userId);

      if (deleteError) throw deleteError;

      setComments(prev => prev.filter(c => c.id !== commentId));
    } catch (err) {
      console.error('Error deleting comment:', err);
      throw err;
    }
  }, [userId]);

  return {
    comments,
    loading,
    error,
    addComment,
    deleteComment,
    refetch: fetchComments
  };
}
