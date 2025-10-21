import React, { useEffect, useState } from 'react';
import { Check, TrendingUp } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface TrendingCreator {
  id: string;
  creator_id: string;
  creator_name: string;
  creator_avatar: string;
  creator_verified: boolean;
  rank: number;
  taste_rank: number;
  follower_count: number;
  specialty: string;
  tier: 'emerging' | 'rising' | 'established' | 'legendary';
}

interface TrendingCreatorsSidebarProps {
  feedId: string;
  compact?: boolean;
}

const tierColors = {
  emerging: 'from-gray-500 to-gray-600',
  rising: 'from-blue-500 to-cyan-500',
  established: 'from-purple-500 to-pink-500',
  legendary: 'from-orange-500 to-red-500'
};

const tierLabels = {
  emerging: 'Emerging',
  rising: 'Rising Star',
  established: 'Established',
  legendary: 'Legendary'
};

const TrendingCreatorsSidebar: React.FC<TrendingCreatorsSidebarProps> = ({ feedId, compact = false }) => {
  const [creators, setCreators] = useState<TrendingCreator[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrendingCreators();
    const interval = setInterval(loadTrendingCreators, 60000);
    return () => clearInterval(interval);
  }, [feedId]);

  const loadTrendingCreators = async () => {
    try {
      const { data, error } = await supabase
        .from('taste_feed_creator_rankings')
        .select('*')
        .eq('feed_id', feedId)
        .order('rank', { ascending: true })
        .limit(3);

      if (error) throw error;

      if (data && data.length > 0) {
        setCreators(data);
      } else {
        const mockCreators: TrendingCreator[] = [
          {
            id: `mock_1_${feedId}`,
            creator_id: 'creator_1',
            creator_name: 'Sarah Chen',
            creator_avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
            creator_verified: true,
            rank: 1,
            taste_rank: 98,
            follower_count: 45200,
            specialty: 'Fashion & Lifestyle',
            tier: 'legendary'
          },
          {
            id: `mock_2_${feedId}`,
            creator_id: 'creator_2',
            creator_name: 'Marcus Johnson',
            creator_avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
            creator_verified: true,
            rank: 2,
            taste_rank: 94,
            follower_count: 32100,
            specialty: 'Street Culture',
            tier: 'established'
          },
          {
            id: `mock_3_${feedId}`,
            creator_id: 'creator_3',
            creator_name: 'Emma Rodriguez',
            creator_avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
            creator_verified: false,
            rank: 3,
            taste_rank: 89,
            follower_count: 18500,
            specialty: 'Sustainable Living',
            tier: 'rising'
          }
        ];
        setCreators(mockCreators);
      }
    } catch (error) {
      console.error('Error loading trending creators:', error);
      const mockCreators: TrendingCreator[] = [
        {
          id: `mock_1_${feedId}`,
          creator_id: 'creator_1',
          creator_name: 'Sarah Chen',
          creator_avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
          creator_verified: true,
          rank: 1,
          taste_rank: 98,
          follower_count: 45200,
          specialty: 'Fashion & Lifestyle',
          tier: 'legendary'
        },
        {
          id: `mock_2_${feedId}`,
          creator_id: 'creator_2',
          creator_name: 'Marcus Johnson',
          creator_avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
          creator_verified: true,
          rank: 2,
          taste_rank: 94,
          follower_count: 32100,
          specialty: 'Street Culture',
          tier: 'established'
        },
        {
          id: `mock_3_${feedId}`,
          creator_id: 'creator_3',
          creator_name: 'Emma Rodriguez',
          creator_avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
          creator_verified: false,
          rank: 3,
          taste_rank: 89,
          follower_count: 18500,
          specialty: 'Sustainable Living',
          tier: 'rising'
        }
      ];
      setCreators(mockCreators);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-2">
        {[1, 2, 3].map(i => (
          <div key={i} className={compact ? "h-12 bg-gray-200 dark:bg-gray-800 rounded-lg" : "h-16 bg-gray-200 dark:bg-gray-800 rounded-lg"} />
        ))}
      </div>
    );
  }

  if (creators.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      {creators.map((creator) => (
        <button
          key={creator.id}
          className={`w-full text-left ${compact ? 'p-2' : 'p-3'} bg-gray-50/50 dark:bg-gray-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors tesla-transition group`}
        >
          <div className="flex items-center gap-3">
            <div className="relative flex-shrink-0">
              <img
                src={creator.creator_avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(creator.creator_name)}`}
                alt={creator.creator_name}
                className={compact ? "w-10 h-10 rounded-full object-cover" : "w-12 h-12 rounded-full object-cover"}
              />
              <div className={`absolute -bottom-0.5 -right-0.5 ${compact ? 'w-5 h-5 text-[10px]' : 'w-6 h-6 text-xs'} bg-gradient-to-br ${tierColors[creator.tier]} rounded-full flex items-center justify-center text-white font-bold shadow-sm`}>
                #{creator.rank}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="font-semibold text-gray-900 dark:text-white truncate text-sm">
                  {creator.creator_name}
                </h3>
                {creator.creator_verified && (
                  <div className="flex-shrink-0 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-white" />
                  </div>
                )}
              </div>

              {!compact && creator.specialty && (
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
                  {creator.specialty}
                </p>
              )}

              <div className="flex items-center gap-2 mt-1">
                <span className="text-gray-500 dark:text-gray-400 text-xs">
                  {creator.follower_count > 1000 ? `${(creator.follower_count / 1000).toFixed(1)}k` : creator.follower_count} followers
                </span>
                {!compact && (
                  <span className={`px-2 py-0.5 bg-gradient-to-r ${tierColors[creator.tier]} text-white rounded-full text-xs font-medium`}>
                    {tierLabels[creator.tier]}
                  </span>
                )}
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default TrendingCreatorsSidebar;
