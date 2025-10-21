import { useState } from 'react';
import { Shield, Check, X, Clock, Eye, EyeOff, Users } from 'lucide-react';

interface ConsentRequest {
  id: string;
  contentId: string;
  contentType: 'photo' | 'video' | 'pov' | 'highlight';
  contentOwner: {
    id: string;
    name: string;
    avatar: string;
  };
  contentPreview: string;
  status: 'pending' | 'granted' | 'denied' | 'revoked';
  requestedAt: Date;
}

export default function FacePinConsentManager() {
  const [pendingRequests, setPendingRequests] = useState<ConsentRequest[]>([
    {
      id: '1',
      contentId: 'content_123',
      contentType: 'photo',
      contentOwner: {
        id: 'user_456',
        name: 'Aisha Mohammed',
        avatar: '👩🏾',
      },
      contentPreview: '📸',
      status: 'pending',
      requestedAt: new Date('2025-10-03T14:30:00'),
    },
    {
      id: '2',
      contentId: 'content_789',
      contentType: 'video',
      contentOwner: {
        id: 'user_012',
        name: 'Chioma Okafor',
        avatar: '👩🏾‍🦱',
      },
      contentPreview: '🎥',
      status: 'pending',
      requestedAt: new Date('2025-10-03T16:15:00'),
    },
  ]);

  const [selectedVisibility, setSelectedVisibility] = useState<Record<string, string>>({});

  const handleGrantConsent = (requestId: string) => {
    const visibility = selectedVisibility[requestId] || 'friends';
    console.log(`Granting consent for ${requestId} with visibility: ${visibility}`);
    setPendingRequests(pendingRequests.filter(r => r.id !== requestId));
  };

  const handleDenyConsent = (requestId: string) => {
    console.log(`Denying consent for ${requestId}`);
    setPendingRequests(pendingRequests.filter(r => r.id !== requestId));
  };

  const visibilityOptions = [
    { value: 'public', label: 'Public', icon: Users, description: 'Everyone can see' },
    { value: 'friends', label: 'Friends', icon: Users, description: 'Only your friends' },
    { value: 'private', label: 'Private', icon: EyeOff, description: 'Only you' },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Face Pin™ Consent</h1>
            <p className="text-white/90">Nothing is remembered unless permission is granted</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">{pendingRequests.length}</p>
            <p className="text-xs text-white/80">pending requests</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">47</p>
            <p className="text-xs text-white/80">consents granted</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">100%</p>
            <p className="text-xs text-white/80">privacy protected</p>
          </div>
        </div>
      </div>

      {/* What is Face Pin */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">🔒 What is Face Pin™?</h2>
        <p className="text-gray-700 mb-4">
          Face Pin™ ensures <span className="font-semibold">nothing is remembered unless permission is granted</span>.
          When someone tags you in a photo or video, you receive a consent request. You control:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3">
            <Shield className="w-5 h-5 text-blue-600 mb-2" />
            <p className="font-semibold text-blue-900 text-sm mb-1">Opt-In Only</p>
            <p className="text-xs text-blue-800">No photos without your approval</p>
          </div>
          <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg p-3">
            <Eye className="w-5 h-5 text-cyan-600 mb-2" />
            <p className="font-semibold text-cyan-900 text-sm mb-1">Visibility Control</p>
            <p className="text-xs text-cyan-800">Choose who can see each photo</p>
          </div>
          <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-lg p-3">
            <X className="w-5 h-5 text-teal-600 mb-2" />
            <p className="font-semibold text-teal-900 text-sm mb-1">Revoke Anytime</p>
            <p className="text-xs text-teal-800">Remove consent whenever you want</p>
          </div>
        </div>
      </div>

      {/* Pending Requests */}
      {pendingRequests.length > 0 ? (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900">Pending Requests</h2>
          {pendingRequests.map((request) => (
            <div
              key={request.id}
              className="bg-white rounded-xl border-2 border-yellow-300 p-6 shadow-lg"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-xl flex items-center justify-center text-3xl">
                  {request.contentPreview}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl">{request.contentOwner.avatar}</span>
                    <div>
                      <p className="font-semibold text-gray-900">{request.contentOwner.name}</p>
                      <p className="text-sm text-gray-600">
                        wants to tag you in a {request.contentType}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                    <Clock className="w-3 h-3" />
                    <span>
                      Requested {request.requestedAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>

              {/* Visibility Options */}
              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-2">Choose visibility:</p>
                <div className="grid grid-cols-3 gap-2">
                  {visibilityOptions.map((option) => {
                    const Icon = option.icon;
                    const isSelected = selectedVisibility[request.id] === option.value;
                    return (
                      <button
                        key={option.value}
                        onClick={() => setSelectedVisibility({ ...selectedVisibility, [request.id]: option.value })}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 bg-white hover:border-blue-300'
                        }`}
                      >
                        <Icon className={`w-4 h-4 mx-auto mb-1 ${isSelected ? 'text-blue-600' : 'text-gray-600'}`} />
                        <p className={`text-xs font-semibold ${isSelected ? 'text-blue-900' : 'text-gray-700'}`}>
                          {option.label}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">{option.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => handleGrantConsent(request.id)}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg py-3 px-4 font-medium flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                >
                  <Check className="w-4 h-4" />
                  <span>Grant Consent</span>
                </button>
                <button
                  onClick={() => handleDenyConsent(request.id)}
                  className="flex-1 bg-gray-100 text-gray-700 rounded-lg py-3 px-4 font-medium flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
                >
                  <X className="w-4 h-4" />
                  <span>Deny</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-gray-600 font-medium">No pending consent requests</p>
          <p className="text-sm text-gray-500 mt-1">Your privacy is fully protected</p>
        </div>
      )}

      {/* Privacy Protection */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <h3 className="text-lg font-bold mb-4">🔒 Your Privacy is Protected</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-semibold">Consent Required</p>
              <p className="text-sm text-white/80">No one can tag you without explicit permission</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-semibold">Granular Control</p>
              <p className="text-sm text-white/80">Choose visibility for each individual photo</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-semibold">Revocable</p>
              <p className="text-sm text-white/80">Remove consent anytime from your LOOP™ settings</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
