import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, ShoppingBag, Bookmark, Play, Eye, Users, Copy, Star, TrendingUp, MapPin, Crown, Folder as FolderIcon, MoreVertical, Send } from 'lucide-react';
import { FeedContentItem } from './TasteFeedContentEnhanced';

interface VerticalCardProps {
  item: FeedContentItem;
  onClick: () => void;
}

const formatNumber = (num: number): string => {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
};

export const VerticalFolderCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 overflow-hidden border-b border-gray-200 dark:border-gray-800">
      {/* Creator Header */}
      <div className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-11 h-11 rounded-full object-cover ring-2 ring-purple-400"
          />
          <div>
            <div className="flex items-center gap-2">
              <p className="font-bold text-gray-900 dark:text-white text-base">
                {item.creator.name}
              </p>
              {item.creator.isVerified && <Crown className="w-4 h-4 text-yellow-500" />}
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <span>{item.metadata.timestamp}</span>
              {item.metadata.location && (
                <>
                  <span>•</span>
                  <MapPin className="w-3 h-3 inline" />
                  <span>{item.metadata.location.split(',')[0]}</span>
                </>
              )}
            </div>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
          <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
      </div>

      {/* Main Image with Overlay Info */}
      <div className="relative aspect-[4/3] bg-purple-50 dark:bg-purple-900 cursor-pointer" onClick={onClick}>
        <img
          src={item.media.thumbnailUrl}
          alt={item.title}
          className="w-full h-full object-cover"
        />

        {/* Folder Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2 bg-purple-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
          <FolderIcon className="w-4 h-4" />
          <span>{item.media.itemCount} items</span>
        </div>

        {/* Trending Badge */}
        {item.metadata.isTrending && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-blue-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
            <TrendingUp className="w-3 h-3" />
            TRENDING
          </div>
        )}

        {/* Title at Bottom */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-white font-bold text-lg mb-1 line-clamp-2 drop-shadow-lg">{item.title}</h3>
          <p className="text-white text-sm line-clamp-1 drop-shadow-md">{item.description}</p>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-5">
          <button
            onClick={() => setLiked(!liked)}
            className="flex items-center gap-2 group transition-transform active:scale-95"
          >
            <Heart
              className={`w-6 h-6 transition-colors ${
                liked ? 'fill-rose-500 text-red-500' : 'text-gray-700 dark:text-gray-300 group-hover:text-red-500'
              }`}
            />
            <span className={`font-semibold text-sm ${liked ? 'text-red-500' : 'text-gray-900 dark:text-white'}`}>
              {formatNumber(item.engagement.likes + (liked ? 1 : 0))}
            </span>
          </button>

          <button className="flex items-center gap-2 group transition-transform active:scale-95">
            <MessageCircle className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-cyan-500 transition-colors" />
            <span className="font-semibold text-sm text-gray-900 dark:text-white">
              {formatNumber(item.engagement.comments)}
            </span>
          </button>

          <button className="flex items-center gap-2 group transition-transform active:scale-95">
            <Send className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-purple-500 transition-colors" />
            <span className="font-semibold text-sm text-gray-900 dark:text-white">
              {formatNumber(item.engagement.shares)}
            </span>
          </button>
        </div>

        <button
          onClick={() => setSaved(!saved)}
          className="transition-transform active:scale-95"
        >
          <Bookmark
            className={`w-6 h-6 transition-colors ${
              saved ? 'fill-purple-500 text-purple-500' : 'text-gray-700 dark:text-gray-300 hover:text-purple-500'
            }`}
          />
        </button>
      </div>

      {/* Commerce Info */}
      {item.commerce && (
        <div className="px-4 pb-4 pt-1">
          <div className="flex items-center justify-between bg-green-50 dark:bg-green-900 px-4 py-3 rounded-xl">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-green-600 dark:text-green-400" />
              <span className="text-sm font-semibold text-green-700 dark:text-green-300">
                {item.commerce.productCount} products available
              </span>
            </div>
            <button className="text-xs font-bold text-gray-900 bg-white hover:bg-gray-50 border border-gray-300 hover:border-green-400 px-3 py-1.5 rounded-lg transition-colors">
              Shop Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const VerticalPOVCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 overflow-hidden border-b border-gray-200 dark:border-gray-800">
      {/* Creator Header */}
      <div className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-11 h-11 rounded-full object-cover ring-2 ring-cyan-400"
          />
          <div>
            <div className="flex items-center gap-2">
              <p className="font-bold text-gray-900 dark:text-white text-base">
                {item.creator.name}
              </p>
              {item.creator.isVerified && <Crown className="w-4 h-4 text-yellow-500" />}
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <span>{item.metadata.timestamp}</span>
              {item.metadata.location && (
                <>
                  <span>•</span>
                  <MapPin className="w-3 h-3 inline" />
                  <span>{item.metadata.location.split(',')[0]}</span>
                </>
              )}
            </div>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
          <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
      </div>

      {/* Video/Image Content */}
      <div className="relative aspect-[9/16] sm:aspect-video bg-black cursor-pointer" onClick={onClick}>
        <img
          src={item.media.thumbnailUrl}
          alt={item.title}
          className="w-full h-full object-cover"
        />

        {/* POV Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2 bg-cyan-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
          <Eye className="w-4 h-4" />
          <span>POV</span>
        </div>

        {/* Play Button */}
        {item.media.type === 'video' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-gray-900 ml-1" />
            </div>
          </div>
        )}

        {/* Duration */}
        {item.media.duration && (
          <div className="absolute bottom-16 right-3 bg-black text-white px-2.5 py-1 rounded-lg text-xs font-bold">
            {Math.floor(item.media.duration / 60)}:{(item.media.duration % 60).toString().padStart(2, '0')}
          </div>
        )}

        {/* Title at Bottom */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-white font-bold text-lg mb-1 line-clamp-2 drop-shadow-lg">{item.title}</h3>
          <p className="text-white/95 text-sm line-clamp-2 drop-shadow-md">{item.description}</p>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-5">
          <button
            onClick={() => setLiked(!liked)}
            className="flex items-center gap-2 group transition-transform active:scale-95"
          >
            <Heart
              className={`w-6 h-6 transition-colors ${
                liked ? 'fill-rose-500 text-red-500' : 'text-gray-700 dark:text-gray-300 group-hover:text-red-500'
              }`}
            />
            <span className={`font-semibold text-sm ${liked ? 'text-red-500' : 'text-gray-900 dark:text-white'}`}>
              {formatNumber(item.engagement.likes + (liked ? 1 : 0))}
            </span>
          </button>

          <button className="flex items-center gap-2 group transition-transform active:scale-95">
            <MessageCircle className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-cyan-500 transition-colors" />
            <span className="font-semibold text-sm text-gray-900 dark:text-white">
              {formatNumber(item.engagement.comments)}
            </span>
          </button>

          <button className="flex items-center gap-2 group transition-transform active:scale-95">
            <Send className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-purple-500 transition-colors" />
            <span className="font-semibold text-sm text-gray-900 dark:text-white">
              {formatNumber(item.engagement.shares)}
            </span>
          </button>
        </div>

        <button
          onClick={() => setSaved(!saved)}
          className="transition-transform active:scale-95"
        >
          <Bookmark
            className={`w-6 h-6 transition-colors ${
              saved ? 'fill-cyan-500 text-cyan-500' : 'text-gray-700 dark:text-gray-300 hover:text-cyan-500'
            }`}
          />
        </button>
      </div>
    </div>
  );
};

export const VerticalHighlightCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 overflow-hidden border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-11 h-11 rounded-full object-cover ring-2 ring-orange-400"
          />
          <div>
            <div className="flex items-center gap-2">
              <p className="font-bold text-gray-900 dark:text-white text-base">{item.creator.name}</p>
              {item.creator.isVerified && <Crown className="w-4 h-4 text-yellow-500" />}
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <span>{item.metadata.timestamp}</span>
              {item.metadata.location && (
                <>
                  <span>•</span>
                  <MapPin className="w-3 h-3 inline" />
                  <span>{item.metadata.location}</span>
                </>
              )}
            </div>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
          <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
      </div>

      <div className="relative aspect-square sm:aspect-[4/3] bg-orange-50 dark:bg-orange-900 cursor-pointer" onClick={onClick}>
        <img src={item.media.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />

        <div className="absolute top-3 left-3 flex items-center gap-2 bg-orange-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
          <Star className="w-4 h-4 fill-white" />
          <span>HIGHLIGHT</span>
        </div>

        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-white font-bold text-lg mb-1 line-clamp-2 drop-shadow-lg">{item.title}</h3>
          <p className="text-white/95 text-sm line-clamp-2 drop-shadow-md">{item.description}</p>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-5">
          <button onClick={() => setLiked(!liked)} className="flex items-center gap-2 group transition-transform active:scale-95">
            <Heart className={`w-6 h-6 transition-colors ${liked ? 'fill-rose-500 text-red-500' : 'text-gray-700 dark:text-gray-300 group-hover:text-red-500'}`} />
            <span className={`font-semibold text-sm ${liked ? 'text-red-500' : 'text-gray-900 dark:text-white'}`}>
              {formatNumber(item.engagement.likes + (liked ? 1 : 0))}
            </span>
          </button>
          <button className="flex items-center gap-2 group transition-transform active:scale-95">
            <MessageCircle className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-cyan-500 transition-colors" />
            <span className="font-semibold text-sm text-gray-900 dark:text-white">{formatNumber(item.engagement.comments)}</span>
          </button>
          <button className="flex items-center gap-2 group transition-transform active:scale-95">
            <Send className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-purple-500 transition-colors" />
            <span className="font-semibold text-sm text-gray-900 dark:text-white">{formatNumber(item.engagement.shares)}</span>
          </button>
        </div>
        <button onClick={() => setSaved(!saved)} className="transition-transform active:scale-95">
          <Bookmark className={`w-6 h-6 transition-colors ${saved ? 'fill-orange-500 text-orange-500' : 'text-gray-700 dark:text-gray-300 hover:text-orange-500'}`} />
        </button>
      </div>
    </div>
  );
};

export const VerticalShoppableCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 overflow-hidden border-b-4 border-green-200 dark:border-green-800">
      <div className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <img src={item.creator.avatar} alt={item.creator.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-green-400" />
          <div>
            <div className="flex items-center gap-2">
              <p className="font-bold text-gray-900 dark:text-white text-base">{item.creator.name}</p>
              {item.creator.isVerified && <Crown className="w-4 h-4 text-yellow-500" />}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.metadata.timestamp}</p>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
          <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
      </div>

      <div className="relative aspect-[4/3] cursor-pointer" onClick={onClick}>
        <img src={item.media.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />

        <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
          <ShoppingBag className="w-4 h-4" />
          <span>SHOP</span>
          <span className="text-xs">${item.commerce?.priceRange.min} - ${item.commerce?.priceRange.max}</span>
        </div>

        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-white font-bold text-lg mb-1 line-clamp-2 drop-shadow-lg">{item.title}</h3>
          <p className="text-white text-sm line-clamp-1 drop-shadow-md">{item.description}</p>
        </div>
      </div>

      <div className="px-4 py-3 bg-green-50 dark:bg-green-900">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-green-600 dark:text-green-400" />
            <span className="text-sm font-bold text-green-700 dark:text-green-300">{item.commerce?.productCount} products</span>
          </div>
          <button className="bg-white hover:bg-gray-50 text-gray-900 px-4 py-2 rounded-xl font-bold text-sm transition-colors border border-gray-300 hover:border-green-400">
            Shop Now
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <button onClick={() => setLiked(!liked)} className="flex items-center gap-2 group">
              <Heart className={`w-5 h-5 ${liked ? 'fill-rose-500 text-red-500' : 'text-gray-700 dark:text-gray-300'}`} />
              <span className="font-semibold text-sm text-gray-900 dark:text-white">{formatNumber(item.engagement.likes)}</span>
            </button>
            <button className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <span className="font-semibold text-sm text-gray-900 dark:text-white">{formatNumber(item.engagement.comments)}</span>
            </button>
          </div>
          <button onClick={() => setSaved(!saved)}>
            <Bookmark className={`w-5 h-5 ${saved ? 'fill-green-500 text-green-500' : 'text-gray-700 dark:text-gray-300'}`} />
          </button>
        </div>
      </div>
    </div>
  );
};

export const VerticalConversationCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 overflow-hidden border-b-4 border-blue-200 dark:border-blue-800">
      <div className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <img src={item.creator.avatar} alt={item.creator.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-blue-400" />
          <div>
            <div className="flex items-center gap-2">
              <p className="font-bold text-gray-900 dark:text-white text-base">{item.creator.name}</p>
              {item.creator.isVerified && <Crown className="w-4 h-4 text-yellow-500" />}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.metadata.timestamp}</p>
          </div>
        </div>
        {item.metadata.conversationActive && (
          <div className="flex items-center gap-2 bg-green-100 dark:bg-green-800 text-green-600 dark:text-green-400 px-3 py-1.5 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-bold">LIVE NOW</span>
          </div>
        )}
      </div>

      <div className="px-4 pb-4">
        <h3 className="text-gray-900 dark:text-white font-bold text-xl mb-2">{item.title}</h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">{item.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {item.metadata.conversationTags?.slice(0, 3).map((tag, i) => (
            <span key={i} className="bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-semibold">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-900 px-4 py-3 rounded-xl mb-3">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-bold text-blue-700 dark:text-blue-300">{item.metadata.participantCount} people talking</span>
          </div>
          <button className="bg-white hover:bg-gray-50 text-gray-900 px-4 py-2 rounded-xl font-bold text-sm transition-colors border border-gray-300 hover:border-blue-400 flex items-center gap-2" onClick={onClick}>
            <div className="bg-blue-100 p-1 rounded">
              <Users className="w-4 h-4 text-blue-600" />
            </div>
            Join
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <button onClick={() => setLiked(!liked)} className="flex items-center gap-2">
              <Heart className={`w-5 h-5 ${liked ? 'fill-rose-500 text-red-500' : 'text-gray-700 dark:text-gray-300'}`} />
              <span className="font-semibold text-sm text-gray-900 dark:text-white">{formatNumber(item.engagement.likes)}</span>
            </button>
            <button className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <span className="font-semibold text-sm text-gray-900 dark:text-white">{formatNumber(item.engagement.comments)}</span>
            </button>
          </div>
          <button className="flex items-center gap-2">
            <Send className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const VerticalReviewCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 overflow-hidden border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <img src={item.creator.avatar} alt={item.creator.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-yellow-400" />
          <div>
            <div className="flex items-center gap-2">
              <p className="font-bold text-gray-900 dark:text-white text-base">{item.creator.name}</p>
              {item.creator.isVerified && <Crown className="w-4 h-4 text-yellow-500" />}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.metadata.timestamp}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-orange-500 text-white px-3 py-1.5 rounded-full font-bold text-sm shadow-lg">
          <Star className="w-4 h-4 fill-white" />
          <span>{item.metadata.rating}</span>
        </div>
      </div>

      <div className="relative aspect-[16/10] cursor-pointer" onClick={onClick}>
        <img src={item.media.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />

        <div className="absolute top-3 left-3 bg-yellow-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
          REVIEW
        </div>

        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-white font-bold text-lg mb-1 line-clamp-2 drop-shadow-lg">{item.title}</h3>
        </div>
      </div>

      <div className="p-4">
        <p className="text-gray-700 dark:text-gray-300 text-sm mb-3 line-clamp-3">{item.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <button onClick={() => setLiked(!liked)} className="flex items-center gap-2">
              <Heart className={`w-5 h-5 ${liked ? 'fill-rose-500 text-red-500' : 'text-gray-700 dark:text-gray-300'}`} />
              <span className="font-semibold text-sm text-gray-900 dark:text-white">{formatNumber(item.engagement.likes)}</span>
            </button>
            <button className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <span className="font-semibold text-sm text-gray-900 dark:text-white">{formatNumber(item.engagement.comments)}</span>
            </button>
            <button className="flex items-center gap-2">
              <Send className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
          </div>
          <button onClick={() => setSaved(!saved)}>
            <Bookmark className={`w-5 h-5 ${saved ? 'fill-yellow-500 text-yellow-500' : 'text-gray-700 dark:text-gray-300'}`} />
          </button>
        </div>
      </div>
    </div>
  );
};

export const VerticalCloneCard: React.FC<VerticalCardProps> = ({ item, onClick }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 overflow-hidden border-b-4 border-blue-200 dark:border-blue-800">
      <div className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <img src={item.creator.avatar} alt={item.creator.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-blue-400" />
          <div>
            <div className="flex items-center gap-2">
              <p className="font-bold text-gray-900 dark:text-white text-base">{item.creator.name}</p>
              {item.creator.isVerified && <Crown className="w-4 h-4 text-yellow-500" />}
              <span className="text-xs bg-green-100 dark:bg-green-800 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full font-semibold">Original</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.metadata.timestamp}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-blue-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
          <Copy className="w-4 h-4" />
          <span>{item.metadata.cloneCount}</span>
        </div>
      </div>

      <div className="relative aspect-[4/3] cursor-pointer" onClick={onClick}>
        <img src={item.media.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />

        <div className="absolute top-3 left-3 bg-blue-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
          <Copy className="w-4 h-4" />
          <span>CLONE</span>
        </div>

        {item.metadata.revenue && (
          <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
            ${formatNumber(item.metadata.revenue)} earned
          </div>
        )}

        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-white font-bold text-lg mb-1 line-clamp-2 drop-shadow-lg">{item.title}</h3>
          <p className="text-white text-sm line-clamp-1 drop-shadow-md">{item.description}</p>
        </div>
      </div>

      <div className="px-4 py-3 bg-blue-50 dark:bg-blue-900">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-bold text-blue-600 dark:text-blue-400">{item.metadata.cloneCount} people</span> have cloned this
          </div>
          <button className="bg-white hover:bg-gray-50 text-gray-900 px-4 py-2 rounded-xl font-bold text-sm transition-colors border border-gray-300 hover:border-blue-400 flex items-center gap-2">
            <div className="bg-blue-100 p-1 rounded">
              <Copy className="w-4 h-4 text-blue-600" />
            </div>
            Clone
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <button onClick={() => setLiked(!liked)} className="flex items-center gap-2">
              <Heart className={`w-5 h-5 ${liked ? 'fill-rose-500 text-red-500' : 'text-gray-700 dark:text-gray-300'}`} />
              <span className="font-semibold text-sm text-gray-900 dark:text-white">{formatNumber(item.engagement.likes)}</span>
            </button>
            <button className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <span className="font-semibold text-sm text-gray-900 dark:text-white">{formatNumber(item.engagement.comments)}</span>
            </button>
          </div>
          <button onClick={() => setSaved(!saved)}>
            <Bookmark className={`w-5 h-5 ${saved ? 'fill-blue-500 text-blue-500' : 'text-gray-700 dark:text-gray-300'}`} />
          </button>
        </div>
      </div>
    </div>
  );
};
