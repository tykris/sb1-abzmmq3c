import { supabase } from '../lib/supabase';

export interface LivingProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  imageUrl: string;
  cloneCount: number;
  peerHighlightsCount: number;
  averageRating: number;
  culturalOrigin?: string;
  quickFacts: string[];
  aiDetectedContexts: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductHotspot {
  id: string;
  videoId: string;
  productId: string;
  timestamp: number;
  positionX: number;
  positionY: number;
  duration: number;
  interactionCount: number;
}

export interface ProductClone {
  id: string;
  productId: string;
  userId: string;
  sourceVideoId: string;
  cloneType: 'purchase' | 'resale';
  pricePaid: number;
  size?: string;
  color?: string;
  createdAt: string;
}

export interface PeerHighlight {
  id: string;
  productId: string;
  userId: string;
  userName?: string;
  userAvatar?: string;
  imageUrl: string;
  videoUrl?: string;
  context: string;
  rating: number;
  facePinVerified: boolean;
  likesCount: number;
  createdAt: string;
}

export interface AIProductDetection {
  id: string;
  videoId: string;
  productId?: string;
  detectedName: string;
  confidence: number;
  timestamp: number;
  boundingBox: any;
}

export interface MomentMap {
  id: string;
  videoId: string;
  timestamp: number;
  title: string;
  description?: string;
  thumbnailUrl: string;
  productIds: string[];
}

export interface SmartDrawerInteraction {
  id: string;
  userId: string;
  productId: string;
  videoId: string;
  actionType: 'view' | 'quick_purchase' | 'more_like_this' | 'share';
  duration: number;
  resultedInPurchase: boolean;
  createdAt: string;
}

class LivingProductService {
  async getLivingProduct(productId: string): Promise<LivingProduct | null> {
    const { data, error } = await supabase
      .from('living_products')
      .select('*')
      .eq('id', productId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching living product:', error);
      return null;
    }

    if (!data) return null;

    return {
      id: data.id,
      name: data.name,
      brand: data.brand,
      price: data.price,
      currency: data.currency,
      imageUrl: data.image_url,
      cloneCount: data.clone_count,
      peerHighlightsCount: data.peer_highlights_count,
      averageRating: data.average_rating,
      culturalOrigin: data.cultural_origin,
      quickFacts: data.quick_facts || [],
      aiDetectedContexts: data.ai_detected_contexts || [],
      createdAt: data.created_at,
      updatedAt: data.updated_at
    };
  }

  async createLivingProduct(product: Omit<LivingProduct, 'id' | 'cloneCount' | 'peerHighlightsCount' | 'averageRating' | 'createdAt' | 'updatedAt'>): Promise<LivingProduct | null> {
    const { data, error } = await supabase
      .from('living_products')
      .insert({
        name: product.name,
        brand: product.brand,
        price: product.price,
        currency: product.currency,
        image_url: product.imageUrl,
        cultural_origin: product.culturalOrigin,
        quick_facts: product.quickFacts,
        ai_detected_contexts: product.aiDetectedContexts
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating living product:', error);
      return null;
    }

    return this.getLivingProduct(data.id);
  }

  async getProductHotspots(videoId: string): Promise<ProductHotspot[]> {
    const { data, error } = await supabase
      .from('product_hotspots')
      .select('*')
      .eq('video_id', videoId)
      .order('timestamp');

    if (error) {
      console.error('Error fetching hotspots:', error);
      return [];
    }

    return data.map(h => ({
      id: h.id,
      videoId: h.video_id,
      productId: h.product_id,
      timestamp: h.timestamp,
      positionX: h.position_x,
      positionY: h.position_y,
      duration: h.duration,
      interactionCount: h.interaction_count
    }));
  }

  async createProductHotspot(hotspot: Omit<ProductHotspot, 'id' | 'interactionCount'>): Promise<boolean> {
    const { error } = await supabase
      .from('product_hotspots')
      .insert({
        video_id: hotspot.videoId,
        product_id: hotspot.productId,
        timestamp: hotspot.timestamp,
        position_x: hotspot.positionX,
        position_y: hotspot.positionY,
        duration: hotspot.duration
      });

    if (error) {
      console.error('Error creating hotspot:', error);
      return false;
    }

    return true;
  }

  async trackHotspotInteraction(hotspotId: string): Promise<boolean> {
    const { error } = await supabase.rpc('increment_hotspot_interaction', {
      hotspot_uuid: hotspotId
    });

    if (error) {
      console.error('Error tracking hotspot interaction:', error);
      return false;
    }

    return true;
  }

  async createProductClone(clone: Omit<ProductClone, 'id' | 'createdAt'>): Promise<boolean> {
    const { error } = await supabase
      .from('product_clones')
      .insert({
        product_id: clone.productId,
        user_id: clone.userId,
        source_video_id: clone.sourceVideoId,
        clone_type: clone.cloneType,
        price_paid: clone.pricePaid,
        size: clone.size,
        color: clone.color
      });

    if (error) {
      console.error('Error creating product clone:', error);
      return false;
    }

    return true;
  }

  async getUserClones(userId: string): Promise<ProductClone[]> {
    const { data, error } = await supabase
      .from('product_clones')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching user clones:', error);
      return [];
    }

    return data.map(c => ({
      id: c.id,
      productId: c.product_id,
      userId: c.user_id,
      sourceVideoId: c.source_video_id,
      cloneType: c.clone_type,
      pricePaid: c.price_paid,
      size: c.size,
      color: c.color,
      createdAt: c.created_at
    }));
  }

  async getPeerHighlights(productId: string): Promise<PeerHighlight[]> {
    const { data, error } = await supabase
      .from('peer_highlights')
      .select('*')
      .eq('product_id', productId)
      .order('rating', { ascending: false })
      .limit(10);

    if (error) {
      console.error('Error fetching peer highlights:', error);
      return [];
    }

    return data.map(p => ({
      id: p.id,
      productId: p.product_id,
      userId: p.user_id,
      imageUrl: p.image_url,
      videoUrl: p.video_url,
      context: p.context,
      rating: p.rating,
      facePinVerified: p.face_pin_verified,
      likesCount: p.likes_count,
      createdAt: p.created_at
    }));
  }

  async createPeerHighlight(highlight: Omit<PeerHighlight, 'id' | 'likesCount' | 'createdAt' | 'userName' | 'userAvatar'>): Promise<boolean> {
    const { error } = await supabase
      .from('peer_highlights')
      .insert({
        product_id: highlight.productId,
        user_id: highlight.userId,
        image_url: highlight.imageUrl,
        video_url: highlight.videoUrl,
        context: highlight.context,
        rating: highlight.rating,
        face_pin_verified: highlight.facePinVerified
      });

    if (error) {
      console.error('Error creating peer highlight:', error);
      return false;
    }

    return true;
  }

  async getAIDetections(videoId: string): Promise<AIProductDetection[]> {
    const { data, error } = await supabase
      .from('ai_product_detections')
      .select('*')
      .eq('video_id', videoId)
      .order('timestamp');

    if (error) {
      console.error('Error fetching AI detections:', error);
      return [];
    }

    return data.map(d => ({
      id: d.id,
      videoId: d.video_id,
      productId: d.product_id,
      detectedName: d.detected_name,
      confidence: d.confidence,
      timestamp: d.timestamp,
      boundingBox: d.bounding_box
    }));
  }

  async createAIDetection(detection: Omit<AIProductDetection, 'id'>): Promise<boolean> {
    const { error } = await supabase
      .from('ai_product_detections')
      .insert({
        video_id: detection.videoId,
        product_id: detection.productId,
        detected_name: detection.detectedName,
        confidence: detection.confidence,
        timestamp: detection.timestamp,
        bounding_box: detection.boundingBox
      });

    if (error) {
      console.error('Error creating AI detection:', error);
      return false;
    }

    return true;
  }

  async getMomentMaps(videoId: string): Promise<MomentMap[]> {
    const { data, error } = await supabase
      .from('moment_maps')
      .select('*')
      .eq('video_id', videoId)
      .order('timestamp');

    if (error) {
      console.error('Error fetching moment maps:', error);
      return [];
    }

    return data.map(m => ({
      id: m.id,
      videoId: m.video_id,
      timestamp: m.timestamp,
      title: m.title,
      description: m.description,
      thumbnailUrl: m.thumbnail_url,
      productIds: m.product_ids || []
    }));
  }

  async createMomentMap(moment: Omit<MomentMap, 'id'>): Promise<boolean> {
    const { error } = await supabase
      .from('moment_maps')
      .insert({
        video_id: moment.videoId,
        timestamp: moment.timestamp,
        title: moment.title,
        description: moment.description,
        thumbnail_url: moment.thumbnailUrl,
        product_ids: moment.productIds
      });

    if (error) {
      console.error('Error creating moment map:', error);
      return false;
    }

    return true;
  }

  async trackSmartDrawerInteraction(interaction: Omit<SmartDrawerInteraction, 'id' | 'createdAt'>): Promise<boolean> {
    const { error } = await supabase
      .from('smart_drawer_interactions')
      .insert({
        user_id: interaction.userId,
        product_id: interaction.productId,
        video_id: interaction.videoId,
        action_type: interaction.actionType,
        duration: interaction.duration,
        resulted_in_purchase: interaction.resultedInPurchase
      });

    if (error) {
      console.error('Error tracking smart drawer interaction:', error);
      return false;
    }

    return true;
  }

  async getConversionMetrics(productId: string): Promise<{
    viewCount: number;
    purchaseCount: number;
    conversionRate: number;
    averageDuration: number;
  }> {
    const { data: interactions, error } = await supabase
      .from('smart_drawer_interactions')
      .select('action_type, duration, resulted_in_purchase')
      .eq('product_id', productId);

    if (error || !interactions) {
      return {
        viewCount: 0,
        purchaseCount: 0,
        conversionRate: 0,
        averageDuration: 0
      };
    }

    const viewCount = interactions.filter(i => i.action_type === 'view').length;
    const purchaseCount = interactions.filter(i => i.resulted_in_purchase).length;
    const conversionRate = viewCount > 0 ? (purchaseCount / viewCount) * 100 : 0;
    const averageDuration = interactions.reduce((sum, i) => sum + i.duration, 0) / interactions.length;

    return {
      viewCount,
      purchaseCount,
      conversionRate,
      averageDuration
    };
  }
}

export const livingProductService = new LivingProductService();
