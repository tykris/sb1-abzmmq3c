import { supabase } from '../lib/supabase';

export const seedCulturalMoments = async () => {
  try {
    const now = new Date();

    const culturalMoments = [
      {
        id: 'vacation-season-2025',
        name: 'Vacation Season',
        description: 'Share your dream getaway looks and travel essentials',
        emoji: '🏝️',
        moment_type: 'seasonal',
        gradient: 'from-cyan-500 via-blue-500 to-purple-500',
        start_date: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        end_date: new Date(now.getTime() + 50 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true,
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
        contest_rules: 'Post your best vacation outfit with #VacationSeason to enter',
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
        gradient: 'from-pink-500 via-rose-500 to-orange-500',
        start_date: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        end_date: new Date(now.getTime() + 25 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true,
        is_brand_sponsored: false,
        sponsor_brands: [],
        has_contest: true,
        prize_pool: 3000,
        contest_rules: 'Show us your festival-ready look with #FestivalFits',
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
        start_date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        end_date: new Date(now.getTime() + 12 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true,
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

    for (const moment of culturalMoments) {
      const { data: existing } = await supabase
        .from('taste_feed_cultural_moments')
        .select('id')
        .eq('id', moment.id)
        .maybeSingle();

      if (existing) {
        await supabase
          .from('taste_feed_cultural_moments')
          .update(moment)
          .eq('id', moment.id);
        console.log(`Updated cultural moment: ${moment.name}`);
      } else {
        await supabase
          .from('taste_feed_cultural_moments')
          .insert(moment);
        console.log(`Created cultural moment: ${moment.name}`);
      }
    }

    console.log('✅ Cultural moments seeded successfully!');
    return { success: true, count: culturalMoments.length };
  } catch (error) {
    console.error('Error seeding cultural moments:', error);
    return { success: false, error };
  }
};
