export const trackShoppingInteraction = (event: string, data?: any) => {
  console.log('Analytics:', event, data);
};

export const trackPurchase = (productId: string, amount: number) => {
  console.log('Purchase tracked:', productId, amount);
};

export const trackProductView = (productId: string) => {
  console.log('Product view:', productId);
};

export const analyticsService = {
  trackShoppingInteraction,
  trackPurchase,
  trackProductView,
  track: (event: string, data?: any) => {
    console.log('Analytics track:', event, data);
  }
};
