import React, { useState, useRef } from 'react';
import { Camera, Upload, Share2, Link, Star, Heart, Tag, X, Play, Pause } from 'lucide-react';
import { useInteractionTracker } from '../hooks/useInteractionTracker';
import { useAppContext } from '../context/AppContext';

interface CloneStoryData {
  originalPOVId: string;
  originalCreatorId: string;
  originalCreatorName: string;
  clonedItemId: string;
  clonedItemName: string;
  clonedItemBrand: string;
  purchaseDate: Date;
  cloneOrderId: string;
}

interface CloneStoryFollowUpProps {
  cloneData: CloneStoryData;
  isOpen: boolean;
  onClose: () => void;
  onPublish: (storyData: any) => void;
}

export const CloneStoryFollowUp: React.FC<CloneStoryFollowUpProps> = ({
  cloneData,
  isOpen,
  onClose,
  onPublish
}) => {
  const [mediaUrl, setMediaUrl] = useState<string>('');
  const [mediaType, setMediaType] = useState<'photo' | 'video'>('photo');
  const [caption, setCaption] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [rating, setRating] = useState(0);
  const [fitFeedback, setFitFeedback] = useState<'perfect' | 'runs_small' | 'runs_large' | ''>('');
  const [styleNotes, setStyleNotes] = useState('');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  
  const { state, addCultureTokens } = useAppContext();
  const { trackInteraction } = useInteractionTracker();

  const initializeCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: mediaType === 'video' 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
      setShowCamera(true);
    } catch (error) {
      console.error('Failed to access camera:', error);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && streamRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const photoUrl = canvas.toDataURL('image/jpeg');
        setMediaUrl(photoUrl);
        setMediaType('photo');
        setShowCamera(false);
        cleanup();
      }
    }
  };

  const startVideoRecording = () => {
    if (streamRef.current) {
      const mediaRecorder = new MediaRecorder(streamRef.current);
      const chunks: Blob[] = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const videoUrl = URL.createObjectURL(blob);
        setMediaUrl(videoUrl);
        setMediaType('video');
        setShowCamera(false);
        cleanup();
      };

      mediaRecorder.start();
      setIsRecording(true);

      // Auto-stop after 30 seconds
      setTimeout(() => {
        if (mediaRecorder.state === 'recording') {
          mediaRecorder.stop();
          setIsRecording(false);
        }
      }, 30000);
    }
  };

  const stopVideoRecording = () => {
    // Recording will be stopped by the mediaRecorder.onstop handler
    setIsRecording(false);
  };

  const cleanup = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setMediaUrl(url);
      setMediaType(file.type.startsWith('video/') ? 'video' : 'photo');
    }
  };

  const handlePublish = () => {
    if (!mediaUrl || !caption.trim()) return;

    const storyData = {
      id: `clone_story_${Date.now()}`,
      originalPOVId: cloneData.originalPOVId,
      originalCreatorId: cloneData.originalCreatorId,
      cloneOrderId: cloneData.cloneOrderId,
      mediaUrl,
      mediaType,
      caption,
      rating,
      fitFeedback,
      styleNotes,
      createdAt: new Date(),
      creatorId: state.user?.id,
      creatorName: state.user?.name,
      clonedItem: {
        id: cloneData.clonedItemId,
        name: cloneData.clonedItemName,
        brand: cloneData.clonedItemBrand
      }
    };

    // Track clone story creation
    trackInteraction('clone_story_create', 'folder', 'save', {
      originalPOVId: cloneData.originalPOVId,
      originalCreatorId: cloneData.originalCreatorId,
      cloneOrderId: cloneData.cloneOrderId,
      rating,
      fitFeedback
    });

    // Award tokens for creating clone story
    addCultureTokens(25);

    onPublish(storyData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center p-4 z-50">
      <div className="bg-white rounded-t-3xl shadow-2xl w-full max-w-md max-h-[85vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Link className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Share Your Clone Story</h2>
              <p className="text-sm text-gray-600">Show how you styled your clone</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clone Context */}
        <div className="p-6 border-b border-gray-200">
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-3">
              <Tag className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-900">You cloned this item</span>
            </div>
            <div className="text-sm space-y-1">
              <div><strong>Item:</strong> {cloneData.clonedItemName}</div>
              <div><strong>Brand:</strong> {cloneData.clonedItemBrand}</div>
              <div><strong>From:</strong> {cloneData.originalCreatorName}'s POV</div>
              <div><strong>Purchased:</strong> {cloneData.purchaseDate.toLocaleDateString()}</div>
            </div>
          </div>
        </div>

        {/* Media Capture/Upload */}
        <div className="p-6 border-b border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-4">Show Your Style</h4>
          
          {!mediaUrl ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setMediaType('photo');
                    initializeCamera();
                  }}
                  className="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-purple-300 transition-colors"
                >
                  <Camera className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="text-sm font-medium text-gray-700">Take Photo</span>
                </button>
                
                <button
                  onClick={() => {
                    setMediaType('video');
                    initializeCamera();
                  }}
                  className="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-purple-300 transition-colors"
                >
                  <Play className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="text-sm font-medium text-gray-700">Record Video</span>
                </button>
              </div>
              
              <div className="text-center">
                <span className="text-gray-500 text-sm">or</span>
              </div>
              
              <label className="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-purple-300 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-gray-400 mb-2" />
                <span className="text-sm font-medium text-gray-700">Upload from Gallery</span>
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden">
                {mediaType === 'video' ? (
                  <video
                    src={mediaUrl}
                    className="w-full aspect-square object-cover"
                    controls
                  />
                ) : (
                  <img
                    src={mediaUrl}
                    alt="Clone story"
                    className="w-full aspect-square object-cover"
                  />
                )}
              </div>
              <button
                onClick={() => {
                  setMediaUrl('');
                  setMediaType('photo');
                }}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg transition-colors"
              >
                Retake
              </button>
            </div>
          )}
        </div>

        {/* Camera Interface */}
        {showCamera && (
          <div className="fixed inset-0 bg-black z-50 flex flex-col">
            <div className="flex-1 relative">
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              
              <button
                onClick={() => {
                  setShowCamera(false);
                  cleanup();
                }}
                className="absolute top-6 right-6 text-white bg-black/40 rounded-full p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="bg-black/90 p-6 flex justify-center">
              {mediaType === 'photo' ? (
                <button
                  onClick={capturePhoto}
                  className="w-16 h-16 bg-white rounded-full flex items-center justify-center"
                >
                  <div className="w-12 h-12 bg-gray-900 rounded-full" />
                </button>
              ) : (
                <button
                  onClick={isRecording ? stopVideoRecording : startVideoRecording}
                  className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    isRecording ? 'bg-red-500' : 'bg-white'
                  }`}
                >
                  {isRecording ? (
                    <div className="w-8 h-8 bg-white rounded" />
                  ) : (
                    <div className="w-12 h-12 bg-red-500 rounded-full" />
                  )}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Story Details */}
        <div className="p-6 border-b border-gray-200">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Caption</label>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="How did you style your clone? Share your experience..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rate Your Clone</label>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="transition-colors"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">How's the Fit?</label>
              <div className="flex space-x-2">
                {[
                  { id: 'perfect', label: 'Perfect Fit', color: 'green' },
                  { id: 'runs_small', label: 'Runs Small', color: 'yellow' },
                  { id: 'runs_large', label: 'Runs Large', color: 'blue' }
                ].map(({ id, label, color }) => (
                  <button
                    key={id}
                    onClick={() => setFitFeedback(id as typeof fitFeedback)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      fitFeedback === id
                        ? `bg-${color}-100 text-${color}-700 border border-${color}-300`
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Style Notes (optional)</label>
              <input
                type="text"
                value={styleNotes}
                onChange={(e) => setStyleNotes(e.target.value)}
                placeholder="How did you style it differently?"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        </div>

        {/* Creator Attribution */}
        <div className="p-6 border-b border-gray-200">
          <div className="bg-blue-50 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Heart className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-blue-900">Supporting Original Creator</span>
            </div>
            <div className="text-sm text-blue-800">
              Your clone story will automatically link back to {cloneData.originalCreatorName}'s original POV, 
              giving them credit and earning them additional culture tokens.
            </div>
          </div>
        </div>

        {/* Publish Button */}
        <div className="p-6">
          <button
            onClick={handlePublish}
            disabled={!mediaUrl || !caption.trim() || rating === 0}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium flex items-center justify-center space-x-2"
          >
            <Share2 className="w-5 h-5" />
            <span>Share Clone Story (+25 tokens)</span>
          </button>

          <div className="mt-4 text-center">
            <div className="text-xs text-gray-500">
              Clone stories help the community see real-world styling and fit feedback
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};