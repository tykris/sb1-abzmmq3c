/**
 * Licensing Type Toggle System
 * Choose between Organic and Commercial licensing
 */

import React, { useState } from 'react';
import {
  ToggleLeft,
  ToggleRight,
  Shield,
  Users,
  Briefcase,
  DollarSign,
  Lock,
  Info,
  Check,
  AlertCircle,
  Sparkles,
} from 'lucide-react';

interface LicensingSettings {
  memoryId: string;
  memoryName: string;
  organicEnabled: boolean;
  commercialEnabled: boolean;
  organicIsFree: boolean;
  organicBasePrice: number;
  commercialBasePrice: number;
  facePinRequired: boolean;
  organicMultiplier: number;
  commercialMultiplier: number;
}

interface LicensingTypeToggleProps {
  initialSettings?: Partial<LicensingSettings>;
  onSave?: (settings: LicensingSettings) => void;
}

export default function LicensingTypeToggle({ initialSettings, onSave }: LicensingTypeToggleProps) {
  const [settings, setSettings] = useState<LicensingSettings>({
    memoryId: initialSettings?.memoryId || '',
    memoryName: initialSettings?.memoryName || 'My Memory',
    organicEnabled: initialSettings?.organicEnabled ?? true,
    commercialEnabled: initialSettings?.commercialEnabled ?? false,
    organicIsFree: initialSettings?.organicIsFree ?? true,
    organicBasePrice: initialSettings?.organicBasePrice || 0,
    commercialBasePrice: initialSettings?.commercialBasePrice || 50,
    facePinRequired: initialSettings?.facePinRequired ?? true,
    organicMultiplier: initialSettings?.organicMultiplier || 1.0,
    commercialMultiplier: initialSettings?.commercialMultiplier || 2.0,
  });

  const handleSave = () => {
    onSave?.(settings);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Sparkles className="w-6 h-6" />
          Licensing Type Configuration
        </h2>
        <p className="text-blue-100">Choose how others can use your memory: {settings.memoryName}</p>
      </div>

      {/* Organic License Toggle */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Organic License</h3>
              <p className="text-sm text-gray-600">For remixing, reposting, re-threading by peers (non-commercial)</p>
            </div>
          </div>

          <button
            onClick={() => setSettings({ ...settings, organicEnabled: !settings.organicEnabled })}
            className={`
              relative w-16 h-8 rounded-full transition-all
              ${settings.organicEnabled ? 'bg-green-500' : 'bg-gray-300'}
            `}
          >
            <div className={`
              absolute top-1 w-6 h-6 bg-white rounded-full transition-all shadow-lg
              ${settings.organicEnabled ? 'left-9' : 'left-1'}
            `} />
          </button>
        </div>

        {settings.organicEnabled && (
          <div className="space-y-4 mt-6 pt-6 border-t border-gray-200">
            {/* Free or Paid Toggle */}
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
              <div>
                <label className="font-medium text-gray-900 mb-1 block">Make it free for community?</label>
                <p className="text-sm text-gray-600">Enable free remixing for peer-to-peer sharing</p>
              </div>

              <button
                onClick={() => setSettings({ ...settings, organicIsFree: !settings.organicIsFree })}
                className={`
                  px-4 py-2 rounded-lg font-medium transition-all
                  ${settings.organicIsFree
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700'}
                `}
              >
                {settings.organicIsFree ? 'FREE' : 'PAID'}
              </button>
            </div>

            {/* Pricing */}
            {!settings.organicIsFree && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Base Price (Organic)
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={settings.organicBasePrice}
                    onChange={(e) => setSettings({ ...settings, organicBasePrice: Number(e.target.value) })}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-400 focus:outline-none"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Price multiplier: {settings.organicMultiplier}× (Total: ${(settings.organicBasePrice * settings.organicMultiplier).toFixed(2)})
                </p>
              </div>
            )}

            {/* Use Cases */}
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-3">Organic Use Cases</h4>
              <div className="space-y-2">
                {[
                  { icon: <Users className="w-4 h-4" />, text: 'Remix into Clique folder' },
                  { icon: <Users className="w-4 h-4" />, text: 'Repost in community thread' },
                  { icon: <Users className="w-4 h-4" />, text: 'Re-thread in cultural discussion' },
                ].map((useCase, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                    <div className="text-green-600">{useCase.icon}</div>
                    <span>{useCase.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Commercial License Toggle */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Commercial License</h3>
              <p className="text-sm text-gray-600">For ad campaigns, branded content, resale bundles</p>
            </div>
          </div>

          <button
            onClick={() => setSettings({ ...settings, commercialEnabled: !settings.commercialEnabled })}
            className={`
              relative w-16 h-8 rounded-full transition-all
              ${settings.commercialEnabled ? 'bg-blue-500' : 'bg-gray-300'}
            `}
          >
            <div className={`
              absolute top-1 w-6 h-6 bg-white rounded-full transition-all shadow-lg
              ${settings.commercialEnabled ? 'left-9' : 'left-1'}
            `} />
          </button>
        </div>

        {settings.commercialEnabled && (
          <div className="space-y-4 mt-6 pt-6 border-t border-gray-200">
            {/* Pricing */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Base Price (Commercial)
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  value={settings.commercialBasePrice}
                  onChange={(e) => setSettings({ ...settings, commercialBasePrice: Number(e.target.value) })}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none"
                  placeholder="50.00"
                  step="0.01"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Price multiplier: {settings.commercialMultiplier}× (Total: ${(settings.commercialBasePrice * settings.commercialMultiplier).toFixed(2)})
              </p>
            </div>

            {/* Multiplier Range */}
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-start gap-2 mb-3">
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">Dynamic Pricing</h4>
                  <p className="text-sm text-blue-800">
                    Commercial license multipliers range from 1.5× to 2.5× based on use case and LOOPRank
                  </p>
                </div>
              </div>
            </div>

            {/* Use Cases */}
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-3">Commercial Use Cases</h4>
              <div className="space-y-3">
                {[
                  { icon: <Briefcase />, text: 'Featured in paid ad', multiplier: '2.0×' },
                  { icon: <Briefcase />, text: 'Product page showcase', multiplier: '1.8×' },
                  { icon: <Briefcase />, text: 'Resale bundle', multiplier: '2.5×' },
                ].map((useCase, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-gray-700">
                      <div className="text-blue-600">{useCase.icon}</div>
                      <span>{useCase.text}</span>
                    </div>
                    <span className="font-bold text-blue-600">{useCase.multiplier}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Face Pin Requirement */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border-2 border-purple-200 p-6">
        <div className="flex items-start gap-3">
          <Lock className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <Shield className="w-5 h-5 text-purple-600" />
              Face Pin™ Verified Use
            </h3>
            <p className="text-gray-700 mb-4">
              Identity approval required for inclusion in all licensed content. This setting is always enforced to protect your rights and the rights of others in your memories.
            </p>

            <div className="flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-lg border border-purple-300 w-fit">
              <Lock className="w-4 h-4 text-purple-700" />
              <span className="text-sm font-bold text-purple-900">ALWAYS REQUIRED</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Summary */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Licensing Fee Summary</h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-green-600" />
              <div>
                <div className="font-bold text-gray-900">Organic License</div>
                <div className="text-sm text-gray-600">Community remixing</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">
                {settings.organicIsFree ? 'FREE' : `$${(settings.organicBasePrice * settings.organicMultiplier).toFixed(2)}`}
              </div>
              <div className="text-xs text-gray-600">{settings.organicMultiplier}× multiplier</div>
            </div>
          </div>

          {settings.commercialEnabled && (
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-blue-600" />
                <div>
                  <div className="font-bold text-gray-900">Commercial License</div>
                  <div className="text-sm text-gray-600">Branded content & ads</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">
                  ${(settings.commercialBasePrice * settings.commercialMultiplier).toFixed(2)}
                </div>
                <div className="text-xs text-gray-600">{settings.commercialMultiplier}× multiplier</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Important Notice */}
      <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-yellow-900">
            <span className="font-bold block mb-1">Platform Share Notice</span>
            All licensing agreements include a fixed 20% platform share. This is non-negotiable and ensures fair, consistent revenue distribution across the entire FinePOSEY ecosystem.
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleSave}
          className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:shadow-xl transition-all"
        >
          Save Licensing Settings
        </button>
      </div>
    </div>
  );
}
