import React, { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import { useCulturalValidation } from '../hooks/useCulturalValidation';
import { CulturalContextAlert } from './CulturalContextAlert';
import { CulturalEducationViewer } from './CulturalEducationViewer';
import { POVCulturalScan, CulturalPrompt } from '../types/culturalSensitivity';

interface POVCreatorWithValidationProps {
  povDescription: string;
  povLocation?: string;
  onValidationComplete: (approved: boolean) => void;
  onEducationRequired: (moduleIds: string[]) => void;
}

export function POVCreatorWithValidation({
  povDescription,
  povLocation,
  onValidationComplete,
  onEducationRequired
}: POVCreatorWithValidationProps) {
  const { scanContent, getContextPrompt, getSensitivityLevel } = useCulturalValidation();
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<POVCulturalScan | null>(null);
  const [activePrompt, setActivePrompt] = useState<CulturalPrompt | null>(null);
  const [showEducation, setShowEducation] = useState(false);

  useEffect(() => {
    performScan();
  }, [povDescription, povLocation]);

  const performScan = async () => {
    if (!povDescription) return;

    setIsScanning(true);
    try {
      const scan = await scanContent(
        `pov-${Date.now()}`,
        undefined,
        povDescription,
        povLocation
      );

      setScanResult(scan);

      if (Object.keys(scan.detected_elements).length > 0) {
        const firstElement = Object.keys(scan.detected_elements)[0];
        const culturalId = scan.detected_elements[firstElement].origin?.toLowerCase().replace(/\s+/g, '_');

        if (culturalId) {
          const contextId = `${culturalId}_${scan.detected_elements[firstElement].type}`;
          const prompt = getContextPrompt(contextId);
          if (prompt) {
            setActivePrompt(prompt);
          }
        }
      }

      const sensitivity = getSensitivityLevel(scan);
      if (sensitivity === 'sacred' || sensitivity === 'high') {
        const educationAction = Object.values(scan.required_actions).find(
          a => a.action === 'require_education'
        );
        if (educationAction && educationAction.modules) {
          onEducationRequired(educationAction.modules);
        }
      }
    } catch (error) {
      console.error('Cultural scan failed:', error);
    } finally {
      setIsScanning(false);
    }
  };

  const handleLearnMore = () => {
    setShowEducation(true);
  };

  const handleProceed = () => {
    setActivePrompt(null);
    onValidationComplete(true);
  };

  const handleDismiss = () => {
    setActivePrompt(null);
    onValidationComplete(false);
  };

  if (showEducation) {
    return <CulturalEducationViewer />;
  }

  if (isScanning) {
    return (
      <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
        <div className="flex items-center gap-3">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600" />
          <p className="text-blue-900 font-medium">Scanning for cultural context...</p>
        </div>
      </div>
    );
  }

  if (!scanResult) {
    return null;
  }

  if (activePrompt) {
    return (
      <CulturalContextAlert
        prompt={activePrompt}
        onLearnMore={handleLearnMore}
        onDismiss={handleDismiss}
        onProceed={handleProceed}
      />
    );
  }

  if (scanResult.sensitivity_score > 50) {
    return (
      <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-yellow-900 mb-1">
              Cultural content detected
            </p>
            <p className="text-sm text-yellow-700">
              Your content may feature cultural elements. Please ensure respectful representation and proper attribution.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
