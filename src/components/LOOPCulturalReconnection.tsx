import { useState } from 'react';
import { Sparkles, MapPin, Clock, TrendingUp, X, ArrowRight } from 'lucide-react';

interface CulturalReconnection {
  id: string;
  type: 'style' | 'trend' | 'creator' | 'location';
  pastMemory: {
    title: string;
    location: string;
    date: Date;
    imageUrl?: string;
  };
  currentContext: {
    title: string;
    location: string;
    trendingScore: number;
    relevantPeople: number;
  };
  connectionStrength: number;
}

export default function LOOPCulturalReconnection() {
  const [reconnections, setReconnections] = useState<CulturalReconnection[]>([
    {
      id: '1',
      type: 'style',
      pastMemory: {
        title: 'Adire Print Maxi Dress',
        location: 'Paris Fashion Week',
        date: new Date('2023-09-15'),
      },
      currentContext: {
        title: 'Adire Revival Movement',
        location: 'Lagos',
        trendingScore: 89,
        relevantPeople: 247,
      },
      connectionStrength: 0.92,
    },
    {
      id: '2',
      type: 'creator',
      pastMemory: {
        title: 'Collaboration with @aisha_designs',
        location: 'Lagos Fashion Week',
        date: new Date('2024-03-20'),
      },
      currentContext: {
        title: '@aisha_designs just launched new collection',
        location: 'Global',
        trendingScore: 95,
        relevantPeople: 1240,
      },
      connectionStrength: 0.88,
    },
  ]);

  const dismissReconnection = (id: string) => {
    setReconnections(reconnections.filter(r => r.id !== id));
  };

  if (reconnections.length === 0) return null;

  return (
    <div className="space-y-3">
      {reconnections.map((reconnection) => (
        <div
          key={reconnection.id}
          className="bg-gradient-to-br from-purple-600 via-purple-600 to-orange-600 rounded-2xl p-1 shadow-lg animate-in fade-in slide-in-from-top-4 duration-500"
        >
          <div className="bg-white rounded-xl p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-purple-600 uppercase tracking-wide">
                    Cultural Reconnection
                  </p>
                  <p className="text-xs text-gray-600">From your memory graph</p>
                </div>
              </div>
              <button
                onClick={() => dismissReconnection(reconnection.id)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Past Memory */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3">
                <div className="flex items-center gap-1 mb-2">
                  <Clock className="w-3 h-3 text-blue-600" />
                  <p className="text-xs font-semibold text-blue-900">Your Memory</p>
                </div>
                <p className="text-sm font-medium text-gray-900 mb-1">
                  {reconnection.pastMemory.title}
                </p>
                <div className="flex items-center gap-1 text-xs text-gray-600 mb-1">
                  <MapPin className="w-3 h-3" />
                  <span>{reconnection.pastMemory.location}</span>
                </div>
                <p className="text-xs text-gray-500">
                  {reconnection.pastMemory.date.toLocaleDateString('en-US', {
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
              </div>

              {/* Current Context */}
              <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-lg p-3">
                <div className="flex items-center gap-1 mb-2">
                  <TrendingUp className="w-3 h-3 text-blue-600" />
                  <p className="text-xs font-semibold text-blue-900">Trending Now</p>
                </div>
                <p className="text-sm font-medium text-gray-900 mb-1">
                  {reconnection.currentContext.title}
                </p>
                <div className="flex items-center gap-1 text-xs text-gray-600 mb-1">
                  <MapPin className="w-3 h-3" />
                  <span>{reconnection.currentContext.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="px-2 py-0.5 bg-blue-200 text-blue-800 rounded-full text-xs font-semibold">
                    {reconnection.currentContext.trendingScore}% hot
                  </div>
                  <span className="text-xs text-gray-500">
                    {reconnection.currentContext.relevantPeople} people
                  </span>
                </div>
              </div>
            </div>

            {/* Connection Strength */}
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-600">Connection Strength</p>
                <p className="text-xs font-semibold text-purple-600">
                  {Math.round(reconnection.connectionStrength * 100)}% match
                </p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-500 via-purple-500 to-orange-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${reconnection.connectionStrength * 100}%` }}
                />
              </div>
            </div>

            {/* Action */}
            <button className="mt-3 w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg py-2.5 px-4 font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 group">
              <span>Explore Connection</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
