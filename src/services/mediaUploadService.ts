import { supabase } from '../lib/supabase';

export interface UploadResult {
  success: boolean;
  url?: string;
  error?: string;
  path?: string;
}

export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB
const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/quicktime', 'video/webm'];
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export class MediaUploadService {
  /**
   * Upload video content (POV, highlights, folders)
   */
  static async uploadVideo(
    file: File,
    userId: string,
    onProgress?: (progress: UploadProgress) => void
  ): Promise<UploadResult> {
    try {
      // Validate file
      if (!ALLOWED_VIDEO_TYPES.includes(file.type)) {
        return {
          success: false,
          error: 'Invalid video format. Supported: MP4, MOV, WebM',
        };
      }

      if (file.size > MAX_FILE_SIZE) {
        return {
          success: false,
          error: `File too large. Maximum size: ${MAX_FILE_SIZE / 1024 / 1024}MB`,
        };
      }

      // Generate unique filename
      const timestamp = Date.now();
      const extension = file.name.split('.').pop();
      const filename = `${userId}/${timestamp}-${Math.random().toString(36).substring(7)}.${extension}`;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from('content-media')
        .upload(filename, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (error) {
        return {
          success: false,
          error: error.message,
        };
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('content-media')
        .getPublicUrl(filename);

      return {
        success: true,
        url: urlData.publicUrl,
        path: filename,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed',
      };
    }
  }

  /**
   * Upload product image
   */
  static async uploadProductImage(
    file: File,
    productId?: string,
    onProgress?: (progress: UploadProgress) => void
  ): Promise<UploadResult> {
    try {
      // Validate file
      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        return {
          success: false,
          error: 'Invalid image format. Supported: JPEG, PNG, WebP, GIF',
        };
      }

      if (file.size > 10 * 1024 * 1024) {
        return {
          success: false,
          error: 'Image too large. Maximum size: 10MB',
        };
      }

      // Generate unique filename
      const timestamp = Date.now();
      const extension = file.name.split('.').pop();
      const folder = productId || 'general';
      const filename = `${folder}/${timestamp}-${Math.random().toString(36).substring(7)}.${extension}`;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from('product-images')
        .upload(filename, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (error) {
        return {
          success: false,
          error: error.message,
        };
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('product-images')
        .getPublicUrl(filename);

      return {
        success: true,
        url: urlData.publicUrl,
        path: filename,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed',
      };
    }
  }

  /**
   * Upload user avatar
   */
  static async uploadAvatar(file: File, userId: string): Promise<UploadResult> {
    try {
      // Validate file
      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        return {
          success: false,
          error: 'Invalid image format. Supported: JPEG, PNG, WebP',
        };
      }

      if (file.size > 5 * 1024 * 1024) {
        return {
          success: false,
          error: 'Image too large. Maximum size: 5MB',
        };
      }

      // Delete old avatar if exists
      const oldAvatarPath = `${userId}/avatar`;
      await supabase.storage.from('user-avatars').remove([oldAvatarPath]);

      // Generate filename
      const extension = file.name.split('.').pop();
      const filename = `${userId}/avatar.${extension}`;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from('user-avatars')
        .upload(filename, file, {
          cacheControl: '3600',
          upsert: true,
        });

      if (error) {
        return {
          success: false,
          error: error.message,
        };
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('user-avatars')
        .getPublicUrl(filename);

      return {
        success: true,
        url: urlData.publicUrl,
        path: filename,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed',
      };
    }
  }

  /**
   * Generate video thumbnail from video file
   */
  static async generateThumbnail(videoFile: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const video = document.createElement('video');
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');

      video.preload = 'metadata';
      video.muted = true;
      video.playsInline = true;

      video.onloadeddata = () => {
        // Seek to 1 second or 10% of video duration
        video.currentTime = Math.min(1, video.duration * 0.1);
      };

      video.onseeked = () => {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context?.drawImage(video, 0, 0, canvas.width, canvas.height);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              resolve(url);
            } else {
              reject(new Error('Failed to generate thumbnail'));
            }
          },
          'image/jpeg',
          0.8
        );
      };

      video.onerror = () => {
        reject(new Error('Failed to load video'));
      };

      video.src = URL.createObjectURL(videoFile);
    });
  }

  /**
   * Upload thumbnail image
   */
  static async uploadThumbnail(
    file: File,
    userId: string,
    contentId: string
  ): Promise<UploadResult> {
    try {
      const timestamp = Date.now();
      const filename = `${userId}/${contentId}-thumb-${timestamp}.jpg`;

      const { data, error } = await supabase.storage
        .from('thumbnails')
        .upload(filename, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (error) {
        return {
          success: false,
          error: error.message,
        };
      }

      const { data: urlData } = supabase.storage
        .from('thumbnails')
        .getPublicUrl(filename);

      return {
        success: true,
        url: urlData.publicUrl,
        path: filename,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed',
      };
    }
  }

  /**
   * Delete media file
   */
  static async deleteMedia(bucket: string, path: string): Promise<boolean> {
    try {
      const { error } = await supabase.storage.from(bucket).remove([path]);
      return !error;
    } catch (error) {
      console.error('Error deleting media:', error);
      return false;
    }
  }

  /**
   * Get signed URL for private content
   */
  static async getSignedUrl(
    bucket: string,
    path: string,
    expiresIn: number = 3600
  ): Promise<string | null> {
    try {
      const { data, error } = await supabase.storage
        .from(bucket)
        .createSignedUrl(path, expiresIn);

      if (error) return null;
      return data.signedUrl;
    } catch (error) {
      console.error('Error generating signed URL:', error);
      return null;
    }
  }
}
