import React, { useState } from 'react';
import { Award, TrendingUp, Users, MapPin, Calendar, Star, Sparkles, CheckCircle, Eye } from 'lucide-react';

interface BrandSpotlight {
  id: string;
  brand: {
    id: string;
    name: string;
    logo: string;
    isVerified: boolean;
    category: string;
  };
  spotlight: {
    type: 'collaboration' | 'popup' | 'launch' | 'campaign';
    title: string;
    description: string;
    coverImage: string;
  };
  location: {
    city: string;
    venue?: string;
    coordinates?: { lat: number; lng: number };
  };
  event?: {
    date: string;
    time: string;
    rsvpRequired: boolean;
  };
  peerEndorsements: {
    count: number;
    thisMonth: number;
    topEndorsers: {
      id: string;
      name: string;
      avatar: string;
      credibilityScore: number;
    }[];
  };
  tasteAIMatch: {
    score: number;
    reasons: string[];
    yourPreferences: string[];
  };
  campaignStats?: {
    reach: number;
    engagement: number;
    conversions: number;
  };
  isSponsored: boolean;
  organicScore: number;
}

export const BrandSpotlights: React.FC = () => {
  const [spotlights] = useState<BrandSpotlight[]>([
    {
      id: 'spotlight_1',
      brand: {
        id: 'dior',
        name: 'Dior',
        logo: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true,
        category: 'Luxury Fashion'
      },
      spotlight: {
        type: 'popup',
        title: 'Dior Pop-Up Experience Lagos',
        description: 'Exclusive preview of the Spring 2026 collection with immersive installations and styling sessions',
        coverImage: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      location: {
        city: 'Lagos',
        venue: 'Alara Concept Store',
        coordinates: { lat: 6.4281, lng: 3.4219 }
      },
      event: {
        date: 'November 15-20, 2025',
        time: '10AM - 8PM Daily',
        rsvpRequired: true
      },
      peerEndorsements: {
        count: 234,
        thisMonth: 89,
        topEndorsers: [
          {
            id: 'e1',
            name: 'Chioma Adebayo',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 967
          },
          {
            id: 'e2',
            name: 'Amara Okonkwo',
            avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 934
          },
          {
            id: 'e3',
            name: 'Zara Williams',
            avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 912
          }
        ]
      },
      tasteAIMatch: {
        score: 94,
        reasons: [
          'High-fashion preferences match',
          'Luxury brand affinity',
          'Event attendance history'
        ],
        yourPreferences: ['French Fashion', 'Luxury Brands', 'Exclusive Events']
      },
      campaignStats: {
        reach: 456789,
        engagement: 34567,
        conversions: 2345
      },
      isSponsored: false,
      organicScore: 96
    },
    {
      id: 'spotlight_2',
      brand: {
        id: 'nike',
        name: 'Nike',
        logo: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true,
        category: 'Sportswear'
      },
      spotlight: {
        type: 'launch',
        title: 'Air Max 2026 Global Launch',
        description: 'Revolutionary cushioning technology meets sustainable design. First 100 customers get exclusive colorway',
        coverImage: 'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      location: {
        city: 'New York',
        venue: 'Nike NYC House of Innovation',
        coordinates: { lat: 40.7589, lng: -73.9851 }
      },
      event: {
        date: 'December 1, 2025',
        time: '8AM Launch',
        rsvpRequired: false
      },
      peerEndorsements: {
        count: 567,
        thisMonth: 156,
        topEndorsers: [
          {
            id: 'e4',
            name: 'Marcus Johnson',
            avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 892
          },
          {
            id: 'e5',
            name: 'Tyler Martinez',
            avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 878
          }
        ]
      },
      tasteAIMatch: {
        score: 88,
        reasons: [
          'Sneaker culture interest',
          'Sustainable fashion focus',
          'Innovation enthusiast'
        ],
        yourPreferences: ['Sneakers', 'Athletic Wear', 'Limited Drops']
      },
      campaignStats: {
        reach: 789012,
        engagement: 56789,
        conversions: 4567
      },
      isSponsored: true,
      organicScore: 82
    },
    {
      id: 'spotlight_3',
      brand: {
        id: 'glossier',
        name: 'Glossier',
        logo: 'https://images.pexels.com/photos/3373727/pexels-photo-3373727.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true,
        category: 'Beauty'
      },
      spotlight: {
        type: 'collaboration',
        title: 'Glossier x Local Artists Series',
        description: 'Limited edition packaging designed by emerging artists from your city. Support local creativity',
        coverImage: 'https://images.pexels.com/photos/3373725/pexels-photo-3373725.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      location: {
        city: 'Los Angeles',
        venue: 'Online + Select Stores'
      },
      event: {
        date: 'November 10, 2025',
        time: '12PM PST',
        rsvpRequired: false
      },
      peerEndorsements: {
        count: 389,
        thisMonth: 112,
        topEndorsers: [
          {
            id: 'e6',
            name: 'Sophie Chen',
            avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 934
          },
          {
            id: 'e7',
            name: 'Emma Wilson',
            avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
            credibilityScore: 923
          }
        ]
      },
      tasteAIMatch: {
        score: 91,
        reasons: [
          'Beauty product interest',
          'Support for local artists',
          'Minimalist aesthetic'
        ],
        yourPreferences: ['Beauty', 'Clean Beauty', 'Art & Design']
      },
      isSponsored: false,
      organicScore: 94
    }
  ]);

  const getSpotlightTypeIcon = (type: string) => {
    switch (type) {
      case 'collaboration':
        return { icon: Users, color: 'bg-blue-500', label: 'Collab' };
      case 'popup':
        return { icon: MapPin, color: 'bg-purple-500', label: 'Pop-Up' };
      case 'launch':
        return { icon: TrendingUp, color: 'bg-green-500', label: 'Launch' };
      case 'campaign':
        return { icon: Star, color: 'bg-amber-500', label: 'Campaign' };
      default:
        return { icon: Award, color: 'bg-gray-500', label: 'Spotlight' };
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Award className="w-6 h-6 text-indigo-500" />
            Brand Spotlights
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Curated features driven by peer endorsements and your taste profile
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {spotlights.map((spotlight) => {
          const typeInfo = getSpotlightTypeIcon(spotlight.spotlight.type);
          const TypeIcon = typeInfo.icon;

          return (
            <div
              key={spotlight.id}
              className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative aspect-[16/9]">
                <img
                  src={spotlight.spotlight.coverImage}
                  alt={spotlight.spotlight.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className={`${typeInfo.color} text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1`}>
                    <TypeIcon className="w-3 h-3" />
                    <span>{typeInfo.label}</span>
                  </div>
                  {spotlight.isSponsored ? (
                    <div className="bg-gray-900/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-bold">
                      Sponsored
                    </div>
                  ) : (
                    <div className="bg-green-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      <span>Organic</span>
                    </div>
                  )}
                </div>

                <div className="absolute top-4 right-4 bg-indigo-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{spotlight.tasteAIMatch.score}% Match</span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src={spotlight.brand.logo}
                      alt={spotlight.brand.name}
                      className="w-12 h-12 rounded-full object-cover bg-white p-1"
                    />
                    <div>
                      <p className="text-white font-bold text-sm flex items-center gap-1">
                        {spotlight.brand.name}
                        {spotlight.brand.isVerified && <CheckCircle className="w-3 h-3 text-blue-400" />}
                      </p>
                      <p className="text-white/80 text-xs">{spotlight.brand.category}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {spotlight.spotlight.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {spotlight.spotlight.description}
                </p>

                {spotlight.event && (
                  <div className="bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded-2xl mb-3">
                    <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 mb-1">
                      <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <span className="font-semibold">{spotlight.event.date}</span>
                      <span>·</span>
                      <span>{spotlight.event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <MapPin className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <span>
                        {spotlight.location.city}
                        {spotlight.location.venue && ` - ${spotlight.location.venue}`}
                      </span>
                    </div>
                  </div>
                )}

                <div className="mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                        Peer Endorsements
                      </span>
                    </div>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {spotlight.peerEndorsements.count} total · {spotlight.peerEndorsements.thisMonth} this month
                    </span>
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto pb-2">
                    {spotlight.peerEndorsements.topEndorsers.map((endorser) => (
                      <div
                        key={endorser.id}
                        className="flex flex-col items-center gap-1 min-w-[60px]"
                      >
                        <img
                          src={endorser.avatar}
                          alt={endorser.name}
                          className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-500"
                        />
                        <p className="text-xs font-semibold text-gray-900 dark:text-white text-center truncate w-full">
                          {endorser.name.split(' ')[0]}
                        </p>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {endorser.credibilityScore}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 p-3 rounded-2xl mb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span className="text-sm font-bold text-indigo-900 dark:text-indigo-100">
                      Why This Matches You
                    </span>
                  </div>
                  <div className="space-y-1">
                    {spotlight.tasteAIMatch.reasons.map((reason, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{reason}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {spotlight.campaignStats && (
                  <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{spotlight.campaignStats.reach.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>{spotlight.campaignStats.engagement.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      <span>{spotlight.organicScore}% organic</span>
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <button className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-full font-bold hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
                    Learn More
                  </button>
                  {spotlight.event?.rsvpRequired ? (
                    <button className="flex-1 bg-indigo-500 text-white px-4 py-3 rounded-full font-bold hover:bg-indigo-600 transition-all flex items-center justify-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>RSVP Now</span>
                    </button>
                  ) : (
                    <button className="flex-1 bg-indigo-500 text-white px-4 py-3 rounded-full font-bold hover:bg-indigo-600 transition-all">
                      Explore
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
