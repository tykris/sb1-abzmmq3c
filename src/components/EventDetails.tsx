import React, { useState } from 'react';
import { Calendar, MapPin, Users, Clock, Star, Crown, X, Check, AlertCircle, Heart, Eye, MessageCircle, Share2, Plus, Camera, Upload, UserPlus, Search, Globe, Tag, Palette, ArrowLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { HangoutEvent } from '../types/events';

interface Props {
  event?: HangoutEvent;
  onClose: () => void;
  isCreating?: boolean;
  onBack?: () => void;
}

const EventDetails: React.FC<Props> = ({ event, onClose, isCreating = false, onBack }) => {
  const { state } = useAppContext();
  const user = state.user;
  const [activeTab, setActiveTab] = useState<'details' | 'attendees' | 'highlights'>('details');
  const [formData, setFormData] = useState({
    title: event?.title || '',
    description: event?.description || '',
    location: event?.location || '',
    date: event?.date || '',
    maxAttendees: event?.maxAttendees || 100,
    coverImage: event?.coverImage || '',
    category: event?.category || 'concerts',
    ticketPrice: event?.ticketPrice || 0,
    isPrivate: event?.isPrivate || false,
    styleGuide: event?.styleGuide || {
      dressCodes: [],
      inspirations: [],
      brands: []
    },
    culturalContext: event?.culturalContext || {
      region: '',
      traditions: [],
      modernTwists: []
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle event creation/update
    onClose();
  };


  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50">
      <div className="max-w-4xl mx-auto p-4">
        <div className="flex items-center mb-6">
          <button
            onClick={onBack || onClose}
            className="mr-4 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Calendar className="h-7 w-7 text-blue-500 mr-3" />
            {isCreating ? 'Create Event' : event?.title}
          </h2>
        </div>

        {isCreating ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Cover Image Upload */}
            <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-800">
              {formData.coverImage ? (
                <img
                  src={formData.coverImage}
                  alt="Event cover"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Upload className="h-12 w-12 text-gray-400 mb-2" />
                  <span className="text-gray-400">Upload cover image</span>
                </div>
              )}
              <button
                type="button"
                className="absolute bottom-4 right-4 bg-blue-500 hover:bg-blue-600 text-white rounded-full p-3"
              >
                <Plus className="h-6 w-6" />
              </button>
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-400 mb-2">Event Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-gray-800 text-white rounded-lg px-4 py-3"
                  placeholder="Enter event title"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-gray-800 text-white rounded-lg px-4 py-3"
                >
                  <option value="concerts">Concerts & Music</option>
                  <option value="fashion">Fashion Shows</option>
                  <option value="parties">Parties & Nightlife</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-400 mb-2">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-gray-800 text-white rounded-lg px-4 py-3"
                  placeholder="Enter location"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-2">Date & Time</label>
                <input
                  type="datetime-local"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-gray-800 text-white rounded-lg px-4 py-3"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-2">Max Attendees</label>
                <input
                  type="number"
                  value={formData.maxAttendees}
                  onChange={(e) => setFormData({ ...formData, maxAttendees: parseInt(e.target.value) })}
                  className="w-full bg-gray-800 text-white rounded-lg px-4 py-3"
                  min="1"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-2">Ticket Price (coins)</label>
                <input
                  type="number"
                  value={formData.ticketPrice}
                  onChange={(e) => setFormData({ ...formData, ticketPrice: parseInt(e.target.value) })}
                  className="w-full bg-gray-800 text-white rounded-lg px-4 py-3"
                  min="0"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-400 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 h-32"
                placeholder="Enter event description"
              />
            </div>

            {/* Style Guide */}
            <div className="bg-gray-800/50 rounded-xl p-6">
              <h3 className="text-white font-medium mb-4 flex items-center">
                <Palette className="h-5 w-5 text-blue-500 mr-2" />
                Style Guide
              </h3>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Dress Codes</label>
                  <input
                    type="text"
                    placeholder="Add dress code"
                    className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 mb-2"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const input = e.target as HTMLInputElement;
                        setFormData(prev => ({
                          ...prev,
                          styleGuide: {
                            ...prev.styleGuide,
                            dressCodes: [...prev.styleGuide.dressCodes, input.value]
                          }
                        }));
                        input.value = '';
                      }
                    }}
                  />
                  <div className="flex flex-wrap gap-2">
                    {formData.styleGuide.dressCodes.map((code, index) => (
                      <span key={index} className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                        {code}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Brand Inspirations</label>
                  <input
                    type="text"
                    placeholder="Add brand"
                    className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 mb-2"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const input = e.target as HTMLInputElement;
                        setFormData(prev => ({
                          ...prev,
                          styleGuide: {
                            ...prev.styleGuide,
                            brands: [...prev.styleGuide.brands, input.value]
                          }
                        }));
                        input.value = '';
                      }
                    }}
                  />
                  <div className="flex flex-wrap gap-2">
                    {formData.styleGuide.brands.map((brand, index) => (
                      <span key={index} className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm">
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Cultural Context */}
            <div className="bg-gray-800/50 rounded-xl p-6">
              <h3 className="text-white font-medium mb-4 flex items-center">
                <Globe className="h-5 w-5 text-blue-500 mr-2" />
                Cultural Context
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Region</label>
                  <input
                    type="text"
                    value={formData.culturalContext.region}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      culturalContext: {
                        ...prev.culturalContext,
                        region: e.target.value
                      }
                    }))}
                    className="w-full bg-gray-700 text-white rounded-lg px-4 py-2"
                    placeholder="e.g., Lagos, Nigeria"
                  />
                </div>

                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Cultural Elements</label>
                  <input
                    type="text"
                    placeholder="Add cultural element"
                    className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 mb-2"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const input = e.target as HTMLInputElement;
                        setFormData(prev => ({
                          ...prev,
                          culturalContext: {
                            ...prev.culturalContext,
                            traditions: [...prev.culturalContext.traditions, input.value]
                          }
                        }));
                        input.value = '';
                      }
                    }}
                  />
                  <div className="flex flex-wrap gap-2">
                    {formData.culturalContext.traditions.map((tradition, index) => (
                      <span key={index} className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                        {tradition}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2 text-gray-400">
                <input
                  type="checkbox"
                  checked={formData.isPrivate}
                  onChange={(e) => setFormData({ ...formData, isPrivate: e.target.checked })}
                  className="form-checkbox h-4 w-4 text-blue-500"
                />
                <span>Private Event</span>
              </label>
            </div>

            <div className="flex space-x-4">
              <button
                type="submit"
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg py-3 font-medium"
              >
                Create Event
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white rounded-lg py-3 font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : event ? (
          <div>
            {/* Event Content */}
            <div className="relative aspect-video rounded-xl overflow-hidden mb-6">
              <img
                src={event.coverImage}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                <div className="absolute bottom-6 left-6">
                  <h1 className="text-3xl font-bold text-white mb-2">{event.title}</h1>
                  <div className="flex items-center space-x-4 text-gray-300">
                    <span className="flex items-center">
                      <MapPin className="h-5 w-5 mr-1" />
                      {event.location}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="h-5 w-5 mr-1" />
                      {new Date(event.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 mb-6">
              <button
                onClick={() => console.log('Create collection')}
                className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-6 py-3 font-medium flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Create Collection
              </button>
              <button
                onClick={() => console.log('Invite people')}
                className="bg-gray-800 hover:bg-gray-700 text-white rounded-full px-6 py-3 font-medium flex items-center"
              >
                <UserPlus className="h-5 w-5 mr-2" />
                Invite People
              </button>
            </div>

            {/* Event Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-800/50 rounded-lg p-4">
                <Clock className="h-6 w-6 text-blue-500 mb-2" />
                <h4 className="text-white font-medium mb-1">Time</h4>
                <p className="text-gray-400">
                  {new Date(event.date).toLocaleTimeString()}
                </p>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-4">
                <Users className="h-6 w-6 text-blue-500 mb-2" />
                <h4 className="text-white font-medium mb-1">Capacity</h4>
                <p className="text-gray-400">{event.maxAttendees} people</p>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-4">
                <Star className="h-6 w-6 text-blue-500 mb-2" />
                <h4 className="text-white font-medium mb-1">Entry</h4>
                <p className="text-gray-400">
                  {event.ticketPrice > 0
                    ? `${event.ticketPrice} coins`
                    : 'Free'}
                </p>
              </div>
            </div>

            {/* Style Guide */}
            {event.styleGuide && (
              <div className="bg-gray-800/50 rounded-xl p-6 mb-6">
                <h3 className="text-white font-medium mb-4 flex items-center">
                  <Palette className="h-5 w-5 text-blue-500 mr-2" />
                  Style Guide
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-gray-400 text-sm mb-2">Dress Code</h4>
                    <div className="flex flex-wrap gap-2">
                      {event.styleGuide.dressCodes.map((code, index) => (
                        <span key={index} className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                          {code}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-gray-400 text-sm mb-2">Featured Brands</h4>
                    <div className="flex flex-wrap gap-2">
                      {event.styleGuide.brands.map((brand, index) => (
                        <span key={index} className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm">
                          {brand}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Cultural Context */}
            {event.culturalContext && (
              <div className="bg-gray-800/50 rounded-xl p-6">
                <h3 className="text-white font-medium mb-4 flex items-center">
                  <Globe className="h-5 w-5 text-blue-500 mr-2" />
                  Cultural Context
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-gray-400 text-sm mb-2">Region</h4>
                    <p className="text-white">{event.culturalContext.region}</p>
                  </div>
                  <div>
                    <h4 className="text-gray-400 text-sm mb-2">Cultural Elements</h4>
                    <div className="flex flex-wrap gap-2">
                      {event.culturalContext.traditions.map((tradition, index) => (
                        <span key={index} className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                          {tradition}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>

    </div>
  );
};

export default EventDetails;