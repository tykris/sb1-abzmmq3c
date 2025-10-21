import React, { useState } from 'react';
import { Settings, TrendingUp, DollarSign, Star, Zap, Pause, Play } from 'lucide-react';
import { AICommerceAgent } from '../types/marketplace';

interface AICommerceAgentCardProps {
  agent: AICommerceAgent;
  onToggle: (active: boolean) => void;
  onUpdateSettings: (settings: Partial<AICommerceAgent['settings']>) => void;
}

export const AICommerceAgentCard: React.FC<AICommerceAgentCardProps> = ({
  agent,
  onToggle,
  onUpdateSettings
}) => {
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState(agent.settings);

  const getAgentIcon = (type: AICommerceAgent['type']) => {
    switch (type) {
      case 'shop_for_me': return '🛍️';
      case 'resell_for_me': return '♻️';
      case 'negotiate_offers': return '🤝';
      case 'peer_matching': return '👥';
      case 'brand_engagement': return '🏢';
      default: return '🤖';
    }
  };

  const getAgentDescription = (type: AICommerceAgent['type']) => {
    switch (type) {
      case 'shop_for_me': return 'Finds and recommends items based on your taste, mood, and upcoming events';
      case 'resell_for_me': return 'Automatically lists unworn items and finds ideal buyers';
      case 'negotiate_offers': return 'Handles price negotiations and buyer communications';
      case 'peer_matching': return 'Connects you with users for trading and style exchanges';
      case 'brand_engagement': return 'Manages brand collaborations and sponsored opportunities';
      default: return 'AI-powered commerce assistant';
    }
  };

  const handleSaveSettings = () => {
    onUpdateSettings(settings);
    setShowSettings(false);
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-3xl">{getAgentIcon(agent.type)}</div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">{agent.name}</h3>
            <p className="text-sm text-gray-600">{getAgentDescription(agent.type)}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
          <button
            onClick={() => onToggle(!agent.isActive)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              agent.isActive
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {agent.isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{agent.isActive ? 'Active' : 'Paused'}</span>
          </button>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full mx-auto mb-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-lg font-bold text-gray-900">{agent.performance.totalRecommendations}</div>
          <div className="text-xs text-gray-600">Recommendations</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-full mx-auto mb-2">
            <DollarSign className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-lg font-bold text-gray-900">${agent.performance.totalEarnings}</div>
          <div className="text-xs text-gray-600">Earnings</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-full mx-auto mb-2">
            <Zap className="w-5 h-5 text-purple-600" />
          </div>
          <div className="text-lg font-bold text-gray-900">{agent.performance.totalResales}</div>
          <div className="text-xs text-gray-600">Resales</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-yellow-100 rounded-full mx-auto mb-2">
            <Star className="w-5 h-5 text-yellow-600" />
          </div>
          <div className="text-lg font-bold text-gray-900">{agent.performance.satisfactionScore || 'N/A'}</div>
          <div className="text-xs text-gray-600">Satisfaction</div>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="border-t border-gray-200 pt-6">
          <h4 className="font-semibold text-gray-900 mb-4">Agent Settings</h4>
          
          <div className="space-y-4">
            {/* Budget Range */}
            {agent.type === 'shop_for_me' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget Range
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={settings.budgetRange?.min || ''}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      budgetRange: {
                        min: parseInt(e.target.value) || 0,
                        max: prev.budgetRange?.max || 1000
                      }
                    }))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={settings.budgetRange?.max || ''}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      budgetRange: {
                        min: prev.budgetRange?.min || 0,
                        max: parseInt(e.target.value) || 1000
                      }
                    }))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
            )}

            {/* Resale Threshold */}
            {agent.type === 'resell_for_me' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Auto-list items not worn for (days)
                </label>
                <input
                  type="number"
                  value={settings.resaleThreshold || 90}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    resaleThreshold: parseInt(e.target.value) || 90
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            )}

            {/* Auto-listing Toggle */}
            {agent.type === 'resell_for_me' && (
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-medium text-gray-700">Auto-listing</span>
                  <p className="text-sm text-gray-600">Automatically list suggested items</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.autoListingEnabled || false}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    autoListingEnabled: e.target.checked
                  }))}
                  className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                />
              </div>
            )}

            {/* Negotiation Range */}
            {agent.type === 'negotiate_offers' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Auto-accept offers within (% of asking price)
                </label>
                <input
                  type="number"
                  min="50"
                  max="100"
                  value={settings.priceNegotiationRange || 85}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    priceNegotiationRange: parseInt(e.target.value) || 85
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            )}

            {/* Preferred Brands */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Brands
              </label>
              <input
                type="text"
                placeholder="Jacquemus, Bottega Veneta, Prada"
                value={settings.preferredBrands?.join(', ') || ''}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  preferredBrands: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Avoid Brands */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Avoid Brands
              </label>
              <input
                type="text"
                placeholder="Fast fashion brands to avoid"
                value={settings.avoidBrands?.join(', ') || ''}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  avoidBrands: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <button
              onClick={() => setShowSettings(false)}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveSettings}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Save Settings
            </button>
          </div>
        </div>
      )}

      {/* Last Active */}
      <div className="text-xs text-gray-500 mt-4">
        Last active: {agent.lastActiveAt.toLocaleDateString()}
      </div>
    </div>
  );
};