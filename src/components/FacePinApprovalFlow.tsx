import React, { useState } from 'react';
import { AlertCircle, Check, X, Shield, Eye, EyeOff, DollarSign, Settings } from 'lucide-react';

interface DetectionAlert {
  id: string;
  videoId: string;
  uploadedBy: {
    id: string;
    name: string;
    avatar: string;
  };
  videoThumbnail: string;
  videoTitle: string;
  detectionConfidence: number;
  detectedAt: string;
  context: {
    location?: string;
    event?: string;
    tags: string[];
  };
}

interface FacePinApprovalFlowProps {
  alert: DetectionAlert;
  onApprove: (options: ApprovalOptions) => void;
  onDeny: (reason: string) => void;
  onClose: () => void;
}

interface ApprovalOptions {
  enableRoyalties: boolean;
  autoTagWardrobe: boolean;
  allowInCloneTrees: boolean;
  visibilityLevel: 'public' | 'friends' | 'cliques';
}

export const FacePinApprovalFlow: React.FC<FacePinApprovalFlowProps> = ({
  alert,
  onApprove,
  onDeny,
  onClose
}) => {
  const [step, setStep] = useState<'detection' | 'options' | 'denied'>('detection');
  const [approvalOptions, setApprovalOptions] = useState<ApprovalOptions>({
    enableRoyalties: true,
    autoTagWardrobe: true,
    allowInCloneTrees: true,
    visibilityLevel: 'public'
  });
  const [denyReason, setDenyReason] = useState('');

  const handleApprove = () => {
    setStep('options');
  };

  const handleConfirmApproval = () => {
    onApprove(approvalOptions);
  };

  const handleDeny = () => {
    setStep('denied');
  };

  const handleConfirmDeny = () => {
    onDeny(denyReason);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden">
        {/* Detection Alert Step */}
        {step === 'detection' && (
          <>
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-6 text-white">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Shield className="w-7 h-7" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Face Pin Detection</h2>
                    <p className="text-sm text-white/80">You were detected in content</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Confidence Score */}
              <div className="flex items-center space-x-2 text-sm">
                <span className="text-white/80">Detection Confidence:</span>
                <span className="font-bold">{alert.detectionConfidence}%</span>
                <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white transition-all duration-500"
                    style={{ width: `${alert.detectionConfidence}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Content Preview */}
            <div className="p-6">
              <div className="mb-4">
                <img
                  src={alert.videoThumbnail}
                  alt={alert.videoTitle}
                  className="w-full h-48 object-cover rounded-2xl"
                />
              </div>

              {/* Video Info */}
              <div className="mb-4">
                <h3 className="font-bold text-gray-900 mb-1">{alert.videoTitle}</h3>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>Uploaded by</span>
                  <img
                    src={alert.uploadedBy.avatar}
                    alt={alert.uploadedBy.name}
                    className="w-6 h-6 rounded-full"
                  />
                  <span className="font-medium">{alert.uploadedBy.name}</span>
                </div>
              </div>

              {/* Context */}
              {(alert.context.location || alert.context.event) && (
                <div className="mb-4 p-3 bg-gray-50 rounded-xl">
                  <p className="text-xs text-gray-500 font-medium mb-2">Context</p>
                  <div className="space-y-1 text-sm">
                    {alert.context.location && (
                      <div className="text-gray-700">📍 {alert.context.location}</div>
                    )}
                    {alert.context.event && (
                      <div className="text-gray-700">🎉 {alert.context.event}</div>
                    )}
                  </div>
                </div>
              )}

              {/* Tags */}
              {alert.context.tags.length > 0 && (
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {alert.context.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Decision Prompt */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-yellow-900 mb-1">
                      Approve your appearance in this content?
                    </p>
                    <p className="text-xs text-yellow-700">
                      You control whether your face can be used in this video. Denying will blur/flag the content.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleDeny}
                  className="py-3 px-4 bg-red-50 hover:bg-red-100 text-red-700 font-bold rounded-xl transition-colors flex items-center justify-center space-x-2 border border-red-200"
                >
                  <EyeOff className="w-5 h-5" />
                  <span>Deny Use</span>
                </button>
                <button
                  onClick={handleApprove}
                  className="py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
                >
                  <Check className="w-5 h-5" />
                  <span>Approve</span>
                </button>
              </div>

              <p className="text-xs text-gray-500 text-center mt-3">
                Detected {alert.detectedAt}
              </p>
            </div>
          </>
        )}

        {/* Approval Options Step */}
        {step === 'options' && (
          <>
            <div className="bg-gradient-to-r from-green-500 to-teal-500 p-6 text-white">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Settings className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Approval Options</h2>
                  <p className="text-sm text-white/80">Customize your appearance settings</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-4 mb-6">
                {/* Enable Royalties */}
                <div className="flex items-start space-x-3 p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-xl border border-green-200">
                  <DollarSign className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-gray-900 text-sm">Enable Royalties</h4>
                      <label className="relative inline-block w-12 h-6">
                        <input
                          type="checkbox"
                          checked={approvalOptions.enableRoyalties}
                          onChange={(e) => setApprovalOptions({ ...approvalOptions, enableRoyalties: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-full h-full bg-gray-300 peer-checked:bg-green-500 rounded-full peer transition-colors"></div>
                        <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-6"></div>
                      </label>
                    </div>
                    <p className="text-xs text-gray-600">
                      Earn royalties from purchases linked to your outfit or influence
                    </p>
                  </div>
                </div>

                {/* Auto-Tag Wardrobe */}
                <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <Eye className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-gray-900 text-sm">Auto-Tag Wardrobe</h4>
                      <label className="relative inline-block w-12 h-6">
                        <input
                          type="checkbox"
                          checked={approvalOptions.autoTagWardrobe}
                          onChange={(e) => setApprovalOptions({ ...approvalOptions, autoTagWardrobe: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-full h-full bg-gray-300 peer-checked:bg-blue-500 rounded-full peer transition-colors"></div>
                        <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-6"></div>
                      </label>
                    </div>
                    <p className="text-xs text-gray-600">
                      Automatically sync detected clothing items to your digital closet
                    </p>
                  </div>
                </div>

                {/* Allow in Clone Trees */}
                <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <Shield className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-gray-900 text-sm">Allow in Clone Trees</h4>
                      <label className="relative inline-block w-12 h-6">
                        <input
                          type="checkbox"
                          checked={approvalOptions.allowInCloneTrees}
                          onChange={(e) => setApprovalOptions({ ...approvalOptions, allowInCloneTrees: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-full h-full bg-gray-300 peer-checked:bg-purple-500 rounded-full peer transition-colors"></div>
                        <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-6"></div>
                      </label>
                    </div>
                    <p className="text-xs text-gray-600">
                      Let others clone and remix content featuring you
                    </p>
                  </div>
                </div>

                {/* Visibility Level */}
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <h4 className="font-bold text-gray-900 text-sm mb-3">Visibility Level</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {(['public', 'friends', 'cliques'] as const).map((level) => (
                      <button
                        key={level}
                        onClick={() => setApprovalOptions({ ...approvalOptions, visibilityLevel: level })}
                        className={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                          approvalOptions.visibilityLevel === level
                            ? 'bg-blue-500 text-white shadow-lg'
                            : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                        }`}
                      >
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Confirm Button */}
              <button
                onClick={handleConfirmApproval}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                <Check className="w-5 h-5" />
                <span>Confirm Approval</span>
              </button>
            </div>
          </>
        )}

        {/* Denied Step */}
        {step === 'denied' && (
          <>
            <div className="bg-gradient-to-r from-red-500 to-blue-500 p-6 text-white">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <EyeOff className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Usage Denied</h2>
                  <p className="text-sm text-white/80">Help us understand why</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reason for denial (optional)
                </label>
                <div className="space-y-2">
                  {[
                    'Privacy concerns',
                    'Unflattering appearance',
                    'Wrong context/association',
                    'No permission was asked',
                    'Other'
                  ].map((reason) => (
                    <button
                      key={reason}
                      onClick={() => setDenyReason(reason)}
                      className={`w-full py-3 px-4 rounded-xl text-left text-sm font-medium transition-all ${
                        denyReason === reason
                          ? 'bg-red-100 border-2 border-red-500 text-red-700'
                          : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {reason}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                <p className="text-sm text-red-800 font-medium mb-1">What happens next:</p>
                <ul className="text-xs text-red-700 space-y-1 ml-4 list-disc">
                  <li>Video will be blurred or muted in sections featuring you</li>
                  <li>Uploader will be notified to edit or remove content</li>
                  <li>Content may be flagged for manual review</li>
                  <li>Your privacy preferences will be saved</li>
                </ul>
              </div>

              <button
                onClick={handleConfirmDeny}
                className="w-full py-4 bg-gradient-to-r from-red-500 to-blue-500 hover:from-red-600 hover:to-blue-600 text-white font-bold rounded-xl transition-all shadow-lg"
              >
                Confirm Denial
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
