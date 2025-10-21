import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Star, Plus, X, Crown, Shield } from 'lucide-react';
import { TasteQuiz } from './TasteQuiz';
import { FacePinRegistration } from './FacePinRegistration';
import { useAppContext } from '../context/AppContext';
import { QuizResult } from '../types/taste';

interface OnboardingFlowProps {
  onComplete: () => void;
}

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showTasteQuiz, setShowTasteQuiz] = useState(false);
  const [newBrandInput, setNewBrandInput] = useState('');
  const [newSizeInput, setNewSizeInput] = useState('');
  const [newGenreInput, setNewGenreInput] = useState('');
  const [newDestinationInput, setNewDestinationInput] = useState('');
  
  const [productTags, setProductTags] = useState({
    brands: [] as string[],
    sizes: [] as string[],
    musicGenres: [] as string[],
    destinations: [] as string[]
  });

  const { completeOnboarding, completeTasteQuiz } = useAppContext();

  const popularBrands = [
    'Prada', 'Nike', 'Jacquemus', 'Zara', 'H&M', 'Uniqlo', 'COS', 'Arket', 
    'Bottega Veneta', 'The Row', 'Ganni', 'Staud', 'Reformation', 'Everlane', 
    'Acne Studios', 'Lemaire', 'Toteme', 'Khaite', 'Nanushka', 'Sandro',
    'Maje', 'Isabel Marant', 'Golden Goose', 'Common Projects', 'Veja',
    'New Balance', 'Adidas', 'Converse', 'Dr. Martens', 'Birkenstock'
  ];

  const popularSizes = [
    'XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL',
    '6', '7', '8', '9', '10', '11', '12',
    '24', '26', '28', '30', '32', '34', '36', '38', '40'
  ];

  const popularGenres = [
    'Pop', 'Hip-Hop', 'R&B', 'Rock', 'Electronic', 'Indie', 'Jazz', 'Classical',
    'Country', 'Folk', 'Reggae', 'Blues', 'Funk', 'Soul', 'Disco', 'House',
    'Techno', 'Ambient', 'Alternative', 'Punk', 'Metal', 'Reggaeton', 'Afrobeat',
    'K-Pop', 'Latin', 'World', 'Experimental', 'Lo-fi'
  ];

  const popularDestinations = [
    'Tokyo', 'Paris', 'Bali', 'New York', 'London', 'Milan', 'Barcelona', 'Amsterdam',
    'Copenhagen', 'Stockholm', 'Berlin', 'Rome', 'Athens', 'Istanbul', 'Marrakech',
    'Cape Town', 'Lagos', 'Nairobi', 'Mumbai', 'Bangkok', 'Seoul', 'Sydney',
    'Melbourne', 'Rio de Janeiro', 'Buenos Aires', 'Mexico City', 'Los Angeles',
    'San Francisco', 'Miami', 'Montreal'
  ];

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const handleAddBrand = () => {
    if (newBrandInput.trim() && !productTags.brands.includes(newBrandInput.trim())) {
      setProductTags(prev => ({
        ...prev,
        brands: [...prev.brands, newBrandInput.trim()]
      }));
      setNewBrandInput('');
    }
  };

  const handleRemoveBrand = (brand: string) => {
    setProductTags(prev => ({
      ...prev,
      brands: prev.brands.filter(b => b !== brand)
    }));
  };

  const handleSelectBrand = (brand: string) => {
    if (!productTags.brands.includes(brand)) {
      setProductTags(prev => ({
        ...prev,
        brands: [...prev.brands, brand]
      }));
    }
  };

  const handleAddSize = () => {
    if (newSizeInput.trim() && !productTags.sizes.includes(newSizeInput.trim())) {
      setProductTags(prev => ({
        ...prev,
        sizes: [...prev.sizes, newSizeInput.trim()]
      }));
      setNewSizeInput('');
    }
  };

  const handleRemoveSize = (size: string) => {
    setProductTags(prev => ({
      ...prev,
      sizes: prev.sizes.filter(s => s !== size)
    }));
  };

  const handleSelectSize = (size: string) => {
    if (!productTags.sizes.includes(size)) {
      setProductTags(prev => ({
        ...prev,
        sizes: [...prev.sizes, size]
      }));
    }
  };

  const handleAddGenre = () => {
    if (newGenreInput.trim() && !productTags.musicGenres.includes(newGenreInput.trim())) {
      setProductTags(prev => ({
        ...prev,
        musicGenres: [...prev.musicGenres, newGenreInput.trim()]
      }));
      setNewGenreInput('');
    }
  };

  const handleRemoveGenre = (genre: string) => {
    setProductTags(prev => ({
      ...prev,
      musicGenres: prev.musicGenres.filter(g => g !== genre)
    }));
  };

  const handleSelectGenre = (genre: string) => {
    if (!productTags.musicGenres.includes(genre)) {
      setProductTags(prev => ({
        ...prev,
        musicGenres: [...prev.musicGenres, genre]
      }));
    }
  };

  const handleAddDestination = () => {
    if (newDestinationInput.trim() && !productTags.destinations.includes(newDestinationInput.trim())) {
      setProductTags(prev => ({
        ...prev,
        destinations: [...prev.destinations, newDestinationInput.trim()]
      }));
      setNewDestinationInput('');
    }
  };

  const handleRemoveDestination = (destination: string) => {
    setProductTags(prev => ({
      ...prev,
      destinations: prev.destinations.filter(d => d !== destination)
    }));
  };

  const handleSelectDestination = (destination: string) => {
    if (!productTags.destinations.includes(destination)) {
      setProductTags(prev => ({
        ...prev,
        destinations: [...prev.destinations, destination]
      }));
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowTasteQuiz(true);
    }
  };

  const handleFacePinSetupComplete = () => {
    setCurrentStep(currentStep + 1);
  };

  const handleSkipFacePin = () => {
    setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleTasteQuizComplete = (result: QuizResult) => {
    completeTasteQuiz(result);
    completeOnboarding();
    onComplete();
  };

  const handleSkipTasteQuiz = () => {
    completeOnboarding();
    onComplete();
  };

  if (showTasteQuiz) {
    return (
      <TasteQuiz
        onComplete={handleTasteQuizComplete}
        onSkip={handleSkipTasteQuiz}
        isOnboarding={true}
      />
    );
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-12 fade-in-up">
            <div className="text-center">
              <h2 className="text-5xl font-light text-gray-900 mb-6 tracking-tight">
                Welcome to <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent font-medium">FinePOSEY</span>
              </h2>
              <p className="text-2xl text-gray-600 font-light leading-relaxed">
                Your journey into cultural taste discovery begins here
              </p>
            </div>
            
            <div className="bg-white rounded-3xl p-12 border border-gray-100 shadow-lg hover-lift">
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg gentle-pulse">
                  <Sparkles className="w-9 h-9 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-medium text-gray-900 tracking-tight">Build Your Taste Graph</h3>
                  <p className="text-lg text-gray-600 font-light">AI-powered cultural intelligence</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-medium text-gray-900 mb-3">Discover</h4>
                  <p className="text-gray-600 font-light leading-relaxed">Find content perfectly aligned with your taste</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Crown className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-medium text-gray-900 mb-3">Curate</h4>
                  <p className="text-gray-600 font-light leading-relaxed">Build style decks and share your aesthetic</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-medium text-gray-900 mb-3">Earn</h4>
                  <p className="text-gray-600 font-light leading-relaxed">Get rewarded for your cultural contributions</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-12 fade-in-up">
            <div className="text-center">
              <h2 className="text-4xl font-light text-gray-900 mb-6 tracking-tight">
                Tell us what you'd wear, eat, experience, or recommend
              </h2>
              <p className="text-xl text-gray-600 font-light leading-relaxed">
                Help us understand your specific preferences
              </p>
              <p className="text-gray-500 mt-4 font-light text-lg">
                The more specific you are, the better our AI can connect you with relevant products, experiences, and content.
              </p>
            </div>

            {/* Favorite Brands */}
            <div className="space-y-6">
              <label className="block text-2xl font-medium text-gray-900 tracking-tight">Favorite Brands</label>
              
              {/* Selected Brands */}
              {productTags.brands.length > 0 && (
                <div className="flex flex-wrap gap-3 mb-6">
                  {productTags.brands.map((brand) => (
                    <span
                      key={brand}
                      className="inline-flex items-center space-x-3 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-900 px-5 py-3 rounded-2xl font-medium border border-purple-200 shadow-soft tesla-transition hover-scale"
                    >
                      <span className="text-base">{brand}</span>
                      <button
                        onClick={() => handleRemoveBrand(brand)}
                        className="hover:text-purple-900 tesla-transition hover-scale p-1 rounded-full hover:bg-purple-200/50"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Custom Brand Input */}
              <div className="flex space-x-4 mb-8">
                <input
                  type="text"
                  value={newBrandInput}
                  onChange={(e) => setNewBrandInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddBrand()}
                  placeholder="Add a custom brand..."
                  className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 tesla-transition bg-white shadow-soft text-lg"
                />
                <button
                  onClick={handleAddBrand}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-2xl hover:from-purple-700 hover:to-blue-700 tesla-transition font-medium shadow-lg hover:shadow-xl hover-scale flex items-center space-x-3 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 hover:opacity-100 tesla-transition"></div>
                  <Plus className="w-4 h-4" />
                  <span className="text-lg">Add</span>
                </button>
              </div>

              {/* Popular Brands */}
              <div>
                <p className="text-lg text-gray-600 mb-6 font-light">Or choose from popular brands:</p>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {popularBrands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => handleSelectBrand(brand)}
                      disabled={productTags.brands.includes(brand)}
                      className={`px-6 py-4 rounded-2xl font-medium tesla-transition shadow-soft hover-scale touch-target ${
                        productTags.brands.includes(brand)
                          ? 'bg-gradient-to-r from-purple-100 to-blue-100 text-purple-800 border-2 border-purple-300 cursor-not-allowed opacity-75'
                          : 'bg-white border-2 border-gray-200 text-gray-800 hover:border-purple-300 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 hover:text-purple-800 hover:shadow-medium'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sizes */}
            <div className="space-y-6">
              <label className="block text-2xl font-medium text-gray-900 tracking-tight">Sizes</label>
              
              {/* Selected Sizes */}
              {productTags.sizes.length > 0 && (
                <div className="flex flex-wrap gap-3 mb-6">
                  {productTags.sizes.map((size) => (
                    <span
                      key={size}
                      className="inline-flex items-center space-x-3 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-900 px-5 py-3 rounded-2xl font-medium border border-blue-200 shadow-soft tesla-transition hover-scale"
                    >
                      <span className="text-base">{size}</span>
                      <button
                        onClick={() => handleRemoveSize(size)}
                        className="hover:text-blue-900 tesla-transition hover-scale p-1 rounded-full hover:bg-blue-200/50"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Custom Size Input */}
              <div className="flex space-x-4 mb-8">
                <input
                  type="text"
                  value={newSizeInput}
                  onChange={(e) => setNewSizeInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddSize()}
                  placeholder="Add a custom size..."
                  className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 tesla-transition bg-white shadow-soft text-lg"
                />
                <button
                  onClick={handleAddSize}
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-2xl hover:from-blue-700 hover:to-cyan-700 tesla-transition font-medium shadow-lg hover:shadow-xl hover-scale flex items-center space-x-3 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 hover:opacity-100 tesla-transition"></div>
                  <Plus className="w-4 h-4" />
                  <span className="text-lg">Add</span>
                </button>
              </div>

              {/* Popular Sizes */}
              <div>
                <p className="text-lg text-gray-600 mb-6 font-light">Or choose from common sizes:</p>
                <div className="grid grid-cols-4 md:grid-cols-6 xl:grid-cols-8 gap-4">
                  {popularSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => handleSelectSize(size)}
                      disabled={productTags.sizes.includes(size)}
                      className={`px-4 py-3 rounded-2xl font-medium tesla-transition shadow-soft hover-scale touch-target ${
                        productTags.sizes.includes(size)
                          ? 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 border-2 border-blue-300 cursor-not-allowed opacity-75'
                          : 'bg-white border-2 border-gray-200 text-gray-800 hover:border-blue-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 hover:text-blue-800 hover:shadow-medium'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Music Genres */}
            <div className="space-y-6">
              <label className="block text-2xl font-medium text-gray-900 tracking-tight">Music Genres</label>
              
              {/* Selected Genres */}
              {productTags.musicGenres.length > 0 && (
                <div className="flex flex-wrap gap-3 mb-6">
                  {productTags.musicGenres.map((genre) => (
                    <span
                      key={genre}
                      className="inline-flex items-center space-x-3 bg-gradient-to-r from-green-100 to-emerald-100 text-green-900 px-5 py-3 rounded-2xl font-medium border border-green-200 shadow-soft tesla-transition hover-scale"
                    >
                      <span className="text-base">{genre}</span>
                      <button
                        onClick={() => handleRemoveGenre(genre)}
                        className="hover:text-green-900 tesla-transition hover-scale p-1 rounded-full hover:bg-green-200/50"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Custom Genre Input */}
              <div className="flex space-x-4 mb-8">
                <input
                  type="text"
                  value={newGenreInput}
                  onChange={(e) => setNewGenreInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddGenre()}
                  placeholder="Add a custom genre..."
                  className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 tesla-transition bg-white shadow-soft text-lg"
                />
                <button
                  onClick={handleAddGenre}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-2xl hover:from-green-700 hover:to-emerald-700 tesla-transition font-medium shadow-lg hover:shadow-xl hover-scale flex items-center space-x-3 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 hover:opacity-100 tesla-transition"></div>
                  <Plus className="w-4 h-4" />
                  <span className="text-lg">Add</span>
                </button>
              </div>

              {/* Popular Genres */}
              <div>
                <p className="text-lg text-gray-600 mb-6 font-light">Or choose from popular genres:</p>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {popularGenres.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => handleSelectGenre(genre)}
                      disabled={productTags.musicGenres.includes(genre)}
                      className={`px-6 py-4 rounded-2xl font-medium tesla-transition shadow-soft hover-scale touch-target ${
                        productTags.musicGenres.includes(genre)
                          ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-2 border-green-300 cursor-not-allowed opacity-75'
                          : 'bg-white border-2 border-gray-200 text-gray-800 hover:border-green-300 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 hover:text-green-800 hover:shadow-medium'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Favorite Destinations */}
            <div className="space-y-6">
              <label className="block text-2xl font-medium text-gray-900 tracking-tight">Favorite Destinations</label>
              
              {/* Selected Destinations */}
              {productTags.destinations.length > 0 && (
                <div className="flex flex-wrap gap-3 mb-6">
                  {productTags.destinations.map((destination) => (
                    <span
                      key={destination}
                      className="inline-flex items-center space-x-3 bg-gradient-to-r from-orange-100 to-red-100 text-orange-900 px-5 py-3 rounded-2xl font-medium border border-orange-200 shadow-soft tesla-transition hover-scale"
                    >
                      <span className="text-base">{destination}</span>
                      <button
                        onClick={() => handleRemoveDestination(destination)}
                        className="hover:text-orange-900 tesla-transition hover-scale p-1 rounded-full hover:bg-orange-200/50"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Custom Destination Input */}
              <div className="flex space-x-4 mb-8">
                <input
                  type="text"
                  value={newDestinationInput}
                  onChange={(e) => setNewDestinationInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddDestination()}
                  placeholder="Add a custom destination..."
                  className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 tesla-transition bg-white shadow-soft text-lg"
                />
                <button
                  onClick={handleAddDestination}
                  className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-2xl hover:from-orange-700 hover:to-red-700 tesla-transition font-medium shadow-lg hover:shadow-xl hover-scale flex items-center space-x-3 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 hover:opacity-100 tesla-transition"></div>
                  <Plus className="w-4 h-4" />
                  <span className="text-lg">Add</span>
                </button>
              </div>

              {/* Popular Destinations */}
              <div>
                <p className="text-lg text-gray-600 mb-6 font-light">Or choose from popular destinations:</p>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {popularDestinations.map((destination) => (
                    <button
                      key={destination}
                      onClick={() => handleSelectDestination(destination)}
                      disabled={productTags.destinations.includes(destination)}
                      className={`px-6 py-4 rounded-2xl font-medium tesla-transition shadow-soft hover-scale touch-target ${
                        productTags.destinations.includes(destination)
                          ? 'bg-gradient-to-r from-orange-100 to-red-100 text-orange-800 border-2 border-orange-300 cursor-not-allowed opacity-75'
                          : 'bg-white border-2 border-gray-200 text-gray-800 hover:border-orange-300 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 hover:text-orange-800 hover:shadow-medium'
                      }`}
                    >
                      {destination}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-12 fade-in-up">
            <div className="text-center">
              <h2 className="text-4xl font-light text-gray-900 mb-6 tracking-tight">
                Protect Your Identity with <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent font-medium">Face Pin™</span>
              </h2>
              <p className="text-xl text-gray-600 font-light leading-relaxed">
                Secure your likeness and earn royalties when you appear in content
              </p>
            </div>

            <FacePinRegistration
              userId={user?.id || 'demo-user'}
              onComplete={handleFacePinSetupComplete}
              onSkip={handleSkipFacePin}
              isOptional={true}
            />
          </div>
        );

      case 4:
        return (
          <div className="space-y-12 fade-in-up">
            <div className="text-center">
              <h2 className="text-4xl font-light text-gray-900 mb-6 tracking-tight">
                Ready to discover your cultural universe?
              </h2>
              <p className="text-xl text-gray-600 font-light leading-relaxed">
                Complete our TASTE AI quiz to unlock personalized recommendations
              </p>
            </div>

            <div className="bg-white rounded-3xl p-12 border border-gray-100 shadow-lg hover-lift">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-tesla gentle-pulse">
                  <Sparkles className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-3xl font-medium text-gray-900 mb-6 tracking-tight">Your Taste Graph Awaits</h3>
                <p className="text-lg text-gray-600 font-light mb-8 leading-relaxed">
                  Our AI will analyze your preferences to create a unique cultural fingerprint
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">{productTags.brands.length}</div>
                    <div className="text-gray-600 font-light">Brands</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">{productTags.sizes.length}</div>
                    <div className="text-gray-600 font-light">Sizes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">{productTags.musicGenres.length}</div>
                    <div className="text-gray-600 font-light">Genres</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600">{productTags.destinations.length}</div>
                    <div className="text-gray-600 font-light">Destinations</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Ambient Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gray-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 gentle-pulse"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gray-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 gentle-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="w-full max-w-5xl relative z-10">
        {/* Progress Bar */}
        <div className="mb-16">
          <div className="flex justify-between text-lg text-gray-600 mb-4 font-light">
            <span>Step {currentStep} of {totalSteps}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 shadow-inner">
            <div 
              className="bg-gradient-to-r from-purple-500 to-blue-500 h-4 rounded-full tesla-transition shadow-lg relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent animate-gradient"></div>
            </div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-lg p-16 border border-gray-100 relative overflow-hidden">
          <div className="relative z-10">
            {renderStep()}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-16">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="flex items-center px-10 py-5 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed tesla-transition font-medium text-lg hover-scale"
          >
            <ChevronLeft className="w-6 h-6 mr-3" />
            Previous
          </button>

          <button
            onClick={handleNext}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-16 py-5 rounded-2xl hover:from-purple-700 hover:to-blue-700 tesla-transition font-medium shadow-tesla hover:shadow-xl hover-scale flex items-center space-x-4 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 tesla-transition"></div>
            <span className="relative z-10 text-lg">
              {currentStep === totalSteps ? 'Start TASTE Quiz' : 'Next'}
            </span>
            {currentStep === totalSteps ? (
              <Star className="w-6 h-6 relative z-10" />
            ) : (
              <ChevronRight className="w-6 h-6 relative z-10" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};