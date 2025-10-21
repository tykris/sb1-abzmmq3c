import React, { useState } from 'react';
import { Camera, Eye, Sparkles, Users, Globe, Target, X, Upload, Mic, MicOff, Video, VideoOff, Film } from 'lucide-react';
import { POVContextAnalyzer } from './POVContextAnalyzer';
import { POVPerformancePredictor } from './POVPerformancePredictor';
import { usePOVIntelligence } from '../hooks/usePOVIntelligence';
import { CulturalValidationFlow } from './CulturalValidationFlow';
import { CulturalSensitivityWidget } from './CulturalSensitivityWidget';
import { useCulturalSensitivity } from '../hooks/useCulturalSensitivity';

interface POVCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  onCreatePOV: (povData: any) => void;
}

export const POVCreator: React.FC<POVCreatorProps> = ({ isOpen, onClose, onCreatePOV }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingMode, setRecordingMode] = useState<'video' | 'audio' | 'photo'>('video');
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [showAIInsights, setShowAIInsights] = useState(false);
  const [showCulturalValidation, setShowCulturalValidation] = useState(false);
  const [culturalValidationRequired, setCulturalValidationRequired] = useState(false);
  
  const { optimizePOVContent } = usePOVIntelligence();
  const { scanPOVConcept } = useCulturalSensitivity();
  
  const [povData, setPovData] = useState({
    title: '',
    description: '',
    povType: 'authentic_experience' as const,
    culturalContext: {
      location: '',
      event: '',
      significance: ''
    },
    tags: [] as string[],
    isShoppable: false,
    wardrobeItems: [] as string[],
    eventFolder: '',
    privacyLevel: 'public' as 'public' | 'followers' | 'private'
  });

  const povTypes = [
    {
      id: 'pov_story',
      name: 'POV Story',
      description: '9:16 vertical story with interactive elements',
      icon: Film,
      color: 'from-purple-500 to-blue-500',
      examples: ['POV: A day in my life in Tokyo', 'POV: Getting ready for Paris Fashion Week'],
      isStoryFormat: true
    },
    {
      id: 'authentic_experience',
      name: 'Authentic Experience',
      description: 'Real moments, verified by Face Pin™',
      icon: Eye,
      color: 'from-green-500 to-emerald-500',
      examples: ['POV: You\'re trying on vintage Chanel', 'POV: You\'re at a traditional tea ceremony']
    },
    {
      id: 'cultural_moment',
      name: 'Cultural Moment',
      description: 'Immersive cultural storytelling',
      icon: Globe,
      color: 'from-blue-500 to-cyan-500',
      examples: ['POV: You\'re learning Adire dyeing in Lagos', 'POV: You\'re at a Kyoto temple ceremony']
    },
    {
      id: 'fashion_week',
      name: 'Fashion Week',
      description: 'Exclusive fashion event access',
      icon: Sparkles,
      color: 'from-blue-500 to-orange-500',
      examples: ['POV: You\'re backstage at Milan Fashion Week', 'POV: You\'re sitting front row at Prada']
    },
    {
      id: 'behind_scenes',
      name: 'Behind the Scenes',
      description: 'Exclusive access content',
      icon: Camera,
      color: 'from-orange-500 to-red-500',
      examples: ['POV: You\'re in the designer\'s studio', 'POV: You\'re at a photoshoot']
    },
    {
      id: 'unboxing',
      name: 'Unboxing Experience',
      description: 'First-person product reveals',
      icon: Target,
      color: 'from-yellow-500 to-orange-500',
      examples: ['POV: You just got early access sneakers', 'POV: You\'re unboxing limited edition items']
    }
  ];

  const handleCreatePOV = () => {
    onCreatePOV({
      ...povData,
      id: `pov_${Date.now()}`,
      createdAt: new Date(),
      authenticityScore: povData.povType === 'authentic_experience' ? 95 : 85,
      facePinVerified: povData.povType === 'authentic_experience',
      cloneableItems: povData.wardrobeItems.length
    });
    
    // Reset form
    setPovData({
      title: '',
      description: '',
      povType: 'authentic_experience',
      culturalContext: { location: '', event: '', significance: '' },
      tags: [],
      isShoppable: false,
      wardrobeItems: [],
      eventFolder: '',
      privacyLevel: 'public'
    });
    setCurrentStep(1);
    onClose();
  };

  const handleCulturalValidation = async () => {
    try {
      const scan = await scanPOVConcept(povData);
      if (scan.violations.length > 0 || scan.educationalModules.length > 0) {
        setCulturalValidationRequired(true);
        setShowCulturalValidation(true);
      } else {
        // Proceed with creation if no issues
        handleCreatePOV();
      }
    } catch (error) {
      console.error('Cultural validation failed:', error);
      // Allow creation but with warning
      handleCreatePOV();
    }
  };

  const handleValidationComplete = (result: any) => {
    setShowCulturalValidation(false);
    setCulturalValidationRequired(false);
    if (result.finalDecision === 'approved') {
      handleCreatePOV();
    }
  };

  const handleEducationRequired = (moduleIds: string[]) => {
    console.log('Education required for modules:', moduleIds);
    // In production, this would redirect to education modules
  };

  const handleContextUpdate = (analysis: any) => {
    setAiAnalysis(analysis);
    if (analysis.context) {
      setPovData(prev => ({
        ...prev,
        culturalContext: {
          location: analysis.context.location,
          event: prev.culturalContext.event,
          significance: analysis.context.culturalSignificance
        }
      }));
    }
  };

  const handleOptimizationApply = (optimizations: any) => {
    setPovData(prev => ({
      ...prev,
      title: optimizations.title,
      culturalContext: {
        ...prev.culturalContext,
        ...optimizations.culturalContext
      }
    }));
    setShowAIInsights(false);
  };

  const renderStep1 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-3xl font-light text-gray-900 mb-4 tracking-tight">Choose Your POV Style</h3>
        <p className="text-lg text-gray-600 font-light">How do you want to share this cultural moment?</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {povTypes.map((type) => {
          const IconComponent = type.icon;
          const isSelected = povData.povType === type.id;
          
          return (
            <button
              key={type.id}
              onClick={() => setPovData(prev => ({ ...prev, povType: type.id as any }))}
              className={`p-8 rounded-apple-3xl border-2 tesla-transition text-left hover-lift ${
                isSelected
                  ? 'border-purple-500 bg-purple-50 shadow-tesla'
                  : 'border-gray-200 hover:border-gray-300 bg-white shadow-apple hover:shadow-floating'
              }`}
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className={`p-4 rounded-apple-2xl bg-gradient-to-br ${type.color} shadow-floating`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className={`text-headline text-xl mb-2 ${
                    isSelected ? 'text-purple-900' : 'text-gray-900'
                  }`}>
                    {type.name}
                  </h4>
                  <p className={`text-body-premium ${
                    isSelected ? 'text-purple-700' : 'text-gray-600'
                  }`}>
                    {type.description}
                  </p>
                </div>
              </div>
              
              <div className="space-y-2">
                <h5 className="text-sm font-bold text-gray-700">Examples:</h5>
                {type.examples.map((example, index) => (
                  <div key={index} className={`text-sm p-3 rounded-apple-xl ${
                    isSelected ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {example}
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-3xl font-light text-gray-900 mb-4 tracking-tight">Add Cultural Context</h3>
        <p className="text-lg text-gray-600 font-light">Help others understand the significance of this moment</p>
      </div>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">POV Title *</label>
          <input
            type="text"
            value={povData.title}
            onChange={(e) => setPovData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="POV: You're trying on vintage Chanel at a Parisian flea market"
            className="w-full px-6 py-4 border-2 border-gray-200 rounded-apple-2xl focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 tesla-transition bg-white shadow-soft text-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea
            value={povData.description}
            onChange={(e) => setPovData(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Share the story behind this cultural moment..."
            rows={4}
            className="w-full px-6 py-4 border-2 border-gray-200 rounded-apple-2xl focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 tesla-transition bg-white shadow-soft"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input
              type="text"
              value={povData.culturalContext.location}
              onChange={(e) => setPovData(prev => ({
                ...prev,
                culturalContext: { ...prev.culturalContext, location: e.target.value }
              }))}
              placeholder="Milan Fashion Week"
              className="w-full px-4 py-3 border border-gray-300 rounded-apple-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event</label>
            <input
              type="text"
              value={povData.culturalContext.event}
              onChange={(e) => setPovData(prev => ({
                ...prev,
                culturalContext: { ...prev.culturalContext, event: e.target.value }
              }))}
              placeholder="Prada Spring 2024 Show"
              className="w-full px-4 py-3 border border-gray-300 rounded-apple-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cultural Significance</label>
            <input
              type="text"
              value={povData.culturalContext.significance}
              onChange={(e) => setPovData(prev => ({
                ...prev,
                culturalContext: { ...prev.culturalContext, significance: e.target.value }
              }))}
              placeholder="Front row exclusive access"
              className="w-full px-4 py-3 border border-gray-300 rounded-apple-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* POV Features */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-3xl p-8 border border-purple-200">
          <h4 className="text-headline text-xl text-gray-900 mb-6">POV Features</h4>
          
          <div className="space-y-4">
            <label className="flex items-center space-x-4 cursor-pointer">
              <input
                type="checkbox"
                checked={povData.isShoppable}
                onChange={(e) => setPovData(prev => ({ ...prev, isShoppable: e.target.checked }))}
                className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              />
              <div>
                <span className="font-medium text-gray-900">Make Shoppable</span>
                <p className="text-sm text-gray-600">Tag items for instant cloning and purchasing</p>
              </div>
            </label>
            
            <label className="flex items-center space-x-4 cursor-pointer">
              <input
                type="checkbox"
                checked={!!povData.eventFolder}
                onChange={(e) => setPovData(prev => ({ 
                  ...prev, 
                  eventFolder: e.target.checked ? 'auto_generated' : '' 
                }))}
                className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              />
              <div>
                <span className="font-medium text-gray-900">Multi-POV Event</span>
                <p className="text-sm text-gray-600">Connect with other POVs from the same event</p>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* AI Context Analysis */}
      {showAIInsights && (
        <div className="mt-6">
          <POVContextAnalyzer
            povData={{
              title: povData.title,
              description: povData.description,
              location: povData.culturalContext.location,
              event: povData.culturalContext.event,
              tags: povData.tags
            }}
            onContextUpdate={handleContextUpdate}
          />
        </div>
      )}

      {/* Performance Prediction */}
      {showAIInsights && povData.title && (
        <div className="mt-4">
          <POVPerformancePredictor
            povData={povData}
            onOptimizationApply={handleOptimizationApply}
          />
        </div>
      )}

      {/* AI Insights Toggle */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <button
          onClick={() => setShowAIInsights(!showAIInsights)}
          className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 tesla-transition"
        >
          <Sparkles className="w-4 h-4" />
          <span className="font-medium">
            {showAIInsights ? 'Hide' : 'Show'} AI Insights
          </span>
        </button>
      </div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-apple-3xl shadow-premium w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between p-8 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-apple-2xl flex items-center justify-center shadow-floating">
              <Eye className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-display text-2xl text-gray-900">Create POV</h2>
              <p className="text-body-premium text-gray-600">Share your authentic cultural perspective</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 tesla-transition apple-hover"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-8 py-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium tesla-transition ${
                  currentStep >= step
                    ? 'bg-purple-600 text-white shadow-floating'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`w-16 h-1 mx-4 rounded-full tesla-transition ${
                    currentStep > step ? 'bg-purple-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 text-sm text-gray-600">
            Step {currentStep}: {
              currentStep === 1 ? 'Choose POV Style' :
              currentStep === 2 ? 'Add Context' :
              'Record & Share'
            }
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && (
            <div className="space-y-8">
              <div className="text-center">
                <h3 className="text-3xl font-light text-gray-900 mb-4 tracking-tight">Record Your POV</h3>
                <p className="text-lg text-gray-600 font-light">Capture your authentic cultural moment</p>
                
                {/* Cultural Sensitivity Widget */}
                <div className="mt-6">
                  <CulturalSensitivityWidget
                    povData={povData}
                    onEducationRequired={handleEducationRequired}
                    onValidationComplete={(result) => {
                      console.log('Cultural validation result:', result);
                    }}
                  />
                </div>
                
                {/* AI Optimization Summary */}
                {aiAnalysis && (
                  <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-apple-2xl p-4">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      <span className="font-medium text-indigo-900">AI Optimized POV</span>
                    </div>
                    <div className="text-sm text-indigo-800">
                      Authenticity: {Math.round(aiAnalysis.authenticityScore * 100)}% • 
                      Cultural Context: {aiAnalysis.context ? 'Added' : 'Pending'} • 
                      Performance: Optimized
                    </div>
                  </div>
                )}
              </div>
              
              {/* Recording Interface */}
              <div className="bg-gradient-to-r from-gray-900 to-black rounded-apple-3xl p-8 text-white">
                <div className="flex items-center justify-center space-x-8 mb-8">
                  <button
                    onClick={() => setRecordingMode('video')}
                    className={`flex items-center space-x-3 px-6 py-4 rounded-apple-2xl tesla-transition ${
                      recordingMode === 'video' ? 'bg-white/20' : 'bg-white/10 hover:bg-white/15'
                    }`}
                  >
                    <Video className="w-6 h-6" />
                    <span className="font-medium">Video POV</span>
                  </button>
                  
                  <button
                    onClick={() => setRecordingMode('photo')}
                    className={`flex items-center space-x-3 px-6 py-4 rounded-apple-2xl tesla-transition ${
                      recordingMode === 'photo' ? 'bg-white/20' : 'bg-white/10 hover:bg-white/15'
                    }`}
                  >
                    <Camera className="w-6 h-6" />
                    <span className="font-medium">Photo POV</span>
                  </button>
                </div>
                
                <div className="text-center">
                  <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 hover:bg-white/20 tesla-transition cursor-pointer">
                    {isRecording ? (
                      <div className="w-16 h-16 bg-red-500 rounded-apple-lg animate-pulse" />
                    ) : (
                      <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                        <Camera className="w-10 h-10 text-gray-900" />
                      </div>
                    )}
                  </div>
                  
                  <button
                    onClick={() => setIsRecording(!isRecording)}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-4 rounded-apple-2xl hover:from-purple-700 hover:to-blue-700 tesla-transition font-medium shadow-tesla hover:shadow-premium"
                  >
                    {isRecording ? 'Stop Recording' : 'Start Recording'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center p-8 border-t border-gray-200">
          <button
            onClick={() => currentStep > 1 ? setCurrentStep(currentStep - 1) : onClose()}
            className="px-8 py-3 text-gray-600 hover:text-gray-900 tesla-transition font-medium apple-hover"
          >
            {currentStep > 1 ? 'Previous' : 'Cancel'}
          </button>
          
          {currentStep < 3 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              disabled={currentStep === 1 && !povData.povType}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-3 rounded-apple-2xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed tesla-transition font-medium shadow-tesla hover:shadow-premium"
            >
              Next
            </button>
          ) : (
            <button
              onClick={culturalValidationRequired ? handleCulturalValidation : handleCreatePOV}
              disabled={!povData.title.trim()}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-3 rounded-apple-2xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed tesla-transition font-medium shadow-tesla hover:shadow-premium"
            >
              {culturalValidationRequired ? 'Validate & Share POV' : 'Share POV'}
            </button>
          )}
        </div>
      </div>
      
      {/* Cultural Validation Flow */}
      <CulturalValidationFlow
        contentId={`pov_${Date.now()}`}
        povData={povData}
        isOpen={showCulturalValidation}
        onClose={() => setShowCulturalValidation(false)}
        onValidationComplete={handleValidationComplete}
        onEducationRequired={handleEducationRequired}
      />
    </div>
  );
};