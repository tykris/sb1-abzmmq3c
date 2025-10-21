import React from 'react';
import { AlertCircle, BookOpen, Shield, Info } from 'lucide-react';
import { CulturalPrompt } from '../types/culturalSensitivity';

interface CulturalContextAlertProps {
  prompt: CulturalPrompt;
  onLearnMore?: () => void;
  onDismiss?: () => void;
  onProceed?: () => void;
}

export function CulturalContextAlert({ prompt, onLearnMore, onDismiss, onProceed }: CulturalContextAlertProps) {
  const getAlertStyles = () => {
    switch (prompt.required_action) {
      case 'pause':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          icon: 'text-red-600',
          button: 'bg-red-600 hover:bg-red-700'
        };
      case 'educate':
        return {
          bg: 'bg-orange-50',
          border: 'border-orange-200',
          icon: 'text-orange-600',
          button: 'bg-orange-600 hover:bg-orange-700'
        };
      case 'warn':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          icon: 'text-yellow-600',
          button: 'bg-yellow-600 hover:bg-yellow-700'
        };
      default:
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          icon: 'text-blue-600',
          button: 'bg-blue-600 hover:bg-blue-700'
        };
    }
  };

  const styles = getAlertStyles();

  const getIcon = () => {
    switch (prompt.required_action) {
      case 'pause':
        return Shield;
      case 'educate':
        return BookOpen;
      case 'warn':
        return AlertCircle;
      default:
        return Info;
    }
  };

  const Icon = getIcon();

  const getTitle = () => {
    switch (prompt.required_action) {
      case 'pause':
        return 'Sacred Cultural Element Detected';
      case 'educate':
        return 'Cultural Sensitivity Alert';
      case 'warn':
        return 'Cultural Context Notice';
      default:
        return 'Cultural Information';
    }
  };

  const getSensitivityBadge = () => {
    const colors = {
      sacred: 'bg-red-100 text-red-800',
      high: 'bg-orange-100 text-orange-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-blue-100 text-blue-800'
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[prompt.sensitivity_level]}`}>
        {prompt.sensitivity_level.toUpperCase()} SENSITIVITY
      </span>
    );
  };

  return (
    <div className={`${styles.bg} border-2 ${styles.border} rounded-xl p-6 shadow-lg animate-in fade-in slide-in-from-top-4 duration-300`}>
      <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 ${styles.icon}`}>
          <Icon className="w-8 h-8" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-bold text-gray-900">{getTitle()}</h3>
            {getSensitivityBadge()}
          </div>

          <div className="mb-3">
            <p className="text-sm text-gray-600 mb-1">
              <strong className="text-gray-900">{prompt.culture_name}</strong> - {prompt.element_type}
            </p>
            <p className="text-gray-700">{prompt.prompt_message}</p>
          </div>

          {prompt.suggestions.length > 0 && (
            <div className="mb-4">
              <p className="text-sm font-semibold text-gray-900 mb-2">Respectful Practices:</p>
              <ul className="space-y-1">
                {prompt.suggestions.map((suggestion, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-1.5 flex-shrink-0" />
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {onLearnMore && (
              <button
                onClick={onLearnMore}
                className={`px-4 py-2 ${styles.button} text-white rounded-lg font-medium flex items-center gap-2`}
              >
                <BookOpen className="w-4 h-4" />
                Learn More
              </button>
            )}

            {prompt.required_action === 'pause' ? (
              <button
                onClick={onDismiss}
                className="px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
              >
                Choose Different Content
              </button>
            ) : (
              <>
                {onProceed && (
                  <button
                    onClick={onProceed}
                    className="px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
                  >
                    I Understand, Continue
                  </button>
                )}
                {onDismiss && (
                  <button
                    onClick={onDismiss}
                    className="px-4 py-2 text-gray-600 hover:text-gray-900"
                  >
                    Dismiss
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
