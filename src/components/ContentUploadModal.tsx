import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Upload,
  Video,
  Image as ImageIcon,
  Check,
  Loader2,
  Tag,
  Type,
  DollarSign,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { MediaUploadService } from '../services/mediaUploadService';
import { supabase } from '../lib/supabase';
import { Button } from './Button';

interface ContentUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const ContentUploadModal: React.FC<ContentUploadModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { user } = useAuth();
  const [step, setStep] = useState<'select' | 'upload' | 'details' | 'success'>('select');
  const [contentType, setContentType] = useState<'pov' | 'highlight' | 'folder'>('pov');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string>('');

  const videoInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'fashion',
    tags: '',
    isShoppable: false,
    price: '',
  });

  const categories = [
    { id: 'fashion', name: 'Fashion', emoji: '👗' },
    { id: 'travel', name: 'Travel', emoji: '✈️' },
    { id: 'home_decor', name: 'Home & Decor', emoji: '🏡' },
    { id: 'beauty', name: 'Beauty', emoji: '💄' },
    { id: 'food', name: 'Food', emoji: '🍽️' },
    { id: 'fitness', name: 'Fitness', emoji: '💪' },
    { id: 'art', name: 'Art & Design', emoji: '🎨' },
    { id: 'tech', name: 'Tech', emoji: '⚡' },
  ];

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setVideoFile(file);

    // Generate thumbnail
    try {
      const thumbnailUrl = await MediaUploadService.generateThumbnail(file);
      setThumbnailPreview(thumbnailUrl);
    } catch (error) {
      console.error('Error generating thumbnail:', error);
    }

    setStep('details');
  };

  const handleUpload = async () => {
    if (!user || !videoFile) return;

    try {
      setUploading(true);
      setUploadProgress(10);

      // Upload video
      const videoResult = await MediaUploadService.uploadVideo(
        videoFile,
        user.id,
        (progress) => {
          setUploadProgress(30 + (progress.percentage * 0.5));
        }
      );

      if (!videoResult.success || !videoResult.url) {
        throw new Error(videoResult.error || 'Failed to upload video');
      }

      setUploadedUrl(videoResult.url);
      setUploadProgress(80);

      // Upload thumbnail if we have one
      let thumbnailUrl = thumbnailPreview;
      if (thumbnailPreview) {
        const blob = await fetch(thumbnailPreview).then(r => r.blob());
        const thumbnailFile = new File([blob], 'thumbnail.jpg', { type: 'image/jpeg' });
        const thumbnailResult = await MediaUploadService.uploadThumbnail(
          thumbnailFile,
          user.id,
          videoResult.path || 'temp'
        );

        if (thumbnailResult.success && thumbnailResult.url) {
          thumbnailUrl = thumbnailResult.url;
        }
      }

      setUploadProgress(90);

      // Create content record in database
      const { data: userData } = await supabase
        .from('users')
        .select('display_name, avatar_url')
        .eq('id', user.id)
        .single();

      const { error: dbError } = await supabase.from('taste_feed_content').insert({
        primary_feed_id: formData.category,
        content_type: contentType,
        title: formData.title,
        description: formData.description,
        media_url: videoResult.url,
        video_url: videoResult.url,
        thumbnail_url: thumbnailUrl,
        media_type: 'video',
        creator_id: user.id,
        creator_name: userData?.display_name || 'Anonymous',
        creator_avatar: userData?.avatar_url || '',
        creator_verified: false,
        is_shoppable: formData.isShoppable,
        ai_tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        likes_count: 0,
        comments_count: 0,
        saves_count: 0,
        shares_count: 0,
        views_count: 0,
        taste_rank: 500,
        ai_confidence_score: 0.85,
        is_active: true,
      });

      if (dbError) throw dbError;

      setUploadProgress(100);
      setStep('success');

      // Call success callback after brief delay
      setTimeout(() => {
        onSuccess?.();
        handleClose();
      }, 2000);
    } catch (error) {
      console.error('Upload error:', error);
      alert(error instanceof Error ? error.message : 'Failed to upload content');
      setUploading(false);
    }
  };

  const handleClose = () => {
    setStep('select');
    setVideoFile(null);
    setThumbnailPreview('');
    setUploadProgress(0);
    setUploading(false);
    setFormData({
      title: '',
      description: '',
      category: 'fashion',
      tags: '',
      isShoppable: false,
      price: '',
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {step === 'select' && 'Upload Content'}
              {step === 'upload' && 'Uploading...'}
              {step === 'details' && 'Content Details'}
              {step === 'success' && 'Success!'}
            </h2>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
            >
              <X className="w-6 h-6 text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Step 1: Select Content Type */}
            {step === 'select' && (
              <div className="space-y-6">
                <p className="text-gray-600 dark:text-gray-400">
                  Choose the type of content you want to upload
                </p>

                <div className="grid grid-cols-3 gap-4">
                  <button
                    onClick={() => {
                      setContentType('pov');
                      videoInputRef.current?.click();
                    }}
                    className="p-6 border-2 border-gray-200 dark:border-gray-700 rounded-2xl hover:border-pink-500 dark:hover:border-pink-500 transition-colors group"
                  >
                    <Video className="w-12 h-12 mx-auto mb-3 text-gray-400 group-hover:text-pink-500" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">POV</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Point-of-view video
                    </p>
                  </button>

                  <button
                    onClick={() => {
                      setContentType('highlight');
                      videoInputRef.current?.click();
                    }}
                    className="p-6 border-2 border-gray-200 dark:border-gray-700 rounded-2xl hover:border-pink-500 dark:hover:border-pink-500 transition-colors group"
                  >
                    <Video className="w-12 h-12 mx-auto mb-3 text-gray-400 group-hover:text-pink-500" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">Highlight</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Short highlight reel
                    </p>
                  </button>

                  <button
                    onClick={() => {
                      setContentType('folder');
                      videoInputRef.current?.click();
                    }}
                    className="p-6 border-2 border-gray-200 dark:border-gray-700 rounded-2xl hover:border-pink-500 dark:hover:border-pink-500 transition-colors group"
                  >
                    <Video className="w-12 h-12 mx-auto mb-3 text-gray-400 group-hover:text-pink-500" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">Folder</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Collection of clips
                    </p>
                  </button>
                </div>

                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/mp4,video/quicktime,video/webm"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            )}

            {/* Step 2: Content Details */}
            {step === 'details' && !uploading && (
              <div className="space-y-6">
                {/* Video Preview */}
                {thumbnailPreview && (
                  <div className="relative rounded-2xl overflow-hidden">
                    <img
                      src={thumbnailPreview}
                      alt="Thumbnail"
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <Video className="w-16 h-16 text-white opacity-80" />
                    </div>
                  </div>
                )}

                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Title
                  </label>
                  <div className="relative">
                    <Type className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      placeholder="Give your content a catchy title"
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Describe your content..."
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() =>
                          setFormData({ ...formData, category: category.id })
                        }
                        className={`p-3 rounded-xl border-2 transition-all ${
                          formData.category === category.id
                            ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-pink-300'
                        }`}
                      >
                        <div className="text-2xl mb-1">{category.emoji}</div>
                        <div className="text-xs font-medium text-gray-900 dark:text-white">
                          {category.name}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Tags (comma-separated)
                  </label>
                  <div className="relative">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={formData.tags}
                      onChange={(e) =>
                        setFormData({ ...formData, tags: e.target.value })
                      }
                      placeholder="fashion, style, summer, trendy"
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Shoppable Toggle */}
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      Make Shoppable
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Tag products for viewers to purchase
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setFormData({
                        ...formData,
                        isShoppable: !formData.isShoppable,
                      })
                    }
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      formData.isShoppable
                        ? 'bg-pink-500'
                        : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                        formData.isShoppable ? 'translate-x-6' : ''
                      }`}
                    />
                  </button>
                </div>

                {/* Upload Button */}
                <Button
                  onClick={handleUpload}
                  disabled={!formData.title || uploading}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white py-3"
                >
                  <Upload className="w-5 h-5 mr-2" />
                  Upload Content
                </Button>
              </div>
            )}

            {/* Uploading State */}
            {uploading && (
              <div className="text-center py-12">
                <div className="relative w-32 h-32 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-gray-700"></div>
                  <div
                    className="absolute inset-0 rounded-full border-4 border-pink-500 transition-all duration-300"
                    style={{
                      clipPath: `polygon(0 0, 100% 0, 100% ${uploadProgress}%, 0 ${uploadProgress}%)`,
                    }}
                  ></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {uploadProgress}%
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Uploading your content...
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  This may take a few moments
                </p>
              </div>
            )}

            {/* Success State */}
            {step === 'success' && (
              <div className="text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center"
                >
                  <Check className="w-12 h-12 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Upload Complete!
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Your content is now live on POSEY
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
