import React, { useState } from 'react';
import { Search, Users, Star, Crown, MapPin, X, Check, AlertCircle, Heart, MessageCircle, Share2, Plus, Camera, Upload, UserPlus, Search as SearchIcon, Globe, Filter, Clock } from 'lucide-react';
import { User } from '../types';
import { useApp } from '../context/AppContext';
import { useHapticFeedback } from '../hooks/useHapticFeedback';

interface Props {
  onClose: () => void;
  onInvite: (userIds: string[]) => void;
  eventLocation?: string;
}

const InviteModal: React.FC<Props> = ({ onClose, onInvite, eventLocation }) => {
  const { user } = useApp();
  const { trigger } = useHapticFeedback();
  const [activeTab, setActiveTab] = useState<'clique' | 'cliquePlus' | 'discover'>('clique');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [locationFilter, setLocationFilter] = useState<'all' | 'local' | 'global'>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Filter users based on search, location, and other criteria
  const filterUsers = (users: User[] = []) => {
    return users.filter(u => {
      const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          u.username.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (locationFilter === 'local') {
        return matchesSearch && u.location === eventLocation;
      } else if (locationFilter === 'global') {
        return matchesSearch && u.location !== eventLocation;
      }
      
      return matchesSearch;
    });
  };

  const cliqueUsers = filterUsers(user.clique);
  const cliquePlusUsers = filterUsers(user.cliquePlus);
  
  // Mock discovered users with location data
  const discoveredUsers = [
    {
      id: 'discover1',
      username: 'local_explorer',
      name: 'Local Explorer',
      profilePicture: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg',
      location: eventLocation,
      mutualConnections: 5,
      verified: true,
      lastActive: '2 hours ago'
    },
    {
      id: 'discover2',
      username: 'global_traveler',
      name: 'Global Traveler',
      profilePicture: 'https://images.pexels.com/photos/1546912/pexels-photo-1546912.jpeg',
      location: 'Paris, France',
      mutualConnections: 3,
      verified: false,
      lastActive: '5 mins ago'
    }
  ].filter(u => {
    if (locationFilter === 'local') {
      return u.location === eventLocation;
    } else if (locationFilter === 'global') {
      return u.location !== eventLocation;
    }
    return true;
  });

  const handleUserSelect = (userId: string) => {
    const newSelected = new Set(selectedUsers);
    if (newSelected.has(userId)) {
      newSelected.delete(userId);
    } else {
      newSelected.add(userId);
      trigger('light');
    }
    setSelectedUsers(newSelected);
  };

  const handleInvite = () => {
    onInvite(Array.from(selectedUsers));
    trigger('success');
    onClose();
  };

  const handleSelectAll = (users: any[]) => {
    const newSelected = new Set(selectedUsers);
    users.forEach(user => newSelected.add(user.id));
    setSelectedUsers(newSelected);
    trigger('medium');
  };

  const renderUserCard = (user: any, showLocation = false) => (
    <div
      key={user.id}
      className={`flex items-center justify-between p-4 rounded-xl transition-colors ${
        selectedUsers.has(user.id)
          ? 'bg-blue-500'
          : 'bg-gray-800 hover:bg-gray-700'
      }`}
    >
      <div className="flex items-center">
        <img
          src={user.profilePicture}
          alt={user.username}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="ml-3">
          <div className="flex items-center">
            <span className={`font-medium ${
              selectedUsers.has(user.id) ? 'text-white' : 'text-white'
            }`}>{user.name}</span>
            {user.verified && (
              <Star className="h-4 w-4 text-blue-500 ml-1" />
            )}
          </div>
          <div className="flex items-center text-sm space-x-2">
            <span className={
              selectedUsers.has(user.id) ? 'text-white/80' : 'text-gray-400'
            }>@{user.username}</span>
            {showLocation && (
              <>
                <span className="text-gray-400">•</span>
                <span className="flex items-center text-gray-400">
                  <MapPin className="h-3 w-3 mr-1" />
                  {user.location}
                </span>
              </>
            )}
            {user.mutualConnections && (
              <>
                <span className="text-gray-400">•</span>
                <span className="text-gray-400">{user.mutualConnections} mutual</span>
              </>
            )}
            {user.lastActive && (
              <>
                <span className="text-gray-400">•</span>
                <span className="flex items-center text-gray-400">
                  <Clock className="h-3 w-3 mr-1" />
                  {user.lastActive}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
      <button
        onClick={() => handleUserSelect(user.id)}
        className={`p-2 rounded-full ${
          selectedUsers.has(user.id)
            ? 'bg-white text-blue-500'
            : 'bg-gray-700 text-gray-400 hover:text-white'
        } haptic-feedback`}
      >
        {selectedUsers.has(user.id) ? (
          <Check className="h-5 w-5" />
        ) : (
          <UserPlus className="h-5 w-5" />
        )}
      </button>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-gray-900 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white flex items-center">
              <Users className="h-6 w-6 text-blue-500 mr-2" />
              Invite People
            </h3>
            <button onClick={() => {
              onClose();
              trigger('light');
            }} className="text-gray-400 hover:text-white haptic-feedback">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search people..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-800 text-white rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mobile-input"
              />
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
            </div>
            <button
              onClick={() => {
                setShowFilters(!showFilters);
                trigger('light');
              }}
              className={`p-2 rounded-lg ${showFilters ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400'} haptic-feedback`}
            >
              <Filter className="h-5 w-5" />
            </button>
          </div>

          {showFilters && (
            <div className="mb-6 p-4 bg-gray-800 rounded-xl">
              <h4 className="text-white font-medium mb-3">Location Filter</h4>
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    setLocationFilter('all');
                    trigger('light');
                  }}
                  className={`px-4 py-2 rounded-full text-sm ${
                    locationFilter === 'all'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-700 text-gray-400'
                  } haptic-feedback`}
                >
                  <Globe className="h-4 w-4 inline mr-2" />
                  All Locations
                </button>
                <button
                  onClick={() => {
                    setLocationFilter('local');
                    trigger('light');
                  }}
                  className={`px-4 py-2 rounded-full text-sm ${
                    locationFilter === 'local'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-700 text-gray-400'
                  } haptic-feedback`}
                >
                  <MapPin className="h-4 w-4 inline mr-2" />
                  Local Only
                </button>
                <button
                  onClick={() => {
                    setLocationFilter('global');
                    trigger('light');
                  }}
                  className={`px-4 py-2 rounded-full text-sm ${
                    locationFilter === 'global'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-700 text-gray-400'
                  } haptic-feedback`}
                >
                  <Globe className="h-4 w-4 inline mr-2" />
                  Global Only
                </button>
              </div>
            </div>
          )}

          <div className="flex space-x-2">
            <button
              onClick={() => {
                setActiveTab('clique');
                trigger('light');
              }}
              className={`px-4 py-2 rounded-full text-sm ${
                activeTab === 'clique'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              } haptic-feedback`}
            >
              <Users className="h-4 w-4 inline mr-2" />
              My Clique
              <div className="ml-1 text-xs inline-block">
                (Friends)
              </div>
            </button>
            <button
              onClick={() => {
                setActiveTab('cliquePlus');
                trigger('light');
              }}
              className={`px-4 py-2 rounded-full text-sm ${
                activeTab === 'cliquePlus'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              } haptic-feedback`}
            >
              <Crown className="h-4 w-4 inline mr-2" />
              Clique+
              <div className="ml-1 text-xs inline-block">
                (VIPs)
              </div>
            </button>
            <button
              onClick={() => {
                setActiveTab('discover');
                trigger('light');
              }}
              className={`px-4 py-2 rounded-full text-sm ${
                activeTab === 'discover'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              } haptic-feedback`}
            >
              <Star className="h-4 w-4 inline mr-2" />
              Discover
            </button>
          </div>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-6">
          {activeTab === 'clique' && (
            <div className="space-y-4">
              <div className="bg-blue-500/10 rounded-lg p-4 mb-4">
                <div className="flex items-start">
                  <Users className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-blue-500 font-medium mb-1">Clique</p>
                    <p className="text-gray-300 text-sm">
                      These are your regular friends and connections. They can see your content based on your privacy settings.
                    </p>
                  </div>
                </div>
              </div>
              
              {cliqueUsers.length > 0 && (
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-400">{cliqueUsers.length} people</span>
                  <button
                    onClick={() => {
                      handleSelectAll(cliqueUsers);
                    }}
                    className="text-blue-500 hover:text-blue-400 text-sm haptic-feedback"
                  >
                    Select All
                  </button>
                </div>
              )}
              {cliqueUsers.map(user => renderUserCard(user))}
            </div>
          )}

          {activeTab === 'cliquePlus' && (
            <div className="space-y-4">
              <div className="bg-purple-500/10 rounded-lg p-4 mb-4">
                <div className="flex items-start">
                  <Crown className="h-5 w-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-purple-500 font-medium mb-1">Clique+</p>
                    <p className="text-gray-300 text-sm">
                      These are your VIP connections, brand partners, and premium users. They have additional privileges and access to exclusive content.
                    </p>
                  </div>
                </div>
              </div>
              
              {cliquePlusUsers.length > 0 && (
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-400">{cliquePlusUsers.length} people</span>
                  <button
                    onClick={() => {
                      handleSelectAll(cliquePlusUsers);
                    }}
                    className="text-blue-500 hover:text-blue-400 text-sm haptic-feedback"
                  >
                    Select All
                  </button>
                </div>
              )}
              {cliquePlusUsers.map(user => renderUserCard(user))}
            </div>
          )}

          {activeTab === 'discover' && (
            <div className="space-y-4">
              {discoveredUsers.length > 0 && (
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-400">{discoveredUsers.length} people nearby</span>
                  <button
                    onClick={() => {
                      handleSelectAll(discoveredUsers);
                    }}
                    className="text-blue-500 hover:text-blue-400 text-sm haptic-feedback"
                  >
                    Select All
                  </button>
                </div>
              )}
              {discoveredUsers.map(user => renderUserCard(user, true))}
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-800">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">
              {selectedUsers.size} people selected
            </span>
            <div className="flex space-x-4">
              <button
                onClick={() => {
                  onClose();
                  trigger('light');
                }}
                className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 haptic-feedback"
              >
                Cancel
              </button>
              <button
                onClick={handleInvite}
                disabled={selectedUsers.size === 0}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed haptic-feedback"
              >
                Send Invites
              </button>
            </div>
          </div>
        
        </div>
      </div>
    </div>
  );
};

export default InviteModal;