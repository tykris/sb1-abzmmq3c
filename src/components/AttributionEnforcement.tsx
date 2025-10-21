import React, { useState } from 'react';
import { CheckCircle, AlertCircle, BookOpen, Users, Sparkles } from 'lucide-react';
import { AttributionRequirement } from '../types/culturalSensitivity';

interface AttributionEnforcementProps {
  culturalElements: string[];
  onAttributionComplete: (attribution: string) => void;
  onSkip?: () => void;
}

export function AttributionEnforcement({
  culturalElements,
  onAttributionComplete,
  onSkip
}: AttributionEnforcementProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [customAttribution, setCustomAttribution] = useState<string>('');
  const [credits, setCredits] = useState<string[]>([]);
  const [creditInput, setCreditInput] = useState('');

  const templates = [
    {
      id: 'inspired',
      name: 'Inspired By',
      template: `Inspired by traditional {culture} {element}. Grateful for the opportunity to learn about and appreciate this cultural practice.`,
      example: 'Inspired by traditional Japanese kimono culture. Grateful for the opportunity to learn about and appreciate this cultural practice.'
    },
    {
      id: 'honoring',
      name: 'Honoring Tradition',
      template: `Honoring {culture} {element} traditions. Thanks to {credit} for sharing cultural knowledge and guidance.`,
      example: 'Honoring Japanese tea ceremony traditions. Thanks to Urasenke Tea School for sharing cultural knowledge and guidance.'
    },
    {
      id: 'learning',
      name: 'Cultural Learning',
      template: `Learning about {culture} {element} with deep respect. This experience was made possible through {credit}.`,
      example: 'Learning about Indian rangoli art with deep respect. This experience was made possible through local artisan workshops in Jaipur.'
    },
    {
      id: 'collaboration',
      name: 'Cultural Collaboration',
      template: `Created in collaboration with {credit}, celebrating {culture} {element} and cultural exchange.`,
      example: 'Created in collaboration with Oaxacan textile cooperative, celebrating Mexican weaving traditions and cultural exchange.'
    }
  ];

  const handleAddCredit = () => {
    if (creditInput.trim() && !credits.includes(creditInput.trim())) {
      setCredits([...credits, creditInput.trim()]);
      setCreditInput('');
    }
  };

  const handleRemoveCredit = (index: number) => {
    setCredits(credits.filter((_, i) => i !== index));
  };

  const generateAttribution = () => {
    if (customAttribution.trim()) {
      return customAttribution;
    }

    const template = templates.find(t => t.id === selectedTemplate);
    if (!template) return '';

    let attribution = template.template;
    attribution = attribution.replace('{culture}', culturalElements[0] || 'cultural');
    attribution = attribution.replace('{element}', 'practices');
    attribution = attribution.replace('{credit}', credits.join(', ') || '[source]');

    return attribution;
  };

  const handleSubmit = () => {
    const finalAttribution = generateAttribution();
    if (finalAttribution) {
      onAttributionComplete(finalAttribution);
    }
  };

  const isValid = () => {
    return (customAttribution.trim() || selectedTemplate) && credits.length > 0;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Cultural Attribution Required</h2>
          </div>
          <p className="text-indigo-100">
            Your content features cultural elements. Please provide proper attribution to honor the culture and sources.
          </p>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-blue-900 mb-1">Detected Cultural Elements</div>
                <div className="flex flex-wrap gap-2">
                  {culturalElements.map((element, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                    >
                      {element}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Choose Attribution Template
            </label>
            <div className="grid gap-3">
              {templates.map((template) => (
                <label
                  key={template.id}
                  className={`block p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                    selectedTemplate === template.id
                      ? 'border-indigo-600 bg-indigo-50'
                      : 'border-gray-200 hover:border-indigo-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="template"
                    value={template.id}
                    checked={selectedTemplate === template.id}
                    onChange={(e) => setSelectedTemplate(e.target.value)}
                    className="sr-only"
                  />
                  <div className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 ${
                      selectedTemplate === template.id
                        ? 'border-indigo-600 bg-indigo-600'
                        : 'border-gray-300'
                    }`}>
                      {selectedTemplate === template.id && (
                        <CheckCircle className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 mb-1">{template.name}</div>
                      <div className="text-sm text-gray-600 italic">{template.example}</div>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Or Write Custom Attribution
            </label>
            <textarea
              value={customAttribution}
              onChange={(e) => {
                setCustomAttribution(e.target.value);
                setSelectedTemplate('');
              }}
              placeholder="Write your own cultural attribution..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Add Credits & Sources *
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={creditInput}
                onChange={(e) => setCreditInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCredit();
                  }
                }}
                placeholder="e.g., Cultural center, teacher, organization..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
              />
              <button
                onClick={handleAddCredit}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Add
              </button>
            </div>

            {credits.length > 0 ? (
              <div className="space-y-2">
                {credits.map((credit, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">{credit}</span>
                    </div>
                    <button
                      onClick={() => handleRemoveCredit(idx)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertCircle className="w-4 h-4 text-yellow-600" />
                <span className="text-sm text-yellow-800">
                  Please add at least one source or credit
                </span>
              </div>
            )}
          </div>

          {isValid() && (
            <div className="bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4">
              <div className="flex items-start gap-3 mb-3">
                <Sparkles className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-indigo-900 mb-1">Preview Attribution</div>
                  <div className="text-sm text-indigo-800 italic">{generateAttribution()}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-indigo-600">
                <Users className="w-4 h-4" />
                <span>This attribution will be publicly displayed with your POV</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-200 flex gap-3">
          {onSkip && (
            <button
              onClick={onSkip}
              className="px-6 py-2 text-gray-700 hover:text-gray-900"
            >
              Skip for Now
            </button>
          )}
          <button
            onClick={handleSubmit}
            disabled={!isValid()}
            className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
              isValid()
                ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Add Attribution & Publish
          </button>
        </div>
      </div>
    </div>
  );
}
