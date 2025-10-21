import React, { useState } from 'react';
import { Sparkles, TrendingUp, Users, Zap, Heart, MessageCircle, Share2, ShoppingBag, Plus, Filter, Grid, List, Play } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Navigation } from '../components/Navigation';
import { FloatingActionMenu } from '../components/FloatingActionMenu';
import { useAppContext } from '../context/AppContext';

interface FeedPlusPageProps {
  onPageChange?: (page: string) => void;
  onBack?: () => void;
}

export function FeedPlusPage({ onPageChange, onBack }: FeedPlusPageProps) {
  const { state } = useAppContext();
  const user = state.user;
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeFilter, setActiveFilter] = useState<'all' | 'following' | 'trending' | 'new'>('all');

  // Sample enhanced feed content
  const feedItems = [
    {
      id: '1',
      type: 'pov',
      creator: 'StyleIcon',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
      thumbnail: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800',
      title: 'Tokyo Street Style Breakdown',
      likes: 2847,
      comments: 234,
      shares: 189,
      duration: '2:34',
      trending: true,
      shoppable: true
    },
    {
      id: '2',
      type: 'highlight',
      creator: 'FashionWeek',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800',
      title: 'Milan Fashion Week Highlights',
      likes: 5621,
      comments: 445,
      shares: 892,
      itemCount: 12,
      trending: true,
      shoppable: true
    },
    {
      id: '3',
      type: 'story',
      creator: 'TrendSetter',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
      thumbnail: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800',
      title: 'Minimalist Summer Collection',
      likes: 1893,
      comments: 156,
      shares: 234,
      duration: '1:12',
      new: true,
      shoppable: true
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        title="Feed+"
        subtitle="Enhanced discovery feed with AI recommendations"
        onBack={onBack}
      />

      <div className="max-w-7xl mx-auto px-4 py-6 pb-32 md:pb-16">
        {/* Enhanced Controls */}
        <div className="flex items-center justify-between mb-6">
          {/* Filters */}
          <div className="flex items-center space-x-2">
            {['all', 'following', 'trending', 'new'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter as typeof activeFilter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === filter
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter === 'all' && 'All'}
                {filter === 'following' && 'Following'}
                {filter === 'trending' && 'Trending'}
                {filter === 'new' && 'New'}
              </button>
            ))}
          </div>

          {/* View Mode */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-blue-100 text-blue-600'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-blue-100 text-blue-600'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* AI Recommendations Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 mb-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center mb-2">
                <Sparkles className="w-6 h-6 mr-2" />
                <h3 className="text-xl font-bold">AI Curated For You</h3>
              </div>
              <p className="text-purple-100">
                Based on your taste profile, we think you'll love these
              </p>
            </div>
            <button className="px-6 py-3 bg-white text-purple-600 rounded-full font-semibold hover:bg-purple-50 transition-colors">
              Explore
            </button>
          </div>
        </div>

        {/* Enhanced Feed Grid/List */}
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-6'}>
          {feedItems.map((item) => (
            <div
              key={item.id}
              className={`bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group ${
                viewMode === 'list' ? 'flex' : ''
              }`}
            >
              {/* Thumbnail */}
              <div className={`relative ${viewMode === 'list' ? 'w-1/3' : 'aspect-[16/9]'}`}>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />

                {/* Overlay Icons */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                    <Play className="w-8 h-8 text-gray-900 ml-1" />
                  </button>
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {item.trending && (
                    <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      TRENDING
                    </span>
                  )}
                  {item.new && (
                    <span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full flex items-center">
                      <Sparkles className="w-3 h-3 mr-1" />
                      NEW
                    </span>
                  )}
                  {item.shoppable && (
                    <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center">
                      <ShoppingBag className="w-3 h-3 mr-1" />
                      SHOP
                    </span>
                  )}
                </div>

                {/* Duration/Count */}
                <div className="absolute bottom-4 right-4">
                  {item.duration && (
                    <span className="px-3 py-1 bg-black/80 text-white text-xs font-bold rounded-full">
                      {item.duration}
                    </span>
                  )}
                  {item.itemCount && (
                    <span className="px-3 py-1 bg-black/80 text-white text-xs font-bold rounded-full">
                      {item.itemCount} items
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                {/* Creator Info */}
                <div className="flex items-center mb-3">
                  <img
                    src={item.avatar}
                    alt={item.creator}
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{item.creator}</h4>
                    <p className="text-xs text-gray-500 uppercase">{item.type}</p>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                    Follow
                  </button>
                </div>

                {/* Title */}
                <h3 className="font-bold text-gray-900 mb-3">{item.title}</h3>

                {/* Engagement */}
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center hover:text-red-600 transition-colors">
                      <Heart className="w-5 h-5 mr-1" />
                      {item.likes.toLocaleString()}
                    </button>
                    <button className="flex items-center hover:text-blue-600 transition-colors">
                      <MessageCircle className="w-5 h-5 mr-1" />
                      {item.comments}
                    </button>
                    <button className="flex items-center hover:text-green-600 transition-colors">
                      <Share2 className="w-5 h-5 mr-1" />
                      {item.shares}
                    </button>
                  </div>
                  {item.shoppable && (
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-full text-xs font-bold hover:bg-blue-700 transition-colors">
                      Shop Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-8 text-center">
          <button className="px-8 py-3 bg-gray-900 text-white rounded-full font-semibold hover:bg-gray-800 transition-colors flex items-center mx-auto">
            <Plus className="w-5 h-5 mr-2" />
            Load More
          </button>
        </div>
      </div>

      {/* Floating Action Menu */}
      {onPageChange && (
        <div className="fixed bottom-32 right-6 z-50">
          <FloatingActionMenu
            onFacePin={() => onPageChange('facepin-page')}
            onWardrobe={() => onPageChange('wardrobe')}
            onStyleAssist={() => onPageChange('style-assist')}
            onLoop={() => onPageChange('loop')}
            onPOVCamera={() => onPageChange('feed')}
            onLOOPRank={() => onPageChange('looprank')}
            onContentUpload={() => onPageChange('content-architecture')}
          />
        </div>
      )}

      {/* Navigation Footer */}
      {onPageChange && (
        <Navigation
          currentPage="feed-plus"
          onPageChange={onPageChange}
          className="fixed bottom-0 left-0 right-0"
        />
      )}
    </div>
  );
}

export default FeedPlusPage;
