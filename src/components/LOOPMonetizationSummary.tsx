import React from 'react';
import { Brain, DollarSign, Repeat, Key, Pin, Users, TrendingUp, Calendar } from 'lucide-react';

interface LOOPEarnings {
  memoryId: string;
  memoryName: string;
  memoryType: string;
  thumbnail: string;
  totalEarnings: number;
  weeklyEarnings: number;
  breakdown: {
    clones: number;
    remixes: number;
    royalties: number;
    licensing: number;
    facePin: number;
  };
  metrics: {
    cloneCount: number;
    remixCount: number;
    activeRemixers: number;
    facePinUses: number;
  };
  createdDate: string;
  daysEarning: number;
}

interface LOOPMonetizationSummaryProps {
  memories: LOOPEarnings[];
}

export const LOOPMonetizationSummary: React.FC<LOOPMonetizationSummaryProps> = ({
  memories
}) => {
  const totalEarnings = memories.reduce((sum, m) => sum + m.totalEarnings, 0);
  const totalClones = memories.reduce((sum, m) => sum + m.metrics.cloneCount, 0);
  const avgDailyEarnings = memories.reduce((sum, m) =>
    sum + (m.totalEarnings / (m.daysEarning || 1)), 0
  ) / memories.length;

  const topMemory = memories.reduce((prev, current) =>
    (prev.totalEarnings > current.totalEarnings) ? prev : current
  , memories[0]);

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white p-8 border-0 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-light mb-2">LOOP Memory Earnings</h2>
            <p className="text-blue-100">Revenue from your cultural moments</p>
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <Brain className="w-8 h-8" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="w-4 h-4 text-blue-100" />
              <p className="text-blue-100 text-sm">Total Earned</p>
            </div>
            <p className="text-2xl font-light">${totalEarnings.toFixed(2)}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <Repeat className="w-4 h-4 text-blue-100" />
              <p className="text-blue-100 text-sm">Total Clones</p>
            </div>
            <p className="text-2xl font-light">{totalClones}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-blue-100" />
              <p className="text-blue-100 text-sm">Avg Daily</p>
            </div>
            <p className="text-2xl font-light">${avgDailyEarnings.toFixed(2)}</p>
          </div>
        </div>
      </Card>

      {topMemory && (
        <Card className="p-6 bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200">
          <div className="flex items-center gap-3 mb-4">
            <Badge className="bg-cyan-500 text-white">
              <TrendingUp className="w-3 h-3 mr-1" />
              Top Earning Memory
            </Badge>
            <Badge className="bg-blue-100 text-blue-800">{topMemory.memoryType}</Badge>
          </div>
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0">
              <img
                src={topMemory.thumbnail}
                alt={topMemory.memoryName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-medium text-gray-900 mb-2">{topMemory.memoryName}</h3>
              <div className="flex items-center gap-6 text-sm text-gray-700">
                <span>{topMemory.metrics.cloneCount} clones</span>
                <span>{topMemory.metrics.remixCount} remixes</span>
                <span>{topMemory.metrics.facePinUses} face pins</span>
                <span>{topMemory.daysEarning} days earning</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-light text-gray-900">${topMemory.totalEarnings.toFixed(2)}</p>
              <p className="text-sm text-green-600">+${topMemory.weeklyEarnings} this week</p>
            </div>
          </div>
        </Card>
      )}

      <Card className="p-6">
        <h3 className="text-xl font-light text-gray-900 mb-6">All LOOP Memories</h3>

        <div className="space-y-4">
          {memories.map((memory) => (
            <div
              key={memory.memoryId}
              className="p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all"
            >
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={memory.thumbnail}
                    alt={memory.memoryName}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-lg font-medium text-gray-900">{memory.memoryName}</h4>
                        <Badge className="bg-blue-100 text-blue-800 text-xs">
                          {memory.memoryType}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Repeat className="w-4 h-4" />
                          {memory.metrics.cloneCount} clones
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {memory.metrics.activeRemixers} remixers
                        </span>
                        <span className="flex items-center gap-1">
                          <Pin className="w-4 h-4" />
                          {memory.metrics.facePinUses} pins
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {memory.createdDate}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-light text-gray-900 mb-1">
                        ${memory.totalEarnings.toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-600">
                        ${(memory.totalEarnings / memory.daysEarning).toFixed(2)}/day
                      </p>
                      <p className="text-sm text-green-600">
                        +${memory.weeklyEarnings.toFixed(2)} this week
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-5 gap-3">
                    <div className="bg-white rounded-xl p-3">
                      <div className="flex items-center gap-1 mb-1">
                        <Repeat className="w-3 h-3 text-blue-600" />
                        <p className="text-xs text-gray-600">Clones</p>
                      </div>
                      <p className="text-sm font-medium text-gray-900">${memory.breakdown.clones.toFixed(2)}</p>
                    </div>
                    <div className="bg-white rounded-xl p-3">
                      <div className="flex items-center gap-1 mb-1">
                        <TrendingUp className="w-3 h-3 text-purple-600" />
                        <p className="text-xs text-gray-600">Remixes</p>
                      </div>
                      <p className="text-sm font-medium text-gray-900">${memory.breakdown.remixes.toFixed(2)}</p>
                    </div>
                    <div className="bg-white rounded-xl p-3">
                      <div className="flex items-center gap-1 mb-1">
                        <DollarSign className="w-3 h-3 text-green-600" />
                        <p className="text-xs text-gray-600">Royalties</p>
                      </div>
                      <p className="text-sm font-medium text-gray-900">${memory.breakdown.royalties.toFixed(2)}</p>
                    </div>
                    <div className="bg-white rounded-xl p-3">
                      <div className="flex items-center gap-1 mb-1">
                        <Key className="w-3 h-3 text-orange-600" />
                        <p className="text-xs text-gray-600">Licensing</p>
                      </div>
                      <p className="text-sm font-medium text-gray-900">${memory.breakdown.licensing.toFixed(2)}</p>
                    </div>
                    <div className="bg-white rounded-xl p-3">
                      <div className="flex items-center gap-1 mb-1">
                        <Pin className="w-3 h-3 text-blue-600" />
                        <p className="text-xs text-gray-600">Face Pin</p>
                      </div>
                      <p className="text-sm font-medium text-gray-900">${memory.breakdown.facePin.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
