import React, { useState } from 'react';
import { Shield, Clock, Filter, Bell, TrendingUp, AlertCircle } from 'lucide-react';

interface FocusModeSettings {
  isEnabled: boolean;
  modeType: 'deep_focus' | 'limited_engagement' | 'balanced' | 'off';
  povInviteLimit: number;
  brandRequestLimit: number;
  collabLimit: number;
  autoQueueExcess: boolean;
  quietHoursStart: string;
  quietHoursEnd: string;
  quietDays: string[];
  emergencyOverride: boolean;
}

export default function CreatorFocusMode() {
  const [settings, setSettings] = useState<FocusModeSettings>({
    isEnabled: false,
    modeType: 'off',
    povInviteLimit: 5,
    brandRequestLimit: 3,
    collabLimit: 5,
    autoQueueExcess: true,
    quietHoursStart: '22:00',
    quietHoursEnd: '08:00',
    quietDays: [],
    emergencyOverride: false,
  });

  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleToggleFocusMode = () => {
    setSettings({
      ...settings,
      isEnabled: !settings.isEnabled,
      modeType: !settings.isEnabled ? 'balanced' : 'off',
    });
  };

  const modeDescriptions = {
    deep_focus: 'Maximum protection. Only critical high-value requests (Vogue, luxury brands). Queue everything else.',
    limited_engagement: 'Moderate filtering. Allow mid-tier+ brands and trusted collaborators. Queue lower priority.',
    balanced: 'Smart filtering. AI prioritizes valuable opportunities while managing volume.',
    off: 'All notifications and requests come through immediately.',
  };

  const capacityData = {
    activeCollabs: 8,
    pendingInvites: 23,
    todayPOVs: 4,
    capacityUtilization: 87,
    burnoutRisk: 'moderate',
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-8 h-8 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">Creator Focus Mode</h2>
            </div>
            <p className="text-gray-600">
              Protect your energy and mental health while viral POVs drive opportunity overload.
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <button
              onClick={handleToggleFocusMode}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                settings.isEnabled
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {settings.isEnabled ? 'Enabled' : 'Disabled'}
            </button>
            {settings.isEnabled && (
              <span className="text-sm text-blue-600 font-medium">
                {settings.modeType.replace('_', ' ').toUpperCase()}
              </span>
            )}
          </div>
        </div>

        {capacityData.burnoutRisk !== 'low' && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-900 mb-1">
                {capacityData.burnoutRisk === 'critical' ? 'High Burnout Risk Detected' : 'Moderate Activity Level'}
              </h3>
              <p className="text-sm text-amber-800">
                You have {capacityData.pendingInvites} pending invites, {capacityData.activeCollabs} active collaborations,
                and created {capacityData.todayPOVs} POVs today. Consider enabling Focus Mode.
              </p>
            </div>
          </div>
        )}

        {settings.isEnabled && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Focus Mode Level</label>
              <div className="grid grid-cols-1 gap-3">
                {(['deep_focus', 'limited_engagement', 'balanced'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setSettings({ ...settings, modeType: mode })}
                    className={`text-left p-4 rounded-lg border-2 transition-all ${
                      settings.modeType === mode
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-900 capitalize">
                        {mode.replace('_', ' ')}
                      </span>
                      {settings.modeType === mode && (
                        <span className="text-blue-600 text-sm font-medium">Active</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{modeDescriptions[mode]}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Filter className="w-4 h-4 inline mr-1" />
                  POV Invites/Day
                </label>
                <input
                  type="number"
                  value={settings.povInviteLimit}
                  onChange={(e) => setSettings({ ...settings, povInviteLimit: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                  max="20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <TrendingUp className="w-4 h-4 inline mr-1" />
                  Brand Requests/Day
                </label>
                <input
                  type="number"
                  value={settings.brandRequestLimit}
                  onChange={(e) => setSettings({ ...settings, brandRequestLimit: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                  max="15"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Bell className="w-4 h-4 inline mr-1" />
                  Collaboration Limit
                </label>
                <input
                  type="number"
                  value={settings.collabLimit}
                  onChange={(e) => setSettings({ ...settings, collabLimit: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                  max="20"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <input
                type="checkbox"
                checked={settings.autoQueueExcess}
                onChange={(e) => setSettings({ ...settings, autoQueueExcess: e.target.checked })}
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <div>
                <label className="font-semibold text-gray-900 block">Auto-Queue Excess Requests</label>
                <p className="text-sm text-gray-600">Requests beyond your limits go to a pending tray for later review</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
              <input
                type="checkbox"
                checked={settings.emergencyOverride}
                onChange={(e) => setSettings({ ...settings, emergencyOverride: e.target.checked })}
                className="w-5 h-5 text-red-600 rounded focus:ring-2 focus:ring-red-500"
              />
              <div>
                <label className="font-semibold text-gray-900 block">Emergency Override Mode</label>
                <p className="text-sm text-gray-600">Only allow critical high-value requests (luxury brands, major licensing)</p>
              </div>
            </div>

            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-blue-600 font-medium text-sm hover:text-blue-700"
            >
              {showAdvanced ? '− Hide' : '+ Show'} Advanced Settings
            </button>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Clock className="w-4 h-4 inline mr-1" />
                    Quiet Hours
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="time"
                      value={settings.quietHoursStart}
                      onChange={(e) => setSettings({ ...settings, quietHoursStart: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-gray-600">to</span>
                    <input
                      type="time"
                      value={settings.quietHoursEnd}
                      onChange={(e) => setSettings({ ...settings, quietHoursEnd: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <p className="text-sm text-gray-600 mt-2">No notifications during these hours (except emergencies)</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Quiet Days</label>
                  <div className="flex flex-wrap gap-2">
                    {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => (
                      <button
                        key={day}
                        onClick={() => {
                          const updated = settings.quietDays.includes(day)
                            ? settings.quietDays.filter(d => d !== day)
                            : [...settings.quietDays, day];
                          setSettings({ ...settings, quietDays: updated });
                        }}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          settings.quietDays.includes(day)
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border border-gray-300 text-gray-700 hover:border-gray-400'
                        }`}
                      >
                        {day.slice(0, 3)}
                      </button>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mt-2">Minimize notifications on selected days</p>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Your Current Capacity</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{capacityData.activeCollabs}</div>
              <div className="text-sm text-gray-600">Active Collabs</div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{capacityData.pendingInvites}</div>
              <div className="text-sm text-gray-600">Pending Invites</div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{capacityData.todayPOVs}</div>
              <div className="text-sm text-gray-600">POVs Today</div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{capacityData.capacityUtilization}%</div>
              <div className="text-sm text-gray-600">Capacity Used</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
