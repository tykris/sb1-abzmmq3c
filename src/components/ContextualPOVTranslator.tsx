import { useState } from 'react';
import { Globe, Volume2, BookOpen, Languages, Eye, Info, CheckCircle, MessageSquare } from 'lucide-react';

interface ContextualOverlay {
  id: string;
  type: 'cultural_note' | 'language_translation' | 'audio_narration' | 'visual_annotation';
  content: string;
  position?: { x: number; y: number };
  language?: string;
  active: boolean;
}

interface POVContext {
  id: string;
  title: string;
  originalLanguage: string;
  culturalOrigin: string;
  overlays: ContextualOverlay[];
  translationsAvailable: string[];
  audioNarrationAvailable: boolean;
}

export default function ContextualPOVTranslator() {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [overlaysEnabled, setOverlaysEnabled] = useState(true);
  const [audioNarrationEnabled, setAudioNarrationEnabled] = useState(false);

  const povContext: POVContext = {
    id: 'pov_001',
    title: 'Traditional Adire Textile Making',
    originalLanguage: 'yo',
    culturalOrigin: 'Lagos, Nigeria',
    translationsAvailable: ['en', 'fr', 'es', 'ar', 'zh', 'pt'],
    audioNarrationAvailable: true,
    overlays: [
      {
        id: 'overlay_1',
        type: 'cultural_note',
        content: 'Adire is a traditional Yoruba textile art using indigo dyeing techniques passed down over 500 years.',
        active: true,
      },
      {
        id: 'overlay_2',
        type: 'cultural_note',
        content: 'The cassava starch resist pattern is applied by hand, a skill requiring years of mastery.',
        active: true,
      },
      {
        id: 'overlay_3',
        type: 'language_translation',
        content: 'Original Yoruba caption: "Ẹwa àṣà wa kò ní parẹ́" → "Our cultural beauty will never fade"',
        language: selectedLanguage,
        active: true,
      },
      {
        id: 'overlay_4',
        type: 'visual_annotation',
        content: 'This pattern is called "Olókun" - representing the ocean deity in Yoruba cosmology.',
        position: { x: 45, y: 60 },
        active: true,
      },
    ],
  };

  const languages = [
    { code: 'en', name: 'English', native: 'English', flag: '🇬🇧' },
    { code: 'yo', name: 'Yoruba', native: 'Yorùbá', flag: '🇳🇬' },
    { code: 'fr', name: 'French', native: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Spanish', native: 'Español', flag: '🇪🇸' },
    { code: 'ar', name: 'Arabic', native: 'العربية', flag: '🇸🇦' },
    { code: 'zh', name: 'Chinese', native: '中文', flag: '🇨🇳' },
    { code: 'pt', name: 'Portuguese', native: 'Português', flag: '🇧🇷' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center">
            <Languages className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Contextual POV Translator</h2>
            <p className="text-sm text-gray-600">AI-powered cultural context & language translation system</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-6 mb-6">
          <h3 className="font-bold text-lg mb-3">Solution: Contextual AI Overlays</h3>
          <p className="text-blue-100 text-sm mb-4">
            Every POV includes auto-generated contextual layers that help global audiences interpret without stripping nuance.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-white/20 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-5 h-5" />
                <p className="font-semibold">Cultural Notes</p>
              </div>
              <p className="text-xs text-blue-100">Auto-explain traditions, symbols, historical context</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Languages className="w-5 h-5" />
                <p className="font-semibold">Language Translation</p>
              </div>
              <p className="text-xs text-blue-100">Caption + subtitle auto-localization in 60+ languages</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Volume2 className="w-5 h-5" />
                <p className="font-semibold">Audio Narration</p>
              </div>
              <p className="text-xs text-blue-100">Optional voice-over explaining cultural background</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="space-y-4">
            <div className="bg-gray-900 rounded-lg aspect-[9/16] relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center">
                <div className="text-white text-center">
                  <Globe className="w-16 h-16 mx-auto mb-3 opacity-50" />
                  <p className="text-sm opacity-75">POV Video Preview</p>
                </div>
              </div>

              {overlaysEnabled && (
                <>
                  <div className="absolute top-4 left-4 right-4 space-y-2">
                    <div className="bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                      <div className="flex items-start gap-2">
                        <BookOpen className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-blue-300">Cultural Context</p>
                          <p className="text-xs text-white mt-1">
                            {povContext.overlays[0].content}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                      <div className="flex items-start gap-2">
                        <Languages className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-green-300">Translation</p>
                          <p className="text-xs text-white mt-1">
                            {povContext.overlays[2].content}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-24 left-4 right-4">
                    <div className="bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-yellow-400/50">
                      <div className="flex items-start gap-2">
                        <Info className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-yellow-300">Visual Annotation</p>
                          <p className="text-xs text-white mt-1">
                            {povContext.overlays[3].content}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {audioNarrationEnabled && (
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg p-3">
                    <div className="flex items-center gap-3">
                      <Volume2 className="w-5 h-5 text-white animate-pulse" />
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-white">Audio Narration Playing</p>
                        <div className="w-full h-1 bg-white/30 rounded-full mt-2">
                          <div className="w-2/3 h-full bg-white rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="absolute top-4 right-4">
                <div className="bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full">
                  <p className="text-xs text-white">🇳🇬 Lagos, Nigeria</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Viewer Controls</h4>
              <div className="space-y-3">
                <label className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg cursor-pointer hover:border-blue-300">
                  <div className="flex items-center gap-3">
                    <Eye className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">Contextual Overlays</p>
                      <p className="text-xs text-gray-600">Show cultural notes and translations</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={overlaysEnabled}
                    onChange={(e) => setOverlaysEnabled(e.target.checked)}
                    className="w-5 h-5"
                  />
                </label>

                <label className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg cursor-pointer hover:border-green-300">
                  <div className="flex items-center gap-3">
                    <Volume2 className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium text-gray-900">Audio Narration</p>
                      <p className="text-xs text-gray-600">Voice-over explaining cultural background</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={audioNarrationEnabled}
                    onChange={(e) => setAudioNarrationEnabled(e.target.checked)}
                    className="w-5 h-5"
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Languages className="w-5 h-5 text-blue-600" />
                Language Selection
              </h4>
              <div className="space-y-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setSelectedLanguage(lang.code)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
                      selectedLanguage === lang.code
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{lang.flag}</span>
                      <div className="text-left">
                        <p className="font-medium text-gray-900">{lang.name}</p>
                        <p className="text-xs text-gray-600">{lang.native}</p>
                      </div>
                    </div>
                    {selectedLanguage === lang.code && (
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-semibold text-green-900 mb-3">AI Translation Quality</h4>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-gray-900">Caption Translation</p>
                    <span className="text-xs font-semibold text-green-600">98% Accurate</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div className="w-[98%] h-full bg-green-500 rounded-full"></div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-gray-900">Cultural Context</p>
                    <span className="text-xs font-semibold text-green-600">96% Accurate</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div className="w-[96%] h-full bg-green-500 rounded-full"></div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-gray-900">Subtitle Sync</p>
                    <span className="text-xs font-semibold text-green-600">99% Accurate</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div className="w-[99%] h-full bg-green-500 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-3">Generated Overlays</h4>
              <div className="space-y-2">
                {povContext.overlays.map((overlay) => (
                  <div key={overlay.id} className="bg-white rounded-lg p-3 border border-blue-200">
                    <div className="flex items-start gap-2">
                      {overlay.type === 'cultural_note' && <BookOpen className="w-4 h-4 text-blue-600 mt-0.5" />}
                      {overlay.type === 'language_translation' && <Languages className="w-4 h-4 text-green-600 mt-0.5" />}
                      {overlay.type === 'audio_narration' && <Volume2 className="w-4 h-4 text-purple-600 mt-0.5" />}
                      {overlay.type === 'visual_annotation' && <Info className="w-4 h-4 text-yellow-600 mt-0.5" />}
                      <div className="flex-1">
                        <p className="text-xs font-medium text-gray-900 capitalize mb-1">
                          {overlay.type.replace('_', ' ')}
                        </p>
                        <p className="text-xs text-gray-700">{overlay.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <MessageSquare className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-yellow-900 mb-2">Community Translation Validation</p>
              <p className="text-sm text-yellow-800 mb-3">
                AI translations are validated by native speakers in the Clique+ network. Inaccurate translations are flagged and corrected.
              </p>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <p className="text-xs text-yellow-700">This translation has been verified by 3 native Yoruba speakers</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-bold text-gray-900 mb-4">How Context Prevents Misinterpretation</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Cultural Education</p>
                <p className="text-xs text-gray-600">Global viewers learn the meaning behind symbols, patterns, traditions</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Language Accessibility</p>
                <p className="text-xs text-gray-600">Non-English POVs reach global audiences without losing original voice</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Nuance Preservation</p>
                <p className="text-xs text-gray-600">Context layers prevent cultural reduction to aesthetic trends</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Respectful Engagement</p>
                <p className="text-xs text-gray-600">Viewers understand cultural significance before cloning/adapting</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-bold text-gray-900 mb-4">Auto-Generated Overlay Types</h3>
          <div className="space-y-3 text-sm">
            <div className="bg-blue-50 rounded-lg p-3">
              <p className="font-medium text-blue-900 mb-1">📚 Cultural Notes</p>
              <p className="text-xs text-blue-700">
                Historical context, tradition origins, symbolic meanings, cultural protocols
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <p className="font-medium text-green-900 mb-1">🌐 Language Translation</p>
              <p className="text-xs text-green-700">
                Real-time caption translation, subtitle sync, original text preservation
              </p>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <p className="font-medium text-purple-900 mb-1">🎙️ Audio Narration</p>
              <p className="text-xs text-purple-700">
                Optional voice-over explaining cultural background in viewer's language
              </p>
            </div>
            <div className="bg-yellow-50 rounded-lg p-3">
              <p className="font-medium text-yellow-900 mb-1">🔍 Visual Annotations</p>
              <p className="text-xs text-yellow-700">
                In-frame markers explaining specific symbols, patterns, or cultural elements
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
        <h3 className="font-bold text-lg mb-4">AI Translation + Human Validation = Scale + Quality</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🤖 AI Speed</p>
            <p className="text-gray-300 text-xs">
              Contextual overlays generated instantly for every POV upload. Supports 60+ languages automatically.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">👥 Community Accuracy</p>
            <p className="text-gray-300 text-xs">
              Native speakers in Clique+ validate translations. Errors flagged and corrected by humans.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">📊 Quality Metrics</p>
            <p className="text-gray-300 text-xs">
              Translation accuracy tracked per language pair. Low-quality translations re-routed to human translators.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🔄 Continuous Learning</p>
            <p className="text-gray-300 text-xs">
              AI improves from community corrections. Cultural context database grows with each validated POV.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
