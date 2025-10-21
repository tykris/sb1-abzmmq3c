import React, { useState, useRef } from 'react';
import { X, Upload, Video, Loader2, Check, AlertCircle, Play, Pause } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

interface VideoUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const CATEGORIES = [
  'Fashion', 'Beauty', 'Lifestyle', 'Travel', 'Food',
  'Fitness', 'Dance', 'Comedy', 'Tutorial', 'Vlog'
];

const MAX_VIDEO_SIZE = 100 * 1024 * 1024; // 100MB
const MAX_DURATION = 60; // 60 seconds for short-form video

export const VideoUploadModal: React.FC<VideoUploadModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [videoDuration, setVideoDuration] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Fashion',
    tags: '',
    location: '',
    is_shoppable: false,
    privacy_level: 'public' as 'public' | 'followers' | 'private'
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      alert('Please select a video file');
      return;
    }

    if (file.size > MAX_VIDEO_SIZE) {
      alert('Video size must be less than 100MB');
      return;
    }

    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    // Create temporary video element to check duration
    const video = document.createElement('video');
    video.src = url;
    video.onloadedmetadata = () => {
      const duration = Math.floor(video.duration);
      setVideoDuration(duration);

      if (duration > MAX_DURATION) {
        alert(`Video must be ${MAX_DURATION} seconds or less for short-form content`);
        setSelectedFile(null);
        setPreviewUrl(null);
      }
    };
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedFile) {
      alert('Please select a video to upload');
      return;
    }

    if (!user) {
      alert('You must be logged in to upload videos');
      return;
    }

    if (videoDuration > MAX_DURATION) {
      alert(`Video must be ${MAX_DURATION} seconds or less`);
      return;
    }

    try {
      setUploading(true);
      setUploadProgress(0);

      // Generate unique filename
      const fileExt = selectedFile.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;
      const filePath = `videos/${fileName}`;

      // Upload video to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('content-media')
        .upload(filePath, selectedFile, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) throw uploadError;

      setUploadProgress(70);

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('content-media')
        .getPublicUrl(filePath);

      setUploadProgress(80);

      // Generate thumbnail (using first frame)
      const thumbnailUrl = publicUrl; // In production, you'd generate an actual thumbnail

      // Create content entry in database
      const tags = formData.tags.split(',').map(t => t.trim()).filter(Boolean);

      const { error: dbError } = await supabase
        .from('taste_feed_content')
        .insert({
          creator_id: user.id,
          creator_name: user.email?.split('@')[0] || 'User',
          creator_avatar: user.user_metadata?.avatar_url || null,
          creator_verified: false,
          title: formData.title,
          description: formData.description,
          content_type: 'pov',
          primary_feed_id: formData.category.toLowerCase(),
          secondary_feed_ids: tags,
          media_url: publicUrl,
          media_type: 'video',
          location: formData.location || null,
          views: 0,
          likes: 0,
          comments: 0,
          clones: 0,
          saves: 0,
          shares: 0,
          taste_rank: 50,
          has_affiliate: formData.is_shoppable,
          is_trending: false,
          is_featured: false
        });

      if (dbError) throw dbError;

      setUploadProgress(100);
      handleClose();
      onSuccess?.();

    } catch (error) {
      console.error('Video upload failed:', error);
      alert('Failed to upload video. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleClose = () => {
    if (!uploading) {
      setSelectedFile(null);
      setPreviewUrl(null);
      setVideoDuration(0);
      setIsPlaying(false);
      setFormData({
        title: '',
        description: '',
        category: 'Fashion',
        tags: '',
        location: '',
        is_shoppable: false,
        privacy_level: 'public'
      });
      setUploadProgress(0);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl z-50 bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Upload Short Video</h2>
            <p className="text-sm text-gray-500">Vertical format, max {MAX_DURATION}s</p>
          </div>
          <button
            onClick={handleClose}
            disabled={uploading}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors disabled:opacity-50"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Video Upload Area */}
          <div>
            <label className="block text-sm font-bold text-gray-900 dark:text-white mb-3">
              Video File * (9:16 format recommended)
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              onChange={handleFileSelect}
              className="hidden"
              disabled={uploading}
            />

            {!selectedFile ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="w-full aspect-[9/16] max-h-[500px] border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl flex flex-col items-center justify-center gap-3 hover:border-purple-500 transition-colors disabled:opacity-50"
              >
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                  <Video className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-gray-900 dark:text-white">Click to upload video</p>
                  <p className="text-sm text-gray-500">Max 100MB, up to {MAX_DURATION} seconds</p>
                </div>
              </button>
            ) : (
              <div className="relative aspect-[9/16] max-h-[500px] rounded-2xl overflow-hidden bg-black">
                <video
                  ref={videoRef}
                  src={previewUrl!}
                  className="w-full h-full object-cover"
                  onEnded={() => setIsPlaying(false)}
                />

                {/* Video Controls Overlay */}
                {!uploading && (
                  <>
                    <button
                      type="button"
                      onClick={togglePlayPause}
                      className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors"
                    >
                      {isPlaying ? (
                        <Pause className="w-16 h-16 text-white" />
                      ) : (
                        <Play className="w-16 h-16 text-white" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFile(null);
                        setPreviewUrl(null);
                      }}
                      className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>

                    <div className="absolute bottom-3 left-3 bg-black/50 px-3 py-1 rounded-full">
                      <p className="text-white text-sm font-semibold">{videoDuration}s</p>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
              Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Give your video a catchy title"
              required
              disabled={uploading}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe your video..."
              rows={3}
              required
              disabled={uploading}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none disabled:opacity-50"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              disabled={uploading}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
              Tags
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="fashion, ootd, style (comma separated)"
              disabled={uploading}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
              Location
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="New York, NY"
              disabled={uploading}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
            />
          </div>

          {/* Shoppable Toggle */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="shoppable"
              checked={formData.is_shoppable}
              onChange={(e) => setFormData({ ...formData, is_shoppable: e.target.checked })}
              disabled={uploading}
              className="w-5 h-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500 disabled:opacity-50"
            />
            <label htmlFor="shoppable" className="text-sm font-medium text-gray-900 dark:text-white">
              Tag products in this video
            </label>
          </div>

          {/* Privacy */}
          <div>
            <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
              Who can see this?
            </label>
            <select
              value={formData.privacy_level}
              onChange={(e) => setFormData({ ...formData, privacy_level: e.target.value as any })}
              disabled={uploading}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
            >
              <option value="public">Public - Everyone</option>
              <option value="followers">Followers Only</option>
              <option value="private">Private - Only Me</option>
            </select>
          </div>

          {/* Upload Progress */}
          {uploading && (
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <Loader2 className="w-5 h-5 text-purple-600 animate-spin" />
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {uploadProgress < 70 ? 'Uploading video...' : 'Processing...'}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!selectedFile || !formData.title || !formData.description || uploading}
            className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] tesla-transition shadow-lg flex items-center justify-center gap-2"
          >
            {uploading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" />
                Post Video
              </>
            )}
          </button>
        </form>
      </div>
    </>
  );
};
