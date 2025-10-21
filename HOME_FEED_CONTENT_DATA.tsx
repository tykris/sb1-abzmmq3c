// Home Feed Content - 7 Different Content Types
// Copy this array into HomePage.tsx feedContent state

const homeFeedContent: FeedContentItem[] = [
  // 1. FOLDER - Collection Content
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

  // 2. POV - Immersive Content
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
  },

  // 3. HIGHLIGHT - Story Content
  {
    id: 'home_3',
    type: 'highlight',
    title: 'Lagos Wedding Traditions',
    description: 'Beautiful moments from a Nigerian Yoruba wedding celebration',
    creator: {
      id: 'creator_3',
      name: 'Adunni Okafor',
      avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
      isVerified: true,
      tasteRank: 945
    },
    media: {
      type: 'carousel',
      thumbnailUrl: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
      itemCount: 12
    },
    engagement: {
      views: 89000,
      likes: 7156,
      comments: 578,
      clones: 234,
      saves: 3890,
      shares: 1234
    },
    commerce: {
      productCount: 18,
      priceRange: { min: 150, max: 850 },
      hasAffiliate: true,
      revenue: 15000
    },
    metadata: {
      location: 'Lagos, Nigeria',
      timestamp: '1d ago',
      isTrending: true,
      isFeatured: true,
      isSponsored: false,
      isCloneable: false
    }
  },

  // 4. SHOPPABLE - Commerce Content
  {
    id: 'home_4',
    type: 'shoppable',
    title: 'Minimalist Home Office Setup',
    description: 'Everything you need for a productive WFH space under $500',
    creator: {
      id: 'creator_4',
      name: 'Emma Chen',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
      isVerified: true,
      tasteRank: 824
    },
    media: {
      type: 'image',
      thumbnailUrl: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    engagement: {
      views: 34000,
      likes: 2456,
      comments: 167,
      clones: 678,
      saves: 1890,
      shares: 345
    },
    commerce: {
      productCount: 14,
      priceRange: { min: 25, max: 189 },
      hasAffiliate: true,
      revenue: 8900
    },
    metadata: {
      location: 'Los Angeles, CA',
      timestamp: '3h ago',
      isTrending: false,
      isFeatured: false,
      isSponsored: false,
      cloneType: 'product',
      cloneCount: 678,
      isCloneable: true
    }
  },

  // 5. CONVERSATION - Live Chat
  {
    id: 'home_5',
    type: 'conversation',
    title: 'Sustainable Fashion Discussion',
    description: 'Join us talking about ethical brands and thrift shopping tips',
    creator: {
      id: 'creator_5',
      name: 'Jordan Lee',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
      isVerified: true,
      tasteRank: 778
    },
    media: {
      type: 'image',
      thumbnailUrl: 'https://images.pexels.com/photos/3850512/pexels-photo-3850512.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    engagement: {
      views: 12000,
      likes: 892,
      comments: 234,
      clones: 0,
      saves: 456,
      shares: 123
    },
    metadata: {
      timestamp: '10m ago',
      isTrending: false,
      isFeatured: false,
      isSponsored: false,
      conversationActive: true,
      participantCount: 89,
      topics: ['Sustainability', 'Fashion', 'Thrifting'],
      isCloneable: false
    }
  },

  // 6. REVIEW - Product Review
  {
    id: 'home_6',
    type: 'review',
    title: 'Airbnb in Marrakech Review',
    description: 'Stayed at this stunning riad for a week - here\'s everything you need to know',
    creator: {
      id: 'creator_6',
      name: 'Maya Rodriguez',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      isVerified: true,
      tasteRank: 867
    },
    media: {
      type: 'carousel',
      thumbnailUrl: 'https://images.pexels.com/photos/1320686/pexels-photo-1320686.jpeg?auto=compress&cs=tinysrgb&w=800',
      itemCount: 8
    },
    engagement: {
      views: 23000,
      likes: 1892,
      comments: 145,
      clones: 234,
      saves: 1234,
      shares: 289
    },
    commerce: {
      productCount: 1,
      priceRange: { min: 120, max: 120 },
      hasAffiliate: true,
      revenue: 2400
    },
    metadata: {
      location: 'Marrakech, Morocco',
      timestamp: '2d ago',
      isTrending: false,
      isFeatured: true,
      isSponsored: false,
      cloneType: 'experience',
      cloneCount: 234,
      isCloneable: true
    }
  },

  // 7. CLONE - Remixed Content
  {
    id: 'home_7',
    type: 'clone',
    title: 'Sourdough Starter Guide',
    description: 'Cloned from @BreadMaster - my 30-day journey with tips',
    creator: {
      id: 'creator_7',
      name: 'Alex Kim',
      avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
      isVerified: false,
      tasteRank: 654
    },
    media: {
      type: 'video',
      thumbnailUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: 240
    },
    engagement: {
      views: 18000,
      likes: 1345,
      comments: 89,
      clones: 567,
      saves: 978,
      shares: 178
    },
    commerce: {
      productCount: 6,
      priceRange: { min: 15, max: 65 },
      hasAffiliate: true,
      revenue: 2800
    },
    metadata: {
      location: 'Seattle, WA',
      timestamp: '4d ago',
      isTrending: false,
      isFeatured: false,
      isSponsored: false,
      cloneType: 'guide',
      cloneCount: 567,
      isCloneable: true
    }
  }
];
