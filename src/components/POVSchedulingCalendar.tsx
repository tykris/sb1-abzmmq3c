import React, { useState } from 'react';
import { Calendar, Clock, TrendingUp, Zap, CheckCircle, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ScheduledPOV {
  id: string;
  title: string;
  scheduledTime: string;
  scheduledDate: string;
  schedulingReason: 'optimal_engagement' | 'workload_balancing' | 'audience_timezone' | 'avoid_overlap';
  estimatedReachBoost: number;
  status: 'queued' | 'published' | 'cancelled';
  isOptimalSlot: boolean;
  isPeakTime: boolean;
}

export default function POVSchedulingCalendar() {
  const [currentWeek, setCurrentWeek] = useState(0);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const scheduledPOVs: ScheduledPOV[] = [
    {
      id: '1',
      title: 'Harajuku Street Style Guide',
      scheduledTime: '10:00 AM',
      scheduledDate: '2025-10-03',
      schedulingReason: 'optimal_engagement',
      estimatedReachBoost: 23,
      status: 'queued',
      isOptimalSlot: true,
      isPeakTime: true,
    },
    {
      id: '2',
      title: 'Sustainable Fashion Tips',
      scheduledTime: '2:00 PM',
      scheduledDate: '2025-10-03',
      schedulingReason: 'workload_balancing',
      estimatedReachBoost: 12,
      status: 'queued',
      isOptimalSlot: false,
      isPeakTime: false,
    },
    {
      id: '3',
      title: 'Y2K Fashion Comeback',
      scheduledTime: '6:00 PM',
      scheduledDate: '2025-10-04',
      schedulingReason: 'audience_timezone',
      estimatedReachBoost: 18,
      status: 'queued',
      isOptimalSlot: true,
      isPeakTime: true,
    },
    {
      id: '4',
      title: 'Minimalist Wardrobe Essentials',
      scheduledTime: '9:00 AM',
      scheduledDate: '2025-10-05',
      schedulingReason: 'optimal_engagement',
      estimatedReachBoost: 25,
      status: 'queued',
      isOptimalSlot: true,
      isPeakTime: true,
    },
  ];

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const getNextSevenDays = () => {
    const days = [];
    const today = new Date();
    today.setDate(today.getDate() + currentWeek * 7);

    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push({
        date: date.toISOString().split('T')[0],
        dayName: weekDays[date.getDay()],
        dayNumber: date.getDate(),
      });
    }
    return days;
  };

  const days = getNextSevenDays();

  const getPOVsForDate = (date: string) => {
    return scheduledPOVs.filter(pov => pov.scheduledDate === date);
  };

  const getReasonLabel = (reason: string) => {
    const labels: Record<string, string> = {
      optimal_engagement: 'Optimal Engagement',
      workload_balancing: 'Workload Balance',
      audience_timezone: 'Audience Timezone',
      avoid_overlap: 'Avoid Overlap',
    };
    return labels[reason] || reason;
  };

  const handleCancelPOV = (povId: string) => {
    console.log('Cancelled POV:', povId);
  };

  const stats = {
    totalScheduled: scheduledPOVs.length,
    optimalSlots: scheduledPOVs.filter(p => p.isOptimalSlot).length,
    avgReachBoost: Math.round(
      scheduledPOVs.reduce((sum, p) => sum + p.estimatedReachBoost, 0) / scheduledPOVs.length
    ),
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">AI-Optimized POV Schedule</h2>
          </div>
          <p className="text-gray-600">
            Automated scheduling spaces out your POVs to maximize reach while managing workload.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-blue-700" />
              <span className="text-sm font-semibold text-blue-700">Scheduled POVs</span>
            </div>
            <div className="text-3xl font-bold text-blue-900">{stats.totalScheduled}</div>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-green-700" />
              <span className="text-sm font-semibold text-green-700">Optimal Slots</span>
            </div>
            <div className="text-3xl font-bold text-green-900">{stats.optimalSlots}</div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-purple-700" />
              <span className="text-sm font-semibold text-purple-700">Avg Reach Boost</span>
            </div>
            <div className="text-3xl font-bold text-purple-900">+{stats.avgReachBoost}%</div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 text-lg">Weekly Calendar</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentWeek(currentWeek - 1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <span className="text-sm font-medium text-gray-700 px-3">
                {currentWeek === 0 ? 'This Week' : `Week ${currentWeek + 1}`}
              </span>
              <button
                onClick={() => setCurrentWeek(currentWeek + 1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {days.map((day) => {
              const povsForDay = getPOVsForDate(day.date);
              const hasOptimalSlot = povsForDay.some(p => p.isOptimalSlot);
              const isToday = day.date === new Date().toISOString().split('T')[0];

              return (
                <div
                  key={day.date}
                  onClick={() => setSelectedDate(selectedDate === day.date ? null : day.date)}
                  className={`rounded-lg border-2 p-3 cursor-pointer transition-all ${
                    isToday
                      ? 'border-blue-600 bg-blue-50'
                      : selectedDate === day.date
                      ? 'border-blue-400 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center mb-2">
                    <div className="text-xs font-semibold text-gray-600">{day.dayName}</div>
                    <div className="text-2xl font-bold text-gray-900">{day.dayNumber}</div>
                  </div>

                  {povsForDay.length > 0 && (
                    <div className="space-y-1">
                      {povsForDay.map((pov) => (
                        <div
                          key={pov.id}
                          className={`text-xs p-1.5 rounded ${
                            pov.isOptimalSlot
                              ? 'bg-green-100 text-green-800 font-semibold'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          <div className="flex items-center gap-1">
                            {pov.isOptimalSlot && <Zap className="w-3 h-3" />}
                            <Clock className="w-3 h-3" />
                            <span>{pov.scheduledTime}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {povsForDay.length === 0 && (
                    <div className="text-center text-xs text-gray-400 py-2">No POVs</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {selectedDate && (
          <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">
              Scheduled for {new Date(selectedDate).toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric'
              })}
            </h3>
            <div className="space-y-3">
              {getPOVsForDate(selectedDate).map((pov) => (
                <div
                  key={pov.id}
                  className={`bg-white rounded-lg p-4 border-2 ${
                    pov.isOptimalSlot ? 'border-green-300' : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {pov.isOptimalSlot && (
                          <span className="text-xs font-bold px-2 py-1 bg-green-100 text-green-700 rounded-full flex items-center gap-1">
                            <Zap className="w-3 h-3" />
                            OPTIMAL
                          </span>
                        )}
                        {pov.isPeakTime && (
                          <span className="text-xs font-bold px-2 py-1 bg-purple-100 text-purple-700 rounded-full">
                            PEAK TIME
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-gray-900 mb-1">{pov.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{pov.scheduledTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          <span className="text-green-700 font-semibold">+{pov.estimatedReachBoost}% reach</span>
                        </div>
                      </div>
                      <div className="mt-2 text-xs text-gray-600">
                        Reason: <span className="font-semibold">{getReasonLabel(pov.schedulingReason)}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCancelPOV(pov.id)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                      title="Cancel scheduled POV"
                    >
                      <X className="w-5 h-5 text-gray-400 group-hover:text-red-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              How AI Scheduling Works
            </h3>
            <div className="text-sm text-blue-800 space-y-1">
              <p>• Analyzes your audience engagement patterns to find peak times</p>
              <p>• Spaces out POVs to avoid overlap and maximize individual reach</p>
              <p>• Balances workload by distributing content throughout the day/week</p>
              <p>• Adjusts for different audience timezones if you have global followers</p>
              <p>• Predicts reach boost for each scheduled time slot</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
