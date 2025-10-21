import { useState } from 'react';
import { Clock, Calendar, Rewind, FastForward, Play, Pause, MapPin, Users, Heart, Sparkles, TrendingUp } from 'lucide-react';
import { useLOOPMemory } from '../hooks/useLOOPMemory';

export default function LOOPTimeMachine() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [viewMode, setViewMode] = useState<'timeline' | 'calendar' | 'map'>('timeline');

  const { memoryTimeline } = useLOOPMemory('current_user_id');

  const jumpToDate = (months: number) => {
    const newDate = new Date(selectedDate);
    newDate.setMonth(newDate.getMonth() + months);
    setSelectedDate(newDate);
  };

  const memoriesOnDate = memoryTimeline?.signals.filter((signal) => {
    const signalDate = new Date(signal.eventTimestamp);
    return (
      signalDate.getDate() === selectedDate.getDate() &&
      signalDate.getMonth() === selectedDate.getMonth() &&
      signalDate.getFullYear() === selectedDate.getFullYear()
    );
  }) || [];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <Clock className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Personal Time Machine</h1>
            <p className="text-white/90">Travel through your cultural memory graph</p>
          </div>
        </div>
      </div>

      {/* Time Controls */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => jumpToDate(-1)}
            className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
          >
            <Rewind className="w-5 h-5 text-gray-700" />
          </button>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-4 rounded-full transition-colors ${
                isPlaying ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'
              }`}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-white" />
              ) : (
                <Play className="w-6 h-6 text-white" />
              )}
            </button>

            <div className="text-center">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-5 h-5 text-gray-600" />
                <input
                  type="date"
                  value={selectedDate.toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(new Date(e.target.value))}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <p className="text-sm text-gray-600">
                {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>

          <button
            onClick={() => jumpToDate(1)}
            className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
          >
            <FastForward className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Playback Speed:</span>
          {[0.5, 1, 2, 5].map((speed) => (
            <button
              key={speed}
              onClick={() => setPlaybackSpeed(speed)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                playbackSpeed === speed
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {speed}x
            </button>
          ))}
        </div>
      </div>

      {/* View Mode Selector */}
      <div className="flex gap-2">
        <button
          onClick={() => setViewMode('timeline')}
          className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
            viewMode === 'timeline'
              ? 'bg-purple-600 text-white'
              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}
        >
          Timeline View
        </button>
        <button
          onClick={() => setViewMode('calendar')}
          className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
            viewMode === 'calendar'
              ? 'bg-purple-600 text-white'
              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}
        >
          Calendar View
        </button>
        <button
          onClick={() => setViewMode('map')}
          className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
            viewMode === 'map'
              ? 'bg-purple-600 text-white'
              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}
        >
          Map View
        </button>
      </div>

      {/* Memories on Selected Date */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Memories from {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </h2>

        {memoriesOnDate.length > 0 ? (
          <div className="space-y-4">
            {memoriesOnDate.map((signal, index) => (
              <div
                key={signal.id}
                className="relative pl-8 pb-4 border-l-2 border-purple-200 last:border-l-0 last:pb-0"
              >
                <div className="absolute -left-3 top-0 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{index + 1}</span>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-900 capitalize">
                        {signal.signalType.replace('_', ' ')}
                      </p>
                      <p className="text-sm text-gray-600">
                        {new Date(signal.eventTimestamp).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                      {Math.round(signal.strengthScore * 100)}% strength
                    </span>
                  </div>

                  {signal.locationName && (
                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-700">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span>{signal.locationName}</span>
                    </div>
                  )}

                  {signal.peopleInvolved && signal.peopleInvolved.length > 0 && (
                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-700">
                      <Users className="w-4 h-4 text-gray-500" />
                      <span>{signal.peopleInvolved.length} people involved</span>
                    </div>
                  )}

                  {signal.emotionTags && signal.emotionTags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {signal.emotionTags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 bg-white/80 text-purple-700 rounded-full text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-600">No memories recorded on this date</p>
            <p className="text-sm text-gray-500 mt-1">Try selecting a different date</p>
          </div>
        )}
      </div>

      {/* Quick Stats for Selected Date */}
      {memoriesOnDate.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <p className="font-semibold text-blue-900">Total Signals</p>
            </div>
            <p className="text-3xl font-bold text-blue-900">{memoriesOnDate.length}</p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Heart className="w-5 h-5 text-purple-600" />
              <p className="font-semibold text-purple-900">Avg Strength</p>
            </div>
            <p className="text-3xl font-bold text-purple-900">
              {Math.round(
                memoriesOnDate.reduce((sum, s) => sum + s.strengthScore, 0) / memoriesOnDate.length * 100
              )}%
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-blue-600" />
              <p className="font-semibold text-blue-900">People Met</p>
            </div>
            <p className="text-3xl font-bold text-blue-900">
              {new Set(memoriesOnDate.flatMap(s => s.peopleInvolved || [])).size}
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-5 h-5 text-orange-600" />
              <p className="font-semibold text-orange-900">Locations</p>
            </div>
            <p className="text-3xl font-bold text-orange-900">
              {new Set(memoriesOnDate.filter(s => s.locationName).map(s => s.locationName)).size}
            </p>
          </div>
        </div>
      )}

      {/* Navigation Hints */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <h3 className="text-lg font-bold mb-4">⏰ Time Travel Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4" />
              <p className="font-semibold text-sm">Rediscover Moments</p>
            </div>
            <p className="text-xs text-white/80">
              Revisit your favorite cultural experiences and see how they shaped your taste
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4" />
              <p className="font-semibold text-sm">Track Evolution</p>
            </div>
            <p className="text-xs text-white/80">
              Watch your style identity evolve over weeks, months, and years
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Heart className="w-4 h-4" />
              <p className="font-semibold text-sm">Memory Connections</p>
            </div>
            <p className="text-xs text-white/80">
              See how past moments connect to present interests and future trends
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
