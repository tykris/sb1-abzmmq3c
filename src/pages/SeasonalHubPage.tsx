import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Users,
  Sparkles,
  Heart,
  Plane,
  Gift,
  ChevronRight,
  Filter,
  ShoppingBag,
  UserPlus,
  X,
  Check
} from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { CartSidebar } from '../components/CartSidebar';
import { supabase } from '../lib/supabase';

interface SeasonalCollection {
  id: string;
  name: string;
  slug: string;
  description: string;
  theme_color: string;
  icon: string;
  image_url: string;
}

interface SeasonalProduct {
  id: string;
  collection_id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  tags: string[];
  stock_quantity: number;
}

interface Personalization {
  who_filter: string;
  date_filter: string;
  vibe_filter: string;
  budget_min: number;
  budget_max: number;
}

const SeasonalHubPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [collections, setCollections] = useState<SeasonalCollection[]>([]);
  const [selectedCollection, setSelectedCollection] = useState<SeasonalCollection | null>(null);
  const [products, setProducts] = useState<SeasonalProduct[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<SeasonalProduct[]>([]);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [sessionCode, setSessionCode] = useState<string>('');
  const { addToCart, isCartOpen, setIsCartOpen, cartItems } = useCart();

  const [personalization, setPersonalization] = useState<Personalization>({
    who_filter: '',
    date_filter: '',
    vibe_filter: '',
    budget_min: 0,
    budget_max: 10000
  });

  const whoOptions = [
    { value: 'myself', label: 'Myself', icon: Heart },
    { value: 'partner', label: 'Partner', icon: Heart },
    { value: 'family', label: 'Family', icon: Users },
    { value: 'friend', label: 'Friend', icon: Heart }
  ];

  const dateOptions = [
    { value: 'asap', label: 'ASAP', icon: Sparkles },
    { value: 'next_week', label: 'Next Week', icon: Calendar },
    { value: 'next_month', label: 'Next Month', icon: Calendar },
    { value: 'later', label: 'Later', icon: Calendar }
  ];

  const vibeOptions = [
    { value: 'luxury', label: 'Luxury', icon: Sparkles },
    { value: 'casual', label: 'Casual', icon: Heart },
    { value: 'trendy', label: 'Trendy', icon: Sparkles },
    { value: 'classic', label: 'Classic', icon: Heart }
  ];

  const budgetRanges = [
    { min: 0, max: 100, label: 'Under $100' },
    { min: 100, max: 500, label: '$100 - $500' },
    { min: 500, max: 1000, label: '$500 - $1,000' },
    { min: 1000, max: 5000, label: '$1,000 - $5,000' },
    { min: 5000, max: 10000, label: '$5,000+' }
  ];

  useEffect(() => {
    loadCollections();
  }, []);

  useEffect(() => {
    if (selectedCollection) {
      loadProducts(selectedCollection.id);
    }
  }, [selectedCollection]);

  useEffect(() => {
    applyFilters();
  }, [products, personalization]);

  const loadCollections = async () => {
    const { data, error } = await supabase
      .from('seasonal_collections')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (data && !error) {
      setCollections(data);
    }
  };

  const loadProducts = async (collectionId: string) => {
    const { data, error } = await supabase
      .from('seasonal_products')
      .select('*')
      .eq('collection_id', collectionId)
      .order('created_at', { ascending: false });

    if (data && !error) {
      setProducts(data);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];

    if (personalization.budget_min > 0 || personalization.budget_max < 10000) {
      filtered = filtered.filter(
        p => p.price >= personalization.budget_min && p.price <= personalization.budget_max
      );
    }

    if (personalization.vibe_filter) {
      filtered = filtered.filter(p =>
        p.tags.some(tag => tag.toLowerCase().includes(personalization.vibe_filter.toLowerCase()))
      );
    }

    setFilteredProducts(filtered);
  };

  const savePersonalization = async () => {
    if (!selectedCollection) return;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    await supabase
      .from('seasonal_personalization')
      .upsert({
        user_id: user.id,
        collection_id: selectedCollection.id,
        ...personalization
      });
  };

  const createCoShoppingSession = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user || !selectedCollection) return;

    const code = Math.floor(100000 + Math.random() * 900000).toString();

    const { data, error } = await supabase
      .from('seasonal_co_shopping_sessions')
      .insert({
        collection_id: selectedCollection.id,
        host_user_id: user.id,
        session_code: code,
        is_active: true
      })
      .select()
      .single();

    if (data && !error) {
      setSessionCode(code);
      setShowInviteModal(true);
    }
  };

  const handlePersonalizationComplete = () => {
    savePersonalization();
    setStep(4);
  };

  const getIconComponent = (iconName: string) => {
    const icons: { [key: string]: any } = {
      Sparkles,
      Plane,
      Gift,
      Heart,
      Calendar,
      Users
    };
    return icons[iconName] || Sparkles;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-black pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Seasonal Hub
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Shop curated collections for every moment
              </p>
            </div>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full hover:shadow-lg tesla-transition"
            >
              <ShoppingBag size={20} />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </button>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-2 mt-4">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex-1">
                <div
                  className={`h-1 rounded-full tesla-transition ${
                    s <= step
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500'
                      : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {/* Step 1: Choose Collection */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Choose Your Season
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Select a themed collection to start shopping
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {collections.map((collection) => {
                  const IconComponent = getIconComponent(collection.icon);
                  return (
                    <motion.button
                      key={collection.id}
                      onClick={() => {
                        setSelectedCollection(collection);
                        setStep(2);
                      }}
                      className="relative overflow-hidden rounded-2xl group cursor-pointer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div
                        className="absolute inset-0 bg-gradient-to-br opacity-90"
                        style={{
                          backgroundImage: `linear-gradient(135deg, ${collection.theme_color}40, ${collection.theme_color}80)`
                        }}
                      />
                      <div className="relative p-8 text-left">
                        <IconComponent
                          size={48}
                          className="text-white mb-4"
                          style={{ color: collection.theme_color }}
                        />
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                          {collection.name}
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                          {collection.description}
                        </p>
                        <div className="flex items-center text-sm font-medium text-gray-900 dark:text-white">
                          Explore Collection
                          <ChevronRight size={16} className="ml-1" />
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Step 2: Who */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Who are you shopping for?
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Help us personalize your experience
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {whoOptions.map((option) => {
                  const Icon = option.icon;
                  const isSelected = personalization.who_filter === option.value;
                  return (
                    <motion.button
                      key={option.value}
                      onClick={() => {
                        setPersonalization({ ...personalization, who_filter: option.value });
                        setStep(3);
                      }}
                      className={`relative p-6 rounded-2xl border-2 tesla-transition ${
                        isSelected
                          ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-pink-300'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon
                        size={32}
                        className={`mx-auto mb-3 ${
                          isSelected ? 'text-pink-500' : 'text-gray-400'
                        }`}
                      />
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {option.label}
                      </div>
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center">
                          <Check size={14} className="text-white" />
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Step 3: When & Vibe */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Date Options */}
              <div>
                <div className="text-center mb-6">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    When do you need it?
                  </h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                  {dateOptions.map((option) => {
                    const Icon = option.icon;
                    const isSelected = personalization.date_filter === option.value;
                    return (
                      <motion.button
                        key={option.value}
                        onClick={() =>
                          setPersonalization({ ...personalization, date_filter: option.value })
                        }
                        className={`relative p-6 rounded-2xl border-2 tesla-transition ${
                          isSelected
                            ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icon
                          size={32}
                          className={`mx-auto mb-3 ${
                            isSelected ? 'text-purple-500' : 'text-gray-400'
                          }`}
                        />
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {option.label}
                        </div>
                        {isSelected && (
                          <div className="absolute top-2 right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                            <Check size={14} className="text-white" />
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Vibe Options */}
              <div>
                <div className="text-center mb-6">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    What's your vibe?
                  </h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                  {vibeOptions.map((option) => {
                    const Icon = option.icon;
                    const isSelected = personalization.vibe_filter === option.value;
                    return (
                      <motion.button
                        key={option.value}
                        onClick={() =>
                          setPersonalization({ ...personalization, vibe_filter: option.value })
                        }
                        className={`relative p-6 rounded-2xl border-2 tesla-transition ${
                          isSelected
                            ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-pink-300'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icon
                          size={32}
                          className={`mx-auto mb-3 ${
                            isSelected ? 'text-pink-500' : 'text-gray-400'
                          }`}
                        />
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {option.label}
                        </div>
                        {isSelected && (
                          <div className="absolute top-2 right-2 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center">
                            <Check size={14} className="text-white" />
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Budget Filter */}
              <div>
                <div className="text-center mb-6">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    What's your budget?
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
                  {budgetRanges.map((range) => {
                    const isSelected =
                      personalization.budget_min === range.min &&
                      personalization.budget_max === range.max;
                    return (
                      <motion.button
                        key={range.label}
                        onClick={() =>
                          setPersonalization({
                            ...personalization,
                            budget_min: range.min,
                            budget_max: range.max
                          })
                        }
                        className={`relative p-6 rounded-2xl border-2 tesla-transition ${
                          isSelected
                            ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Filter
                          size={24}
                          className={`mx-auto mb-3 ${
                            isSelected ? 'text-purple-500' : 'text-gray-400'
                          }`}
                        />
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {range.label}
                        </div>
                        {isSelected && (
                          <div className="absolute top-2 right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                            <Check size={14} className="text-white" />
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-center mt-8">
                <motion.button
                  onClick={handlePersonalizationComplete}
                  className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-medium hover:shadow-lg tesla-transition"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Show Me Products
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Products */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Action Bar */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedCollection?.name}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {filteredProducts.length} products match your preferences
                  </p>
                </div>
                <motion.button
                  onClick={createCoShoppingSession}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-medium hover:shadow-lg tesla-transition"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <UserPlus size={18} />
                  Invite Clique
                </motion.button>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl tesla-transition"
                    whileHover={{ y: -4 }}
                  >
                    <div className="aspect-square bg-gray-100 dark:bg-gray-700">
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ShoppingBag size={48} className="text-gray-400" />
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">
                          ${product.price.toFixed(2)}
                        </span>
                        <motion.button
                          onClick={() => addToCart(product as any)}
                          className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full text-sm font-medium hover:shadow-lg tesla-transition"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Add to Cart
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-16">
                  <ShoppingBag size={64} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    No products found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Try adjusting your filters to see more products
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Invite Modal */}
      <AnimatePresence>
        {showInviteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowInviteModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-3xl p-8 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Co-Shopping Session
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Share this code with your clique
                  </p>
                </div>
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full tesla-transition"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl p-8 text-center mb-6">
                <div className="text-6xl font-bold text-white tracking-wider mb-2">
                  {sessionCode}
                </div>
                <div className="text-white/80 text-sm">Session Code</div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(sessionCode);
                  }}
                  className="w-full px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-full font-medium hover:bg-gray-200 dark:hover:bg-gray-600 tesla-transition"
                >
                  Copy Code
                </button>
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-medium hover:shadow-lg tesla-transition"
                >
                  Start Shopping
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Sidebar */}
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default SeasonalHubPage;
