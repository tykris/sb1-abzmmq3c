import React, { useState } from 'react';
import { Calendar, Tag, Star, Heart, Eye, Bookmark, Share2, Trash2, Edit, Plus, Filter, Grid, List, ChevronRight, ArrowLeft } from 'lucide-react';
import { WardrobeOutfit } from '../types';
import { useWardrobe } from '../hooks/useWardrobe';

interface Props {
  outfits: WardrobeOutfit[];
  onCreateOutfit: () => void;
  onEditOutfit: (outfit: WardrobeOutfit) => void;
  onDeleteOutfit: (outfitId: string) => void;
  onTryOn: (outfit: WardrobeOutfit) => void;
}

const OutfitGallery: React.FC<Props> = ({ 
  outfits, 
  onCreateOutfit, 
  onEditOutfit, 
  onDeleteOutfit,
  onTryOn
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterSeason, setFilterSeason] = useState<string | null>(null);
  const [filterOccasion, setFilterOccasion] = useState<string | null>(null);
  const [filterStyle, setFilterStyle] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'worn'>('recent');
  const [showFilters, setShowFilters] = useState(false);

  const { getProductStats } = useWardrobe();

  const seasons = [
    { id: 'spring', name: 'Spring', icon: '🌸' },
    { id: 'summer', name: 'Summer', icon: '☀️' },
    { id: 'fall', name: 'Fall', icon: '🍂' },
    { id: 'winter', name: 'Winter', icon: '❄️' }
  ];

  const occasions = [
    { id: 'casual', name: 'Casual', icon: '👕' },
    { id: 'formal', name: 'Formal', icon: '👔' },
    { id: 'business', name: 'Business', icon: '💼' },
    { id: 'party', name: 'Party', icon: '🎉' }
  ];

  const styles = [
    { id: 'classic', name: 'Classic', icon: '✨' },
    { id: 'modern', name: 'Modern', icon: '🎯' },
    { id: 'bohemian', name: 'Bohemian', icon: '🌿' },
    { id: 'streetwear', name: 'Streetwear', icon: '🏙️' }
  ];

  const filteredOutfits = outfits.filter(outfit => {
    const matchesSeason = !filterSeason || outfit.season.includes(filterSeason);
    const matchesOccasion = !filterOccasion || outfit.occasion.includes(filterOccasion);
    const matchesStyle = !filterStyle || outfit.style.includes(filterStyle);
    return matchesSeason && matchesOccasion && matchesStyle;
  }).sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    return b.timesWorn - a.timesWorn;
  });

  return (
    <div className="bg-gray-900/80 backdrop-blur-lg rounded-xl p-6 shadow-lg shadow-blue-500/5">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center">
          <Star className="h-6 w-6 text-blue-500 mr-2" />
          Your Outfits
        </h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-lg transition-colors ${showFilters ? 'bg-blue-500 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <Filter className="h-5 w-5" />
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <Grid className="h-5 w-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <List className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="mb-6 space-y-4 bg-gray-800/50 backdrop-blur-lg rounded-xl p-4 shadow-inner">
          <div>
            <h3 className="text-white font-medium mb-3">Season</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterSeason(null)}
                className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                  filterSeason === null 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20' 
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                All Seasons
              </button>
              {seasons.map(season => (
                <button
                  key={season.id}
                  onClick={() => setFilterSeason(season.id)}
                  className={`flex items-center px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                    filterSeason === season.id 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20' 
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  <span className="mr-2">{season.icon}</span>
                  {season.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-medium mb-3">Occasion</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterOccasion(null)}
                className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                  filterOccasion === null 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20' 
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                All Occasions
              </button>
              {occasions.map(occasion => (
                <button
                  key={occasion.id}
                  onClick={() => setFilterOccasion(occasion.id)}
                  className={`flex items-center px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                    filterOccasion === occasion.id 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20' 
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  <span className="mr-2">{occasion.icon}</span>
                  {occasion.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-medium mb-3">Style</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterStyle(null)}
                className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                  filterStyle === null 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20' 
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                All Styles
              </button>
              {styles.map(style => (
                <button
                  key={style.id}
                  onClick={() => setFilterStyle(style.id)}
                  className={`flex items-center px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                    filterStyle === style.id 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20' 
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  <span className="mr-2">{style.icon}</span>
                  {style.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-medium mb-3">Sort By</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setSortBy('recent')}
                className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                  sortBy === 'recent' 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20' 
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                Most Recent
              </button>
              <button
                onClick={() => setSortBy('worn')}
                className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                  sortBy === 'worn' 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20' 
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                Most Worn
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Outfits Grid/List */}
      {filteredOutfits.length > 0 ? (
        <div className={viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 gap-6' : 'space-y-4'}>
          {filteredOutfits.map(outfit => (
            <div
              key={outfit.id}
              className={`bg-gray-800/50 backdrop-blur-lg rounded-xl overflow-hidden group ${
                viewMode === 'list' ? 'flex' : ''
              } transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10`}
            >
              <div className={`${viewMode === 'list' ? 'w-48' : 'aspect-[4/5]'} relative overflow-hidden`}>
                <img
                  src={outfit.products[0]?.images?.[0] || "https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg"}
                  alt={outfit.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {outfit.style.slice(0, 2).map((style, index) => (
                          <span
                            key={index}
                            className="bg-blue-500/20 text-blue-500 px-2 py-0.5 rounded-full text-xs backdrop-blur-sm"
                          >
                            {style}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onTryOn(outfit);
                        }}
                        className="bg-blue-500 text-white rounded-full p-1.5 transform transition-transform duration-300 hover:scale-110 shadow-lg shadow-blue-500/20"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditOutfit(outfit);
                        }}
                        className="bg-gray-700 text-white rounded-full p-1.5 transform transition-transform duration-300 hover:scale-110"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white font-medium">{outfit.name}</h3>
                  {viewMode === 'list' && (
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => onTryOn(outfit)}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        <Eye className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => onEditOutfit(outfit)}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        <Edit className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => onDeleteOutfit(outfit.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  )}
                </div>
                
                {viewMode === 'list' ? (
                  <div>
                    <p className="text-gray-400 text-sm mb-2">{outfit.description}</p>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {outfit.style.map((style, index) => (
                        <span
                          key={index}
                          className="bg-blue-500/20 text-blue-500 px-2 py-0.5 rounded-full text-xs"
                        >
                          {style}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center text-sm text-gray-400">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>Worn {outfit.timesWorn} times</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-400">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>Worn {outfit.timesWorn}x</span>
                    </div>
                    <div className="flex items-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteOutfit(outfit.id);
                        }}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full p-6 mb-4">
            <Star className="h-12 w-12 text-blue-500" />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">No Outfits Found</h3>
          <p className="text-gray-400 max-w-md mb-6">
            {showFilters 
              ? "No outfits match your current filters. Try adjusting your filters or create a new outfit."
              : "You haven't created any outfits yet. Create your first outfit to get started."}
          </p>
          <button
            onClick={onCreateOutfit}
            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-full px-6 py-3 font-medium flex items-center shadow-lg shadow-blue-500/20 transform transition-all duration-300 hover:scale-105"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create New Outfit
          </button>
        </div>
      )}

      {/* Create Outfit Button */}
      {filteredOutfits.length > 0 && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={onCreateOutfit}
            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-full px-6 py-3 font-medium flex items-center shadow-lg shadow-blue-500/20 transform transition-all duration-300 hover:scale-105"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create New Outfit
          </button>
        </div>
      )}
    </div>
  );
};

export default OutfitGallery;