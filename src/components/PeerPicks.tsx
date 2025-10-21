import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Users, Shield, Star, Crown, CheckCircle, TrendingUp } from 'lucide-react';

interface PeerPick {
  id: string;
  content: {
    title: string;
    description: string;
    thumbnailUrl: string;
    type: 'highlight' | 'pov' | 'guide';
  };
  originalCreator: {
    id: string;
    name: string;
    avatar: string;
    isVerified: boolean;
  };
  endorsedBy: {
    id: string;
    name: string;
    avatar: string;
    credibilityScore: number;
    relationship: 'friend' | 'clique' | 'tastemaker';
    cliqueNames?: string[];
  }[];
  peerReview?: {
    comment: string;
    rating: number;
    badges: string[];
  };
  engagement: {
    views: number;
    likes: number;
    saves: number;
  };
  trustSignals: {
    followGraphStrength: number;
    cliqueMembershipCount: number;
    avgCredibilityScore: number;
  };
}

export const PeerPicks: React.FC = () => {
  const handlePickClick = (pickId: string) => {
    console.log('Peer pick clicked:', pickId);
  };

  const handleCreatorClick = (creatorId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Creator clicked:', creatorId);
  };

  const handleLike = (pickId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Liked:', pickId);
  };

  const handleShare = (pickId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Share:', pickId);
  };

  const [peerPicks] = useState<PeerPick[]>([
    {
      id: 'pick_1',
      content: {
        title: 'Hidden Paris Café Culture',
        description: 'Best kept secret spots in Le Marais district. Trust me on this one.',
        thumbnailUrl: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
        type: 'guide'
      },
      originalCreator: {
        id: 'creator_1',
        name: 'Marie Laurent',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
        isVerified: true
      },
      endorsedBy: [
        {
          id: 'peer_1',
          name: 'Emma Chen',
          avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
          credibilityScore: 947,
          relationship: 'tastemaker',
          cliqueNames: ['Travel Enthusiasts', 'Café Culture']
        },
        {
          id: 'peer_2',
          name: 'Lucas Silva',
          avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
          credibilityScore: 892,
          relationship: 'clique',
          cliqueNames: ['Food & Travel']
        }
      ],
      peerReview: {
        comment: 'Visited all 5 spots. Authentic, crowd-free, and incredible pastries. Worth every minute.',
        rating: 5,
        badges: ['Verified Visit', 'Local Expert']
      },
      engagement: {
        views: 45000,
        likes: 3200,
        saves: 1890
      },
      trustSignals: {
        followGraphStrength: 0.89,
        cliqueMembershipCount: 3,
        avgCredibilityScore: 919
      }
    },
    {
      id: 'pick_2',
      content: {
        title: 'Minimal Wardrobe Essentials 2025',
        description: '12 pieces, infinite combinations. Sustainable, timeless, and actually wearable.',
        thumbnailUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
        type: 'highlight'
      },
      originalCreator: {
        id: 'creator_2',
        name: 'Anna Bergström',
        avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
        isVerified: true
      },
      endorsedBy: [
        {
          id: 'peer_3',
          name: 'Sarah Kim',
          avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
          credibilityScore: 976,
          relationship: 'friend',
          cliqueNames: ['Minimalists']
        }
      ],
      peerReview: {
        comment: 'Bought 8/12 items. Quality is exceptional and the styling guide is genius. My closet has never been better.',
        rating: 5,
        badges: ['Verified Purchase', 'Style Expert']
      },
      engagement: {
        views: 67000,
        likes: 5100,
        saves: 3400
      },
      trustSignals: {
        followGraphStrength: 0.95,
        cliqueMembershipCount: 2,
        avgCredibilityScore: 976
      }
    },
    {
      id: 'pick_3',
      content: {
        title: 'Tokyo Night Photography Spots',
        description: 'Best locations for after-dark cityscapes. Local photographer approved.',
        thumbnailUrl: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=800',
        type: 'pov'
      },
      originalCreator: {
        id: 'creator_3',
        name: 'Kenji Yamamoto',
        avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg',
        isVerified: true
      },
      endorsedBy: [
        {
          id: 'peer_4',
          name: 'Alex Martinez',
          avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg',
          credibilityScore: 901,
          relationship: 'clique',
          cliqueNames: ['Photography Pros', 'Tokyo Locals']
        },
        {
          id: 'peer_5',
          name: 'Nina Patel',
          avatar: 'https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg',
          credibilityScore: 934,
          relationship: 'tastemaker',
          cliqueNames: ['Visual Storytellers']
        }
      ],
      peerReview: {
        comment: 'Captured stunning shots at 4 locations. Timing and angles were spot-on. A must for any Tokyo trip.',
        rating: 5,
        badges: ['Verified Creator', 'Photography Expert']
      },
      engagement: {
        views: 38000,
        likes: 2800,
        saves: 2100
      },
      trustSignals: {
        followGraphStrength: 0.87,
        cliqueMembershipCount: 4,
        avgCredibilityScore: 917
      }
    }
  ]);

  const getRelationshipBadge = (relationship: string) => {
    switch (relationship) {
      case 'friend':
        return { icon: Users, color: 'bg-blue-500', label: 'Friend' };
      case 'clique':
        return { icon: Shield, color: 'bg-purple-500', label: 'Clique+' };
      case 'tastemaker':
        return { icon: Star, color: 'bg-amber-500', label: 'Tastemaker' };
      default:
        return { icon: Users, color: 'bg-gray-500', label: 'Peer' };
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Shield className="w-6 h-6 text-blue-500" />
            Peer Picks
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Trusted recommendations from your network
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {peerPicks.map((pick) => {
          const avgCredibility = pick.trustSignals.avgCredibilityScore;
          const trustLevel = avgCredibility > 950 ? 'Exceptional' : avgCredibility > 900 ? 'High' : 'Good';

          return (
            <div
              key={pick.id}
              onClick={() => handlePickClick(pick.id)}
              className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="relative aspect-[16/9]">
                <img
                  src={pick.content.thumbnailUrl}
                  alt={pick.content.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className="bg-blue-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    <span>PEER PICK</span>
                  </div>
                  <div className="bg-green-600 px-3 py-1.5 rounded-full text-xs font-semibold text-white shadow-lg">
                    {trustLevel} Trust
                  </div>
                </div>

                <div className="absolute top-4 right-4">
                  <div className="bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-semibold uppercase">
                    {pick.content.type}
                  </div>
                </div>
              </div>

              <div className="p-4">
                <div className="mb-3">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                    {pick.content.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {pick.content.description}
                  </p>
                </div>

                <div
                  onClick={(e) => handleCreatorClick(pick.originalCreator.id, e)}
                  className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg p-2 -m-2 cursor-pointer transition-colors"
                >
                  <img
                    src={pick.originalCreator.avatar}
                    alt={pick.originalCreator.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-1">
                      {pick.originalCreator.name}
                      {pick.originalCreator.isVerified && (
                        <CheckCircle className="w-3 h-3 text-blue-500" />
                      )}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Original Creator</p>
                  </div>
                </div>

                <div className="mb-3">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">
                    Endorsed by
                  </p>
                  <div className="space-y-2">
                    {pick.endorsedBy.map((peer) => {
                      const badge = getRelationshipBadge(peer.relationship);
                      const BadgeIcon = badge.icon;

                      return (
                        <div key={peer.id} className="flex items-center gap-2">
                          <img
                            src={peer.avatar}
                            alt={peer.name}
                            className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-200 dark:ring-gray-700"
                          />
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">
                              {peer.name}
                            </p>
                            <div className="flex items-center gap-2">
                              <span className={`${badge.color} text-white px-2 py-0.5 rounded-full text-xs font-bold flex items-center gap-1`}>
                                <BadgeIcon className="w-3 h-3" />
                                {badge.label}
                              </span>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                Score: {peer.credibilityScore}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {pick.peerReview && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-2xl mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < pick.peerReview!.rating
                                ? 'fill-amber-500 text-amber-500'
                                : 'text-gray-300 dark:text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-1">
                        {pick.peerReview.badges.map((badge) => (
                          <span
                            key={badge}
                            className="bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 px-2 py-0.5 rounded-full text-xs font-semibold"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                      "{pick.peerReview.comment}"
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400">
                    <button
                      onClick={(e) => handleLike(pick.id, e)}
                      className="flex items-center gap-1 hover:text-red-500 transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                      <span>{pick.engagement.likes.toLocaleString()}</span>
                    </button>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{pick.engagement.saves.toLocaleString()}</span>
                    </div>
                    <button
                      onClick={(e) => handleShare(pick.id, e)}
                      className="flex items-center gap-1 hover:text-blue-500 transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                    <TrendingUp className="w-3 h-3" />
                    <span>{Math.round(pick.trustSignals.followGraphStrength * 100)}% trust match</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
