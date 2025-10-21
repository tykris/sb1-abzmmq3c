import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Scan, Check, AlertCircle, Users, Loader } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { FaceDetectionService } from '../services/faceDetectionService';

interface ContentUploadWithFaceDetectionProps {
  userId: string;
  onUploadComplete?: (contentId: string) => void;
}

export function ContentUploadWithFaceDetection({
  userId,
  onUploadComplete,
}: ContentUploadWithFaceDetectionProps) {
  const [uploading, setUploading] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [detectionResult, setDetectionResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setError(null);
    setDetectionResult(null);
  };

  const handleUpload = async () => {
    if (!selectedFile || !userId) return;

    setUploading(true);
    setError(null);

    try {
      const contentId = crypto.randomUUID();
      const filePath = `${userId}/${contentId}`;

      // Step 1: Upload image to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('content')
        .upload(filePath, selectedFile, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // Step 2: Get public URL
      const { data: urlData } = supabase.storage
        .from('content')
        .getPublicUrl(filePath);

      const imageUrl = urlData.publicUrl;

      setUploading(false);
      setDetecting(true);

      // Step 3: Process for face detection
      const result = await FaceDetectionService.processUploadedContent(
        imageUrl,
        contentId,
        userId,
        'image'
      );

      setDetectionResult(result);
      setDetecting(false);

      // Step 4: Create content record
      await supabase.from('taste_feed_content').insert({
        id: contentId,
        creator_id: userId,
        creator_name: 'User',
        content_type: 'photo',
        primary_feed_id: 'fashion',
        media_url: imageUrl,
        media_type: 'image',
        title: 'New Upload',
        description: `Uploaded with ${result.detections.facesDetected} faces detected`,
        views: 0,
        likes: 0,
        comments: 0,
        clones: 0,
        saves: 0,
        shares: 0,
        taste_rank: 50
      });

      // Callback
      onUploadComplete?.(contentId);
    } catch (err: any) {
      console.error('Upload error:', err);
      setError(err.message || 'Upload failed');
      setUploading(false);
      setDetecting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload Content with Face Detection
        </h3>

        {!selectedFile ? (
          <label className="block cursor-pointer">
            <div className="border-2 border-dashed border-white/20 rounded-xl p-12 text-center hover:border-purple-500/50 transition-colors">
              <Upload className="h-12 w-12 text-white/40 mx-auto mb-4" />
              <p className="text-white/80 mb-2">Click to select an image</p>
              <p className="text-white/40 text-sm">JPEG, PNG up to 15MB</p>
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
        ) : (
          <div className="space-y-4">
            {previewUrl && (
              <div className="relative rounded-xl overflow-hidden">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-64 object-cover"
                />
                {detectionResult && detectionResult.detections.faces.map((face: any, idx: number) => (
                  <div
                    key={idx}
                    className="absolute border-2 border-green-400"
                    style={{
                      left: `${face.boundingBox.left * 100}%`,
                      top: `${face.boundingBox.top * 100}%`,
                      width: `${face.boundingBox.width * 100}%`,
                      height: `${face.boundingBox.height * 100}%`,
                    }}
                  >
                    <div className="absolute -top-6 left-0 bg-green-500 text-white text-xs px-2 py-1 rounded">
                      {face.confidence.toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
            )}

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            {detecting && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <Loader className="h-5 w-5 text-blue-400 animate-spin" />
                  <div>
                    <p className="text-white font-semibold">Scanning for faces...</p>
                    <p className="text-white/60 text-sm">Using AI face detection</p>
                  </div>
                </div>
              </motion.div>
            )}

            {detectionResult && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-400" />
                  <div>
                    <p className="text-white font-semibold">Detection Complete</p>
                    <p className="text-white/60 text-sm">
                      {detectionResult.detections.facesDetected} face(s) detected •{' '}
                      {detectionResult.comparisons.filter((c: any) => c.matches > 0).length} Face Pin(s) matched
                    </p>
                  </div>
                </div>

                {detectionResult.comparisons.some((c: any) => c.bestMatch) && (
                  <div className="bg-white/5 rounded-xl p-3 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-white/80">
                      <Users className="h-4 w-4" />
                      <span>Matched Users:</span>
                    </div>
                    {detectionResult.comparisons
                      .filter((c: any) => c.bestMatch)
                      .map((comparison: any, idx: number) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="text-white/70">User {idx + 1}</span>
                          <span className="text-green-400 font-semibold">
                            {comparison.bestMatch.similarity.toFixed(1)}% match
                          </span>
                        </div>
                      ))}
                    <p className="text-xs text-white/50 mt-2">
                      Approval requests sent to matched users
                    </p>
                  </div>
                )}

                <div className="text-xs text-white/50">
                  Mode: {detectionResult.detections.mode === 'aws-rekognition' ? (
                    <span className="text-green-400">AWS Rekognition</span>
                  ) : (
                    <span className="text-yellow-400">Mock (Development)</span>
                  )}
                </div>
              </motion.div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setSelectedFile(null);
                  setPreviewUrl(null);
                  setDetectionResult(null);
                  setError(null);
                }}
                className="flex-1 py-3 rounded-xl bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={uploading || detecting || !!detectionResult}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-600 text-white font-semibold hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
              >
                {uploading ? (
                  <>
                    <Loader className="h-5 w-5 animate-spin" />
                    Uploading...
                  </>
                ) : detecting ? (
                  <>
                    <Scan className="h-5 w-5 animate-pulse" />
                    Detecting...
                  </>
                ) : detectionResult ? (
                  <>
                    <Check className="h-5 w-5" />
                    Uploaded
                  </>
                ) : (
                  <>
                    <Upload className="h-5 w-5" />
                    Upload & Detect
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="bg-blue-500/10 rounded-xl p-4 border border-blue-500/20">
        <p className="text-sm text-white/80">
          <strong>How it works:</strong> When you upload content, our AI automatically scans for faces.
          If registered Face Pin users are detected, they'll receive a notification to approve their appearance.
        </p>
      </div>
    </div>
  );
}
