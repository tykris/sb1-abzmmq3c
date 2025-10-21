import { useState, useEffect } from 'react';

interface UseInteractionsReturn {
  liked: boolean;
  saved: boolean;
  following: boolean;
  likeCount: number;
  saveCount: number;
  shareCount: number;
  commentCount: number;
  followerCount: number;
  isLoading: boolean;
  toggleLike: () => Promise<void>;
  toggleSave: (data?: any) => Promise<void>;
  toggleFollow: (type?: string) => Promise<void>;
  recordShare: (platform: string) => Promise<void>;
  addComment: (text: string) => Promise<void>;
  getComments: () => Promise<any[]>;
  refreshCounts: () => Promise<void>;
}

export const useInteractions = (
  contentId: string,
  contentType: string
): UseInteractionsReturn => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [following, setFollowing] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [saveCount, setSaveCount] = useState(0);
  const [shareCount, setShareCount] = useState(0);
  const [commentCount, setCommentCount] = useState(0);
  const [followerCount, setFollowerCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadInteractions();
  }, [contentId, contentType]);

  const loadInteractions = async () => {
    setIsLoading(true);

    try {
      const storedData = localStorage.getItem(`interactions_${contentId}`);
      if (storedData) {
        const data = JSON.parse(storedData);
        setLiked(data.liked || false);
        setSaved(data.saved || false);
        setFollowing(data.following || false);
        setLikeCount(data.likeCount || Math.floor(Math.random() * 100));
        setSaveCount(data.saveCount || Math.floor(Math.random() * 50));
        setShareCount(data.shareCount || Math.floor(Math.random() * 30));
        setCommentCount(data.commentCount || Math.floor(Math.random() * 20));
        setFollowerCount(data.followerCount || Math.floor(Math.random() * 500));
      } else {
        setLikeCount(Math.floor(Math.random() * 100));
        setSaveCount(Math.floor(Math.random() * 50));
        setShareCount(Math.floor(Math.random() * 30));
        setCommentCount(Math.floor(Math.random() * 20));
        setFollowerCount(Math.floor(Math.random() * 500));
      }
    } catch (error) {
      console.error('Error loading interactions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveToStorage = () => {
    const data = {
      liked,
      saved,
      following,
      likeCount,
      saveCount,
      shareCount,
      commentCount,
      followerCount,
    };
    localStorage.setItem(`interactions_${contentId}`, JSON.stringify(data));
  };

  const toggleLike = async () => {
    const newLiked = !liked;
    setLiked(newLiked);
    setLikeCount(prev => newLiked ? prev + 1 : Math.max(0, prev - 1));
    saveToStorage();
  };

  const toggleSave = async (data?: any) => {
    const newSaved = !saved;
    setSaved(newSaved);
    setSaveCount(prev => newSaved ? prev + 1 : Math.max(0, prev - 1));
    saveToStorage();
  };

  const toggleFollow = async (type?: string) => {
    const newFollowing = !following;
    setFollowing(newFollowing);
    setFollowerCount(prev => newFollowing ? prev + 1 : Math.max(0, prev - 1));
    saveToStorage();
  };

  const recordShare = async (platform: string) => {
    setShareCount(prev => prev + 1);
    saveToStorage();
  };

  const addComment = async (text: string) => {
    setCommentCount(prev => prev + 1);
    saveToStorage();
  };

  const getComments = async () => {
    return [];
  };

  const refreshCounts = async () => {
    await loadInteractions();
  };

  return {
    liked,
    saved,
    following,
    likeCount,
    saveCount,
    shareCount,
    commentCount,
    followerCount,
    isLoading,
    toggleLike,
    toggleSave,
    toggleFollow,
    recordShare,
    addComment,
    getComments,
    refreshCounts,
  };
};
