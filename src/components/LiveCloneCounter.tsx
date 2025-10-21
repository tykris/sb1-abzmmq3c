import React, { useState, useEffect } from 'react';
import { Copy, TrendingUp, Users, Zap, Eye, Clock, Star, Target } from 'lucide-react';
import { useInteractionTracker } from '../hooks/useInteractionTracker';

interface LiveCloneData {
  itemId: string;
  itemName: string;
  totalClones: number;
  recentClones: RecentClone[];
  cloneVelocity: number; // clones per hour
  peakTime: string;
  topRegions: string[];
  priceImpact: number; // percentage change in demand
}

interface RecentClone {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  clonedAt: Date;
  location: string;
  size?: string;
  color?: string;
}

interface LiveCloneCounterProps {
  contentId: string;
  itemId: string;
  itemName: string;
  initialCloneCount?: number;
  onCloneUpdate?: (count: number) => void;
  className?: string;
}

export const LiveCloneCounter: React.FC<LiveCloneCounterProps> = ({
  contentId,
  itemId,
  itemName,
  initialCloneCount = 0,
  onCloneUpdate,
  className = ''
}) => {
  const [liveData, setLiveData] = useState<LiveCloneData>({
    itemId,
    itemName,
    totalClones: initialCloneCount,
    recentClones: [],
    cloneVelocity: 0,
    peakTime: '7:00 PM',
    topRegions: ['New York', 'London', 'Tokyo'],
    priceImpact: 0
  });
  const [isExpanded, setIsExpanded] = useState(false);
  const [showRecentActivity, setShowRecentActivity] = useState(false);
  const [animateNewClone, setAnimateNewClone] = useState(false);

  const { trackInteraction } = useInteractionTracker();

  useEffect(() => {
    // Simulate real-time clone updates
    const interval = setInterval(() => {
      updateLiveCloneData();
    }, 3000 + Math.random() * 7000); // Random interval 3-10 seconds

    return () => clearInterval(interval);
  }, []);

  const updateLiveCloneData = () => {
    // Simulate new clone activity
    const shouldUpdate = Math.random() < 0.3; // 30% chance of new clone
    if (!shouldUpdate) return;

    const newClone: RecentClone = {
      id: `clone_${Date.now()}`,
      userId: `user_${Math.random().toString(36).substr(2, 9)}`,
      username: generateRandomUsername(),
      avatar: getRandomAvatar(),
      clonedAt: new Date(),
      location: getRandomLocation(),
      size: getRandomSize(),
      color: getRandomColor()
    };

    setLiveData(prev => {
      const newTotalClones = prev.totalClones + 1;
      const updatedRecentClones = [newClone, ...prev.recentClones].slice(0, 10);
      const newVelocity = calculateVelocity(updatedRecentClones);
      
      // Trigger animation
      setAnimateNewClone(true);
      setTimeout(() => setAnimateNewClone(false), 1000);
      
      // Notify parent component
      onCloneUpdate?.(newTotalClones);
      
      return {
        ...prev,
        totalClones: newTotalClones,
        recentClones: updatedRecentClones,
        cloneVelocity: newVelocity,
        priceImpact: Math.min(prev.priceImpact + 2, 25) // Max 25% price impact
      };
    });

    // Track the clone event
    trackInteraction(contentId, 'product', 'clone_activity', {
      itemId,
      newCloneCount: liveData.totalClones + 1,
      cloneVelocity: liveData.cloneVelocity
    });
  };

  const calculateVelocity = (recentClones: RecentClone[]): number => {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recentClonesInHour = recentClones.filter(clone => clone.clonedAt > oneHourAgo);
    return recentClonesInHour.length;
  };

  const generateRandomUsername = (): string => {
    const adjectives = ['stylish', 'chic', 'minimal', 'bold', 'creative', 'elegant'];
    const nouns = ['fashionista', 'stylist', 'curator', 'lover', 'enthusiast', 'collector'];
    const cities = ['ny', 'la', 'london', 'tokyo', 'paris', 'milan'];
    
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    
    return `${adj}_${noun}_${city}`;
  };

  const getRandomAvatar = (): string => {
    const avatars = [
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
      'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg'
    ];
    return avatars[Math.floor(Math.random() * avatars.length)];
  };

  const getRandomLocation = (): string => {
    const locations = ['New York', 'London', 'Tokyo', 'Paris', 'Milan', 'Los Angeles', 'Berlin', 'Sydney'];
    return locations[Math.floor(Math.random() * locations.length)];
  };

  const getRandomSize = (): string => {
    const sizes = ['XS', 'S', 'M', 'L', 'XL'];
    return sizes[Math.floor(Math.random() * sizes.length)];
  };

  const getRandomColor = (): string => {
    const colors = ['black', 'white', 'navy', 'beige', 'gray'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const getVelocityColor = (velocity: number) => {
    if (velocity >= 10) return 'text-red-600';
    if (velocity >= 5) return 'text-orange-600';
    if (velocity >= 2) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getVelocityLabel = (velocity: number) => {
    if (velocity >= 10) return 'Viral';
    if (velocity >= 5) return 'Hot';
    if (velocity >= 2) return 'Trending';
    return 'Steady';
  };

  return (
    <div className={`${className}`}>
      {/* Compact Counter */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`flex items-center space-x-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-full hover:from-purple-600 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl ${
          animateNewClone ? 'animate-pulse scale-110' : ''
        }`}
      >
        <Copy className="w-4 h-4" />
        <span className="font-bold">{liveData.totalClones}</span>
        <span className="text-sm">cloned</span>
        {liveData.cloneVelocity > 0 && (
          <div className="flex items-center space-x-1">
            <TrendingUp className="w-3 h-3" />
            <span className="text-xs">{liveData.cloneVelocity}/hr</span>
          </div>
        )}
      </button>

      {/* Expanded View */}
      {isExpanded && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <Copy className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Live Clone Activity</h2>
                  <p className="text-gray-600">{liveData.itemName}</p>
                </div>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Live Stats */}
            <div className="p-6 border-b border-gray-200">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl">
                  <div className="text-2xl font-bold text-purple-600">{liveData.totalClones}</div>
                  <div className="text-sm text-gray-600">Total Clones</div>
                </div>
                
                <div className="text-center p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl">
                  <div className={`text-2xl font-bold ${getVelocityColor(liveData.cloneVelocity)}`}>
                    {liveData.cloneVelocity}
                  </div>
                  <div className="text-sm text-gray-600">Per Hour</div>
                  <div className={`text-xs font-medium ${getVelocityColor(liveData.cloneVelocity)}`}>
                    {getVelocityLabel(liveData.cloneVelocity)}
                  </div>
                </div>
                
                <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                  <div className="text-2xl font-bold text-blue-600">{liveData.peakTime}</div>
                  <div className="text-sm text-gray-600">Peak Time</div>
                </div>
                
                <div className="text-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                  <div className="text-2xl font-bold text-green-600">+{liveData.priceImpact}%</div>
                  <div className="text-sm text-gray-600">Demand Impact</div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Recent Clone Activity</h3>
                <button
                  onClick={() => setShowRecentActivity(!showRecentActivity)}
                  className="text-purple-600 hover:text-purple-700 text-sm font-medium"
                >
                  {showRecentActivity ? 'Hide' : 'Show'} Details
                </button>
              </div>

              {showRecentActivity ? (
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {liveData.recentClones.map((clone) => (
                    <div key={clone.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <img
                        src={clone.avatar}
                        alt={clone.username}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{clone.username}</div>
                        <div className="text-sm text-gray-600">
                          {clone.location} • {clone.clonedAt.toLocaleTimeString()}
                        </div>
                        {(clone.size || clone.color) && (
                          <div className="text-xs text-gray-500">
                            {clone.size && `Size ${clone.size}`}
                            {clone.size && clone.color && ' • '}
                            {clone.color && `${clone.color}`}
                          </div>
                        )}
                      </div>
                      <div className="text-xs text-purple-600 font-medium">
                        {Math.floor((Date.now() - clone.clonedAt.getTime()) / 1000 / 60)}m ago
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-bold text-gray-900">{liveData.recentClones.length}</div>
                    <div className="text-sm text-gray-600">Recent</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-bold text-gray-900">{liveData.topRegions.length}</div>
                    <div className="text-sm text-gray-600">Regions</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-bold text-gray-900">
                      {liveData.recentClones.filter(c => c.clonedAt > new Date(Date.now() - 60 * 60 * 1000)).length}
                    </div>
                    <div className="text-sm text-gray-600">Last Hour</div>
                  </div>
                </div>
              )}

              {/* Top Regions */}
              <div className="mt-6">
                <h4 className="font-medium text-gray-900 mb-3">Top Cloning Regions</h4>
                <div className="flex flex-wrap gap-2">
                  {liveData.topRegions.map((region, index) => (
                    <span
                      key={region}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        index === 0 ? 'bg-purple-100 text-purple-700' :
                        index === 1 ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {region}
                    </span>
                  ))}
                </div>
              </div>

              {/* FOMO Indicators */}
              {liveData.cloneVelocity >= 5 && (
                <div className="mt-4 p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl border border-red-200">
                  <div className="flex items-center space-x-2 mb-2">
                    <Zap className="w-5 h-5 text-red-600" />
                    <span className="font-bold text-red-900">High Demand Alert</span>
                  </div>
                  <div className="text-sm text-red-800">
                    This item is being cloned {liveData.cloneVelocity} times per hour! 
                    Demand has increased pricing by {liveData.priceImpact}%.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};