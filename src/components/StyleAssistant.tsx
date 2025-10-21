import React, { useState } from 'react';
import { Sparkles, MessageCircle, Send, Loader, Lightbulb, Heart, Star } from 'lucide-react';
import { useAIRecommendations } from '../hooks/useAIRecommendations';
import { StyleAssistRequest, RecommendationResult } from '../types/recommendations';
import { useInteractionTracker } from '../hooks/useInteractionTracker';

interface StyleAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StyleAssistant: React.FC<StyleAssistantProps> = ({ isOpen, onClose }) => {
  const [message, setMessage] = useState('');
  const [conversation, setConversation] = useState<Array<{
    type: 'user' | 'assistant';
    content: string;
    recommendations?: RecommendationResult[];
    timestamp: Date;
  }>>([]);
  const [isTyping, setIsTyping] = useState(false);

  const { getStyleAssist } = useAIRecommendations();
  const { trackInteraction } = useInteractionTracker();

  const quickPrompts = [
    "What should I wear to a work meeting?",
    "Help me find something for date night",
    "I need a creative outfit for an art gallery",
    "What's trending in minimalist fashion?",
    "Show me cultural fashion from around the world"
  ];

  const handleSendMessage = async (text: string = message) => {
    if (!text.trim()) return;

    const userMessage = {
      type: 'user' as const,
      content: text,
      timestamp: new Date()
    };

    setConversation(prev => [...prev, userMessage]);
    setMessage('');
    setIsTyping(true);

    // Track style assist usage
    trackInteraction('style_assistant', 'folder', 'search', {
      searchQuery: text
    });

    try {
      // Parse the message to extract context
      const request: StyleAssistRequest = {
        type: 'inspiration',
        context: {
          mood: extractMood(text),
          occasion: extractOccasion(text),
          timeConstraint: 'detailed'
        }
      };

      const response = await getStyleAssist(request);

      setTimeout(() => {
        const assistantMessage = {
          type: 'assistant' as const,
          content: response.reasoning,
          recommendations: response.recommendations,
          timestamp: new Date()
        };

        setConversation(prev => [...prev, assistantMessage]);
        setIsTyping(false);
      }, 1500);

    } catch (error) {
      setIsTyping(false);
      const errorMessage = {
        type: 'assistant' as const,
        content: "I'm having trouble processing your request right now. Please try again!",
        timestamp: new Date()
      };
      setConversation(prev => [...prev, errorMessage]);
    }
  };

  const extractMood = (text: string): string | undefined => {
    const moodKeywords = {
      confident: ['confident', 'bold', 'powerful', 'strong'],
      creative: ['creative', 'artistic', 'unique', 'expressive'],
      romantic: ['romantic', 'date', 'intimate', 'soft'],
      professional: ['work', 'meeting', 'professional', 'business'],
      playful: ['fun', 'playful', 'casual', 'relaxed']
    };

    for (const [mood, keywords] of Object.entries(moodKeywords)) {
      if (keywords.some(keyword => text.toLowerCase().includes(keyword))) {
        return mood;
      }
    }
    return undefined;
  };

  const extractOccasion = (text: string): string | undefined => {
    const occasionKeywords = {
      'work': ['work', 'meeting', 'office', 'professional'],
      'date-night': ['date', 'romantic', 'dinner'],
      'party': ['party', 'celebration', 'event'],
      'casual': ['casual', 'everyday', 'relaxed'],
      'cultural-events': ['gallery', 'museum', 'cultural', 'art']
    };

    for (const [occasion, keywords] of Object.entries(occasionKeywords)) {
      if (keywords.some(keyword => text.toLowerCase().includes(keyword))) {
        return occasion;
      }
    }
    return undefined;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl h-[600px] flex flex-col border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Style Assistant</h2>
              <p className="text-sm text-gray-600">Frictionless shopping • Cultural discovery • Instant monetization</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Conversation */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {conversation.length === 0 && (
            <div className="text-center py-8">
              <Sparkles className="w-16 h-16 text-purple-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Hi! I'm your AI Style Assistant
              </h3>
              <p className="text-gray-600 mb-6">
                I help you discover and shop cultural moments instantly. Ask about style, find shoppable content, or explore cultural fashion from around the world!
              </p>
              
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Try asking:</p>
                {quickPrompts.slice(0, 3).map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() => handleSendMessage(prompt)}
                    className="block w-full text-left px-4 py-2 bg-purple-50 hover:bg-purple-100 rounded-lg text-sm text-purple-700 transition-colors"
                  >
                    "{prompt}"
                  </button>
                ))}
              </div>
              
              <div className="mt-6 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                <div className="text-sm font-medium text-green-900 mb-1">✨ New: Frictionless Shopping</div>
                <div className="text-xs text-green-700">
                  Shop directly from cultural moments • Instant creator support • Transparent sourcing
                </div>
              </div>
            </div>
          )}

          {conversation.map((msg, index) => (
            <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] ${
                msg.type === 'user' 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-100 text-gray-900'
              } rounded-2xl px-4 py-3`}>
                <p className="text-sm">{msg.content}</p>
                
                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="mt-4 space-y-3">
                    <p className="text-xs font-medium opacity-80">Recommendations:</p>
                    {msg.recommendations.slice(0, 3).map((rec) => (
                      <div key={rec.id} className="bg-white bg-opacity-10 rounded-lg p-3">
                        <div className="flex items-start space-x-3">
                          <img
                            src={rec.metadata.imageUrl}
                            alt={rec.metadata.title}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-sm">{rec.metadata.title}</h4>
                            <p className="text-xs opacity-80 mt-1">{rec.metadata.description}</p>
                            <div className="flex items-center mt-2 space-x-2">
                              <Star className="w-3 h-3" />
                              <span className="text-xs">{Math.round(rec.score * 100)}% match</span>
                              {rec.metadata.price && (
                                <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                                  ${rec.metadata.price}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-2xl px-4 py-3 flex items-center space-x-2">
                <Loader className="w-4 h-4 animate-spin text-purple-600" />
                <span className="text-sm text-gray-600">
                  {Math.random() > 0.5 ? 'Wardrobe AI™ scanning products...' : 'TasteGraph™ analyzing preferences...'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Prompts */}
        {conversation.length === 0 && (
          <div className="px-6 py-2 border-t border-gray-100">
            <div className="flex flex-wrap gap-2">
              {quickPrompts.slice(3).map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => handleSendMessage(prompt)}
                  className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-xs text-gray-700 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-6 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask about style, fashion, or what to wear..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              disabled={isTyping}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!message.trim() || isTyping}
              className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};