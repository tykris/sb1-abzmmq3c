import React, { useState } from 'react';
import { X, Copy, Check, MessageCircle, Share2, Link as LinkIcon } from 'lucide-react';

interface SharePopupProps {
  isOpen: boolean;
  onClose: () => void;
  postTitle: string;
  postUrl: string;
  postId: string;
}

export const SharePopup: React.FC<SharePopupProps> = ({
  isOpen,
  onClose,
  postTitle,
  postUrl,
  postId
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(postUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const shareOptions = [
    {
      id: 'copy',
      label: 'Copy Link',
      icon: copied ? Check : Copy,
      action: handleCopyLink,
      color: copied ? 'bg-green-500' : 'bg-gray-900'
    },
    {
      id: 'message',
      label: 'Send Message',
      icon: MessageCircle,
      action: () => console.log('Share via message'),
      color: 'bg-cyan-500'
    },
    {
      id: 'share',
      label: 'Share',
      icon: Share2,
      action: () => {
        if (navigator.share) {
          navigator.share({
            title: postTitle,
            url: postUrl
          });
        }
      },
      color: 'bg-purple-500'
    }
  ];

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="fixed inset-x-0 bottom-0 z-50 bg-white dark:bg-gray-900 rounded-t-3xl shadow-2xl p-6 tesla-transition">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg text-gray-900 dark:text-white">Share</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-6">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Post Link</p>
          <div className="flex items-center gap-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-xl">
            <LinkIcon className="w-4 h-4 text-gray-500 flex-shrink-0" />
            <p className="text-sm text-gray-700 dark:text-gray-300 truncate flex-1">{postUrl}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {shareOptions.map((option) => {
            const IconComponent = option.icon;
            return (
              <button
                key={option.id}
                onClick={option.action}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <div className={`w-14 h-14 ${option.color} rounded-full flex items-center justify-center`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-medium text-gray-900 dark:text-white">
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};
