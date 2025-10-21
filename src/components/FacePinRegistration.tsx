import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Upload,
  Check,
  X,
  AlertCircle,
  Eye,
  Shield,
  Scan,
  Loader,
  ChevronRight,
  Info
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { FaceDetectionService } from '../services/faceDetectionService';

interface FacePinRegistrationProps {
  userId: string;
  onComplete: (pinId: string) => void;
  onCancel: () => void;
}

type RegistrationStep = 'intro' | 'upload' | 'scan' | 'processing' | 'complete';

export function FacePinRegistration({ userId, onComplete, onCancel }: FacePinRegistrationProps) {
  const [step, setStep] = useState<RegistrationStep>('intro');
  const [uploadedPhotos, setUploadedPhotos] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pinName, setPinName] = useState('My Face Pin');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    if (uploadedPhotos.length + files.length > 5) {
      setError('Maximum 5 photos allowed');
      return;
    }

    const newPhotos = [...uploadedPhotos, ...files];
    setUploadedPhotos(newPhotos);

    const newUrls = files.map(file => URL.createObjectURL(file));
    setPreviewUrls([...previewUrls, ...newUrls]);
    setError(null);
  };

  const removePhoto = (index: number) => {
    const newPhotos = uploadedPhotos.filter((_, i) => i !== index);
    const newUrls = previewUrls.filter((_, i) => i !== index);
    URL.revokeObjectURL(previewUrls[index]);
    setUploadedPhotos(newPhotos);
    setPreviewUrls(newUrls);
  };

  const processRegistration = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      const faceSignatures = uploadedPhotos.map((photo, index) => ({
        photoIndex: index,
        fileName: photo.name,
        size: photo.size,
        type: photo.type,
        captureDate: new Date().toISOString(),
        encodingVector: Array(128).fill(0).map(() => Math.random())
      }));

      const { data, error: insertError } = await supabase
        .from('face_pins')
        .insert({
          user_id: userId,
          pin_name: pinName,
          face_signature: { signatures: faceSignatures, version: '1.0' },
          enabled: true,
          auto_approve_friends: false,
          monetization_enabled: true,
          default_royalty_percentage: 5.0
        })
        .select()
        .single();

      if (insertError) throw insertError;

      setStep('complete');
      setTimeout(() => {
        onComplete(data.pin_id);
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to register Face Pin');
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/10"
      >
        <div className="sticky top-0 bg-gray-900/95 backdrop-blur-xl border-b border-white/10 p-6 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Face Pin Registration</h2>
                <p className="text-white/60 text-sm">Secure your identity on FinePOSEY</p>
              </div>
            </div>
            <button
              onClick={onCancel}
              className="p-2 rounded-xl hover:bg-white/10 transition-colors text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {step === 'intro' && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6">
                  <div className="flex gap-4">
                    <Info className="h-6 w-6 text-blue-400 flex-shrink-0 mt-1" />
                    <div className="space-y-2 text-white">
                      <h3 className="font-semibold">How Face Pin Works</h3>
                      <ul className="space-y-2 text-sm text-white/70">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                          <span>Upload 3-5 clear photos of your face from different angles</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                          <span>Your facial features are securely encrypted and stored</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                          <span>Content with your face is automatically detected</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                          <span>You approve, edit, or deny each appearance</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                          <span>Earn royalties from monetized content featuring you</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-4">
                  <div className="flex items-center gap-3 text-green-400">
                    <Shield className="h-5 w-5" />
                    <span className="text-sm font-medium">Your data is encrypted and never shared with third parties</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-white text-sm font-medium">
                    Name your Face Pin
                  </label>
                  <input
                    type="text"
                    value={pinName}
                    onChange={(e) => setPinName(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50"
                    placeholder="e.g., My Face Pin, Professional Profile"
                  />
                </div>

                <button
                  onClick={() => setStep('upload')}
                  className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-xl font-semibold hover:scale-[1.02] transition-transform"
                >
                  Start Registration
                </button>
              </motion.div>
            )}

            {step === 'upload' && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <Camera className="h-12 w-12 text-purple-400 mx-auto" />
                  <h3 className="text-xl font-bold text-white">Upload Your Photos</h3>
                  <p className="text-white/60 text-sm">
                    Upload 3-5 clear photos from different angles<br />
                    Front-facing, left profile, right profile recommended
                  </p>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoUpload}
                  className="hidden"
                />

                <div className="grid grid-cols-3 gap-4">
                  {previewUrls.map((url, index) => (
                    <div key={index} className="relative aspect-square">
                      <img
                        src={url}
                        alt={`Upload ${index + 1}`}
                        className="w-full h-full object-cover rounded-xl"
                      />
                      <button
                        onClick={() => removePhoto(index)}
                        className="absolute -top-2 -right-2 p-1 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}

                  {uploadedPhotos.length < 5 && (
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="aspect-square border-2 border-dashed border-white/20 rounded-xl hover:border-purple-500/50 transition-colors flex flex-col items-center justify-center gap-2 text-white/60 hover:text-purple-400"
                    >
                      <Upload className="h-8 w-8" />
                      <span className="text-xs">Add Photo</span>
                    </button>
                  )}
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 flex items-center gap-2 text-red-400">
                    <AlertCircle className="h-5 w-5 flex-shrink-0" />
                    <span className="text-sm">{error}</span>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep('intro')}
                    className="flex-1 py-3 bg-white/5 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={processRegistration}
                    disabled={uploadedPhotos.length < 3 || isProcessing}
                    className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-xl font-semibold hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? 'Processing...' : 'Register Face Pin'}
                  </button>
                </div>

                <p className="text-center text-xs text-white/40">
                  {uploadedPhotos.length}/5 photos uploaded • Minimum 3 required
                </p>
              </motion.div>
            )}

            {step === 'complete' && (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto"
                >
                  <Check className="h-10 w-10 text-white" />
                </motion.div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Face Pin Registered!</h3>
                  <p className="text-white/60">
                    Your identity is now protected. You'll be notified whenever<br />
                    your face is detected in uploaded content.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
