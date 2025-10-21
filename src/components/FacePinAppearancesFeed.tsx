import React, { useState, useEffect } from 'react';
import { Eye, Shield, Check, X, Calendar, Clock, User, Heart, MessageCircle, Share2, Bookmark, Settings, Filter, Search, ChevronRight, ChevronDown, ChevronUp, Shirt, Tag, ShoppingBag } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface ShoppableItem {
  id: string;
  storeNumber: string;
  productNumber: string;
  name: string;
  description: string;
  price: number;
  image: string;
  url: string;
  brand: string;
  category: string;
  type: 'product';
}

interface FacePinAppearancesFeedProps {
  onClose: () => void;
  onApprove: (referenceId: string) => void;
  onDeny: (referenceId: string) => void;
  onViewDetails: (referenceId: string) => void;
}

interface AppearanceGroup {
  eventName: string;
  date: string;
  appearances: FacePinAppearance[];
}

interface FacePinAppearance {
  id: string;
  contentId: string;
  contentType: 'highlight' | 'video';
  contentTitle: string;
  creatorId: string;
  creatorUsername: string;
  creatorProfilePic: string;
  verified: boolean;
  timestamp: string;
  thumbnailUrl: string;
  status: 'pending' | 'approved' | 'denied';
  isFromClique: boolean;
  isFromCliquePlus: boolean;
  detectedItems?: ShoppableItem[];
  eventName?: string;
}

const FacePinAppearancesFeed: React.FC<FacePinAppearancesFeedProps> = ({
  onClose,
  onApprove,
  onDeny,
  onViewDetails
}) => {
  const { state } = useAppContext();
  const user = state.user;
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'denied'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filterByEvent, setFilterByEvent] = useState<string | null>(null);
  const [filterByCreator, setFilterByCreator] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'oldest'>('recent');
  const [expandedAppearance, setExpandedAppearance] = useState<string | null>(null);
  const [autoApproveClique, setAutoApproveClique] = useState(user.facePin?.settings.autoApproveClique || false);
  const [autoApproveCliquePlus, setAutoApproveCliquePlus] = useState(user.facePin?.settings.autoApproveCliquePlus || false);
  const [syncToWardrobe, setSyncToWardrobe] = useState(true);
  const [appearances, setAppearances] = useState<FacePinAppearance[]>([]);
  const [groupedAppearances, setGroupedAppearances] = useState<AppearanceGroup[]>([]);

  // Generate mock appearances data
  useEffect(() => {
    const mockAppearances: FacePinAppearance[] = [
      {
        id: 'app-1',
        contentId: 'highlight-1',
        contentType: 'highlight',
        contentTitle: 'Wedding Reception Highlights',
        creatorId: 'user-2',
        creatorUsername: 'sarahweddings',
        creatorProfilePic: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg',
        verified: true,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        thumbnailUrl: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg',
        status: 'pending',
        isFromClique: true,
        isFromCliquePlus: false,
        detectedItems: [
          {
            id: 'item-1',
            storeNumber: 'STORE-GUCCI-0001',
            productNumber: 'GUCCI-DRESS-FLORAL-78423',
            name: 'Floral Print Dress',
            description: 'Elegant floral print dress with silk details',
            price: 2800,
            image: 'https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg',
            url: '#',
            brand: 'Gucci',
            category: 'dresses',
            type: 'product'
          }
        ],
        eventName: 'Johnson Wedding'
      },
      {
        id: 'app-2',
        contentId: 'highlight-2',
        contentType: 'highlight',
        contentTitle: 'Wedding Ceremony',
        creatorId: 'user-3',
        creatorUsername: 'mikephotos',
        creatorProfilePic: 'https://images.pexels.com/photos/1546912/pexels-photo-1546912.jpeg',
        verified: false,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        thumbnailUrl: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg',
        status: 'approved',
        isFromClique: true,
        isFromCliquePlus: false,
        detectedItems: [
          {
            id: 'item-2',
            storeNumber: 'STORE-DIOR-0001',
            productNumber: 'DIOR-JEWELRY-NECKLACE-56789',
            name: 'Crystal Pendant Necklace',
            description: 'Elegant crystal pendant necklace',
            price: 1200,
            image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
            url: '#',
            brand: 'Dior',
            category: 'accessories',
            type: 'product'
          }
        ],
        eventName: 'Johnson Wedding'
      },
      {
        id: 'app-3',
        contentId: 'highlight-3',
        contentType: 'highlight',
        contentTitle: 'Wedding Afterparty',
        creatorId: 'user-4',
        creatorUsername: 'partysnaps',
        creatorProfilePic: 'https://images.pexels.com/photos/1547813/pexels-photo-1547813.jpeg',
        verified: true,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        thumbnailUrl: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg',
        status: 'pending',
        isFromClique: false,
        isFromCliquePlus: false,
        detectedItems: [
          {
            id: 'item-3',
            storeNumber: 'STORE-LOUBOUTIN-0001',
            productNumber: 'LOUBOUTIN-SHOES-HEELS-12345',
            name: 'Red Bottom Heels',
            description: 'Classic red bottom heels',
            price: 950,
            image: 'https://images.pexels.com/photos/336372/pexels-photo-336372.jpeg',
            url: '#',
            brand: 'Christian Louboutin',
            category: 'shoes',
            type: 'product'
          }
        ],
        eventName: 'Johnson Wedding'
      },
      {
        id: 'app-4',
        contentId: 'highlight-4',
        contentType: 'highlight',
        contentTitle: 'Beach Day Memories',
        creatorId: 'user-5',
        creatorUsername: 'beachlife',
        creatorProfilePic: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg',
        verified: false,
        timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        thumbnailUrl: 'https://images.pexels.com/photos/1671325/pexels-photo-1671325.jpeg',
        status: 'approved',
        isFromClique: false,
        isFromCliquePlus: true,
        detectedItems: [
          {
            id: 'item-4',
            storeNumber: 'STORE-VERSACE-0001',
            productNumber: 'VERSACE-SWIMWEAR-ONEPIECE-34567',
            name: 'Designer Swimsuit',
            description: 'Luxury one-piece swimsuit',
            price: 650,
            image: 'https://images.pexels.com/photos/1671325/pexels-photo-1671325.jpeg',
            url: '#',
            brand: 'Versace',
            category: 'swimwear',
            type: 'product'
          }
        ],
        eventName: 'Summer Beach Trip'
      }
    ];

    setAppearances(mockAppearances);
  }, []);

  // Group appearances by event
  useEffect(() => {
    const filteredAppearances = appearances.filter(appearance => {
      // Filter by tab
      if (activeTab === 'pending' && appearance.status !== 'pending') return false;
      if (activeTab === 'approved' && appearance.status !== 'approved') return false;
      if (activeTab === 'denied' && appearance.status !== 'denied') return false;
      
      // Filter by search query
      if (searchQuery && !appearance.contentTitle.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !appearance.creatorUsername.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !(appearance.eventName && appearance.eventName.toLowerCase().includes(searchQuery.toLowerCase()))) {
        return false;
      }
      
      // Filter by event
      if (filterByEvent && appearance.eventName !== filterByEvent) return false;
      
      // Filter by creator
      if (filterByCreator && appearance.creatorUsername !== filterByCreator) return false;
      
      return true;
    });
    
    // Sort appearances
    const sortedAppearances = [...filteredAppearances].sort((a, b) => {
      const dateA = new Date(a.timestamp).getTime();
      const dateB = new Date(b.timestamp).getTime();
      return sortBy === 'recent' ? dateB - dateA : dateA - dateB;
    });
    
    // Group by event
    const groupedByEvent: Record<string, AppearanceGroup> = {};
    
    sortedAppearances.forEach(appearance => {
      const eventName = appearance.eventName || 'Uncategorized';
      const date = new Date(appearance.timestamp).toLocaleDateString();
      
      if (!groupedByEvent[eventName]) {
        groupedByEvent[eventName] = {
          eventName,
          date,
          appearances: []
        };
      }
      
      groupedByEvent[eventName].appearances.push(appearance);
    });
    
    setGroupedAppearances(Object.values(groupedByEvent));
  }, [appearances, activeTab, searchQuery, filterByEvent, filterByCreator, sortBy]);

  const handleToggleExpand = (id: string) => {
    setExpandedAppearance(expandedAppearance === id ? null : id);
  };

  const handleApprove = (id: string) => {
    setAppearances(prev => prev.map(app => 
      app.id === id ? { ...app, status: 'approved' } : app
    ));
    onApprove(id);
  };

  const handleDeny = (id: string) => {
    setAppearances(prev => prev.map(app => 
      app.id === id ? { ...app, status: 'denied' } : app
    ));
    onDeny(id);
  };

  const handleToggleAutoApproveClique = () => {
    setAutoApproveClique(!autoApproveClique);
    // In a real app, this would update the user's settings
  };

  const handleToggleAutoApproveCliquePlus = () => {
    setAutoApproveCliquePlus(!autoApproveCliquePlus);
    // In a real app, this would update the user's settings
  };

  const handleToggleSyncToWardrobe = () => {
    setSyncToWardrobe(!syncToWardrobe);
    // In a real app, this would update the user's settings
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const getEvents = () => {
    const events = new Set<string>();
    appearances.forEach(app => {
      if (app.eventName) events.add(app.eventName);
    });
    return Array.from(events);
  };

  const getCreators = () => {
    const creators = new Set<string>();
    appearances.forEach(app => {
      creators.add(app.creatorUsername);
    });
    return Array.from(creators);
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center">
            <Eye className="h-6 w-6 text-primary-500 mr-2" />
            You've Been Featured
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Settings Bar */}
      <div className="p-4 border-b border-gray-800 bg-gray-900/50">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-6">
            <div className="flex items-center">
              <label className="text-gray-300 text-sm flex items-center mr-2">
                <span>Auto-approve friends</span>
              </label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoApproveClique}
                  onChange={handleToggleAutoApproveClique}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
              </label>
            </div>
            
            <div className="flex items-center">
              <label className="text-gray-300 text-sm flex items-center mr-2">
                <span>Auto-approve Clique+</span>
              </label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoApproveCliquePlus}
                  onChange={handleToggleAutoApproveCliquePlus}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
              </label>
            </div>
          </div>
          
          <div className="flex items-center">
            <label className="text-gray-300 text-sm flex items-center mr-2">
              <span>Auto-sync items to wardrobe</span>
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={syncToWardrobe}
                onChange={handleToggleSyncToWardrobe}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-800 bg-black/50">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-6 py-3 text-sm font-medium relative ${
            activeTab === 'all' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          All
          {activeTab === 'all' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('pending')}
          className={`px-6 py-3 text-sm font-medium relative ${
            activeTab === 'pending' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Pending
          {activeTab === 'pending' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500" />
          )}
          <div className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {appearances.filter(a => a.status === 'pending').length}
          </div>
        </button>
        <button
          onClick={() => setActiveTab('approved')}
          className={`px-6 py-3 text-sm font-medium relative ${
            activeTab === 'approved' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Approved
          {activeTab === 'approved' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('denied')}
          className={`px-6 py-3 text-sm font-medium relative ${
            activeTab === 'denied' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Denied
          {activeTab === 'denied' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500" />
          )}
        </button>
      </div>

      {/* Search and Filters */}
      <div className="p-4 border-b border-gray-800 bg-gray-900/30">
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search by creator, event, or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-800/50 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-2 rounded-lg flex items-center ${
              showFilters ? 'bg-primary-500 text-white' : 'bg-gray-800 text-gray-400'
            }`}
            aria-label={showFilters ? "Hide filters" : "Show filters"}
          >
            <Filter className="h-5 w-5 mr-2" />
            Filters
          </button>
          
          <div className="flex space-x-2">
            <button
              onClick={() => setSortBy('recent')}
              className={`px-4 py-2 rounded-lg ${
                sortBy === 'recent' ? 'bg-primary-500 text-white' : 'bg-gray-800 text-gray-400'
              }`}
            >
              Newest
            </button>
            <button
              onClick={() => setSortBy('oldest')}
              className={`px-4 py-2 rounded-lg ${
                sortBy === 'oldest' ? 'bg-primary-500 text-white' : 'bg-gray-800 text-gray-400'
              }`}
            >
              Oldest
            </button>
          </div>
        </div>
        
        {showFilters && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Filter by Event</label>
              <select
                value={filterByEvent || ''}
                onChange={(e) => setFilterByEvent(e.target.value || null)}
                className="w-full bg-gray-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">All Events</option>
                {getEvents().map(event => (
                  <option key={event} value={event}>{event}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-gray-400 text-sm mb-2">Filter by Creator</label>
              <select
                value={filterByCreator || ''}
                onChange={(e) => setFilterByCreator(e.target.value || null)}
                className="w-full bg-gray-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">All Creators</option>
                {getCreators().map(creator => (
                  <option key={creator} value={creator}>@{creator}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {groupedAppearances.length > 0 ? (
          <div className="space-y-8">
            {groupedAppearances.map((group, groupIndex) => (
              <div key={groupIndex} className="space-y-4">
                <div className="sticky top-0 bg-black/80 backdrop-blur-lg z-10 py-2">
                  <h3 className="text-white font-medium flex items-center">
                    <Calendar className="h-5 w-5 text-primary-500 mr-2" />
                    {group.eventName}
                    <span className="text-gray-400 text-sm ml-2">• {group.date}</span>
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {group.appearances.map(appearance => (
                    <div 
                      key={appearance.id} 
                      className={`bg-gray-900/50 backdrop-blur-lg rounded-xl overflow-hidden border ${
                        appearance.status === 'pending' ? 'border-yellow-500/20' : 
                        appearance.status === 'approved' ? 'border-green-500/20' : 
                        'border-red-500/20'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/3 aspect-video md:aspect-square relative">
                          <img
                            src={appearance.thumbnailUrl}
                            alt={appearance.contentTitle}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-2 right-2 bg-black/75 rounded-full px-2 py-1 text-xs text-white">
                            {appearance.contentType === 'highlight' ? 'Highlight' : 'Video'}
                          </div>
                          {(appearance.isFromClique || appearance.isFromCliquePlus) && (
                            <div className="absolute bottom-2 left-2 bg-primary-500/80 text-white text-xs px-2 py-1 rounded-full">
                              {appearance.isFromCliquePlus ? 'Clique+' : 'Clique'}
                            </div>
                          )}
                        </div>
                        
                        <div className="p-4 md:w-2/3">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center">
                              <img
                                src={appearance.creatorProfilePic}
                                alt={appearance.creatorUsername}
                                className="w-8 h-8 rounded-full object-cover"
                              />
                              <div className="ml-2">
                                <div className="flex items-center">
                                  <span className="text-white font-medium">@{appearance.creatorUsername}</span>
                                  {appearance.verified && (
                                    <Check className="h-4 w-4 text-primary-500 ml-1" />
                                  )}
                                </div>
                                <div className="text-gray-400 text-xs">
                                  {formatTimeAgo(appearance.timestamp)}
                                </div>
                              </div>
                            </div>
                            
                            <div className={`px-2 py-1 rounded-full text-xs ${
                              appearance.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' : 
                              appearance.status === 'approved' ? 'bg-green-500/20 text-green-500' : 
                              'bg-red-500/20 text-red-500'
                            }`}>
                              {appearance.status.charAt(0).toUpperCase() + appearance.status.slice(1)}
                            </div>
                          </div>
                          
                          <h3 className="text-white font-medium mb-2">{appearance.contentTitle}</h3>
                          
                          {appearance.status === 'pending' ? (
                            <div className="flex space-x-3 mb-4">
                              <button
                                onClick={() => handleApprove(appearance.id)}
                                className="flex-1 bg-green-500 hover:bg-green-600 text-white rounded-lg py-2 text-sm font-medium transition-colors"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleDeny(appearance.id)}
                                className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-lg py-2 text-sm font-medium transition-colors"
                              >
                                Deny
                              </button>
                            </div>
                          ) : (
                            <div className="mb-4">
                              <button
                                onClick={() => handleToggleExpand(appearance.id)}
                                className="text-primary-500 hover:text-primary-400 text-sm flex items-center"
                              >
                                {expandedAppearance === appearance.id ? (
                                  <>
                                    <ChevronUp className="h-4 w-4 mr-1" />
                                    Hide Details
                                  </>
                                ) : (
                                  <>
                                    <ChevronDown className="h-4 w-4 mr-1" />
                                    Show Details
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                          
                          {expandedAppearance === appearance.id && appearance.detectedItems && (
                            <div className="bg-gray-800/50 rounded-lg p-4 mb-4 animate-fadeIn">
                              <h4 className="text-white text-sm font-medium mb-3 flex items-center">
                                <Shirt className="h-4 w-4 text-primary-500 mr-2" />
                                Detected Items
                              </h4>
                              
                              <div className="space-y-3">
                                {appearance.detectedItems.map((item, itemIndex) => (
                                  <div key={itemIndex} className="flex items-center bg-gray-700/50 rounded-lg p-2">
                                    <div className="w-10 h-10 rounded overflow-hidden">
                                      <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <div className="ml-3 flex-1">
                                      <div className="text-white text-sm font-medium">{item.name}</div>
                                      <div className="text-gray-400 text-xs">{item.brand} • ${item.price}</div>
                                    </div>
                                    <div className="flex items-center">
                                      <button className="text-primary-500 hover:text-primary-400 p-1">
                                        <ShoppingBag className="h-4 w-4" />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center space-x-4 text-gray-400">
                              <div className="flex items-center">
                                <Eye className="h-4 w-4 mr-1" />
                                <span>1.2K</span>
                              </div>
                              <div className="flex items-center">
                                <Heart className="h-4 w-4 mr-1" />
                                <span>234</span>
                              </div>
                              <div className="flex items-center">
                                <MessageCircle className="h-4 w-4 mr-1" />
                                <span>45</span>
                              </div>
                            </div>
                            
                            <button
                              onClick={() => onViewDetails(appearance.id)}
                              className="text-primary-500 hover:text-primary-400 flex items-center"
                            >
                              View
                              <ChevronRight className="h-4 w-4 ml-1" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-full p-6 mb-4">
              <Eye className="h-12 w-12 text-gray-500" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">No Appearances Found</h3>
            <p className="text-gray-400 max-w-md">
              {searchQuery || filterByEvent || filterByCreator
                ? "No appearances match your current filters. Try adjusting your search or filters."
                : "You haven't been featured in any content yet. When your face is detected in content, it will appear here."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FacePinAppearancesFeed;