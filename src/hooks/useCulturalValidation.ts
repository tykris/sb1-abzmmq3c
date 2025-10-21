import { useState, useEffect } from 'react';
import {
  POVCulturalScan,
  CommunityValidation,
  CulturalContext,
  CulturalPrompt,
  DetectedCulturalElement,
  RequiredAction,
  ValidationStatus,
  SensitivityLevel
} from '../types/culturalSensitivity';

export function useCulturalValidation() {
  const [culturalContexts, setCulturalContexts] = useState<CulturalContext[]>([]);
  const [recentScans, setRecentScans] = useState<POVCulturalScan[]>([]);
  const [pendingValidations, setPendingValidations] = useState<CommunityValidation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCulturalData();
  }, []);

  const loadCulturalData = async () => {
    setIsLoading(true);

    const contexts: CulturalContext[] = [
      {
        id: '1',
        cultural_identifier: 'japanese_kimono',
        culture_name: 'Japanese',
        element_type: 'clothing',
        sensitivity_level: 'high',
        context_description: 'The kimono is a traditional Japanese garment with deep cultural significance, worn for special occasions and ceremonies.',
        respectful_practices: [
          'Learn about the specific type and occasion',
          'Understand proper wearing techniques',
          'Credit cultural consultants or sources',
          'Avoid casual costume-like usage'
        ],
        common_mistakes: [
          'Wearing as casual fashion without context',
          'Mixing with non-Japanese elements inappropriately',
          'Using sacred ceremonial styles for aesthetics'
        ],
        attribution_template: 'Inspired by traditional Japanese kimono culture. Thanks to [source/consultant] for cultural guidance.',
        educational_resources: [
          'https://www.japan-guide.com/e/e2119.html',
          'Japanese American National Museum resources'
        ],
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];

    setCulturalContexts(contexts);
    setRecentScans([]);
    setPendingValidations([]);
    setIsLoading(false);
  };

  const scanContent = async (
    povId: string,
    imageData?: string,
    description?: string,
    location?: string
  ): Promise<POVCulturalScan> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    const detectedElements: Record<string, DetectedCulturalElement> = {};
    const flags: string[] = [];
    const requiredActions: Record<string, RequiredAction> = {};

    if (description?.toLowerCase().includes('kimono')) {
      detectedElements.kimono = {
        type: 'clothing',
        confidence: 92,
        origin: 'Japanese',
        sensitivity: 'high',
        description: 'Traditional Japanese kimono detected'
      };
      flags.push('high_sensitivity_cultural_element');
      requiredActions.education = {
        action: 'require_education',
        priority: 'high',
        message: 'This content features traditional Japanese cultural elements. Please complete the Japanese Cultural Respect module before posting.',
        modules: ['japanese_cultural_respect']
      };
      requiredActions.attribution = {
        action: 'suggest_attribution',
        priority: 'medium',
        message: 'Consider adding cultural attribution and context to honor the tradition.',
        context_ids: ['japanese_kimono']
      };
    }

    const scan: POVCulturalScan = {
      id: `scan-${Date.now()}`,
      pov_id: povId,
      user_id: 'user-1',
      scan_type: 'pre_creation',
      detected_elements: detectedElements,
      sensitivity_score: Object.keys(detectedElements).length > 0 ? 75 : 20,
      flags,
      required_actions: requiredActions,
      suggested_improvements: {
        attribution: 'Add cultural attribution and source credits',
        context: 'Provide educational context about the cultural significance'
      },
      scan_confidence: 88,
      scanned_at: new Date().toISOString(),
      created_at: new Date().toISOString()
    };

    setRecentScans(prev => [scan, ...prev.slice(0, 9)]);
    return scan;
  };

  const getContextPrompt = (culturalIdentifier: string): CulturalPrompt | null => {
    const context = culturalContexts.find(c => c.cultural_identifier === culturalIdentifier);
    if (!context) return null;

    return {
      context_id: context.id,
      culture_name: context.culture_name,
      element_type: context.element_type,
      sensitivity_level: context.sensitivity_level,
      prompt_message: context.context_description,
      suggestions: context.respectful_practices,
      learn_more_url: context.educational_resources[0],
      required_action: context.sensitivity_level === 'sacred' ? 'pause' :
                      context.sensitivity_level === 'high' ? 'educate' : 'suggest'
    };
  };

  const submitCommunityValidation = async (
    povId: string,
    creatorId: string,
    validationStatus: ValidationStatus,
    culturalAccuracyScore: number,
    respectfulRepresentation: boolean,
    feedback: string,
    suggestions: string[],
    educationalResources: string[],
    reviewerCulturalMatch: boolean
  ): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 500));

    const validation: CommunityValidation = {
      id: `validation-${Date.now()}`,
      pov_id: povId,
      creator_id: creatorId,
      reviewer_id: 'user-1',
      validation_status: validationStatus,
      cultural_accuracy_score: culturalAccuracyScore,
      respectful_representation: respectfulRepresentation,
      feedback,
      suggestions,
      educational_resources: educationalResources,
      reviewer_cultural_match: reviewerCulturalMatch,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    setPendingValidations(prev => [validation, ...prev]);
    return true;
  };

  const shouldEscalateToAmbassador = (validation: CommunityValidation): boolean => {
    return validation.validation_status === 'escalate' ||
           validation.validation_status === 'inappropriate' ||
           (validation.cultural_accuracy_score !== undefined && validation.cultural_accuracy_score < 50);
  };

  const getSensitivityLevel = (scan: POVCulturalScan): SensitivityLevel => {
    const maxSensitivity = Object.values(scan.detected_elements)
      .map(e => e.sensitivity)
      .reduce((max, curr) => {
        const levels = ['low', 'medium', 'high', 'sacred'];
        return levels.indexOf(curr) > levels.indexOf(max) ? curr : max;
      }, 'low' as SensitivityLevel);

    return maxSensitivity;
  };

  const getContextByIdentifier = (identifier: string): CulturalContext | null => {
    return culturalContexts.find(c => c.cultural_identifier === identifier) || null;
  };

  return {
    culturalContexts,
    recentScans,
    pendingValidations,
    isLoading,
    scanContent,
    getContextPrompt,
    submitCommunityValidation,
    shouldEscalateToAmbassador,
    getSensitivityLevel,
    getContextByIdentifier,
    refreshData: loadCulturalData
  };
}
