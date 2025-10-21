import { useState } from 'react';
import { MessageCircle, TrendingUp, Clock, AlertCircle, ArrowRight } from 'lucide-react';

interface UnfinishedThread {
  id: string;
  type: 'partial_review' | 'missed_folder' | 'incomplete_conversation' | 'trending_comment';
  title: string;
  context: string;
  originalDate: Date;
  trendingStatus?: {
    isActive: boolean;
    engagementCount: number;
    velocity: 'rising' | 'stable' | 'declining';
  };
  thumbnail: string;
}

export default function LOOPUnfinishedThreads() {
  const [threads] = useState<UnfinishedThread[]>([
    {
      id: '1',
      type: 'trending_comment',
      title: 'Your comment on "Gorpcore x Lagos"',
      context: 'Your comment is now trending with 47 responses',
      originalDate: new Date('2025-09-28'),
      trendingStatus: {
        isActive: true,
        engagementCount: 47,
        velocity: 'rising',
      },
      thumbnail: '💬',
    },
    {
      id: '2',
      type: 'partial_review',
      title: 'Incomplete review for Ankara Maxi Dress',
      context: 'You started a review 5 days ago but never finished',
      originalDate: new Date('2025-09-29'),
      thumbnail: '✍️',
    },
    {
      id: '3',
      type: 'missed_folder',
      title: 'Tokyo Street Style - Part 2',
      context: 'You saved Part 1 but never viewed Part 2 (12 new items)',
      originalDate: new Date('2025-09-25'),
      thumbnail: '📁',
    },
    {
      id: '4',
      type: 'incomplete_conversation',
      title: 'Thread with Zara about sustainable sourcing',
      context: 'Zara replied 3 days ago, you haven\'t responded',
      originalDate: new Date('2025-10-01'),
      thumbnail: '💭',
    },
  ]);

  const getTypeConfig = (type: UnfinishedThread['type']) => {
    switch (type) {
      case 'trending_comment':
        return {
          color: 'from-orange-500 to-red-500',
          bgColor: 'bg-orange-50',
          borderColor: 'border-orange-300',
          label: 'Trending',
          icon: TrendingUp,
        };
      case 'partial_review':
        return {
          color: 'from-blue-500 to-cyan-500',
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-300',
          label: 'Incomplete',
          icon: AlertCircle,
        };
      case 'missed_folder':
        return {
          color: 'from-purple-500 to-indigo-500',
          bgColor: 'bg-purple-50',
          borderColor: 'border-purple-300',
          label: 'Missed',
          icon: Clock,
        };
      case 'incomplete_conversation':
        return {
          color: 'from-green-500 to-emerald-500',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-300',
          label: 'Waiting',
          icon: MessageCircle,
        };
    }
  };

  const getVelocityColor = (velocity: string) => {
    switch (velocity) {
      case 'rising':
        return 'text-green-600';
      case 'stable':
        return 'text-blue-600';
      case 'declining':
        return 'text-gray-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 via-red-600 to-blue-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <MessageCircle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Unfinished Threads</h1>
            <p className="text-white/90">Follow up on partial reviews & missed folders</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">{threads.length}</p>
            <p className="text-xs text-white/80">unfinished</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">
              {threads.filter(t => t.trendingStatus?.isActive).length}
            </p>
            <p className="text-xs text-white/80">trending now</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">72%</p>
            <p className="text-xs text-white/80">completion rate</p>
          </div>
        </div>
      </div>

      {/* What are Unfinished Threads */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">🧾 What are Unfinished Threads?</h2>
        <p className="text-gray-700 mb-4">
          Unfinished Threads remind you of <span className="font-semibold">incomplete actions</span> —
          partial reviews, missed folders, unanswered conversations. LOOP™ surfaces them when they become
          relevant again (like when your comment starts trending).
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-orange-50 rounded-lg p-3">
            <TrendingUp className="w-5 h-5 text-orange-600 mb-2" />
            <p className="text-sm font-semibold text-orange-900">Trending Comments</p>
            <p className="text-xs text-orange-700">Your past comments resurface</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-3">
            <AlertCircle className="w-5 h-5 text-blue-600 mb-2" />
            <p className="text-sm font-semibold text-blue-900">Partial Reviews</p>
            <p className="text-xs text-blue-700">Started but not finished</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-3">
            <Clock className="w-5 h-5 text-purple-600 mb-2" />
            <p className="text-sm font-semibold text-purple-900">Missed Folders</p>
            <p className="text-xs text-purple-700">Parts you never viewed</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3">
            <MessageCircle className="w-5 h-5 text-green-600 mb-2" />
            <p className="text-sm font-semibold text-green-900">Conversations</p>
            <p className="text-xs text-green-700">Waiting for your reply</p>
          </div>
        </div>
      </div>

      {/* Threads */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-gray-900">Your Unfinished Threads</h2>
        {threads.map((thread) => {
          const config = getTypeConfig(thread.type);
          const Icon = config.icon;
          const daysSince = Math.floor((Date.now() - thread.originalDate.getTime()) / (1000 * 60 * 60 * 24));

          return (
            <div
              key={thread.id}
              className={`bg-white rounded-xl border-2 ${config.borderColor} p-6 hover:shadow-lg transition-all`}
            >
              <div className="flex items-start gap-4">
                {/* Thumbnail */}
                <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                  {thread.thumbnail}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`w-6 h-6 bg-gradient-to-br ${config.color} rounded-lg flex items-center justify-center`}>
                          <Icon className="w-3 h-3 text-white" />
                        </div>
                        <span className={`px-2 py-0.5 ${config.bgColor} rounded-full text-xs font-semibold`}>
                          {config.label}
                        </span>
                        {thread.trendingStatus?.isActive && (
                          <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs font-semibold animate-pulse">
                            HOT
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-gray-900 mb-1">{thread.title}</h3>
                      <p className="text-sm text-gray-700 mb-2">{thread.context}</p>
                      <p className="text-xs text-gray-500">{daysSince} days ago</p>
                    </div>
                  </div>

                  {/* Trending Status */}
                  {thread.trendingStatus && (
                    <div className="mt-3 p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            {thread.trendingStatus.engagementCount} responses
                          </p>
                          <p className="text-xs text-gray-600">
                            Velocity: <span className={`font-semibold ${getVelocityColor(thread.trendingStatus.velocity)}`}>
                              {thread.trendingStatus.velocity}
                            </span>
                          </p>
                        </div>
                        <TrendingUp className="w-6 h-6 text-orange-600" />
                      </div>
                    </div>
                  )}

                  {/* Action */}
                  <button className={`mt-3 flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${config.color} text-white rounded-lg font-medium hover:shadow-lg transition-all`}>
                    <span>Complete Thread</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Why Complete Threads */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <h3 className="text-lg font-bold mb-3">💡 Why Complete Threads?</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-3 h-3" />
            </div>
            <p className="text-sm text-white/90">
              <span className="font-semibold">Boost Style Voice™:</span> Completing threads shows consistency
              and builds your cultural authority (+12% average boost)
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-3 h-3" />
            </div>
            <p className="text-sm text-white/90">
              <span className="font-semibold">Strengthen connections:</span> Responding to conversations
              deepens relationships and increases collaboration opportunities
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Clock className="w-3 h-3" />
            </div>
            <p className="text-sm text-white/90">
              <span className="font-semibold">Don't miss context:</span> Threads trending again means
              there's renewed interest — perfect time to re-engage
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
