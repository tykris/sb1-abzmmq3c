import React from 'react';
import { Trophy, Flame, Gift, Star, TrendingUp, DollarSign, Heart, Share2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface Reward {
  type: 'engagement' | 'creation' | 'monetization';
  title: string;
  description: string;
  points: number;
  progress: number;
  max: number;
  icon: React.ReactNode;
}

const DailyRewards: React.FC = () => {
  const { state } = useAppContext();
  const user = state.user;
  
  const rewards: Reward[] = [
    {
      type: 'engagement',
      title: 'Social Butterfly',
      description: 'Interact with other creators',
      points: 50,
      progress: 3,
      max: 5,
      icon: <Heart className="h-5 w-5 text-blue-500" />
    },
    {
      type: 'creation',
      title: 'Content Creator',
      description: 'Create and share highlights',
      points: 100,
      progress: 1,
      max: 3,
      icon: <Star className="h-5 w-5 text-yellow-500" />
    },
    {
      type: 'monetization',
      title: 'Market Maker',
      description: 'Sell filters or receive tips',
      points: 200,
      progress: 50,
      max: 100,
      icon: <DollarSign className="h-5 w-5 text-green-500" />
    }
  ];

  const streakDays = 7; // Replace with actual streak from user data
  const totalPoints = rewards.reduce((sum, reward) => 
    sum + Math.floor((reward.progress / reward.max) * reward.points), 0);

  return (
    <div className="bg-gray-900/50 backdrop-blur-lg rounded-xl p-6 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="p-3 bg-blue-500/20 rounded-xl mr-4">
            <Trophy className="h-6 w-6 text-blue-500" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">Daily Rewards</h3>
            <p className="text-gray-400 text-sm">Complete tasks to earn points</p>
          </div>
        </div>
        <div className="flex items-center">
          <div className="flex items-center mr-4">
            <Flame className="h-5 w-5 text-orange-500 mr-2" />
            <span className="text-white font-bold">{streakDays} Day Streak</span>
          </div>
          <div className="flex items-center">
            <Gift className="h-5 w-5 text-blue-500 mr-2" />
            <span className="text-white font-bold">{totalPoints} Points</span>
          </div>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="space-y-4">
        {rewards.map((reward, index) => (
          <div key={index} className="bg-gray-800/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                {reward.icon}
                <div className="ml-3">
                  <h4 className="text-white font-medium">{reward.title}</h4>
                  <p className="text-gray-400 text-sm">{reward.description}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-blue-500 font-bold">{reward.points} pts</span>
                <p className="text-gray-400 text-sm">
                  {reward.progress}/{reward.max}
                </p>
              </div>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 rounded-full transition-all duration-300"
                style={{ width: `${(reward.progress / reward.max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Streak Bonus */}
      <div className="mt-6 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <TrendingUp className="h-5 w-5 text-blue-500 mr-2" />
            <span className="text-white font-medium">Streak Bonus</span>
          </div>
          <span className="text-blue-500 font-bold">+{streakDays * 10}% Points</span>
        </div>
        <p className="text-gray-400 text-sm mt-1">
          Keep your streak alive to earn bonus points!
        </p>
      </div>

      {/* Share Progress */}
      <button className="w-full mt-6 bg-blue-500 hover:bg-blue-600 text-white rounded-lg py-3 font-medium flex items-center justify-center transition-colors">
        <Share2 className="h-5 w-5 mr-2" />
        Share Progress
      </button>
    </div>
  );
};

export default DailyRewards;