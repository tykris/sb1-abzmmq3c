import React, { useState, useEffect } from 'react';
import { TrendingUp, Flame, Users, Copy, Eye, ChevronLeft, ChevronRight } from 'lucide-react';

interface Highlight {
  id: string;
  title: string;
  creator: {
    id: string;
    name: string;
    avatar: string;
    isVerified: boolean;
  };
  media: {
    type: 'video' | 'image';
    url: string;
    thumbnailUrl: string;
    duration?: number;
  };
  scores: {
    cloneScore: number;
    peerScore: number;
    tasteRank: number;
  };
  velocity: {
    cloneCount: number;
    cloneVelocity: string;
    trendingIn: string[];
  };
  engagement: {
    views: number;
    likes: number;
    peerEndorsements: number;
  };
  context: {
    location?: string;
    category: string;
    trendTags: string[];
  };
}

export const TasteRankHighlights: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [highlights] = useState<Highlight[]>([
    {
      id: 'highlight_1',
      title: 'Milan Street Style Spring 2025',
      creator: {
        id: 'creator_1',
        name: 'Sofia Romano',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
        isVerified: true
      },
      media: {
        type: 'video',
        url: '',
        thumbnailUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
        duration: 15
      },
      scores: {
        cloneScore: 947,
        peerScore: 892,
        tasteRank: 1839
      },
      velocity: {
        cloneCount: 2450,
        cloneVelocity: '+340 in 24h',
        trendingIn: ['Milan', 'Paris', 'New York']
      },
      engagement: {
        views: 125000,
        likes: 8900,
        peerEndorsements: 234
      },
      context: {
        location: 'Milan, Italy',
        category: 'Fashion',
        trendTags: ['Street Style', 'Spring 2025', 'Milan Fashion Week']
      }
    },
    {
      id: 'highlight_2',
      title: 'Tokyo Minimalist Home Tour',
      creator: {
        id: 'creator_2',
        name: 'Yuki Tanaka',
        avatar: 'https://images.pexels.com/photos/2787341/pexels-photo-2787341.jpeg',
        isVerified: true
      },
      media: {
        type: 'video',
        url: '',
        thumbnailUrl: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
        duration: 30
      },
      scores: {
        cloneScore: 823,
        peerScore: 945,
        tasteRank: 1768
      },
      velocity: {
        cloneCount: 1890,
        cloneVelocity: '+215 in 24h',
        trendingIn: ['Tokyo', 'Seoul', 'Singapore']
      },
      engagement: {
        views: 98000,
        likes: 7200,
        peerEndorsements: 189
      },
      context: {
        location: 'Tokyo, Japan',
        category: 'Home Decor',
        trendTags: ['Minimalism', 'Japanese Design', 'Home Tour']
      }
    },
    {
      id: 'highlight_3',
      title: 'Lagos Art Week Highlights',
      creator: {
        id: 'creator_3',
        name: 'Chioma Adebayo',
        avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
        isVerified: true
      },
      media: {
        type: 'image',
        url: '',
        thumbnailUrl: 'https://images.pexels.com/photos/1988681/pexels-photo-1988681.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      scores: {
        cloneScore: 756,
        peerScore: 879,
        tasteRank: 1635
      },
      velocity: {
        cloneCount: 1567,
        cloneVelocity: '+189 in 24h',
        trendingIn: ['Lagos', 'Accra', 'Nairobi']
      },
      engagement: {
        views: 82000,
        likes: 6100,
        peerEndorsements: 156
      },
      context: {
        location: 'Lagos, Nigeria',
        category: 'Art & Culture',
        trendTags: ['Art Week', 'Contemporary Art', 'African Art']
      }
    }
  ]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % highlights.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + highlights.length) % highlights.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 8000);
    return () => clearInterval(interval);
  }, []);

  const currentHighlight = highlights[currentIndex];

  return (
    <div className="relative w-full mb-6">
      <div className="relative aspect-[16/9] rounded-3xl overflow-hidden bg-gray-900 group">
        <img
          src={currentHighlight.media.thumbnailUrl}
          alt={currentHighlight.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute top-4 left-4 right-4 flex items-start justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="bg-red-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
              <Flame className="w-3 h-3" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }} />
              <span style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>TASTRANK #{currentIndex + 1}</span>
            </div>
            <div className="bg-black/70 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg border border-white/20">
              <span style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>{currentHighlight.context.category}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {currentHighlight.scores.cloneScore > 900 && (
              <div className="bg-amber-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                <TrendingUp className="w-3 h-3" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }} />
                <span style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>HOT</span>
              </div>
            )}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
          <div className="flex items-center gap-3 mb-3">
            <img
              src={currentHighlight.creator.avatar}
              alt={currentHighlight.creator.name}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-white"
            />
            <div>
              <p className="text-white font-bold text-lg" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>{currentHighlight.creator.name}</p>
              <p className="text-white/90 text-sm" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.7)' }}>{currentHighlight.context.location}</p>
            </div>
          </div>

          <h3 className="text-white font-bold text-2xl mb-3" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,1)' }}>{currentHighlight.title}</h3>

          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white/25 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-lg">
              <div className="flex items-center gap-2 text-white">
                <Copy className="w-4 h-4" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))' }} />
                <span className="text-sm font-bold" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>{currentHighlight.scores.cloneScore}</span>
                <span className="text-xs" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>Clone Score</span>
              </div>
            </div>

            <div className="bg-white/25 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-lg">
              <div className="flex items-center gap-2 text-white">
                <Users className="w-4 h-4" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))' }} />
                <span className="text-sm font-bold" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>{currentHighlight.scores.peerScore}</span>
                <span className="text-xs" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>Peer Score</span>
              </div>
            </div>

            <div className="bg-white/25 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-lg">
              <div className="flex items-center gap-2 text-white">
                <TrendingUp className="w-4 h-4" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))' }} />
                <span className="text-sm font-bold" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>{currentHighlight.velocity.cloneVelocity}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {currentHighlight.context.trendTags.map((tag) => (
              <span
                key={tag}
                className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs border border-white/10 shadow"
                style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/30 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all opacity-0 group-hover:opacity-100 border border-white/20 shadow-lg"
        >
          <ChevronLeft className="w-5 h-5" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))' }} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/30 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all opacity-0 group-hover:opacity-100 border border-white/20 shadow-lg"
        >
          <ChevronRight className="w-5 h-5" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))' }} />
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-4">
        {highlights.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-red-500 w-8'
                : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded-2xl">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-bold text-gray-900 dark:text-white">Trending In</h4>
          <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
            <Eye className="w-3 h-3" />
            <span>{currentHighlight.engagement.views.toLocaleString()} views</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {currentHighlight.velocity.trendingIn.map((location) => (
            <div
              key={location}
              className="bg-gray-100 dark:bg-gray-700 px-3 py-1.5 rounded-full text-xs font-semibold text-gray-900 dark:text-white"
            >
              {location}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
