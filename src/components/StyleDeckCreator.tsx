import React, { useState } from 'react';
import { Plus, X, Image, Sparkles, Save, Eye, EyeOff } from 'lucide-react';
import { StyleDeck, StyleDeckItem } from '../types/tasteLab';

interface StyleDeckCreatorProps {
  onCreateDeck: (deck: Omit<StyleDeck, 'id' | 'createdAt' | 'updatedAt' | 'likes' | 'saves'>) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const StyleDeckCreator: React.FC<StyleDeckCreatorProps> = ({
  onCreateDeck,
  isOpen,
  onClose
}) => {
  const [deckData, setDeckData] = useState({
    name: '',
    description: '',
    theme: '',
    isPublic: true,
    mood: '',
    occasion: [] as string[],
    culturalInfluence: '',
    tags: [] as string[]
  });
  const [items, setItems] = useState<StyleDeckItem[]>([]);
  const [newTag, setNewTag] = useState('');

  // Mock available content for demonstration
  const availableContent = [
    {
      id: 'content_1',
      title: 'Milan Street Style',
      imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
      type: 'content' as const
    },
    {
      id: 'content_2',
      title: 'Tokyo Rooftop Aesthetic',
      imageUrl: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
      type: 'content' as const
    },
    {
      id: 'product_1',
      title: 'Minimalist Gold Necklace',
      imageUrl: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
      type: 'product' as const
    }
  ];

  const themes = [
    'Minimalist Luxury',
    'Cultural Fusion',
    'Street Style Evolution',
    'Romantic Elegance',
    'Bold & Experimental',
    'Sustainable Fashion',
    'Vintage Revival'
  ];

  const moods = ['Confident', 'Creative', 'Romantic', 'Professional', 'Playful', 'Sophisticated'];
  const occasions = ['Work', 'Date Night', 'Party', 'Travel', 'Cultural Events', 'Casual'];

  const handleAddItem = (content: typeof availableContent[0]) => {
    const newItem: StyleDeckItem = {
      id: `item_${Date.now()}`,
      type: content.type,
      contentId: content.id,
      title: content.title,
      imageUrl: content.imageUrl,
      position: items.length
    };
    setItems([...items, newItem]);
  };

  const handleRemoveItem = (itemId: string) => {
    setItems(items.filter(item => item.id !== itemId));
  };

  const handleAddTag = () => {
    if (newTag.trim() && !deckData.tags.includes(newTag.trim())) {
      setDeckData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setDeckData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  };

  const handleOccasionToggle = (occasion: string) => {
    setDeckData(prev => ({
      ...prev,
      occasion: prev.occasion.includes(occasion)
        ? prev.occasion.filter(o => o !== occasion)
        : [...prev.occasion, occasion]
    }));
  };

  const handleSubmit = () => {
    if (!deckData.name.trim() || items.length === 0) return;

    const coverImage = items[0]?.imageUrl || 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg';

    onCreateDeck({
      ...deckData,
      items,
      coverImage,
      userId: 'demo-user' // In production, this would come from context
    });

    // Reset form
    setDeckData({
      name: '',
      description: '',
      theme: '',
      isPublic: true,
      mood: '',
      occasion: [],
      culturalInfluence: '',
      tags: []
    });
    setItems([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Create Style Deck</h2>
              <p className="text-sm text-gray-600">Curate your perfect style collection</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Deck Details */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Deck Name *
                </label>
                <input
                  type="text"
                  value={deckData.name}
                  onChange={(e) => setDeckData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="My Minimalist Collection"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={deckData.description}
                  onChange={(e) => setDeckData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your style deck..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Theme
                </label>
                <select
                  value={deckData.theme}
                  onChange={(e) => setDeckData(prev => ({ ...prev, theme: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select a theme</option>
                  {themes.map(theme => (
                    <option key={theme} value={theme}>{theme}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mood
                </label>
                <select
                  value={deckData.mood}
                  onChange={(e) => setDeckData(prev => ({ ...prev, mood: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select a mood</option>
                  {moods.map(mood => (
                    <option key={mood} value={mood.toLowerCase()}>{mood}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Occasions
                </label>
                <div className="flex flex-wrap gap-2">
                  {occasions.map(occasion => (
                    <button
                      key={occasion}
                      onClick={() => handleOccasionToggle(occasion.toLowerCase())}
                      className={`px-3 py-1 rounded-full text-sm transition-colors ${
                        deckData.occasion.includes(occasion.toLowerCase())
                          ? 'bg-purple-100 text-purple-700 border border-purple-300'
                          : 'bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200'
                      }`}
                    >
                      {occasion}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags
                </label>
                <div className="flex space-x-2 mb-2">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                    placeholder="Add a tag"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button
                    onClick={handleAddTag}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {deckData.tags.map(tag => (
                    <span
                      key={tag}
                      className="inline-flex items-center space-x-1 bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-sm"
                    >
                      <span>{tag}</span>
                      <button
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-purple-900"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setDeckData(prev => ({ ...prev, isPublic: !prev.isPublic }))}
                  className="flex items-center space-x-2"
                >
                  {deckData.isPublic ? (
                    <Eye className="w-5 h-5 text-purple-600" />
                  ) : (
                    <EyeOff className="w-5 h-5 text-gray-600" />
                  )}
                  <span className="text-sm font-medium text-gray-700">
                    {deckData.isPublic ? 'Public' : 'Private'}
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column - Content Selection */}
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Add Content</h4>
                <div className="grid grid-cols-2 gap-3">
                  {availableContent.map(content => (
                    <button
                      key={content.id}
                      onClick={() => handleAddItem(content)}
                      className="relative group rounded-lg overflow-hidden border-2 border-gray-200 hover:border-purple-300 transition-colors"
                    >
                      <img
                        src={content.imageUrl}
                        alt={content.title}
                        className="w-full h-24 object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                        <Plus className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="p-2">
                        <div className="text-xs font-medium text-gray-900 truncate">
                          {content.title}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">
                  Selected Items ({items.length})
                </h4>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-12 h-12 rounded object-cover"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-sm text-gray-900">{item.title}</div>
                        <div className="text-xs text-gray-600 capitalize">{item.type}</div>
                      </div>
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  {items.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Image className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No items selected</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center p-6 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            {items.length > 0 && `${items.length} items selected`}
          </div>
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="px-6 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!deckData.name.trim() || items.length === 0}
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
            >
              <Save className="w-4 h-4" />
              <span>Create Deck (+15 tokens)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};