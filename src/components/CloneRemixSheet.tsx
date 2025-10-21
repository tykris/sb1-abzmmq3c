import React, { useState } from 'react';
import { X, Copy, Sparkles, Edit3, Download } from 'lucide-react';

interface CloneRemixSheetProps {
  isOpen: boolean;
  onClose: () => void;
  postTitle: string;
  postType: string;
  onClone: () => void;
  onRemix: () => void;
}

export const CloneRemixSheet: React.FC<CloneRemixSheetProps> = ({
  isOpen,
  onClose,
  postTitle,
  postType,
  onClone,
  onRemix
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleClone = () => {
    setSelectedOption('clone');
    setTimeout(() => {
      onClone();
      onClose();
      setSelectedOption(null);
    }, 300);
  };

  const handleRemix = () => {
    setSelectedOption('remix');
    setTimeout(() => {
      onRemix();
      onClose();
      setSelectedOption(null);
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="fixed inset-x-0 bottom-0 z-50 bg-white dark:bg-gray-900 rounded-t-3xl shadow-2xl p-6 tesla-transition">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white">Clone or Remix</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{postTitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleClone}
            className={`w-full p-5 rounded-2xl border-2 transition-all hover:scale-[1.02] ${
              selectedOption === 'clone'
                ? 'border-green-500 bg-green-50 dark:bg-green-900/20 scale-95'
                : 'border-gray-200 dark:border-gray-700 hover:border-green-400'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Copy className="w-6 h-6 text-white" />
              </div>
              <div className="text-left flex-1">
                <h4 className="font-bold text-base text-gray-900 dark:text-white">Clone</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Save exact copy to your collection
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={handleRemix}
            className={`w-full p-5 rounded-2xl border-2 transition-all hover:scale-[1.02] ${
              selectedOption === 'remix'
                ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 scale-95'
                : 'border-gray-200 dark:border-gray-700 hover:border-purple-400'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="text-left flex-1">
                <h4 className="font-bold text-base text-gray-900 dark:text-white">Remix with AI</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Personalize with your taste and style
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={() => {
              onClose();
            }}
            className="w-full p-5 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-cyan-400 transition-all hover:scale-[1.02]"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Edit3 className="w-6 h-6 text-white" />
              </div>
              <div className="text-left flex-1">
                <h4 className="font-bold text-base text-gray-900 dark:text-white">Edit Copy</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Customize and make your own version
                </p>
              </div>
            </div>
          </button>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 mt-6 text-center">
          Creator will be credited and earn from your clone
        </p>
      </div>
    </>
  );
};
