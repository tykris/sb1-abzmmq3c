import React, { useState } from 'react';
import { Heart, AlertCircle, Sparkles, Coffee, Moon, CheckCircle, X, History } from 'lucide-react';

interface WellnessPrompt {
  id: string;
  promptType: 'rest_reminder' | 'burnout_warning' | 'pattern_detected' | 'celebration';
  triggerReason: string;
  promptMessage: string;
  loopMemoryReference: {
    pastPattern?: string;
    lastBurnoutDate?: string;
    recoveryTime?: string;
  };
  suggestedAction: string;
  priority: 'info' | 'gentle' | 'moderate' | 'urgent';
  shownAt: string;
  expiresAt: string;
}

interface RestMode {
  isActive: boolean;
  restType?: 'quick_break' | 'daily_rest' | 'extended_recharge' | 'burnout_recovery';
  restMessage?: string;
  hoursRemaining?: number;
  showBadge?: boolean;
}

export default function WellnessPrompts() {
  const [prompts, setPrompts] = useState<WellnessPrompt[]>([
    {
      id: '1',
      promptType: 'rest_reminder',
      triggerReason: 'consecutive_povs',
      promptMessage: "You haven't taken a break since 12 POVs ago — want to pause notifications for 24 hrs?",
      loopMemoryReference: {
        pastPattern: 'Similar pattern detected 3 months ago',
        lastBurnoutDate: 'July 2025',
        recoveryTime: '5 days',
      },
      suggestedAction: 'pause_24h',
      priority: 'moderate',
      shownAt: '10 minutes ago',
      expiresAt: 'in 2 hours',
    },
    {
      id: '2',
      promptType: 'pattern_detected',
      triggerReason: 'past_burnout_pattern',
      promptMessage: 'LOOP Memory noticed you usually need rest after 15+ POVs in a week. You\'re at 14 now.',
      loopMemoryReference: {
        pastPattern: 'Weekly overload pattern',
        lastBurnoutDate: 'June 2025',
        recoveryTime: '3 days',
      },
      suggestedAction: 'enable_rest_mode',
      priority: 'gentle',
      shownAt: '2 hours ago',
      expiresAt: 'in 22 hours',
    },
  ]);

  const [restMode, setRestMode] = useState<RestMode>({
    isActive: false,
  });

  const [expandedPrompt, setExpandedPrompt] = useState<string | null>(null);

  const handleAcceptPrompt = (promptId: string, action: string) => {
    console.log('Accepted prompt:', promptId, action);
    if (action === 'pause_24h' || action === 'enable_rest_mode') {
      setRestMode({
        isActive: true,
        restType: action === 'pause_24h' ? 'quick_break' : 'daily_rest',
        restMessage: 'Taking a creative break. Back soon!',
        hoursRemaining: 24,
        showBadge: true,
      });
    }
    setPrompts(prompts.filter(p => p.id !== promptId));
  };

  const handleDismissPrompt = (promptId: string) => {
    console.log('Dismissed prompt:', promptId);
    setPrompts(prompts.filter(p => p.id !== promptId));
  };

  const handleEndRestMode = () => {
    setRestMode({ isActive: false });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-50 border-red-300 text-red-900';
      case 'moderate': return 'bg-amber-50 border-amber-300 text-amber-900';
      case 'gentle': return 'bg-blue-50 border-blue-300 text-blue-900';
      default: return 'bg-green-50 border-green-300 text-green-900';
    }
  };

  const getPromptIcon = (type: string) => {
    switch (type) {
      case 'rest_reminder': return <Coffee className="w-6 h-6 text-amber-600" />;
      case 'burnout_warning': return <AlertCircle className="w-6 h-6 text-red-600" />;
      case 'pattern_detected': return <History className="w-6 h-6 text-blue-600" />;
      case 'celebration': return <Sparkles className="w-6 h-6 text-purple-600" />;
      default: return <Heart className="w-6 h-6 text-blue-600" />;
    }
  };

  const getActionLabel = (action: string) => {
    switch (action) {
      case 'pause_24h': return 'Pause 24 Hours';
      case 'enable_rest_mode': return 'Enable Rest Mode';
      case 'reduce_commitments': return 'Review Commitments';
      default: return 'Take Action';
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Wellness & Rest Prompts</h2>
          </div>
          <p className="text-gray-600">
            LOOP Memory tracks your patterns and reminds you when it's time to recharge.
          </p>
        </div>

        {restMode.isActive && (
          <div className="mb-6 border-2 border-green-300 bg-green-50 rounded-lg p-5">
            <div className="flex items-start gap-4">
              <Moon className="w-8 h-8 text-green-700 flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h3 className="font-bold text-green-900 text-lg mb-1">Rest Mode Active</h3>
                    <p className="text-green-800 mb-2">{restMode.restMessage}</p>
                    <div className="flex items-center gap-4 text-sm text-green-700">
                      <span>Type: <strong className="capitalize">{restMode.restType?.replace('_', ' ')}</strong></span>
                      <span>Time remaining: <strong>{restMode.hoursRemaining} hours</strong></span>
                    </div>
                  </div>
                  <button
                    onClick={handleEndRestMode}
                    className="px-4 py-2 bg-white text-green-900 border-2 border-green-300 rounded-lg hover:bg-green-100 font-semibold transition-colors"
                  >
                    End Rest Mode
                  </button>
                </div>

                {restMode.showBadge && (
                  <div className="mt-3 pt-3 border-t border-green-300">
                    <div className="flex items-center gap-2 text-sm text-green-800">
                      <CheckCircle className="w-4 h-4" />
                      <span>Rest Mode badge visible on your profile</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {prompts.length > 0 ? (
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900 text-lg">Active Prompts</h3>
            {prompts.map((prompt) => (
              <div key={prompt.id} className={`border-2 rounded-lg p-5 ${getPriorityColor(prompt.priority)}`}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {getPromptIcon(prompt.promptType)}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold px-2 py-1 bg-white rounded-full uppercase">
                            {prompt.priority}
                          </span>
                          <span className="text-xs opacity-75">Expires {prompt.expiresAt}</span>
                        </div>
                        <h3 className="font-bold text-lg mb-1">{prompt.promptMessage}</h3>
                      </div>
                    </div>

                    <button
                      onClick={() => setExpandedPrompt(expandedPrompt === prompt.id ? null : prompt.id)}
                      className="text-sm font-medium underline mb-3 hover:opacity-70"
                    >
                      {expandedPrompt === prompt.id ? 'Hide' : 'View'} LOOP Memory Details
                    </button>

                    {expandedPrompt === prompt.id && (
                      <div className="mb-4 p-4 bg-white bg-opacity-60 rounded-lg border border-current border-opacity-20">
                        <div className="flex items-center gap-2 mb-3">
                          <History className="w-5 h-5" />
                          <h4 className="font-bold text-sm">Pattern Recognition</h4>
                        </div>
                        <div className="space-y-2 text-sm">
                          {prompt.loopMemoryReference.pastPattern && (
                            <div>
                              <span className="font-semibold">Past Pattern:</span>{' '}
                              {prompt.loopMemoryReference.pastPattern}
                            </div>
                          )}
                          {prompt.loopMemoryReference.lastBurnoutDate && (
                            <div>
                              <span className="font-semibold">Last Burnout:</span>{' '}
                              {prompt.loopMemoryReference.lastBurnoutDate}
                            </div>
                          )}
                          {prompt.loopMemoryReference.recoveryTime && (
                            <div>
                              <span className="font-semibold">Recovery Time:</span>{' '}
                              {prompt.loopMemoryReference.recoveryTime}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleAcceptPrompt(prompt.id, prompt.suggestedAction)}
                        className="flex items-center gap-2 px-4 py-2 bg-white font-semibold rounded-lg hover:bg-opacity-80 transition-colors"
                      >
                        <CheckCircle className="w-4 h-4" />
                        {getActionLabel(prompt.suggestedAction)}
                      </button>
                      <button
                        onClick={() => handleDismissPrompt(prompt.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-transparent border-2 border-white font-semibold rounded-lg hover:bg-white hover:bg-opacity-20 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Not Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : !restMode.isActive ? (
          <div className="text-center py-12 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold text-green-900 mb-1">You're in a healthy rhythm!</h3>
            <p className="text-green-700">No wellness concerns detected. Keep up the balanced approach.</p>
          </div>
        ) : null}

        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <History className="w-5 h-5" />
              How LOOP Memory Wellness Works
            </h3>
            <div className="text-sm text-blue-800 space-y-1">
              <p>• Tracks your activity patterns and identifies burnout cycles</p>
              <p>• Remembers when you needed breaks in the past</p>
              <p>• Proactively suggests rest before burnout hits</p>
              <p>• Rest Mode badge lets your audience know you're recharging</p>
              <p>• Auto-responder handles incoming requests during rest</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
