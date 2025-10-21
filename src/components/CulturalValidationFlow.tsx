import React, { useState, useEffect } from 'react';
import { Shield, Users, Eye, Award, Clock, CheckCircle, AlertTriangle, MessageCircle, Star, Globe, BookOpen } from 'lucide-react';
import { useCulturalSensitivity } from '../hooks/useCulturalSensitivity';

interface CulturalValidationFlowProps {
  contentId: string;
  povData: any;
  onValidationComplete: (result: any) => void;
  onEducationRequired: (moduleIds: string[]) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const CulturalValidationFlow: React.FC<CulturalValidationFlowProps> = ({
  contentId,
  povData,
  onValidationComplete,
  onEducationRequired,
  isOpen,
  onClose
}) => {
  const [validationState, setValidationState] = useState<any>(null);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    submitForValidation,
    checkValidationStatus,
    culturalAmbassadors,
    availableModules
  } = useCulturalSensitivity();

  useEffect(() => {
    if (isOpen) {
      startValidationProcess();
    }
  }, [isOpen]);

  const startValidationProcess = async () => {
    setIsProcessing(true);
    
    try {
      const validation = await submitForValidation(contentId, povData);
      setValidationState(validation);
      setCurrentLevel(validation.currentLevel);
      
      // Check if education is required
      if (validation.educationalModulesRequired.length > 0) {
        onEducationRequired(validation.educationalModulesRequired);
      }
      
      // If approved at Level 1, complete validation
      if (validation.finalDecision === 'approved') {
        onValidationComplete(validation);
      }
    } catch (error) {
      console.error('Validation failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const getLevelIcon = (level: number) => {
    switch (level) {
      case 1: return Eye;
      case 2: return Users;
      case 3: return Shield;
      case 4: return Award;
      default: return Eye;
    }
  };

  const getLevelName = (level: number) => {
    switch (level) {
      case 1: return 'AI Scan';
      case 2: return 'Community Vote';
      case 3: return 'Ambassador Review';
      case 4: return 'Cultural Council';
      default: return 'Unknown';
    }
  };

  const getLevelDescription = (level: number) => {
    switch (level) {
      case 1: return 'Automated cultural sensitivity analysis';
      case 2: return 'Community peer validation';
      case 3: return 'Expert cultural ambassador review';
      case 4: return 'Multi-expert cultural council decision';
      default: return '';
    }
  };

  const getLevelTimeframe = (level: number) => {
    switch (level) {
      case 1: return 'Instant';
      case 2: return '2 hours';
      case 3: return '24 hours';
      case 4: return '48 hours';
      default: return 'Unknown';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Cultural Validation</h2>
              <p className="text-gray-600">Ensuring respectful cultural representation</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Validation Levels */}
        <div className="p-6">
          <div className="space-y-4">
            {[1, 2, 3, 4].map((level) => {
              const IconComponent = getLevelIcon(level);
              const isActive = level === currentLevel;
              const isCompleted = level < currentLevel;
              const isPending = level > currentLevel;
              
              return (
                <div
                  key={level}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    isActive ? 'border-purple-500 bg-purple-50' :
                    isCompleted ? 'border-green-500 bg-green-50' :
                    'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      isActive ? 'bg-purple-500' :
                      isCompleted ? 'bg-green-500' :
                      'bg-gray-300'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle className="w-6 h-6 text-white" />
                      ) : (
                        <IconComponent className="w-6 h-6 text-white" />
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-gray-900">Level {level}: {getLevelName(level)}</h4>
                        <span className="text-sm text-gray-600">{getLevelTimeframe(level)}</span>
                      </div>
                      <p className="text-gray-600">{getLevelDescription(level)}</p>
                      
                      {isActive && isProcessing && (
                        <div className="mt-2 flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                          <span className="text-sm text-purple-600">Processing...</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Validation Result */}
          {validationState && !isProcessing && (
            <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <h4 className="font-bold text-gray-900">Validation Complete</h4>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Cultural Elements Detected:</span>
                  <span className="font-medium">{validationState.aiScanResult.detectedCulturalElements?.length || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sensitivity Level:</span>
                  <span className="font-medium capitalize">{validationState.aiScanResult.sensitivityLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Violations Found:</span>
                  <span className="font-medium">{validationState.aiScanResult.violations?.length || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Education Required:</span>
                  <span className="font-medium">{validationState.educationalModulesRequired.length > 0 ? 'Yes' : 'No'}</span>
                </div>
              </div>

              {validationState.finalDecision === 'approved' && (
                <div className="mt-4 p-3 bg-green-100 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="font-medium text-green-900">Content Approved for Publication</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Educational Modules Required */}
          {validationState?.educationalModulesRequired.length > 0 && (
            <div className="mt-6 p-6 bg-yellow-50 border border-yellow-200 rounded-xl">
              <div className="flex items-center space-x-2 mb-3">
                <BookOpen className="w-5 h-5 text-yellow-600" />
                <h4 className="font-bold text-yellow-900">Education Required</h4>
              </div>
              <p className="text-yellow-800 mb-4">
                Complete these cultural education modules before publishing your content:
              </p>
              <div className="space-y-2">
                {validationState.educationalModulesRequired.map((moduleId: string) => {
                  const module = availableModules.find(m => m.moduleId === moduleId);
                  return module ? (
                    <div key={moduleId} className="flex items-center justify-between p-3 bg-white rounded-lg">
                      <span className="font-medium text-gray-900">{module.title}</span>
                      <button className="bg-yellow-600 text-white px-3 py-1 rounded text-sm">
                        Start Module
                      </button>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center p-6 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            Cultural validation ensures respectful representation
          </div>
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="px-6 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Close
            </button>
            {validationState?.finalDecision === 'approved' && (
              <button
                onClick={() => onValidationComplete(validationState)}
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-colors font-medium"
              >
                Proceed to Publish
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};