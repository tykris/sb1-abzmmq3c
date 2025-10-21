import { supabase } from '../lib/supabase';

// Comprehensive data seeding for a fully functional shopping mall platform

export const comprehensiveSeeder = {
  // Realistic vendor/brand data
  vendors: [
    {
      id: 'vendor-nike',
      name: 'Nike',
      email: 'vendor@nike.com',
      type: 'enterprise',
      verified: true,
      logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'
    },
    {
      id: 'vendor-zara',
      name: 'Zara',
      email: 'vendor@zara.com',
      type: 'large',
      verified: true,
      logo: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400'
    },
    {
      id: 'vendor-indie-co',
      name: 'Indie Fashion Co',
      email: 'vendor@indiefashion.com',
      type: 'small',
      verified: true,
      logo: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400'
    },
    {
      id: 'vendor-beauty-lab',
      name: 'Beauty Lab',
      email: 'vendor@beautylab.com',
      type: 'medium',
      verified: true,
      logo: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400'
    },
    {
      id: 'vendor-home-studio',
      name: 'Home Studio Designs',
      email: 'vendor@homestudio.com',
      type: 'small',
      verified: true,
      logo: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400'
    }
  ],

  // Sample creators/influencers
  creators: [
    {
      id: 'creator-sarah',
      name: 'Sarah Chen',
      email: 'sarah@example.com',
      username: '@sarahstyle',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
      followers: 125000,
      specialty: 'Fashion',
      verified: true
    },
    {
      id: 'creator-marcus',
      name: 'Marcus Johnson',
      email: 'marcus@example.com',
      username: '@marcusfits',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      followers: 89000,
      specialty: 'Streetwear',
      verified: true
    },
    {
      id: 'creator-priya',
      name: 'Priya Sharma',
      email: 'priya@example.com',
      username: '@priyabeauty',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
      followers: 203000,
      specialty: 'Beauty',
      verified: true
    },
    {
      id: 'creator-alex',
      name: 'Alex Rivera',
      email: 'alex@example.com',
      username: '@alexhome',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
      followers: 67000,
      specialty: 'Home Decor',
      verified: false
    }
  ],

  // Comprehensive product catalog
  products: [
    // Nike products
    {
      vendor_id: 'vendor-nike',
      name: 'Air Max 2024 Running Shoes',
      description: 'Premium running shoes with advanced cushioning technology',
      base_price: 159.99,
      category: 'Fashion',
      subcategory: 'Footwear',
      tags: ['running', 'athletic', 'comfort'],
      images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
      stock_quantity: 150,
      is_in_stock: true
    },
    {
      vendor_id: 'vendor-nike',
      name: 'Dri-FIT Training Top',
      description: 'Moisture-wicking athletic top for intense workouts',
      base_price: 45.99,
      category: 'Fashion',
      subcategory: 'Activewear',
      tags: ['athletic', 'training', 'breathable'],
      images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'],
      stock_quantity: 200,
      is_in_stock: true
    },

    // Zara products
    {
      vendor_id: 'vendor-zara',
      name: 'Tailored Blazer',
      description: 'Classic tailored blazer perfect for any occasion',
      base_price: 129.99,
      category: 'Fashion',
      subcategory: 'Outerwear',
      tags: ['formal', 'blazer', 'professional'],
      images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800'],
      stock_quantity: 75,
      is_in_stock: true
    },
    {
      vendor_id: 'vendor-zara',
      name: 'Wide Leg Trousers',
      description: 'Trendy wide-leg trousers in neutral tones',
      base_price: 69.99,
      category: 'Fashion',
      subcategory: 'Bottoms',
      tags: ['trendy', 'casual', 'comfortable'],
      images: ['https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800'],
      stock_quantity: 120,
      is_in_stock: true
    },
    {
      vendor_id: 'vendor-zara',
      name: 'Silk Scarf Collection',
      description: 'Luxury silk scarves with artistic patterns',
      base_price: 39.99,
      category: 'Fashion',
      subcategory: 'Accessories',
      tags: ['silk', 'luxury', 'accessories'],
      images: ['https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800'],
      stock_quantity: 90,
      is_in_stock: true
    },

    // Indie Fashion Co products
    {
      vendor_id: 'vendor-indie-co',
      name: 'Vintage Denim Jacket',
      description: 'Hand-distressed vintage-style denim jacket',
      base_price: 89.99,
      category: 'Fashion',
      subcategory: 'Outerwear',
      tags: ['vintage', 'denim', 'casual'],
      images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800'],
      stock_quantity: 45,
      is_in_stock: true
    },
    {
      vendor_id: 'vendor-indie-co',
      name: 'Boho Maxi Dress',
      description: 'Flowing bohemian maxi dress with floral print',
      base_price: 79.99,
      category: 'Fashion',
      subcategory: 'Dresses',
      tags: ['boho', 'floral', 'summer'],
      images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800'],
      stock_quantity: 60,
      is_in_stock: true
    },

    // Beauty Lab products
    {
      vendor_id: 'vendor-beauty-lab',
      name: 'Radiance Serum',
      description: 'Vitamin C serum for glowing skin',
      base_price: 34.99,
      category: 'Beauty',
      subcategory: 'Skincare',
      tags: ['serum', 'vitamin-c', 'glow'],
      images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800'],
      stock_quantity: 180,
      is_in_stock: true
    },
    {
      vendor_id: 'vendor-beauty-lab',
      name: 'Matte Lipstick Set',
      description: 'Set of 5 long-lasting matte lipsticks',
      base_price: 49.99,
      category: 'Beauty',
      subcategory: 'Makeup',
      tags: ['lipstick', 'matte', 'set'],
      images: ['https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800'],
      stock_quantity: 140,
      is_in_stock: true
    },
    {
      vendor_id: 'vendor-beauty-lab',
      name: 'Hydrating Face Mask',
      description: 'Deep hydration sheet mask with hyaluronic acid',
      base_price: 24.99,
      category: 'Beauty',
      subcategory: 'Skincare',
      tags: ['mask', 'hydration', 'skincare'],
      images: ['https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800'],
      stock_quantity: 250,
      is_in_stock: true
    },

    // Home Studio products
    {
      vendor_id: 'vendor-home-studio',
      name: 'Minimalist Wall Art Set',
      description: 'Set of 3 modern minimalist prints',
      base_price: 79.99,
      category: 'Home',
      subcategory: 'Decor',
      tags: ['art', 'minimalist', 'modern'],
      images: ['https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800'],
      stock_quantity: 55,
      is_in_stock: true
    },
    {
      vendor_id: 'vendor-home-studio',
      name: 'Ceramic Vase Collection',
      description: 'Handcrafted ceramic vases in neutral tones',
      base_price: 59.99,
      category: 'Home',
      subcategory: 'Decor',
      tags: ['ceramic', 'vase', 'handmade'],
      images: ['https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800'],
      stock_quantity: 70,
      is_in_stock: true
    },
    {
      vendor_id: 'vendor-home-studio',
      name: 'Cozy Throw Blanket',
      description: 'Ultra-soft throw blanket in multiple colors',
      base_price: 44.99,
      category: 'Home',
      subcategory: 'Textiles',
      tags: ['blanket', 'cozy', 'soft'],
      images: ['https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800'],
      stock_quantity: 100,
      is_in_stock: true
    }
  ],

  // Sample video content (POVs)
  videoContent: [
    {
      creator_id: 'creator-sarah',
      title: 'Spring Fashion Haul 2024',
      description: 'Check out my favorite spring pieces! Links to everything below 👇',
      category: 'Fashion',
      media_type: 'video',
      duration: 45,
      aspect_ratio: '9:16',
      tags: ['fashion', 'haul', 'spring', 'ootd'],
      product_tags: ['Tailored Blazer', 'Wide Leg Trousers', 'Silk Scarf Collection'],
      is_shoppable: true,
      views_count: 45000,
      likes_count: 3200,
      comments_count: 156,
      shares_count: 89
    },
    {
      creator_id: 'creator-marcus',
      title: 'Nike Air Max Review',
      description: 'Full review of the new Air Max 2024 after 2 weeks of testing',
      category: 'Fashion',
      media_type: 'video',
      duration: 38,
      aspect_ratio: '9:16',
      tags: ['sneakers', 'review', 'nike', 'athletic'],
      product_tags: ['Air Max 2024 Running Shoes'],
      is_shoppable: true,
      views_count: 67000,
      likes_count: 5100,
      comments_count: 234,
      shares_count: 145
    },
    {
      creator_id: 'creator-priya',
      title: 'My Morning Skincare Routine',
      description: 'Glowing skin starts with these products! ✨',
      category: 'Beauty',
      media_type: 'video',
      duration: 52,
      aspect_ratio: '9:16',
      tags: ['skincare', 'routine', 'beauty', 'glow'],
      product_tags: ['Radiance Serum', 'Hydrating Face Mask'],
      is_shoppable: true,
      views_count: 128000,
      likes_count: 9800,
      comments_count: 412,
      shares_count: 267
    },
    {
      creator_id: 'creator-alex',
      title: 'Living Room Makeover',
      description: 'Transforming my living room with these amazing pieces',
      category: 'Home',
      media_type: 'video',
      duration: 58,
      aspect_ratio: '9:16',
      tags: ['homedecor', 'makeover', 'interior', 'design'],
      product_tags: ['Minimalist Wall Art Set', 'Ceramic Vase Collection', 'Cozy Throw Blanket'],
      is_shoppable: true,
      views_count: 34000,
      likes_count: 2100,
      comments_count: 89,
      shares_count: 56
    },
    {
      creator_id: 'creator-sarah',
      title: 'Vintage Denim Styling Tips',
      description: '5 ways to style this amazing vintage denim jacket',
      category: 'Fashion',
      media_type: 'video',
      duration: 42,
      aspect_ratio: '9:16',
      tags: ['styling', 'denim', 'vintage', 'tips'],
      product_tags: ['Vintage Denim Jacket', 'Boho Maxi Dress'],
      is_shoppable: true,
      views_count: 52000,
      likes_count: 4100,
      comments_count: 178,
      shares_count: 112
    }
  ],

  async seedAll() {
    console.log('🌱 Starting comprehensive data seeding...');

    try {
      // 1. Seed Users (Vendors & Creators)
      console.log('👥 Seeding users...');
      const allUsers = [...this.vendors, ...this.creators];

      for (const user of allUsers) {
        const { error } = await supabase
          .from('users')
          .upsert({
            id: user.id,
            email: user.email,
            display_name: user.name,
            avatar_url: user.avatar || user.logo,
            bio: `${user.name} - ${user.specialty || user.type}`,
            verified: user.verified
          }, { onConflict: 'id' });

        if (error) console.error(`Error seeding user ${user.name}:`, error);
      }

      // 2. Seed Products
      console.log('📦 Seeding products...');
      for (const product of this.products) {
        const { error } = await supabase
          .from('products')
          .insert({
            vendor_id: product.vendor_id,
            name: product.name,
            description: product.description,
            base_price: product.base_price,
            category: product.category,
            subcategory: product.subcategory,
            tags: product.tags,
            images: product.images,
            stock_quantity: product.stock_quantity,
            is_in_stock: product.is_in_stock,
            is_featured: Math.random() > 0.7
          });

        if (error) console.error(`Error seeding product ${product.name}:`, error);
      }

      // 3. Seed Video Content
      console.log('🎥 Seeding video content...');
      for (const video of this.videoContent) {
        // First, get the product IDs for the tagged products
        const { data: products } = await supabase
          .from('products')
          .select('id, name')
          .in('name', video.product_tags);

        const { error } = await supabase
          .from('taste_feed_content')
          .insert({
            user_id: video.creator_id,
            creator_id: video.creator_id,
            primary_feed_id: video.category.toLowerCase(),
            content_type: 'pov',
            title: video.title,
            description: video.description,
            category: video.category,
            media_type: video.media_type,
            media_url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600', // Placeholder
            thumbnail_url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400',
            duration: video.duration,
            aspect_ratio: video.aspect_ratio,
            tags: video.tags,
            is_shoppable: video.is_shoppable,
            product_tags: products?.map(p => p.id) || [],
            views_count: video.views_count,
            likes_count: video.likes_count,
            comments_count: video.comments_count,
            shares_count: video.shares_count,
            privacy_level: 'public'
          });

        if (error) console.error(`Error seeding video ${video.title}:`, error);
      }

      // 4. Create sample shopping carts
      console.log('🛒 Creating sample shopping carts...');
      const sampleShopperIds = ['creator-sarah', 'creator-marcus', 'creator-priya'];

      for (const shopperId of sampleShopperIds) {
        // Get random products for this user's cart
        const { data: randomProducts } = await supabase
          .from('products')
          .select('id')
          .limit(3);

        if (randomProducts) {
          for (const product of randomProducts) {
            await supabase
              .from('cart_items')
              .insert({
                user_id: shopperId,
                product_id: product.id,
                quantity: Math.floor(Math.random() * 3) + 1
              });
          }
        }
      }

      console.log('✅ Data seeding completed successfully!');
      return { success: true };

    } catch (error) {
      console.error('❌ Error during seeding:', error);
      return { success: false, error };
    }
  },

  async clearAll() {
    console.log('🧹 Clearing all seeded data...');

    try {
      // Clear in reverse order of dependencies
      await supabase.from('cart_items').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      await supabase.from('taste_feed_content').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      await supabase.from('products').delete().neq('id', '00000000-0000-0000-0000-000000000000');

      console.log('✅ Data cleared successfully!');
      return { success: true };
    } catch (error) {
      console.error('❌ Error clearing data:', error);
      return { success: false, error };
    }
  }
};
