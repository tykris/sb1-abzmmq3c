import React, { useState } from 'react';
import { MessageCircle, Users, Zap, Pin, TrendingUp, Send, Sparkles, Clock } from 'lucide-react';

interface Message {
  id: string;
  author: {
    id: string;
    name: string;
    avatar: string;
    role?: 'stylist' | 'photographer' | 'insider' | 'creator' | 'member';
  };
  content: string;
  timestamp: string;
  reactions: {
    emoji: string;
    count: number;
  }[];
  isHighlight?: boolean;
}

interface Conversation {
  id: string;
  topic: {
    title: string;
    category: string;
    tags: string[];
    coverImage: string;
  };
  metadata: {
    feedContext: string;
    aiCluster: string;
    trendScore: number;
  };
  participants: {
    total: number;
    active: number;
    featured: {
      id: string;
      name: string;
      avatar: string;
      role: string;
    }[];
  };
  messages: Message[];
  stats: {
    messageCount: number;
    peakParticipants: number;
    avgResponseTime: string;
    isLive: boolean;
  };
}

export const Conversations: React.FC = () => {
  const [conversations] = useState<Conversation[]>([
    {
      id: 'conv_1',
      topic: {
        title: 'Paris Fashion Week Day 3 Insider Updates',
        category: 'Fashion',
        tags: ['PFW', 'Live Updates', 'Runway', 'Street Style'],
        coverImage: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      metadata: {
        feedContext: 'Paris Fashion Week Feed',
        aiCluster: 'High Fashion / Real-Time Events',
        trendScore: 947
      },
      participants: {
        total: 234,
        active: 67,
        featured: [
          {
            id: 'p1',
            name: 'Marie Laurent',
            avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'Fashion Stylist'
          },
          {
            id: 'p2',
            name: 'Jules Moreau',
            avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'Photographer'
          },
          {
            id: 'p3',
            name: 'Sophie Chen',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'Fashion Insider'
          }
        ]
      },
      messages: [
        {
          id: 'msg_1',
          author: {
            id: 'p1',
            name: 'Marie Laurent',
            avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'stylist'
          },
          content: 'Dior show starting in 5 mins! The set is INSANE - full garden installation 🌸',
          timestamp: '2 min ago',
          reactions: [
            { emoji: '🔥', count: 45 },
            { emoji: '😍', count: 32 }
          ],
          isHighlight: true
        },
        {
          id: 'msg_2',
          author: {
            id: 'p2',
            name: 'Jules Moreau',
            avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'photographer'
          },
          content: 'Got shots of the entrance - uploading now. The florals are next level.',
          timestamp: '1 min ago',
          reactions: [
            { emoji: '📸', count: 28 }
          ]
        },
        {
          id: 'msg_3',
          author: {
            id: 'p3',
            name: 'Sophie Chen',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'insider'
          },
          content: 'Confirmed: Bella Hadid opening the show. Maria Grazia vision this season is incredible.',
          timestamp: 'Just now',
          reactions: [
            { emoji: '✨', count: 67 },
            { emoji: '👀', count: 43 }
          ],
          isHighlight: true
        }
      ],
      stats: {
        messageCount: 456,
        peakParticipants: 312,
        avgResponseTime: '45 sec',
        isLive: true
      }
    },
    {
      id: 'conv_2',
      topic: {
        title: 'Tokyo Sneaker Drop - StockX vs SNKRS',
        category: 'Streetwear',
        tags: ['Sneakers', 'Drops', 'Tokyo', 'Resale'],
        coverImage: 'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      metadata: {
        feedContext: 'Tokyo Streetwear Feed',
        aiCluster: 'Sneaker Culture / Commerce',
        trendScore: 892
      },
      participants: {
        total: 189,
        active: 45,
        featured: [
          {
            id: 'p4',
            name: 'Kenji Yamamoto',
            avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'Sneaker Collector'
          },
          {
            id: 'p5',
            name: 'Alex Kim',
            avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'Resale Expert'
          }
        ]
      },
      messages: [
        {
          id: 'msg_4',
          author: {
            id: 'p4',
            name: 'Kenji Yamamoto',
            avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'creator'
          },
          content: 'Hit on SNKRS! Size 9.5 Jordan 4 Craft. Tokyo drop was smooth this time.',
          timestamp: '12 min ago',
          reactions: [
            { emoji: '🔥', count: 34 },
            { emoji: '🙌', count: 21 }
          ],
          isHighlight: true
        },
        {
          id: 'msg_5',
          author: {
            id: 'p5',
            name: 'Alex Kim',
            avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'insider'
          },
          content: 'StockX prices already up 40%. If you copped retail, hold for 2 weeks minimum.',
          timestamp: '8 min ago',
          reactions: [
            { emoji: '💰', count: 56 },
            { emoji: '📈', count: 28 }
          ]
        },
        {
          id: 'msg_6',
          author: {
            id: 'p6',
            name: 'Yuki Tanaka',
            avatar: 'https://images.pexels.com/photos/2787341/pexels-photo-2787341.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'member'
          },
          content: 'Anyone else getting auth errors on StockX? Been trying to list for 20 mins.',
          timestamp: '3 min ago',
          reactions: [
            { emoji: '😤', count: 12 }
          ]
        }
      ],
      stats: {
        messageCount: 278,
        peakParticipants: 189,
        avgResponseTime: '2 min',
        isLive: true
      }
    },
    {
      id: 'conv_3',
      topic: {
        title: 'Lagos Art Week - Gallery Hopping Tips',
        category: 'Art & Culture',
        tags: ['Art Week', 'Lagos', 'Galleries', 'Contemporary Art'],
        coverImage: 'https://images.pexels.com/photos/1988681/pexels-photo-1988681.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      metadata: {
        feedContext: 'Lagos Art & Culture Feed',
        aiCluster: 'Art Events / Local Culture',
        trendScore: 823
      },
      participants: {
        total: 156,
        active: 34,
        featured: [
          {
            id: 'p7',
            name: 'Chioma Adebayo',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'Art Curator'
          }
        ]
      },
      messages: [
        {
          id: 'msg_7',
          author: {
            id: 'p7',
            name: 'Chioma Adebayo',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'creator'
          },
          content: 'Pro tip: Start at Nike Art Gallery at 11am, work your way to Alara by 2pm. Skip the lines!',
          timestamp: '15 min ago',
          reactions: [
            { emoji: '🎨', count: 67 },
            { emoji: '🙏', count: 45 }
          ],
          isHighlight: true
        },
        {
          id: 'msg_8',
          author: {
            id: 'p8',
            name: 'Ade Ogunleye',
            avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
            role: 'member'
          },
          content: 'Thanks! Is the Terra Kulture exhibition worth the visit?',
          timestamp: '10 min ago',
          reactions: [
            { emoji: '👍', count: 12 }
          ]
        }
      ],
      stats: {
        messageCount: 167,
        peakParticipants: 156,
        avgResponseTime: '5 min',
        isLive: false
      }
    }
  ]);

  const [expandedConv, setExpandedConv] = useState<string | null>(null);

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'stylist':
        return { color: 'bg-blue-500', label: 'Stylist' };
      case 'photographer':
        return { color: 'bg-purple-500', label: 'Photographer' };
      case 'insider':
        return { color: 'bg-amber-500', label: 'Insider' };
      case 'creator':
        return { color: 'bg-blue-500', label: 'Creator' };
      default:
        return { color: 'bg-gray-500', label: 'Member' };
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <MessageCircle className="w-6 h-6 text-green-500" />
            Conversations
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Real-time chats embedded in every feed
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {conversations.map((conv) => {
          const isExpanded = expandedConv === conv.id;

          return (
            <div
              key={conv.id}
              className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative aspect-[16/9]">
                <img
                  src={conv.topic.coverImage}
                  alt={conv.topic.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className="bg-green-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                    <MessageCircle className="w-3 h-3" />
                    <span>CONVERSATION</span>
                  </div>
                  {conv.stats.isLive && (
                    <div className="bg-red-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 animate-pulse">
                      <Zap className="w-3 h-3" />
                      <span>LIVE</span>
                    </div>
                  )}
                </div>

                <div className="absolute top-4 right-4 bg-cyan-600 px-3 py-1.5 rounded-full shadow-lg">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-white" />
                    <span className="text-sm font-bold text-white">
                      {conv.participants.active} active
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-bold text-lg mb-2">{conv.topic.title}</p>
                  <div className="flex flex-wrap gap-1">
                    {conv.topic.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-white/20 backdrop-blur-md text-white px-2 py-1 rounded-full text-xs font-semibold"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4">
                <div className="mb-3">
                  <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 mb-2">
                    <Sparkles className="w-4 h-4 text-green-500" />
                    <span className="font-semibold">AI Cluster: {conv.metadata.aiCluster}</span>
                    <span>·</span>
                    <TrendingUp className="w-4 h-4" />
                    <span>Trend Score: {conv.metadata.trendScore}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    From <strong>{conv.metadata.feedContext}</strong>
                  </p>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Pin className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                      Featured Participants
                    </span>
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto pb-2">
                    {conv.participants.featured.map((participant) => (
                      <div
                        key={participant.id}
                        className="flex flex-col items-center gap-1 min-w-[70px]"
                      >
                        <img
                          src={participant.avatar}
                          alt={participant.name}
                          className="w-12 h-12 rounded-full object-cover ring-2 ring-green-500"
                        />
                        <p className="text-xs font-semibold text-gray-900 dark:text-white text-center truncate w-full">
                          {participant.name.split(' ')[0]}
                        </p>
                        <span className="text-xs text-gray-500 dark:text-gray-400 truncate w-full text-center">
                          {participant.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {isExpanded && (
                  <div className="space-y-3 mb-4 animate-fade-in">
                    <div className="max-h-96 overflow-y-auto space-y-3 pr-2">
                      {conv.messages.map((message) => {
                        const roleBadge = getRoleBadge(message.author.role || 'member');

                        return (
                          <div
                            key={message.id}
                            className={`p-3 rounded-2xl ${
                              message.isHighlight
                                ? 'bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500'
                                : 'bg-gray-50 dark:bg-gray-700/50'
                            }`}
                          >
                            <div className="flex items-start gap-2 mb-2">
                              <img
                                src={message.author.avatar}
                                alt={message.author.name}
                                className="w-8 h-8 rounded-full object-cover"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                                    {message.author.name}
                                  </p>
                                  {message.author.role && (
                                    <span className={`${roleBadge.color} text-white px-2 py-0.5 rounded-full text-xs font-bold`}>
                                      {roleBadge.label}
                                    </span>
                                  )}
                                </div>
                                <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                                  {message.content}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                {message.reactions.map((reaction) => (
                                  <button
                                    key={reaction.emoji}
                                    className="flex items-center gap-1 bg-white dark:bg-gray-800 px-2 py-1 rounded-full text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                                  >
                                    <span>{reaction.emoji}</span>
                                    <span className="font-semibold text-gray-700 dark:text-gray-300">
                                      {reaction.count}
                                    </span>
                                  </button>
                                ))}
                              </div>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {message.timestamp}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {conv.stats.isLive && (
                      <div className="flex items-center gap-2 pt-3 border-t border-gray-200 dark:border-gray-700">
                        <input
                          type="text"
                          placeholder="Join the conversation..."
                          className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-full outline-none"
                        />
                        <button className="bg-green-500 text-white p-3 rounded-full hover:bg-green-600 transition-all">
                          <Send className="w-5 h-5" />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>{conv.stats.messageCount} messages</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{conv.participants.total} joined</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{conv.stats.avgResponseTime}</span>
                  </div>
                </div>

                <button
                  onClick={() => setExpandedConv(isExpanded ? null : conv.id)}
                  className="w-full bg-green-500 text-white px-4 py-3 rounded-full font-bold hover:bg-green-600 transition-all"
                >
                  {isExpanded ? 'Hide Conversation' : `View ${conv.messages.length}+ Messages`}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
