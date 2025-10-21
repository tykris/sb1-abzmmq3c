import { supabase } from '../lib/supabase';

const feedCategories = [
  'fashion', 'travel', 'food', 'beauty', 'home', 'art', 'fitness', 'tech', 'lifestyle'
];

const contentTitles = {
  fashion: [
    'Minimalist Summer Essentials', 'Vintage Denim Finds', 'Cozy Fall Layers', 'Statement Accessories',
    'Sustainable Fashion Picks', 'Street Style Inspiration', 'Power Dressing Guide', 'Weekend Casual Looks',
    'Elevated Basics Collection', 'Bold Color Blocking', 'Monochrome Elegance', 'Boho Chic Vibes',
    'Urban Streetwear Edit', 'Classic Trench Styling', 'Leather Everything', 'Oversized Comfort',
    '90s Revival Looks', 'Effortless Elegance', 'Workwear Essentials', 'Date Night Outfits'
  ],
  travel: [
    'Hidden Gems in Marrakech', 'Tokyo Food Adventure', 'Paris Morning Routine', 'Bali Sunset Spots',
    'Iceland Road Trip', 'NYC Coffee Culture', 'Santorini Architecture', 'London Street Markets',
    'Swiss Alps Hiking', 'Amsterdam Canal Views', 'Barcelona Tapas Tour', 'Kyoto Temple Walk',
    'LA Beach Life', 'Rome Historic Sites', 'Singapore Night Markets', 'Dubai Luxury Life',
    'New Zealand Nature', 'Morocco Desert Camp', 'Portugal Coast Drive', 'Thailand Island Hopping'
  ],
  food: [
    'Perfect Pasta Carbonara', 'Homemade Sourdough', 'Breakfast Bowl Ideas', 'Smoothie Recipes',
    'Vegan Comfort Food', 'Meal Prep Sunday', 'Date Night Dinner', 'Asian Fusion Cuisine',
    'Healthy Snack Ideas', 'Coffee Art Basics', 'Weekend Brunch Spread', 'Mediterranean Diet',
    'Quick Weeknight Meals', 'Dessert Decoration', 'Farm to Table Cooking', 'Global Street Food',
    'Plant-Based Protein', 'Artisan Bread Making', 'Cocktail Mixing Guide', 'Seasonal Produce'
  ],
  beauty: [
    'Dewy Summer Glow', 'Natural Makeup Tutorial', 'Skincare Routine', 'Bold Lip Looks',
    'No-Makeup Makeup', 'Glass Skin Secrets', 'Vintage Beauty Vibes', 'Quick Morning Routine',
    'Evening Glam Look', 'Minimalist Beauty', 'K-Beauty Essentials', 'French Girl Beauty',
    'Clean Beauty Products', 'Anti-Aging Tips', 'Curly Hair Care', 'Nail Art Inspiration',
    'Sustainable Beauty', 'Makeup Organization', 'Self-Care Sunday', 'Spa Day At Home'
  ],
  home: [
    'Minimalist Living Room', 'Cozy Reading Nook', 'Plant Paradise Setup', 'Kitchen Organization',
    'Bedroom Makeover', 'Home Office Design', 'Scandinavian Style', 'Vintage Decor Finds',
    'Small Space Solutions', 'Gallery Wall Ideas', 'Lighting Design Tips', 'Bathroom Refresh',
    'Outdoor Living Space', 'Sustainable Home', 'Color Palette Inspo', 'Storage Hacks',
    'Bohemian Bedroom', 'Modern Farmhouse', 'Apartment Tour', 'DIY Home Projects'
  ],
  art: [
    'Abstract Painting Process', 'Urban Photography', 'Portrait Series', 'Digital Art Creation',
    'Sculpture Exhibition', 'Street Art Finds', 'Watercolor Landscapes', 'Mixed Media Art',
    'Gallery Opening', 'Art Studio Tour', 'Creative Process', 'Installation Art',
    'Contemporary Ceramics', 'Fashion Illustration', 'Fine Art Photography', 'Printmaking Workshop',
    'Artist Interview', 'Creative Inspiration', 'Art Collection Tour', 'Experimental Techniques'
  ],
  fitness: [
    'Morning Yoga Flow', 'HIIT Workout Routine', 'Running Tips', 'Strength Training Basics',
    'Pilates Core Work', 'Outdoor Training', 'Flexibility Exercises', 'Home Gym Setup',
    'Marathon Prep', 'Mindful Movement', 'CrossFit Basics', 'Dance Cardio',
    'Recovery Routine', 'Nutrition For Athletes', 'Workout Gear Essentials', 'Group Fitness Fun',
    'Swimming Technique', 'Cycling Adventure', 'Boxing Training', 'Wellness Journey'
  ],
  tech: [
    'Productivity Apps Review', 'Smart Home Setup', 'Photography Gear', 'Coding Setup Tour',
    'Best Headphones 2025', 'Gaming PC Build', 'Mobile Photography', 'Tech Unboxing',
    'Workspace Organization', 'App Development Tips', 'Camera Settings Guide', 'AI Tools Review',
    'Laptop Recommendations', 'Digital Nomad Setup', 'Video Editing Tips', 'Podcast Equipment',
    'Smart Watch Features', 'Tech Gift Ideas', 'Cable Management', 'Gadget Collection'
  ],
  lifestyle: [
    'Morning Routine 2025', 'Sustainable Living Tips', 'Self-Care Rituals', 'Productivity Hacks',
    'Mindfulness Practice', 'Book Recommendations', 'Journaling Ideas', 'Habit Building',
    'Work-Life Balance', 'Minimalism Journey', 'Digital Detox', 'Goal Setting Guide',
    'Monthly Reset Routine', 'Weekend Activities', 'Personal Growth', 'Time Management',
    'Gratitude Practice', 'Creative Hobbies', 'Learning New Skills', 'Life Organization'
  ]
};

const descriptions = {
  fashion: 'Curated style inspiration for your wardrobe',
  travel: 'Explore the world one destination at a time',
  food: 'Delicious recipes and food adventures',
  beauty: 'Beauty tips, tutorials, and product reviews',
  home: 'Home decor ideas and interior design inspiration',
  art: 'Creative works and artistic expression',
  fitness: 'Workout routines and wellness tips',
  tech: 'Latest tech reviews and digital lifestyle',
  lifestyle: 'Daily inspiration for better living'
};

const creatorNames = [
  'Emma Rodriguez', 'Liam Chen', 'Sophia Kim', 'Noah Anderson', 'Olivia Martinez',
  'James Wilson', 'Ava Thompson', 'Oliver Taylor', 'Isabella Brown', 'William Davis',
  'Mia Garcia', 'Benjamin Lee', 'Charlotte White', 'Lucas Harris', 'Amelia Clark',
  'Henry Lewis', 'Emily Walker', 'Alexander Hall', 'Abigail Allen', 'Daniel Young'
];

const locations = [
  'New York, NY', 'Los Angeles, CA', 'London, UK', 'Paris, France', 'Tokyo, Japan',
  'Seoul, South Korea', 'Barcelona, Spain', 'Amsterdam, Netherlands', 'Sydney, Australia',
  'Dubai, UAE', 'Singapore', 'Copenhagen, Denmark', 'Berlin, Germany', 'Milan, Italy',
  'Stockholm, Sweden', 'Toronto, Canada', 'Melbourne, Australia', 'Mexico City, Mexico',
  'Bangkok, Thailand', 'Istanbul, Turkey'
];

// Sample video URLs (free stock videos)
const videoUrls = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4'
];

const thumbnailUrls = [
  'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1545998/pexels-photo-1545998.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2385477/pexels-photo-2385477.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1027899/pexels-photo-1027899.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1813466/pexels-photo-1813466.jpeg?auto=compress&cs=tinysrgb&w=800'
];

function generateContent(index: number) {
  const feedId = feedCategories[index % feedCategories.length];
  const titles = contentTitles[feedId as keyof typeof contentTitles];
  const title = titles[Math.floor(Math.random() * titles.length)];
  const creator = creatorNames[Math.floor(Math.random() * creatorNames.length)];
  const location = locations[Math.floor(Math.random() * locations.length)];
  const videoUrl = videoUrls[Math.floor(Math.random() * videoUrls.length)];
  const thumbnailUrl = thumbnailUrls[Math.floor(Math.random() * thumbnailUrls.length)];

  return {
    primary_feed_id: feedId,
    secondary_feed_ids: [feedCategories[Math.floor(Math.random() * feedCategories.length)]],
    content_type: Math.random() > 0.3 ? 'pov' : 'highlight',
    title: title,
    description: descriptions[feedId as keyof typeof descriptions],
    media_url: videoUrl, // Video URL for playback
    thumbnail_url: thumbnailUrl, // Separate thumbnail
    video_url: videoUrl, // Explicit video URL field
    media_type: 'video', // FinePOSEY is video-only
    duration: Math.floor(Math.random() * 60) + 15, // 15-75 seconds
    creator_id: `creator-${Math.floor(Math.random() * 20)}`,
    creator_name: creator,
    creator_avatar: `https://i.pravatar.cc/150?u=${creator}`,
    creator_verified: Math.random() > 0.7,
    taste_rank: Math.floor(Math.random() * 100) + 1,
    location: location,
    views: Math.floor(Math.random() * 50000) + 100,
    likes: Math.floor(Math.random() * 5000) + 10,
    comments: Math.floor(Math.random() * 500) + 5,
    clones: Math.floor(Math.random() * 200) + 1,
    saves: Math.floor(Math.random() * 1000) + 5,
    shares: Math.floor(Math.random() * 300) + 2,
    product_count: Math.floor(Math.random() * 10) + 1,
    price_range: ['$', '$$', '$$$', '$$$$'][Math.floor(Math.random() * 4)],
    has_affiliate: Math.random() > 0.5,
    ai_confidence_score: (Math.random() * 0.3 + 0.7).toFixed(2),
    ai_suggested_feeds: [feedCategories[Math.floor(Math.random() * feedCategories.length)]],
    manual_override: false,
    is_trending: Math.random() > 0.8,
    is_featured: Math.random() > 0.9,
    created_at: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  };
}

export async function seedTasteFeedContent(count: number = 1000) {
  console.log(`Starting taste feed content seeding (${count} items)...`);

  const batchSize = 50;
  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < count; i += batchSize) {
    const batch = [];
    for (let j = 0; j < batchSize && (i + j) < count; j++) {
      batch.push(generateContent(i + j));
    }

    const { error } = await supabase
      .from('taste_feed_content')
      .insert(batch);

    if (error) {
      console.error(`Error seeding batch ${i}-${i + batchSize}:`, error.message);
      errorCount += batch.length;
    } else {
      successCount += batch.length;
      console.log(`✓ Seeded batch ${i}-${Math.min(i + batchSize, count)} (${successCount}/${count})`);
    }
  }

  console.log(`\nTaste feed content seeding complete!`);
  console.log(`✓ Success: ${successCount} items`);
  console.log(`✗ Errors: ${errorCount} items`);

  return successCount;
}
