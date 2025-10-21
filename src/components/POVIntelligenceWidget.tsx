import React, { useState } from 'react';
import { Brain, Sparkles, Clock, MapPin, Zap, X, Check, TrendingUp, Eye, Target, Lightbulb, Database, Cpu, Wifi, BarChart3 } from 'lucide-react';
import { usePOVIntelligence } from '../hooks/usePOVIntelligence';

interface POVIntelligenceWidgetProps {
  className?: string;
}

export const POVIntelligenceWidget: React.FC<POVIntelligenceWidgetProps> = ({ className = '' }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<'suggestions' | 'timing' | 'cultural'>('suggestions');
  
  const {
    povSuggestions,
    isAnalyzing,
    acceptSuggestion,
    dismissSuggestion,
    generatePOVSuggestions,
    requestMoreSuggestions
  } = usePOVIntelligence();

  const activeSuggestions = povSuggestions.filter(s => !s.expiresAt || s.expiresAt > new Date());

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case 'outfit_moment': return Eye;
      case 'cultural_event': return MapPin;
      case 'timing_optimization': return Clock;
      case 'context_enhancement': return Lightbulb;
      default: return Sparkles;
    }
  };

  const getSuggestionColor = (type: string) => {
    switch (type) {
      case 'outfit_moment': return 'from-purple-500 to-blue-500';
      case 'cultural_event': return 'from-blue-500 to-cyan-500';
      case 'timing_optimization': return 'from-green-500 to-emerald-500';
      case 'context_enhancement': return 'from-orange-500 to-red-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  if (activeSuggestions.length === 0 && !isAnalyzing) {
    return null; // Don't show widget if no suggestions
  }

  return (
    <div className={`glass-card hover-lift ${className}`}>
      {/* Compact Header */}
      {!isExpanded && (
        <button
          onClick={() => setIsExpanded(true)}
          className="w-full p-6 text-left premium-interactive"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-indigo-500 rounded-apple-2xl flex items-center justify-center shadow-floating premium-float">
                <Brain className="w-6 h-6 text-white drop-shadow-lg" />
              </div>
              <div>
                <h3 className="text-headline text-xl text-gray-900">POV Intelligence</h3>
                <p className="text-body-premium text-gray-600">
                  {isAnalyzing ? 'Analyzing your context...' : `${activeSuggestions.length} smart suggestions`}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              {activeSuggestions.length > 0 && (
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">{activeSuggestions.length}</span>
                </div>
              )}
              <Sparkles className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </button>
      )}

      {/* Expanded View */}
      {isExpanded && (
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-indigo-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-headline text-xl text-gray-900">POV Intelligence</h3>
                <p className="text-body-premium text-gray-600">AI-powered POV optimization</p>
              </div>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-2 text-gray-400 hover:text-gray-600 tesla-transition apple-hover"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex bg-gray-100 rounded-apple-xl p-1 mb-6">
            {[
              { id: 'suggestions', label: 'Smart Suggestions', icon: Lightbulb },
              { id: 'timing', label: 'Optimal Timing', icon: Clock },
              { id: 'cultural', label: 'Cultural Context', icon: MapPin }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as typeof activeTab)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-apple-lg tesla-transition ${
                  activeTab === id
                    ? 'bg-white text-gray-900 shadow-soft'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="space-y-4">
            {isAnalyzing ? (
              <div className="text-center py-8">
                <Brain className="w-12 h-12 text-indigo-600 mx-auto mb-4 animate-pulse" />
                <p className="text-gray-600">AI is analyzing your context for POV opportunities...</p>
              </div>
            ) : (
              <>
                {activeTab === 'suggestions' && (
                  <div className="space-y-4">
                    {activeSuggestions.map((suggestion) => {
                      const IconComponent = getSuggestionIcon(suggestion.type);
                      
                      return (
                        <div
                          key={suggestion.id}
                          className="glass-apple p-4 hover-lift"
                        >
                          <div className="flex items-start space-x-4">
                            <div className={`p-3 rounded-apple-xl ${getSuggestionColor(suggestion.type)} shadow-floating`}>
                              <IconComponent className="w-5 h-5 text-white" />
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-headline text-lg text-gray-900">{suggestion.title}</h4>
                                <div className="flex items-center space-x-1">
                                  <TrendingUp className="w-4 h-4 text-green-500" />
                                  <span className="text-sm font-medium text-green-600">
                                    {Math.round(suggestion.confidence * 100)}%
                                  </span>
                                </div>
                              </div>
                              
                              <p className="text-body-premium text-gray-600 mb-3">{suggestion.description}</p>
                              
                              {/* Reasoning */}
                              <div className="space-y-1 mb-4">
                                {suggestion.reasoning.map((reason, index) => (
                                  <div key={index} className="flex items-start space-x-2 text-sm text-gray-700">
                                    <div className="w-1 h-1 bg-indigo-500 rounded-full mt-2"></div>
                                    <span>{reason}</span>
                                  </div>
                                ))}
                              </div>

                              {/* Metadata */}
                              {suggestion.metadata && (
                                <div className="bg-indigo-50 rounded-apple-xl p-3 mb-4">
                                  {suggestion.metadata.engagementBoost && (
                                    <div className="flex items-center space-x-2 mb-2">
                                      <Target className="w-4 h-4 text-indigo-600" />
                                      <span className="text-sm font-medium text-indigo-900">
                                        TasteGraph™ Boost: +{suggestion.metadata.engagementBoost}% engagement
                                      </span>
                                    </div>
                                  )}
                                  {suggestion.metadata.loopMemoryScore && (
                                    <div className="flex items-center space-x-2 mb-2">
                                      <Brain className="w-4 h-4 text-purple-600" />
                                      <span className="text-sm font-medium text-purple-900">
                                        LOOP™ Memory Score: {suggestion.metadata.loopMemoryScore}
                                      </span>
                                    </div>
                                  )}
                                  {suggestion.metadata.tasteGraphAlignment && (
                                    <div className="flex items-center space-x-2 mb-2">
                                      <Sparkles className="w-4 h-4 text-blue-600" />
                                      <span className="text-sm font-medium text-blue-900">
                                        TasteGraph™ Alignment: {Math.round(suggestion.metadata.tasteGraphAlignment * 100)}%
                                      </span>
                                    </div>
                                  )}
                                  {suggestion.metadata?.tasteGraphSignals && (
                                    <div className="space-y-1">
                                      <div className="text-sm font-medium text-indigo-900">TasteGraph™ Signals:</div>
                                      <div className="flex flex-wrap gap-1">
                                        {suggestion.metadata.tasteGraphSignals.activeStyleNodes?.slice(0, 3).map((node: any, index: number) => (
                                          <span key={index} className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs">
                                            {typeof node === 'string' || typeof node === 'number' ? String(node) : 'Invalid Style'}
                                          </span>
                                        ))}
                                      </div>
                                      <div className="text-xs text-indigo-700">
                                        Clique+™ Influence: {Math.round(suggestion.metadata.tasteGraphSignals.cliqueInfluence * 100)}%
                                      </div>
                                    </div>
                                  )}
                                  {suggestion.metadata.optimalTiming && (
                                    <div className="flex items-center space-x-2 mb-2">
                                      <Clock className="w-4 h-4 text-green-600" />
                                      <span className="text-sm text-green-800">
                                        TasteGraph™ Peak: {suggestion.metadata.optimalTiming.time}
                                      </span>
                                    </div>
                                  )}
                                  {suggestion.metadata?.cloneCommerceReady && (
                                    <div className="bg-green-100 rounded-lg p-2 mt-2">
                                      <div className="text-sm font-medium text-green-900 mb-1">Clone Commerce™ Ready:</div>
                                      <div className="text-xs text-green-800">
                                        • Wardrobe items auto-tagged for cloning
                                      </div>
                                      <div className="text-xs text-green-800">
                                        • Resale opportunities identified
                                      </div>
                                      <div className="text-xs text-green-800">
                                        • Commerce links ready at publish
                                      </div>
                                    </div>
                                  )}
                                  {suggestion.metadata.culturalSignificance && (
                                    <div className="flex items-center space-x-2">
                                      <MapPin className="w-4 h-4 text-blue-600" />
                                      <span className="text-sm text-blue-800">
                                        {suggestion.metadata.culturalSignificance}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              )}

                              {/* Actions */}
                              <div className="flex space-x-3">
                                <button
                                  onClick={() => acceptSuggestion(suggestion.id)}
                                  className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-apple-xl hover:bg-indigo-700 tesla-transition font-medium shadow-floating hover:shadow-tesla"
                                >
                                  <Check className="w-4 h-4" />
                                  <span>Apply (+5 tokens)</span>
                                </button>
                                <button
                                  onClick={() => dismissSuggestion(suggestion.id)}
                                  className="px-4 py-2 text-gray-600 hover:text-gray-800 tesla-transition apple-hover"
                                >
                                  Dismiss
                                </button>
                              </div>

                              {/* Expiration */}
                              {suggestion.expiresAt && (
                                <div className="mt-3 text-xs text-gray-500">
                                  Expires {suggestion.expiresAt.toLocaleTimeString()}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {activeSuggestions.length === 0 && (
                      <div className="text-center py-8">
                        <Lightbulb className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <h4 className="text-headline text-lg text-gray-600 mb-2">No Active Suggestions</h4>
                        <p className="text-body-premium text-gray-500 mb-4">
                          AI is monitoring your context for POV opportunities
                        </p>
                        <button
                          onClick={generatePOVSuggestions}
                          className="bg-indigo-600 text-white px-6 py-3 rounded-apple-xl hover:bg-indigo-700 tesla-transition font-medium"
                        >
                          Refresh Suggestions
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'timing' && (
                  <div className="space-y-4">
                    <div className="glass-apple p-4">
                      <div className="flex items-center space-x-3 mb-4">
                        <Clock className="w-6 h-6 text-green-600" />
                        <h4 className="text-headline text-lg text-gray-900">Optimal POV Timing</h4>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-green-50 rounded-apple-xl">
                          <div>
                            <div className="font-medium text-green-900">Clique+™ Peak Activity</div>
                            <div className="text-sm text-green-700">7:00 PM - 9:00 PM (Your Network)</div>
                          </div>
                          <div className="text-green-600 font-bold">+34%</div>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-apple-xl">
                          <div>
                            <div className="font-medium text-blue-900">Clone Velocity Window</div>
                            <div className="text-sm text-blue-700">6:00 PM - 8:00 PM (1.4x faster spread)</div>
                          </div>
                          <div className="text-blue-600 font-bold">+42%</div>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-purple-50 rounded-apple-xl">
                          <div>
                            <div className="font-medium text-purple-900">Regional Traffic Peak</div>
                            <div className="text-sm text-purple-700">8:00 AM, 6:00 PM (Multi-timezone)</div>
                          </div>
                          <div className="text-purple-600 font-bold">+56%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'cultural' && (
                  <div className="space-y-4">
                    <>
                    <div className="glass-apple p-4">
                      <div className="flex items-center space-x-3 mb-4">
                        <MapPin className="w-6 h-6 text-blue-600" />
                        <h4 className="text-headline text-lg text-gray-900">Cultural Context AI</h4>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-blue-50 rounded-apple-xl">
                          <div className="font-medium text-blue-900 mb-1">Location Detected: Milan, Italy</div>
                          <div className="text-sm text-blue-800">
                            Global fashion capital with rich artisanal heritage
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                              Fashion heritage
                            </span>
                          </div>
                        </div>
                        
                        <div className="p-3 bg-green-50 rounded-apple-xl">
                          <div className="font-medium text-green-900 mb-1">Cultural Sensitivity: High</div>
                          <div className="text-sm text-green-800">
                            Your POV approach respects cultural traditions
                          </div>
                        </div>
                        
                        <div className="p-3 bg-purple-50 rounded-apple-xl">
                          <div className="font-medium text-purple-900 mb-1">Face Pin™ Status: Verified</div>
                          <div className="text-sm text-purple-800">
                            Face Pin™ verified + cultural context provided
                          </div>
                          
                          <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-apple-xl">
                            <div>
                              <div className="font-medium text-yellow-900">Adaptive Scheduling</div>
                              <div className="text-sm text-yellow-700">Auto-publish at optimal time</div>
                            </div>
                            <button className="bg-yellow-600 text-white px-3 py-1 rounded-lg text-xs font-medium">
                              Enable
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    </>
                  </div>
                )}
              </>
            )}
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-700">Backend Services</span>
                <div className="flex items-center space-x-2">
                  <div className="text-sm font-medium text-green-900 mb-1">✨ Experience Outcome Achieved</div>
                  <Wifi className="w-3 h-3 text-green-500" />
                  <span className="text-xs text-gray-600">Frictionless shopping ✓ • Auto creator monetization ✓ • Verified cultural assets ✓</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-white rounded p-2">
                    <div className="flex items-center space-x-1 mb-1">
                      <Brain className="w-3 h-3 text-purple-600" />
                      <span className="font-medium text-purple-800">TasteGraph™</span>
                    </div>
                    <div className="text-gray-600">Cultural Intelligence</div>
                    <div className="text-green-600 font-medium">✓ Processing</div>
                  </div>
                  <div className="bg-white rounded p-2">
                    <div className="flex items-center space-x-1 mb-1">
                      <Cpu className="w-3 h-3 text-blue-600" />
                      <span className="font-medium text-blue-800">LOOP™ Memory</span>
                    </div>
                    <div className="text-gray-600">Content Indexing</div>
                    <div className="text-green-600 font-medium">✓ Ready</div>
                  </div>
                  <div className="bg-white rounded p-2">
                    <div className="flex items-center space-x-1 mb-1">
                      <BarChart3 className="w-3 h-3 text-green-600" />
                      <span className="font-medium text-green-800">Analytics</span>
                    </div>
                    <div className="text-gray-600">Real-time Tracking</div>
                    <div className="text-green-600 font-medium">✓ Live</div>
                  </div>
                  <div className="bg-white rounded p-2">
                    <div className="flex items-center space-x-1 mb-1">
                      <Database className="w-3 h-3 text-orange-600" />
                      <span className="font-medium text-orange-800">Smart Contracts</span>
                    </div>
                    <div className="text-gray-600">Rights Management</div>
                    <div className="text-orange-600 font-medium">⏳ Standby</div>
                  </div>
                </div>
                <button
                  onClick={requestMoreSuggestions}
                  className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-xs font-medium"
                >
                  Request More Suggestions
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};