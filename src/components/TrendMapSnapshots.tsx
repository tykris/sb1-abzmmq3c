import React, { useState } from 'react';
import { MapPin, TrendingUp, Calendar, Clock, Eye, Flame, Copy, Users, Navigation } from 'lucide-react';

interface TrendSnapshot {
  id: string;
  location: {
    city: string;
    neighborhood: string;
    coordinates: { lat: number; lng: number };
    timezone: string;
  };
  highlights: {
    id: string;
    title: string;
    thumbnailUrl: string;
    creator: {
      name: string;
      avatar: string;
    };
    timestamp: string;
    velocity: {
      clones: number;
      velocity: string;
    };
  }[];
  trending: {
    tags: string[];
    subculture: string;
    heatLevel: 'hot' | 'rising' | 'buzzing';
  };
  events: {
    name: string;
    venue: string;
    time: string;
    type: 'popup' | 'market' | 'show' | 'launch';
  }[];
  stats: {
    liveHighlights: number;
    activeCreators: number;
    lastUpdated: string;
  };
}

export const TrendMapSnapshots: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('tokyo');

  const [snapshots] = useState<Record<string, TrendSnapshot>>({
    tokyo: {
      id: 'snapshot_tokyo',
      location: {
        city: 'Tokyo',
        neighborhood: 'Harajuku',
        coordinates: { lat: 35.6702, lng: 139.7026 },
        timezone: 'JST'
      },
      highlights: [
        {
          id: 'hl_1',
          title: 'Y2K Revival Street Fit',
          thumbnailUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
          creator: {
            name: 'Yuki Tanaka',
            avatar: 'https://images.pexels.com/photos/2787341/pexels-photo-2787341.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          timestamp: '12 min ago',
          velocity: {
            clones: 234,
            velocity: '+45 in 10m'
          }
        },
        {
          id: 'hl_2',
          title: 'Takeshita Dori Pop-Up',
          thumbnailUrl: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=400',
          creator: {
            name: 'Mei Sato',
            avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          timestamp: '28 min ago',
          velocity: {
            clones: 189,
            velocity: '+32 in 10m'
          }
        },
        {
          id: 'hl_3',
          title: 'Vintage Denim Haul',
          thumbnailUrl: 'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=400',
          creator: {
            name: 'Ryo Nakamura',
            avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          timestamp: '1 hour ago',
          velocity: {
            clones: 156,
            velocity: '+28 in 10m'
          }
        }
      ],
      trending: {
        tags: ['Y2K Fashion', 'Harajuku Style', 'Vintage Finds'],
        subculture: 'Tokyo Street Fashion',
        heatLevel: 'hot'
      },
      events: [
        {
          name: 'KAWS x Uniqlo Drop',
          venue: 'Shibuya Parco',
          time: 'Today 3PM',
          type: 'launch'
        },
        {
          name: 'Vintage Market',
          venue: 'Yoyogi Park',
          time: 'Today 12PM - 8PM',
          type: 'market'
        }
      ],
      stats: {
        liveHighlights: 847,
        activeCreators: 234,
        lastUpdated: '2 min ago'
      }
    },
    paris: {
      id: 'snapshot_paris',
      location: {
        city: 'Paris',
        neighborhood: 'Le Marais',
        coordinates: { lat: 48.8566, lng: 2.3522 },
        timezone: 'CET'
      },
      highlights: [
        {
          id: 'hl_4',
          title: 'Galeries Lafayette Drops',
          thumbnailUrl: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=400',
          creator: {
            name: 'Marie Laurent',
            avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          timestamp: '15 min ago',
          velocity: {
            clones: 312,
            velocity: '+56 in 10m'
          }
        },
        {
          id: 'hl_5',
          title: 'Vintage Chanel Hunt',
          thumbnailUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
          creator: {
            name: 'Sophie Dubois',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          timestamp: '42 min ago',
          velocity: {
            clones: 267,
            velocity: '+41 in 10m'
          }
        }
      ],
      trending: {
        tags: ['French Chic', 'Vintage Luxury', 'Parisian Style'],
        subculture: 'French Fashion Week',
        heatLevel: 'rising'
      },
      events: [
        {
          name: 'Dior Private Show',
          venue: 'Avenue Montaigne',
          time: 'Today 7PM',
          type: 'show'
        },
        {
          name: 'Concept Store Opening',
          venue: 'Rue des Francs-Bourgeois',
          time: 'Tomorrow 10AM',
          type: 'popup'
        }
      ],
      stats: {
        liveHighlights: 623,
        activeCreators: 189,
        lastUpdated: '4 min ago'
      }
    },
    lagos: {
      id: 'snapshot_lagos',
      location: {
        city: 'Lagos',
        neighborhood: 'Victoria Island',
        coordinates: { lat: 6.4281, lng: 3.4219 },
        timezone: 'WAT'
      },
      highlights: [
        {
          id: 'hl_6',
          title: 'Afrobeats Festival Fit',
          thumbnailUrl: 'https://images.pexels.com/photos/1988681/pexels-photo-1988681.jpeg?auto=compress&cs=tinysrgb&w=400',
          creator: {
            name: 'Chioma Adebayo',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          timestamp: '8 min ago',
          velocity: {
            clones: 389,
            velocity: '+67 in 10m'
          }
        },
        {
          id: 'hl_7',
          title: 'Nigerian Designer Showcase',
          thumbnailUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
          creator: {
            name: 'Ade Ogunleye',
            avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          timestamp: '22 min ago',
          velocity: {
            clones: 298,
            velocity: '+52 in 10m'
          }
        }
      ],
      trending: {
        tags: ['Afro Fashion', 'Lagos Style', 'Festival Season'],
        subculture: 'Afropunk Lagos',
        heatLevel: 'hot'
      },
      events: [
        {
          name: 'Art X Lagos',
          venue: 'Eko Convention Centre',
          time: 'Today 2PM - 10PM',
          type: 'show'
        },
        {
          name: 'Designer Pop-Up',
          venue: 'Alara Concept Store',
          time: 'Tomorrow 11AM',
          type: 'popup'
        }
      ],
      stats: {
        liveHighlights: 534,
        activeCreators: 156,
        lastUpdated: '1 min ago'
      }
    }
  });

  const cities = [
    { id: 'tokyo', name: 'Tokyo', flag: '🇯🇵' },
    { id: 'paris', name: 'Paris', flag: '🇫🇷' },
    { id: 'lagos', name: 'Lagos', flag: '🇳🇬' }
  ];

  const currentSnapshot = snapshots[selectedCity];

  const getHeatBadge = (level: string) => {
    switch (level) {
      case 'hot':
        return { color: 'bg-red-500', icon: Flame, label: 'Hot' };
      case 'rising':
        return { color: 'bg-amber-500', icon: TrendingUp, label: 'Rising' };
      case 'buzzing':
        return { color: 'bg-blue-500', icon: Users, label: 'Buzzing' };
      default:
        return { color: 'bg-gray-500', icon: TrendingUp, label: 'Active' };
    }
  };

  const heatBadge = getHeatBadge(currentSnapshot.trending.heatLevel);
  const HeatIcon = heatBadge.icon;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <MapPin className="w-6 h-6 text-blue-500" />
            TrendMap Snapshots
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Live trends from cities around the world
          </p>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 px-4 sm:px-0 scrollbar-hide">
        {cities.map((city) => (
          <button
            key={city.id}
            onClick={() => setSelectedCity(city.id)}
            className={`px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
              selectedCity === city.id
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            <span className="text-lg">{city.flag}</span>
            <span>{city.name}</span>
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg">
        <div className="p-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <Navigation className="w-5 h-5" />
                {currentSnapshot.location.city}
              </h3>
              <p className="text-white/90 text-sm">{currentSnapshot.location.neighborhood}</p>
            </div>
            <div className={`${heatBadge.color} px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1`}>
              <HeatIcon className="w-3 h-3" />
              {heatBadge.label}
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              <span>{currentSnapshot.stats.liveHighlights} live</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{currentSnapshot.stats.activeCreators} creators</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{currentSnapshot.stats.lastUpdated}</span>
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="mb-4">
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">
              Trending Now
            </h4>
            <div className="flex flex-wrap gap-2 mb-3">
              {currentSnapshot.trending.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-3 py-1.5 rounded-full text-xs font-semibold"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>{currentSnapshot.trending.subculture}</strong>
            </p>
          </div>

          <div className="mb-4">
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              Live Highlights
            </h4>
            <div className="space-y-2">
              {currentSnapshot.highlights.map((highlight) => (
                <div
                  key={highlight.id}
                  className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all cursor-pointer"
                >
                  <img
                    src={highlight.thumbnailUrl}
                    alt={highlight.title}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                      {highlight.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <img
                        src={highlight.creator.avatar}
                        alt={highlight.creator.name}
                        className="w-5 h-5 rounded-full object-cover"
                      />
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {highlight.creator.name}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-xs font-bold text-gray-900 dark:text-white">
                      <Copy className="w-3 h-3" />
                      <span>{highlight.velocity.clones}</span>
                    </div>
                    <p className="text-xs text-green-600 dark:text-green-400 font-semibold">
                      {highlight.velocity.velocity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {currentSnapshot.events.length > 0 && (
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-500" />
                Happening Now
              </h4>
              <div className="space-y-2">
                {currentSnapshot.events.map((event, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-2xl"
                  >
                    <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xs uppercase">
                      {event.type}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-900 dark:text-white">
                        {event.name}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {event.venue}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <Clock className="w-3 h-3 text-purple-500" />
                        <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">
                          {event.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
