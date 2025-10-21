import { useState, useEffect } from 'react';

export function useBrandStorefront(brandId: string) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, [brandId]);

  return {
    storefront: {
      id: brandId,
      name: 'Brand Storefront',
      description: 'Brand description',
      followers: 0,
      isFollowing: false
    },
    tasteFeed: [],
    collections: [],
    trendMapFootprint: {},
    communityEngagement: {},
    cloneDashboard: {},
    isLoading,
    followBrand: async () => true,
    cloneHighlight: async () => true,
    purchaseItem: async () => true,
    joinHangout: async () => true,
    startConversation: async () => true
  };
}
