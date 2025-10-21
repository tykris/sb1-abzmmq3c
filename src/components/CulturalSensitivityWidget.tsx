import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, CheckCircle, Globe, BookOpen, Users, Star, X } from 'lucide-react';
import { useCulturalSensitivity } from '../hooks/useCulturalSensitivity';

interface CulturalSensitivityWidgetProps {
  povData?: any;
  onEducationRequired?: (moduleIds: string[]) => void;
  onValidationComplete?: (result: any) => void;
  className?: string;
}

export const CulturalSensitivityWidget: React.FC<CulturalSensitivityWidgetProps> = ({
  povData,
  onEducationRequired,
  onValidationComplete,
  className = ''
}) => {
  const [scanResult, setScanResult] = useState<any>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [contextPrompts, setContextPrompts] = useState<any[]>([]);

  const {
    scanPOVConcept,
    generateCulturalContextPrompts,
    detectSacredContent,
    generateAttributionSuggestions,
    culturalAmbassadors,
    availableModules
  } = useCulturalSensitivity();

  useEffect(() => {
    if (povData) {
      runCulturalScan();
    }
  }, [povData]);

  const runCulturalScan = async () => {
    if (!povData) return;
    
    setIsScanning(true);
    
    try {
      // Run AI cultural sensitivity scan
      const scan = await scanPOVConcept(povData);
      setScanResult(scan);

      // Generate context prompts if cultural elements detected
      if (scan.detectedCulturalElements.length > 0) {
        const prompts = await generateCulturalContextPrompts(
          scan.detectedCulturalElements.map(e => e.elementType)
        );
        setContextPrompts(prompts);
      }

      // Check for sacred content
      const sacredContent = await detectSacredContent(povData);
      if (sacredContent) {
        setScanResult(prev => ({ ...prev, sacredContentDetected: true, sacredContent }));
      }

      onValidationComplete?.(scan);
    } catch (error) {
      console.error('Cultural scan failed:', error);
    } finally {
      setIsScanning(false);
    }
  };

  const getSensitivityColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'sacred': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getSensitivityIcon = (level: string) => {
    switch (level) {
      case 'low': return CheckCircle;
      case 'medium': return AlertTriangle;
      case 'high': return AlertTriangle;
      case 'sacred': return AlertTriangle;
      default: return Shield;
    }
  };

  if (!povData) return null;

  return (
    <div className={`bg-white rounded-xl border border-gray-200 p-4 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Cultural Sensitivity Check</h4>
            <p className="text-sm text-gray-600">AI-powered cultural validation</p>
          </div>
        </div>
        
        {scanResult && (
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-purple-600 hover:text-purple-700 text-sm font-medium"
          >
            {showDetails ? 'Hide' : 'Show'} Details
          </button>
        )}
      </div>

      {/* Scanning State */}
      {isScanning && (
        <div className="text-center py-6">
          <Globe className="w-8 h-8 text-purple-600 mx-auto mb-3 animate-spin" />
          <p className="text-gray-600">Scanning for cultural elements...</p>
        </div>
      )}

      {/* Scan Results */}
      {scanResult && !isScanning && (
        <div className="space-y-4">
          {/* Sensitivity Level */}
          <div className={`flex items-center space-x-3 p-3 rounded-lg ${getSensitivityColor(scanResult.sensitivityLevel)}`}>
            {(() => {
              const IconComponent = getSensitivityIcon(scanResult.sensitivityLevel);
              return <IconComponent className="w-5 h-5" />;
            })()}
            <div>
              <div className="font-medium capitalize">
                {scanResult.sensitivityLevel} Sensitivity Level
              </div>
              <div className="text-sm opacity-80">
                {scanResult.detectedCulturalElements.length} cultural elements detected
              </div>
            </div>
          </div>

          {/* Violations */}
          {scanResult.violations.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <span className="font-medium text-red-900">Cultural Sensitivity Issues</span>
              </div>
              <div className="space-y-2">
                {scanResult.violations.map((violation: any, index: number) => (
                  <div key={index} className="text-sm text-red-800">
                    • {violation.description}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations */}
          {scanResult.recommendations.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-blue-900">Recommendations</span>
              </div>
              <div className="space-y-2">
                {scanResult.recommendations.map((rec: any, index: number) => (
                  <div key={index} className="text-sm text-blue-800">
                    • {rec.suggestion}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Required Education */}
          {scanResult.educationalModules.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <GraduationCap className="w-4 h-4 text-yellow-600" />
                <span className="font-medium text-yellow-900">Education Required</span>
              </div>
              <p className="text-sm text-yellow-800 mb-3">
                Complete cultural education modules before publishing
              </p>
              <button
                onClick={() => onEducationRequired?.(scanResult.educationalModules)}
                className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors text-sm font-medium"
              >
                Start Learning
              </button>
            </div>
          )}

          {/* Context Prompts */}
          {contextPrompts.length > 0 && showDetails && (
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Globe className="w-4 h-4 text-purple-600" />
                <span className="font-medium text-purple-900">Cultural Context Suggestions</span>
              </div>
              <div className="space-y-2">
                {contextPrompts.map((prompt, index) => (
                  <div key={index} className="text-sm text-purple-800">
                    • {prompt.contextExplanation}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Available Ambassadors */}
          {showDetails && culturalAmbassadors.length > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-4 h-4 text-green-600" />
                <span className="font-medium text-green-900">Cultural Ambassadors Available</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {culturalAmbassadors.slice(0, 3).map((ambassador) => (
                  <div key={ambassador.ambassadorId} className="flex items-center space-x-2 bg-white rounded-lg p-2">
                    <img
                      src={ambassador.avatar}
                      alt={ambassador.username}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-sm text-gray-900">{ambassador.username}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-500" />
                      <span className="text-xs text-gray-600">{ambassador.communityRating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};