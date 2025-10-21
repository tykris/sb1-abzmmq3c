import React from 'react';
import { Heart, MessageCircle, Share2, ShoppingBag, Bookmark, Play, Eye, Users, Copy, Star, TrendingUp, MapPin, Clock, Crown, Zap, Sparkles, Folder as FolderIcon, Image as ImageIcon, Calendar, Ticket, ChefHat, Utensils, Plane, Compass, Dumbbell, Leaf, BookOpen, Film, Coffee, Store, Target, ArrowRight, UserPlus, Globe2 } from 'lucide-react';
import { FeedContentItem } from './TasteFeedContentEnhanced';

interface ContentCardProps {
  item: FeedContentItem;
  onClick: () => void;
}

// Folder Content Type - Collections/Curated Sets
export const FolderCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    {/* Image Grid Preview */}
    <div className="relative aspect-[4/3] bg-purple-50 dark:bg-purple-900">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      {/* Folder Badge */}
      <div className="absolute top-4 left-4 flex items-center gap-2 bg-purple-500 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
        <FolderIcon className="w-4 h-4" />
        <span>{item.media.itemCount} items</span>
      </div>

      {/* Trending Badge */}
      {item.metadata.isTrending && (
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-blue-500 text-white px-3 py-1.5 rounded-full text-xs font-bold">
          <TrendingUp className="w-3 h-3" />
          TRENDING
        </div>
      )}

      {/* Bottom Info Overlay */}
      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-xl mb-1 line-clamp-2">{item.title}</h3>
        <p className="text-white text-sm line-clamp-1">{item.description}</p>
      </div>
    </div>

    {/* Creator & Engagement */}
    <div className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm flex items-center gap-1">
              {item.creator.name}
              {item.creator.isVerified && <Crown className="w-3 h-3 text-yellow-500" />}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.metadata.timestamp}</p>
          </div>
        </div>
        {item.metadata.location && (
          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <MapPin className="w-3 h-3" />
            <span className="hidden sm:inline">{item.metadata.location.split(',')[0]}</span>
          </div>
        )}
      </div>

      {/* Engagement Stats */}
      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
            <Heart className="w-4 h-4" />
            <span>{formatNumber(item.engagement.likes)}</span>
          </button>
          <button className="flex items-center gap-1 hover:text-cyan-500 transition-colors">
            <MessageCircle className="w-4 h-4" />
            <span>{formatNumber(item.engagement.comments)}</span>
          </button>
          <button className="flex items-center gap-1 hover:text-purple-500 transition-colors">
            <Bookmark className="w-4 h-4" />
            <span>{formatNumber(item.engagement.saves)}</span>
          </button>
        </div>
        {item.commerce && (
          <div className="flex items-center gap-1 text-green-600 dark:text-green-400 font-semibold">
            <ShoppingBag className="w-4 h-4" />
            <span>{item.commerce.productCount} items</span>
          </div>
        )}
      </div>
    </div>
  </div>
);

// POV Content Type - Immersive First-Person Content
export const POVCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group relative"
  >
    <div className="relative aspect-[9/16] sm:aspect-video">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      {/* POV Badge */}
      <div className="absolute top-4 left-4 flex items-center gap-2 bg-cyan-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <Eye className="w-4 h-4" />
        <span>POV</span>
      </div>

      {/* Play Button for Video */}
      {item.media.type === 'video' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Play className="w-8 h-8 text-gray-900 ml-1" />
          </div>
        </div>
      )}

      {/* Duration */}
      {item.media.duration && (
        <div className="absolute bottom-20 right-4 bg-black text-white px-2 py-1 rounded-lg text-xs font-medium">
          {Math.floor(item.media.duration / 60)}:{(item.media.duration % 60).toString().padStart(2, '0')}
        </div>
      )}

      {/* Content Info */}
      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-xl mb-1 line-clamp-2">{item.title}</h3>
        <p className="text-white/90 text-sm line-clamp-2 mb-2">{item.description}</p>

        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-cyan-400"
          />
          <span className="text-white font-semibold text-sm flex items-center gap-1">
            {item.creator.name}
            {item.creator.isVerified && <Crown className="w-3 h-3 text-yellow-400" />}
          </span>
        </div>
      </div>
    </div>
  </div>
);

// Highlight Content Type - Story-Style Content
export const HighlightCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-orange-50 dark:bg-orange-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="relative aspect-[3/4] sm:aspect-[4/3]">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      {/* Highlight Badge */}
      <div className="absolute top-4 left-4 flex items-center gap-2 bg-orange-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <Sparkles className="w-4 h-4" />
        <span>HIGHLIGHT</span>
      </div>

      {/* Story Ring */}
      <div className="absolute top-4 right-4">
        <div className="relative">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-12 h-12 rounded-full object-cover"
          />
        </div>
      </div>

      {/* Content */}
      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-lg mb-2 line-clamp-2">{item.title}</h3>
        <div className="flex items-center justify-between">
          <span className="text-white/90 text-sm">{item.creator.name}</span>
          <div className="flex items-center gap-3 text-white/90 text-sm">
            <div className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              <span>{formatNumber(item.engagement.views)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              <span>{formatNumber(item.engagement.likes)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Shoppable Content Type - Direct Commerce Content
export const ShoppableCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="relative aspect-square">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      {/* Shopping Badge */}
      <div className="absolute top-4 left-4 flex items-center gap-2 bg-green-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <ShoppingBag className="w-4 h-4" />
        <span>SHOP</span>
      </div>

      {/* Price Tag */}
      {item.commerce && (
        <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
          ${item.commerce.priceRange.min} - ${item.commerce.priceRange.max}
        </div>
      )}

      {/* Product Count */}
      <div className="absolute bottom-4 right-4 bg-green-600 px-3 py-2 rounded-xl shadow-lg">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-4 h-4 text-white" />
          <span className="text-sm font-bold text-white">
            {item.commerce?.productCount} products
          </span>
        </div>
      </div>
    </div>

    {/* Info Section */}
    <div className="p-4">
      <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1 line-clamp-2">{item.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-1">{item.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-8 h-8 rounded-full object-cover"
          />
          <span className="text-sm font-semibold text-gray-900 dark:text-white">{item.creator.name}</span>
        </div>

        <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors">
          Shop Now
        </button>
      </div>
    </div>
  </div>
);

// Conversation Content Type - Live Discussion Threads
export const ConversationCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-cyan-50 dark:bg-cyan-900 rounded-3xl overflow-hidden border-2 border-cyan-200 dark:border-cyan-700 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          {item.metadata.conversationActive && (
            <span className="relative flex h-3 w-3">
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
          )}
          <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase">
            {item.metadata.conversationActive ? 'LIVE NOW' : 'CONVERSATION'}
          </span>
        </div>
        <div className="flex items-center gap-1 bg-cyan-100 dark:bg-cyan-800 px-3 py-1 rounded-full">
          <Users className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
          <span className="text-sm font-bold text-cyan-900 dark:text-cyan-300">{item.metadata.participantCount}</span>
        </div>
      </div>

      {/* Title & Description */}
      <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2 line-clamp-2">{item.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{item.description}</p>

      {/* Topics */}
      {item.metadata.topics && (
        <div className="flex flex-wrap gap-2 mb-4">
          {item.metadata.topics.map((topic, idx) => (
            <span key={idx} className="px-3 py-1 bg-white dark:bg-gray-800 rounded-full text-xs font-medium text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-700">
              {topic}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-cyan-200 dark:border-cyan-700">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-cyan-400"
          />
          <span className="text-sm font-semibold text-gray-900 dark:text-white">{item.creator.name}</span>
        </div>
        <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors">
          Join
        </button>
      </div>
    </div>
  </div>
);

// Review Content Type - Product/Experience Reviews
export const ReviewCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="relative aspect-video">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      {/* Review Badge */}
      <div className="absolute top-4 left-4 flex items-center gap-2 bg-yellow-500 text-gray-900 px-3 py-1.5 rounded-full text-sm font-bold">
        <Star className="w-4 h-4 fill-current" />
        <span>REVIEW</span>
      </div>

      {/* Rating */}
      <div className="absolute top-4 right-4 bg-orange-600 px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
        <Star className="w-4 h-4 fill-white text-white" />
        <span className="font-bold text-white text-sm">4.8</span>
      </div>

      {/* Title Overlay */}
      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-lg line-clamp-2">{item.title}</h3>
      </div>
    </div>

    {/* Review Content */}
    <div className="p-4">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">{item.description}</p>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-yellow-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm flex items-center gap-1">
              {item.creator.name}
              {item.creator.isVerified && <Crown className="w-3 h-3 text-yellow-500" />}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Verified Purchase</p>
          </div>
        </div>
      </div>

      {/* Engagement */}
      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <Heart className="w-4 h-4" />
          <span>{formatNumber(item.engagement.likes)}</span>
        </div>
        <div className="flex items-center gap-1">
          <MessageCircle className="w-4 h-4" />
          <span>{formatNumber(item.engagement.comments)}</span>
        </div>
        {item.commerce && (
          <div className="flex items-center gap-1 text-green-600 dark:text-green-400 ml-auto">
            <ShoppingBag className="w-4 h-4" />
            <span className="font-semibold">Shop Item</span>
          </div>
        )}
      </div>
    </div>
  </div>
);

// Clone Content Type - Remixed/Cloned Content
export const CloneCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group relative"
  >
    <div className="relative aspect-[4/3]">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      {/* Clone Badge */}
      <div className="absolute top-4 left-4 flex items-center gap-2 bg-indigo-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <Copy className="w-4 h-4" />
        <span>CLONE</span>
      </div>

      {/* Clone Count */}
      <div className="absolute top-4 right-4 bg-pink-600 px-3 py-1.5 rounded-full shadow-lg">
        <div className="flex items-center gap-1">
          <Copy className="w-4 h-4 text-white" />
          <span className="text-sm font-bold text-white">
            {item.metadata.cloneCount} clones
          </span>
        </div>
      </div>

      {/* Attribution Revenue */}
      {item.commerce?.revenue && (
        <div className="absolute bottom-4 right-4 bg-green-500 text-white px-3 py-1.5 rounded-full text-xs font-bold">
          ${formatNumber(item.commerce.revenue)} earned
        </div>
      )}

      {/* Content Info */}
      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-lg mb-1 line-clamp-2">{item.title}</h3>
        <p className="text-white/90 text-xs uppercase font-medium">
          {item.metadata.cloneType} • Cloneable
        </p>
      </div>
    </div>

    {/* Creator & Stats */}
    <div className="p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.creator.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Original Creator</p>
          </div>
        </div>

        <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors">
          Clone
        </button>
      </div>
    </div>
  </div>
);

// Event/Experience Card
export const EventCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="relative aspect-[4/3]">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      <div className="absolute top-4 left-4 flex items-center gap-2 bg-orange-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <Calendar className="w-4 h-4" />
        <span>EVENT</span>
      </div>

      {item.commerce && (
        <div className="absolute top-4 right-4 bg-amber-600 px-3 py-1.5 rounded-full shadow-lg">
          <div className="flex items-center gap-1">
            <Ticket className="w-4 h-4 text-white" />
            <span className="text-sm font-bold text-white">
              ${item.commerce.priceRange.min}+
            </span>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-xl mb-1 line-clamp-2">{item.title}</h3>
        {item.metadata.location && (
          <div className="flex items-center gap-1 text-white/90 text-sm">
            <MapPin className="w-4 h-4" />
            <span>{item.metadata.location}</span>
          </div>
        )}
      </div>
    </div>

    <div className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-orange-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.creator.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.metadata.timestamp}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Heart className="w-4 h-4" />
            <span>{formatNumber(item.engagement.likes)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{formatNumber(item.engagement.views)} interested</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Recipe/Tutorial Card
export const RecipeCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="relative aspect-[4/3]">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <ChefHat className="w-4 h-4" />
        <span>RECIPE</span>
      </div>

      {item.media.duration && (
        <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
          {Math.floor(item.media.duration / 60)}:{(item.media.duration % 60).toString().padStart(2, '0')}
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-xl mb-1 line-clamp-2">{item.title}</h3>
        <p className="text-white/90 text-sm">{item.description}</p>
      </div>
    </div>

    <div className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-red-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.creator.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.metadata.timestamp}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <Heart className="w-4 h-4" />
          <span>{formatNumber(item.engagement.likes)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Bookmark className="w-4 h-4" />
          <span>{formatNumber(item.engagement.saves)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Play className="w-4 h-4" />
          <span>{formatNumber(item.engagement.views)}</span>
        </div>
      </div>
    </div>
  </div>
);

// Travel Guide Card
export const TravelCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="relative aspect-[4/3]">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      <div className="absolute top-4 left-4 flex items-center gap-2 bg-blue-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <Plane className="w-4 h-4" />
        <span>TRAVEL</span>
      </div>

      {item.media.itemCount && (
        <div className="absolute top-4 right-4 bg-blue-600 px-3 py-1.5 rounded-full shadow-lg">
          <div className="flex items-center gap-1">
            <Compass className="w-4 h-4 text-white" />
            <span className="text-sm font-bold text-white">
              {item.media.itemCount} places
            </span>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-xl mb-1 line-clamp-2">{item.title}</h3>
        {item.metadata.location && (
          <div className="flex items-center gap-1 text-white/90 text-sm">
            <MapPin className="w-4 h-4" />
            <span>{item.metadata.location}</span>
          </div>
        )}
      </div>
    </div>

    <div className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.creator.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.metadata.timestamp}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <Heart className="w-4 h-4" />
          <span>{formatNumber(item.engagement.likes)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Bookmark className="w-4 h-4" />
          <span>{formatNumber(item.engagement.saves)}</span>
        </div>
      </div>
    </div>
  </div>
);

// Wellness Card
export const WellnessCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="relative aspect-[4/3]">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      <div className="absolute top-4 left-4 flex items-center gap-2 bg-green-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <Leaf className="w-4 h-4" />
        <span>WELLNESS</span>
      </div>

      {item.media.duration && (
        <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
          {item.media.duration} min
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-xl mb-1 line-clamp-2">{item.title}</h3>
      </div>
    </div>

    <div className="p-4">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{item.description}</p>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-green-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.creator.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.metadata.timestamp}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <Heart className="w-4 h-4" />
          <span>{formatNumber(item.engagement.likes)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Play className="w-4 h-4" />
          <span>{formatNumber(item.engagement.views)}</span>
        </div>
      </div>
    </div>
  </div>
);

// Media/Book Club Card
export const MediaCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="relative aspect-[4/3]">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      <div className="absolute top-4 left-4 flex items-center gap-2 bg-amber-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <BookOpen className="w-4 h-4" />
        <span>MEDIA</span>
      </div>

      {item.media.itemCount && (
        <div className="absolute top-4 right-4 bg-purple-600 px-3 py-1.5 rounded-full shadow-lg">
          <span className="text-sm font-bold text-white">
            {item.media.itemCount} picks
          </span>
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-xl mb-1 line-clamp-2">{item.title}</h3>
      </div>
    </div>

    <div className="p-4">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{item.description}</p>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-amber-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.creator.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.metadata.timestamp}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <Heart className="w-4 h-4" />
          <span>{formatNumber(item.engagement.likes)}</span>
        </div>
        <div className="flex items-center gap-1">
          <MessageCircle className="w-4 h-4" />
          <span>{formatNumber(item.engagement.comments)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Bookmark className="w-4 h-4" />
          <span>{formatNumber(item.engagement.saves)}</span>
        </div>
      </div>
    </div>
  </div>
);

// Local Discovery Card
export const LocalCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="relative aspect-[4/3]">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      <div className="absolute top-4 left-4 flex items-center gap-2 bg-teal-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <Store className="w-4 h-4" />
        <span>LOCAL</span>
      </div>

      {item.metadata.location && (
        <div className="absolute top-4 right-4 bg-teal-600 px-3 py-1.5 rounded-full shadow-lg">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4 text-white" />
            <span className="text-sm font-bold text-white">
              {item.metadata.location.split(',')[0]}
            </span>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-xl mb-1 line-clamp-2">{item.title}</h3>
      </div>
    </div>

    <div className="p-4">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{item.description}</p>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-teal-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.creator.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.metadata.timestamp}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <Heart className="w-4 h-4" />
          <span>{formatNumber(item.engagement.likes)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Bookmark className="w-4 h-4" />
          <span>{formatNumber(item.engagement.saves)}</span>
        </div>
      </div>
    </div>
  </div>
);

// Challenge Card
export const ChallengeCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="relative aspect-[4/3]">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      <div className="absolute top-4 left-4 flex items-center gap-2 bg-blue-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <Target className="w-4 h-4" />
        <span>CHALLENGE</span>
      </div>

      {item.metadata.participantCount && (
        <div className="absolute top-4 right-4 bg-cyan-600 px-3 py-1.5 rounded-full shadow-lg">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4 text-white" />
            <span className="text-sm font-bold text-white">
              {formatNumber(item.metadata.participantCount)} joined
            </span>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-xl mb-1 line-clamp-2">{item.title}</h3>
        <p className="text-white/90 text-sm">{item.description}</p>
      </div>
    </div>

    <div className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.creator.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.metadata.timestamp}</p>
          </div>
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors">
          Join
        </button>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <Heart className="w-4 h-4" />
          <span>{formatNumber(item.engagement.likes)}</span>
        </div>
        <div className="flex items-center gap-1">
          <MessageCircle className="w-4 h-4" />
          <span>{formatNumber(item.engagement.comments)}</span>
        </div>
      </div>
    </div>
  </div>
);

// Transformation/Before-After Card
export const TransformationCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="relative aspect-[4/3]">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      <div className="absolute top-4 left-4 flex items-center gap-2 bg-violet-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <ArrowRight className="w-4 h-4" />
        <span>BEFORE/AFTER</span>
      </div>

      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-xl mb-1 line-clamp-2">{item.title}</h3>
      </div>
    </div>

    <div className="p-4">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{item.description}</p>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-violet-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.creator.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.metadata.timestamp}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <Heart className="w-4 h-4" />
          <span>{formatNumber(item.engagement.likes)}</span>
        </div>
        <div className="flex items-center gap-1">
          <MessageCircle className="w-4 h-4" />
          <span>{formatNumber(item.engagement.comments)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Bookmark className="w-4 h-4" />
          <span>{formatNumber(item.engagement.saves)}</span>
        </div>
      </div>
    </div>
  </div>
);

// Collaboration Card
export const CollabCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="relative aspect-[4/3]">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      <div className="absolute top-4 left-4 flex items-center gap-2 bg-cyan-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <UserPlus className="w-4 h-4" />
        <span>COLLAB</span>
      </div>

      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-xl mb-1 line-clamp-2">{item.title}</h3>
        <p className="text-white/90 text-sm">Multi-creator collaboration</p>
      </div>
    </div>

    <div className="p-4">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{item.description}</p>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-cyan-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.creator.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {item.metadata.participantCount ? `+ ${item.metadata.participantCount - 1} others` : 'Creator'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <Heart className="w-4 h-4" />
          <span>{formatNumber(item.engagement.likes)}</span>
        </div>
        <div className="flex items-center gap-1">
          <MessageCircle className="w-4 h-4" />
          <span>{formatNumber(item.engagement.comments)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Eye className="w-4 h-4" />
          <span>{formatNumber(item.engagement.views)}</span>
        </div>
      </div>
    </div>
  </div>
);

// Cultural Deep Dive Card
export const CulturalCard: React.FC<ContentCardProps> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
  >
    <div className="relative aspect-[4/3]">
      <img
        src={item.media.thumbnailUrl}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      <div className="absolute top-4 left-4 flex items-center gap-2 bg-amber-600 text-white px-3 py-1.5 rounded-full text-sm font-bold">
        <Globe2 className="w-4 h-4" />
        <span>CULTURAL</span>
      </div>

      {item.metadata.location && (
        <div className="absolute top-4 right-4 bg-amber-600 px-3 py-1.5 rounded-full shadow-lg">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4 text-white" />
            <span className="text-sm font-bold text-white">
              {item.metadata.location}
            </span>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-xl mb-1 line-clamp-2">{item.title}</h3>
        <p className="text-white/90 text-sm line-clamp-1">{item.description}</p>
      </div>
    </div>

    <div className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img
            src={item.creator.avatar}
            alt={item.creator.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-amber-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm flex items-center gap-1">
              {item.creator.name}
              {item.creator.isVerified && <Crown className="w-3 h-3 text-amber-500" />}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Cultural Ambassador</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <Heart className="w-4 h-4" />
          <span>{formatNumber(item.engagement.likes)}</span>
        </div>
        <div className="flex items-center gap-1">
          <MessageCircle className="w-4 h-4" />
          <span>{formatNumber(item.engagement.comments)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Bookmark className="w-4 h-4" />
          <span>{formatNumber(item.engagement.saves)}</span>
        </div>
      </div>
    </div>
  </div>
);

// Helper function
function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}
