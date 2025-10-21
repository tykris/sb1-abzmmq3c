import React, { useState } from 'react';
import { X, Send, Heart, MoreVertical, Crown, Loader2, ChevronRight, ChevronDown } from 'lucide-react';
import { useComments } from '../hooks/useComments';
import { useAuth } from '../context/AuthContext';

interface CommentSheetProps {
  isOpen: boolean;
  onClose: () => void;
  postTitle: string;
  contentId: string;
  contentType: string;
}

interface Reply {
  id: string;
  user: any;
  comment_text: string;
  created_at: string;
  likes: number;
}

export const CommentSheet: React.FC<CommentSheetProps> = ({
  isOpen,
  onClose,
  postTitle,
  contentId,
  contentType
}) => {
  const { user } = useAuth();
  const { comments, loading, addComment } = useComments(contentId, contentType, user?.id);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [expandedThreads, setExpandedThreads] = useState<Set<string>>(new Set());
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [likedComments, setLikedComments] = useState<Set<string>>(new Set());

  const handleSubmit = async () => {
    if (!commentText.trim() || !user) return;

    try {
      setSubmitting(true);
      await addComment(commentText);
      setCommentText('');
    } catch (error) {
      console.error('Failed to add comment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const toggleThread = (commentId: string) => {
    const newExpanded = new Set(expandedThreads);
    if (newExpanded.has(commentId)) {
      newExpanded.delete(commentId);
    } else {
      newExpanded.add(commentId);
    }
    setExpandedThreads(newExpanded);
  };

  const toggleLike = (commentId: string) => {
    const newLiked = new Set(likedComments);
    if (newLiked.has(commentId)) {
      newLiked.delete(commentId);
    } else {
      newLiked.add(commentId);
    }
    setLikedComments(newLiked);
  };

  const handleReply = async (parentId: string) => {
    if (!replyText.trim()) return;
    console.log('Replying to:', parentId, replyText);
    setReplyText('');
    setReplyingTo(null);
  };

  if (!isOpen) return null;

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="fixed inset-x-0 bottom-0 z-50 bg-white dark:bg-gray-900 rounded-t-3xl shadow-2xl max-h-[85vh] flex flex-col tesla-transition">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
          <h3 className="font-bold text-lg text-gray-900 dark:text-white">
            Comments {loading ? '' : `(${comments.length})`}
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
            </div>
          ) : comments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No comments yet. Be the first to comment!
            </div>
          ) : (
            comments.map((comment) => {
              const hasReplies = (comment as any).replies?.length > 0;
              const isExpanded = expandedThreads.has(comment.id);
              const isLiked = likedComments.has(comment.id);

              return (
                <div key={comment.id} className="space-y-2">
                  {/* Main Comment */}
                  <div className="flex gap-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 p-2 rounded-lg transition-colors">
                    <img
                      src={comment.user?.avatar_url || 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg'}
                      alt={comment.user?.full_name || 'User'}
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-gray-900 dark:text-white">
                          {comment.user?.full_name || 'Anonymous'}
                        </span>
                        {comment.user?.is_verified && <Crown className="w-3 h-3 text-yellow-500" />}
                        <span className="text-xs text-gray-500">{formatTimestamp(comment.created_at)}</span>
                      </div>
                      <p className="text-sm text-gray-900 dark:text-white mt-1">{comment.comment_text}</p>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-4 mt-2">
                        <button
                          onClick={() => toggleLike(comment.id)}
                          className={`flex items-center gap-1 text-xs font-medium transition-colors ${
                            isLiked ? 'text-red-500' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                          {(comment as any).likes || 0}
                        </button>
                        <button
                          onClick={() => setReplyingTo(comment.id)}
                          className="text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 font-medium"
                        >
                          Reply
                        </button>
                        {hasReplies && (
                          <button
                            onClick={() => toggleThread(comment.id)}
                            className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium"
                          >
                            {isExpanded ? (
                              <><ChevronDown className="w-3.5 h-3.5" /> Hide {(comment as any).replies.length} replies</>
                            ) : (
                              <><ChevronRight className="w-3.5 h-3.5" /> View {(comment as any).replies.length} replies</>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors h-fit">
                      <MoreVertical className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>

                  {/* Reply Input for this comment */}
                  {replyingTo === comment.id && (
                    <div className="ml-12 flex gap-2">
                      <input
                        type="text"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleReply(comment.id)}
                        placeholder={`Reply to ${comment.user?.full_name || 'Anonymous'}...`}
                        className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        autoFocus
                      />
                      <button
                        onClick={() => handleReply(comment.id)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-full text-xs font-bold hover:bg-blue-700 transition-colors"
                      >
                        Send
                      </button>
                      <button
                        onClick={() => setReplyingTo(null)}
                        className="px-3 py-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-xs font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  )}

                  {/* Nested Replies (Discord-style threads) */}
                  {hasReplies && isExpanded && (
                    <div className="ml-12 pl-4 border-l-2 border-gray-200 dark:border-gray-700 space-y-2">
                      {(comment as any).replies.map((reply: Reply) => (
                        <div key={reply.id} className="flex gap-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 p-2 rounded-lg transition-colors">
                          <img
                            src={reply.user?.avatar_url || 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg'}
                            alt={reply.user?.full_name || 'User'}
                            className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-gray-900 dark:text-white">
                                {reply.user?.full_name || 'Anonymous'}
                              </span>
                              {reply.user?.is_verified && <Crown className="w-3 h-3 text-yellow-500" />}
                              <span className="text-xs text-gray-500">{formatTimestamp(reply.created_at)}</span>
                            </div>
                            <p className="text-sm text-gray-900 dark:text-white mt-1">{reply.comment_text}</p>
                            <div className="flex items-center gap-4 mt-2">
                              <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 font-medium">
                                <Heart className="w-3.5 h-3.5" />
                                {reply.likes || 0}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="Add a comment..."
              className="flex-1 px-4 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            />
            <button
              onClick={handleSubmit}
              disabled={!commentText.trim() || submitting}
              className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 tesla-transition"
            >
              {submitting ? (
                <Loader2 className="w-5 h-5 text-white animate-spin" />
              ) : (
                <Send className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
