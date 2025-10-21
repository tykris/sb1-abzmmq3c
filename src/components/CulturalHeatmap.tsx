import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, MapPin, Globe, Folder, Compass, Tag as TagIcon, Calendar, Clock, Filter, Users, Eye, Heart, Share2, Bookmark, MessageCircle, Play, Pause, Sparkles, Star, ChevronRight, ChevronDown, ChevronUp, Tag } from 'lucide-react';

interface HeatmapLocation {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  engagement: number;
  growth: number;
  folders: number;
  topCategories: string[];
  folderId?: string;
  culturalConnections?: {
    region: string;
    strength: number;
    commonThemes: string[];
  }[];
  culturalContext?: {
    traditions: string[];
    modernTwists: string[];
  };
}

const CulturalHeatmap: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'week' | 'month' | 'year'>('month');
  const [showCulturalConnections, setShowCulturalConnections] = useState<string | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  
  // Mock heatmap data
  const locations: HeatmapLocation[] = [
    {
      id: 'lagos',
      name: 'Lagos',
      country: 'Nigeria',
      latitude: 6.5244,
      longitude: 3.3792,
      engagement: 92,
      growth: 45,
      folders: 120,
      topCategories: ['Fashion', 'Wedding', 'Traditional'],
      folderId: 'FOL-LAGOS-WEDDING-2025-0001',
      culturalConnections: [
        { region: 'Paris', strength: 75, commonThemes: ['Luxury Fashion', 'Cultural Heritage'] },
        { region: 'New York', strength: 65, commonThemes: ['Contemporary Design', 'Urban Style'] },
        { region: 'Tokyo', strength: 55, commonThemes: ['Fashion Innovation', 'Cultural Fusion'] }
      ],
      culturalContext: {
        traditions: ['Yoruba Wedding Traditions', 'Traditional Attire', 'Cultural Ceremonies'],
        modernTwists: ['Contemporary Fashion Elements', 'Modern Photography', 'Global Influences']
      }
    },
    {
      id: 'tokyo',
      name: 'Tokyo',
      country: 'Japan',
      latitude: 35.6762,
      longitude: 139.6503,
      engagement: 94,
      growth: 50,
      folders: 150,
      topCategories: ['Street Fashion', 'Beauty', 'Technology'],
      folderId: 'FOL-TOKYO-SAKURA-2025-0001',
      culturalConnections: [
        { region: 'Seoul', strength: 85, commonThemes: ['Street Style', 'Tech Integration'] },
        { region: 'London', strength: 70, commonThemes: ['Avant-garde Fashion', 'Youth Culture'] },
        { region: 'New York', strength: 75, commonThemes: ['Urban Fashion', 'Contemporary Design'] }
      ],
      culturalContext: {
        traditions: ['Japanese Fashion Heritage', 'Harajuku Style', 'Kimono Traditions'],
        modernTwists: ['Tech-Wear', 'Minimalist Fashion', 'Streetwear Evolution']
      }
    },
    {
      id: 'paris',
      name: 'Paris',
      country: 'France',
      latitude: 48.8566,
      longitude: 2.3522,
      engagement: 90,
      growth: 38,
      folders: 200,
      topCategories: ['Haute Couture', 'Street Style', 'Art'],
      folderId: 'FOL-PARIS-FASHION-2025-0001',
      culturalConnections: [
        { region: 'Milan', strength: 90, commonThemes: ['Luxury Fashion', 'Design Heritage'] },
        { region: 'New York', strength: 80, commonThemes: ['Fashion Week', 'Industry Trends'] },
        { region: 'London', strength: 85, commonThemes: ['High Fashion', 'Artistic Expression'] }
      ],
      culturalContext: {
        traditions: ['French Fashion Heritage', 'Parisian Style', 'Couture Craftsmanship'],
        modernTwists: ['Sustainable Fashion', 'Digital Runways', 'Inclusive Design']
      }
    },
    {
      id: 'newyork',
      name: 'New York',
      country: 'USA',
      latitude: 40.7128,
      longitude: -74.0060,
      engagement: 88,
      growth: 42,
      folders: 180,
      topCategories: ['Metropolitan', 'Urban', 'Fashion'],
      folderId: 'FOL-NEWYORK-METGALA-2025-0001',
      culturalConnections: [
        { region: 'Paris', strength: 80, commonThemes: ['Fashion Week', 'Luxury Brands'] },
        { region: 'London', strength: 75, commonThemes: ['Urban Style', 'Street Fashion'] },
        { region: 'Los Angeles', strength: 70, commonThemes: ['Celebrity Style', 'Entertainment'] }
      ],
      culturalContext: {
        traditions: ['American Fashion', 'Metropolitan Style', 'Cultural Diversity'],
        modernTwists: ['Streetwear Evolution', 'Sustainable Fashion', 'Tech Integration']
      }
    },
    {
      id: 'mumbai',
      name: 'Mumbai',
      country: 'India',
      latitude: 19.0760,
      longitude: 72.8777,
      engagement: 86,
      growth: 55,
      folders: 90,
      topCategories: ['Bollywood', 'Wedding', 'Traditional'],
      folderId: 'FOL-MUMBAI-WEDDING-2025-0001',
      culturalConnections: [
        { region: 'Dubai', strength: 70, commonThemes: ['Luxury Fashion', 'Wedding Celebrations'] },
        { region: 'London', strength: 65, commonThemes: ['Cultural Fusion', 'Indo-Western Style'] },
        { region: 'Singapore', strength: 60, commonThemes: ['Asian Influence', 'Contemporary Design'] }
      ],
      culturalContext: {
        traditions: ['Indian Wedding Traditions', 'Traditional Attire', 'Cultural Ceremonies'],
        modernTwists: ['Contemporary Bollywood Style', 'Indo-Western Fusion', 'Modern Bridal Wear']
      }
    }
  ];

  const filteredLocations = locations.filter(location => {
    const matchesSearch = location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         location.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         location.topCategories.some(cat => cat.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesRegion = !selectedRegion || selectedRegion === 'all';
    
    const matchesTheme = !selectedTheme || 
                         location.culturalContext?.traditions.some(t => t.includes(selectedTheme)) ||
                         location.culturalContext?.modernTwists.some(t => t.includes(selectedTheme)) ||
                         location.culturalConnections?.some(c => c.commonThemes.some(t => t.includes(selectedTheme)));
    
    return matchesSearch && matchesRegion && matchesTheme;
  }).sort((a, b) => {
    // Sort by engagement score by default
    return b.engagement - a.engagement;
  });

  const handleLocationClick = (location: HeatmapLocation) => {
    if (location.folderId) {
      console.log('Navigate to folder:', location.folderId);
    }
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  // Extract all unique cultural themes for filtering
  const allThemes = new Set<string>();
  locations.forEach(location => {
    location.culturalContext?.traditions.forEach(t => allThemes.add(t));
    location.culturalContext?.modernTwists.forEach(t => allThemes.add(t));
    location.culturalConnections?.forEach(c => 
      c.commonThemes.forEach(t => allThemes.add(t))
    );
  });

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-6 mb-6">
        <div className="flex items-center mb-4">
          <Globe className="h-6 w-6 text-blue-500 mr-3" />
          <h2 className="text-xl font-bold text-white">Cultural Heatmap</h2>
        </div>
        <p className="text-gray-300 mb-4">
          Explore trending cultural moments and styles from around the world. The heatmap shows engagement hotspots where users are creating and interacting with content.
        </p>
        <div className="flex flex-wrap gap-2">
          <div className="bg-blue-500/20 text-blue-500 px-3 py-1 rounded-full text-sm flex items-center">
            <TrendingUp className="h-4 w-4 mr-1" />
            High Engagement
          </div>
          <div className="bg-purple-500/20 text-purple-500 px-3 py-1 rounded-full text-sm flex items-center">
            <Sparkles className="h-4 w-4 mr-1" />
            Cultural Trends
          </div>
          <div className="bg-blue-500/20 text-blue-500 px-3 py-1 rounded-full text-sm flex items-center">
            <MapPin className="h-4 w-4 mr-1" />
            Global Hotspots
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search locations or cultural trends..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800/50 text-white rounded-full pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => setSelectedTimeframe('week')}
            className={`px-4 py-2 rounded-full text-sm ${
              selectedTimeframe === 'week' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
            }`}
          >
            <Calendar className="h-4 w-4 inline mr-2" />
            This Week
          </button>
          <button
            onClick={() => setSelectedTimeframe('month')}
            className={`px-4 py-2 rounded-full text-sm ${
              selectedTimeframe === 'month' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
            }`}
          >
            <Calendar className="h-4 w-4 inline mr-2" />
            This Month
          </button>
          <button
            onClick={() => setSelectedTimeframe('year')}
            className={`px-4 py-2 rounded-full text-sm ${
              selectedTimeframe === 'year' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
            }`}
          >
            <Calendar className="h-4 w-4 inline mr-2" />
            This Year
          </button>
        </div>
      </div>

      {/* Cultural Themes Filter */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-medium">Cultural Themes</h3>
          <button
            onClick={() => setSelectedTheme(null)}
            className="text-blue-500 text-sm hover:text-blue-400"
          >
            Clear Filter
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {Array.from(allThemes).slice(0, 10).map((theme, index) => (
            <button
              key={index}
              onClick={() => setSelectedTheme(selectedTheme === theme ? null : theme)}
              className={`px-3 py-1 rounded-full text-sm ${
                selectedTheme === theme ? 'bg-blue-500 text-white' : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
              }`}
            >
              {theme}
            </button>
          ))}
        </div>
      </div>

      {/* World Map Visualization (Placeholder) */}
      <div className="bg-gray-900/50 backdrop-blur-lg rounded-xl p-6 mb-6 relative aspect-[2/1] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" viewBox="0 0 1000 500">
            {/* Simple world map outline */}
            <path d="M150,250 Q300,150 450,250 T750,250" stroke="white" fill="none" strokeWidth="2" />
            <path d="M250,300 Q400,350 550,300 T850,300" stroke="white" fill="none" strokeWidth="2" />
            <path d="M200,200 Q350,250 500,200 T800,200" stroke="white" fill="none" strokeWidth="2" />
          </svg>
        </div>
        
        {/* Hotspots */}
        {filteredLocations.map((location, index) => (
          <div 
            key={index}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{ 
              left: `${(location.longitude + 180) / 360 * 100}%`, 
              top: `${(90 - location.latitude) / 180 * 100}%` 
            }}
            onClick={() => handleLocationClick(location)}
          >
            <div className={`w-${Math.round(location.engagement / 10)} h-${Math.round(location.engagement / 10)} rounded-full bg-blue-500 animate-pulse opacity-50`} />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-500 rounded-full p-1">
              <MapPin className="h-4 w-4 text-white" />
            </div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 whitespace-nowrap bg-black/75 rounded-full px-2 py-0.5">
              <span className="text-white text-xs">{location.name}</span>
            </div>
          </div>
        ))}
        
        <div className="absolute bottom-4 right-4 bg-black/75 rounded-lg p-2">
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-blue-500 mr-2" />
              <span className="text-white">High Engagement</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2" />
              <span className="text-white">Medium Engagement</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-blue-500 mr-2" />
              <span className="text-white">New Hotspot</span>
            </div>
          </div>
        </div>
      </div>

      {/* Location Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredLocations.map((location, index) => (
          <div 
            key={index}
            className="bg-gray-900/50 backdrop-blur-lg rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10"
            onClick={() => handleLocationClick(location)}
          >
            <div className="p-4 border-b border-gray-800">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-blue-500 mr-2" />
                  <h3 className="text-white font-bold">{location.name}, {location.country}</h3>
                </div>
                <div className="flex items-center text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full text-sm">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  {location.growth}% Growth
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="bg-gray-800/50 rounded-lg p-2 text-center">
                  <div className="text-blue-500 font-bold">{location.engagement}%</div>
                  <div className="text-gray-400 text-xs">Engagement</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-2 text-center">
                  <div className="text-blue-500 font-bold">{location.folders}</div>
                  <div className="text-gray-400 text-xs">Folders</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-2 text-center">
                  <div className="text-blue-500 font-bold">{location.topCategories.length}</div>
                  <div className="text-gray-400 text-xs">Categories</div>
                </div>
              </div>
              
              {/* Cultural Connections Section */}
              <div className="bg-gray-800/50 rounded-lg p-3 mb-3">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-white text-sm font-medium flex items-center">
                    <Globe className="h-4 w-4 text-blue-500 mr-1" />
                    Cultural Connections
                  </h4>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowCulturalConnections(showCulturalConnections === location.id ? null : location.id);
                    }}
                    className="text-gray-400 hover:text-white"
                  >
                    {showCulturalConnections === location.id ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </div>
                
                {showCulturalConnections === location.id ? (
                  <div className="space-y-2 animate-fadeIn">
                    {location.culturalConnections?.map((connection, idx) => (
                      <div key={idx} className="bg-gray-700/50 rounded-lg p-2">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white text-sm">{connection.region}</span>
                          <span className="text-blue-500 text-sm">{connection.strength}% Match</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {connection.commonThemes.map((theme, themeIdx) => (
                            <span key={themeIdx} className="bg-gray-600/50 text-gray-300 px-2 py-0.5 rounded-full text-xs">
                              {theme}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                    
                    <div className="pt-2">
                      <h5 className="text-white text-xs font-medium mb-2">Cultural Context</h5>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <h6 className="text-gray-400 text-xs mb-1">Traditions</h6>
                          <div className="flex flex-wrap gap-1">
                            {location.culturalContext?.traditions.map((tradition, idx) => (
                              <span key={idx} className="bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full text-xs">
                                {tradition}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h6 className="text-gray-400 text-xs mb-1">Modern Twists</h6>
                          <div className="flex flex-wrap gap-1">
                            {location.culturalContext?.modernTwists.map((twist, idx) => (
                              <span key={idx} className="bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full text-xs">
                                {twist}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {location.culturalConnections?.slice(0, 2).map((connection, idx) => (
                      <div key={idx} className="bg-gray-700/50 text-gray-300 px-2 py-1 rounded-full text-xs flex items-center">
                        <span>{connection.region}</span>
                        <span className="mx-1">•</span>
                        <span className="text-blue-500">{connection.strength}%</span>
                      </div>
                    ))}
                    {location.culturalConnections && location.culturalConnections.length > 2 && (
                      <div className="bg-gray-700/50 text-gray-300 px-2 py-1 rounded-full text-xs">
                        +{location.culturalConnections.length - 2} more
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <div className="flex flex-wrap gap-2">
                {location.topCategories.map((category, idx) => (
                  <div key={idx} className="bg-gray-800/50 text-white px-3 py-1 rounded-full text-xs flex items-center">
                    <TagIcon className="h-3 w-3 mr-1" />
                    {category}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-4 bg-gray-800/30">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-gray-400">
                  <Users className="h-4 w-4 mr-1" />
                  <span>Active Creators</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center text-gray-400">
                    <Eye className="h-4 w-4 mr-1" />
                    <span>High Views</span>
                  </div>
                  <div className="flex items-center text-gray-400">
                    <Heart className="h-4 w-4 mr-1" />
                    <span>High Saves</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CulturalHeatmap;