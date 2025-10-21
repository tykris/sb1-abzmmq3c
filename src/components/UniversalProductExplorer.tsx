import React, { useState, useEffect } from 'react';
import {
  X, Search, Sparkles, Globe, TrendingUp, Users, Camera, Mic, Play,
  Eye, Heart, ShoppingBag, Zap, MapPin, Star, Filter, Grid, List,
  ChevronRight, ChevronLeft, RotateCw, Package, Tag, Clock, Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  imageUrl: string;
  culturalOrigin?: string;
  quickFacts?: string[];
}

interface SimilarProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  imageUrl: string;
  similarityScore: number;
  source: 'catalog' | 'wardrobe';
  isFavorite: boolean;
}

interface CulturalMoment {
  id: string;
  location: string;
  event: string;
  userName: string;
  userAvatar: string;
  imageUrl: string;
  date: string;
  verified: boolean;
}

interface PeerStyling {
  id: string;
  productName: string;
  brand: string;
  category: string;
  imageUrl: string;
  pairCount: number;
  matchScore: number;
}

interface UniversalProductExplorerProps {
  product: Product;
  onClose: () => void;
}

export const UniversalProductExplorer: React.FC<UniversalProductExplorerProps> = ({
  product,
  onClose
}) => {
  const [activeModule, setActiveModule] = useState<'similarity' | 'trendmap' | 'styling' | 'tryon' | 'folders'>('similarity');
  const [trendLocation, setTrendLocation] = useState<'local' | 'global'>('local');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showVoiceAgent, setShowVoiceAgent] = useState(false);
  const [voiceQuery, setVoiceQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  const similarProducts: SimilarProduct[] = [
    {
      id: 'sim-1',
      name: 'Silk Mini Dress',
      brand: 'Zimmermann',
      price: 695,
      currency: 'USD',
      imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?w=400',
      similarityScore: 95,
      source: 'catalog',
      isFavorite: true
    },
    {
      id: 'sim-2',
      name: 'Satin Slip Dress',
      brand: 'Reformation',
      price: 248,
      currency: 'USD',
      imageUrl: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?w=400',
      similarityScore: 92,
      source: 'catalog',
      isFavorite: false
    },
    {
      id: 'sim-3',
      name: 'Red Cocktail Dress',
      brand: 'Gucci',
      price: 1850,
      currency: 'USD',
      imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?w=400',
      similarityScore: 88,
      source: 'wardrobe',
      isFavorite: true
    }
  ];

  const culturalMoments: CulturalMoment[] = [
    {
      id: 'cm-1',
      location: 'Cannes Film Festival, France',
      event: 'Red Carpet Premiere',
      userName: 'Zendaya',
      userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=100',
      imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?w=400',
      date: '2024-05-15',
      verified: true
    },
    {
      id: 'cm-2',
      location: 'Tokyo Fashion Week, Japan',
      event: 'Valentino Show',
      userName: 'Kiko Mizuhara',
      userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=100',
      imageUrl: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?w=400',
      date: '2024-03-20',
      verified: true
    },
    {
      id: 'cm-3',
      location: 'Lagos Fashion Show, Nigeria',
      event: 'AfroFashion Gala',
      userName: 'Tems',
      userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=100',
      imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?w=400',
      date: '2024-04-10',
      verified: true
    }
  ];

  const peerStyling: PeerStyling[] = [
    {
      id: 'ps-1',
      productName: 'Pumps 110',
      brand: 'Balenciaga',
      category: 'Shoes',
      imageUrl: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?w=200',
      pairCount: 284,
      matchScore: 94
    },
    {
      id: 'ps-2',
      productName: 'Le Chiquito Mini Bag',
      brand: 'Jacquemus',
      category: 'Bags',
      imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?w=200',
      pairCount: 197,
      matchScore: 89
    },
    {
      id: 'ps-3',
      productName: 'Gold Hoop Earrings',
      brand: 'Mejuri',
      category: 'Jewelry',
      imageUrl: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?w=200',
      pairCount: 156,
      matchScore: 86
    }
  ];

  const handleVoiceCommand = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setVoiceQuery('Show me more red dresses with similar silhouette');
    }, 2000);
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="fixed inset-0 z-[60] bg-white overflow-hidden"
    >
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex-shrink-0 bg-gradient-to-r from-pink-500 to-purple-600 text-white p-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-lg font-bold">Universal Product Explorer</h2>
            <button
              onClick={() => setShowVoiceAgent(!showVoiceAgent)}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all"
            >
              <Mic className="w-5 h-5" />
            </button>
          </div>

          {/* Product Info */}
          <div className="flex gap-4 items-start">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-24 h-24 rounded-xl object-cover border-2 border-white/30"
            />
            <div className="flex-1">
              <div className="text-sm opacity-90">{product.brand}</div>
              <h3 className="text-xl font-bold mb-1">{product.name}</h3>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">{product.currency} {product.price}</span>
                {product.culturalOrigin && (
                  <span className="px-2 py-1 bg-white/20 rounded-full text-xs">
                    <MapPin className="w-3 h-3 inline mr-1" />
                    {product.culturalOrigin}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Module Tabs */}
        <div className="flex-shrink-0 bg-gray-50 border-b border-gray-200 overflow-x-auto">
          <div className="flex gap-2 p-2">
            <button
              onClick={() => setActiveModule('similarity')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                activeModule === 'similarity'
                  ? 'bg-white shadow-md text-purple-600 font-medium'
                  : 'text-gray-600 hover:bg-white/50'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Similar Items</span>
            </button>
            <button
              onClick={() => setActiveModule('trendmap')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                activeModule === 'trendmap'
                  ? 'bg-white shadow-md text-purple-600 font-medium'
                  : 'text-gray-600 hover:bg-white/50'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>TrendMap</span>
            </button>
            <button
              onClick={() => setActiveModule('styling')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                activeModule === 'styling'
                  ? 'bg-white shadow-md text-purple-600 font-medium'
                  : 'text-gray-600 hover:bg-white/50'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Peer Styling</span>
            </button>
            <button
              onClick={() => setActiveModule('tryon')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                activeModule === 'tryon'
                  ? 'bg-white shadow-md text-purple-600 font-medium'
                  : 'text-gray-600 hover:bg-white/50'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>AR Try-On</span>
            </button>
            <button
              onClick={() => setActiveModule('folders')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                activeModule === 'folders'
                  ? 'bg-white shadow-md text-purple-600 font-medium'
                  : 'text-gray-600 hover:bg-white/50'
              }`}
            >
              <Play className="w-4 h-4" />
              <span>Content Threads</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {/* Visual Similarity Search */}
            {activeModule === 'similarity' && (
              <motion.div
                key="similarity"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Visual Similarity Search</h3>
                    <p className="text-sm text-gray-600">AI-powered matches from catalog + your wardrobe</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-purple-100 text-purple-600' : 'text-gray-400'}`}
                    >
                      <Grid className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-purple-100 text-purple-600' : 'text-gray-400'}`}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className={viewMode === 'grid' ? 'grid grid-cols-2 gap-4' : 'space-y-4'}>
                  {similarProducts.map((item) => (
                    <motion.div
                      key={item.id}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition-all"
                    >
                      <div className="relative">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-2 right-2 flex gap-2">
                          {item.source === 'wardrobe' && (
                            <span className="px-2 py-1 bg-purple-600 text-white text-xs rounded-full">
                              In Wardrobe
                            </span>
                          )}
                          {item.isFavorite && (
                            <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
                              <Heart className="w-4 h-4 text-red-500 fill-current" />
                            </div>
                          )}
                        </div>
                        <div className="absolute top-2 left-2">
                          <div className="px-2 py-1 bg-green-500 text-white text-xs rounded-full font-medium flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            {item.similarityScore}% Match
                          </div>
                        </div>
                      </div>
                      <div className="p-3">
                        <div className="text-xs text-gray-500 mb-1">{item.brand}</div>
                        <div className="font-medium text-gray-900 mb-2">{item.name}</div>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-gray-900">{item.currency} {item.price}</span>
                          <button className="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition-all">
                            View
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Cultural TrendMap Overlay */}
            {activeModule === 'trendmap' && (
              <motion.div
                key="trendmap"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-4"
              >
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Cultural TrendMap</h3>
                  <p className="text-sm text-gray-600 mb-4">Where and how this item appears across the world</p>

                  {/* Taste Context Slider */}
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl p-4 text-white mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5" />
                        <span className="font-medium">Trend Context</span>
                      </div>
                      <span className="text-sm opacity-90">
                        {trendLocation === 'local' ? 'Sydney, AU' : 'Global'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setTrendLocation('local')}
                        className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                          trendLocation === 'local'
                            ? 'bg-white text-purple-600'
                            : 'bg-white/20 text-white'
                        }`}
                      >
                        Local Trends
                      </button>
                      <button
                        onClick={() => setTrendLocation('global')}
                        className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                          trendLocation === 'global'
                            ? 'bg-white text-purple-600'
                            : 'bg-white/20 text-white'
                        }`}
                      >
                        Global Trends
                      </button>
                    </div>
                  </div>
                </div>

                {/* Cultural Moments Grid */}
                <div className="space-y-4">
                  {culturalMoments.map((moment) => (
                    <motion.div
                      key={moment.id}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition-all"
                    >
                      <div className="flex gap-3 p-3">
                        <img
                          src={moment.imageUrl}
                          alt={moment.event}
                          className="w-24 h-24 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-bold text-gray-900">{moment.userName}</span>
                                {moment.verified && (
                                  <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                                    <Zap className="w-2.5 h-2.5 text-white" />
                                  </div>
                                )}
                              </div>
                              <div className="text-sm text-gray-600">{moment.event}</div>
                            </div>
                            <img
                              src={moment.userAvatar}
                              alt={moment.userName}
                              className="w-10 h-10 rounded-full border-2 border-purple-200"
                            />
                          </div>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {moment.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {new Date(moment.date).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Peer Styling Graph */}
            {activeModule === 'styling' && (
              <motion.div
                key="styling"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-4"
              >
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Peer Styling Graph</h3>
                  <p className="text-sm text-gray-600">What others wore with this item</p>
                </div>

                <div className="space-y-3">
                  {peerStyling.map((item) => (
                    <motion.div
                      key={item.id}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={item.imageUrl}
                          alt={item.productName}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-0.5 bg-purple-100 text-purple-600 text-xs rounded-full">
                              {item.category}
                            </span>
                            <span className="text-xs text-gray-500">{item.brand}</span>
                          </div>
                          <div className="font-medium text-gray-900 mb-2">{item.productName}</div>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1 text-gray-600">
                              <Users className="w-4 h-4" />
                              <span>{item.pairCount} styled</span>
                            </div>
                            <div className="flex items-center gap-1 text-green-600">
                              <TrendingUp className="w-4 h-4" />
                              <span>{item.matchScore}% match</span>
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* AR Try-On */}
            {activeModule === 'tryon' && (
              <motion.div
                key="tryon"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-4"
              >
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <Camera className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Interactive AR Try-On</h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    Use your camera to see how this item looks on you with body-mapped AI
                  </p>
                  <button className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all">
                    Launch AR Camera
                  </button>
                </div>
              </motion.div>
            )}

            {/* Folder Thread Access */}
            {activeModule === 'folders' && (
              <motion.div
                key="folders"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-4"
              >
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Content Threads</h3>
                  <p className="text-sm text-gray-600">Videos featuring this product</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      className="relative rounded-xl overflow-hidden cursor-pointer"
                    >
                      <img
                        src={`https://images.pexels.com/photos/${1926769 + i}/pexels-photo-${1926769 + i}.jpeg?w=400`}
                        alt={`Content ${i}`}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                        <div className="text-white">
                          <div className="text-sm font-medium">Creator Name</div>
                          <div className="text-xs opacity-90">2.4k views</div>
                        </div>
                      </div>
                      <div className="absolute top-2 left-2">
                        <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                          <Play className="w-5 h-5 text-gray-900" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Voice Agent Overlay */}
        <AnimatePresence>
          {showVoiceAgent && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30 }}
              className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl p-6 border-t border-gray-200"
            >
              <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Mic className={`w-10 h-10 text-white ${isListening ? 'animate-pulse' : ''}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">FinePOSEY Voice Agent</h3>
                <p className="text-gray-600">
                  {isListening ? 'Listening...' : 'Ask me anything about this product'}
                </p>
              </div>

              {voiceQuery && (
                <div className="bg-purple-50 rounded-xl p-4 mb-4">
                  <div className="text-sm text-purple-600 font-medium mb-1">You asked:</div>
                  <div className="text-gray-900">{voiceQuery}</div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={handleVoiceCommand}
                  disabled={isListening}
                  className="flex-1 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50"
                >
                  {isListening ? 'Listening...' : 'Start Speaking'}
                </button>
                <button
                  onClick={() => setShowVoiceAgent(false)}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Action Bar */}
        <div className="flex-shrink-0 bg-white border-t border-gray-200 p-4">
          <div className="flex gap-3">
            <button className="flex-1 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              Add to Cart
            </button>
            <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all">
              <Heart className="w-5 h-5" />
            </button>
            <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
