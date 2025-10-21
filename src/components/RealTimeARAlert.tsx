import React from 'react';
import { AlertTriangle, MapPin, Shield, Book, Navigation, X } from 'lucide-react';
import { RealTimeValidationAlert, SacredSiteLocation } from '../types/culturalSensitivity';

interface RealTimeARAlertProps {
  alert: RealTimeValidationAlert;
  location?: SacredSiteLocation;
  onPauseRecording: () => void;
  onContinueWithCaution: () => void;
  onLearnMore: () => void;
  onDismiss: () => void;
}

export function RealTimeARAlert({
  alert,
  location,
  onPauseRecording,
  onContinueWithCaution,
  onLearnMore,
  onDismiss
}: RealTimeARAlertProps) {
  const getSeverityStyles = () => {
    switch (alert.severity) {
      case 'block':
        return {
          bg: 'bg-red-600',
          border: 'border-red-700',
          icon: 'text-red-100',
          text: 'text-white',
          button: 'bg-white text-red-600 hover:bg-red-50'
        };
      case 'review_required':
        return {
          bg: 'bg-orange-500',
          border: 'border-orange-600',
          icon: 'text-orange-100',
          text: 'text-white',
          button: 'bg-white text-orange-600 hover:bg-orange-50'
        };
      case 'warning':
        return {
          bg: 'bg-yellow-500',
          border: 'border-yellow-600',
          icon: 'text-yellow-100',
          text: 'text-gray-900',
          button: 'bg-white text-yellow-700 hover:bg-yellow-50'
        };
    }
  };

  const styles = getSeverityStyles();

  const getImmediateActionText = () => {
    switch (alert.immediate_action) {
      case 'pause_recording':
        return '🛑 Recording Paused';
      case 'require_review':
        return '⏳ Review Required';
      case 'show_prompt':
        return 'ℹ️ Important Information';
      case 'allow_with_warning':
        return '⚠️ Proceed with Caution';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300">
      <div className={`max-w-lg w-full rounded-2xl border-4 ${styles.border} shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-300`}>
        <div className={`${styles.bg} p-6`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                {alert.trigger_type === 'location' ? (
                  <MapPin className={`w-6 h-6 ${styles.icon}`} />
                ) : (
                  <Shield className={`w-6 h-6 ${styles.icon}`} />
                )}
              </div>
              <div>
                <div className={`text-2xl font-bold ${styles.text}`}>
                  {getImmediateActionText()}
                </div>
                <div className={`text-sm ${styles.icon}`}>
                  {alert.trigger_type.replace(/_/g, ' ').toUpperCase()} DETECTED
                </div>
              </div>
            </div>
            {alert.severity === 'warning' && (
              <button
                onClick={onDismiss}
                className={`${styles.icon} hover:text-white transition-colors`}
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </div>

          {alert.ar_overlay_message && (
            <div className={`${styles.text} text-lg font-medium mb-4`}>
              {alert.ar_overlay_message}
            </div>
          )}

          {location && (
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-4">
              <div className="flex items-start gap-3">
                <MapPin className={`w-5 h-5 ${styles.icon} flex-shrink-0 mt-0.5`} />
                <div className="flex-1">
                  <div className={`font-bold ${styles.text} mb-1`}>{location.location_name}</div>
                  <div className={`text-sm ${styles.icon} mb-2`}>
                    {location.culture_name} - {location.location_type.replace(/_/g, ' ')}
                  </div>
                  <div className={`text-sm ${styles.text}`}>{location.educational_context}</div>
                </div>
              </div>
            </div>
          )}

          {alert.educational_prompt && (
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-4">
              <div className="flex items-start gap-3">
                <Book className={`w-5 h-5 ${styles.icon} flex-shrink-0 mt-0.5`} />
                <div className={`text-sm ${styles.text}`}>{alert.educational_prompt}</div>
              </div>
            </div>
          )}

          {location?.posting_guidelines && location.posting_guidelines.length > 0 && (
            <div className="mb-4">
              <div className={`text-sm font-semibold ${styles.text} mb-2`}>
                Guidelines for Respectful Engagement:
              </div>
              <ul className="space-y-1">
                {location.posting_guidelines.slice(0, 3).map((guideline, idx) => (
                  <li key={idx} className={`flex items-start gap-2 text-sm ${styles.text}`}>
                    <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${styles.icon}`} />
                    <span>{guideline}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {alert.alternative_suggestions && alert.alternative_suggestions.length > 0 && (
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-4">
              <div className={`text-sm font-semibold ${styles.text} mb-2`}>
                Alternative Suggestions:
              </div>
              <ul className="space-y-1">
                {alert.alternative_suggestions.map((suggestion, idx) => (
                  <li key={idx} className={`flex items-start gap-2 text-sm ${styles.text}`}>
                    <Navigation className={`w-4 h-4 flex-shrink-0 mt-0.5 ${styles.icon}`} />
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="bg-white p-6 space-y-3">
          {alert.immediate_action === 'pause_recording' && (
            <>
              <button
                onClick={onLearnMore}
                className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
              >
                Learn More About This Site
              </button>
              <button
                onClick={onDismiss}
                className="w-full py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Choose Different Location
              </button>
            </>
          )}

          {alert.immediate_action === 'require_review' && (
            <>
              <button
                onClick={onPauseRecording}
                className="w-full py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors"
              >
                Pause & Learn More
              </button>
              <button
                onClick={onContinueWithCaution}
                className="w-full py-3 border-2 border-orange-300 text-orange-700 rounded-lg font-semibold hover:bg-orange-50 transition-colors"
              >
                Continue (Attribution Required)
              </button>
            </>
          )}

          {(alert.immediate_action === 'show_prompt' || alert.immediate_action === 'allow_with_warning') && (
            <>
              <button
                onClick={onLearnMore}
                className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
              >
                Learn More
              </button>
              <button
                onClick={onContinueWithCaution}
                className="w-full py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
              >
                I Understand, Continue Recording
              </button>
              <button
                onClick={onDismiss}
                className="w-full py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
            </>
          )}

          {location?.requires_permission && (
            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-3 text-center">
              <AlertTriangle className="w-5 h-5 text-red-600 mx-auto mb-1" />
              <p className="text-sm font-semibold text-red-900">
                This location requires explicit permission to post
              </p>
              {location.contact_information && (
                <p className="text-xs text-red-700 mt-1">
                  Contact: {location.contact_information}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
