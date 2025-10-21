import { useState } from 'react';
import { MessageSquare, Clock, Users, TrendingUp, ArrowRight, Sparkles } from 'lucide-react';

interface ConversationThread {
  id: string;
  topic: string;
  startedDate: Date;
  lastActivity: Date;
  participants: number;
  yourContributions: number;
  threadEvolution: 'growing' | 'stable' | 'dormant';
  styleVoiceImpact: number;
  canResumeFrom: string;
}

export default function LOOPConversationThreads() {
  const [selectedThread, setSelectedThread] = useState<string | null>(null);

  const mockThreads: ConversationThread[] = [
    {
      id: '1',
      topic: 'Sustainable Fashion in Africa',
      startedDate: new Date('2024-06-15'),
      lastActivity: new Date('2025-09-28'),
      participants: 47,
      yourContributions: 12,
      threadEvolution: 'growing',
      styleVoiceImpact: 0.89,
      canResumeFrom: 'Discussion about local sourcing',
    },
    {
      id: '2',
      topic: 'Adire Print Renaissance',
      startedDate: new Date('2024-03-10'),
      lastActivity: new Date('2025-10-01'),
      participants: 23,
      yourContributions: 8,
      threadEvolution: 'stable',
      styleVoiceImpact: 0.76,
      canResumeFrom: 'Modern interpretations of traditional patterns',
    },
    {
      id: '3',
      topic: 'Digital Fashion Shows Future',
      startedDate: new Date('2023-11-20'),
      lastActivity: new Date('2025-08-15'),
      participants: 156,
      yourContributions: 34,
      threadEvolution: 'growing',
      styleVoiceImpact: 0.94,
      canResumeFrom: 'AR try-on technology discussion',
    },
  ];

  const getEvolutionColor = (evolution: string) => {
    switch (evolution) {
      case 'growing':
        return 'from-green-500 to-emerald-500';
      case 'stable':
        return 'from-blue-500 to-cyan-500';
      case 'dormant':
        return 'from-gray-400 to-gray-500';
      default:
        return 'from-purple-500 to-blue-500';
    }
  };

  const getEvolutionLabel = (evolution: string) => {
    switch (evolution) {
      case 'growing':
        return '📈 Growing';
      case 'stable':
        return '🔄 Stable';
      case 'dormant':
        return '😴 Dormant';
      default:
        return '💬 Active';
    }
  };

  const getTimeSinceStart = (date: Date): string => {
    const months = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24 * 30));
    if (months < 12) return `${months}mo thread`;
    const years = Math.floor(months / 12);
    return `${years}y ${months % 12}mo thread`;
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-600 to-blue-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Conversation Looping</h1>
            <p className="text-white/90">Your evolving Style Voice™ across threads</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">{mockThreads.length}</p>
            <p className="text-xs text-white/80">active threads</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">{mockThreads.reduce((sum, t) => sum + t.yourContributions, 0)}</p>
            <p className="text-xs text-white/80">contributions</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">
              {Math.round((mockThreads.reduce((sum, t) => sum + t.styleVoiceImpact, 0) / mockThreads.length) * 100)}%
            </p>
            <p className="text-xs text-white/80">Style Voice™ strength</p>
          </div>
        </div>
      </div>

      {/* What is Conversation Looping */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">💬 What is Conversation Looping?</h2>
        <p className="text-gray-700 mb-4">
          Every conversation thread you join is <span className="font-semibold">remembered by LOOP™</span>.
          Threads evolve over time, and you can return to any conversation months later and pick up exactly where you left off.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3">
            <p className="font-semibold text-purple-900 text-sm mb-1">Thread Memory</p>
            <p className="text-xs text-purple-800">Never lose context, even after months</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3">
            <p className="font-semibold text-blue-900 text-sm mb-1">Style Voice™</p>
            <p className="text-xs text-blue-800">Your contributions build your cultural authority</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3">
            <p className="font-semibold text-blue-900 text-sm mb-1">Evolution Tracking</p>
            <p className="text-xs text-blue-800">See how your perspectives change over time</p>
          </div>
        </div>
      </div>

      {/* Active Threads */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-gray-900">Your Active Threads</h2>
        {mockThreads.map((thread) => (
          <div
            key={thread.id}
            className={`bg-white rounded-xl border-2 transition-all cursor-pointer ${
              selectedThread === thread.id ? 'border-purple-500 shadow-lg' : 'border-gray-200 hover:border-purple-300'
            }`}
            onClick={() => setSelectedThread(selectedThread === thread.id ? null : thread.id)}
          >
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{thread.topic}</h3>
                    <span className={`px-2 py-0.5 bg-gradient-to-r ${getEvolutionColor(thread.threadEvolution)} text-white rounded-full text-xs font-medium`}>
                      {getEvolutionLabel(thread.threadEvolution)}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{getTimeSinceStart(thread.startedDate)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{thread.participants} participants</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" />
                      <span>{thread.yourContributions} your posts</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 mb-1">Last activity</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {thread.lastActivity.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              </div>

              {/* Style Voice Impact */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <p className="text-sm font-semibold text-purple-900">Style Voice™ Impact</p>
                  </div>
                  <p className="text-sm font-bold text-purple-600">
                    {Math.round(thread.styleVoiceImpact * 100)}%
                  </p>
                </div>
                <div className="w-full bg-purple-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${thread.styleVoiceImpact * 100}%` }}
                  />
                </div>
                <p className="text-xs text-purple-700 mt-2">
                  Your contributions have shaped this thread's direction
                </p>
              </div>

              {/* Resume Point */}
              <div className="mt-3 flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  <p className="text-sm text-blue-900">
                    <span className="font-semibold">Resume from:</span> {thread.canResumeFrom}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-blue-600" />
              </div>
            </div>

            {/* Expanded Content */}
            {selectedThread === thread.id && (
              <div className="border-t border-gray-200 p-4 bg-gray-50">
                <h4 className="font-semibold text-gray-900 mb-3">Thread Evolution</h4>
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">1</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Started with {thread.participants} early adopters</p>
                      <p className="text-xs text-gray-600">{thread.startedDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">2</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Your contributions sparked 3 new sub-threads</p>
                      <p className="text-xs text-gray-600">6 months ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">3</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Thread insights influenced 2 brand collaborations</p>
                      <p className="text-xs text-gray-600">2 months ago</p>
                    </div>
                  </div>
                </div>

                <button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg py-2.5 px-4 font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2">
                  <span>Continue Thread</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Style Voice Growth */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-6 h-6" />
          <h2 className="text-xl font-bold">Your Style Voice™ is Growing</h2>
        </div>
        <p className="text-white/90 mb-4">
          Your consistent, thoughtful contributions across threads have increased your cultural authority by{' '}
          <span className="font-bold text-green-400">+34%</span> this quarter.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-xs text-white/80 mb-1">Threads Influenced</p>
            <p className="text-2xl font-bold">12</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-xs text-white/80 mb-1">Community Impact</p>
            <p className="text-2xl font-bold">847</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-xs text-white/80 mb-1">Authority Score</p>
            <p className="text-2xl font-bold">94%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
