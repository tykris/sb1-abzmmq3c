import { useState } from 'react';
import { Shield, Eye, EyeOff, Lock, Unlock, Settings, Check } from 'lucide-react';

interface SignalTypeVisibility {
  folder_memory: 'public' | 'friends' | 'private';
  human_interaction: 'public' | 'friends' | 'private';
  location_context: 'public' | 'friends' | 'private';
  comment_thread: 'public' | 'friends' | 'private';
  face_pin_moment: 'public' | 'friends' | 'private' | 'pending';
  clone_history: 'public' | 'friends' | 'private';
  taste_identity: 'public' | 'friends' | 'private';
  cultural_footprint: 'public' | 'friends' | 'private';
}

export default function LOOPPrivacyControls() {
  const [visibility, setVisibility] = useState<SignalTypeVisibility>({
    folder_memory: 'private',
    human_interaction: 'friends',
    location_context: 'private',
    comment_thread: 'public',
    face_pin_moment: 'pending',
    clone_history: 'public',
    taste_identity: 'public',
    cultural_footprint: 'public',
  });

  const [memorySurfacing, setMemorySurfacing] = useState(true);
  const [reconnectionNotifications, setReconnectionNotifications] = useState(true);
  const [hangoutRecall, setHangoutRecall] = useState(true);
  const [threadMemory, setThreadMemory] = useState(true);
  const [ipLicensing, setIPLicensing] = useState(true);
  const [analytics, setAnalytics] = useState(true);
  const [dataRetention, setDataRetention] = useState(36);

  const [hasChanges, setHasChanges] = useState(false);

  const signalTypes = [
    {
      key: 'folder_memory' as keyof SignalTypeVisibility,
      label: 'Folder Memory',
      description: 'Your folder interactions and collections',
      icon: '🗂️',
      recommended: 'private',
    },
    {
      key: 'human_interaction' as keyof SignalTypeVisibility,
      label: 'Human Interactions',
      description: 'Conversations and collaborations',
      icon: '👥',
      recommended: 'friends',
    },
    {
      key: 'location_context' as keyof SignalTypeVisibility,
      label: 'Location & Events',
      description: 'Where you have been and attended',
      icon: '📍',
      recommended: 'private',
    },
    {
      key: 'comment_thread' as keyof SignalTypeVisibility,
      label: 'Comment Threads',
      description: 'Your public discussions',
      icon: '💬',
      recommended: 'public',
    },
    {
      key: 'face_pin_moment' as keyof SignalTypeVisibility,
      label: 'Face Pin™ Moments',
      description: 'Photos/videos you appear in',
      icon: '👤',
      recommended: 'pending',
    },
    {
      key: 'clone_history' as keyof SignalTypeVisibility,
      label: 'Clone History',
      description: 'Your shopping and clones',
      icon: '🔄',
      recommended: 'public',
    },
    {
      key: 'taste_identity' as keyof SignalTypeVisibility,
      label: 'TasteGraph™ Identity',
      description: 'Your style preferences',
      icon: '✨',
      recommended: 'public',
    },
    {
      key: 'cultural_footprint' as keyof SignalTypeVisibility,
      label: 'Cultural Footprint',
      description: 'Your cultural impact',
      icon: '🌍',
      recommended: 'public',
    },
  ];

  const visibilityOptions = [
    { value: 'public', label: 'Public', icon: Eye, color: 'blue' },
    { value: 'friends', label: 'Friends', icon: Lock, color: 'green' },
    { value: 'private', label: 'Private', icon: EyeOff, color: 'gray' },
  ];

  const handleVisibilityChange = (signalType: keyof SignalTypeVisibility, newVisibility: any) => {
    setVisibility({ ...visibility, [signalType]: newVisibility });
    setHasChanges(true);
  };

  const handleSaveSettings = () => {
    console.log('Saving privacy settings:', {
      visibility,
      memorySurfacing,
      reconnectionNotifications,
      hangoutRecall,
      threadMemory,
      ipLicensing,
      analytics,
      dataRetention,
    });
    setHasChanges(false);
  };

  const handleResetToRecommended = () => {
    const recommendedSettings: SignalTypeVisibility = {
      folder_memory: 'private',
      human_interaction: 'friends',
      location_context: 'private',
      comment_thread: 'public',
      face_pin_moment: 'pending',
      clone_history: 'public',
      taste_identity: 'public',
      cultural_footprint: 'public',
    };
    setVisibility(recommendedSettings);
    setHasChanges(true);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <Shield className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Privacy Controls</h1>
            <p className="text-white/90">You own your memory — control who sees what</p>
          </div>
        </div>

        {hasChanges && (
          <div className="bg-yellow-500/20 backdrop-blur-sm rounded-lg p-4 border border-yellow-300/30">
            <p className="text-sm font-medium">You have unsaved changes. Don't forget to save!</p>
          </div>
        )}
      </div>

      {/* Signal Type Visibility */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Signal Type Visibility</h2>
            <p className="text-sm text-gray-600">Control who can see each type of memory</p>
          </div>
          <button
            onClick={handleResetToRecommended}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
          >
            Reset to Recommended
          </button>
        </div>

        <div className="space-y-4">
          {signalTypes.map((signalType) => (
            <div
              key={signalType.key}
              className="border border-gray-200 rounded-lg p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{signalType.icon}</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{signalType.label}</h3>
                    <p className="text-sm text-gray-600">{signalType.description}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  Recommended: {signalType.recommended}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {visibilityOptions.map((option) => {
                  const Icon = option.icon;
                  const isSelected = visibility[signalType.key] === option.value;

                  return (
                    <button
                      key={option.value}
                      onClick={() => handleVisibilityChange(signalType.key, option.value)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        isSelected
                          ? `border-${option.color}-500 bg-${option.color}-50`
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      <Icon className={`w-4 h-4 mx-auto mb-1 ${isSelected ? `text-${option.color}-600` : 'text-gray-600'}`} />
                      <p className={`text-xs font-medium ${isSelected ? `text-${option.color}-900` : 'text-gray-700'}`}>
                        {option.label}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Toggles */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">LOOP™ Features</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Memory Surfacing</p>
              <p className="text-sm text-gray-600">Allow LOOP™ to show relevant past memories</p>
            </div>
            <button
              onClick={() => {
                setMemorySurfacing(!memorySurfacing);
                setHasChanges(true);
              }}
              className={`w-12 h-6 rounded-full transition-colors ${
                memorySurfacing ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                memorySurfacing ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Cultural Reconnection Notifications</p>
              <p className="text-sm text-gray-600">Get notified when past memories resurface</p>
            </div>
            <button
              onClick={() => {
                setReconnectionNotifications(!reconnectionNotifications);
                setHasChanges(true);
              }}
              className={`w-12 h-6 rounded-full transition-colors ${
                reconnectionNotifications ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                reconnectionNotifications ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Hangout Recall</p>
              <p className="text-sm text-gray-600">Organize event memories automatically</p>
            </div>
            <button
              onClick={() => {
                setHangoutRecall(!hangoutRecall);
                setHasChanges(true);
              }}
              className={`w-12 h-6 rounded-full transition-colors ${
                hangoutRecall ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                hangoutRecall ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Thread Memory</p>
              <p className="text-sm text-gray-600">Remember conversation history</p>
            </div>
            <button
              onClick={() => {
                setThreadMemory(!threadMemory);
                setHasChanges(true);
              }}
              className={`w-12 h-6 rounded-full transition-colors ${
                threadMemory ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                threadMemory ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Cultural IP Licensing</p>
              <p className="text-sm text-gray-600">Allow licensing of your Style Nodes™</p>
            </div>
            <button
              onClick={() => {
                setIPLicensing(!ipLicensing);
                setHasChanges(true);
              }}
              className={`w-12 h-6 rounded-full transition-colors ${
                ipLicensing ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                ipLicensing ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Analytics Tracking</p>
              <p className="text-sm text-gray-600">Help improve LOOP™ with usage data</p>
            </div>
            <button
              onClick={() => {
                setAnalytics(!analytics);
                setHasChanges(true);
              }}
              className={`w-12 h-6 rounded-full transition-colors ${
                analytics ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                analytics ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
        </div>
      </div>

      {/* Data Retention */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Data Retention</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Keep my memory data for:
            </label>
            <select
              value={dataRetention}
              onChange={(e) => {
                setDataRetention(Number(e.target.value));
                setHasChanges(true);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value={12}>12 months</option>
              <option value={24}>24 months</option>
              <option value={36}>36 months (Recommended)</option>
              <option value={60}>60 months</option>
              <option value={-1}>Forever</option>
            </select>
            <p className="text-xs text-gray-500 mt-2">
              Older data will be archived but not deleted. You can restore it anytime.
            </p>
          </div>
        </div>
      </div>

      {/* Save Button */}
      {hasChanges && (
        <div className="sticky bottom-6 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-4 shadow-lg flex items-center justify-between">
          <p className="text-white font-medium">You have unsaved privacy changes</p>
          <button
            onClick={handleSaveSettings}
            className="bg-white text-green-600 px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:shadow-lg transition-all"
          >
            <Check className="w-4 h-4" />
            <span>Save Settings</span>
          </button>
        </div>
      )}

      {/* Privacy Guarantee */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <h3 className="text-lg font-bold mb-4">🔒 FinePOSEY Privacy Guarantee</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-white/90">
              <span className="font-semibold">Your data, your rules.</span> You control visibility for every signal type.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-white/90">
              <span className="font-semibold">Encrypted & secure.</span> All LOOP™ data is encrypted at rest and in transit.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Unlock className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-white/90">
              <span className="font-semibold">Export anytime.</span> Download your complete memory graph whenever you want.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
