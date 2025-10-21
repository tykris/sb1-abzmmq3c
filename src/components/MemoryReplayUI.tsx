import React, { useState } from 'react';
import { Play, Calendar, TrendingUp, DollarSign, Users, Heart, ChevronRight, Share2, Download } from 'lucide-react';

interface ReplayFrame {
  id: string;
  type: 'intro' | 'timeline' | 'clone_tree' | 'earnings' | 'people' | 'evolution' | 'finale';
  title: string;
  subtitle?: string;
  visual: string;
  duration: number;
  data?: any;
}

const MemoryReplayUI: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [replayType, setReplayType] = useState<'year' | 'aesthetic' | 'earnings' | null>(null);

  // Mock replay data
  const yearInTasteFrames: ReplayFrame[] = [
    {
      id: '1',
      type: 'intro',
      title: 'Your 2024 in Style',
      subtitle: 'A journey through your cultural impact',
      visual: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: 3
    },
    {
      id: '2',
      type: 'timeline',
      title: 'Your Year, Month by Month',
      subtitle: '47 folders created',
      visual: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: 4,
      data: {
        months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        activity: [3, 2, 5, 4, 6, 3, 8, 5, 4, 3, 2, 2]
      }
    },
    {
      id: '3',
      type: 'clone_tree',
      title: 'Desert Core',
      subtitle: '354 descendants across 5 generations',
      visual: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: 5,
      data: {
        origin: 'Lagos',
        generations: 5,
        spread: ['Lagos', 'Accra', 'Tokyo', 'Berlin', 'NYC']
      }
    },
    {
      id: '4',
      type: 'earnings',
      title: '₦87,400 Total Earned',
      subtitle: 'From 15 months of cultural impact',
      visual: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: 4,
      data: {
        breakdown: [
          { name: 'Clone royalties', amount: 42300 },
          { name: 'Brand licensing', amount: 31200 },
          { name: 'Face Pin earnings', amount: 13900 }
        ]
      }
    },
    {
      id: '5',
      type: 'people',
      title: 'You Influenced 354 Creators',
      subtitle: 'Across 5 continents',
      visual: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: 4,
      data: {
        topCollaborators: ['Zara', 'Nia', 'Tokyo Street', 'Berlin Collective']
      }
    },
    {
      id: '6',
      type: 'evolution',
      title: 'Your Aesthetic Journey',
      subtitle: 'Maximalism → Minimalism',
      visual: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: 5,
      data: {
        start: ['Maximalist', 'Gorpcore', 'Bold Colors'],
        end: ['Minimalist', 'Desert Core', 'Neutral Tones']
      }
    },
    {
      id: '7',
      type: 'finale',
      title: 'This is Your Cultural Legacy',
      subtitle: 'Built on FinePOSEY',
      visual: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: 3
    }
  ];

  const handlePlay = (type: 'year' | 'aesthetic' | 'earnings') => {
    setReplayType(type);
    setIsPlaying(true);
    setCurrentFrame(0);
  };

  const handleNextFrame = () => {
    if (currentFrame < yearInTasteFrames.length - 1) {
      setCurrentFrame(currentFrame + 1);
    } else {
      setIsPlaying(false);
      setCurrentFrame(0);
    }
  };

  const handlePrevFrame = () => {
    if (currentFrame > 0) {
      setCurrentFrame(currentFrame - 1);
    }
  };

  const currentFrameData = yearInTasteFrames[currentFrame];

  const replayOptions = [
    {
      id: 'year',
      title: 'Your Year in Taste',
      description: 'Replay 2024: folders, clones, earnings, and cultural impact',
      icon: <Calendar className="w-6 h-6" />,
      color: 'from-blue-500 to-purple-500',
      stats: '47 memories • ₦87k earned'
    },
    {
      id: 'aesthetic',
      title: 'Aesthetic Evolution',
      description: 'Watch your style transform over time',
      icon: <Heart className="w-6 h-6" />,
      color: 'from-blue-500 to-red-500',
      stats: 'Maximalism → Minimalism'
    },
    {
      id: 'earnings',
      title: 'Earnings Journey',
      description: 'See how your cultural impact generates value',
      icon: <DollarSign className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      stats: '₦87,400 total • 15 months'
    }
  ];

  if (isPlaying && currentFrameData) {
    return (
      <div className="fixed inset-0 z-50 bg-black">
        {/* Full-Screen Replay Mode */}
        <div className="relative h-full flex flex-col">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${currentFrameData.visual})`,
              filter: 'blur(20px) brightness(0.4)'
            }}
          />

          {/* Content */}
          <div className="relative flex-1 flex flex-col items-center justify-center p-8 text-white">
            {/* Progress Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-white bg-opacity-20">
              <div
                className="h-full bg-white transition-all duration-300"
                style={{ width: `${((currentFrame + 1) / yearInTasteFrames.length) * 100}%` }}
              />
            </div>

            {/* Frame Content */}
            <div className="max-w-4xl w-full text-center space-y-8">
              {currentFrameData.type === 'intro' && (
                <div className="space-y-6 animate-fade-in">
                  <div className="text-6xl font-bold mb-4">
                    {currentFrameData.title}
                  </div>
                  <div className="text-2xl text-white text-opacity-80">
                    {currentFrameData.subtitle}
                  </div>
                </div>
              )}

              {currentFrameData.type === 'timeline' && currentFrameData.data && (
                <div className="space-y-6 animate-fade-in">
                  <div className="text-4xl font-bold mb-2">
                    {currentFrameData.title}
                  </div>
                  <div className="text-xl text-white text-opacity-80 mb-8">
                    {currentFrameData.subtitle}
                  </div>

                  <div className="flex items-end justify-center space-x-2 h-32">
                    {currentFrameData.data.months.map((month: string, index: number) => (
                      <div key={month} className="flex flex-col items-center space-y-2">
                        <div
                          className="w-12 bg-gradient-to-t from-blue-500 to-purple-500 rounded-t animate-grow"
                          style={{
                            height: `${(currentFrameData.data.activity[index] / 8) * 100}%`,
                            animationDelay: `${index * 0.1}s`
                          }}
                        />
                        <div className="text-xs text-white text-opacity-60">{month}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentFrameData.type === 'clone_tree' && currentFrameData.data && (
                <div className="space-y-6 animate-fade-in">
                  <div className="text-5xl font-bold mb-2">
                    {currentFrameData.title}
                  </div>
                  <div className="text-2xl text-white text-opacity-80 mb-8">
                    {currentFrameData.subtitle}
                  </div>

                  <div className="flex items-center justify-center space-x-4">
                    {currentFrameData.data.spread.map((city: string, index: number) => (
                      <div key={city} className="flex items-center space-x-2 animate-slide-in" style={{ animationDelay: `${index * 0.3}s` }}>
                        <div className="px-4 py-2 bg-white bg-opacity-20 backdrop-blur rounded-lg font-semibold">
                          {city}
                        </div>
                        {index < currentFrameData.data.spread.length - 1 && (
                          <ChevronRight className="w-6 h-6 text-white text-opacity-60" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentFrameData.type === 'earnings' && currentFrameData.data && (
                <div className="space-y-6 animate-fade-in">
                  <div className="text-6xl font-bold mb-2 text-green-400">
                    {currentFrameData.title}
                  </div>
                  <div className="text-xl text-white text-opacity-80 mb-8">
                    {currentFrameData.subtitle}
                  </div>

                  <div className="space-y-4 max-w-md mx-auto">
                    {currentFrameData.data.breakdown.map((item: any, index: number) => (
                      <div key={item.name} className="flex items-center justify-between p-4 bg-white bg-opacity-10 backdrop-blur rounded-lg animate-slide-in" style={{ animationDelay: `${index * 0.2}s` }}>
                        <span className="text-lg">{item.name}</span>
                        <span className="text-xl font-bold text-green-400">
                          ₦{(item.amount / 1000).toFixed(1)}k
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentFrameData.type === 'people' && currentFrameData.data && (
                <div className="space-y-6 animate-fade-in">
                  <div className="text-5xl font-bold mb-2">
                    {currentFrameData.title}
                  </div>
                  <div className="text-2xl text-white text-opacity-80 mb-8">
                    {currentFrameData.subtitle}
                  </div>

                  <div className="flex flex-wrap justify-center gap-4">
                    {currentFrameData.data.topCollaborators.map((name: string, index: number) => (
                      <div key={name} className="flex items-center space-x-3 px-6 py-3 bg-white bg-opacity-20 backdrop-blur rounded-full animate-pop-in" style={{ animationDelay: `${index * 0.15}s` }}>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white font-bold">
                          {name[0]}
                        </div>
                        <span className="font-semibold text-lg">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentFrameData.type === 'evolution' && currentFrameData.data && (
                <div className="space-y-8 animate-fade-in">
                  <div className="text-5xl font-bold mb-4">
                    {currentFrameData.title}
                  </div>

                  <div className="grid grid-cols-3 gap-8 items-center">
                    <div className="space-y-3">
                      <div className="text-lg text-white text-opacity-60">January 2024</div>
                      {currentFrameData.data.start.map((tag: string) => (
                        <div key={tag} className="px-4 py-2 bg-white bg-opacity-20 backdrop-blur rounded-lg">
                          {tag}
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-center">
                      <ChevronRight className="w-16 h-16 text-white text-opacity-40" />
                    </div>

                    <div className="space-y-3">
                      <div className="text-lg text-white text-opacity-60">December 2024</div>
                      {currentFrameData.data.end.map((tag: string) => (
                        <div key={tag} className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold">
                          {tag}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {currentFrameData.type === 'finale' && (
                <div className="space-y-6 animate-fade-in">
                  <div className="text-6xl font-bold mb-4">
                    {currentFrameData.title}
                  </div>
                  <div className="text-2xl text-white text-opacity-80 mb-8">
                    {currentFrameData.subtitle}
                  </div>

                  <div className="flex justify-center space-x-4 mt-8">
                    <button className="px-8 py-3 bg-white text-gray-900 rounded-lg font-semibold hover:bg-opacity-90 transition-all flex items-center space-x-2">
                      <Share2 className="w-5 h-5" />
                      <span>Share</span>
                    </button>
                    <button className="px-8 py-3 bg-white bg-opacity-20 backdrop-blur text-white rounded-lg font-semibold hover:bg-opacity-30 transition-all flex items-center space-x-2">
                      <Download className="w-5 h-5" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Controls */}
            <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center space-x-4">
              <button
                onClick={handlePrevFrame}
                disabled={currentFrame === 0}
                className="px-6 py-3 bg-white bg-opacity-20 backdrop-blur rounded-lg text-white font-medium hover:bg-opacity-30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              <button
                onClick={() => {
                  setIsPlaying(false);
                  setCurrentFrame(0);
                }}
                className="px-6 py-3 bg-white bg-opacity-20 backdrop-blur rounded-lg text-white font-medium hover:bg-opacity-30 transition-all"
              >
                Close
              </button>

              <button
                onClick={handleNextFrame}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-white font-medium hover:from-blue-600 hover:to-purple-600 transition-all"
              >
                {currentFrame === yearInTasteFrames.length - 1 ? 'Finish' : 'Next'}
              </button>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes fade-in {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          @keyframes slide-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes pop-in {
            from { opacity: 0; transform: scale(0.8); }
            to { opacity: 1; transform: scale(1); }
          }
          @keyframes grow {
            from { height: 0; }
            to { height: var(--final-height); }
          }
          .animate-fade-in {
            animation: fade-in 0.6s ease-out;
          }
          .animate-slide-in {
            animation: slide-in 0.6s ease-out both;
          }
          .animate-pop-in {
            animation: pop-in 0.6s ease-out both;
          }
          .animate-grow {
            animation: grow 0.8s ease-out both;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <Play className="w-8 h-8 text-purple-600" />
            <h1 className="text-3xl font-bold text-gray-900">Memory Replay</h1>
          </div>
          <p className="text-gray-600">
            Relive your cultural journey through interactive storytelling
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {replayOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => handlePlay(option.id as any)}
              className="group relative overflow-hidden bg-white rounded-xl shadow-lg p-6 text-left hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${option.color} opacity-0 group-hover:opacity-10 transition-opacity`} />

              <div className="relative">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${option.color} text-white mb-4`}>
                  {option.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {option.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4">
                  {option.description}
                </p>

                <div className="text-xs text-gray-500 font-medium">
                  {option.stats}
                </div>

                <div className="mt-6 flex items-center text-purple-600 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                  <span>Play Replay</span>
                  <Play className="w-4 h-4 ml-2" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MemoryReplayUI;
