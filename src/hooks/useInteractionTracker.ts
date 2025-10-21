import { useCallback, useRef, useEffect } from 'react';
import { UserInteraction, InteractionType, InteractionMetadata, InteractionContext, TasteSignal } from '../types/interactions';
import { useAppContext } from '../context/AppContext';

interface AnalyticsEvent {
  eventType: 'impression' | 'hotspot_view' | 'clone_attempt' | 'conversion' | 'licensing_revenue';
  contentId: string;
  userId: string;
  timestamp: Date;
  metadata: any;
  revenueImpact?: number;
}

interface UseInteractionTrackerOptions {
  enableBatching?: boolean;
  batchSize?: number;
  batchTimeout?: number;
}

export const useInteractionTracker = (options: UseInteractionTrackerOptions = {}) => {
  const { state } = useAppContext();
  const { enableBatching = true, batchSize = 10, batchTimeout = 5000 } = options;
  
  const interactionQueue = useRef<UserInteraction[]>([]);
  const batchTimer = useRef<NodeJS.Timeout | null>(null);
  const sessionId = useRef<string>(generateSessionId());
  const analyticsQueue = useRef<AnalyticsEvent[]>([]);

  const generateInteractionId = () => `interaction_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  const getDeviceType = (): 'mobile' | 'tablet' | 'desktop' => {
    const width = window.innerWidth;
    if (width < 768) return 'mobile';
    if (width < 1024) return 'tablet';
    return 'desktop';
  };

  const getTimeOfDay = (): 'morning' | 'afternoon' | 'evening' | 'night' => {
    const hour = new Date().getHours();
    if (hour < 6) return 'night';
    if (hour < 12) return 'morning';
    if (hour < 18) return 'afternoon';
    if (hour < 22) return 'evening';
    return 'night';
  };

  const processInteractionBatch = useCallback(async (interactions: UserInteraction[]) => {
    if (interactions.length === 0) return;

    try {
      // Generate taste signals from interactions
      const tasteSignals = generateTasteSignals(interactions);
      
      // Update user's taste profile based on signals
      updateTasteProfile(tasteSignals);
      
      // Process analytics events
      const analyticsEvents = generateAnalyticsEvents(interactions);
      await processAnalyticsEvents(analyticsEvents);
      
      // Store interactions for analytics
      await storeInteractions(interactions);
      
      console.log(`Processed ${interactions.length} interactions, generated ${tasteSignals.length} taste signals, ${analyticsEvents.length} analytics events`);
    } catch (error) {
      console.error('Failed to process interaction batch:', error);
    }
  }, []);

  const flushBatch = useCallback(() => {
    if (interactionQueue.current.length > 0) {
      processInteractionBatch([...interactionQueue.current]);
      interactionQueue.current = [];
    }
    
    if (batchTimer.current) {
      clearTimeout(batchTimer.current);
      batchTimer.current = null;
    }
  }, [processInteractionBatch]);

  const trackInteraction = useCallback((
    contentId: string,
    contentType: UserInteraction['contentType'],
    interactionType: InteractionType,
    metadata?: InteractionMetadata,
    source?: InteractionContext['source']
  ) => {
    if (!state.user) return;

    const interaction: UserInteraction = {
      id: generateInteractionId(),
      userId: state.user.id,
      contentId,
      contentType,
      interactionType,
      timestamp: new Date(),
      metadata: {
        ...metadata,
        timeOfDay: getTimeOfDay(),
        viewportSize: {
          width: window.innerWidth,
          height: window.innerHeight
        },
        scrollPosition: window.scrollY,
        timeOnPage: Date.now() - (window as any).pageLoadTime || 0
      },
      context: {
        sessionId: sessionId.current,
        deviceType: getDeviceType(),
        source: source || 'feed',
        previousInteractions: interactionQueue.current.slice(-3).map(i => i.id)
      }
    };

    if (enableBatching) {
      interactionQueue.current.push(interaction);
      
      // Process batch if it reaches the size limit
      if (interactionQueue.current.length >= batchSize) {
        flushBatch();
      } else {
        // Set timer for batch processing
        if (batchTimer.current) {
          clearTimeout(batchTimer.current);
        }
        batchTimer.current = setTimeout(flushBatch, batchTimeout);
      }
    } else {
      processInteractionBatch([interaction]);
    }
  }, [state.user, enableBatching, batchSize, batchTimeout, flushBatch]);

  // Specific tracking methods for common interactions
  const trackView = useCallback((contentId: string, contentType: UserInteraction['contentType'], duration?: number, source?: InteractionContext['source']) => {
    trackInteraction(contentId, contentType, 'view', { duration }, source);
  }, [trackInteraction]);

  const trackLike = useCallback((contentId: string, contentType: UserInteraction['contentType'], metadata?: InteractionMetadata) => {
    trackInteraction(contentId, contentType, 'like', metadata);
  }, [trackInteraction]);

  const trackSave = useCallback((contentId: string, contentType: UserInteraction['contentType'], metadata?: InteractionMetadata) => {
    trackInteraction(contentId, contentType, 'save', metadata);
  }, [trackInteraction]);

  const trackShare = useCallback((contentId: string, contentType: UserInteraction['contentType'], destination: string) => {
    trackInteraction(contentId, contentType, 'share', { shareDestination: destination });
  }, [trackInteraction]);

  const trackPurchase = useCallback((contentId: string, price: number, metadata?: InteractionMetadata) => {
    trackInteraction(contentId, 'product', 'purchase', { ...metadata, price });
  }, [trackInteraction]);

  const trackSearch = useCallback((query: string, results: number) => {
    trackInteraction('search', 'folder', 'search', { searchQuery: query, filterCriteria: { resultCount: results } });
  }, [trackInteraction]);

  const trackMoodSelection = useCallback((mood: string, contentId?: string) => {
    trackInteraction(contentId || 'mood_selection', 'folder', 'mood_select', { mood });
  }, [trackInteraction]);

  const trackRating = useCallback((contentId: string, contentType: UserInteraction['contentType'], rating: number) => {
    trackInteraction(contentId, contentType, 'rate', { rating });
  }, [trackInteraction]);

  // Enhanced tracking methods for commerce
  const trackImpression = useCallback((contentId: string, contentType: UserInteraction['contentType'], impressionId: string) => {
    trackInteraction(contentId, contentType, 'impression', { impressionId });
  }, [trackInteraction]);

  const trackHotspotView = useCallback((contentId: string, position: { x: number; y: number }, productSKU: string) => {
    trackInteraction(contentId, 'product', 'hotspot_view', { 
      hotspotPosition: position,
      productSKU,
      systemComponent: 'wardrobe_ai_service'
    });
    
    // Track for Creator Earnings Dashboard
    const analyticsEvent: AnalyticsEvent = {
      eventType: 'hotspot_view',
      contentId,
      userId: state.user?.id || '',
      timestamp: new Date(),
      metadata: { position, productSKU }
    };
    analyticsQueue.current.push(analyticsEvent);
  }, [trackInteraction]);

  const trackCloneAttempt = useCallback((contentId: string, productSKU: string, metadata?: InteractionMetadata) => {
    trackInteraction(contentId, 'product', 'clone_attempt', { 
      ...metadata,
      productSKU,
      systemComponent: 'clone_commerce_engine'
    });
    
    // Track for TasteRank™ algorithm
    const analyticsEvent: AnalyticsEvent = {
      eventType: 'clone_attempt',
      contentId,
      userId: state.user?.id || '',
      timestamp: new Date(),
      metadata: { productSKU, ...metadata }
    };
    analyticsQueue.current.push(analyticsEvent);
    
    // Enhanced tracking for manual tags
    if (metadata?.tagType === 'manual') {
      console.log('Manual tag clone attempt tracked:', {
        provenance: metadata.provenance,
        receiptRef: metadata.receiptRef,
        feedsIntoAITraining: true
      });
    }
  }, [trackInteraction]);

  const trackWalletTransaction = useCallback((transactionId: string, amount: number, currency: string, type: 'purchase' | 'payout' | 'transfer') => {
    trackInteraction(transactionId, 'folder', 'wallet_transaction', {
      totalPaid: amount,
      currency,
      transactionType: type,
      systemComponent: 'fineposey_wallet'
    });
    
    // Track revenue for Creator Earnings Dashboard
    if (type === 'purchase') {
      const analyticsEvent: AnalyticsEvent = {
        eventType: 'conversion',
        contentId: transactionId,
        userId: state.user?.id || '',
        timestamp: new Date(),
        metadata: { amount, currency, type },
        revenueImpact: currency === 'USD' ? amount : amount * 0.1 // Convert tokens to USD
      };
      analyticsQueue.current.push(analyticsEvent);
    }
  }, [trackInteraction]);
  
  // New analytics tracking methods
  const trackLicensingRevenue = useCallback((licenseId: string, amount: number, creators: string[]) => {
    const analyticsEvent: AnalyticsEvent = {
      eventType: 'licensing_revenue',
      contentId: licenseId,
      userId: state.user?.id || '',
      timestamp: new Date(),
      metadata: { creators, licenseType: 'pov_chain' },
      revenueImpact: amount
    };
    analyticsQueue.current.push(analyticsEvent);
    
    // Process immediately for licensing events
    processAnalyticsEvents([analyticsEvent]);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      flushBatch();
    };
  }, [flushBatch]);

  return {
    trackInteraction,
    trackView,
    trackLike,
    trackSave,
    trackShare,
    trackPurchase,
    trackSearch,
    trackMoodSelection,
    trackRating,
    trackImpression,
    trackHotspotView,
    trackCloneAttempt,
    trackWalletTransaction,
    trackLicensingRevenue,
    flushBatch
  };
};

// Helper functions
function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function generateTasteSignals(interactions: UserInteraction[]): TasteSignal[] {
  const signals: TasteSignal[] = [];

  interactions.forEach(interaction => {
    let signal: TasteSignal | null = null;

    switch (interaction.interactionType) {
      case 'like':
      case 'save':
      case 'share':
      case 'purchase':
        signal = {
          type: 'positive',
          strength: getInteractionStrength(interaction.interactionType),
          categories: extractCategories(interaction),
          attributes: extractAttributes(interaction),
          confidence: 0.8
        };
        break;

      case 'skip':
      case 'report':
        signal = {
          type: 'negative',
          strength: 0.6,
          categories: extractCategories(interaction),
          attributes: extractAttributes(interaction),
          confidence: 0.7
        };
        break;

      case 'view':
        const duration = interaction.duration || 0;
        if (duration > 3000) { // Viewed for more than 3 seconds
          signal = {
            type: 'positive',
            strength: Math.min(duration / 10000, 0.5), // Max 0.5 strength for views
            categories: extractCategories(interaction),
            attributes: extractAttributes(interaction),
            confidence: 0.6
          };
        }
        break;

      case 'rate':
        const rating = interaction.metadata?.rating || 5;
        signal = {
          type: rating >= 6 ? 'positive' : rating <= 4 ? 'negative' : 'neutral',
          strength: Math.abs(rating - 5) / 5,
          categories: extractCategories(interaction),
          attributes: extractAttributes(interaction),
          confidence: 0.9
        };
        break;
    }

    if (signal) {
      signals.push(signal);
    }
  });

  return signals;
}

function getInteractionStrength(type: InteractionType): number {
  const strengthMap: Record<InteractionType, number> = {
    'view': 0.1,
    'like': 0.6,
    'save': 0.8,
    'share': 0.9,
    'comment': 0.7,
    'purchase': 1.0,
    'add_to_cart': 0.5,
    'try_on': 0.4,
    'recommend': 0.8,
    'skip': 0.3,
    'report': 0.8,
    'follow_creator': 0.7,
    'unfollow_creator': 0.6,
    'bookmark_folder': 0.7,
    'rate': 0.8,
    'search': 0.2,
    'filter_apply': 0.3,
    'mood_select': 0.4,
    'occasion_select': 0.4,
    'impression': 0.1,
    'hotspot_view': 0.3,
    'clone_attempt': 0.7,
    'wallet_transaction': 0.9,
    'micro_test_opt_in': 0.9,
    'micro_test_save_look': 0.8,
    'micro_test_wishlist': 0.7,
    'micro_test_vibe_vote': 0.6,
    'micro_test_skip_vote': 0.4,
    'micro_test_rating': 0.8,
    'micro_test_feedback': 0.9
  };
  
  return strengthMap[type] || 0.1;
}

function extractCategories(interaction: UserInteraction): string[] {
  const categories: string[] = [];
  
  if (interaction.metadata?.category) {
    categories.push(interaction.metadata.category);
  }
  
  if (interaction.metadata?.tags) {
    categories.push(...interaction.metadata.tags);
  }
  
  if (interaction.metadata?.brands) {
    categories.push(...interaction.metadata.brands.map(brand => `brand:${brand}`));
  }
  
  categories.push(`type:${interaction.contentType}`);
  
  return categories;
}

function extractAttributes(interaction: UserInteraction): Record<string, number> {
  const attributes: Record<string, number> = {};
  
  if (interaction.metadata?.colors) {
    interaction.metadata.colors.forEach(color => {
      attributes[`color:${color}`] = 1;
    });
  }
  
  if (interaction.metadata?.style) {
    interaction.metadata.style.forEach(style => {
      attributes[`style:${style}`] = 1;
    });
  }
  
  if (interaction.metadata?.price) {
    const priceRange = getPriceRange(interaction.metadata.price);
    attributes[`price:${priceRange}`] = 1;
  }
  
  if (interaction.metadata?.mood) {
    attributes[`mood:${interaction.metadata.mood}`] = 1;
  }
  
  if (interaction.metadata?.occasion) {
    attributes[`occasion:${interaction.metadata.occasion}`] = 1;
  }
  
  return attributes;
}

function getPriceRange(price: number): string {
  if (price < 50) return 'budget';
  if (price < 200) return 'affordable';
  if (price < 500) return 'mid-range';
  if (price < 1000) return 'premium';
  return 'luxury';
}

async function storeInteractions(interactions: UserInteraction[]): Promise<void> {
  // In a real implementation, this would send to your backend
  // For now, we'll store in localStorage for demo purposes
  try {
    const existingInteractions = JSON.parse(localStorage.getItem('user_interactions') || '[]');
    const updatedInteractions = [...existingInteractions, ...interactions].slice(-100); // Increased limit
    localStorage.setItem('user_interactions', JSON.stringify(updatedInteractions));
  } catch (error) {
    if (error instanceof Error && error.name === 'QuotaExceededError') {
      console.warn('localStorage quota exceeded for interactions, clearing old data');
      try {
        // Keep only recent interactions if quota exceeded
        const limitedInteractions = interactions.slice(-50);
        localStorage.setItem('user_interactions', JSON.stringify(limitedInteractions));
      } catch (retryError) {
        console.error('Failed to store interactions even after cleanup:', retryError);
      }
    } else {
      console.error('Failed to store interactions:', error);
    }
  }
}

function updateTasteProfile(signals: TasteSignal[]): void {
  // This would integrate with your taste profile update logic
  // For now, we'll just log the signals
  console.log('Updating taste profile with signals:', signals);
}

function generateAnalyticsEvents(interactions: UserInteraction[]): AnalyticsEvent[] {
  return interactions.map(interaction => ({
    eventType: mapInteractionToAnalytics(interaction.interactionType),
    contentId: interaction.contentId,
    userId: interaction.userId,
    timestamp: interaction.timestamp,
    metadata: interaction.metadata,
    revenueImpact: calculateRevenueImpact(interaction)
  }));
}

function mapInteractionToAnalytics(interactionType: InteractionType): AnalyticsEvent['eventType'] {
  switch (interactionType) {
    case 'view': return 'impression';
    case 'purchase': return 'conversion';
    default: return 'impression';
  }
}

function calculateRevenueImpact(interaction: UserInteraction): number {
  if (interaction.interactionType === 'purchase' && interaction.metadata?.price) {
    return interaction.metadata.price;
  }
  return 0;
}

async function processAnalyticsEvents(events: AnalyticsEvent[]): Promise<void> {
  // In production, this would send to analytics service
  // For demo, we'll store in localStorage
  try {
    const existingAnalytics = JSON.parse(localStorage.getItem('analytics_events') || '[]');
    const updatedAnalytics = [...existingAnalytics, ...events].slice(-100); // Keep last 100 events
    localStorage.setItem('analytics_events', JSON.stringify(updatedAnalytics));
    
    // Simulate feeding into Creator Earnings Dashboard and TasteRank™
    console.log('Analytics processed:', {
      eventsCount: events.length,
      totalRevenue: events.reduce((sum, e) => sum + (e.revenueImpact || 0), 0),
      feedsInto: ['Creator Earnings Dashboard', 'TasteRank™ Algorithm']
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'QuotaExceededError') {
      console.warn('localStorage quota exceeded for analytics, clearing old data');
      try {
        // Keep only the new events if quota exceeded
        const limitedEvents = events.slice(-50);
        localStorage.setItem('analytics_events', JSON.stringify(limitedEvents));
        console.log('Analytics processed with reduced storage:', {
          eventsCount: limitedEvents.length,
          totalRevenue: limitedEvents.reduce((sum, e) => sum + (e.revenueImpact || 0), 0),
          feedsInto: ['Creator Earnings Dashboard', 'TasteRank™ Algorithm']
        });
      } catch (retryError) {
        console.error('Failed to process analytics events even after cleanup:', retryError);
      }
    } else {
      console.error('Failed to process analytics events:', error);
    }
  }
}