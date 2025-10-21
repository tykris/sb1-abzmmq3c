import React, { useState, useEffect } from 'react';
import { Calendar, TrendingUp, Users, Award, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface CulturalMoment {
  id: string;
  name: string;
  description: string;
  emoji: string;
  moment_type: string;
  gradient: string;
  start_date: string;
  end_date: string;
  is_brand_sponsored: boolean;
  sponsor_brands: any[];
  primary_sponsor_id?: string;
  has_contest: boolean;
  prize_pool?: number;
  view_count: number;
  engagement_count: number;
  participant_count: number;
}

interface CulturalMomentBannerProps {
  momentId?: string;
  onExplore?: (momentId: string) => void;
  className?: string;
}

// Fallback mock data for when database is not seeded
const MOCK_MOMENTS: CulturalMoment[] = [
  {
    id: 'vacation-season-2025',
    name: 'Vacation Season',
    description: 'Share your dream getaway looks and travel essentials',
    emoji: '🏝️',
    moment_type: 'seasonal',
    gradient: 'bg-cyan-600',
    start_date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    is_brand_sponsored: true,
    sponsor_brands: [
      {
        brand_name: 'Away Luggage',
        brand_id: 'away-luggage',
        sponsorship_tier: 'platinum',
        logo_url: 'https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=200'
      }
    ],
    primary_sponsor_id: 'away-luggage',
    has_contest: true,
    prize_pool: 5000,
    view_count: 127450,
    engagement_count: 23890,
    participant_count: 8400
  },
  {
    id: 'festival-fits-2025',
    name: 'Festival Fits',
    description: 'Your ultimate festival fashion and weekend vibes',
    emoji: '🎡',
    moment_type: 'event',
    gradient: 'bg-rose-600',
    start_date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    is_brand_sponsored: false,
    sponsor_brands: [],
    has_contest: true,
    prize_pool: 3000,
    view_count: 89230,
    engagement_count: 18670,
    participant_count: 5600
  },
  {
    id: 'wedding-week-2025',
    name: 'Wedding Week',
    description: 'Perfect wedding guest attire and bridal inspiration',
    emoji: '💍',
    moment_type: 'celebration',
    gradient: 'from-purple-500 via-pink-400 to-rose-400',
    start_date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    is_brand_sponsored: true,
    sponsor_brands: [
      {
        brand_name: "David's Bridal",
        brand_id: 'davids-bridal',
        sponsorship_tier: 'gold',
        logo_url: 'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg?auto=compress&cs=tinysrgb&w=200'
      }
    ],
    primary_sponsor_id: 'davids-bridal',
    has_contest: false,
    view_count: 64120,
    engagement_count: 12340,
    participant_count: 4100
  }
];

export const CulturalMomentBanner: React.FC<CulturalMomentBannerProps> = ({
  momentId,
  onExplore,
  className = ''
}) => {
  const [moments, setMoments] = useState<CulturalMoment[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Use database moments if available, otherwise fallback to mock data
  const displayMoments = moments.length > 0 ? moments : MOCK_MOMENTS;

  useEffect(() => {
    loadActiveMoments();
  }, []);

  useEffect(() => {
    if (displayMoments.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % displayMoments.length);
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [displayMoments.length]);

  const loadActiveMoments = async () => {
    try {
      let query = supabase
        .from('taste_feed_cultural_moments')
        .select('*')
        .eq('is_active', true)
        .gte('end_date', new Date().toISOString())
        .order('start_date', { ascending: true });

      if (momentId) {
        query = query.eq('id', momentId);
      }

      const { data, error } = await query;

      if (error) throw error;
      setMoments(data || []);
    } catch (error) {
      console.error('Error loading cultural moments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getDaysRemaining = (endDate: string) => {
    const end = new Date(endDate);
    const now = new Date();
    const diffTime = end.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  if (isLoading) {
    return (
      <div className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded-2xl h-64 ${className}`} />
    );
  }

  if (displayMoments.length === 0) {
    return null;
  }

  const moment = displayMoments[currentIndex];
  const daysRemaining = getDaysRemaining(moment.end_date);

  return (
    <div className={`relative overflow-hidden rounded-2xl shadow-lg ${className}`}>
      {/* Solid Background */}
      <div className={`relative ${moment.gradient} p-6 md:p-8 min-h-[200px]`}>
        {/* Pattern Overlay - More Subtle */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.6) 1px, transparent 0)',
            backgroundSize: '20px 20px'
          }} />
        </div>

        {/* Dark Overlay for Better Text Contrast */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Content */}
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3 md:gap-4">
              <span className="text-4xl md:text-6xl drop-shadow-lg">{moment.emoji}</span>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-1 drop-shadow-lg">
                  {moment.name}
                </h2>
                <p className="text-white text-sm md:text-base drop-shadow-md">
                  {moment.description}
                </p>
              </div>
            </div>

            {moment.is_brand_sponsored && (
              <div className="flex items-center gap-1 bg-white bg-opacity-20 px-3 py-1.5 rounded-full">
                <Star className="w-4 h-4 text-yellow-300" fill="currentColor" />
                <span className="text-white text-sm font-medium">Sponsored</span>
              </div>
            )}
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-white drop-shadow-md" />
                <span className="text-white text-sm font-medium drop-shadow-md">Posts</span>
              </div>
              <div className="text-2xl font-bold text-white drop-shadow-lg">{((moment.participant_count || 0) / 1000).toFixed(1)}k</div>
            </div>

            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-white drop-shadow-md" />
                <span className="text-white text-sm font-medium drop-shadow-md">Time Left</span>
              </div>
              <div className="text-2xl font-bold text-white drop-shadow-lg">{daysRemaining} days</div>
            </div>

            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-white drop-shadow-md" />
                <span className="text-white text-sm font-medium drop-shadow-md">Views</span>
              </div>
              <div className="text-2xl font-bold text-white drop-shadow-lg">{((moment.view_count || 0) / 1000).toFixed(1)}K</div>
            </div>

            {moment.has_contest && moment.prize_pool && (
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-5 h-5 text-white drop-shadow-md" />
                  <span className="text-white text-sm font-medium drop-shadow-md">Contest</span>
                </div>
                <div className="text-2xl font-bold text-white drop-shadow-lg">${((moment.prize_pool || 0) / 1000).toFixed(0)}K 🏆</div>
              </div>
            )}
          </div>

          {/* Sponsors */}
          {moment.is_brand_sponsored && moment.sponsor_brands && moment.sponsor_brands.length > 0 && (
            <div className="bg-white bg-opacity-20 rounded-xl p-4 mb-6">
              <p className="text-white text-sm font-medium mb-2">Presented by:</p>
              <div className="flex items-center gap-4 flex-wrap">
                {moment.sponsor_brands.map((sponsor: any, index: number) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="px-3 py-1 bg-white bg-opacity-30 rounded-full">
                      <span className="text-white font-semibold text-sm">{sponsor.brand_name}</span>
                    </div>
                    {sponsor.sponsorship_tier === 'platinum' && (
                      <Star className="w-4 h-4 text-yellow-300" fill="currentColor" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contest Info */}
          {moment.has_contest && (
            <div className="bg-yellow-500 bg-opacity-20 border-2 border-yellow-300 border-opacity-50 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-3">
                <Award className="w-6 h-6 text-yellow-300 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-bold mb-1">Contest Active!</h3>
                  <p className="text-white text-opacity-90 text-sm">
                    Submit your entry for a chance to win part of the ${moment.prize_pool?.toLocaleString()} prize pool!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => onExplore?.(moment.id)}
              className="px-8 py-3 bg-white text-gray-900 font-bold rounded-xl hover:bg-opacity-90 transition-all shadow-lg"
            >
              Explore {moment.name} →
            </button>

            {moments.length > 1 && (
              <div className="flex gap-2">
                {moments.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? 'w-8 bg-white'
                        : 'w-2 bg-white bg-opacity-40'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CulturalMomentBanner;
