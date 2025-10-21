import { useState } from 'react';
import { DollarSign, TrendingUp, Award, Users, MessageSquare, Camera, Zap } from 'lucide-react';

interface MonetizationEvent {
  id: string;
  type: 'highlight_recall' | 'style_node_licensing' | 'peer_review_boost' | 'hangout_replay' | 'thread_authority';
  title: string;
  description: string;
  revenue: number;
  date: Date;
  status: 'pending' | 'processing' | 'paid';
}

export default function LOOPMonetizationDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d' | 'all'>('30d');

  const monetizationTypes = {
    highlight_recall: {
      icon: Camera,
      label: 'Highlight Recall',
      color: 'from-blue-500 to-blue-600',
      description: 'Re-clone = new affiliate/recommendation revenue',
    },
    style_node_licensing: {
      icon: Zap,
      label: 'Style Node™ Licensing',
      color: 'from-purple-500 to-purple-600',
      description: 'Licensing as trends resurface (timeless trends have ROI over years)',
    },
    peer_review_boost: {
      icon: Award,
      label: 'Peer Review Boost',
      color: 'from-green-500 to-green-600',
      description: 'Boost to your creator trust score = more visibility + sales',
    },
    hangout_replay: {
      icon: Users,
      label: 'Hangout Replay',
      color: 'from-blue-500 to-blue-600',
      description: 'Bundle as monetizable event experience',
    },
    thread_authority: {
      icon: MessageSquare,
      label: 'Thread Authority',
      color: 'from-orange-500 to-orange-600',
      description: 'Style Voice™ builds credibility → brand partnerships',
    },
  };

  const mockEvents: MonetizationEvent[] = [
    {
      id: '1',
      type: 'highlight_recall',
      title: 'Re-clone from Paris Fashion Week folder',
      description: '12 people re-cloned items after viewing your memory',
      revenue: 15600,
      date: new Date('2025-10-02'),
      status: 'paid',
    },
    {
      id: '2',
      type: 'style_node_licensing',
      title: 'Adire Print Style Node™ licensed by @brandX',
      description: '3-month licensing agreement',
      revenue: 45000,
      date: new Date('2025-10-01'),
      status: 'paid',
    },
    {
      id: '3',
      type: 'peer_review_boost',
      title: 'Trust score increased → 34% more visibility',
      description: 'Led to 89 additional product views',
      revenue: 8900,
      date: new Date('2025-09-30'),
      status: 'paid',
    },
    {
      id: '4',
      type: 'hangout_replay',
      title: 'Lagos Fashion Week Day 2 bundled experience',
      description: 'Sold as premium memory package',
      revenue: 28000,
      date: new Date('2025-09-28'),
      status: 'paid',
    },
    {
      id: '5',
      type: 'thread_authority',
      title: 'Brand partnership from Sustainable Fashion thread',
      description: 'Your thread authority led to paid collaboration',
      revenue: 125000,
      date: new Date('2025-09-25'),
      status: 'processing',
    },
  ];

  const totalRevenue = mockEvents.reduce((sum, event) => sum + event.revenue, 0);
  const paidRevenue = mockEvents.filter(e => e.status === 'paid').reduce((sum, e) => sum + e.revenue, 0);
  const pendingRevenue = mockEvents.filter(e => e.status === 'processing').reduce((sum, e) => sum + e.revenue, 0);

  const revenueByType = Object.keys(monetizationTypes).reduce((acc, type) => {
    const typeRevenue = mockEvents
      .filter(e => e.type === type)
      .reduce((sum, e) => sum + e.revenue, 0);
    return { ...acc, [type]: typeRevenue };
  }, {} as Record<string, number>);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <DollarSign className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">LOOP™ Monetization</h1>
            <p className="text-white/90">Your memory generates revenue over time</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="w-4 h-4" />
              <p className="text-sm opacity-90">Total Revenue</p>
            </div>
            <p className="text-3xl font-bold">₦{totalRevenue.toLocaleString()}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4" />
              <p className="text-sm opacity-90">Paid Out</p>
            </div>
            <p className="text-3xl font-bold">₦{paidRevenue.toLocaleString()}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4" />
              <p className="text-sm opacity-90">Processing</p>
            </div>
            <p className="text-3xl font-bold">₦{pendingRevenue.toLocaleString()}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Award className="w-4 h-4" />
              <p className="text-sm opacity-90">Avg per Event</p>
            </div>
            <p className="text-3xl font-bold">₦{Math.round(totalRevenue / mockEvents.length).toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* What is LOOP Monetization */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">💰 How LOOP™ Monetization Works</h2>
        <p className="text-gray-700 mb-6">
          Your cultural memory doesn't just preserve moments — it <span className="font-semibold">generates revenue over time</span>.
          Every interaction, style node, and conversation you create has lasting economic value.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {(Object.entries(monetizationTypes) as [keyof typeof monetizationTypes, typeof monetizationTypes[keyof typeof monetizationTypes]][]).map(([type, config]) => {
            const Icon = config.icon;
            const revenue = revenueByType[type] || 0;

            return (
              <div key={type} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
                <div className={`w-12 h-12 bg-gradient-to-br ${config.color} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1">{config.label}</h3>
                <p className="text-xs text-gray-600 mb-3">{config.description}</p>
                <p className="text-2xl font-bold text-gray-900">₦{revenue.toLocaleString()}</p>
                <p className="text-xs text-gray-500">earned</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Period Selector */}
      <div className="flex gap-2">
        {[
          { value: '7d', label: '7 Days' },
          { value: '30d', label: '30 Days' },
          { value: '90d', label: '90 Days' },
          { value: 'all', label: 'All Time' },
        ].map((period) => (
          <button
            key={period.value}
            onClick={() => setSelectedPeriod(period.value as any)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedPeriod === period.value
                ? 'bg-green-600 text-white'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {period.label}
          </button>
        ))}
      </div>

      {/* Monetization Events */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Recent Events</h2>
        {mockEvents.map((event) => {
          const config = monetizationTypes[event.type];
          const Icon = config.icon;

          return (
            <div
              key={event.id}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:border-green-300 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${config.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-gray-900">{event.title}</h3>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            event.status === 'paid'
                              ? 'bg-green-100 text-green-700'
                              : event.status === 'processing'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {event.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                      <p className="text-xs text-gray-500">
                        {event.date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>

                    <div className="text-right ml-4">
                      <p className="text-2xl font-bold text-green-600">
                        ₦{event.revenue.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500">{config.label}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue Breakdown */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <h3 className="text-xl font-bold mb-4">📊 Revenue Breakdown</h3>
        <div className="space-y-4">
          {(Object.entries(monetizationTypes) as [keyof typeof monetizationTypes, typeof monetizationTypes[keyof typeof monetizationTypes]][]).map(([type, config]) => {
            const revenue = revenueByType[type] || 0;
            const percentage = (revenue / totalRevenue) * 100;

            return (
              <div key={type}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{config.label}</span>
                  <span className="text-sm font-bold">₦{revenue.toLocaleString()} ({Math.round(percentage)}%)</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div
                    className={`bg-gradient-to-r ${config.color} h-2 rounded-full transition-all duration-500`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
          <p className="text-sm text-white/90">
            <span className="font-semibold">Platform Fee:</span> 15% •
            <span className="font-semibold"> Your Net:</span> 85% •
            <span className="font-semibold"> Total Net Revenue:</span> ₦{Math.round(totalRevenue * 0.85).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Key Insights */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">💡 Key Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4">
            <TrendingUp className="w-6 h-6 text-green-600 mb-2" />
            <p className="font-semibold text-gray-900 mb-1">Growing Revenue</p>
            <p className="text-sm text-gray-600">Your LOOP™ monetization has grown +127% this quarter</p>
          </div>
          <div className="bg-white rounded-lg p-4">
            <Award className="w-6 h-6 text-purple-600 mb-2" />
            <p className="font-semibold text-gray-900 mb-1">Top Performer</p>
            <p className="text-sm text-gray-600">Style Node™ licensing is your highest revenue source</p>
          </div>
          <div className="bg-white rounded-lg p-4">
            <Zap className="w-6 h-6 text-orange-600 mb-2" />
            <p className="font-semibold text-gray-900 mb-1">Long-Term Value</p>
            <p className="text-sm text-gray-600">Timeless trends generate ROI for years</p>
          </div>
        </div>
      </div>
    </div>
  );
}
