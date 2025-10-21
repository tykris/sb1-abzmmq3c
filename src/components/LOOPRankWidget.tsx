import { Award, TrendingUp, Clock } from 'lucide-react';

interface LOOPRankWidgetProps {
  onClick: () => void;
}

export default function LOOPRankWidget({ onClick }: LOOPRankWidgetProps) {
  const loopRank = 8750;
  const tier = 'Tastemaker';
  const percentile = 92;
  const recentGain = 450;
  const timeframe = '7d';

  return (
    <button
      onClick={onClick}
      className="w-full bg-gradient-to-br from-yellow-500 via-yellow-400 to-orange-500 rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 text-white"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <Award className="w-7 h-7 text-white" />
          </div>
          <div className="text-left">
            <h3 className="text-lg font-bold text-white">LOOPRank™</h3>
            <p className="text-xs text-white text-opacity-90">Cultural Influence Score</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-white">{loopRank.toLocaleString()}</div>
          <div className="text-xs text-white text-opacity-90 font-medium">{tier}</div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white border-opacity-20">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-white" />
          <span className="text-sm font-medium text-white">+{recentGain}</span>
          <span className="text-xs text-white text-opacity-80">this week</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-white">Top {percentile}%</span>
          <Clock className="w-4 h-4 text-white" />
        </div>
      </div>

      <div className="mt-3 text-xs text-white text-opacity-90 text-center">
        Tap to view full dashboard →
      </div>
    </button>
  );
}
