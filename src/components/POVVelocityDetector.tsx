import React from 'react';
import { TrendingUp, AlertTriangle, Activity, Clock, Pause, CheckCircle } from 'lucide-react';

interface VelocityAlert {
  id: string;
  timeWindow: '24h' | '3d' | '7d' | '30d';
  povCount: number;
  expectedCount: number;
  velocityRatio: number;
  alertSeverity: 'warning' | 'moderate' | 'high' | 'critical';
  alertMessage: string;
  recommendedActions: string[];
  userAcknowledged: boolean;
  createdAt: string;
}

export default function POVVelocityDetector() {
  const currentVelocity = {
    last24h: { count: 6, expected: 2, ratio: 3.0 },
    last3d: { count: 14, expected: 6, ratio: 2.33 },
    last7d: { count: 22, expected: 14, ratio: 1.57 },
    last30d: { count: 58, expected: 45, ratio: 1.29 },
  };

  const alerts: VelocityAlert[] = [
    {
      id: '1',
      timeWindow: '24h',
      povCount: 6,
      expectedCount: 2,
      velocityRatio: 3.0,
      alertSeverity: 'critical',
      alertMessage: 'Creating POVs at 3x your normal pace in the last 24 hours',
      recommendedActions: [
        'Enable Deep Focus Mode immediately',
        'Take a 24-hour break from POV creation',
        'Review pending commitments and defer non-urgent ones',
        'Connect with your support network'
      ],
      userAcknowledged: false,
      createdAt: '2 hours ago',
    },
    {
      id: '2',
      timeWindow: '3d',
      povCount: 14,
      expectedCount: 6,
      velocityRatio: 2.33,
      alertSeverity: 'high',
      alertMessage: 'POV creation velocity is significantly elevated over 3 days',
      recommendedActions: [
        'Consider enabling Limited Engagement mode',
        'Schedule rest periods between POV sessions',
        'Review quality vs. quantity balance'
      ],
      userAcknowledged: false,
      createdAt: '1 day ago',
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-50 border-red-300 text-red-900';
      case 'high': return 'bg-orange-50 border-orange-300 text-orange-900';
      case 'moderate': return 'bg-amber-50 border-amber-300 text-amber-900';
      default: return 'bg-blue-50 border-blue-300 text-blue-900';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <AlertTriangle className="w-6 h-6 text-red-600" />;
      case 'high': return <TrendingUp className="w-6 h-6 text-orange-600" />;
      default: return <Activity className="w-6 h-6 text-amber-600" />;
    }
  };

  const getRatioColor = (ratio: number) => {
    if (ratio >= 2.5) return 'text-red-600 bg-red-100';
    if (ratio >= 2.0) return 'text-orange-600 bg-orange-100';
    if (ratio >= 1.5) return 'text-amber-600 bg-amber-100';
    return 'text-green-600 bg-green-100';
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">POV Velocity Monitor</h2>
          </div>
          <p className="text-gray-600">
            Real-time detection of unsustainable creation patterns to prevent burnout.
          </p>
        </div>

        {alerts.length > 0 && (
          <div className="mb-6 space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className={`border-2 rounded-lg p-5 ${getSeverityColor(alert.alertSeverity)}`}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {getSeverityIcon(alert.alertSeverity)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-lg">
                            {alert.alertSeverity === 'critical' ? 'Critical Alert' : 'High Activity Warning'}
                          </h3>
                          <span className="text-xs font-semibold px-2 py-1 bg-white rounded-full uppercase">
                            {alert.timeWindow}
                          </span>
                        </div>
                        <p className="font-semibold mb-1">{alert.alertMessage}</p>
                        <p className="text-sm opacity-90">
                          {alert.povCount} POVs created vs. {alert.expectedCount} expected ({alert.velocityRatio}x normal pace)
                        </p>
                      </div>
                      <Clock className="w-5 h-5 opacity-60" />
                    </div>

                    <div className="mt-4 pt-4 border-t border-current opacity-30" />

                    <div className="mt-4">
                      <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                        <Pause className="w-4 h-4" />
                        Recommended Actions
                      </h4>
                      <ul className="space-y-2">
                        {alert.recommendedActions.map((action, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <button className="px-4 py-2 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                        Acknowledge & Enable Focus Mode
                      </button>
                      <button className="px-4 py-2 bg-transparent border-2 border-white font-semibold rounded-lg hover:bg-white hover:bg-opacity-20 transition-colors">
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-700 text-sm">Last 24 Hours</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-bold ${getRatioColor(currentVelocity.last24h.ratio)}`}>
                {currentVelocity.last24h.ratio}x
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {currentVelocity.last24h.count}
            </div>
            <div className="text-sm text-gray-600">
              Expected: {currentVelocity.last24h.expected}
            </div>
            <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  currentVelocity.last24h.ratio >= 2.5 ? 'bg-red-600' :
                  currentVelocity.last24h.ratio >= 2.0 ? 'bg-orange-600' :
                  currentVelocity.last24h.ratio >= 1.5 ? 'bg-amber-600' : 'bg-green-600'
                }`}
                style={{ width: `${Math.min((currentVelocity.last24h.count / (currentVelocity.last24h.expected * 2)) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-700 text-sm">Last 3 Days</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-bold ${getRatioColor(currentVelocity.last3d.ratio)}`}>
                {currentVelocity.last3d.ratio.toFixed(2)}x
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {currentVelocity.last3d.count}
            </div>
            <div className="text-sm text-gray-600">
              Expected: {currentVelocity.last3d.expected}
            </div>
            <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  currentVelocity.last3d.ratio >= 2.5 ? 'bg-red-600' :
                  currentVelocity.last3d.ratio >= 2.0 ? 'bg-orange-600' :
                  currentVelocity.last3d.ratio >= 1.5 ? 'bg-amber-600' : 'bg-green-600'
                }`}
                style={{ width: `${Math.min((currentVelocity.last3d.count / (currentVelocity.last3d.expected * 2)) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-700 text-sm">Last 7 Days</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-bold ${getRatioColor(currentVelocity.last7d.ratio)}`}>
                {currentVelocity.last7d.ratio.toFixed(2)}x
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {currentVelocity.last7d.count}
            </div>
            <div className="text-sm text-gray-600">
              Expected: {currentVelocity.last7d.expected}
            </div>
            <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  currentVelocity.last7d.ratio >= 2.5 ? 'bg-red-600' :
                  currentVelocity.last7d.ratio >= 2.0 ? 'bg-orange-600' :
                  currentVelocity.last7d.ratio >= 1.5 ? 'bg-amber-600' : 'bg-green-600'
                }`}
                style={{ width: `${Math.min((currentVelocity.last7d.count / (currentVelocity.last7d.expected * 2)) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-700 text-sm">Last 30 Days</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-bold ${getRatioColor(currentVelocity.last30d.ratio)}`}>
                {currentVelocity.last30d.ratio.toFixed(2)}x
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {currentVelocity.last30d.count}
            </div>
            <div className="text-sm text-gray-600">
              Expected: {currentVelocity.last30d.expected}
            </div>
            <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  currentVelocity.last30d.ratio >= 2.5 ? 'bg-red-600' :
                  currentVelocity.last30d.ratio >= 2.0 ? 'bg-orange-600' :
                  currentVelocity.last30d.ratio >= 1.5 ? 'bg-amber-600' : 'bg-green-600'
                }`}
                style={{ width: `${Math.min((currentVelocity.last30d.count / (currentVelocity.last30d.expected * 2)) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">How Velocity Detection Works</h3>
          <div className="text-sm text-blue-800 space-y-1">
            <p>• We track your normal POV creation patterns over time</p>
            <p>• Alerts trigger when you exceed 2x your baseline pace</p>
            <p>• Critical alerts at 2.5x+ suggest immediate action needed</p>
            <p>• System suggests Focus Mode settings based on your velocity</p>
          </div>
        </div>
      </div>
    </div>
  );
}
