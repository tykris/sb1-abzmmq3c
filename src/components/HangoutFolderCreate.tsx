import React, { useState } from 'react';
import { Folder, Plus, Camera, Tag, Users, Globe, Lock, Palette, ShoppingBag, X, Crown, MapPin, Calendar } from 'lucide-react';
import { HangoutEvent, HangoutFolder, User } from '../types';
import { useAppContext } from '../context/AppContext';

interface Props {
  event: HangoutEvent;
  onClose: () => void;
  onCreate: (folder: HangoutFolder) => void;
}

const HangoutFolderCreate: React.FC<Props> = ({ event, onClose, onCreate }) => {
  const { state } = useAppContext();
  const user = state.user || { id: 'default-user' };
  const [formData, setFormData] = useState({
    title: `${event.title} Collection`,
    description: '',
    coverImage: event.coverImage,
    isPrivate: false,
    theme: {
      name: 'Classic',
      colors: ['#ffffff', '#000000', '#d4af37'],
      tags: ['elegant', 'timeless']
    },
    styleGuide: {
      dressCodes: event.styleGuide?.dressCodes || [],
      inspirations: event.styleGuide?.inspirations || [],
      brands: event.styleGuide?.brands || []
    },
    culturalContext: {
      region: event.culturalContext?.region || '',
      traditions: event.culturalContext?.traditions || [],
      modernTwists: event.culturalContext?.modernTwists || []
    },
    collaborators: [],
    permissions: {
      canView: ['all'],
      canEdit: [user.id],
      canInvite: [user.id],
      isPublic: true
    },
    tags: ['event', 'collection', event.category],
    featured: false,
    pinnedHighlights: []
  });

  const [newCollaborator, setNewCollaborator] = useState('');
  const [newTag, setNewTag] = useState('');
  const [newBrand, setNewBrand] = useState('');
  const [newTradition, setNewTradition] = useState('');
  const [newModernTwist, setNewModernTwist] = useState('');
  const [newDressCode, setNewDressCode] = useState('');
  const [newInspiration, setNewInspiration] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Mock collaborator search results
  const mockUsers = [
    {
      id: 'user1',
      username: 'fashionista',
      name: 'Fashion Forward',
      profilePicture: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg',
      verified: true
    },
    {
      id: 'user2',
      username: 'styleicon',
      name: 'Style Icon',
      profilePicture: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg',
      verified: false
    },
    {
      id: 'user3',
      username: 'trendwatcher',
      name: 'Trend Watcher',
      profilePicture: 'https://images.pexels.com/photos/1547813/pexels-photo-1547813.jpeg',
      verified: true
    }
  ];

  const handleSearchCollaborator = (query: string) => {
    setNewCollaborator(query);
    if (query.length > 1) {
      setIsSearching(true);
      // Simulate API call
      setTimeout(() => {
        const results = mockUsers.filter(user => 
          user.username.toLowerCase().includes(query.toLowerCase()) || 
          user.name.toLowerCase().includes(query.toLowerCase())
        );
        setSearchResults(results);
        setIsSearching(false);
      }, 500);
    } else {
      setSearchResults([]);
    }
  };

  const handleAddCollaborator = (collaborator: User) => {
    if (!formData.collaborators.includes(collaborator.id)) {
      setFormData({
        ...formData,
        collaborators: [...formData.collaborators, collaborator.id]
      });
    }
    setNewCollaborator('');
    setSearchResults([]);
  };

  const handleRemoveCollaborator = (collaboratorId: string) => {
    setFormData({
      ...formData,
      collaborators: formData.collaborators.filter(id => id !== collaboratorId)
    });
  };

  const handleSubmit = () => {
    if (!formData.title.trim()) return;
    
    const newFolder: HangoutFolder = {
      id: `folder-${Date.now()}`,
      ...formData,
      event,
      highlights: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      collaborators: [],
      analytics: {
        totalViews: 0,
        uniqueContributors: 0,
        topStyles: [],
        brandMentions: []
      }
    };
    
    onCreate(newFolder);
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-black border border-white/10 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center">
              <Folder className="h-6 w-6 text-white mr-2" />
              Create Collection
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
            {/* Cover Image */}
            <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-800">
              <img
                src={formData.coverImage}
                alt="Collection cover"
                className="w-full h-full object-cover"
              />
              <button className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-3 shadow-lg">
                <Camera className="h-6 w-6" />
              </button>
              
              {/* Event Badge */}
              <div className="absolute top-4 left-4 bg-white/20 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                Event Collection
              </div>
            </div>

            {/* Basic Info */}
            <div>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 mb-4"
                placeholder="Collection Title"
              />
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 h-24"
                placeholder="Collection Description"
              />
            </div>

            {/* Event Details */}
            <div className="bg-white/5 rounded-xl p-4">
              <h3 className="text-white font-medium mb-4 flex items-center">
                <Calendar className="h-5 w-5 text-white mr-2" />
                Event Details
              </h3>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-white/5 backdrop-blur-lg rounded-lg p-3">
                  <div className="flex items-center text-gray-400 mb-1">
                    <Calendar className="h-4 w-4 mr-2" />
                    Date & Time
                  </div>
                  <div className="text-white">{new Date(event.date).toLocaleString()}</div>
                </div>
                
                <div className="bg-white/5 backdrop-blur-lg rounded-lg p-3">
                  <div className="flex items-center text-gray-400 mb-1">
                    <MapPin className="h-4 w-4 mr-2" />
                    Location
                  </div>
                  <div className="text-white">{event.location}</div>
                </div>
                
                <div className="bg-white/5 backdrop-blur-lg rounded-lg p-3">
                  <div className="flex items-center text-gray-400 mb-1">
                    <Users className="h-4 w-4 mr-2" />
                    Attendees
                  </div>
                  <div className="text-white">{event.currentAttendees}/{event.maxAttendees}</div>
                </div>
                
                <div className="bg-white/5 backdrop-blur-lg rounded-lg p-3">
                  <div className="flex items-center text-gray-400 mb-1">
                    <Tag className="h-4 w-4 mr-2" />
                    Category
                  </div>
                  <div className="text-white capitalize">{event.category}</div>
                </div>
              </div>
            </div>

            {/* Style Guide */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-4">
              <h3 className="text-white font-medium mb-4 flex items-center">
                <Palette className="h-5 w-5 text-white mr-2" />
                Style Guide
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Theme Colors</label>
                  <div className="flex space-x-2">
                    {formData.theme.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-10 h-10 rounded-full cursor-pointer"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                    <button className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
                      <Plus className="h-5 w-5 text-gray-400" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Style Tags</label>
                  <div className="flex items-center mb-2">
                    <input
                      type="text"
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 mr-2"
                      placeholder="Add style tag"
                    />
                    <button
                      onClick={() => {
                        if (newTag) {
                          setFormData({
                            ...formData,
                            theme: {
                              ...formData.theme,
                              tags: [...formData.theme.tags, newTag]
                            }
                          });
                          setNewTag('');
                        }
                      }}
                      className="bg-white hover:bg-white/90 text-black rounded-lg px-4 py-2"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.theme.tags.map((tag, index) => (
                      <div key={index} className="bg-white/20 text-white px-3 py-1 rounded-full text-sm flex items-center group">
                        <span>{tag}</span>
                        <button 
                          className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFormData({
                              ...formData,
                              theme: {
                                ...formData.theme,
                                tags: formData.theme.tags.filter((_, i) => i !== index)
                              }
                            });
                          }}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Dress Codes</label>
                  <div className="flex items-center mb-2">
                    <input
                      type="text"
                      value={newDressCode}
                      onChange={(e) => setNewDressCode(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 mr-2"
                      placeholder="Add dress code"
                    />
                    <button
                      onClick={() => {
                        if (newDressCode) {
                          setFormData({
                            ...formData,
                            styleGuide: {
                              ...formData.styleGuide,
                              dressCodes: [...formData.styleGuide.dressCodes, newDressCode]
                            }
                          });
                          setNewDressCode('');
                        }
                      }}
                      className="bg-white hover:bg-white/90 text-black rounded-lg px-4 py-2"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.styleGuide.dressCodes.map((code, index) => (
                      <div key={index} className="bg-white/20 text-white px-3 py-1 rounded-full text-sm flex items-center group">
                        <span>{code}</span>
                        <button 
                          className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFormData({
                              ...formData,
                              styleGuide: {
                                ...formData.styleGuide,
                                dressCodes: formData.styleGuide.dressCodes.filter((_, i) => i !== index)
                              }
                            });
                          }}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Featured Brands</label>
                  <div className="flex items-center mb-2">
                    <input
                      type="text"
                      value={newBrand}
                      onChange={(e) => setNewBrand(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 mr-2"
                      placeholder="Add brand"
                    />
                    <button
                      onClick={() => {
                        if (newBrand) {
                          setFormData({
                            ...formData,
                            styleGuide: {
                              ...formData.styleGuide,
                              brands: [...formData.styleGuide.brands, newBrand]
                            }
                          });
                          setNewBrand('');
                        }
                      }}
                      className="bg-white hover:bg-white/90 text-black rounded-lg px-4 py-2"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.styleGuide.brands.map((brand, index) => (
                      <div key={index} className="bg-white/20 text-white px-3 py-1 rounded-full text-sm flex items-center group">
                        <Crown className="h-3 w-3 mr-1" />
                        <span>{brand}</span>
                        <button 
                          className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFormData({
                              ...formData,
                              styleGuide: {
                                ...formData.styleGuide,
                                brands: formData.styleGuide.brands.filter((_, i) => i !== index)
                              }
                            });
                          }}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Cultural Context */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-4">
              <h3 className="text-white font-medium mb-4 flex items-center">
                <Globe className="h-5 w-5 text-white mr-2" />
                Cultural Context
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Region</label>
                  <input
                    type="text"
                    value={formData.culturalContext.region}
                    onChange={(e) => setFormData({
                      ...formData,
                      culturalContext: {
                        ...formData.culturalContext,
                        region: e.target.value
                      }
                    })}
                    className="w-full bg-gray-700 text-white rounded-lg px-4 py-2"
                    placeholder="e.g., Paris, France"
                  />
                </div>
                
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Cultural Traditions</label>
                  <div className="flex items-center mb-2">
                    <input
                      type="text"
                      value={newTradition}
                      onChange={(e) => setNewTradition(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 mr-2"
                      placeholder="Add cultural tradition"
                    />
                    <button
                      onClick={() => {
                        if (newTradition) {
                          setFormData({
                            ...formData,
                            culturalContext: {
                              ...formData.culturalContext,
                              traditions: [...formData.culturalContext.traditions, newTradition]
                            }
                          });
                          setNewTradition('');
                        }
                      }}
                      className="bg-white hover:bg-white/90 text-black rounded-lg px-4 py-2"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.culturalContext.traditions.map((tradition, index) => (
                      <div key={index} className="bg-white/20 text-white px-3 py-1 rounded-full text-sm flex items-center group">
                        <span>{tradition}</span>
                        <button 
                          className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFormData({
                              ...formData,
                              culturalContext: {
                                ...formData.culturalContext,
                                traditions: formData.culturalContext.traditions.filter((_, i) => i !== index)
                              }
                            });
                          }}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Modern Interpretations</label>
                  <div className="flex items-center mb-2">
                    <input
                      type="text"
                      value={newModernTwist}
                      onChange={(e) => setNewModernTwist(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 mr-2"
                      placeholder="Add modern interpretation"
                    />
                    <button
                      onClick={() => {
                        if (newModernTwist) {
                          setFormData({
                            ...formData,
                            culturalContext: {
                              ...formData.culturalContext,
                              modernTwists: [...formData.culturalContext.modernTwists, newModernTwist]
                            }
                          });
                          setNewModernTwist('');
                        }
                      }}
                      className="bg-white hover:bg-white/90 text-black rounded-lg px-4 py-2"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.culturalContext.modernTwists.map((twist, index) => (
                      <div key={index} className="bg-white/20 text-white px-3 py-1 rounded-full text-sm flex items-center group">
                        <span>{twist}</span>
                        <button 
                          className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFormData({
                              ...formData,
                              culturalContext: {
                                ...formData.culturalContext,
                                modernTwists: formData.culturalContext.modernTwists.filter((_, i) => i !== index)
                              }
                            });
                          }}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Collaborators */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-4">
              <h3 className="text-white font-medium mb-4 flex items-center">
                <Users className="h-5 w-5 text-white mr-2" />
                Collaborators
              </h3>
              
              <div className="relative">
                <input
                  type="text"
                  value={newCollaborator}
                  onChange={(e) => handleSearchCollaborator(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 mb-2"
                  placeholder="Search by username or name"
                />
                
                {/* Search Results Dropdown */}
                {searchResults.length > 0 && (
                  <div className="absolute z-10 left-0 right-0 mt-1 bg-black border border-white/10 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {searchResults.map(result => (
                      <div 
                        key={result.id}
                        className="flex items-center p-3 hover:bg-white/5 cursor-pointer"
                        onClick={() => handleAddCollaborator(result)}
                      >
                        <img 
                          src={result.profilePicture} 
                          alt={result.username} 
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div className="ml-3">
                          <div className="flex items-center">
                            <span className="text-white font-medium">{result.name}</span>
                            {result.verified && <Star className="h-3 w-3 text-blue-500 ml-1" />}
                          </div>
                          <span className="text-gray-400 text-sm">@{result.username}</span>
                        </div>
                        <button className="ml-auto bg-white text-black rounded-full p-1">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                
                {isSearching && (
                  <div className="absolute z-10 left-0 right-0 mt-1 bg-black border border-white/10 rounded-lg shadow-lg p-4 text-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-white mx-auto"></div>
                    <p className="text-gray-400 mt-2">Searching...</p>
                  </div>
                )}
              </div>
              
              {/* Selected Collaborators */}
              <div className="mt-4">
                <h4 className="text-gray-400 text-sm mb-2">Selected Collaborators</h4>
                {formData.collaborators.length > 0 ? (
                  <div className="space-y-2">
                    {formData.collaborators.map((collaboratorId, index) => {
                      // Find the user from mock data
                      const collaborator = mockUsers.find(u => u.id === collaboratorId);
                      return collaborator ? (
                        <div key={index} className="flex items-center justify-between bg-white/5 rounded-lg p-3 group">
                          <div className="flex items-center">
                            <img
                              src={collaborator.profilePicture}
                              alt={collaborator.username}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <div className="ml-3">
                              <div className="flex items-center">
                                <span className="text-white font-medium">{collaborator.name}</span>
                                {collaborator.verified && <Star className="h-3 w-3 text-blue-500 ml-1" />}
                              </div>
                              <span className="text-gray-400 text-sm">@{collaborator.username}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <select
                              className="bg-white/10 border border-white/10 text-white text-sm rounded-lg px-2 py-1"
                              defaultValue="editor"
                            >
                              <option value="viewer">Viewer</option>
                              <option value="editor">Editor</option>
                              <option value="admin">Admin</option>
                            </select>
                            <button
                              onClick={() => handleRemoveCollaborator(collaborator.id)}
                              className="text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="h-5 w-5" />
                            </button>
                          </div>
                        </div>
                      ) : null;
                    })}
                  </div>
                ) : (
                  <div className="text-center py-4 bg-white/5 rounded-lg">
                    <Users className="h-8 w-8 text-gray-500 mx-auto mb-2" />
                    <p className="text-gray-400 text-sm">No collaborators added yet</p>
                    <p className="text-gray-500 text-xs mt-1">Search for users to add them as collaborators</p>
                  </div>
                )}
              </div>
              
              {/* Collaboration Settings */}
              <div className="mt-4 bg-white/5 rounded-lg p-4">
                <h4 className="text-white text-sm font-medium mb-3">Collaboration Settings</h4>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-gray-400 text-sm flex items-center">
                      <span className="mr-2">Allow collaborators to invite others</span>
                    </label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-white"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-gray-400 text-sm flex items-center">
                      <span className="mr-2">Require approval for new content</span>
                    </label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" checked />
                      <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-white"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-gray-400 text-sm flex items-center">
                      <span className="mr-2">Show collaborator list publicly</span>
                    </label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" checked />
                      <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-white"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Privacy Settings */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-4">
              <h3 className="text-white font-medium mb-4 flex items-center">
                <Lock className="h-5 w-5 text-white mr-2" />
                Privacy Settings
              </h3>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.isPrivate}
                  onChange={(e) => setFormData({ ...formData, isPrivate: e.target.checked })}
                  className="form-checkbox h-5 w-5 text-blue-500 rounded"
                />
                <span className="ml-2 text-gray-400">Private Collection</span>
              </label>
              
              <p className="text-gray-500 text-sm mt-2">
                {formData.isPrivate 
                  ? "Only you and your collaborators can view this collection."
                  : "Anyone can view this collection, but only you and your collaborators can edit it."}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <button
                onClick={handleSubmit}
                className="flex-1 bg-white hover:bg-white/90 text-black rounded-lg py-3 font-medium"
              >
                Create Collection
              </button>
              <button
                onClick={onClose}
                className="flex-1 bg-white/10 hover:bg-white/20 text-white rounded-lg py-3 font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HangoutFolderCreate;