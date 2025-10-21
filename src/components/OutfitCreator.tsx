import React, { useState, useEffect } from 'react';
import { X, Plus, Tag, Calendar, Sun, Search, Filter, Grid, List, Check, Camera, Crown, Shirt, Sparkles, Save, ArrowLeft, ArrowRight } from 'lucide-react';
import { Product, WardrobeOutfit } from '../types';
import { useWardrobe } from '../hooks/useWardrobe';

interface Props {
  products: Product[];
  onSave: (outfit: WardrobeOutfit) => void;
  onClose: () => void;
  initialOutfit?: WardrobeOutfit;
}

const OutfitCreator: React.FC<Props> = ({ products, onSave, onClose, initialOutfit }) => {
  const [currentStep, setCurrentStep] = useState<'select' | 'details' | 'preview'>('select');
  const [name, setName] = useState(initialOutfit?.name || '');
  const [description, setDescription] = useState(initialOutfit?.description || '');
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(
    new Set(initialOutfit?.products.map(p => p.id) || [])
  );
  const [coverImage, setCoverImage] = useState(initialOutfit?.products[0]?.images[0] || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedStyles, setSelectedStyles] = useState<Set<string>>(
    new Set(initialOutfit?.style || [])
  );
  const [selectedOccasions, setSelectedOccasions] = useState<Set<string>>(
    new Set(initialOutfit?.occasion || [])
  );
  const [selectedSeasons, setSelectedSeasons] = useState<Set<string>>(
    new Set(initialOutfit?.season || [])
  );
  const [aiSuggestions, setAiSuggestions] = useState<Product[]>([]);
  const [isGeneratingSuggestions, setIsGeneratingSuggestions] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [outfitScore, setOutfitScore] = useState<number>(0);
  const [outfitFeedback, setOutfitFeedback] = useState<string>('');

  const { getProductStats } = useWardrobe();

  const styles = [
    'Casual', 'Formal', 'Streetwear', 'Bohemian', 'Minimalist',
    'Vintage', 'Athleisure', 'Business', 'Avant-garde', 'Classic'
  ];

  const occasions = [
    'Everyday', 'Work', 'Evening', 'Party', 'Wedding',
    'Beach', 'Sport', 'Travel', 'Date Night', 'Festival'
  ];

  const seasons = ['Spring', 'Summer', 'Fall', 'Winter'];

  const categories = [
    'All', 'Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Shoes', 'Accessories'
  ];

  const brands = [
    'All', 'Dior', 'Gucci', 'Saint Laurent', 'Prada', 'Chanel', 'Versace'
  ];

  const colors = [
    'All', 'Black', 'White', 'Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple', 'Brown'
  ];

  useEffect(() => {
    // Generate AI suggestions based on selected products and styles
    if (selectedProducts.size > 0 && (selectedStyles.size > 0 || selectedOccasions.size > 0)) {
      generateSuggestions();
    }
  }, [selectedProducts, selectedStyles, selectedOccasions]);

  useEffect(() => {
    // Generate outfit score and feedback when moving to preview step
    if (currentStep === 'preview') {
      analyzeOutfit();
    }
  }, [currentStep, selectedProducts, selectedStyles, selectedOccasions, selectedSeasons]);

  const generateSuggestions = () => {
    setIsGeneratingSuggestions(true);
    
    // Simulate API call for AI suggestions
    setTimeout(() => {
      // Filter products that aren't already selected
      const availableProducts = products.filter(p => !selectedProducts.has(p.id));
      
      // In a real app, this would use actual AI to find complementary items
      // For now, just select random products as "suggestions"
      const suggestions = availableProducts
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
      
      setAiSuggestions(suggestions);
      setIsGeneratingSuggestions(false);
    }, 1500);
  };

  const analyzeOutfit = () => {
    // Simulate AI analysis of the outfit
    // In a real app, this would call an API to analyze style compatibility, color harmony, etc.
    
    // Calculate a basic score based on selections
    let score = 0;
    
    // More complete outfits get higher scores
    score += Math.min(selectedProducts.size * 10, 50);
    
    // Having style, occasion, and season tags improves the score
    score += selectedStyles.size * 5;
    score += selectedOccasions.size * 5;
    score += selectedSeasons.size * 5;
    
    // Cap at 100
    score = Math.min(score, 100);
    
    setOutfitScore(score);
    
    // Generate feedback based on score
    if (score >= 90) {
      setOutfitFeedback("This outfit is exceptionally well-coordinated with perfect style harmony and seasonal appropriateness.");
    } else if (score >= 70) {
      setOutfitFeedback("This is a strong outfit with good style coherence. The pieces work well together for your selected occasions.");
    } else if (score >= 50) {
      setOutfitFeedback("This outfit works but could be improved. Consider adding complementary pieces or refining your style selections.");
    } else {
      setOutfitFeedback("This outfit needs more work. Try adding more items and ensuring they match your selected style and occasions.");
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = !selectedCategory || selectedCategory === 'All' || product.category === selectedCategory.toLowerCase();
    const matchesBrand = !selectedBrand || selectedBrand === 'All' || product.brand === selectedBrand;
    const matchesColor = !selectedColor || selectedColor === 'All' || 
                         product.variants.some(v => v.attributes.color?.toLowerCase() === selectedColor.toLowerCase());
    
    return matchesSearch && matchesCategory && matchesBrand && matchesColor;
  });

  const handleSave = () => {
    if (!name.trim() || selectedProducts.size === 0) {
      return;
    }

    const outfit: WardrobeOutfit = {
      id: initialOutfit?.id || `outfit-${Date.now()}`,
      name: name.trim(),
      description: description.trim(),
      products: products.filter(p => selectedProducts.has(p.id)),
      occasion: Array.from(selectedOccasions),
      season: Array.from(selectedSeasons),
      style: Array.from(selectedStyles),
      createdAt: initialOutfit?.createdAt || new Date().toISOString(),
      timesWorn: initialOutfit?.timesWorn || 0
    };

    onSave(outfit);
  };

  const handleProductSelect = (productId: string) => {
    const newSelected = new Set(selectedProducts);
    if (newSelected.has(productId)) {
      newSelected.delete(productId);
    } else {
      newSelected.add(productId);
    }
    setSelectedProducts(newSelected);

    // If this is the first product, use its image as cover
    if (newSelected.size === 1 && !coverImage) {
      const product = products.find(p => p.id === productId);
      if (product) {
        setCoverImage(product.images[0]);
      }
    }
  };

  const handleNextStep = () => {
    if (currentStep === 'select' && selectedProducts.size > 0) {
      setCurrentStep('details');
    } else if (currentStep === 'details' && name.trim()) {
      setCurrentStep('preview');
    } else if (currentStep === 'preview') {
      handleSave();
    }
  };

  const handlePreviousStep = () => {
    if (currentStep === 'details') {
      setCurrentStep('select');
    } else if (currentStep === 'preview') {
      setCurrentStep('details');
    }
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-6">
      <div className="flex items-center">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
          currentStep === 'select' 
            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20' 
            : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20'
        }`}>
          1
        </div>
        <div className={`w-16 h-1 ${
          currentStep === 'select' ? 'bg-gray-700' : 'bg-gradient-to-r from-blue-500 to-purple-500'
        } transition-all duration-300`} />
        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
          currentStep === 'details' || currentStep === 'preview' 
            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20' 
            : 'bg-gray-700 text-gray-400'
        }`}>
          2
        </div>
        <div className={`w-16 h-1 ${
          currentStep === 'preview' ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gray-700'
        } transition-all duration-300`} />
        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
          currentStep === 'preview' 
            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20' 
            : 'bg-gray-700 text-gray-400'
        }`}>
          3
        </div>
      </div>
    </div>
  );

  const renderSelectStep = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white">Step 1: Select Items</h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-lg transition-colors ${showFilters ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
          >
            <Filter className="h-5 w-5" />
          </button>
          <button
            onClick={() => setView('grid')}
            className={`p-2 rounded-lg transition-colors ${view === 'grid' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
          >
            <Grid className="h-5 w-5" />
          </button>
          <button
            onClick={() => setView('list')}
            className={`p-2 rounded-lg transition-colors ${view === 'list' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
          >
            <List className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="relative">
        <input
          type="text"
          placeholder="Search your wardrobe..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-gray-800/50 text-white rounded-full pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg transition-all duration-300 focus:shadow-blue-500/20"
        />
        <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
      </div>

      {showFilters && (
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 space-y-4 shadow-inner">
          <div>
            <h4 className="text-white font-medium mb-3">Categories</h4>
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category === 'All' ? null : category)}
                  className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                    (category === 'All' && !selectedCategory) || selectedCategory === category
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-3">Brands</h4>
            <div className="flex flex-wrap gap-2">
              {brands.map(brand => (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand === 'All' ? null : brand)}
                  className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                    (brand === 'All' && !selectedBrand) || selectedBrand === brand
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-3">Colors</h4>
            <div className="flex flex-wrap gap-2">
              {colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color === 'All' ? null : color)}
                  className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                    (color === 'All' && !selectedColor) || selectedColor === color
                      ? color === 'All' 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20'
                        : 'shadow-md'
                      : ''
                  }`}
                  style={color !== 'All' ? {
                    backgroundColor: color === selectedColor ? '#ff3998' : color, 
                    color: ['White', 'Yellow'].includes(color) ? '#000' : '#fff',
                    boxShadow: color === selectedColor ? `0 4px 6px -1px rgba(${color === 'Black' ? '0,0,0' : '255,57,152'}, 0.2)` : 'none'
                  } : {}}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 shadow-inner">
        <h4 className="text-white font-medium mb-4 flex items-center">
          <Shirt className="h-5 w-5 text-blue-500 mr-2" />
          Selected Items ({selectedProducts.size})
        </h4>
        {selectedProducts.size === 0 ? (
          <div className="text-center py-8">
            <Shirt className="h-12 w-12 text-gray-500 mx-auto mb-3" />
            <p className="text-gray-400 font-medium">No items selected yet</p>
            <p className="text-gray-500 text-sm mt-1">Select items from your wardrobe below</p>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-3">
            {Array.from(selectedProducts).map(productId => {
              const product = products.find(p => p.id === productId);
              if (!product) return null;
              
              return (
                <div key={product.id} className="relative group">
                  <div className="aspect-square rounded-lg overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <button
                    onClick={() => handleProductSelect(product.id)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg transform transition-transform duration-300 hover:scale-110 opacity-0 group-hover:opacity-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className={view === 'grid' ? 'grid grid-cols-3 gap-4' : 'space-y-4'}>
        {filteredProducts.map(product => (
          <div
            key={product.id}
            onClick={() => handleProductSelect(product.id)}
            className={`${
              view === 'list' ? 'flex' : ''
            } bg-gray-800/50 backdrop-blur-lg rounded-xl overflow-hidden cursor-pointer group hover:bg-gray-700/50 transition-all duration-300 ${
              selectedProducts.has(product.id) 
                ? 'ring-2 ring-blue-500 shadow-lg shadow-blue-500/20' 
                : 'hover:shadow-lg hover:shadow-blue-500/10'
            }`}
          >
            <div className={`relative ${view === 'list' ? 'w-24 h-24' : 'aspect-square'} overflow-hidden`}>
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {selectedProducts.has(product.id) && (
                <div className="absolute inset-0 bg-blue-500/20 backdrop-blur-sm flex items-center justify-center">
                  <div className="bg-blue-500 rounded-full p-1 shadow-lg">
                    <Check className="h-5 w-5 text-white" />
                  </div>
                </div>
              )}
            </div>

            <div className={`p-3 ${view === 'list' ? 'flex-1' : ''}`}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center">
                  <Crown className="h-4 w-4 text-blue-500 mr-1" />
                  <span className="text-white text-sm font-medium">{product.brand}</span>
                </div>
                <span className="text-blue-500 text-sm font-medium">${product.price.toLocaleString()}</span>
              </div>

              <h3 className="text-white text-sm font-medium mb-1 truncate">{product.name}</h3>
              
              {view === 'list' && (
                <p className="text-gray-400 text-xs line-clamp-2">{product.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* AI Suggestions */}
      {aiSuggestions.length > 0 && (
        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-6 shadow-lg">
          <div className="flex items-center mb-4">
            <Sparkles className="h-5 w-5 text-blue-500 mr-2" />
            <h4 className="text-white font-medium">AI Suggestions</h4>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {aiSuggestions.map(product => (
              <div
                key={product.id}
                onClick={() => handleProductSelect(product.id)}
                className={`bg-gray-800/50 backdrop-blur-lg rounded-lg overflow-hidden cursor-pointer hover:bg-gray-700/50 transition-all duration-300 transform hover:scale-[1.02] ${
                  selectedProducts.has(product.id) ? 'ring-2 ring-blue-500 shadow-lg shadow-blue-500/20' : ''
                }`}
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {selectedProducts.has(product.id) && (
                    <div className="absolute inset-0 bg-blue-500/20 backdrop-blur-sm flex items-center justify-center">
                      <div className="bg-blue-500 rounded-full p-1 shadow-lg">
                        <Check className="h-4 w-4 text-white" />
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <div className="text-white text-xs font-medium truncate">{product.name}</div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">{product.brand}</span>
                    <span className="text-blue-500">${product.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderDetailsStep = () => (
    <div className="space-y-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-white mb-4">Step 2: Outfit Details</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-2">Outfit Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-800/50 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg transition-all duration-300 focus:shadow-blue-500/20"
              placeholder="Enter outfit name"
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-800/50 text-white rounded-lg px-4 py-3 h-24 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg transition-all duration-300 focus:shadow-blue-500/20 resize-none"
              placeholder="Describe your outfit"
            />
          </div>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 shadow-inner">
        <h3 className="text-white font-medium mb-4 flex items-center">
          <Tag className="h-5 w-5 text-blue-500 mr-2" />
          Style Tags
        </h3>
        <div className="flex flex-wrap gap-2">
          {styles.map(style => (
            <button
              key={style}
              onClick={() => {
                const newStyles = new Set(selectedStyles);
                if (newStyles.has(style)) {
                  newStyles.delete(style);
                } else {
                  newStyles.add(style);
                }
                setSelectedStyles(newStyles);
              }}
              className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                selectedStyles.has(style)
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 shadow-inner">
        <h3 className="text-white font-medium mb-4 flex items-center">
          <Calendar className="h-5 w-5 text-blue-500 mr-2" />
          Occasions
        </h3>
        <div className="flex flex-wrap gap-2">
          {occasions.map(occasion => (
            <button
              key={occasion}
              onClick={() => {
                const newOccasions = new Set(selectedOccasions);
                if (newOccasions.has(occasion)) {
                  newOccasions.delete(occasion);
                } else {
                  newOccasions.add(occasion);
                }
                setSelectedOccasions(newOccasions);
              }}
              className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                selectedOccasions.has(occasion)
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {occasion}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 shadow-inner">
        <h3 className="text-white font-medium mb-4 flex items-center">
          <Sun className="h-5 w-5 text-blue-500 mr-2" />
          Seasons
        </h3>
        <div className="flex flex-wrap gap-2">
          {seasons.map(season => (
            <button
              key={season}
              onClick={() => {
                const newSeasons = new Set(selectedSeasons);
                if (newSeasons.has(season)) {
                  newSeasons.delete(season);
                } else {
                  newSeasons.add(season);
                }
                setSelectedSeasons(newSeasons);
              }}
              className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                selectedSeasons.has(season)
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md shadow-blue-500/20' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {season}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 shadow-inner">
        <h3 className="text-white font-medium mb-4 flex items-center">
          <Shirt className="h-5 w-5 text-blue-500 mr-2" />
          Selected Items
        </h3>
        <div className="grid grid-cols-4 gap-3">
          {Array.from(selectedProducts).map(productId => {
            const product = products.find(p => p.id === productId);
            if (!product) return null;
            
            return (
              <div key={product.id} className="relative group">
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <button
                  onClick={() => handleProductSelect(product.id)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg transform transition-transform duration-300 hover:scale-110 opacity-0 group-hover:opacity-100"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="mt-2 text-xs text-center">
                  <div className="text-white font-medium truncate">{product.name}</div>
                  <div className="text-gray-400 truncate">{product.brand}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderPreviewStep = () => (
    <div className="space-y-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-white mb-4">Step 3: Preview Your Outfit</h3>
        
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-white text-lg font-medium">{name}</h4>
            <div className="flex space-x-2">
              {Array.from(selectedSeasons).slice(0, 2).map(season => (
                <span key={season} className="bg-blue-500/20 text-blue-500 px-3 py-1 rounded-full text-xs">
                  {season}
                </span>
              ))}
            </div>
          </div>
          
          {description && (
            <p className="text-gray-300 mb-4">{description}</p>
          )}
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <h5 className="text-gray-400 text-sm mb-2">Style</h5>
              <div className="flex flex-wrap gap-1">
                {Array.from(selectedStyles).map(style => (
                  <span key={style} className="bg-blue-500/20 text-blue-500 px-2 py-0.5 rounded-full text-xs">
                    {style}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h5 className="text-gray-400 text-sm mb-2">Occasions</h5>
              <div className="flex flex-wrap gap-1">
                {Array.from(selectedOccasions).map(occasion => (
                  <span key={occasion} className="bg-purple-500/20 text-purple-500 px-2 py-0.5 rounded-full text-xs">
                    {occasion}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <h5 className="text-white font-medium mb-3">Items</h5>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Array.from(selectedProducts).map(productId => {
              const product = products.find(p => p.id === productId);
              if (!product) return null;
              
              return (
                <div key={product.id} className="bg-gray-700/50 rounded-lg overflow-hidden shadow-md transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                  <div className="aspect-square">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <div className="text-white text-xs font-medium truncate">{product.name}</div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">{product.brand}</span>
                      <span className="text-blue-500">${product.price}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-6 shadow-lg">
        <div className="flex items-center mb-3">
          <Sparkles className="h-5 w-5 text-blue-500 mr-2" />
          <h4 className="text-white font-medium">AI Style Analysis</h4>
        </div>
        <p className="text-gray-300 mb-3">
          {outfitFeedback}
        </p>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-green-500">
            <Check className="h-4 w-4 mr-1" />
            <span>Style Compatibility: {outfitScore}%</span>
          </div>
          <div className="flex items-center text-blue-500">
            <Calendar className="h-4 w-4 mr-1" />
            <span>Season Appropriate: {selectedSeasons.size > 0 ? '100%' : '0%'}</span>
          </div>
        </div>
        
        <div className="mt-4 h-2 bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000"
            style={{ width: `${outfitScore}%` }}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/20">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <button
                onClick={currentStep === 'select' ? onClose : handlePreviousStep}
                className="mr-4 text-gray-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="h-6 w-6" />
              </button>
              <h2 className="text-xl font-bold text-white">
                {initialOutfit ? 'Edit Outfit' : 'Create New Outfit'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {renderStepIndicator()}

          <div className="max-h-[60vh] overflow-y-auto pr-2 scrollbar-hide">
            {currentStep === 'select' && renderSelectStep()}
            {currentStep === 'details' && renderDetailsStep()}
            {currentStep === 'preview' && renderPreviewStep()}
          </div>

          <div className="flex justify-between mt-6">
            <button
              onClick={currentStep === 'select' ? onClose : handlePreviousStep}
              className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
            >
              {currentStep === 'select' ? 'Cancel' : 'Back'}
            </button>
            <button
              onClick={handleNextStep}
              disabled={(currentStep === 'select' && selectedProducts.size === 0) || 
                       (currentStep === 'details' && !name.trim())}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-lg shadow-blue-500/20 transform hover:scale-105 disabled:transform-none"
            >
              {currentStep === 'preview' ? (
                <>
                  <Save className="h-5 w-5 mr-2" />
                  Save Outfit
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="h-5 w-5 ml-2" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutfitCreator;