import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Tag, Calendar, TrendingUp, Star, Users, Eye, Heart, Bookmark, Share2, Globe, Sparkles, X, UserPlus, Folder, ChevronDown, ChevronUp, ChevronRight } from 'lucide-react';
import { DiscoveryService } from '../services/discoveryService';
import { DiscoveryFolder, DiscoveryQuery } from '../types/discovery';
import { useNavigate } from 'react-router-dom';

interface Props {
  initialQuery?: Partial<DiscoveryQuery>;
  showFilters?: boolean;
}

const FolderDiscovery: React.FC<Props> = ({ initialQuery, showFilters = true }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTagFilters, setActiveTagFilters] = useState<{
    type: 'wardrobe' | 'mood' | 'location' | 'brand' | 'vibe';
    values: string[];
  }[]>([]);
  const [sortBy, setSortBy] = useState<'engagement' | 'recency' | 'relevance'>('engagement');
  const [results, setResults] = useState<DiscoveryFolder[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<{ start: string; end: string } | null>(null);
  const [showCollaborationInfo, setShowCollaborationInfo] = useState(false);
  const [showFolderIdTooltip, setShowFolderIdTooltip] = useState<string | null>(null);

  // Popular tag suggestions
  const popularTags = {
    wardrobe: ['red gown', 'tweed jacket', 'traditional attire', 'oversized blazer', 'silk dress'],
    mood: ['joyful', 'emotional', 'celebratory', 'elegant', 'edgy'],
    location: ['Lagos, Nigeria', 'Paris, France', 'New York, USA', 'Tokyo, Japan'],
    brand: ['Chanel', 'Dior', 'Gucci', 'Louis Vuitton', 'Prada'],
    vibe: ['luxury', 'traditional', 'modern', 'streetwear', 'avant-garde']
  };

  // Popular locations
  const popularLocations = [
    { name: 'Lagos, Nigeria', latitude: 6.5244, longitude: 3.3792 },
    { name: 'Paris, France', latitude: 48.8566, longitude: 2.3522 },
    { name: 'New York, USA', latitude: 40.7128, longitude: -74.0060 },
    { name: 'Tokyo, Japan', latitude: 35.6762, longitude: 139.6503 }
  ];

  // Mock collaborative folders
  const collaborativeFolders = [
    {
      id: 'collab-folder-1',
      title: 'Paris Fashion Week 2025',
      description: 'Collaborative coverage of Paris Fashion Week events',
      collaborators: 8,
      location: 'Paris, France',
      coverImage: 'https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg',
      engagement: 92
    },
    {
      id: 'collab-folder-2',
      title: 'Lagos Wedding Festival',
      description: 'Multiple perspectives on traditional Nigerian weddings',
      collaborators: 12,
      location: 'Lagos, Nigeria',
      coverImage: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg',
      engagement: 88
    },
    {
      id: 'collab-folder-3',
      title: 'Tokyo Street Style',
      description: 'Collaborative documentation of Tokyo street fashion',
      collaborators: 15,
      location: 'Tokyo, Japan',
      coverImage: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg',
      engagement: 90
    }
  ];

  useEffect(() => {
    // Initialize with any provided initial query
    if (initialQuery) {
      if (initialQuery.query_text) setSearchQuery(initialQuery.query_text);
      if (initialQuery.tag_filters) setActiveTagFilters(initialQuery.tag_filters);
      if (initialQuery.sort_by) setSortBy(initialQuery.sort_by);
    }
    
    // Load initial results
    performSearch();
  }, []);

  const performSearch = async () => {
    setIsLoading(true);
    
    try {
      // Build the query object
      const query: DiscoveryQuery = {
        page: 1,
        limit: 20,
        sort_by: sortBy
      };
      
      // Add text search if provided
      if (searchQuery) {
        query.query_text = searchQuery;
      }
      
      // Add tag filters if any are active
      if (activeTagFilters.length > 0) {
        query.tag_filters = activeTagFilters;
      }
      
      // Add location filter if selected
      if (selectedLocation) {
        const location = popularLocations.find(loc => loc.name === selectedLocation);
        if (location) {
          query.location_filter = {
            latitude: location.latitude,
            longitude: location.longitude,
            radius_km: 50 // Default radius
          };
        }
      }
      
      // Add date range if selected
      if (dateRange) {
        query.date_range = dateRange;
      }
      
      // Execute the search
      const result = await DiscoveryService.search(query);
      setResults(result.folders);
    } catch (error) {
      console.error('Error searching folders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTagClick = (type: 'wardrobe' | 'mood' | 'location' | 'brand' | 'vibe', value: string) => {
    // Check if we already have filters for this type
    const existingFilterIndex = activeTagFilters.findIndex(filter => filter.type === type);
    
    if (existingFilterIndex >= 0) {
      // Check if this value is already in the filter
      const existingFilter = activeTagFilters[existingFilterIndex];
      const valueIndex = existingFilter.values.indexOf(value);
      
      if (valueIndex >= 0) {
        // Remove the value
        const newValues = [...existingFilter.values];
        newValues.splice(valueIndex, 1);
        
        // If no values left, remove the entire filter
        if (newValues.length === 0) {
          const newFilters = [...activeTagFilters];
          newFilters.splice(existingFilterIndex, 1);
          setActiveTagFilters(newFilters);
        } else {
          // Update the filter with remaining values
          const newFilters = [...activeTagFilters];
          newFilters[existingFilterIndex] = {
            ...existingFilter,
            values: newValues
          };
          setActiveTagFilters(newFilters);
        }
      } else {
        // Add the value to the existing filter
        const newFilters = [...activeTagFilters];
        newFilters[existingFilterIndex] = {
          ...existingFilter,
          values: [...existingFilter.values, value]
        };
        setActiveTagFilters(newFilters);
      }
    } else {
      // Add a new filter with this type and value
      setActiveTagFilters([...activeTagFilters, { type, values: [value] }]);
    }
  };

  const isTagActive = (type: 'wardrobe' | 'mood' | 'location' | 'brand' | 'vibe', value: string): boolean => {
    return activeTagFilters.some(filter => 
      filter.type === type && filter.values.includes(value)
    );
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch();
  };

  const handleClearFilters = () => {
    setActiveTagFilters([]);
    setSelectedLocation(null);
    setDateRange(null);
    setSearchQuery('');
  };

  const handleFolderClick = (folder: DiscoveryFolder) => {
    // Navigate to folder detail page
    navigate(`/discovery/folder/${folder.folder_id}`);
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Search Header */}
      <div className="sticky top-0 bg-black/95 backdrop-blur-lg z-20 p-4 border-b border-gray-800">
        <form onSubmit={handleSearch} className="max-w-4xl mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search folders, videos, locations, brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-800/50 text-white rounded-full pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
            <button
              type="submit"
              className="absolute right-4 top-2.5 bg-blue-500 text-white rounded-full p-1.5"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 flex items-center justify-between">
              <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
                <button
                  type="button"
                  onClick={() => setSortBy('engagement')}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                    sortBy === 'engagement' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
                  }`}
                >
                  <TrendingUp className="h-4 w-4 inline mr-2" />
                  Trending
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy('recency')}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                    sortBy === 'recency' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
                  }`}
                >
                  <Calendar className="h-4 w-4 inline mr-2" />
                  Recent
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy('relevance')}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                    sortBy === 'relevance' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
                  }`}
                >
                  <Star className="h-4 w-4 inline mr-2" />
                  Relevant
                </button>
                <button
                  type="button"
                  onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                    showAdvancedFilters ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  <Filter className="h-4 w-4 inline mr-2" />
                  Filters
                </button>
              </div>
              
              {activeTagFilters.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-blue-500 text-sm hover:text-blue-400"
                >
                  Clear All
                </button>
              )}
            </div>
          )}
        </form>
      </div>

      {/* Collaborative Folders Section */}
      <div className="max-w-4xl mx-auto p-4 mb-6">
        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold text-lg flex items-center">
              <UserPlus className="h-5 w-5 text-blue-500 mr-2" />
              Collaborative Folders
            </h3>
            <button
              onClick={() => setShowCollaborationInfo(!showCollaborationInfo)}
              className="text-gray-400 hover:text-white"
            >
              {showCollaborationInfo ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </button>
          </div>
          
          {showCollaborationInfo ? (
            <div className="space-y-4 animate-fadeIn">
              <p className="text-gray-300">
                Collaborative folders allow multiple creators to contribute to a shared collection, creating a richer, multi-perspective narrative around events and themes.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <UserPlus className="h-5 w-5 text-blue-500 mr-2" />
                    <h4 className="text-white font-medium">Multiple Perspectives</h4>
                  </div>
                  <p className="text-gray-400 text-sm">
                    Combine different viewpoints and styles to create a comprehensive story around an event or theme.
                  </p>
                </div>
                
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <Globe className="h-5 w-5 text-blue-500 mr-2" />
                    <h4 className="text-white font-medium">Cultural Context</h4>
                  </div>
                  <p className="text-gray-400 text-sm">
                    Add rich cultural context with input from creators with diverse backgrounds and expertise.
                  </p>
                </div>
                
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <TrendingUp className="h-5 w-5 text-blue-500 mr-2" />
                    <h4 className="text-white font-medium">Higher Engagement</h4>
                  </div>
                  <p className="text-gray-400 text-sm">
                    Collaborative folders typically receive 3x more engagement than individual content.
                  </p>
                </div>
              </div>
              
              <button
                onClick={() => navigate('/create-folder')}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium mt-2 flex items-center mx-auto"
              >
                <Folder className="h-5 w-5 mr-2" />
                Create Collaborative Folder
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {collaborativeFolders.map(folder => (
                <div 
                  key={folder.id}
                  className="bg-gray-800/50 backdrop-blur-lg rounded-lg overflow-hidden cursor-pointer hover:bg-gray-700/50 transition-colors"
                  onClick={() => navigate(`/folder/${folder.id}`)}
                >
                  <div className="aspect-video relative">
                    <img
                      src={folder.coverImage}
                      alt={folder.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 bg-blue-500/80 text-white text-xs px-2 py-1 rounded-full flex items-center">
                      <Users className="h-3 w-3 mr-1" />
                      {folder.collaborators}
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="text-white text-sm font-medium mb-1">{folder.title}</h4>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">{folder.location}</span>
                      <span className="text-blue-500">{folder.engagement}% engagement</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Advanced Filters */}
      {showFilters && showAdvancedFilters && (
        <div className="bg-gray-900/50 backdrop-blur-lg p-4 border-b border-gray-800">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Tag Filters */}
              <div>
                <h3 className="text-white font-medium mb-3">Filter by Tags</h3>
                
                {/* Wardrobe Tags */}
                <div className="mb-4">
                  <h4 className="text-gray-400 text-sm mb-2">Wardrobe</h4>
                  <div className="flex flex-wrap gap-2">
                    {popularTags.wardrobe.map(tag => (
                      <button
                        key={tag}
                        onClick={() => handleTagClick('wardrobe', tag)}
                        className={`px-3 py-1 rounded-full text-xs ${
                          isTagActive('wardrobe', tag)
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Brand Tags */}
                <div className="mb-4">
                  <h4 className="text-gray-400 text-sm mb-2">Brands</h4>
                  <div className="flex flex-wrap gap-2">
                    {popularTags.brand.map(tag => (
                      <button
                        key={tag}
                        onClick={() => handleTagClick('brand', tag)}
                        className={`px-3 py-1 rounded-full text-xs ${
                          isTagActive('brand', tag)
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Mood Tags */}
                <div>
                  <h4 className="text-gray-400 text-sm mb-2">Mood</h4>
                  <div className="flex flex-wrap gap-2">
                    {popularTags.mood.map(tag => (
                      <button
                        key={tag}
                        onClick={() => handleTagClick('mood', tag)}
                        className={`px-3 py-1 rounded-full text-xs ${
                          isTagActive('mood', tag)
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Location and Date Filters */}
              <div>
                <h3 className="text-white font-medium mb-3">Location & Date</h3>
                
                {/* Location Filter */}
                <div className="mb-4">
                  <h4 className="text-gray-400 text-sm mb-2">Location</h4>
                  <div className="flex flex-wrap gap-2">
                    {popularLocations.map(location => (
                      <button
                        key={location.name}
                        onClick={() => setSelectedLocation(selectedLocation === location.name ? null : location.name)}
                        className={`px-3 py-1 rounded-full text-xs flex items-center ${
                          selectedLocation === location.name
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                        }`}
                      >
                        <MapPin className="h-3 w-3 mr-1" />
                        {location.name}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Date Range Filter */}
                <div>
                  <h4 className="text-gray-400 text-sm mb-2">Date Range</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-gray-500 text-xs block mb-1">From</label>
                      <input
                        type="date"
                        className="w-full bg-gray-800 text-white rounded-lg px-3 py-2 text-sm"
                        onChange={(e) => setDateRange(prev => ({
                          start: e.target.value,
                          end: prev?.end || new Date().toISOString().split('T')[0]
                        }))}
                      />
                    </div>
                    <div>
                      <label className="text-gray-500 text-xs block mb-1">To</label>
                      <input
                        type="date"
                        className="w-full bg-gray-800 text-white rounded-lg px-3 py-2 text-sm"
                        onChange={(e) => setDateRange(prev => ({
                          start: prev?.start || '2020-01-01',
                          end: e.target.value
                        }))}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={performSearch}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {showFilters && activeTagFilters.length > 0 && (
        <div className="bg-gray-900/30 p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center flex-wrap gap-2">
              <span className="text-gray-400 text-sm">Active Filters:</span>
              {activeTagFilters.flatMap(filter => 
                filter.values.map(value => (
                  <div 
                    key={`${filter.type}-${value}`}
                    className="bg-blue-500/20 text-blue-500 px-3 py-1 rounded-full text-xs flex items-center"
                  >
                    {filter.type === 'wardrobe' && <Tag className="h-3 w-3 mr-1" />}
                    {filter.type === 'mood' && <Heart className="h-3 w-3 mr-1" />}
                    {filter.type === 'location' && <MapPin className="h-3 w-3 mr-1" />}
                    {filter.type === 'brand' && <Star className="h-3 w-3 mr-1" />}
                    {filter.type === 'vibe' && <Sparkles className="h-3 w-3 mr-1" />}
                    {value}
                    <button
                      onClick={() => handleTagClick(filter.type, value)}
                      className="ml-1 hover:text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))
              )}
              {selectedLocation && (
                <div className="bg-blue-500/20 text-blue-500 px-3 py-1 rounded-full text-xs flex items-center">
                  <MapPin className="h-3 w-3 mr-1" />
                  {selectedLocation}
                  <button
                    onClick={() => setSelectedLocation(null)}
                    className="ml-1 hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
              {dateRange && (
                <div className="bg-green-500/20 text-green-500 px-3 py-1 rounded-full text-xs flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {new Date(dateRange.start).toLocaleDateString()} - {new Date(dateRange.end).toLocaleDateString()}
                  <button
                    onClick={() => setDateRange(null)}
                    className="ml-1 hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="max-w-4xl mx-auto p-4">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.map(folder => (
              <div
                key={folder.folder_id}
                className="bg-gray-900/50 backdrop-blur-lg rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10 group"
                onClick={() => handleFolderClick(folder)}
                onMouseEnter={() => setShowFolderIdTooltip(folder.folder_id)}
                onMouseLeave={() => setShowFolderIdTooltip(null)}
              >
                <div className="relative aspect-video">
                  <img
                    src={folder.cover_image}
                    alt={folder.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                    <div className="absolute top-2 right-2 flex space-x-1">
                      {folder.is_featured && (
                        <div className="bg-blue-500 text-white px-2 py-0.5 rounded-full text-xs">
                          Featured
                        </div>
                      )}
                      {folder.is_private && (
                        <div className="bg-gray-800/80 text-gray-300 px-2 py-0.5 rounded-full text-xs">
                          Private
                        </div>
                      )}
                      {/* Collaborative Indicator */}
                      {folder.user_id.includes('COLLAB') && (
                        <div className="bg-purple-500/80 text-white px-2 py-0.5 rounded-full text-xs flex items-center">
                          <UserPlus className="h-3 w-3 mr-1" />
                          Collaborative
                        </div>
                      )}
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <h3 className="text-white font-bold text-lg mb-1">{folder.title}</h3>
                      <div className="flex items-center text-gray-300 text-sm">
                        <Users className="h-4 w-4 mr-1" />
                        <span>@{folder.user_id.split('-')[2].toLowerCase()}</span>
                        {folder.location && (
                          <>
                            <span className="mx-2">•</span>
                            <MapPin className="h-4 w-4 mr-1" />
                            <span>{folder.location.name}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  {/* Folder ID Badge */}
                  <div className="absolute top-2 left-2 bg-black/75 rounded-full px-2 py-1 text-xs text-white font-mono">
                    {folder.folder_id}
                    {showFolderIdTooltip === folder.folder_id && (
                      <div className="absolute bottom-full left-0 mb-2 bg-black/90 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                        Unique Folder ID
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {folder.tags.slice(0, 3).map(tag => (
                      <div
                        key={tag.id}
                        className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded-full text-xs flex items-center"
                      >
                        {tag.tag_type === 'wardrobe' && <Tag className="h-3 w-3 mr-1" />}
                        {tag.tag_type === 'mood' && <Heart className="h-3 w-3 mr-1" />}
                        {tag.tag_type === 'location' && <MapPin className="h-3 w-3 mr-1" />}
                        {tag.tag_type === 'brand' && <Star className="h-3 w-3 mr-1" />}
                        {tag.tag_type === 'vibe' && <Sparkles className="h-3 w-3 mr-1" />}
                        {tag.tag_value}
                      </div>
                    ))}
                    {folder.tags.length > 3 && (
                      <div className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded-full text-xs">
                        +{folder.tags.length - 3} more
                      </div>
                    )}
                  </div>
                  
                  {/* Cultural Context Indicator */}
                  {folder.cultural_context && (
                    <div className="bg-gray-800/50 rounded-lg p-2 mb-3 flex items-center justify-between">
                      <div className="flex items-center">
                        <Globe className="h-4 w-4 text-blue-500 mr-1" />
                        <span className="text-white text-xs">Cultural Context</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-gray-400 text-xs mr-1">{folder.cultural_context.region}</span>
                        <ChevronRight className="h-3 w-3 text-gray-400" />
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center text-gray-400">
                        <Eye className="h-4 w-4 mr-1" />
                        <span>{formatNumber(folder.engagement.views)}</span>
                      </div>
                      <div className="flex items-center text-gray-400">
                        <Heart className="h-4 w-4 mr-1" />
                        <span>{formatNumber(folder.engagement.saves)}</span>
                      </div>
                      <div className="flex items-center text-gray-400">
                        <Share2 className="h-4 w-4 mr-1" />
                        <span>{formatNumber(folder.engagement.shares)}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-blue-500">
                      <Sparkles className="h-4 w-4 mr-1" />
                      <span>{folder.engagement.engagement_score}% engagement</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-full p-6 mb-4">
              <Search className="h-12 w-12 text-blue-500" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">No Results Found</h3>
            <p className="text-gray-400 max-w-md">
              We couldn't find any folders matching your search criteria. Try adjusting your filters or search terms.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FolderDiscovery;