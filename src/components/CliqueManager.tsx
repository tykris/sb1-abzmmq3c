import React, { useState, useEffect } from 'react';
import { Users, Star, UserPlus, X, Check, Search, Filter, MessageCircle, Phone, Video, Heart, Crown, ChevronDown, ChevronUp, UserMinus, ArrowUpRight } from 'lucide-react';
import { User } from '../types';
import { useAppContext } from '../context/AppContext';
import { useHapticFeedback } from '../hooks/useHapticFeedback';

interface CliqueManagerProps {
  onClose?: () => void;
}

const CliqueManager: React.FC<CliqueManagerProps> = ({ onClose }) => {
  const { state } = useAppContext();
  const user = state.user;
  const { trigger } = useHapticFeedback();
  const [activeTab, setActiveTab] = useState<'clique' | 'cliquePlus'>('clique');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'name' | 'activity'>('recent');
  const [expandedUser, setExpandedUser] = useState<string | null>(null);
  const [pendingPromotions, setPendingPromotions] = useState<Set<string>>(new Set());
  const [pendingDemotions, setPendingDemotions] = useState<Set<string>>(new Set());
  const [pendingRemovals, setPendingRemovals] = useState<Set<string>>(new Set());
  const [showConfirmation, setShowConfirmation] = useState<{type: 'promote' | 'demote' | 'remove', userId: string} | null>(null);

  // Categories for filtering
  const categories = [
    { id: 'all', name: 'All' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'lifestyle', name: 'Lifestyle' },
    { id: 'travel', name: 'Travel' },
    { id: 'beauty', name: 'Beauty' },
    { id: 'food', name: 'Food & Dining' }
  ];

  // Filter connections based on search query and filters
  const filteredClique = (user.clique || []).filter(connection => {
    const matchesSearch = connection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         connection.username.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'activity') return b.streakDays - a.streakDays;
    return 0; // Default: recent
  });

  const filteredCliquePlus = (user.cliquePlus || []).filter(connection => {
    const matchesSearch = connection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         connection.username.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'activity') return b.streakDays - a.streakDays;
    return 0; // Default: recent
  });

  const handlePromoteToClique = (userId: string) => {
    setPendingPromotions(prev => {
      const newSet = new Set(prev);
      newSet.add(userId);
      return newSet;
    });
    setShowConfirmation({type: 'promote', userId});
    trigger('medium');
  };

  const handleDemoteFromClique = (userId: string) => {
    setPendingDemotions(prev => {
      const newSet = new Set(prev);
      newSet.add(userId);
      return newSet;
    });
    setShowConfirmation({type: 'demote', userId});
    trigger('medium');
  };

  const handleRemoveConnection = (userId: string) => {
    setPendingRemovals(prev => {
      const newSet = new Set(prev);
      newSet.add(userId);
      return newSet;
    });
    setShowConfirmation({type: 'remove', userId});
    trigger('medium');
  };

  const confirmAction = () => {
    if (!showConfirmation) return;
    
    // In a real app, these would call API endpoints
    if (showConfirmation.type === 'promote') {
      // Move from Clique+ to Clique
      console.log(`Promoted user ${showConfirmation.userId} to Clique`);
      trigger('success');
    } else if (showConfirmation.type === 'demote') {
      // Move from Clique to Clique+
      console.log(`Demoted user ${showConfirmation.userId} to Clique+`);
      trigger('medium');
    } else if (showConfirmation.type === 'remove') {
      // Remove connection entirely
      console.log(`Removed user ${showConfirmation.userId}`);
      trigger('medium');
    }
    
    setShowConfirmation(null);
  };

  const cancelAction = () => {
    if (!showConfirmation) return;
    
    if (showConfirmation.type === 'promote') {
      setPendingPromotions(prev => {
        const newSet = new Set(prev);
        newSet.delete(showConfirmation.userId);
        return newSet;
      });
    } else if (showConfirmation.type === 'demote') {
      setPendingDemotions(prev => {
        const newSet = new Set(prev);
        newSet.delete(showConfirmation.userId);
        return newSet;
      });
    } else if (showConfirmation.type === 'remove') {
      setPendingRemovals(prev => {
        const newSet = new Set(prev);
        newSet.delete(showConfirmation.userId);
        return newSet;
      });
    }
    
    setShowConfirmation(null);
    trigger('light');
  };

  return (
    <div className="bg-black/95 backdrop-blur-lg fixed inset-0 z-50 overflow-y-auto">
      <div className="max-w-4xl mx-auto p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Users className="h-7 w-7 text-blue-500 mr-3" />
            <h2 className="text-2xl font-bold text-white">Manage Connections</h2>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => {
              setActiveTab('clique');
              trigger('light');
            }}
            className={`px-6 py-3 rounded-full flex items-center ${
              activeTab === 'clique' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
            }`}
          >
            <Users className="h-5 w-5 mr-2" />
            Clique
            <span className="ml-2 bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">
              {filteredClique.length}
            </span>
          </button>
          <button
            onClick={() => {
              setActiveTab('cliquePlus');
              trigger('light');
            }}
            className={`px-6 py-3 rounded-full flex items-center ${
              activeTab === 'cliquePlus' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
            }`}
          >
            <Crown className="h-5 w-5 mr-2" />
            Clique+
            <span className="ml-2 bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">
              {filteredCliquePlus.length}
            </span>
          </button>
        </div>

        {/* Search and Filters */}
        <div className="mb-6">
          <div className="relative mb-4">
            <input
              type="text"
              placeholder={`Search ${activeTab === 'clique' ? 'Clique' : 'Clique+'} connections...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-800/50 backdrop-blur-lg text-white rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex space-x-2">
              <button
                onClick={() => setSortBy('recent')}
                className={`px-4 py-2 rounded-full text-sm flex items-center ${
                  sortBy === 'recent' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
                }`}
              >
                Recent
              </button>
              <button
                onClick={() => setSortBy('name')}
                className={`px-4 py-2 rounded-full text-sm flex items-center ${
                  sortBy === 'name' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
                }`}
              >
                Name
              </button>
              <button
                onClick={() => setSortBy('activity')}
                className={`px-4 py-2 rounded-full text-sm flex items-center ${
                  sortBy === 'activity' ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'
                }`}
              >
                Activity
              </button>
            </div>
            
            <button
              onClick={() => {
                setShowFilters(!showFilters);
                trigger('light');
              }}
              className={`p-2 rounded-lg ${showFilters ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'}`}
            >
              <Filter className="h-5 w-5" />
            </button>
          </div>
          
          {showFilters && (
            <div className="mt-4 bg-gray-800/50 backdrop-blur-lg rounded-xl p-4 animate-fadeIn">
              <h3 className="text-white font-medium mb-3">Filter by Category</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id === 'all' ? null : category.id)}
                    className={`px-4 py-2 rounded-full text-sm ${
                      (category.id === 'all' && selectedCategory === null) || selectedCategory === category.id
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Clique Section */}
        {activeTab === 'clique' && (
          <div>
            <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-4 mb-6">
              <div className="flex items-start">
                <Users className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium mb-1">Your Clique</p>
                  <p className="text-gray-300 text-sm">
                    These are your closest connections. They have priority in your feed and special permissions for your content.
                    <span className="text-blue-500 ml-1">Limited to 30 people.</span>
                  </p>
                </div>
              </div>
            </div>

            {filteredClique.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                {filteredClique.map(connection => (
                  <div 
                    key={connection.id}
                    className="bg-gray-800/50 backdrop-blur-lg rounded-xl overflow-hidden"
                  >
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <img
                            src={connection.profilePicture}
                            alt={connection.username}
                            className="w-12 h-12 rounded-full object-cover border-2 border-blue-500"
                          />
                          <div className="ml-3">
                            <div className="flex items-center">
                              <h3 className="text-white font-medium">{connection.name}</h3>
                              {connection.verified && (
                                <Star className="h-4 w-4 text-blue-500 ml-1" />
                              )}
                            </div>
                            <p className="text-gray-400 text-sm">@{connection.username}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setExpandedUser(expandedUser === connection.id ? null : connection.id);
                            trigger('light');
                          }}
                          className="text-gray-400 hover:text-white"
                        >
                          {expandedUser === connection.id ? (
                            <ChevronUp className="h-5 w-5" />
                          ) : (
                            <ChevronDown className="h-5 w-5" />
                          )}
                        </button>
                      </div>

                      <div className="flex space-x-2 mb-3">
                        <button className="bg-gray-700 hover:bg-gray-600 text-white rounded-full p-2 transition-colors">
                          <MessageCircle className="h-5 w-5" />
                        </button>
                        <button className="bg-gray-700 hover:bg-gray-600 text-white rounded-full p-2 transition-colors">
                          <Phone className="h-5 w-5" />
                        </button>
                        <button className="bg-gray-700 hover:bg-gray-600 text-white rounded-full p-2 transition-colors">
                          <Video className="h-5 w-5" />
                        </button>
                        <button className="bg-gray-700 hover:bg-gray-600 text-white rounded-full p-2 transition-colors">
                          <Heart className="h-5 w-5" />
                        </button>
                      </div>

                      {expandedUser === connection.id && (
                        <div className="mt-4 pt-4 border-t border-gray-700 animate-fadeIn">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center text-gray-400 text-sm">
                              <Users className="h-4 w-4 mr-1" />
                              <span>{connection.streakDays} day streak</span>
                            </div>
                            <div className="flex items-center text-gray-400 text-sm">
                              <Crown className="h-4 w-4 mr-1" />
                              <span>{connection.coins} coins</span>
                            </div>
                          </div>
                          
                          <div className="flex space-x-2 mt-4">
                            <button
                              onClick={() => handleDemoteFromClique(connection.id)}
                              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white rounded-lg py-2 text-sm font-medium transition-colors flex items-center justify-center"
                            >
                              <ArrowUpRight className="h-4 w-4 mr-2" />
                              Move to Clique+
                            </button>
                            <button
                              onClick={() => handleRemoveConnection(connection.id)}
                              className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-500 rounded-lg py-2 text-sm font-medium transition-colors flex items-center justify-center"
                            >
                              <UserMinus className="h-4 w-4 mr-2" />
                              Remove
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
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-full p-6 mb-4">
                  <Users className="h-12 w-12 text-gray-500" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">No Clique Connections</h3>
                <p className="text-gray-400 max-w-md">
                  {searchQuery 
                    ? `No connections match your search for "${searchQuery}". Try different keywords or clear your search.`
                    : "You haven't added anyone to your Clique yet. Add your closest connections to see them here."}
                </p>
              </div>
            )}

            {filteredClique.length > 0 && filteredClique.length < 30 && (
              <div className="flex justify-center">
                <button
                  onClick={() => {
                    setActiveTab('cliquePlus');
                    trigger('medium');
                  }}
                  className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-6 py-3 font-medium flex items-center"
                >
                  <UserPlus className="h-5 w-5 mr-2" />
                  Add More to Clique ({filteredClique.length}/30)
                </button>
              </div>
            )}
          </div>
        )}

        {/* Clique+ Section */}
        {activeTab === 'cliquePlus' && (
          <div>
            <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-xl p-4 mb-6">
              <div className="flex items-start">
                <Crown className="h-5 w-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium mb-1">Your Clique+</p>
                  <p className="text-gray-300 text-sm">
                    These are your wider network of connections. You can promote your favorite Clique+ members to your Clique for closer interaction.
                  </p>
                </div>
              </div>
            </div>

            {filteredCliquePlus.length > 0 ? (
              <div className="space-y-3 mb-6">
                {filteredCliquePlus.map(connection => (
                  <div 
                    key={connection.id}
                    className="bg-gray-800/50 backdrop-blur-lg rounded-xl overflow-hidden"
                  >
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <img
                            src={connection.profilePicture}
                            alt={connection.username}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="ml-3">
                            <div className="flex items-center">
                              <h3 className="text-white font-medium">{connection.name}</h3>
                              {connection.verified && (
                                <Star className="h-4 w-4 text-purple-500 ml-1" />
                              )}
                            </div>
                            <p className="text-gray-400 text-sm">@{connection.username}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {filteredClique.length < 30 && (
                            <button
                              onClick={() => handlePromoteToClique(connection.id)}
                              className={`bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                                pendingPromotions.has(connection.id) ? 'opacity-50' : ''
                              }`}
                              disabled={pendingPromotions.has(connection.id)}
                            >
                              {pendingPromotions.has(connection.id) ? 'Processing...' : 'Add to Clique'}
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setExpandedUser(expandedUser === connection.id ? null : connection.id);
                              trigger('light');
                            }}
                            className="text-gray-400 hover:text-white p-2"
                          >
                            {expandedUser === connection.id ? (
                              <ChevronUp className="h-5 w-5" />
                            ) : (
                              <ChevronDown className="h-5 w-5" />
                            )}
                          </button>
                        </div>
                      </div>

                      {expandedUser === connection.id && (
                        <div className="mt-4 pt-4 border-t border-gray-700 animate-fadeIn">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center text-gray-400 text-sm">
                              <Users className="h-4 w-4 mr-1" />
                              <span>{connection.streakDays} day streak</span>
                            </div>
                            <div className="flex items-center text-gray-400 text-sm">
                              <Crown className="h-4 w-4 mr-1" />
                              <span>{connection.coins} coins</span>
                            </div>
                          </div>
                          
                          <div className="flex space-x-2 mt-4">
                            <button
                              onClick={() => handleRemoveConnection(connection.id)}
                              className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-500 rounded-lg py-2 text-sm font-medium transition-colors flex items-center justify-center"
                            >
                              <UserMinus className="h-4 w-4 mr-2" />
                              Remove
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
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-full p-6 mb-4">
                  <Crown className="h-12 w-12 text-gray-500" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">No Clique+ Connections</h3>
                <p className="text-gray-400 max-w-md">
                  {searchQuery 
                    ? `No connections match your search for "${searchQuery}". Try different keywords or clear your search.`
                    : "You don't have any Clique+ connections yet. These are followers who aren't in your close Clique."}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Confirmation Modal */}
        {showConfirmation && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-10">
            <div className="bg-gray-900 rounded-xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-white mb-4">
                {showConfirmation.type === 'promote' ? 'Add to Clique' : 
                 showConfirmation.type === 'demote' ? 'Move to Clique+' : 
                 'Remove Connection'}
              </h3>
              <p className="text-gray-300 mb-6">
                {showConfirmation.type === 'promote' ? 
                  'Are you sure you want to add this person to your Clique? They will have closer access to your content and appear in your Clique section.' : 
                 showConfirmation.type === 'demote' ? 
                  'Are you sure you want to move this person to Clique+? They will no longer be in your close Clique.' : 
                  'Are you sure you want to remove this connection? This action cannot be undone.'}
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={cancelAction}
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white rounded-lg py-3 font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmAction}
                  className={`flex-1 ${
                    showConfirmation.type === 'remove' 
                      ? 'bg-red-500 hover:bg-red-600' 
                      : 'bg-blue-500 hover:bg-blue-600'
                  } text-white rounded-lg py-3 font-medium transition-colors`}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CliqueManager;