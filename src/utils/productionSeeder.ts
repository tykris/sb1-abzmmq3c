import { supabase } from '../lib/supabase';

interface SeedResult {
  success: boolean;
  message: string;
  counts?: {
    users: number;
    content: number;
    products: number;
    interactions: number;
  };
  error?: any;
}

export async function seedProductionDatabase(): Promise<SeedResult> {
  try {
    console.log('🌱 Starting production database seeding...');

    // Step 1: Seed users
    const users = await seedUsers();
    console.log(`✅ Created ${users.length} users`);

    // Step 2: Seed taste feed content
    const content = await seedTasteFeedContent(users);
    console.log(`✅ Created ${content.length} content items`);

    // Step 3: Seed products
    const products = await seedProducts(users);
    console.log(`✅ Created ${products.length} products`);

    // Step 4: Seed social interactions
    const interactions = await seedSocialInteractions(users, content);
    console.log(`✅ Created ${interactions} social interactions`);

    // Step 5: Seed taste feed categories
    await seedTasteFeedCategories();
    console.log(`✅ Initialized taste feed categories`);

    return {
      success: true,
      message: 'Database seeded successfully!',
      counts: {
        users: users.length,
        content: content.length,
        products: products.length,
        interactions,
      },
    };
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    return {
      success: false,
      message: 'Failed to seed database',
      error,
    };
  }
}

async function seedUsers() {
  const users = [
    {
      display_name: 'Zara Chen',
      email: 'zara@fineposey.com',
      avatar_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
      coins: 5000,
      culture_tokens: 1200,
    },
    {
      display_name: 'Marcus Johnson',
      email: 'marcus@fineposey.com',
      avatar_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
      coins: 3500,
      culture_tokens: 800,
    },
    {
      display_name: 'Aisha Patel',
      email: 'aisha@fineposey.com',
      avatar_url: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=200',
      coins: 4200,
      culture_tokens: 950,
    },
    {
      display_name: 'Luca Rossi',
      email: 'luca@fineposey.com',
      avatar_url: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
      coins: 2800,
      culture_tokens: 600,
    },
    {
      display_name: 'Yuki Tanaka',
      email: 'yuki@fineposey.com',
      avatar_url: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200',
      coins: 6000,
      culture_tokens: 1500,
    },
  ];

  const createdUsers = [];
  for (const user of users) {
    // Try to create auth user (may already exist)
    const { data: authData } = await supabase.auth.signUp({
      email: user.email,
      password: 'FinePOSEY2025!',
      options: {
        data: {
          display_name: user.display_name,
        },
      },
    });

    if (authData.user) {
      // Create or update user profile
      const { data, error } = await supabase
        .from('users')
        .upsert({
          id: authData.user.id,
          email: user.email,
          display_name: user.display_name,
          avatar_url: user.avatar_url,
          coins: user.coins,
          culture_tokens: user.culture_tokens,
          onboarding_completed: true,
        })
        .select()
        .single();

      if (!error && data) {
        createdUsers.push(data);
      }
    }
  }

  return createdUsers;
}

async function seedTasteFeedContent(users: any[]) {
  const categories = ['fashion', 'travel', 'home_decor', 'beauty', 'food', 'fitness', 'art', 'tech'];

  const contentTemplates = [
    {
      title: 'Summer Street Style Essentials',
      description: 'My go-to pieces for effortless urban style',
      type: 'highlight',
      media_type: 'video',
    },
    {
      title: 'Hidden Gems in Tokyo',
      description: 'Exploring lesser-known neighborhoods',
      type: 'pov',
      media_type: 'video',
    },
    {
      title: 'Minimalist Living Room Transform',
      description: 'How I achieved this clean aesthetic',
      type: 'folder',
      media_type: 'carousel',
    },
    {
      title: 'Natural Glam Makeup Tutorial',
      description: '5-minute everyday look',
      type: 'highlight',
      media_type: 'video',
    },
    {
      title: 'Mediterranean Feast Prep',
      description: 'Hosting tips and recipes',
      type: 'pov',
      media_type: 'video',
    },
  ];

  const videoUrls = [
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  ];

  const thumbnailUrls = [
    'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1319839/pexels-photo-1319839.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
  ];

  const contentItems = [];

  for (let i = 0; i < 50; i++) {
    const template = contentTemplates[i % contentTemplates.length];
    const user = users[i % users.length];
    const category = categories[i % categories.length];
    const videoUrl = videoUrls[i % videoUrls.length];
    const thumbnailUrl = thumbnailUrls[i % thumbnailUrls.length];

    const { data, error } = await supabase
      .from('taste_feed_content')
      .insert({
        primary_feed_id: category,
        content_type: template.type,
        title: `${template.title} ${i + 1}`,
        description: template.description,
        media_url: videoUrl,
        video_url: videoUrl,
        thumbnail_url: thumbnailUrl,
        media_type: template.media_type,
        creator_id: user.id,
        creator_name: user.display_name,
        creator_avatar: user.avatar_url,
        creator_verified: Math.random() > 0.5,
        likes_count: Math.floor(Math.random() * 10000) + 100,
        comments_count: Math.floor(Math.random() * 500) + 10,
        saves_count: Math.floor(Math.random() * 2000) + 50,
        shares_count: Math.floor(Math.random() * 1000) + 20,
        views_count: Math.floor(Math.random() * 50000) + 1000,
        taste_rank: Math.floor(Math.random() * 1000) + 1,
        ai_confidence_score: Math.random() * 0.3 + 0.7,
        duration: Math.floor(Math.random() * 120) + 15,
        is_shoppable: Math.random() > 0.3,
        is_trending: Math.random() > 0.7,
      })
      .select()
      .single();

    if (!error && data) {
      contentItems.push(data);
    }
  }

  return contentItems;
}

async function seedProducts(users: any[]) {
  const productTemplates = [
    {
      name: 'Minimalist Leather Tote',
      category: 'bags',
      price: 189.99,
      brand: 'Studio Minimal',
    },
    {
      name: 'Organic Cotton T-Shirt',
      category: 'clothing',
      price: 45.00,
      brand: 'EcoWear',
    },
    {
      name: 'Ceramic Dinner Plate Set',
      category: 'home',
      price: 120.00,
      brand: 'Artisan Home',
    },
    {
      name: 'Natural Glow Serum',
      category: 'beauty',
      price: 68.00,
      brand: 'Pure Botanics',
    },
    {
      name: 'Smart Fitness Band',
      category: 'tech',
      price: 149.99,
      brand: 'FitTech',
    },
  ];

  const imageUrls = [
    'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1350560/pexels-photo-1350560.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800',
  ];

  const products = [];

  for (let i = 0; i < 30; i++) {
    const template = productTemplates[i % productTemplates.length];
    const user = users[i % users.length];
    const imageUrl = imageUrls[i % imageUrls.length];

    const { data, error } = await supabase
      .from('products')
      .insert({
        name: `${template.name} ${i + 1}`,
        description: `Premium quality ${template.name.toLowerCase()} crafted with attention to detail`,
        price: template.price + (Math.random() * 50 - 25),
        category: template.category,
        brand_name: template.brand,
        image_url: imageUrl,
        vendor_id: user.id,
        stock_quantity: Math.floor(Math.random() * 100) + 10,
        is_active: true,
        rating: Math.random() * 2 + 3,
        review_count: Math.floor(Math.random() * 200) + 5,
      })
      .select()
      .single();

    if (!error && data) {
      products.push(data);
    }
  }

  return products;
}

async function seedSocialInteractions(users: any[], content: any[]) {
  let interactionCount = 0;

  // Create likes
  for (let i = 0; i < 100; i++) {
    const user = users[i % users.length];
    const item = content[Math.floor(Math.random() * content.length)];

    const { error } = await supabase
      .from('likes')
      .insert({
        user_id: user.id,
        content_id: item.id,
      })
      .select()
      .single();

    if (!error) interactionCount++;
  }

  // Create comments
  const commentTexts = [
    'This is amazing! Love the style',
    'Where can I get this?',
    'Absolutely stunning',
    'Great inspiration!',
    'Need this in my life',
  ];

  for (let i = 0; i < 50; i++) {
    const user = users[i % users.length];
    const item = content[Math.floor(Math.random() * content.length)];
    const text = commentTexts[i % commentTexts.length];

    const { error } = await supabase
      .from('comments')
      .insert({
        user_id: user.id,
        content_id: item.id,
        text,
      })
      .select()
      .single();

    if (!error) interactionCount++;
  }

  // Create follows
  for (let i = 0; i < users.length; i++) {
    for (let j = 0; j < users.length; j++) {
      if (i !== j && Math.random() > 0.5) {
        const { error } = await supabase
          .from('follows')
          .insert({
            follower_id: users[i].id,
            following_id: users[j].id,
          })
          .select()
          .single();

        if (!error) interactionCount++;
      }
    }
  }

  return interactionCount;
}

async function seedTasteFeedCategories() {
  const categories = [
    {
      id: 'fashion',
      name: 'Fashion',
      emoji: '👗',
      description: 'Style, trends, and outfit inspiration',
      primary_color: '#FF6B9D',
      gradient: 'from-pink-500 to-rose-600',
      display_order: 1,
    },
    {
      id: 'travel',
      name: 'Travel',
      emoji: '✈️',
      description: 'Destinations, adventures, and wanderlust',
      primary_color: '#4F46E5',
      gradient: 'from-blue-500 to-indigo-600',
      display_order: 2,
    },
    {
      id: 'home_decor',
      name: 'Home & Decor',
      emoji: '🏡',
      description: 'Interior design and living spaces',
      primary_color: '#10B981',
      gradient: 'from-green-500 to-emerald-600',
      display_order: 3,
    },
    {
      id: 'beauty',
      name: 'Beauty',
      emoji: '💄',
      description: 'Makeup, skincare, and beauty tips',
      primary_color: '#EC4899',
      gradient: 'from-pink-500 to-purple-600',
      display_order: 4,
    },
    {
      id: 'food',
      name: 'Food',
      emoji: '🍽️',
      description: 'Culinary delights and recipes',
      primary_color: '#F59E0B',
      gradient: 'from-orange-500 to-amber-600',
      display_order: 5,
    },
    {
      id: 'fitness',
      name: 'Fitness',
      emoji: '💪',
      description: 'Workouts, wellness, and healthy living',
      primary_color: '#EF4444',
      gradient: 'from-red-500 to-orange-600',
      display_order: 6,
    },
    {
      id: 'art',
      name: 'Art & Design',
      emoji: '🎨',
      description: 'Creative expression and visual arts',
      primary_color: '#8B5CF6',
      gradient: 'from-purple-500 to-violet-600',
      display_order: 7,
    },
    {
      id: 'tech',
      name: 'Tech',
      emoji: '⚡',
      description: 'Gadgets, innovation, and digital life',
      primary_color: '#06B6D4',
      gradient: 'from-cyan-500 to-blue-600',
      display_order: 8,
    },
  ];

  for (const category of categories) {
    await supabase
      .from('taste_feed_categories')
      .upsert(category, { onConflict: 'id' });
  }
}
