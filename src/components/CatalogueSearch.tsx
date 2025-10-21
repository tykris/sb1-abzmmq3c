import React, { useState } from 'react';
import { Search, Filter, Grid, List, X, ChevronDown, ChevronUp, Star, Shirt, ShoppingBag, Compass, Zap, Gem } from 'lucide-react';

interface CatalogueSearchProps {
  onClose?: () => void;
  isModal?: boolean;
}

export const CatalogueSearch: React.FC<CatalogueSearchProps> = ({ onClose, isModal = false }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<'all' | 'products' | 'experiences' | 'services' | 'exclusive'>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [sortBy, setSortBy] = useState<'relevance' | 'price_asc' | 'price_desc' | 'newest'>('relevance');
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const catalogueItems = [
    {
      id: 'GUCCI-BAG-XS-MARMONT-78423',
      name: 'GG Marmont Mini Bag',
      description: 'Luxurious mini bag with the GG Marmont design',
      price: 1980,
      category: 'accessories',
      brand: 'Gucci',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
      tags: ['luxury', 'bag', 'designer'],
      type: 'products' as const
    },
    {
      id: 'DIOR-DRESS-SILK-56789',
      name: 'Silk Evening Dress',
      description: 'Elegant silk evening dress with embroidered details',
      price: 3500,
      category: 'dresses',
      brand: 'Dior',
      image: 'https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg',
      tags: ['luxury', 'dress', 'silk', 'evening'],
      type: 'products' as const
    },
    {
      id: 'EXPERIENCE-YACHT-CHARTER-12345',
      name: 'Private Yacht Charter',
      description: 'Luxury yacht experience in the Mediterranean',
      price: 5000,
      category: 'experiences',
      brand: 'Luxury Experiences',
      image: 'https://images.pexels.com/photos/163236/luxury-yacht-boat-speed-water-163236.jpeg',
      tags: ['luxury', 'yacht', 'mediterranean', 'experience'],
      type: 'experiences' as const
    },
    {
      id: 'SERVICE-STYLIST-SESSION-12345',
      name: 'Personal Stylist Session',
      description: 'One-on-one styling session with a luxury fashion expert',
      price: 350,
      category: 'services',
      brand: 'Luxury Style Co.',
      image: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg',
      tags: ['stylist', 'fashion', 'personal', 'service'],
      type: 'services' as const
    },
    {
      id: 'EXCLUSIVE-WATCH-LIMITED-12345',
      name: 'Limited Edition Watch',
      description: 'Exclusive limited edition watch, only 50 pieces worldwide',
      price: 75000,
      category: 'exclusive',
      brand: 'Patek Philippe',
      image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg',
      tags: ['watch', 'limited', 'exclusive', 'luxury'],
      type: 'exclusive' as const
    }
  ];

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'dresses', name: 'Dresses' },
    { id: 'accessories', name: 'Accessories' },
    { id: 'experiences', name: 'Experiences' },
    { id: 'services', name: 'Services' },
    { id: 'exclusive', name: 'Exclusive' }
  ];

  const brands = [
    { id: 'all', name: 'All Brands' },
    { id: 'gucci', name: 'Gucci' },
    { id: 'dior', name: 'Dior' },
    { id: 'patek-philippe', name: 'Patek Philippe' },
    { id: 'luxury-experiences', name: 'Luxury Experiences' },
    { id: 'luxury-style-co', name: 'Luxury Style Co.' }
  ];

  const filteredItems = catalogueItems.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = !selectedCategory || selectedCategory === 'all' || item.category === selectedCategory;
    const matchesBrand = !selectedBrand || selectedBrand === 'all' || item.brand.toLowerCase() === selectedBrand;
    const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
    const matchesType = selectedType === 'all' || item.type === selectedType;

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesType;
  });

  const getItemTypeIcon = (type: string) => {
    if (type === 'experiences') return <Compass className="h-4 w-4 mr-1" />;
    if (type === 'services') return <Zap className="h-4 w-4 mr-1" />;
    if (type === 'exclusive') return <Gem className="h-4 w-4 mr-1" />;
    return <Shirt className="h-4 w-4 mr-1" />;
  };

  return (
    <div className={`${isModal ? 'fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex flex-col' : 'min-h-screen bg-black'}`}>
      {isModal && (
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center">
              <ShoppingBag className="h-6 w-6 text-blue-500 mr-2" />
              Universal Catalogue
            </h2>
            {onClose && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            )}
          </div>
        </div>
      )}

      <div className={`${isModal ? 'flex-1 overflow-auto' : ''} p-4`}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search the universal catalogue..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-lg text-white rounded-full pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg shadow-blue-500/5"
              />
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`p-2 rounded-lg ${showFilters ? 'bg-blue-500 text-white' : 'bg-gray-800/50 text-gray-400'}`}
                >
                  <Filter className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-gray-800/50 text-gray-400'}`}
                >
                  <Grid className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-gray-800/50 text-gray-400'}`}
                >
                  <List className="h-5 w-5" />
                </button>
              </div>

              <div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg shadow-blue-500/5"
                >
                  <option value="relevance">Most Relevant</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setSelectedType('all')}
              className={`px-4 py-2 rounded-full text-sm flex items-center ${
                selectedType === 'all' ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20' : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
              }`}
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              All Items
            </button>
            <button
              onClick={() => setSelectedType('products')}
              className={`px-4 py-2 rounded-full text-sm flex items-center ${
                selectedType === 'products' ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20' : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
              }`}
            >
              <Shirt className="h-4 w-4 mr-2" />
              Products
            </button>
            <button
              onClick={() => setSelectedType('experiences')}
              className={`px-4 py-2 rounded-full text-sm flex items-center ${
                selectedType === 'experiences' ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20' : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
              }`}
            >
              <Compass className="h-4 w-4 mr-2" />
              Experiences
            </button>
            <button
              onClick={() => setSelectedType('services')}
              className={`px-4 py-2 rounded-full text-sm flex items-center ${
                selectedType === 'services' ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20' : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
              }`}
            >
              <Zap className="h-4 w-4 mr-2" />
              Services
            </button>
            <button
              onClick={() => setSelectedType('exclusive')}
              className={`px-4 py-2 rounded-full text-sm flex items-center ${
                selectedType === 'exclusive' ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20' : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
              }`}
            >
              <Gem className="h-4 w-4 mr-2" />
              Exclusive
            </button>
          </div>

          {showFilters && (
            <div className="bg-gradient-to-r from-gray-900/50 to-gray-800/50 backdrop-blur-lg rounded-xl p-6 mb-6 shadow-inner shadow-blue-500/5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-white font-medium mb-3">Categories</h3>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id === 'all' ? null : category.id)}
                        className={`w-full text-left px-4 py-2 rounded-lg ${
                          (category.id === 'all' && !selectedCategory) || selectedCategory === category.id
                            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20'
                            : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-medium mb-3">Brands</h3>
                  <div className="space-y-2">
                    {brands.map(brand => (
                      <button
                        key={brand.id}
                        onClick={() => setSelectedBrand(brand.id === 'all' ? null : brand.id)}
                        className={`w-full text-left px-4 py-2 rounded-lg ${
                          (brand.id === 'all' && !selectedBrand) || selectedBrand === brand.id
                            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20'
                            : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
                        }`}
                      >
                        {brand.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-medium mb-3">Price Range</h3>
                  <div className="px-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400">${priceRange[0].toLocaleString()}</span>
                      <span className="text-gray-400">${priceRange[1].toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      step="100"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="w-full mb-4 accent-blue-500"
                    />
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      step="1000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full accent-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {filteredItems.length > 0 ? (
            <div className={viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6' : 'space-y-4'}>
              {filteredItems.map(item => (
                <div
                  key={item.id}
                  className={`bg-gradient-to-b from-gray-900/80 to-gray-800/80 backdrop-blur-lg rounded-xl overflow-hidden ${
                    viewMode === 'list' ? 'flex' : ''
                  } cursor-pointer hover:bg-gray-800/80 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10 group`}
                >
                  <div className={`${viewMode === 'list' ? 'w-48' : 'aspect-square'} relative group overflow-hidden`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {item.type === 'exclusive' && (
                      <div className="absolute top-2 left-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs px-2 py-1 rounded-full shadow-lg shadow-blue-500/20">
                        Limited Edition
                      </div>
                    )}
                  </div>

                  <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-blue-500 font-medium text-sm">{item.brand}</span>
                      <span className="text-white font-bold">${item.price.toLocaleString()}</span>
                    </div>
                    <h3 className="text-white font-medium mb-2">{item.name}</h3>

                    {viewMode === 'list' && (
                      <div>
                        <p className="text-gray-400 text-sm mb-3 line-clamp-2">{item.description}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {item.tags.map((tag, index) => (
                            <span key={index} className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded-full text-xs">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center text-sm">
                          <div className="flex items-center text-gray-400">
                            {getItemTypeIcon(item.type)}
                            <span className="capitalize">{item.type}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {viewMode === 'grid' && (
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-gray-400">
                          {getItemTypeIcon(item.type)}
                          <span className="capitalize">{item.category}</span>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedItem(expandedItem === item.id ? null : item.id);
                          }}
                          className="text-gray-400 hover:text-white"
                        >
                          {expandedItem === item.id ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    )}

                    {viewMode === 'grid' && expandedItem === item.id && (
                      <div className="mt-3 pt-3 border-t border-gray-800 animate-fadeIn">
                        <p className="text-gray-400 text-sm mb-3">{item.description}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {item.tags.map((tag, index) => (
                            <span key={index} className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded-full text-xs">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full p-6 mb-4 shadow-lg shadow-blue-500/10">
                <Search className="h-12 w-12 text-blue-500" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">No Items Found</h3>
              <p className="text-gray-400 max-w-md">
                We couldn't find any items matching your search criteria. Try adjusting your filters or search terms.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
