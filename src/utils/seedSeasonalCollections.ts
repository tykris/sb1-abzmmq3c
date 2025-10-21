import { supabase } from '../lib/supabase';

export const seedSeasonalCollections = async () => {
  console.log('Seeding seasonal collections...');

  const collections = [
    {
      name: 'Vacation Season',
      slug: 'vacation-season',
      description: 'Everything you need for the perfect getaway - from resort wear to travel essentials',
      theme_color: '#00CED1',
      icon: 'Plane',
      is_active: true,
      image_url: 'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg',
      start_date: '2025-01-01',
      end_date: '2025-12-31'
    },
    {
      name: 'Wedding Week',
      slug: 'wedding-week',
      description: 'Celebrate in style with elegant dresses, sharp suits, and thoughtful gifts',
      theme_color: '#FFB6C1',
      icon: 'Gift',
      is_active: true,
      image_url: 'https://images.pexels.com/photos/265722/pexels-photo-265722.jpeg',
      start_date: '2025-01-01',
      end_date: '2025-12-31'
    }
  ];

  const { data: insertedCollections, error: collectionsError } = await supabase
    .from('seasonal_collections')
    .upsert(collections, { onConflict: 'slug' })
    .select();

  if (collectionsError) {
    console.error('Error seeding collections:', collectionsError);
    return;
  }

  console.log('Collections seeded:', insertedCollections?.length);

  const vacationCollection = insertedCollections?.find(c => c.slug === 'vacation-season');
  const weddingCollection = insertedCollections?.find(c => c.slug === 'wedding-week');

  if (vacationCollection) {
    const vacationProducts = [
      {
        collection_id: vacationCollection.id,
        name: 'Luxury Travel Suitcase',
        description: 'Premium hardshell suitcase with 360° spinner wheels',
        price: 299.99,
        category: 'Luggage',
        image_url: 'https://images.pexels.com/photos/1058959/pexels-photo-1058959.jpeg',
        tags: ['luxury', 'travel', 'essential'],
        stock_quantity: 50
      },
      {
        collection_id: vacationCollection.id,
        name: 'Resort Maxi Dress',
        description: 'Flowy maxi dress perfect for beach dinners',
        price: 89.99,
        category: 'Resort Wear',
        image_url: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg',
        tags: ['casual', 'trendy', 'resort'],
        stock_quantity: 100
      },
      {
        collection_id: vacationCollection.id,
        name: 'Designer Sunglasses',
        description: 'UV-protected polarized sunglasses',
        price: 149.99,
        category: 'Accessories',
        image_url: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg',
        tags: ['luxury', 'trendy', 'essential'],
        stock_quantity: 75
      },
      {
        collection_id: vacationCollection.id,
        name: 'Beach Tote Bag',
        description: 'Spacious canvas tote for beach essentials',
        price: 45.99,
        category: 'Accessories',
        image_url: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
        tags: ['casual', 'essential'],
        stock_quantity: 120
      },
      {
        collection_id: vacationCollection.id,
        name: 'Travel Backpack',
        description: 'Anti-theft backpack with USB charging port',
        price: 79.99,
        category: 'Luggage',
        image_url: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg',
        tags: ['casual', 'essential', 'tech'],
        stock_quantity: 80
      },
      {
        collection_id: vacationCollection.id,
        name: 'Linen Shirt',
        description: 'Breathable linen shirt for tropical climates',
        price: 65.99,
        category: 'Resort Wear',
        image_url: 'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg',
        tags: ['casual', 'classic', 'resort'],
        stock_quantity: 90
      },
      {
        collection_id: vacationCollection.id,
        name: 'Swimsuit Cover-Up',
        description: 'Elegant kaftan-style cover-up',
        price: 55.99,
        category: 'Resort Wear',
        image_url: 'https://images.pexels.com/photos/1476048/pexels-photo-1476048.jpeg',
        tags: ['trendy', 'resort'],
        stock_quantity: 110
      },
      {
        collection_id: vacationCollection.id,
        name: 'Travel Organizer Set',
        description: 'Complete set of packing cubes and organizers',
        price: 34.99,
        category: 'Travel Gear',
        image_url: 'https://images.pexels.com/photos/2467506/pexels-photo-2467506.jpeg',
        tags: ['essential', 'practical'],
        stock_quantity: 150
      },
      {
        collection_id: vacationCollection.id,
        name: 'Portable Charger',
        description: '20,000mAh fast-charging power bank',
        price: 49.99,
        category: 'Tech',
        image_url: 'https://images.pexels.com/photos/163143/mobile-phone-charger-cable-163143.jpeg',
        tags: ['essential', 'tech'],
        stock_quantity: 200
      },
      {
        collection_id: vacationCollection.id,
        name: 'Sandals',
        description: 'Comfortable leather sandals for all-day wear',
        price: 69.99,
        category: 'Footwear',
        image_url: 'https://images.pexels.com/photos/267320/pexels-photo-267320.jpeg',
        tags: ['casual', 'classic'],
        stock_quantity: 100
      },
      {
        collection_id: vacationCollection.id,
        name: 'Wide-Brim Sun Hat',
        description: 'Stylish straw hat with UPF 50+ protection',
        price: 39.99,
        category: 'Accessories',
        image_url: 'https://images.pexels.com/photos/984619/pexels-photo-984619.jpeg',
        tags: ['trendy', 'essential'],
        stock_quantity: 85
      },
      {
        collection_id: vacationCollection.id,
        name: 'Waterproof Phone Case',
        description: 'Universal waterproof pouch for phones',
        price: 19.99,
        category: 'Tech',
        image_url: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg',
        tags: ['essential', 'practical'],
        stock_quantity: 250
      }
    ];

    const { error: vacationError } = await supabase
      .from('seasonal_products')
      .insert(vacationProducts);

    if (vacationError) {
      console.error('Error seeding vacation products:', vacationError);
    } else {
      console.log('Vacation products seeded:', vacationProducts.length);
    }
  }

  if (weddingCollection) {
    const weddingProducts = [
      {
        collection_id: weddingCollection.id,
        name: 'Elegant Evening Gown',
        description: 'Floor-length gown with intricate beading',
        price: 399.99,
        category: 'Dresses',
        image_url: 'https://images.pexels.com/photos/1721943/pexels-photo-1721943.jpeg',
        tags: ['luxury', 'classic', 'formal'],
        stock_quantity: 40
      },
      {
        collection_id: weddingCollection.id,
        name: 'Cocktail Dress',
        description: 'Chic midi dress perfect for wedding receptions',
        price: 159.99,
        category: 'Dresses',
        image_url: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg',
        tags: ['trendy', 'formal'],
        stock_quantity: 70
      },
      {
        collection_id: weddingCollection.id,
        name: 'Slim-Fit Suit',
        description: 'Modern cut suit in navy blue',
        price: 449.99,
        category: 'Suits',
        image_url: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg',
        tags: ['luxury', 'classic', 'formal'],
        stock_quantity: 50
      },
      {
        collection_id: weddingCollection.id,
        name: 'Designer Tie Set',
        description: 'Silk tie with matching pocket square',
        price: 79.99,
        category: 'Accessories',
        image_url: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg',
        tags: ['classic', 'formal'],
        stock_quantity: 100
      },
      {
        collection_id: weddingCollection.id,
        name: 'Clutch Purse',
        description: 'Elegant satin clutch with crystal detail',
        price: 89.99,
        category: 'Accessories',
        image_url: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
        tags: ['luxury', 'formal'],
        stock_quantity: 60
      },
      {
        collection_id: weddingCollection.id,
        name: 'Dress Shoes',
        description: 'Italian leather oxford shoes',
        price: 189.99,
        category: 'Footwear',
        image_url: 'https://images.pexels.com/photos/292999/pexels-photo-292999.jpeg',
        tags: ['luxury', 'classic', 'formal'],
        stock_quantity: 80
      },
      {
        collection_id: weddingCollection.id,
        name: 'Heels',
        description: 'Strappy heels with cushioned insoles',
        price: 129.99,
        category: 'Footwear',
        image_url: 'https://images.pexels.com/photos/336372/pexels-photo-336372.jpeg',
        tags: ['trendy', 'formal'],
        stock_quantity: 90
      },
      {
        collection_id: weddingCollection.id,
        name: 'Personalized Gift Box',
        description: 'Luxury gift box with custom engraving',
        price: 149.99,
        category: 'Gifts',
        image_url: 'https://images.pexels.com/photos/264869/pexels-photo-264869.jpeg',
        tags: ['luxury', 'personalized'],
        stock_quantity: 100
      },
      {
        collection_id: weddingCollection.id,
        name: 'Crystal Champagne Flutes',
        description: 'Hand-blown crystal flute set of 2',
        price: 99.99,
        category: 'Gifts',
        image_url: 'https://images.pexels.com/photos/1983046/pexels-photo-1983046.jpeg',
        tags: ['luxury', 'classic'],
        stock_quantity: 75
      },
      {
        collection_id: weddingCollection.id,
        name: 'Statement Necklace',
        description: 'Elegant pearl and diamond necklace',
        price: 299.99,
        category: 'Jewelry',
        image_url: 'https://images.pexels.com/photos/248077/pexels-photo-248077.jpeg',
        tags: ['luxury', 'classic'],
        stock_quantity: 45
      },
      {
        collection_id: weddingCollection.id,
        name: 'Wedding Guest Book',
        description: 'Leather-bound guest book with gold embossing',
        price: 59.99,
        category: 'Gifts',
        image_url: 'https://images.pexels.com/photos/256468/pexels-photo-256468.jpeg',
        tags: ['classic', 'personalized'],
        stock_quantity: 120
      },
      {
        collection_id: weddingCollection.id,
        name: 'Cufflinks Set',
        description: 'Sterling silver cufflinks in presentation box',
        price: 89.99,
        category: 'Accessories',
        image_url: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg',
        tags: ['luxury', 'classic'],
        stock_quantity: 85
      }
    ];

    const { error: weddingError } = await supabase
      .from('seasonal_products')
      .insert(weddingProducts);

    if (weddingError) {
      console.error('Error seeding wedding products:', weddingError);
    } else {
      console.log('Wedding products seeded:', weddingProducts.length);
    }
  }

  console.log('Seasonal collections seeding complete!');
};
