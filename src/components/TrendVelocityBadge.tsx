import React, { useState, useEffect } from 'react';
import { TrendingUp, Zap, Siren as Fire, Star, Clock, Globe, Users } from 'lucide-react';
import { useInteractionTracker } from '../hooks/useInteractionTracker';

interface TrendVelocityData {
  productId: string;
  velocityScore: number; // 0-100
  cloneRate: number; // clones per hour
  networkSpread: number; // percentage of network reached
  culturalResonance: number; // 0-1
  timeframe: '1h' | '6h' | '24h';
  trendingRank: number;
  peakVelocity: number;
  regions: string[];
  demographics: string[];
}

interface TrendVelocityBadgeProps {
  productId: string;
  productName: string;
  povNodeId: string;
  className?: string;
  showDetails?: boolean;
}

export const TrendVelocityBadge: React.FC<TrendVelocityBadgeProps> = ({
  productId,
  productName,
  povNodeId,
  className = '',
  showDetails = false
}) => {
  const [velocityData, setVelocityData] = useState<TrendVelocityData | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const { trackInteraction } = useInteractionTracker();

  useEffect(() => {
    loadVelocityData();
    
    // Update velocity data every 30 seconds
    const interval = setInterval(loadVelocityData, 30000);
    return () => clearInterval(interval);
  }, [productId]);

  const loadVelocityData = async () => {
    setIsLoading(true);
    
    // Simulate TasteGraph™ velocity calculation
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock velocity data based on product performance
    const mockData: TrendVelocityData = {
      productId,
      velocityScore: Math.floor(Math.random() * 40) + 60, // 60-100 for trending items
      cloneRate: Math.floor(Math.random() * 15) + 5, // 5-20 clones per hour
      networkSpread: Math.random() * 0.3 + 0.4, // 40-70% network reach
      culturalResonance: Math.random() * 0.3 + 0.7, // 70-100% cultural alignment
      timeframe: '6h',
      trendingRank: Math.floor(Math.random() * 50) + 1,
      peakVelocity: Math.floor(Math.random() * 25) + 15,
      regions: ['North America', 'Europe', 'Asia-Pacific'].slice(0, Math.floor(Math.random() * 3) + 1),
      demographics: ['18-24', '25-34', '35-44'].slice(0, Math.floor(Math.random() * 2) + 1)
    };

    setVelocityData(mockData);
    setIsLoading(false);
  };

  const getVelocityLevel = (score: number): 'viral' | 'hot' | 'trending' | 'rising' => {
    if (score >= 90) return 'viral';
    if (score >= 80) return 'hot';
    if (score >= 70) return 'trending';
    return 'rising';
  };

  const getVelocityColor = (level: string) => {
    switch (level) {
      case 'viral': return 'from-red-500 to-blue-500';
      case 'hot': return 'from-orange-500 to-red-500';
      case 'trending': return 'from-purple-500 to-blue-500';
      case 'rising': return 'from-blue-500 to-purple-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getVelocityIcon = (level: string) => {
    switch (level) {
      case 'viral': return Fire;
      case 'hot': return Zap;
      case 'trending': return TrendingUp;
      case 'rising': return Star;
      default: return TrendingUp;
    }
  };

  const getVelocityEmoji = (level: string) => {
    switch (level) {
      case 'viral': return '🔥';
      case 'hot': return '⚡';
      case 'trending': return '📈';
      case 'rising': return '⭐';
      default: return '📊';
    }
  };

  const handleBadgeClick = () => {
    setIsExpanded(!isExpanded);
    trackInteraction(povNodeId, 'product', 'view', {
      action: 'trend_velocity_view',
      velocityScore: velocityData?.velocityScore,
      productId
    });
  };

  if (isLoading || !velocityData) {
    return (
      <div className={`animate-pulse bg-gray-200 rounded-full px-3 py-1 ${className}`}>
        <div className="w-16 h-4"></div>
      </div>
    );
  }

  const velocityLevel = getVelocityLevel(velocityData.velocityScore);
  const IconComponent = getVelocityIcon(velocityLevel);

  // Only show badge if velocity is significant (70+)
  if (velocityData.velocityScore < 70) return null;

  return (
    <>
      <button
        onClick={handleBadgeClick}
        className={`inline-flex items-center space-x-2 bg-gradient-to-r ${getVelocityColor(velocityLevel)} text-white px-3 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all duration-200 ${className}`}
      >
        <span className="text-base">{getVelocityEmoji(velocityLevel)}</span>
        <span className="capitalize">{velocityLevel}</span>
        <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
          {velocityData.cloneRate}/hr
        </span>
      </button>

      {/* Expanded Details Modal */}
      {isExpanded && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 bg-gradient-to-r ${getVelocityColor(velocityLevel)} rounded-full flex items-center justify-center`}>
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Trend Velocity</h3>
                    <p className="text-gray-600">{productName}</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Velocity Score */}
              <div className="text-center mb-6">
                <div className={`text-4xl font-bold bg-gradient-to-r ${getVelocityColor(velocityLevel)} bg-clip-text text-transparent`}>
                  {velocityData.velocityScore}
                </div>
                <div className="text-gray-600">Velocity Score</div>
                <div className={`text-sm font-medium capitalize ${
                  velocityLevel === 'viral' ? 'text-red-600' :
                  velocityLevel === 'hot' ? 'text-orange-600' :
                  velocityLevel === 'trending' ? 'text-purple-600' :
                  'text-blue-600'
                }`}>
                  {velocityLevel} Status
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-purple-600">{velocityData.cloneRate}</div>
                  <div className="text-sm text-gray-600">Clones/Hour</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">#{velocityData.trendingRank}</div>
                  <div className="text-sm text-gray-600">Trending Rank</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-green-600">
                    {Math.round(velocityData.networkSpread * 100)}%
                  </div>
                  <div className="text-sm text-gray-600">Network Reach</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-orange-600">
                    {Math.round(velocityData.culturalResonance * 100)}%
                  </div>
                  <div className="text-sm text-gray-600">Cultural Resonance</div>
                </div>
              </div>

              {/* Regional Spread */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Regional Activity</h4>
                <div className="flex flex-wrap gap-2">
                  {velocityData.regions.map((region) => (
                    <span
                      key={region}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                    >
                      {region}
                    </span>
                  ))}
                </div>
              </div>

              {/* Demographics */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Top Demographics</h4>
                <div className="flex flex-wrap gap-2">
                  {velocityData.demographics.map((demo) => (
                    <span
                      key={demo}
                      className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                    >
                      {demo}
                    </span>
                  ))}
                </div>
              </div>

              {/* TasteGraph™ Insights */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4">
                <h4 className="font-semibold text-purple-900 mb-2">TasteGraph™ Analysis</h4>
                <div className="space-y-2 text-sm text-purple-800">
                  <div>• High cultural resonance driving organic spread</div>
                  <div>• Cross-cultural adoption accelerating velocity</div>
                  <div>• Clique+™ networks amplifying reach</div>
                  <div>• Peak velocity: {velocityData.peakVelocity} clones/hour</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};