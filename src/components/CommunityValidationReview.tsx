import React, { useState } from 'react';
import { Users, CheckCircle, AlertCircle, MessageCircle, BookOpen, Star } from 'lucide-react';
import { useCulturalValidation } from '../hooks/useCulturalValidation';
import { ValidationStatus } from '../types/culturalSensitivity';

interface ReviewFormData {
  validationStatus: ValidationStatus;
  culturalAccuracyScore: number;
  respectfulRepresentation: boolean;
  feedback: string;
  suggestions: string[];
  educationalResources: string[];
  reviewerCulturalMatch: boolean;
}

export function CommunityValidationReview({ povId, creatorId }: { povId: string; creatorId: string }) {
  const { submitCommunityValidation } = useCulturalValidation();
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState<ReviewFormData>({
    validationStatus: 'appropriate',
    culturalAccuracyScore: 70,
    respectfulRepresentation: true,
    feedback: '',
    suggestions: [],
    educationalResources: [],
    reviewerCulturalMatch: false
  });

  const [suggestionInput, setSuggestionInput] = useState('');
  const [resourceInput, setResourceInput] = useState('');

  const handleAddSuggestion = () => {
    if (suggestionInput.trim()) {
      setFormData({
        ...formData,
        suggestions: [...formData.suggestions, suggestionInput.trim()]
      });
      setSuggestionInput('');
    }
  };

  const handleRemoveSuggestion = (index: number) => {
    setFormData({
      ...formData,
      suggestions: formData.suggestions.filter((_, i) => i !== index)
    });
  };

  const handleAddResource = () => {
    if (resourceInput.trim()) {
      setFormData({
        ...formData,
        educationalResources: [...formData.educationalResources, resourceInput.trim()]
      });
      setResourceInput('');
    }
  };

  const handleRemoveResource = (index: number) => {
    setFormData({
      ...formData,
      educationalResources: formData.educationalResources.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = async () => {
    await submitCommunityValidation(
      povId,
      creatorId,
      formData.validationStatus,
      formData.culturalAccuracyScore,
      formData.respectfulRepresentation,
      formData.feedback,
      formData.suggestions,
      formData.educationalResources,
      formData.reviewerCulturalMatch
    );
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Review Submitted</h2>
          <p className="text-gray-600">
            Thank you for helping build a culturally respectful community. Your feedback will help the creator engage more thoughtfully.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-8 h-8" />
            <h1 className="text-2xl font-bold">Community Cultural Review</h1>
          </div>
          <p className="text-blue-100">
            Provide constructive feedback to help creators engage respectfully with cultural content
          </p>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Overall Assessment
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  value: 'appropriate' as ValidationStatus,
                  title: 'Appropriate',
                  icon: CheckCircle,
                  color: 'green'
                },
                {
                  value: 'needs_improvement' as ValidationStatus,
                  title: 'Needs Improvement',
                  icon: MessageCircle,
                  color: 'yellow'
                },
                {
                  value: 'inappropriate' as ValidationStatus,
                  title: 'Inappropriate',
                  icon: AlertCircle,
                  color: 'red'
                },
                {
                  value: 'escalate' as ValidationStatus,
                  title: 'Escalate to Ambassador',
                  icon: Star,
                  color: 'purple'
                }
              ].map((option) => {
                const Icon = option.icon;
                return (
                  <label
                    key={option.value}
                    className={`block p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                      formData.validationStatus === option.value
                        ? `border-${option.color}-600 bg-${option.color}-50`
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="status"
                      value={option.value}
                      checked={formData.validationStatus === option.value}
                      onChange={(e) =>
                        setFormData({ ...formData, validationStatus: e.target.value as ValidationStatus })
                      }
                      className="sr-only"
                    />
                    <div className="flex items-center gap-2">
                      <Icon className={`w-5 h-5 text-${option.color}-600`} />
                      <span className="font-semibold text-gray-900">{option.title}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                checked={formData.reviewerCulturalMatch}
                onChange={(e) =>
                  setFormData({ ...formData, reviewerCulturalMatch: e.target.checked })
                }
                className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-600"
              />
              <span className="text-sm font-medium text-gray-700">
                I share the cultural background featured in this content
              </span>
            </label>
            <p className="text-sm text-gray-500 ml-6">
              This helps us prioritize reviews from community members
            </p>
          </div>

          <div>
            <label className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Cultural Accuracy</span>
              <span className="text-2xl font-bold text-indigo-600">{formData.culturalAccuracyScore}%</span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={formData.culturalAccuracyScore}
              onChange={(e) =>
                setFormData({ ...formData, culturalAccuracyScore: parseInt(e.target.value) })
              }
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Inaccurate</span>
              <span>Highly Accurate</span>
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.respectfulRepresentation}
                onChange={(e) =>
                  setFormData({ ...formData, respectfulRepresentation: e.target.checked })
                }
                className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-600"
              />
              <span className="text-sm font-medium text-gray-700">
                This content shows respectful cultural representation
              </span>
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Detailed Feedback
            </label>
            <textarea
              value={formData.feedback}
              onChange={(e) => setFormData({ ...formData, feedback: e.target.value })}
              placeholder="Provide constructive, educational feedback. Focus on helping the creator understand and improve..."
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
            />
            <p className="text-sm text-gray-500 mt-1">
              Remember: Be kind, constructive, and educational. We're building bridges, not walls.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Specific Suggestions for Improvement
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={suggestionInput}
                onChange={(e) => setSuggestionInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleAddSuggestion();
                  }
                }}
                placeholder="e.g., Add cultural attribution, provide historical context..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
              />
              <button
                onClick={handleAddSuggestion}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Add
              </button>
            </div>
            <div className="space-y-2">
              {formData.suggestions.map((suggestion, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg"
                >
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="flex-1 text-gray-700">{suggestion}</span>
                  <button
                    onClick={() => handleRemoveSuggestion(idx)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Educational Resources
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={resourceInput}
                onChange={(e) => setResourceInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleAddResource();
                  }
                }}
                placeholder="Share helpful articles, museums, cultural centers..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
              />
              <button
                onClick={handleAddResource}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Add
              </button>
            </div>
            <div className="space-y-2">
              {formData.educationalResources.map((resource, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3 bg-green-50 rounded-lg"
                >
                  <BookOpen className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="flex-1 text-gray-700 text-sm">{resource}</span>
                  <button
                    onClick={() => handleRemoveResource(idx)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-indigo-50 rounded-xl p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Review Guidelines</h3>
            <ul className="space-y-1 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2" />
                <span>Focus on education, not judgment</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2" />
                <span>Provide specific, actionable suggestions</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2" />
                <span>Share resources to help creators learn</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2" />
                <span>Assume good intentions and encourage growth</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            onClick={handleSubmit}
            className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold"
          >
            Submit Review
          </button>
        </div>
      </div>
    </div>
  );
}
