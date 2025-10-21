import { useState, useCallback, useEffect } from 'react';
import { useInteractionTracker } from './useInteractionTracker';

interface WardrobeItem {
  id: string;
  name: string;
  category: string;
  brand: string;
  color: string[];
  style: string[];
  price: number;
  imageUrl: string;
  tags: string[];
  size: string;
  material?: string;
  season?: string;
  culturalOrigin?: string;
  addedAt: Date;
  lastWorn?: Date;
  wearCount: number;
  mood?: string;
  occasion?: string[];
}

interface Outfit {
  id: string;
  name: string;
  items: WardrobeItem[];
  createdAt: Date;
  mood?: string;
  occasion?: string;
  rating?: number;
  wearCount: number;
  lastWorn?: Date;
}

interface UseWardrobeReturn {
  items: WardrobeItem[];
  outfits: Outfit[];
  addItem: (item: Omit<WardrobeItem, 'id' | 'addedAt' | 'wearCount'>) => void;
  removeItem: (itemId: string) => void;
  createOutfit: (outfit: Omit<Outfit, 'id' | 'createdAt' | 'wearCount'>) => void;
  deleteOutfit: (outfitId: string) => void;
  wearOutfit: (outfitId: string, mood?: string, occasion?: string) => void;
  rateOutfit: (outfitId: string, rating: number) => void;
  searchItems: (query: string, filters?: Record<string, any>) => WardrobeItem[];
  getRecommendations: (mood?: string, occasion?: string) => WardrobeItem[];
  isLoading: boolean;
}

export const useWardrobe = (): UseWardrobeReturn => {
  const [items, setItems] = useState<WardrobeItem[]>([]);
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [cloneStories, setCloneStories] = useState<any[]>([]);
  const [maintenanceTips, setMaintenanceTips] = useState<any[]>([]);
  
  const {
    trackInteraction,
    trackSave,
    trackSearch,
    trackRating
  } = useInteractionTracker();

  // Load wardrobe data on mount
  useEffect(() => {
    loadWardrobeData();
  }, []);

  const loadWardrobeData = async () => {
    setIsLoading(true);
    try {
      // In a real app, this would fetch from your backend
      const savedItems = localStorage.getItem('wardrobe_items');
      const savedOutfits = localStorage.getItem('wardrobe_outfits');
      
      if (savedItems) {
        const parsedItems = JSON.parse(savedItems);
        // Convert date strings back to Date objects
        const itemsWithDates = parsedItems.map((item: any) => ({
          ...item,
          addedAt: new Date(item.addedAt),
          lastWorn: item.lastWorn ? new Date(item.lastWorn) : undefined
        }));
        setItems(itemsWithDates);
      }
      
      if (savedOutfits) {
        const parsedOutfits = JSON.parse(savedOutfits);
        // Convert date strings back to Date objects
        const outfitsWithDates = parsedOutfits.map((outfit: any) => ({
          ...outfit,
          createdAt: new Date(outfit.createdAt),
          lastWorn: outfit.lastWorn ? new Date(outfit.lastWorn) : undefined
        }));
        setOutfits(outfitsWithDates);
      }
    } catch (error) {
      console.error('Failed to load wardrobe data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveWardrobeData = useCallback((newItems: WardrobeItem[], newOutfits: Outfit[]) => {
    try {
      localStorage.setItem('wardrobe_items', JSON.stringify(newItems));
      localStorage.setItem('wardrobe_outfits', JSON.stringify(newOutfits));
    } catch (error) {
      console.error('Failed to save wardrobe data:', error);
    }
  }, []);

  const addItem = useCallback((itemData: Omit<WardrobeItem, 'id' | 'addedAt' | 'wearCount'>) => {
    const newItem: WardrobeItem = {
      ...itemData,
      id: `item_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      addedAt: new Date(),
      wearCount: 0,
      size: itemData.size || 'M' // Default size if not provided
    };

    const updatedItems = [...items, newItem];
    setItems(updatedItems);
    saveWardrobeData(updatedItems, outfits);

    // Track the addition
    trackSave(newItem.id, 'product', {
      category: newItem.category,
      brands: [newItem.brand],
      colors: newItem.color,
      style: newItem.style,
      price: newItem.price,
      tags: newItem.tags
    });
  }, [items, outfits, saveWardrobeData, trackSave]);

  const removeItem = useCallback((itemId: string) => {
    const updatedItems = items.filter(item => item.id !== itemId);
    setItems(updatedItems);
    saveWardrobeData(updatedItems, outfits);

    // Track removal
    trackInteraction(itemId, 'product', 'save', { action: 'remove' });
  }, [items, outfits, saveWardrobeData, trackInteraction]);

  const createOutfit = useCallback((outfitData: Omit<Outfit, 'id' | 'createdAt' | 'wearCount'>) => {
    const newOutfit: Outfit = {
      ...outfitData,
      id: `outfit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      wearCount: 0
    };

    const updatedOutfits = [...outfits, newOutfit];
    setOutfits(updatedOutfits);
    saveWardrobeData(items, updatedOutfits);

    // Track outfit creation
    trackInteraction(newOutfit.id, 'outfit', 'save', {
      mood: newOutfit.mood,
      occasion: newOutfit.occasion,
      itemCount: newOutfit.items.length,
      brands: [...new Set(newOutfit.items.map(item => item.brand))],
      categories: [...new Set(newOutfit.items.map(item => item.category))]
    });
  }, [outfits, items, saveWardrobeData, trackInteraction]);

  const deleteOutfit = useCallback((outfitId: string) => {
    const updatedOutfits = outfits.filter(outfit => outfit.id !== outfitId);
    setOutfits(updatedOutfits);
    saveWardrobeData(items, updatedOutfits);

    // Track deletion
    trackInteraction(outfitId, 'outfit', 'save', { action: 'delete' });
  }, [outfits, items, saveWardrobeData, trackInteraction]);

  const wearOutfit = useCallback((outfitId: string, mood?: string, occasion?: string) => {
    const updatedOutfits = outfits.map(outfit => {
      if (outfit.id === outfitId) {
        return {
          ...outfit,
          wearCount: outfit.wearCount + 1,
          lastWorn: new Date(),
          ...(mood && { mood }),
          ...(occasion && { occasion })
        };
      }
      return outfit;
    });

    setOutfits(updatedOutfits);
    saveWardrobeData(items, updatedOutfits);

    // Track wearing
    trackInteraction(outfitId, 'outfit', 'try_on', {
      mood,
      occasion,
      wearCount: updatedOutfits.find(o => o.id === outfitId)?.wearCount
    });
  }, [outfits, items, saveWardrobeData, trackInteraction]);

  const rateOutfit = useCallback((outfitId: string, rating: number) => {
    const updatedOutfits = outfits.map(outfit => {
      if (outfit.id === outfitId) {
        return { ...outfit, rating };
      }
      return outfit;
    });

    setOutfits(updatedOutfits);
    saveWardrobeData(items, updatedOutfits);

    // Track rating
    trackRating(outfitId, 'outfit', rating);
  }, [outfits, items, saveWardrobeData, trackRating]);

  const searchItems = useCallback((query: string, filters?: Record<string, any>) => {
    // Track search
    trackSearch(query, items.length);

    const lowercaseQuery = query.toLowerCase();
    
    return items.filter(item => {
      const matchesQuery = 
        item.name.toLowerCase().includes(lowercaseQuery) ||
        item.brand.toLowerCase().includes(lowercaseQuery) ||
        item.category.toLowerCase().includes(lowercaseQuery) ||
        item.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
        item.style.some(style => style.toLowerCase().includes(lowercaseQuery));

      if (!matchesQuery) return false;

      // Apply filters
      if (filters) {
        if (filters.category && item.category !== filters.category) return false;
        if (filters.brand && item.brand !== filters.brand) return false;
        if (filters.minPrice && item.price < filters.minPrice) return false;
        if (filters.maxPrice && item.price > filters.maxPrice) return false;
        if (filters.colors && !filters.colors.some((color: string) => item.color.includes(color))) return false;
        if (filters.styles && !filters.styles.some((style: string) => item.style.includes(style))) return false;
      }

      return true;
    });
  }, [items, trackSearch]);

  const getRecommendations = useCallback((mood?: string, occasion?: string) => {
    // Track recommendation request
    trackInteraction('recommendations', 'folder', 'mood_select', { mood, occasion });

    // Simple recommendation logic based on mood and occasion
    let recommendedItems = [...items];

    if (mood) {
      // Filter by mood-appropriate items
      recommendedItems = recommendedItems.filter(item => 
        item.mood === mood || 
        (mood === 'casual' && item.style.includes('casual')) ||
        (mood === 'formal' && item.style.includes('formal')) ||
        (mood === 'creative' && item.style.includes('artistic'))
      );
    }

    if (occasion) {
      recommendedItems = recommendedItems.filter(item =>
        item.occasion?.includes(occasion) ||
        (occasion === 'work' && item.style.includes('professional')) ||
        (occasion === 'party' && item.style.includes('evening'))
      );
    }

    // Sort by wear count (recommend less worn items)
    return recommendedItems
      .sort((a, b) => a.wearCount - b.wearCount)
      .slice(0, 10);
  }, [items, trackInteraction]);

  const addClonedItem = useCallback((cloneData: any) => {
    const newItem: WardrobeItem = {
      id: `cloned_${Date.now()}`,
      name: cloneData.name,
      category: cloneData.category || 'clothing',
      brand: cloneData.brand,
      color: cloneData.color ? [cloneData.color] : ['unknown'],
      style: cloneData.style || ['cloned'],
      price: cloneData.price,
      imageUrl: cloneData.imageUrl,
      tags: [...(cloneData.tags || []), 'cloned-item'],
      size: cloneData.size || 'M',
      material: cloneData.material,
      season: cloneData.season,
      culturalOrigin: cloneData.culturalOrigin,
      addedAt: new Date(),
      wearCount: 0,
      mood: cloneData.mood,
      occasion: cloneData.occasion
    };

    const updatedItems = [...items, newItem];
    setItems(updatedItems);
    saveWardrobeData(updatedItems, outfits);

    // Track clone addition to wardrobe
    trackSave(newItem.id, 'product', {
      category: newItem.category,
      brands: [newItem.brand],
      colors: newItem.color,
      style: newItem.style,
      price: newItem.price,
      tags: newItem.tags,
      source: 'clone_purchase'
    });

    return newItem;
  }, [items, outfits, saveWardrobeData, trackSave]);

  const createCloneStory = useCallback((storyData: any) => {
    const newStory = {
      ...storyData,
      id: `story_${Date.now()}`,
      createdAt: new Date()
    };

    const updatedStories = [...cloneStories, newStory];
    setCloneStories(updatedStories);
    localStorage.setItem('clone_stories', JSON.stringify(updatedStories));

    trackInteraction('clone_story_create', 'folder', 'save', {
      originalPOVId: storyData.originalPOVId,
      cloneOrderId: storyData.cloneOrderId
    });
  }, [cloneStories, trackInteraction]);
  const getResaleSuggestions = useCallback((): WardrobeItem[] => {
    const now = new Date();
    const ninetyDaysAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
    
    return items.filter(item => {
      // Item hasn't been worn in 90+ days
      const notWornRecently = !item.lastWorn || item.lastWorn < ninetyDaysAgo;
      
      // Item has low wear count relative to how long it's been owned
      const daysSinceAdded = Math.floor((now.getTime() - item.addedAt.getTime()) / (1000 * 60 * 60 * 24));
      const expectedWearCount = Math.max(1, Math.floor(daysSinceAdded / 30)); // Expected to wear once per month
      const underutilized = item.wearCount < expectedWearCount;
      
      // Item is in good condition (price > $50 for resale viability)
      const resaleViable = item.price > 50;
      
      // Item is from a recognizable brand
      const recognizableBrand = item.brand && item.brand !== 'Unknown';
      
      // Consider seasonal relevance (simplified)
      const currentMonth = now.getMonth();
      const isSeasonallyRelevant = !item.season || 
        (item.season === 'summer' && [5, 6, 7, 8].includes(currentMonth)) ||
        (item.season === 'winter' && [11, 0, 1, 2].includes(currentMonth)) ||
        (item.season === 'spring' && [2, 3, 4].includes(currentMonth)) ||
        (item.season === 'fall' && [8, 9, 10].includes(currentMonth));
      
      return (notWornRecently || underutilized) && resaleViable && recognizableBrand && isSeasonallyRelevant;
    }).sort((a, b) => {
      // Sort by potential resale value (price * condition factor)
      const aValue = a.price * (a.wearCount === 0 ? 0.9 : 0.7);
      const bValue = b.price * (b.wearCount === 0 ? 0.9 : 0.7);
      return bValue - aValue;
    });
  }, [items]);

  return {
    items,
    outfits,
    cloneStories,
    maintenanceTips,
    addItem,
    addClonedItem,
    removeItem,
    createOutfit,
    deleteOutfit,
    wearOutfit,
    rateOutfit,
    searchItems,
    getRecommendations,
    createCloneStory,
    getResaleSuggestions,
    isLoading
  };
};