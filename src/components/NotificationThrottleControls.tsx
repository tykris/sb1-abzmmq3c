import React, { useState } from 'react';
import { Bell, BellOff, Clock, Filter, Package } from 'lucide-react';

interface ThrottleRule {
  notificationType: 'clone_alert' | 'handoff_request' | 'brand_offer' | 'like' | 'comment' | 'follow';
  label: string;
  throttleEnabled: boolean;
  maxPerHour: number;
  maxPerDay: number;
  batchNotifications: boolean;
  batchFrequency: 'hourly' | 'daily' | 'weekly';
  priorityBypass: boolean;
  currentHourCount: number;
  currentDayCount: number;
}

export default function NotificationThrottleControls() {
  const [rules, setRules] = useState<ThrottleRule[]>([
    {
      notificationType: 'clone_alert',
      label: 'Clone Alerts',
      throttleEnabled: true,
      maxPerHour: 3,
      maxPerDay: 15,
      batchNotifications: true,
      batchFrequency: 'hourly',
      priorityBypass: true,
      currentHourCount: 2,
      currentDayCount: 8,
    },
    {
      notificationType: 'handoff_request',
      label: 'Handoff Requests',
      throttleEnabled: true,
      maxPerHour: 2,
      maxPerDay: 10,
      batchNotifications: false,
      batchFrequency: 'daily',
      priorityBypass: true,
      currentHourCount: 1,
      currentDayCount: 4,
    },
    {
      notificationType: 'brand_offer',
      label: 'Brand Offers',
      throttleEnabled: true,
      maxPerHour: 1,
      maxPerDay: 5,
      batchNotifications: false,
      batchFrequency: 'daily',
      priorityBypass: true,
      currentHourCount: 0,
      currentDayCount: 2,
    },
    {
      notificationType: 'like',
      label: 'Likes',
      throttleEnabled: true,
      maxPerHour: 10,
      maxPerDay: 100,
      batchNotifications: true,
      batchFrequency: 'daily',
      priorityBypass: false,
      currentHourCount: 7,
      currentDayCount: 42,
    },
    {
      notificationType: 'comment',
      label: 'Comments',
      throttleEnabled: true,
      maxPerHour: 5,
      maxPerDay: 30,
      batchNotifications: true,
      batchFrequency: 'hourly',
      priorityBypass: false,
      currentHourCount: 3,
      currentDayCount: 18,
    },
    {
      notificationType: 'follow',
      label: 'New Followers',
      throttleEnabled: false,
      maxPerHour: 5,
      maxPerDay: 50,
      batchNotifications: true,
      batchFrequency: 'daily',
      priorityBypass: false,
      currentHourCount: 2,
      currentDayCount: 12,
    },
  ]);

  const [expandedRule, setExpandedRule] = useState<string | null>(null);

  const updateRule = (index: number, updates: Partial<ThrottleRule>) => {
    const updated = [...rules];
    updated[index] = { ...updated[index], ...updates };
    setRules(updated);
  };

  const toggleThrottle = (index: number) => {
    updateRule(index, { throttleEnabled: !rules[index].throttleEnabled });
  };

  const getUsageColor = (current: number, max: number) => {
    const percentage = (current / max) * 100;
    if (percentage >= 90) return 'bg-red-600';
    if (percentage >= 70) return 'bg-amber-600';
    return 'bg-green-600';
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Bell className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Notification Throttling</h2>
          </div>
          <p className="text-gray-600">
            Control how many notifications you receive to prevent overwhelm while staying connected.
          </p>
        </div>

        <div className="space-y-4">
          {rules.map((rule, index) => (
            <div key={rule.notificationType} className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="p-5 bg-white">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    {rule.throttleEnabled ? (
                      <Bell className="w-5 h-5 text-blue-600" />
                    ) : (
                      <BellOff className="w-5 h-5 text-gray-400" />
                    )}
                    <div>
                      <h3 className="font-bold text-gray-900">{rule.label}</h3>
                      <p className="text-sm text-gray-600">
                        {rule.throttleEnabled ? 'Throttled' : 'All notifications enabled'}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleThrottle(index)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      rule.throttleEnabled
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {rule.throttleEnabled ? 'Enabled' : 'Disabled'}
                  </button>
                </div>

                {rule.throttleEnabled && (
                  <>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-gray-700">This Hour</span>
                          <span className="text-sm text-gray-600">
                            {rule.currentHourCount} / {rule.maxPerHour}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all ${getUsageColor(
                              rule.currentHourCount,
                              rule.maxPerHour
                            )}`}
                            style={{ width: `${Math.min((rule.currentHourCount / rule.maxPerHour) * 100, 100)}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-gray-700">Today</span>
                          <span className="text-sm text-gray-600">
                            {rule.currentDayCount} / {rule.maxPerDay}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all ${getUsageColor(
                              rule.currentDayCount,
                              rule.maxPerDay
                            )}`}
                            style={{ width: `${Math.min((rule.currentDayCount / rule.maxPerDay) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setExpandedRule(expandedRule === rule.notificationType ? null : rule.notificationType)}
                      className="text-blue-600 text-sm font-medium hover:text-blue-700"
                    >
                      {expandedRule === rule.notificationType ? '− Hide Settings' : '+ Configure Limits'}
                    </button>

                    {expandedRule === rule.notificationType && (
                      <div className="mt-4 pt-4 border-t border-gray-200 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                              Max Per Hour
                            </label>
                            <input
                              type="number"
                              value={rule.maxPerHour}
                              onChange={(e) => updateRule(index, { maxPerHour: parseInt(e.target.value) || 0 })}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              min="0"
                              max="50"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                              Max Per Day
                            </label>
                            <input
                              type="number"
                              value={rule.maxPerDay}
                              onChange={(e) => updateRule(index, { maxPerDay: parseInt(e.target.value) || 0 })}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              min="0"
                              max="200"
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <input
                            type="checkbox"
                            checked={rule.batchNotifications}
                            onChange={(e) => updateRule(index, { batchNotifications: e.target.checked })}
                            className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                          />
                          <div className="flex-1">
                            <label className="font-semibold text-gray-900 block">
                              <Package className="w-4 h-4 inline mr-1" />
                              Batch Notifications
                            </label>
                            <p className="text-sm text-gray-600">Bundle multiple into a digest</p>
                          </div>
                          {rule.batchNotifications && (
                            <select
                              value={rule.batchFrequency}
                              onChange={(e) => updateRule(index, { batchFrequency: e.target.value as any })}
                              className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="hourly">Hourly</option>
                              <option value="daily">Daily</option>
                              <option value="weekly">Weekly</option>
                            </select>
                          )}
                        </div>

                        <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <input
                            type="checkbox"
                            checked={rule.priorityBypass}
                            onChange={(e) => updateRule(index, { priorityBypass: e.target.checked })}
                            className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                          />
                          <div>
                            <label className="font-semibold text-gray-900 block">
                              <Filter className="w-4 h-4 inline mr-1" />
                              Priority Bypass
                            </label>
                            <p className="text-sm text-gray-600">Allow high-priority notifications through limits</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <Clock className="w-5 h-5 text-gray-600" />
            <div>
              <h3 className="font-semibold text-gray-900">Auto-Reset</h3>
              <p className="text-sm text-gray-600">
                Hourly limits reset every hour. Daily limits reset at midnight.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
