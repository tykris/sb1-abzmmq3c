import React, { useState, useEffect } from 'react';
import { Crown, Users, ShoppingBag, Globe, Star, Eye, MessageCircle, Heart, Bookmark, Share2, Play, TrendingUp, DollarSign, BarChart3, Shield, Settings, Bell, Copy, AlertTriangle, CheckCircle, Clock, Zap, Gift, Calendar, Camera, Sparkles, Award, Target, RefreshCw, Download, Filter, Search, Plus, X, ChevronDown, ChevronUp, Pause, Volume2, ThumbsUp, Reply, Send, UserPlus, Lock, Unlock, CreditCard, PieChart, MapPin, Headphones, Video, Mic, FileText, ExternalLink, ArrowRight, Activity, Layers, Coins, Wallet, UserCheck, Flag, Ban, CheckSquare, XSquare, Trash2, CreditCard as Edit, Info, Smartphone, Monitor, Palette, Briefcase, Newspaper, ArrowLeft, BarChart } from 'lucide-react';
import { useBrandStorefront } from '../hooks/useBrandStorefront';
import { BrandAnalytics } from './BrandAnalytics';

interface BrandStorefrontPageProps {
  brandId: string;
  isOwner?: boolean;
}

export const BrandStorefrontPage: React.FC<BrandStorefrontPageProps> = ({
  brandId,
  isOwner = false
}) => {
  const [activeTab, setActiveTab] = useState<'feed' | 'products' | 'services' | 'experiences' | 'community' | 'trendmap' | 'analytics'>('feed');
  const [showCloneDashboard, setShowCloneDashboard] = useState(false);
  const [showAdvancedFeatures, setShowAdvancedFeatures] = useState(false);
  
  const {
    storefront,
    tasteFeed,
    collections,
    trendMapFootprint,
    communityEngagement,
    cloneDashboard,
    isLoading,
    followBrand,
    cloneHighlight,
    purchaseItem,
    joinHangout,
    startConversation
  } = useBrandStorefront(brandId);

  if (isLoading || !storefront) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Crown className="w-12 h-12 text-purple-600 mx-auto mb-4 animate-pulse" />
          <p className="text-gray-600">Loading brand storefront...</p>
        </div>
      </div>
    );
  }

  const renderBrandHeader = () => (
    <div className="relative">
      {/* Back Button */}
      <div className="absolute top-4 left-4 z-30">
        <button
          onClick={() => window.history.back()}
          className="flex items-center space-x-2 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full hover:bg-black/70 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>

      {/* Brand Banner */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={storefront.banner}
          alt={storefront.name}
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Brand Logo & Info Overlay */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-end space-x-4">
            <img
              src={storefront.logo}
              alt={storefront.name}
              className="w-20 h-20 md:w-24 md:h-24 rounded-2xl border-4 border-white shadow-xl"
            />
            <div className="flex-1 text-white">
              <div className="flex items-center space-x-2 mb-2">
                <h1 className="text-2xl md:text-3xl font-bold">{storefront.name}</h1>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                {storefront.isVerified && (
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
              <div className="absolute bottom-8 left-8 right-8 glass-apple p-8">
                <h2 className="text-apple-title text-gray-900 mb-3">{storefront?.name}</h2>
                <p className="text-apple-body text-gray-700 mb-6 leading-relaxed">{storefront?.bio}</p>
                
                {/* Smart Links */}
                <div className="flex flex-wrap gap-4">
                  {storefront.smartLinks.filter(link => link.isActive).map((link) => (
                    <a
                      key={link.id}
                      href={link.type === 'booking' ? 'https://calendly.com/fineposey' : link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 bg-black/5 hover:bg-black/10 px-5 py-3 rounded-2xl tesla-transition apple-hover"
                    >
                      <span className="text-xl">{link.icon}</span>
                      <span className="text-apple-body font-medium text-gray-800">{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center space-x-3 bg-blue-50 text-blue-700 px-5 py-3 rounded-2xl border border-blue-200">
        <CheckCircle className="w-6 h-6" />
        <span className="text-apple-body font-semibold">Verified</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-gray-900">Taste Signature™</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {storefront.tasteSignature.styleTags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            <Heart className="w-4 h-4" />
            <span>Follow</span>
          </button>
          <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderTasteFeed = () => (
    <div className="space-y-8">
      {/* Pinned Folders */}
      {tasteFeed?.pinnedFolders && tasteFeed.pinnedFolders.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Featured Collections</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasteFeed.pinnedFolders.map((folder) => (
              <div key={folder.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-200">
                <div className="relative h-48">
                  <img
                    src={folder.coverImage}
                    alt={folder.name}
                    className="w-full h-full object-cover"
                  />
                  {folder.isSubscriberOnly && (
                    <div className="absolute top-3 right-3 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                      <Crown className="w-3 h-3" />
                      <span>Premium</span>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 bg-black/60 text-white px-2 py-1 rounded-full text-xs">
                    {folder.highlights.length} highlights
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-gray-900 mb-2">{folder.name}</h4>
                  <p className="text-sm text-gray-600">{folder.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Brand Highlights */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Latest Highlights</h3>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <Filter className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="space-y-6">
          {tasteFeed?.highlights.map((highlight) => (
            <div key={highlight.id} className="bg-white rounded-3xl shadow-lg overflow-hidden">
              {/* Highlight Media */}
              <div className="relative">
                {highlight.mediaType === 'video' ? (
                  <div className="relative aspect-[4/5] bg-gray-900">
                    <video
                      src={highlight.mediaUrl}
                      className="w-full h-full object-cover"
                      controls
                      poster={highlight.mediaUrl}
                    />
                  </div>
                ) : (
                  <img
                    src={highlight.mediaUrl}
                    alt={highlight.title}
                    className="w-full aspect-[4/5] object-cover"
                  />
                )}
                
                {/* Shoppable Items Overlay */}
                {highlight.shoppableItems.map((item) => (
                  <button
                    key={item.id}
                    className="absolute bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-white transition-colors"
                    style={{
                      left: `${Math.min(90, Math.max(10, (item.timestamp / (highlight.duration || 30)) * 100))}%`,
                      top: `${40 + Math.random() * 20}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      // Show product details popup
                    }}
                  >
                    <ShoppingBag className="w-4 h-4 text-gray-900" />
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                      ${item.price}
                    </div>
                  </button>
                ))}
                
                {/* View Toggle Controls */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-2">
                  <div className="flex space-x-1">
                    <button className="px-2 py-1 bg-white/20 text-white rounded text-xs hover:bg-white/30 transition-colors">
                      Original
                    </button>
                    <button className="px-2 py-1 text-white/70 rounded text-xs hover:bg-white/20 transition-colors">
                      Viral Clone
                    </button>
                    <button className="px-2 py-1 text-white/70 rounded text-xs hover:bg-white/20 transition-colors">
                      Resale
                    </button>
                  </div>
                </div>
                
                {/* Clone Tree Indicator */}
                <div className="absolute bottom-4 right-4 bg-purple-500/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1">
                  <Copy className="w-3 h-3" />
                  <span>{highlight.cloneCount}</span>
                  <div className="w-1 h-1 bg-white rounded-full animate-pulse" />
                </div>
              </div>

              {/* Highlight Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">{highlight.title}</h4>
                    <p className="text-gray-600">{highlight.description}</p>
                  </div>
                  {highlight.isPromoted && (
                    <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium">
                      Promoted
                    </span>
                  )}
                </div>

                {/* Engagement Stats */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <span>{highlight.engagement.views.toLocaleString()} views</span>
                    <span>{highlight.engagement.likes.toLocaleString()} likes</span>
                    <span>{highlight.cloneCount} clones</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="flex items-center space-x-1 text-gray-600 hover:text-red-500 transition-colors">
                      <Heart className="w-5 h-5" />
                      <span>{highlight.engagement.likes}</span>
                    </button>
                    <button 
                      onClick={() => cloneHighlight(highlight.id)}
                      className="flex items-center space-x-1 bg-purple-100 text-purple-700 px-3 py-1 rounded-lg hover:bg-purple-200 transition-colors font-medium"
                    >
                      <Copy className="w-5 h-5" />
                      <span>Clone (+10 tokens)</span>
                    </button>
                    <button className="text-gray-600 hover:text-gray-800 transition-colors">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Shoppable Items */}
                {highlight.shoppableItems.length > 0 && (
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="font-medium text-gray-900">Shop This Look</h5>
                      <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium text-sm">
                        Shop Entire Collection
                      </button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {highlight.shoppableItems.map((item) => (
                        <div key={item.id} className="border border-gray-200 rounded-lg p-3">
                          <div className="flex items-start justify-between mb-2">
                            <div className="font-medium text-gray-900 text-sm">{item.name}</div>
                            <div className="text-xs text-gray-500">@{item.timestamp}s</div>
                          </div>
                          <div className="text-purple-600 font-bold mb-2">${item.price}</div>
                          <div className="flex space-x-2 mt-2">
                            <button 
                              onClick={() => purchaseItem(item.id)}
                              className="flex-1 bg-purple-600 text-white py-1 px-2 rounded text-xs hover:bg-purple-700 transition-colors"
                            >
                              Buy
                            </button>
                            {item.cloneEnabled && (
                              <button 
                                onClick={() => cloneHighlight(highlight.id)}
                                className="flex-1 border border-purple-600 text-purple-600 py-1 px-2 rounded text-xs hover:bg-purple-50 transition-colors"
                              >
                                Clone
                              </button>
                            )}
                          </div>
                          
                          {/* Clone Tree Visual */}
                          <div className="mt-2 pt-2 border-t border-gray-100">
                            <div className="flex items-center justify-between text-xs text-gray-500">
                              <span>Clone Tree:</span>
                              <div className="flex items-center space-x-1">
                                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                <div className="w-1 h-1 bg-purple-300 rounded-full"></div>
                                <div className="w-1 h-1 bg-purple-200 rounded-full"></div>
                                <span className="ml-1">Gen 3</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProductCollections = () => (
    <div className="space-y-8">
      {/* Subscription Tier Banner */}
      {storefront.subscriptionTier !== 'starter' && (
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 text-white rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Crown className="w-6 h-6" />
              <div>
                <h3 className="font-bold capitalize">{storefront.subscriptionTier} Brand</h3>
                <p className="text-purple-100 text-sm">Exclusive content and early access available</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-purple-100">Followers: 2.4K</div>
              <div className="text-sm text-purple-100">Subscribers: 890</div>
            </div>
          </div>
        </div>
      )}

      {collections.filter(c => c.type === activeTab).map((collection) => (
        <div key={collection.id} className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">{collection.name}</h3>
              <p className="text-gray-600">{collection.description}</p>
            </div>
            <button className="flex items-center space-x-2 bg-purple-100 hover:bg-purple-200 text-purple-700 px-4 py-2 rounded-lg transition-colors font-medium">
              <Eye className="w-4 h-4" />
              View All →
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collection.items.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-200">
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{item.name}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.availability === 'new' ? 'bg-green-100 text-green-700' :
                      item.availability === 'resale' ? 'bg-blue-100 text-blue-700' :
                      item.availability === 'pre-order' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {item.availability.replace('-', ' ')}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-lg font-bold text-purple-600">
                      ${item.price}
                      {item.currency === 'tokens' && <span className="text-sm"> tokens</span>}
                    </div>
                    <div className="text-sm text-gray-500">{item.cloneCount} clones</div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {item.styleTags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Cultural Context */}
                  {item.culturalContext && (
                    <div className="mb-3 p-2 bg-purple-50 rounded-lg">
                      <div className="text-xs font-medium text-purple-900">Cultural Origin:</div>
                      <div className="text-xs text-purple-700">{item.culturalContext.origin}</div>
                    </div>
                  )}
                  
                  <div className="flex space-x-2">
                    {item.actions.canBuy && (
                      <button 
                        onClick={() => purchaseItem(item.id)}
                        className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors font-medium"
                      >
                        Buy Now
                      </button>
                    )}
                    {item.actions.canClone && (
                      <button 
                        onClick={() => cloneHighlight(item.id)}
                        className="flex-1 border border-purple-600 text-purple-600 py-2 rounded-lg hover:bg-purple-50 transition-colors font-medium"
                      >
                        Clone
                      </button>
                    )}
                    {item.actions.canSave && (
                      <button className="p-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
                        <Heart className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      
      {/* Empty State */}
      {collections.filter(c => c.type === activeTab).length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            {activeTab === 'products' && <ShoppingBag className="w-8 h-8 text-gray-400" />}
            {activeTab === 'services' && <Star className="w-8 h-8 text-gray-400" />}
            {activeTab === 'experiences' && <Calendar className="w-8 h-8 text-gray-400" />}
          </div>
          <h4 className="text-xl font-semibold text-gray-600 mb-2">
            No {activeTab} available
          </h4>
          <p className="text-gray-500">
            This brand hasn't added any {activeTab} yet. Check back later!
          </p>
        </div>
      )}
    </div>
  );

  const renderTrendMap = () => (
    <div className="space-y-8">
      {/* TrendMap Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Global Footprint</h3>
            <p className="text-gray-600">Where your brand is trending worldwide</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-purple-600">
              {trendMapFootprint?.globalActivity.totalReach.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Reach</div>
          </div>
        </div>

        {/* Advanced Features Toggle */}
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={() => setShowAdvancedFeatures(!showAdvancedFeatures)}
            className="flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 tesla-transition font-medium shadow-lg hover:shadow-xl"
          >
            <Zap className="w-5 h-5" />
            <span>{showAdvancedFeatures ? 'Hide' : 'Show'} Advanced Features</span>
          </button>
        </div>

        {/* Advanced Features Section */}
        {showAdvancedFeatures && (
          <div className="max-w-7xl mx-auto px-6 py-8 space-y-8 fade-in-up">
            <div className="bg-white rounded-xl p-8 text-center">
              <Sparkles className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Advanced Features Coming Soon</h3>
              <p className="text-gray-600">Cultural Intelligence, Clone Ecosystem, and more exciting features are in development.</p>
            </div>
          </div>
        )}

        {/* Interactive World Map */}
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 mb-6">
          <div className="relative">
            {/* World Map SVG Background */}
            <div className="bg-white rounded-lg p-8 mb-4">
              <div className="relative h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg overflow-hidden">
                {/* Simulated World Map with Activity Hotspots */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl text-gray-300">🗺️</div>
                </div>
                
                {/* Activity Hotspots */}
                <div className="absolute top-1/3 left-1/4 w-4 h-4 bg-red-500 rounded-full animate-pulse cursor-pointer" title="New York - 15.4K views">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white px-2 py-1 rounded text-xs opacity-0 hover:opacity-100 transition-opacity">
                    NYC: 15.4K views
                  </div>
                </div>
                <div className="absolute top-1/4 right-1/3 w-3 h-3 bg-yellow-500 rounded-full animate-pulse cursor-pointer" title="London - 8.9K views">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white px-2 py-1 rounded text-xs opacity-0 hover:opacity-100 transition-opacity">
                    London: 8.9K views
                  </div>
                </div>
                <div className="absolute top-1/3 right-1/4 w-5 h-5 bg-purple-500 rounded-full animate-pulse cursor-pointer" title="Tokyo - 23.1K views">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white px-2 py-1 rounded text-xs opacity-0 hover:opacity-100 transition-opacity">
                    Tokyo: 23.1K views
                  </div>
                </div>
                <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-green-500 rounded-full animate-pulse cursor-pointer" title="São Paulo - 6.2K views">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white px-2 py-1 rounded text-xs opacity-0 hover:opacity-100 transition-opacity">
                    São Paulo: 6.2K views
                  </div>
                </div>
                <div className="absolute top-1/2 right-1/5 w-4 h-4 bg-blue-500 rounded-full animate-pulse cursor-pointer" title="Mumbai - 12.7K views">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white px-2 py-1 rounded text-xs opacity-0 hover:opacity-100 transition-opacity">
                    Mumbai: 12.7K views
                  </div>
                </div>
              </div>
            </div>
            
            {/* Map Legend */}
            <div className="flex items-center justify-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>High Activity (15K+ views)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span>Viral Moment (20K+ views)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Growing Market (5K+ views)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Viral Moments & Clone Spikes */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Viral Moments & Clone Spikes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendMapFootprint?.globalActivity.viralMoments.map((moment) => (
            <div key={moment.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="font-medium text-gray-900">{moment.location}</span>
                </div>
                <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium">
                  VIRAL
                </span>
              </div>
              <div className="mb-2">
                <div className="text-2xl font-bold text-purple-600">
                  {moment.peakViews.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Peak Views</div>
              </div>
              <div className="text-sm text-gray-700 mb-2">{moment.culturalContext}</div>
              <div className="text-xs text-gray-500">{moment.timeframe}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Creators by Region */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Top-Performing Creators by Region</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trendMapFootprint?.globalActivity.topCreatorsByRegion.map((creator) => (
            <div key={creator.userId} className="border border-gray-200 rounded-xl p-4">
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={creator.avatar}
                  alt={creator.username}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-900">@{creator.username}</span>
                    <Crown className="w-4 h-4 text-yellow-500" />
                  </div>
                  <div className="text-sm text-gray-600">{creator.location}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-purple-600">{creator.cloneCount}</div>
                  <div className="text-xs text-gray-600">Clones</div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-3 text-sm">
                <div className="text-center">
                  <div className="font-bold text-green-600">${creator.totalRevenue.toLocaleString()}</div>
                  <div className="text-gray-600">Revenue</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-blue-600">{Math.round(creator.culturalAlignment * 100)}%</div>
                  <div className="text-gray-600">Alignment</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-purple-600">#{Math.floor(Math.random() * 10) + 1}</div>
                  <div className="text-gray-600">Rank</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TasteGraph Overlays */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">TasteGraph Overlays</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendMapFootprint?.tasteGraphOverlays.map((overlay, index) => (
            <div key={index} className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-200">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">{overlay.region}</h4>
                <div className="text-right">
                  <div className="text-lg font-bold text-purple-600">
                    {Math.round(overlay.adoptionRate * 100)}%
                  </div>
                  <div className="text-xs text-gray-600">Adoption</div>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Style:</span>
                  <span className="font-medium text-gray-900">{overlay.dominantStyle}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Movement:</span>
                  <span className="font-medium text-gray-900">{overlay.culturalMovement}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Brand Fit:</span>
                  <span className="font-medium text-purple-600">
                    {Math.round(overlay.brandAlignment * 100)}%
                  </span>
                </div>
              </div>
              
              {/* Trend Strength Indicator */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${overlay.adoptionRate * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Regional Performance Summary */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Regional Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Top Regions</h4>
            <div className="space-y-3">
              {trendMapFootprint?.globalActivity.activeRegions.map((region, index) => (
                <div key={region} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="font-bold text-purple-600">#{index + 1}</span>
                    </div>
                    <span className="font-medium text-gray-900">{region}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium text-green-600">
                      +{Math.floor(Math.random() * 50) + 10}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Recent Activity</h4>
            <div className="space-y-3">
              {[
                { location: 'Tokyo', activity: 'Clone spike', change: '+340%', time: '2h ago' },
                { location: 'London', activity: 'New viral moment', change: '+180%', time: '4h ago' },
                { location: 'NYC', activity: 'Trending hashtag', change: '+95%', time: '6h ago' },
                { location: 'Seoul', activity: 'Influencer feature', change: '+220%', time: '8h ago' }
              ].map((activity, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900">{activity.location}</span>
                    <span className="text-sm font-bold text-green-600">{activity.change}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{activity.activity}</span>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCommunity = () => (
    <div className="space-y-8">
      {/* Create New Content */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Join the Conversation</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => {/* Open review modal */}}
            className="flex items-center space-x-3 p-4 bg-white rounded-xl hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Star className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-left">
              <div className="font-medium text-gray-900">Write Review</div>
              <div className="text-sm text-gray-600">Share your experience</div>
            </div>
          </button>
          
          <button 
            onClick={() => {/* Open thread modal */}}
            className="flex items-center space-x-3 p-4 bg-white rounded-xl hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-left">
              <div className="font-medium text-gray-900">Start Thread</div>
              <div className="text-sm text-gray-600">Ask a question</div>
            </div>
          </button>
          
          <button 
            onClick={() => {/* Join hangout */}}
            className="flex items-center space-x-3 p-4 bg-white rounded-xl hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-left">
              <div className="font-medium text-gray-900">Join Hangout</div>
              <div className="text-sm text-gray-600">Live discussion</div>
            </div>
          </button>
        </div>
      </div>

      {/* Active Hangouts */}
      {communityEngagement?.hangouts && communityEngagement.hangouts.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">Live Hangouts & AMAs</h3>
            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span>LIVE</span>
            </span>
          </div>
          <div className="space-y-4">
            {communityEngagement.hangouts.filter(h => h.isLive).map((hangout) => (
              <div key={hangout.id} className="border border-purple-200 rounded-xl p-4 bg-purple-50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <h4 className="font-semibold text-gray-900">{hangout.title}</h4>
                    <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium capitalize">
                      {hangout.type.replace('_', ' ')}
                    </span>
                    {hangout.type === 'ama' && (
                      <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-medium">
                        Ask Me Anything
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-600">
                    {hangout.currentParticipants}/{hangout.maxParticipants} joined
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{hangout.description}</p>
                <div className="flex space-x-3">
                  <button 
                    onClick={() => joinHangout(hangout.id)}
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors font-medium"
                  >
                    Join {hangout.type === 'ama' ? 'AMA' : 'Hangout'}
                  </button>
                  {hangout.isRecorded && (
                    <span className="flex items-center space-x-1 text-sm text-gray-600 px-3 py-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span>Recording</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {/* Upcoming Hangouts */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-4">Upcoming Events</h4>
            <div className="space-y-3">
              {[
                {
                  title: "Weekly Skincare Q&A",
                  type: "qa",
                  scheduledAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
                  participants: 0,
                  maxParticipants: 30
                },
                {
                  title: "Glow Routine AMA",
                  type: "ama", 
                  scheduledAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
                  participants: 12,
                  maxParticipants: 50
                }
              ].map((event, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{event.title}</div>
                    <div className="text-sm text-gray-600">
                      {event.scheduledAt.toLocaleDateString()} at {event.scheduledAt.toLocaleTimeString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">{event.participants}/{event.maxParticipants}</div>
                    <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                      Set Reminder
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Recent Reviews */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Peer Reviews</h3>
          <div className="flex items-center space-x-2">
            <button className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Filter by rating
            </button>
            <button className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Sort by helpful
            </button>
          </div>
        </div>
        <div className="space-y-4">
          {communityEngagement?.reviews.slice(0, 3).map((review) => (
            <div key={review.id} className="border-b border-gray-200 pb-4 last:border-b-0">
              <div className="flex items-start space-x-4">
                <img
                  src={review.reviewerAvatar}
                  alt={review.reviewerName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-medium text-gray-900">{review.reviewerName}</span>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    {review.isVerifiedPurchase && (
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                        Verified Purchase
                      </span>
                    )}
                    <span className="text-xs text-gray-500">
                      {review.createdAt.toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-2">{review.content}</p>
                  {review.mediaUrl && (
                    <div className="mb-2">
                      {review.mediaType === 'video' ? (
                        <div className="relative w-32 h-32">
                          <video
                            src={review.mediaUrl}
                            className="w-full h-full rounded-lg object-cover"
                            controls
                          />
                          <div className="absolute top-2 left-2 bg-black/60 text-white px-2 py-1 rounded text-xs">
                            Video Review
                          </div>
                        </div>
                      ) : review.mediaType === 'voice' ? (
                        <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg w-64">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-blue-600">🎤</span>
                          </div>
                          <div>
                            <div className="font-medium text-blue-900">Voice Review</div>
                            <div className="text-sm text-blue-700">2:34 duration</div>
                          </div>
                          <button className="text-blue-600 hover:text-blue-700">
                            ▶️
                          </button>
                        </div>
                      ) : (
                        <img
                          src={review.mediaUrl}
                          alt="Review media"
                          className="w-32 h-32 rounded-lg object-cover"
                        />
                      )}
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700 transition-colors">
                      <span>👍</span>
                      <span>{review.helpfulVotes} helpful</span>
                    </button>
                    <button className="text-sm text-purple-600 hover:text-purple-700 transition-colors">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Review Summary */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-yellow-600">4.9</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">89%</div>
              <div className="text-sm text-gray-600">With Media</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">156</div>
              <div className="text-sm text-gray-600">Total Reviews</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">94%</div>
              <div className="text-sm text-gray-600">Verified</div>
            </div>
          </div>
        </div>
      </div>

      {/* Folder Comments */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Folder Comments</h3>
        <div className="space-y-4">
          {[
            {
              id: 'comment_1',
              folderId: 'folder_1',
              folderName: 'Glow Routine Series',
              userId: 'user_1',
              userName: 'Emma Wilson',
              userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
              content: 'This routine completely changed my skin! Following it for 3 weeks now.',
              timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
              likes: 12,
              replies: 3
            },
            {
              id: 'comment_2', 
              folderId: 'folder_2',
              folderName: 'Cultural Beauty Secrets',
              userId: 'user_2',
              userName: 'Priya Sharma',
              userAvatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
              content: 'Love how you honor the cultural origins of these practices. So respectful! 🙏',
              timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
              likes: 8,
              replies: 1
            }
          ].map((comment) => (
            <div key={comment.id} className="p-4 bg-gray-50 rounded-xl">
              <div className="flex items-start space-x-3">
                <img
                  src={comment.userAvatar}
                  alt={comment.userName}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-gray-900">{comment.userName}</span>
                    <span className="text-sm text-gray-500">
                      commented on
                    </span>
                    <span className="text-sm font-medium text-purple-600">
                      {comment.folderName}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-2">{comment.content}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{comment.timestamp.toLocaleTimeString()}</span>
                    <button className="hover:text-gray-700 transition-colors">
                      👍 {comment.likes} helpful
                    </button>
                    <button className="hover:text-gray-700 transition-colors">
                      💬 {comment.replies} replies
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Conversation Threads */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Conversation Threads</h3>
          <button 
            onClick={() => startConversation("How I style this toner")}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
          >
            Start Thread
          </button>
        </div>
        <div className="space-y-4">
          {[
            ...communityEngagement?.conversations.slice(0, 2) || [],
            {
              id: 'thread_demo',
              brandId,
              topic: 'How I style this toner in my routine',
              initiatorId: 'user_demo',
              initiatorName: 'Jessica Chen',
              messages: [
                {
                  id: 'msg_1',
                  senderId: 'user_demo',
                  senderName: 'Jessica Chen',
                  senderAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
                  content: 'I use this toner after cleansing but before serum. Anyone else have a different routine?',
                  timestamp: new Date(Date.now() - 30 * 60 * 1000),
                  reactions: [
                    { emoji: '👍', count: 5, userIds: [] },
                    { emoji: '💯', count: 3, userIds: [] }
                  ]
                }
              ],
              isActive: true,
              isPinned: false,
              tags: ['toner', 'routine', 'skincare'],
              createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
            }
          ].map((thread) => (
            <div key={thread.id} className="p-4 bg-gray-50 rounded-xl">
              <div className="flex items-start justify-between mb-3">
                <div className="premium-card premium-fade-in">
                  <h3 className="text-display text-2xl text-gray-900 mb-8">Live Hangouts</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <span>Started by {thread.initiatorName}</span>
                    <div key={hangout.id} className="glass-surface rounded-2xl p-8 premium-interactive">
                      <span>{thread.createdAt.toLocaleDateString()}</span>
                      <span>•</span>
                      <h4 className="text-display text-lg text-gray-900">{hangout.title}</h4>
                      <p className="text-body-premium text-gray-600 mt-2">{hangout.description}</p>
                    </div>
                  </div>
                  {thread.isPinned && (
                    <span className="bg-red-500 text-white px-4 py-2 rounded-2xl text-sm font-medium animate-pulse premium-glow">
                      Pinned
                    </span>
                  )}
                </div>
              </div>
              
              {/* Latest Message Preview */}
              {thread.messages.length > 0 && (
                <div className="mb-3 p-3 bg-white rounded-lg border border-gray-200">
                  <div className="flex items-start space-x-3">
                    <img
                      src={thread.messages[0].senderAvatar}
                      alt={thread.messages[0].senderName}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-gray-900 text-sm">{thread.messages[0].senderName}</span>
                        <span className="text-xs text-gray-500">
                          {thread.messages[0].timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{thread.messages[0].content}</p>
                      {thread.messages[0].reactions.length > 0 && (
                        <div className="flex items-center space-x-2 mt-2">
                          {thread.messages[0].reactions.map((reaction, idx) => (
                            <button
                              key={idx}
                              className="flex items-center space-x-1 bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded-full text-xs transition-colors"
                            >
                              <span>{reaction.emoji}</span>
                              <span>{reaction.count}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {thread.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="btn-premium">
                  <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                    Join Discussion →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCloneDashboard = () => (
    <div className="space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Copy className="w-8 h-8" />
            <span className="text-2xl font-bold">{cloneDashboard?.overview.totalClones || 0}</span>
          </div>
          <div className="text-purple-100">Total Clones</div>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-gray-900">
              ${cloneDashboard?.overview.totalAffiliateRevenue.toLocaleString() || 0}
            </span>
          </div>
          <div className="text-gray-600">Affiliate Revenue</div>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <BarChart3 className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">
              {Math.round((cloneDashboard?.overview.cloneToSaleConversion || 0) * 100)}%
            </span>
          </div>
          <div className="text-gray-600">Conversion Rate</div>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold text-gray-900">
              {cloneDashboard?.overview.topCloningUsers.length || 0}
            </span>
          </div>
          <div className="text-gray-600">Top Cloners</div>
        </div>
      </div>

      {/* Product Performance */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Product Clone Performance</h3>
        <div className="space-y-4">
          {cloneDashboard?.productPerformance.map((product) => (
            <div key={product.productId} className="border border-gray-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">{product.productName}</h4>
                <div className="text-right">
                  <div className="text-lg font-bold text-purple-600">{product.cloneCount} clones</div>
                  <div className="text-sm text-gray-600">${product.affiliatePayouts} earned</div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <div className="font-bold text-gray-900">${product.directSales}</div>
                  <div className="text-gray-600">Direct Sales</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-green-600">{product.cloneROI.toFixed(1)}x</div>
                  <div className="text-gray-600">Clone ROI</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-blue-600">{product.viralityScore.toFixed(1)}</div>
                  <div className="text-gray-600">Virality Score</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real-time Activity */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Real-time Activity</h3>
        <div className="space-y-3">
          {cloneDashboard?.realtimeActivity.slice(0, 10).map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'clone_created' ? 'bg-blue-500' :
                  activity.type === 'clone_sold' ? 'bg-green-500' :
                  activity.type === 'affiliate_earned' ? 'bg-purple-500' :
                  'bg-red-500'
                }`} />
                <span className="text-sm text-gray-900">
                  <strong>{activity.username}</strong> {activity.type.replace('_', ' ')}
                </span>
              </div>
              <div className="text-right">
                {activity.amount && (
                  <div className="text-sm font-medium text-green-600">${activity.amount}</div>
                )}
                <div className="text-xs text-gray-500">
                  {activity.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Brand Header */}
      {renderBrandHeader()}

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'feed', label: 'Taste Feed™', icon: Zap },
              { id: 'products', label: 'Products', icon: ShoppingBag },
              { id: 'services', label: 'Services', icon: Star },
              { id: 'experiences', label: 'Experiences', icon: Calendar },
              { id: 'community', label: 'Community', icon: Users },
              { id: 'trendmap', label: 'TrendMap', icon: Globe },
              ...(isOwner ? [{ id: 'analytics', label: 'Analytics', icon: BarChart }] : [])
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as typeof activeTab)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium transition-colors ${
                  activeTab === id
                    ? 'border-purple-600 text-purple-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Owner Controls */}
      {isOwner && (
        <div className="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-3xl p-8 text-white mb-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">🧠 Why This Is a Game Changer</h2>
            <p className="text-purple-200 text-lg">Your brand storefront combines the best of websites and apps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Looks like a website */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Monitor className="w-6 h-6 text-blue-300" />
              </div>
              <h3 className="font-bold text-lg mb-2">Looks like a website</h3>
              <p className="text-purple-200 text-sm mb-4">Branded, professional, organized</p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Custom branding & colors</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Professional layout</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>External link ready</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Press-friendly</span>
                </div>
              </div>
            </div>

            {/* Acts like an app */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-6 h-6 text-green-300" />
              </div>
              <h3 className="font-bold text-lg mb-2">Acts like an app</h3>
              <p className="text-purple-200 text-sm mb-4">Social, interactive, commerce-ready</p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Mobile optimized</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Social interactions</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>One-tap commerce</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Real-time updates</span>
                </div>
              </div>
            </div>

            {/* Powered by culture */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Palette className="w-6 h-6 text-purple-300" />
              </div>
              <h3 className="font-bold text-lg mb-2">Powered by culture</h3>
              <p className="text-purple-200 text-sm mb-4">Every sale has a story, every clone has a footprint</p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Cultural attribution</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Story-driven commerce</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Clone footprint tracking</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Cultural impact metrics</span>
                </div>
              </div>
            </div>

            {/* Built for monetization */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-6 h-6 text-yellow-300" />
              </div>
              <h3 className="font-bold text-lg mb-2">Built for monetization</h3>
              <p className="text-purple-200 text-sm mb-4">Real-time earnings, affiliate ecosystem, clone tracking</p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Real-time revenue</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Affiliate ecosystem</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Clone ROI tracking</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Multi-stream payouts</span>
                </div>
              </div>
            </div>

            {/* Private dashboard meets public storytelling */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Newspaper className="w-6 h-6 text-blue-300" />
              </div>
              <h3 className="font-bold text-lg mb-2">Private meets public</h3>
              <p className="text-purple-200 text-sm mb-4">Full control over brand narrative and performance</p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Private analytics</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Public storytelling</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Brand narrative control</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  <span>Performance insights</span>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="mt-8 pt-8 border-t border-white/20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-white mb-1">100%</div>
                <div className="text-purple-200 text-sm">Mobile Optimized</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">24/7</div>
                <div className="text-purple-200 text-sm">Real-time Commerce</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">∞</div>
                <div className="text-purple-200 text-sm">Clone Generations</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">🌍</div>
                <div className="text-purple-200 text-sm">Global Reach</div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="glass-surface sticky top-0 z-30">
        {isOwner && (
          <div className="bg-purple-50 border-b border-purple-200 px-6 py-3">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-purple-900">Brand Owner View</span>
                <button
                  onClick={() => setShowCloneDashboard(!showCloneDashboard)}
                  className={`btn-premium px-4 py-2 rounded-lg transition-colors font-medium ${
                    showCloneDashboard
                      ? 'bg-purple-600 text-white'
                      : 'bg-white text-purple-600 hover:bg-purple-100'
                  }`}
                >
                  Clone Dashboard
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <button className="premium-interactive p-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl">
                  <button className="flex items-center space-x-1 bg-white text-purple-600 px-3 py-1 rounded-lg hover:bg-purple-50 transition-colors">
                    <Plus className="w-4 h-4" />
                    <span>Add Content</span>
                  </button>
                  <button className="p-2 text-purple-600 hover:text-purple-700 transition-colors">
                    <Settings className="w-5 h-5" />
                  </button>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {showCloneDashboard && isOwner ? renderCloneDashboard() : (
          <>
            {activeTab === 'feed' && renderTasteFeed()}
            {(activeTab === 'products' || activeTab === 'services' || activeTab === 'experiences') && renderProductCollections()}
            {activeTab === 'community' && renderCommunity()}
            {activeTab === 'trendmap' && renderTrendMap()}
            {activeTab === 'analytics' && isOwner && (
              <BrandAnalytics
                brandId={brandId}
                brandName={storefront.brand.name}
                categories={collections.map(c => ({
                  name: c.name,
                  products: c.items || [],
                  analytics: {
                    views: Math.floor(Math.random() * 10000),
                    sales: Math.floor(Math.random() * 500),
                    engagement: Math.floor(Math.random() * 100)
                  }
                }))}
                analytics={{
                  totalSales: cloneDashboard?.totalRevenue || 0,
                  totalRevenue: cloneDashboard?.totalRevenue || 0,
                  viewCount: storefront.metrics.totalViews,
                  averageRating: 4.5
                }}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};