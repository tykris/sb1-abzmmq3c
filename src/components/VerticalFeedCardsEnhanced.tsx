import React, { useState, useRef } from 'react';
import { ShoppingBag, Play, Eye, Users, Copy, Star, TrendingUp, MapPin, Crown, Folder as FolderIcon, MoreVertical, Sparkles, Pause, Maximize2 } from 'lucide-react';
import { FeedContentItem } from './TasteFeedContentEnhanced';
import { CommentSheet } from './CommentSheet';
import { SharePopup } from './SharePopup';
import { CloneRemixSheet } from './CloneRemixSheet';
import { SocialActionBar } from './SocialActionBar';
import { TasteAIPersonalizationDisplay } from './TasteAIPersonalizationDisplay';

interface VerticalCardProps {
  item: FeedContentItem;
  onClick: () => void;
}

interface CreatorHeaderProps {
  creator: FeedContentItem['creator'];
  timestamp: string;
  location?: string;
  ringColor?: string;
}

const CreatorHeader: React.FC<CreatorHeaderProps> = ({ creator, timestamp, location, ringColor = 'ring-blue-400' }) => (
  <div className="flex items-center justify-between p-4 pb-3">
    <div className="flex items-center gap-3">
      <img
        src={creator.avatar}
        alt={creator.name}
        loading="lazy"
        className={`w-11 h-11 rounded-full object-cover ring-2 ${ringColor}`}
      />
      <div>
        <div className="flex items-center gap-2">
          <p className="font-bold text-gray-900 dark:text-white text-base">
            {creator.name}
          </p>
          {creator.isVerified && <Crown className="w-4 h-4 text-yellow-500" />}
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <span>{timestamp}</span>
          {location && (
            <>
              <span>•</span>
              <MapPin className="w-3 h-3 inline" />
              <span>{location.split(',')[0]}</span>
            </>
          )}
        </div>
      </div>
    </div>
    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
      <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
    </button>
  </div>
);

// Base Video Card Component - All content types use this structure
const BaseVideoCard: React.FC<VerticalCardProps & {
  badgeIcon?: React.ReactNode;
  badgeText?: string;
  badgeColor?: string;
  contentType: string;
  showPreview?: boolean;
  showShopNow?: boolean;
}> = ({ item, onClick, badgeIcon, badgeText, badgeColor = 'bg-blue-500', contentType, showPreview = true, showShopNow = false }) => {
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showClone, setShowClone] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPreviewMode, setShowPreviewMode] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="bg-white dark:bg-gray-900 overflow-hidden border-b border-gray-200 dark:border-gray-800">
      <CreatorHeader
        creator={item.creator}
        timestamp={item.metadata.timestamp}
        location={item.metadata.location}
        ringColor={`ring-${badgeColor.split('-')[1]}-400`}
      />

      {/* Video Content - 9:16 Aspect Ratio (TikTok/Reels style) */}
      <div className="relative aspect-[9/16] bg-gray-900 cursor-pointer group" onClick={onClick}>
        <video
          ref={videoRef}
          src={item.media.url}
          poster={item.media.thumbnailUrl}
          className="w-full h-full object-cover"
          loop
          playsInline
          muted
        />

        {/* Tap to Open Overlay - Shows user can tap */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <div className="w-24 h-24 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl">
            <Maximize2 className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* TasteAI Personalization Badge - Top Left */}
        <div className="absolute top-3 left-3 z-20 pointer-events-none">
          <TasteAIPersonalizationDisplay
            contentId={item.id}
            contentTitle={item.title}
            compact={true}
          />
        </div>

        {/* Category Badge - Moved to Top Right with Trending */}
        {badgeIcon && badgeText && (
          <div className={`absolute top-3 right-3 flex items-center gap-2 ${badgeColor} text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg pointer-events-none`}>
            {badgeIcon}
            <span>{badgeText}</span>
          </div>
        )}

        {/* Trending Badge */}
        {item.metadata.isTrending && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-red-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg animate-pulse pointer-events-none">
            <TrendingUp className="w-3 h-3" />
            TRENDING
          </div>
        )}

        {/* Video Duration */}
        {item.media.duration && (
          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-xs font-bold pointer-events-none">
            {Math.floor(item.media.duration / 60)}:{(item.media.duration % 60).toString().padStart(2, '0')}
          </div>
        )}

        {/* Caption Overlay */}
        <div className="absolute bottom-3 left-3 right-3 text-white drop-shadow-lg pointer-events-none">
          <h3 className="font-bold text-base mb-1 line-clamp-2">{item.title}</h3>
          <p className="text-white/95 text-sm line-clamp-2">{item.description}</p>
          {item.commerce && (
            <div className="flex items-center gap-2 mt-2 text-xs bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full w-fit">
              <ShoppingBag className="w-3 h-3" />
              <span>{item.commerce.productCount} products • Tap to shop</span>
            </div>
          )}
        </div>
      </div>

      {/* Action Bar */}
      <SocialActionBar
        contentId={item.id}
        contentType={contentType}
        onCommentClick={() => setShowComments(true)}
        onShareClick={() => setShowShare(true)}
      />

      {/* Clone/Remix Button */}
      {item.metadata.isCloneable && (
        <div className="px-4 pb-4 pt-1">
          <button
            onClick={() => setShowClone(true)}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition-all shadow-md hover:shadow-lg"
          >
            <Copy className="w-5 h-5" />
            Clone/Remix ({item.engagement.clones || 0})
          </button>
        </div>
      )}

      {/* Commerce Info Banner */}
      {item.commerce && (
        <div className="px-4 pb-4 pt-1">
          <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/30 px-4 py-3 rounded-xl border border-green-200 dark:border-green-800">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-green-600 dark:text-green-400" />
              <span className="text-sm font-semibold text-green-700 dark:text-green-300">
                {item.commerce.productCount} products available
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <CommentSheet
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        postTitle={item.title}
        contentId={item.id}
        contentType={contentType}
      />

      <SharePopup
        isOpen={showShare}
        onClose={() => setShowShare(false)}
        postTitle={item.title}
        postUrl={`https://posey.app/${contentType}/${item.id}`}
        postId={item.id}
      />

      <CloneRemixSheet
        isOpen={showClone}
        onClose={() => setShowClone(false)}
        postTitle={item.title}
        postType={contentType}
        onClone={() => console.log('Cloned!')}
        onRemix={() => console.log('Remixed!')}
      />
    </div>
  );
};

// Folder Card - Collection of video clips
export const VerticalFolderCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  return (
    <BaseVideoCard
      item={item}
      onClick={onClick}
      badgeIcon={<FolderIcon className="w-4 h-4" />}
      badgeText={`${item.media.itemCount || 1} clips`}
      badgeColor="bg-purple-600"
      contentType="folder"
      showPreview={true}
      showShopNow={!!item.commerce}
    />
  );
};

// POV Card - Point of View video content
export const VerticalPOVCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  return (
    <BaseVideoCard
      item={item}
      onClick={onClick}
      badgeIcon={<Eye className="w-4 h-4" />}
      badgeText="POV"
      badgeColor="bg-blue-600"
      contentType="pov"
      showPreview={true}
      showShopNow={!!item.commerce}
    />
  );
};

// Highlight Card - Short highlight video reels
export const VerticalHighlightCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  return (
    <BaseVideoCard
      item={item}
      onClick={onClick}
      badgeIcon={<Sparkles className="w-4 h-4" />}
      badgeText="Highlight"
      badgeColor="bg-amber-600"
      contentType="highlight"
      showPreview={true}
      showShopNow={!!item.commerce}
    />
  );
};

// Shoppable Card - Video content with shopping focus
export const VerticalShoppableCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  return (
    <BaseVideoCard
      item={item}
      onClick={onClick}
      badgeIcon={<ShoppingBag className="w-4 h-4" />}
      badgeText="Shoppable"
      badgeColor="bg-green-600"
      contentType="shoppable"
      showPreview={true}
      showShopNow={true}
    />
  );
};

// Conversation Card - Discussion-based video content
export const VerticalConversationCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  return (
    <BaseVideoCard
      item={item}
      onClick={onClick}
      badgeIcon={<Users className="w-4 h-4" />}
      badgeText="Live Chat"
      badgeColor="bg-cyan-600"
      contentType="conversation"
      showPreview={false}
      showShopNow={false}
    />
  );
};

// Review Card - Product review video content
export const VerticalReviewCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  return (
    <BaseVideoCard
      item={item}
      onClick={onClick}
      badgeIcon={<Star className="w-4 h-4" />}
      badgeText="Review"
      badgeColor="bg-orange-600"
      contentType="review"
      showPreview={true}
      showShopNow={!!item.commerce}
    />
  );
};

// Clone Card - Cloned/Remixed video content
export const VerticalCloneCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  return (
    <BaseVideoCard
      item={item}
      onClick={onClick}
      badgeIcon={<Copy className="w-4 h-4" />}
      badgeText="Clone"
      badgeColor="bg-pink-600"
      contentType="clone"
      showPreview={true}
      showShopNow={!!item.commerce}
    />
  );
};
