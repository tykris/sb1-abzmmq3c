import { supabase } from '../lib/supabase';

interface SeasonalModule {
  id: string;
  name: string;
  description: string;
  emoji: string;
  module_type: 'seasonal' | 'event' | 'brand_sponsored' | 'cultural_moment';
  start_date: string;
  end_date: string;
  is_active: boolean;
  gradient: string;
  sponsor_brand_id?: string;
  sponsor_tier?: 'presenting' | 'featured' | 'supporting';
  target_feeds: string[];
  content_tags: string[];
  view_count: number;
  engagement_rate: number;
  conversion_rate: number;
}

export const seedSeasonalModules = async () => {
  console.log('🌟 Seeding seasonal modules...');

  const now = new Date();
  const futureDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // 30 days from now

  const modules: SeasonalModule[] = [
    // Vacation Season Module
    {
      id: 'vacation_season_2024',
      name: 'Vacation Season',
      description: 'Pack your style for summer escapes',
      emoji: '🏖️',
      module_type: 'seasonal',
      start_date: now.toISOString(),
      end_date: new Date(now.getTime() + 12 * 24 * 60 * 60 * 1000).toISOString(), // 12 days
      is_active: true,
      gradient: 'from-cyan-500 via-blue-500 to-purple-500',
      sponsor_brand_id: null,
      sponsor_tier: null,
      target_feeds: ['travel', 'fashion', 'lifestyle'],
      content_tags: ['vacation', 'summer', 'beach', 'resort', 'travel', 'vacation-style'],
      view_count: 45200,
      engagement_rate: 8.7,
      conversion_rate: 3.2
    },

    // Wedding Week Module
    {
      id: 'wedding_week_2024',
      name: 'Wedding Week',
      description: 'Everything for your special day',
      emoji: '💍',
      module_type: 'event',
      start_date: now.toISOString(),
      end_date: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
      is_active: true,
      gradient: 'from-pink-500 via-rose-500 to-red-500',
      sponsor_brand_id: 'brand_wedding_co',
      sponsor_tier: 'presenting',
      target_feeds: ['events', 'fashion', 'home'],
      content_tags: ['wedding', 'bridal', 'groom', 'ceremony', 'venue', 'wedding-guest'],
      view_count: 89100,
      engagement_rate: 12.4,
      conversion_rate: 5.8
    },

    // Festival Season Module
    {
      id: 'festival_season_2024',
      name: 'Festival Season',
      description: 'Your guide to festival fashion & experiences',
      emoji: '🎪',
      module_type: 'seasonal',
      start_date: now.toISOString(),
      end_date: new Date(now.getTime() + 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 days
      is_active: true,
      gradient: 'from-yellow-500 via-orange-500 to-red-500',
      sponsor_brand_id: null,
      sponsor_tier: null,
      target_feeds: ['fashion', 'events', 'music'],
      content_tags: ['festival', 'music-festival', 'coachella', 'fashion', 'outdoor', 'bohemian'],
      view_count: 67800,
      engagement_rate: 10.2,
      conversion_rate: 4.1
    },

    // Back to School Module
    {
      id: 'back_to_school_2024',
      name: 'Back to School',
      description: 'Fresh looks for a new semester',
      emoji: '🎒',
      module_type: 'seasonal',
      start_date: now.toISOString(),
      end_date: new Date(now.getTime() + 20 * 24 * 60 * 60 * 1000).toISOString(), // 20 days
      is_active: true,
      gradient: 'from-blue-500 via-indigo-500 to-purple-500',
      sponsor_brand_id: 'brand_campus_style',
      sponsor_tier: 'featured',
      target_feeds: ['fashion', 'lifestyle', 'student'],
      content_tags: ['back-to-school', 'campus', 'student', 'university', 'college-style'],
      view_count: 52300,
      engagement_rate: 9.1,
      conversion_rate: 3.7
    },

    // Holiday Party Season
    {
      id: 'holiday_party_2024',
      name: 'Holiday Party Season',
      description: 'Sparkle through the celebrations',
      emoji: '✨',
      module_type: 'seasonal',
      start_date: now.toISOString(),
      end_date: new Date(now.getTime() + 25 * 24 * 60 * 60 * 1000).toISOString(), // 25 days
      is_active: true,
      gradient: 'from-green-500 via-emerald-500 to-teal-500',
      sponsor_brand_id: null,
      sponsor_tier: null,
      target_feeds: ['fashion', 'events', 'beauty'],
      content_tags: ['holiday', 'party', 'celebration', 'formal', 'festive', 'glam'],
      view_count: 73400,
      engagement_rate: 11.8,
      conversion_rate: 4.9
    },

    // Sustainable Fashion Week
    {
      id: 'sustainable_fashion_2024',
      name: 'Sustainable Fashion Week',
      description: 'Style with a conscience',
      emoji: '🌱',
      module_type: 'cultural_moment',
      start_date: now.toISOString(),
      end_date: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days
      is_active: true,
      gradient: 'from-green-600 via-lime-600 to-emerald-600',
      sponsor_brand_id: 'brand_eco_fashion',
      sponsor_tier: 'presenting',
      target_feeds: ['fashion', 'lifestyle', 'sustainability'],
      content_tags: ['sustainable', 'eco-friendly', 'ethical-fashion', 'green', 'conscious'],
      view_count: 41200,
      engagement_rate: 13.5,
      conversion_rate: 6.2
    }
  ];

  try {
    // Delete existing modules
    await supabase.from('taste_ai_seasonal_modules').delete().neq('id', '');

    // Insert new modules
    const { data, error } = await supabase
      .from('taste_ai_seasonal_modules')
      .insert(modules)
      .select();

    if (error) {
      console.error('❌ Error seeding seasonal modules:', error);
      throw error;
    }

    console.log(`✅ Successfully seeded ${data?.length} seasonal modules`);

    // Now seed some content associations
    await seedSeasonalContent();

    return data;
  } catch (error) {
    console.error('❌ Failed to seed seasonal modules:', error);
    throw error;
  }
};

const seedSeasonalContent = async () => {
  console.log('🎨 Seeding seasonal content associations...');

  // Get some existing content IDs (we'll associate random content with modules)
  const { data: existingContent } = await supabase
    .from('taste_feed_content')
    .select('id, feed_id')
    .limit(50);

  if (!existingContent || existingContent.length === 0) {
    console.log('⚠️ No existing content found to associate with modules');
    return;
  }

  const contentAssociations: any[] = [];

  // Associate content with vacation module
  const vacationContent = existingContent.filter(c => c.feed_id === 'travel').slice(0, 15);
  vacationContent.forEach((content, index) => {
    contentAssociations.push({
      module_id: 'vacation_season_2024',
      content_id: content.id,
      ranking_score: 100 - index * 2,
      is_featured: index < 3,
      featured_position: index < 3 ? index + 1 : null
    });
  });

  // Associate content with wedding module
  const weddingContent = existingContent.filter(c => c.feed_id === 'events').slice(0, 12);
  weddingContent.forEach((content, index) => {
    contentAssociations.push({
      module_id: 'wedding_week_2024',
      content_id: content.id,
      ranking_score: 100 - index * 2,
      is_featured: index < 3,
      featured_position: index < 3 ? index + 1 : null
    });
  });

  // Associate content with festival module
  const festivalContent = existingContent.filter(c => c.feed_id === 'fashion').slice(0, 10);
  festivalContent.forEach((content, index) => {
    contentAssociations.push({
      module_id: 'festival_season_2024',
      content_id: content.id,
      ranking_score: 100 - index * 2,
      is_featured: index < 3,
      featured_position: index < 3 ? index + 1 : null
    });
  });

  if (contentAssociations.length > 0) {
    const { error } = await supabase
      .from('taste_ai_seasonal_content')
      .insert(contentAssociations);

    if (error) {
      console.error('❌ Error seeding seasonal content associations:', error);
    } else {
      console.log(`✅ Successfully associated ${contentAssociations.length} content items with modules`);
    }
  }
};

export const trackModuleEngagement = async (
  moduleId: string,
  userId: string,
  eventType: 'impression' | 'click' | 'view' | 'share' | 'conversion',
  metadata?: Record<string, any>
) => {
  try {
    const { error } = await supabase
      .from('taste_ai_seasonal_engagement')
      .insert({
        module_id: moduleId,
        user_id: userId,
        event_type: eventType,
        metadata: metadata || {},
        timestamp: new Date().toISOString()
      });

    if (error) {
      console.error('❌ Error tracking module engagement:', error);
    }
  } catch (error) {
    console.error('❌ Failed to track module engagement:', error);
  }
};
