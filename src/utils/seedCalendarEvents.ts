import { supabase } from '../lib/supabase';

export interface CalendarEventSeed {
  title: string;
  description: string;
  event_type: 'personal' | 'social' | 'cultural' | 'travel' | 'wedding' | 'business' | 'content' | 'seasonal';
  start_date: string;
  end_date: string;
  is_all_day: boolean;
  timezone: string;
  location_name?: string;
  location_address?: string;
  venue_type?: 'indoor' | 'outdoor' | 'virtual' | 'hybrid';
  cultural_tags: string[];
  vibe?: string;
  dress_code?: string;
  estimated_budget?: number;
  currency: string;
  expected_attendance?: number;
  visibility: 'internal_only' | 'vendor_shared' | 'community_visible' | 'public_highlight';
  is_featured: boolean;
  status: 'idea' | 'planning' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  color_theme: string;
  created_by: string;
}

export const mockCalendarEvents: CalendarEventSeed[] = [
  {
    title: 'Milan Fashion Week After Party',
    description: 'Exclusive after-party celebrating the best of Milan Fashion Week SS2026. Network with designers, models, and fashion influencers.',
    event_type: 'cultural',
    start_date: new Date(2025, 10, 15, 21, 0).toISOString(),
    end_date: new Date(2025, 10, 16, 2, 0).toISOString(),
    is_all_day: false,
    timezone: 'Europe/Rome',
    location_name: 'Teatro alla Scala',
    location_address: 'Via Filodrammatici, 2, 20121 Milano MI, Italy',
    venue_type: 'indoor',
    cultural_tags: ['fashion', 'networking', 'luxury', 'european-culture'],
    vibe: 'elegant and exclusive',
    dress_code: 'Black Tie / Fashion Forward',
    estimated_budget: 5000,
    currency: 'USD',
    expected_attendance: 200,
    visibility: 'community_visible',
    is_featured: true,
    status: 'confirmed',
    color_theme: 'from-pink-500 to-rose-500',
    created_by: 'demo-user',
  },
  {
    title: 'Tokyo Street Style Photoshoot',
    description: 'Capture the vibrant street fashion of Harajuku and Shibuya. Collaborate with local creators for authentic Tokyo vibes.',
    event_type: 'content',
    start_date: new Date(2025, 11, 5, 10, 0).toISOString(),
    end_date: new Date(2025, 11, 5, 18, 0).toISOString(),
    is_all_day: false,
    timezone: 'Asia/Tokyo',
    location_name: 'Harajuku District',
    location_address: 'Harajuku, Shibuya City, Tokyo, Japan',
    venue_type: 'outdoor',
    cultural_tags: ['fashion', 'photography', 'japanese-culture', 'street-style'],
    vibe: 'colorful and energetic',
    dress_code: 'Experimental / Street Fashion',
    estimated_budget: 2000,
    currency: 'USD',
    expected_attendance: 15,
    visibility: 'vendor_shared',
    is_featured: true,
    status: 'planning',
    color_theme: 'from-green-500 to-teal-500',
    created_by: 'demo-user',
  },
  {
    title: 'Santorini Sunset Dinner',
    description: 'Intimate dinner overlooking the Aegean Sea at sunset. Perfect for content creation and cultural immersion.',
    event_type: 'travel',
    start_date: new Date(2025, 11, 20, 19, 0).toISOString(),
    end_date: new Date(2025, 11, 20, 23, 0).toISOString(),
    is_all_day: false,
    timezone: 'Europe/Athens',
    location_name: 'Katikies Hotel Santorini',
    location_address: 'Oia 847 02, Greece',
    venue_type: 'outdoor',
    cultural_tags: ['travel', 'dining', 'mediterranean', 'luxury'],
    vibe: 'romantic and serene',
    dress_code: 'Smart Casual / Elegant',
    estimated_budget: 1500,
    currency: 'USD',
    expected_attendance: 12,
    visibility: 'community_visible',
    is_featured: true,
    status: 'confirmed',
    color_theme: 'from-blue-500 to-cyan-500',
    created_by: 'demo-user',
  },
  {
    title: 'New Year\'s Eve Gala 2026',
    description: 'Ring in the new year with style! Black tie gala featuring live entertainment, champagne toast at midnight, and rooftop fireworks.',
    event_type: 'seasonal',
    start_date: new Date(2025, 11, 31, 20, 0).toISOString(),
    end_date: new Date(2026, 0, 1, 2, 0).toISOString(),
    is_all_day: false,
    timezone: 'America/New_York',
    location_name: 'The Plaza Hotel',
    location_address: 'Fifth Avenue at Central Park South, New York, NY 10019',
    venue_type: 'indoor',
    cultural_tags: ['celebration', 'luxury', 'networking', 'new-years'],
    vibe: 'glamorous and festive',
    dress_code: 'Black Tie',
    estimated_budget: 8000,
    currency: 'USD',
    expected_attendance: 300,
    visibility: 'public_highlight',
    is_featured: true,
    status: 'confirmed',
    color_theme: 'from-violet-500 to-fuchsia-500',
    created_by: 'demo-user',
  },
  {
    title: 'Coachella Weekend 1 VIP',
    description: 'VIP experience at Coachella Music Festival. Access to artist lounges, premium viewing areas, and exclusive after-parties.',
    event_type: 'cultural',
    start_date: new Date(2026, 3, 10, 12, 0).toISOString(),
    end_date: new Date(2026, 3, 12, 23, 59).toISOString(),
    is_all_day: true,
    timezone: 'America/Los_Angeles',
    location_name: 'Empire Polo Club',
    location_address: '81-800 Avenue 51, Indio, CA 92201',
    venue_type: 'outdoor',
    cultural_tags: ['music', 'festival', 'fashion', 'social'],
    vibe: 'bohemian and electric',
    dress_code: 'Festival Chic / Boho',
    estimated_budget: 6000,
    currency: 'USD',
    expected_attendance: 50,
    visibility: 'community_visible',
    is_featured: true,
    status: 'confirmed',
    color_theme: 'from-orange-500 to-yellow-500',
    created_by: 'demo-user',
  },
  {
    title: 'Dubai Art Week Opening',
    description: 'Attend the opening night of Dubai Art Week featuring contemporary Middle Eastern artists and international galleries.',
    event_type: 'cultural',
    start_date: new Date(2026, 2, 15, 18, 0).toISOString(),
    end_date: new Date(2026, 2, 15, 23, 0).toISOString(),
    is_all_day: false,
    timezone: 'Asia/Dubai',
    location_name: 'Alserkal Avenue',
    location_address: 'Al Quoz 1, Dubai, UAE',
    venue_type: 'indoor',
    cultural_tags: ['art', 'culture', 'middle-eastern', 'networking'],
    vibe: 'sophisticated and inspiring',
    dress_code: 'Cocktail Attire',
    estimated_budget: 3000,
    currency: 'USD',
    expected_attendance: 150,
    visibility: 'community_visible',
    is_featured: true,
    status: 'planning',
    color_theme: 'from-purple-500 to-indigo-500',
    created_by: 'demo-user',
  },
  {
    title: 'Brand Partnership Meeting - Nike',
    description: 'Quarterly partnership review with Nike athletics division. Discuss upcoming campaign collaborations and content strategy.',
    event_type: 'business',
    start_date: new Date(2025, 10, 22, 14, 0).toISOString(),
    end_date: new Date(2025, 10, 22, 16, 0).toISOString(),
    is_all_day: false,
    timezone: 'America/Los_Angeles',
    location_name: 'Nike WHQ',
    location_address: 'One Bowerman Drive, Beaverton, OR 97005',
    venue_type: 'indoor',
    cultural_tags: ['business', 'brand-partnership', 'sports'],
    vibe: 'professional and collaborative',
    dress_code: 'Business Casual',
    estimated_budget: 500,
    currency: 'USD',
    expected_attendance: 8,
    visibility: 'internal_only',
    is_featured: false,
    status: 'confirmed',
    color_theme: 'from-gray-600 to-gray-800',
    created_by: 'demo-user',
  },
  {
    title: 'Paris Baguette Brunch Collab',
    description: 'Content creation day at Paris Baguette cafe. Shoot autumn menu items for social media campaign.',
    event_type: 'content',
    start_date: new Date(2025, 10, 28, 9, 0).toISOString(),
    end_date: new Date(2025, 10, 28, 13, 0).toISOString(),
    is_all_day: false,
    timezone: 'America/New_York',
    location_name: 'Paris Baguette SoHo',
    location_address: '452 Broadway, New York, NY 10013',
    venue_type: 'indoor',
    cultural_tags: ['food', 'photography', 'brand-collab'],
    vibe: 'cozy and creative',
    dress_code: 'Casual / On-Brand',
    estimated_budget: 800,
    currency: 'USD',
    expected_attendance: 6,
    visibility: 'vendor_shared',
    is_featured: false,
    status: 'confirmed',
    color_theme: 'from-green-500 to-teal-500',
    created_by: 'demo-user',
  },
  {
    title: 'Thanksgiving Friendsgiving',
    description: 'Annual Friendsgiving celebration with the crew. Potluck style with signature cocktails and gratitude circle.',
    event_type: 'personal',
    start_date: new Date(2025, 10, 27, 16, 0).toISOString(),
    end_date: new Date(2025, 10, 27, 22, 0).toISOString(),
    is_all_day: false,
    timezone: 'America/New_York',
    location_name: 'Private Residence',
    location_address: 'Brooklyn, NY',
    venue_type: 'indoor',
    cultural_tags: ['thanksgiving', 'friends', 'home'],
    vibe: 'warm and intimate',
    dress_code: 'Comfortable Chic',
    estimated_budget: 400,
    currency: 'USD',
    expected_attendance: 20,
    visibility: 'internal_only',
    is_featured: false,
    status: 'planning',
    color_theme: 'from-pink-500 to-rose-500',
    created_by: 'demo-user',
  },
  {
    title: 'Marrakech Cultural Experience',
    description: 'Three-day immersion in Moroccan culture. Visit souks, traditional riads, and collaborate with local artisans.',
    event_type: 'travel',
    start_date: new Date(2026, 1, 10, 0, 0).toISOString(),
    end_date: new Date(2026, 1, 13, 23, 59).toISOString(),
    is_all_day: true,
    timezone: 'Africa/Casablanca',
    location_name: 'Medina of Marrakech',
    location_address: 'Marrakech, Morocco',
    venue_type: 'outdoor',
    cultural_tags: ['travel', 'culture', 'moroccan', 'artisan'],
    vibe: 'adventurous and cultural',
    dress_code: 'Modest / Culturally Respectful',
    estimated_budget: 4000,
    currency: 'USD',
    expected_attendance: 10,
    visibility: 'community_visible',
    is_featured: true,
    status: 'idea',
    color_theme: 'from-blue-500 to-cyan-500',
    created_by: 'demo-user',
  },
  {
    title: 'Holiday Market Pop-Up',
    description: 'Set up a holiday gift pop-up featuring curated items from brand partnerships. Perfect for community engagement.',
    event_type: 'seasonal',
    start_date: new Date(2025, 11, 15, 10, 0).toISOString(),
    end_date: new Date(2025, 11, 18, 20, 0).toISOString(),
    is_all_day: true,
    timezone: 'America/Los_Angeles',
    location_name: 'The Grove LA',
    location_address: '189 The Grove Dr, Los Angeles, CA 90036',
    venue_type: 'outdoor',
    cultural_tags: ['retail', 'holiday', 'community'],
    vibe: 'festive and welcoming',
    dress_code: 'Holiday Casual',
    estimated_budget: 2500,
    currency: 'USD',
    expected_attendance: 500,
    visibility: 'public_highlight',
    is_featured: false,
    status: 'planning',
    color_theme: 'from-violet-500 to-fuchsia-500',
    created_by: 'demo-user',
  },
  {
    title: 'Best Friend\'s Wedding',
    description: 'Emma\'s destination wedding in Napa Valley. Vineyard ceremony followed by reception under the stars.',
    event_type: 'wedding',
    start_date: new Date(2026, 5, 20, 16, 0).toISOString(),
    end_date: new Date(2026, 5, 20, 23, 59).toISOString(),
    is_all_day: false,
    timezone: 'America/Los_Angeles',
    location_name: 'Beringer Vineyards',
    location_address: '2000 Main St, St Helena, CA 94574',
    venue_type: 'outdoor',
    cultural_tags: ['wedding', 'celebration', 'wine-country'],
    vibe: 'romantic and joyful',
    dress_code: 'Formal / Garden Party',
    estimated_budget: 1200,
    currency: 'USD',
    expected_attendance: 150,
    visibility: 'internal_only',
    is_featured: true,
    status: 'confirmed',
    color_theme: 'from-pink-400 to-purple-400',
    created_by: 'demo-user',
  },
];

export async function seedCalendarEvents(): Promise<void> {
  try {
    console.log('🗓️ Starting calendar events seed...');

    // Check if events already exist
    const { data: existingEvents, error: checkError } = await supabase
      .from('calendar_events')
      .select('id')
      .limit(1);

    if (checkError) {
      console.error('Error checking existing events:', checkError);
      throw checkError;
    }

    if (existingEvents && existingEvents.length > 0) {
      console.log('⚠️ Calendar events already exist. Skipping seed.');
      return;
    }

    // Insert events
    const { data: insertedEvents, error: insertError } = await supabase
      .from('calendar_events')
      .insert(mockCalendarEvents)
      .select();

    if (insertError) {
      console.error('Error inserting events:', insertError);
      throw insertError;
    }

    console.log(`✅ Successfully seeded ${insertedEvents?.length || 0} calendar events!`);

    // Log event summary
    const eventsByType = mockCalendarEvents.reduce((acc, event) => {
      acc[event.event_type] = (acc[event.event_type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    console.log('\n📊 Events by type:');
    Object.entries(eventsByType).forEach(([type, count]) => {
      console.log(`   ${type}: ${count}`);
    });

    console.log('\n🎉 Calendar is ready with mock events!');
  } catch (error) {
    console.error('❌ Failed to seed calendar events:', error);
    throw error;
  }
}
