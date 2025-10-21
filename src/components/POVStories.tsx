import React, { useState } from 'react';
import { Eye, MapPin, Users, X, Heart, Share2, Bookmark, Flame, TrendingUp } from 'lucide-react';

interface POVStory {
  id: string;
  creator: {
    id: string;
    name: string;
    avatar: string;
    isVerified: boolean;
    credibilityScore: number;
  };
  content: {
    type: 'video' | 'photo';
    url: string;
    thumbnailUrl: string;
    duration?: number;
    caption: string;
  };
  context: {
    category: string;
    event?: string;
    location: {
      city: string;
      country: string;
      venue?: string;
    };
    timestamp: string;
  };
  firstPersonTag: {
    perspective: 'attendee' | 'performer' | 'explorer' | 'insider' | 'creator';
    experienceType: string;
    authenticity: 'verified' | 'user_reported';
  };
  engagement: {
    views: number;
    likes: number;
    saves: number;
    shares: number;
  };
  tasteMatch: {
    score: number;
    matchedPreferences: string[];
    suggestedBecause: string;
  };
  interactiveElements: {
    sliderQuestion: string;
    sliderEmoji: string;
    sliderColor: string;
  };
}

interface POVStoriesProps {
  compact?: boolean;
}

export const POVStories: React.FC<POVStoriesProps> = ({ compact = false }) => {
  const [stories] = useState<POVStory[]>([
    {
      id: 'pov_1',
      creator: {
        id: 'creator_1',
        name: 'Maya Chen',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true,
        credibilityScore: 923
      },
      content: {
        type: 'photo',
        url: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
        thumbnailUrl: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
        caption: 'Walking through the Temple of Transitions at golden hour 🔥'
      },
      context: {
        category: 'Travel',
        event: 'Burning Man 2025',
        location: {
          city: 'Black Rock City',
          country: 'USA',
          venue: 'Temple of Transitions'
        },
        timestamp: '2h ago'
      },
      firstPersonTag: {
        perspective: 'attendee',
        experienceType: 'Cultural Festival',
        authenticity: 'verified'
      },
      engagement: {
        views: 45678,
        likes: 3456,
        saves: 892,
        shares: 234
      },
      tasteMatch: {
        score: 94,
        matchedPreferences: ['Art Festivals', 'Desert Culture', 'Immersive Experiences'],
        suggestedBecause: 'Based on your interest in art festivals'
      },
      interactiveElements: {
        sliderQuestion: 'How epic is this view?',
        sliderEmoji: '🔥',
        sliderColor: 'from-orange-500 to-red-600'
      }
    },
    {
      id: 'pov_2',
      creator: {
        id: 'creator_2',
        name: 'James Park',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true,
        credibilityScore: 887
      },
      content: {
        type: 'photo',
        url: 'https://images.pexels.com/photos/374876/pexels-photo-374876.jpeg?auto=compress&cs=tinysrgb&w=800',
        thumbnailUrl: 'https://images.pexels.com/photos/374876/pexels-photo-374876.jpeg?auto=compress&cs=tinysrgb&w=800',
        caption: 'Best croissants in Montmartre - still warm from the oven'
      },
      context: {
        category: 'Food',
        location: {
          city: 'Paris',
          country: 'France',
          venue: 'Boulangerie Artisan'
        },
        timestamp: '5h ago'
      },
      firstPersonTag: {
        perspective: 'explorer',
        experienceType: 'Food Discovery',
        authenticity: 'verified'
      },
      engagement: {
        views: 32456,
        likes: 2890,
        saves: 1234,
        shares: 567
      },
      tasteMatch: {
        score: 91,
        matchedPreferences: ['French Cuisine', 'Bakery', 'Local Food'],
        suggestedBecause: 'You love authentic French bakeries'
      },
      interactiveElements: {
        sliderQuestion: 'Rate this pastry perfection',
        sliderEmoji: '🥐',
        sliderColor: 'from-amber-500 to-orange-600'
      }
    },
    {
      id: 'pov_3',
      creator: {
        id: 'creator_3',
        name: 'Aisha Mohammed',
        avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true,
        credibilityScore: 956
      },
      content: {
        type: 'photo',
        url: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
        thumbnailUrl: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
        caption: 'Traditional Nigerian wedding celebration - the colors! 🎊'
      },
      context: {
        category: 'Cultural',
        event: 'Yoruba Wedding',
        location: {
          city: 'Lagos',
          country: 'Nigeria',
          venue: 'Eko Hotel & Suites'
        },
        timestamp: '1d ago'
      },
      firstPersonTag: {
        perspective: 'attendee',
        experienceType: 'Cultural Celebration',
        authenticity: 'verified'
      },
      engagement: {
        views: 67890,
        likes: 5432,
        saves: 2341,
        shares: 890
      },
      tasteMatch: {
        score: 88,
        matchedPreferences: ['African Culture', 'Weddings', 'Traditional Celebrations'],
        suggestedBecause: 'You follow African culture content'
      },
      interactiveElements: {
        sliderQuestion: 'How beautiful is this?',
        sliderEmoji: '✨',
        sliderColor: 'from-purple-500 to-blue-600'
      }
    },
    {
      id: 'pov_4',
      creator: {
        id: 'creator_4',
        name: 'Carlos Rivera',
        avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true,
        credibilityScore: 901
      },
      content: {
        type: 'photo',
        url: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=800',
        thumbnailUrl: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=800',
        caption: 'Backstage at Milan Fashion Week - the energy is unreal'
      },
      context: {
        category: 'Fashion',
        event: 'Milan Fashion Week 2025',
        location: {
          city: 'Milan',
          country: 'Italy',
          venue: 'Palazzo Reale'
        },
        timestamp: '3h ago'
      },
      firstPersonTag: {
        perspective: 'insider',
        experienceType: 'Fashion Event',
        authenticity: 'verified'
      },
      engagement: {
        views: 89234,
        likes: 7654,
        saves: 3210,
        shares: 1234
      },
      tasteMatch: {
        score: 96,
        matchedPreferences: ['Fashion Week', 'Behind the Scenes', 'Milan Style'],
        suggestedBecause: 'You love fashion events'
      },
      interactiveElements: {
        sliderQuestion: 'Would you attend?',
        sliderEmoji: '👗',
        sliderColor: 'from-blue-500 to-red-600'
      }
    },
    {
      id: 'pov_5',
      creator: {
        id: 'creator_5',
        name: 'Yuki Tanaka',
        avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true,
        credibilityScore: 934
      },
      content: {
        type: 'photo',
        url: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800',
        thumbnailUrl: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800',
        caption: 'Hidden cafe in Shibuya - locals only know about this spot'
      },
      context: {
        category: 'Travel',
        location: {
          city: 'Tokyo',
          country: 'Japan',
          venue: 'Secret Shibuya Cafe'
        },
        timestamp: '6h ago'
      },
      firstPersonTag: {
        perspective: 'explorer',
        experienceType: 'Local Discovery',
        authenticity: 'verified'
      },
      engagement: {
        views: 54321,
        likes: 4123,
        saves: 1987,
        shares: 765
      },
      tasteMatch: {
        score: 92,
        matchedPreferences: ['Tokyo Culture', 'Hidden Gems', 'Coffee Spots'],
        suggestedBecause: 'You explore hidden cafes'
      },
      interactiveElements: {
        sliderQuestion: 'How cozy is this vibe?',
        sliderEmoji: '☕',
        sliderColor: 'from-blue-500 to-cyan-600'
      }
    }
  ]);

  const [selectedStory, setSelectedStory] = useState<POVStory | null>(null);
  const [sliderValue, setSliderValue] = useState(50);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Compact horizontal scroll view
  if (compact) {
    return (
      <div className="w-full overflow-hidden">
        <div className="flex items-center justify-between mb-4 px-4">
          <h2 className="text-xl font-bold text-gray-900">POV Stories</h2>
          <span className="text-sm text-gray-500">{stories.length} stories</span>
        </div>
        <div className="flex overflow-x-auto gap-6 px-4 pb-4 scrollbar-hide">
          {stories.map((story) => (
            <button
              key={story.id}
              onClick={() => setSelectedStory(story)}
              className="flex-shrink-0 w-48 group"
            >
              <div className="relative">
                <div className="w-48 h-48 rounded-3xl overflow-hidden ring-4 ring-offset-2 p-[3px] bg-gradient-to-br from-orange-500 via-purple-500 to-purple-600 shadow-2xl hover:scale-105 transition-transform duration-300">
                  <img
                    src={story.content.thumbnailUrl}
                    alt={story.creator.name}
                    className="w-full h-full object-cover rounded-3xl"
                  />
                </div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-14 h-14 rounded-full border-4 border-white overflow-hidden shadow-xl">
                  <img
                    src={story.creator.avatar}
                    alt={story.creator.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="text-base text-gray-900 mt-4 text-center truncate font-bold">
                {story.creator.name}
              </p>
              <p className="text-sm text-gray-500 text-center truncate font-medium">
                {story.context.category}
              </p>
            </button>
          ))}
        </div>

        {/* Full Screen Story Viewer */}
        {selectedStory && (
          <div className="fixed inset-0 z-50 bg-black">
            {/* Story Content - 9:16 aspect ratio */}
            <div className="relative w-full h-full max-w-md mx-auto">
              {/* Background Image */}
              <img
                src={selectedStory.content.url}
                alt={selectedStory.content.caption}
                className="w-full h-full object-cover"
              />

              {/* Progress Bar */}
              <div className="absolute top-0 left-0 right-0 p-2 flex gap-1">
                {stories.map((_, idx) => (
                  <div
                    key={idx}
                    className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden"
                  >
                    {idx === stories.findIndex((s) => s.id === selectedStory.id) && (
                      <div className="h-full bg-white rounded-full animate-progress" />
                    )}
                  </div>
                ))}
              </div>

              {/* Top Section - Creator Info */}
              <div className="absolute top-6 left-0 right-0 px-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedStory.creator.avatar}
                    alt={selectedStory.creator.name}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold text-sm">
                        {selectedStory.creator.name}
                      </span>
                      {selectedStory.creator.isVerified && (
                        <span className="text-blue-400">✓</span>
                      )}
                    </div>
                    <span className="text-white/80 text-xs">{selectedStory.context.timestamp}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedStory(null)}
                  className="w-8 h-8 rounded-full bg-black/30 flex items-center justify-center hover:bg-black/50 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Interactive Slider - Upper third, safe zone */}
              <div className="absolute top-24 left-0 right-0 px-6">
                <div className="glass-morphism p-4 rounded-2xl backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white font-bold text-sm flex items-center gap-2">
                      <span className="text-2xl">{selectedStory.interactiveElements.sliderEmoji}</span>
                      {selectedStory.interactiveElements.sliderQuestion}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderValue}
                    onChange={(e) => setSliderValue(parseInt(e.target.value))}
                    className="w-full h-3 rounded-full appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, rgb(249, 115, 22) 0%, rgb(249, 115, 22) ${sliderValue}%, rgba(255,255,255,0.3) ${sliderValue}%, rgba(255,255,255,0.3) 100%)`
                    }}
                  />
                  <div className="flex justify-between mt-2">
                    <span className="text-white/70 text-xs">Not really</span>
                    <span className="text-white/70 text-xs font-bold">{sliderValue}%</span>
                    <span className="text-white/70 text-xs">Absolutely!</span>
                  </div>
                </div>
              </div>

              {/* Context Card - Middle section */}
              <div className="absolute top-64 left-0 right-0 px-6">
                <div className="glass-morphism p-4 rounded-2xl backdrop-blur-xl bg-black/30 border border-white/20">
                  <div className="flex items-start gap-3 mb-3">
                    <MapPin className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-white font-bold text-sm">
                        {selectedStory.context.event || selectedStory.context.location.venue}
                      </p>
                      <p className="text-white/70 text-xs">
                        {selectedStory.context.location.city}, {selectedStory.context.location.country}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-white/20 rounded-full text-white text-xs font-medium">
                      {selectedStory.firstPersonTag.perspective}
                    </span>
                    <span className="px-2 py-1 bg-white/20 rounded-full text-white text-xs">
                      {selectedStory.context.category}
                    </span>
                  </div>
                  <p className="text-white text-sm">{selectedStory.content.caption}</p>
                </div>
              </div>

              {/* Taste Match Badge */}
              <div className="absolute top-[420px] left-6 right-6">
                <div className="glass-morphism px-4 py-2 rounded-full backdrop-blur-xl bg-gradient-to-r from-green-500/30 to-emerald-500/30 border border-white/30 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-white" />
                  <span className="text-white text-xs font-bold">{selectedStory.tasteMatch.score}% Match</span>
                  <span className="text-white/70 text-xs">• {selectedStory.tasteMatch.suggestedBecause}</span>
                </div>
              </div>

              {/* Bottom Action Buttons */}
              <div className="absolute bottom-24 left-0 right-0 px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <button
                      onClick={() => setIsLiked(!isLiked)}
                      className="flex flex-col items-center gap-1 group"
                    >
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all">
                        <Heart
                          className={`w-6 h-6 ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`}
                        />
                      </div>
                      <span className="text-white text-xs font-medium">
                        {(selectedStory.engagement.likes + (isLiked ? 1 : 0)).toLocaleString()}
                      </span>
                    </button>

                    <button className="flex flex-col items-center gap-1 group">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all">
                        <Eye className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-white text-xs font-medium">
                        {selectedStory.engagement.views.toLocaleString()}
                      </span>
                    </button>

                    <button className="flex flex-col items-center gap-1 group">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all">
                        <Share2 className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-white text-xs font-medium">
                        {selectedStory.engagement.shares.toLocaleString()}
                      </span>
                    </button>
                  </div>

                  <button
                    onClick={() => setIsSaved(!isSaved)}
                    className="flex flex-col items-center gap-1 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all">
                      <Bookmark
                        className={`w-6 h-6 ${isSaved ? 'fill-white text-white' : 'text-white'}`}
                      />
                    </div>
                    <span className="text-white text-xs font-medium">
                      {(selectedStory.engagement.saves + (isSaved ? 1 : 0)).toLocaleString()}
                    </span>
                  </button>
                </div>
              </div>

              {/* Engagement Stats */}
              <div className="absolute bottom-6 left-0 right-0 px-6">
                <div className="flex items-center gap-4 text-white/80 text-xs">
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    Credibility: {selectedStory.creator.credibilityScore}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Flame className="w-3 h-3" />
                    {selectedStory.firstPersonTag.authenticity === 'verified' ? 'Verified' : 'User Reported'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Default full view (not used in your case)
  return null;
};
