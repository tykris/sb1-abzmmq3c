import React from 'react';
import { TrendingUp, TrendingDown, Minus, Sparkles } from 'lucide-react';
import { TasteEvolution } from '../types/tasteLab';

interface TasteEvolutionChartProps {
  evolution: TasteEvolution[];
  className?: string;
}

export const TasteEvolutionChart: React.FC<TasteEvolutionChartProps> = ({
  evolution,
  className = ''
}) => {
  if (evolution.length === 0) {
    return (
      <div className={`bg-white rounded-3xl shadow-lg p-8 border border-gray-100 ${className}`}>
        <div className="text-center py-8">
          <Sparkles className="w-12 h-12 text-purple-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">
            Your Taste Journey Begins
          </h3>
          <p className="text-gray-500">
            Complete quizzes and interact with content to see your taste evolution
          </p>
        </div>
      </div>
    );
  }

  // Mock evolution data for demonstration
  const mockEvolution = [
    { date: '2 weeks ago', sophistication: 6, boldness: 4, creativity: 7, energy: 5 },
    { date: '1 week ago', sophistication: 7, boldness: 5, creativity: 7, energy: 6 },
    { date: 'Today', sophistication: 8, boldness: 6, creativity: 8, energy: 7 }
  ];

  const getChangeIcon = (current: number, previous: number) => {
    if (current > previous) return <TrendingUp className="w-4 h-4 text-green-500" />;
    if (current < previous) return <TrendingDown className="w-4 h-4 text-red-500" />;
    return <Minus className="w-4 h-4 text-gray-400" />;
  };

  const getChangeColor = (current: number, previous: number) => {
    if (current > previous) return 'text-green-600';
    if (current < previous) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">Taste Evolution</h3>
        <Sparkles className="w-6 h-6 text-purple-600" />
      </div>

      <div className="space-y-6">
        {/* Evolution Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockEvolution.map((point, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-4">
              <div className="text-sm font-medium text-gray-600 mb-3">{point.date}</div>
              <div className="space-y-2">
                {Object.entries(point).filter(([key]) => key !== 'date').map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 capitalize">{key}</span>
                    <div className="flex items-center space-x-1">
                      <span className="text-sm font-medium">{value}/10</span>
                      {index > 0 && getChangeIcon(
                        value as number, 
                        (mockEvolution[index - 1] as any)[key]
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Key Changes */}
        <div className="border-t border-gray-200 pt-6">
          <h4 className="font-semibold text-gray-900 mb-4">Recent Changes</h4>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <div>
                <div className="font-medium text-green-900">Sophistication Increased</div>
                <div className="text-sm text-green-700">+2 points this week</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <div>
                <div className="font-medium text-blue-900">Creativity Boost</div>
                <div className="text-sm text-blue-700">Exploring more avant-garde styles</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};