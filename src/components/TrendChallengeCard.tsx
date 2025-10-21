import React from 'react';
import { Trophy, Users, Calendar, Star, TrendingUp } from 'lucide-react';

interface TrendChallenge {
  id: string;
  title: string;
  description: string;
  challenge_type: string;
  emoji: string;
  gradient: string;
  start_date: string;
  end_date: string;
  prize_pool: number;
  winner_count: number;
  submission_count: number;
  participant_count: number;
  is_sponsored: boolean;
  sponsor_brand_name?: string;
}

interface TrendChallengeCardProps {
  challenge: TrendChallenge;
  onJoin?: (challengeId: string) => void;
  onViewSubmissions?: (challengeId: string) => void;
  className?: string;
}

export const TrendChallengeCard: React.FC<TrendChallengeCardProps> = ({
  challenge,
  onJoin,
  onViewSubmissions,
  className = ''
}) => {
  const getDaysRemaining = () => {
    const end = new Date(challenge.end_date);
    const now = new Date();
    const diffTime = end.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const daysRemaining = getDaysRemaining();

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ${className}`}>
      {/* Header with Gradient */}
      <div className={`relative p-6 bg-gradient-to-br ${challenge.gradient}`}>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)',
            backgroundSize: '24px 24px'
          }} />
        </div>

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-3">
            <span className="text-5xl">{challenge.emoji}</span>
            {challenge.is_sponsored && (
              <div className="flex items-center gap-1 bg-white bg-opacity-20 px-2 py-1 rounded-full">
                <Star className="w-4 h-4 text-yellow-300" fill="currentColor" />
                <span className="text-white text-xs font-medium">Sponsored</span>
              </div>
            )}
          </div>

          <h3 className="text-2xl font-bold text-white mb-2">
            {challenge.title}
          </h3>
          <p className="text-white text-opacity-90 text-sm line-clamp-2">
            {challenge.description}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                ${challenge.prize_pool.toLocaleString()}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Prize Pool</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-500" />
            <div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                {challenge.participant_count}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Participants</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-green-500" />
            <div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                {daysRemaining} days
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Remaining</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-500" />
            <div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                {challenge.submission_count}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Submissions</div>
            </div>
          </div>
        </div>

        {/* Sponsor Info */}
        {challenge.is_sponsored && challenge.sponsor_brand_name && (
          <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl">
            <p className="text-xs text-gray-700 dark:text-gray-300">
              <strong>Sponsored by {challenge.sponsor_brand_name}</strong>
            </p>
          </div>
        )}

        {/* Prize Info */}
        {challenge.prize_pool > 0 && (
          <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl">
            <p className="text-xs text-yellow-800 dark:text-yellow-300">
              <strong>🏆 Top {challenge.winner_count} winners</strong> will share ${challenge.prize_pool.toLocaleString()} in prizes!
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => onJoin?.(challenge.id)}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
          >
            Join Challenge
          </button>
          <button
            onClick={() => onViewSubmissions?.(challenge.id)}
            className="px-4 py-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:border-purple-500 transition-all"
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrendChallengeCard;
