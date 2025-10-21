import React, { useState } from 'react';
import { GitBranch, TrendingUp, MapPin, Clock, Eye, Copy, Zap, Users } from 'lucide-react';

interface CloneNode {
  id: string;
  creator: {
    name: string;
    avatar: string;
    location: string;
  };
  timestamp: string;
  cloneCount: number;
  engagement: number;
  isOriginal?: boolean;
}

interface CloneTree {
  id: string;
  title: string;
  description: string;
  originalCreator: {
    id: string;
    name: string;
    avatar: string;
    location: string;
  };
  thumbnail: string;
  product: {
    name: string;
    tags: string[];
  };
  timeline: {
    startDate: string;
    duration: string;
    spreadRate: string;
  };
  journey: {
    startLocation: string;
    endLocation: string;
    cities: string[];
  };
  nodes: CloneNode[];
  stats: {
    totalClones: number;
    totalReach: number;
    velocityPeak: number;
    geographicSpread: number;
  };
  insights: {
    trendingIn: string[];
    peakMoment: string;
    culturalImpact: string;
  };
}

export const CloneTreeHighlights: React.FC = () => {
  const [trees] = useState<CloneTree[]>([
    {
      id: 'tree_1',
      title: 'Bottega Mini Jodie Bag Wave',
      description: 'How a single Milan street style shot became a global fashion moment',
      originalCreator: {
        id: 'creator_1',
        name: 'Sofia Romano',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
        location: 'Milan, Italy'
      },
      thumbnail: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
      product: {
        name: 'Bottega Veneta Mini Jodie Bag',
        tags: ['Luxury Handbag', 'Italian Fashion', 'Street Style']
      },
      timeline: {
        startDate: 'September 15, 2025',
        duration: '14 days',
        spreadRate: '+340 clones/day peak'
      },
      journey: {
        startLocation: 'Milan',
        endLocation: 'Los Angeles',
        cities: ['Milan', 'Paris', 'London', 'New York', 'Los Angeles']
      },
      nodes: [
        {
          id: 'node_1',
          creator: {
            name: 'Sofia Romano',
            avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
            location: 'Milan'
          },
          timestamp: 'Sep 15',
          cloneCount: 0,
          engagement: 8934,
          isOriginal: true
        },
        {
          id: 'node_2',
          creator: {
            name: 'Emma Laurent',
            avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
            location: 'Paris'
          },
          timestamp: 'Sep 17',
          cloneCount: 234,
          engagement: 12456
        },
        {
          id: 'node_3',
          creator: {
            name: 'Charlotte Hayes',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100',
            location: 'London'
          },
          timestamp: 'Sep 19',
          cloneCount: 567,
          engagement: 18923
        },
        {
          id: 'node_4',
          creator: {
            name: 'Sophia Chen',
            avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100',
            location: 'New York'
          },
          timestamp: 'Sep 22',
          cloneCount: 1234,
          engagement: 34567
        },
        {
          id: 'node_5',
          creator: {
            name: 'Olivia Rodriguez',
            avatar: 'https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&w=100',
            location: 'Los Angeles'
          },
          timestamp: 'Sep 26',
          cloneCount: 2890,
          engagement: 56789
        }
      ],
      stats: {
        totalClones: 2890,
        totalReach: 1456789,
        velocityPeak: 340,
        geographicSpread: 23
      },
      insights: {
        trendingIn: ['Fashion', 'Luxury', 'Street Style'],
        peakMoment: 'Week 2 - New York Fashion Week crossover',
        culturalImpact: 'Sparked renewed interest in Italian craftsmanship among Gen Z'
      }
    },
    {
      id: 'tree_2',
      title: 'Air Jordan 1 "Lost & Found" Styling Evolution',
      description: 'From Chicago sneakerheads to global streetwear phenomenon',
      originalCreator: {
        id: 'creator_2',
        name: 'Marcus Johnson',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
        location: 'Chicago, IL'
      },
      thumbnail: 'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=800',
      product: {
        name: 'Air Jordan 1 "Lost & Found"',
        tags: ['Sneakers', 'Streetwear', 'Jordan Brand']
      },
      timeline: {
        startDate: 'October 1, 2025',
        duration: '21 days',
        spreadRate: '+512 clones/day peak'
      },
      journey: {
        startLocation: 'Chicago',
        endLocation: 'Tokyo',
        cities: ['Chicago', 'Atlanta', 'Brooklyn', 'London', 'Tokyo']
      },
      nodes: [
        {
          id: 'node_6',
          creator: {
            name: 'Marcus Johnson',
            avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
            location: 'Chicago'
          },
          timestamp: 'Oct 1',
          cloneCount: 0,
          engagement: 12345,
          isOriginal: true
        },
        {
          id: 'node_7',
          creator: {
            name: 'DeAndre Williams',
            avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100',
            location: 'Atlanta'
          },
          timestamp: 'Oct 5',
          cloneCount: 456,
          engagement: 23456
        },
        {
          id: 'node_8',
          creator: {
            name: 'Tyler Martinez',
            avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=100',
            location: 'Brooklyn'
          },
          timestamp: 'Oct 9',
          cloneCount: 1567,
          engagement: 45678
        },
        {
          id: 'node_9',
          creator: {
            name: 'James Wright',
            avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
            location: 'London'
          },
          timestamp: 'Oct 14',
          cloneCount: 3456,
          engagement: 78901
        },
        {
          id: 'node_10',
          creator: {
            name: 'Kenji Yamamoto',
            avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100',
            location: 'Tokyo'
          },
          timestamp: 'Oct 19',
          cloneCount: 5234,
          engagement: 123456
        }
      ],
      stats: {
        totalClones: 5234,
        totalReach: 2345678,
        velocityPeak: 512,
        geographicSpread: 34
      },
      insights: {
        trendingIn: ['Sneakers', 'Streetwear', 'Hip-Hop Culture'],
        peakMoment: 'Week 3 - Tokyo drop coincided with viral styling video',
        culturalImpact: 'Bridged American sneaker culture with Japanese street fashion'
      }
    }
  ]);

  const [expandedTree, setExpandedTree] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <GitBranch className="w-6 h-6 text-purple-500" />
            Clone Tree Highlights
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Visual maps of how trends spread across cultures
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {trees.map((tree) => {
          const isExpanded = expandedTree === tree.id;

          return (
            <div
              key={tree.id}
              className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative aspect-[16/9]">
                <img
                  src={tree.thumbnail}
                  alt={tree.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className="bg-purple-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                    <GitBranch className="w-3 h-3" />
                    <span>CLONE TREE</span>
                  </div>
                  <div className="bg-cyan-600 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-lg">
                    {tree.stats.geographicSpread} cities
                  </div>
                </div>

                <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  <span>{tree.stats.velocityPeak}/day peak</span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src={tree.originalCreator.avatar}
                      alt={tree.originalCreator.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-white"
                    />
                    <div>
                      <p className="text-white font-bold text-sm">
                        {tree.originalCreator.name}
                      </p>
                      <p className="text-white/80 text-xs flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {tree.originalCreator.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {tree.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {tree.description}
                </p>

                <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-2xl mb-3">
                  <p className="text-sm font-bold text-purple-900 dark:text-purple-100 mb-2">
                    {tree.product.name}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {tree.product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-purple-100 dark:bg-purple-800 text-purple-800 dark:text-purple-200 px-2 py-0.5 rounded-full text-xs font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 mb-2">
                    <Clock className="w-4 h-4" />
                    <span className="font-semibold">{tree.timeline.duration}</span>
                    <span>·</span>
                    <span>{tree.timeline.startDate}</span>
                    <span>·</span>
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      {tree.timeline.spreadRate}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>
                      <strong>{tree.journey.startLocation}</strong> → <strong>{tree.journey.endLocation}</strong>
                    </span>
                  </div>
                </div>

                {isExpanded && (
                  <div className="space-y-4 mb-4 animate-fade-in">
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">
                        Clone Journey
                      </h4>
                      <div className="space-y-3">
                        {tree.nodes.map((node, index) => (
                          <div key={node.id} className="relative">
                            {index < tree.nodes.length - 1 && (
                              <div className="absolute left-6 top-12 w-0.5 h-full bg-purple-200 dark:bg-purple-700" />
                            )}
                            <div className="flex items-start gap-3 relative">
                              <div className="relative z-10">
                                <img
                                  src={node.creator.avatar}
                                  alt={node.creator.name}
                                  className={`w-12 h-12 rounded-full object-cover ${
                                    node.isOriginal
                                      ? 'ring-4 ring-amber-500'
                                      : 'ring-2 ring-purple-500'
                                  }`}
                                />
                                {node.isOriginal && (
                                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                                    <Zap className="w-3 h-3 text-white" />
                                  </div>
                                )}
                              </div>
                              <div className="flex-1 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl">
                                <div className="flex items-center justify-between mb-1">
                                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                                    {node.creator.name}
                                  </p>
                                  <span className="text-xs text-gray-500 dark:text-gray-400">
                                    {node.timestamp}
                                  </span>
                                </div>
                                <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {node.creator.location}
                                </p>
                                <div className="flex items-center gap-4 text-xs">
                                  <div className="flex items-center gap-1">
                                    <Copy className="w-3 h-3 text-purple-500" />
                                    <span className="font-bold text-gray-900 dark:text-white">
                                      {node.isOriginal ? 'Original' : `${node.cloneCount.toLocaleString()} clones`}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Eye className="w-3 h-3 text-gray-500" />
                                    <span className="text-gray-600 dark:text-gray-400">
                                      {node.engagement.toLocaleString()}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-2xl">
                      <h4 className="text-sm font-bold text-blue-900 dark:text-blue-100 mb-2">
                        Cultural Impact
                      </h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                        {tree.insights.culturalImpact}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        <strong>Peak Moment:</strong> {tree.insights.peakMoment}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-1">
                    <Copy className="w-4 h-4" />
                    <span>{tree.stats.totalClones.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{tree.stats.totalReach.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{tree.stats.geographicSpread} cities</span>
                  </div>
                </div>

                <button
                  onClick={() => setExpandedTree(isExpanded ? null : tree.id)}
                  className="w-full bg-purple-500 text-white px-4 py-3 rounded-full font-bold hover:bg-purple-600 transition-all"
                >
                  {isExpanded ? 'Hide Journey' : 'View Clone Journey'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
