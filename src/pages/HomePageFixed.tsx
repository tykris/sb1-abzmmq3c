// HomePage feedContent replacement - Copy lines 51-340 into HomePage.tsx

const feedContentFixed = [
  // Item 1 - Already correct
  {
    id: 'home_1',
    type: 'folder',
    title: 'Milan Fashion Week Capsule',
    description: '15 essential pieces for effortless street style from MFW 2025',
    creator: {
      id: 'creator_1',
      name: 'Sofia Milano',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      isVerified: true,
      tasteRank: 892
    },
    media: {
      type: 'carousel',
      thumbnailUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      itemCount: 15
    },
    engagement: {
      views: 45000,
      likes: 3247,
      comments: 289,
      clones: 892,
      saves: 1567,
      shares: 456
    },
    commerce: {
      productCount: 12,
      priceRange: { min: 89, max: 450 },
      hasAffiliate: true,
      revenue: 12000
    },
    metadata: {
      location: 'Milan, Italy',
      timestamp: '2h ago',
      isTrending: true,
      isFeatured: false,
      isSponsored: false,
      cloneType: 'outfit',
      cloneCount: 892,
      isCloneable: true
    }
  },
  // Item 2 - POV
  {
    id: 'home_2',
    type: 'pov',
    title: 'Tokyo Hidden Cafe Tour',
    description: 'Exploring 5 secret coffee spots locals love in Shibuya',
    creator: {
      id: 'creator_2',
      name: 'Yuki Tanaka',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
      isVerified: true,
      tasteRank: 856
    },
    media: {
      type: 'video',
      thumbnailUrl: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: 180
    },
    engagement: {
      views: 62000,
      likes: 4892,
      comments: 345,
      clones: 456,
      saves: 2234,
      shares: 678
    },
    commerce: {
      productCount: 8,
      priceRange: { min: 12, max: 45 },
      hasAffiliate: true,
      revenue: 3200
    },
    metadata: {
      location: 'Tokyo, Japan',
      timestamp: '5h ago',
      isTrending: true,
      isFeatured: true,
      isSponsored: false,
      cloneType: 'guide',
      cloneCount: 456,
      isCloneable: true
    }
  }
];
