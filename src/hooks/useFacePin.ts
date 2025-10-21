import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface FacePin {
  pin_id: string;
  user_id: string;
  face_signature: any;
  pin_name: string;
  enabled: boolean;
  auto_approve_friends: boolean;
  monetization_enabled: boolean;
  default_royalty_percentage: number;
  created_at: string;
  updated_at: string;
}

export interface FaceDetection {
  detection_id: string;
  content_id: string;
  content_type: string;
  detected_user_id: string;
  uploader_id: string;
  confidence_score: number;
  bounding_box: any;
  frame_timestamp?: number;
  status: 'pending' | 'approved' | 'denied' | 'auto_approved' | 'expired';
  detected_at: string;
  reviewed_at?: string;
}

export interface AppearanceApproval {
  approval_id: string;
  detection_id: string;
  user_id: string;
  content_id: string;
  uploader_id: string;
  uploader_name?: string;
  content_title?: string;
  thumbnail_url?: string;
  status: 'pending' | 'approved' | 'denied' | 'expired';
  approval_type: 'manual' | 'auto' | 'friend_exception';
  monetization_opted_in: boolean;
  royalty_percentage: number;
  denial_reason?: string;
  expires_at: string;
  responded_at?: string;
  created_at: string;
}

export interface AppearanceRoyalty {
  royalty_id: string;
  appearance_id: string;
  user_id: string;
  content_id: string;
  revenue_source: string;
  revenue_amount: number;
  currency: string;
  percentage_earned: number;
  calculated_at: string;
  paid_out: boolean;
  payout_date?: string;
}

export interface FakeAccountReport {
  report_id: string;
  reported_account_id: string;
  reporter_user_id: string;
  detected_face_pins: any[];
  evidence_content_ids: string[];
  confidence_score: number;
  status: 'under_review' | 'confirmed_fake' | 'dismissed' | 'escalated';
  action_taken?: string;
  reported_at: string;
  resolved_at?: string;
}

export interface BrandAppearanceRequest {
  request_id: string;
  brand_id: string;
  brand_name?: string;
  user_id: string;
  campaign_id?: string;
  content_ids: string[];
  offer_amount: number;
  currency: string;
  royalty_structure: any;
  status: 'pending' | 'accepted' | 'rejected' | 'negotiating' | 'expired' | 'cancelled';
  negotiation_notes?: string;
  brand_message?: string;
  user_response?: string;
  requested_at: string;
  responded_at?: string;
  expires_at: string;
}

export interface AppearanceFeedItem {
  feed_id: string;
  user_id: string;
  content_id: string;
  content_type: string;
  uploader_id: string;
  uploader_name: string;
  thumbnail_url?: string;
  content_title?: string;
  view_count: number;
  clone_count: number;
  earnings_total: number;
  approval_status: string;
  auto_synced_wardrobe: boolean;
  created_at: string;
  featured_at: string;
}

export function useFacePin(userId: string | null) {
  const [facePins, setFacePins] = useState<FacePin[]>([]);
  const [pendingApprovals, setPendingApprovals] = useState<AppearanceApproval[]>([]);
  const [appearanceFeed, setAppearanceFeed] = useState<AppearanceFeedItem[]>([]);
  const [royalties, setRoyalties] = useState<AppearanceRoyalty[]>([]);
  const [fakeAccountReports, setFakeAccountReports] = useState<FakeAccountReport[]>([]);
  const [brandRequests, setBrandRequests] = useState<BrandAppearanceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load user's face pins
  const loadFacePins = useCallback(async () => {
    if (!userId) return;

    try {
      const { data, error: err } = await supabase
        .from('face_pins')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (err) throw err;
      setFacePins(data || []);
    } catch (err: any) {
      setError(err.message);
    }
  }, [userId]);

  // Load pending approvals
  const loadPendingApprovals = useCallback(async () => {
    if (!userId) return;

    try {
      const { data, error: err } = await supabase
        .from('appearance_approvals')
        .select('*')
        .eq('user_id', userId)
        .eq('status', 'pending')
        .order('created_at', { ascending: false });

      if (err) throw err;
      setPendingApprovals(data || []);
    } catch (err: any) {
      setError(err.message);
    }
  }, [userId]);

  // Load appearance feed
  const loadAppearanceFeed = useCallback(async () => {
    if (!userId) return;

    try {
      const { data, error: err } = await supabase
        .from('appearance_feed')
        .select('*')
        .eq('user_id', userId)
        .order('featured_at', { ascending: false })
        .limit(50);

      if (err) throw err;
      setAppearanceFeed(data || []);
    } catch (err: any) {
      setError(err.message);
    }
  }, [userId]);

  // Load royalties
  const loadRoyalties = useCallback(async () => {
    if (!userId) return;

    try {
      const { data, error: err } = await supabase
        .from('appearance_royalties')
        .select('*')
        .eq('user_id', userId)
        .order('calculated_at', { ascending: false });

      if (err) throw err;
      setRoyalties(data || []);
    } catch (err: any) {
      setError(err.message);
    }
  }, [userId]);

  // Load fake account reports
  const loadFakeAccountReports = useCallback(async () => {
    if (!userId) return;

    try {
      const { data, error: err } = await supabase
        .from('fake_account_reports')
        .select('*')
        .eq('reporter_user_id', userId)
        .order('reported_at', { ascending: false});

      if (err) throw err;
      setFakeAccountReports(data || []);
    } catch (err: any) {
      setError(err.message);
    }
  }, [userId]);

  // Load brand requests
  const loadBrandRequests = useCallback(async () => {
    if (!userId) return;

    try {
      const { data, error: err } = await supabase
        .from('brand_appearance_requests')
        .select('*')
        .eq('user_id', userId)
        .order('requested_at', { ascending: false });

      if (err) throw err;
      setBrandRequests(data || []);
    } catch (err: any) {
      setError(err.message);
    }
  }, [userId]);

  useEffect(() => {
    const loadAll = async () => {
      setLoading(true);
      await Promise.all([
        loadFacePins(),
        loadPendingApprovals(),
        loadAppearanceFeed(),
        loadRoyalties(),
        loadFakeAccountReports(),
        loadBrandRequests()
      ]);
      setLoading(false);
    };

    loadAll();
  }, [userId, loadFacePins, loadPendingApprovals, loadAppearanceFeed, loadRoyalties, loadFakeAccountReports, loadBrandRequests]);

  // Create Face Pin
  const createFacePin = async (pinData: Partial<FacePin>) => {
    if (!userId) return null;

    try {
      const { data, error: err } = await supabase
        .from('face_pins')
        .insert({
          user_id: userId,
          ...pinData
        })
        .select()
        .single();

      if (err) throw err;
      await loadFacePins();
      return data;
    } catch (err: any) {
      setError(err.message);
      return null;
    }
  };

  // Update Face Pin
  const updateFacePin = async (pinId: string, updates: Partial<FacePin>) => {
    try {
      const { data, error: err } = await supabase
        .from('face_pins')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('pin_id', pinId)
        .select()
        .single();

      if (err) throw err;
      await loadFacePins();
      return data;
    } catch (err: any) {
      setError(err.message);
      return null;
    }
  };

  // Approve appearance
  const approveAppearance = async (approvalId: string, monetizeOptIn: boolean = false, royaltyPercentage: number = 5) => {
    try {
      const { data, error: err } = await supabase
        .from('appearance_approvals')
        .update({
          status: 'approved',
          monetization_opted_in: monetizeOptIn,
          royalty_percentage: royaltyPercentage,
          responded_at: new Date().toISOString()
        })
        .eq('approval_id', approvalId)
        .select()
        .single();

      if (err) throw err;

      // Update detection status
      await supabase
        .from('face_detections')
        .update({ status: 'approved', reviewed_at: new Date().toISOString() })
        .eq('detection_id', data.detection_id);

      await loadPendingApprovals();
      await loadAppearanceFeed();
      return data;
    } catch (err: any) {
      setError(err.message);
      return null;
    }
  };

  // Deny appearance
  const denyAppearance = async (approvalId: string, reason?: string) => {
    try {
      const { data, error: err } = await supabase
        .from('appearance_approvals')
        .update({
          status: 'denied',
          denial_reason: reason,
          responded_at: new Date().toISOString()
        })
        .eq('approval_id', approvalId)
        .select()
        .single();

      if (err) throw err;

      // Update detection status
      await supabase
        .from('face_detections')
        .update({ status: 'denied', reviewed_at: new Date().toISOString() })
        .eq('detection_id', data.detection_id);

      await loadPendingApprovals();
      await loadAppearanceFeed();
      return data;
    } catch (err: any) {
      setError(err.message);
      return null;
    }
  };

  // Report fake account
  const reportFakeAccount = async (accountId: string, evidenceContentIds: string[], detectedPins: any[]) => {
    if (!userId) return null;

    try {
      const { data, error: err } = await supabase
        .from('fake_account_reports')
        .insert({
          reported_account_id: accountId,
          reporter_user_id: userId,
          detected_face_pins: detectedPins,
          evidence_content_ids: evidenceContentIds,
          confidence_score: 85 // Calculate based on detection scores
        })
        .select()
        .single();

      if (err) throw err;
      await loadFakeAccountReports();
      return data;
    } catch (err: any) {
      setError(err.message);
      return null;
    }
  };

  // Request edit (blur or crop)
  const requestEdit = async (approvalId: string, editType: 'blur' | 'crop', notes: string) => {
    try {
      const { data, error: err } = await supabase
        .rpc('create_edit_request', {
          p_approval_id: approvalId,
          p_edit_type: editType,
          p_edit_notes: notes
        });

      if (err) throw err;
      await loadPendingApprovals();
      return data;
    } catch (err: any) {
      setError(err.message);
      return null;
    }
  };

  // Respond to brand request
  const respondToBrandRequest = async (requestId: string, response: 'accepted' | 'rejected' | 'negotiating', userMessage?: string) => {
    try {
      const { data, error: err } = await supabase
        .from('brand_appearance_requests')
        .update({
          status: response,
          user_response: userMessage,
          responded_at: new Date().toISOString()
        })
        .eq('request_id', requestId)
        .select()
        .single();

      if (err) throw err;
      await loadBrandRequests();
      return data;
    } catch (err: any) {
      setError(err.message);
      return null;
    }
  };

  // Calculate total earnings
  const totalEarnings = royalties.reduce((sum, r) => sum + r.revenue_amount, 0);
  const unpaidEarnings = royalties.filter(r => !r.paid_out).reduce((sum, r) => sum + r.revenue_amount, 0);

  return {
    facePins,
    pendingApprovals,
    appearanceFeed,
    royalties,
    fakeAccountReports,
    brandRequests,
    loading,
    error,
    totalEarnings,
    unpaidEarnings,
    createFacePin,
    updateFacePin,
    approveAppearance,
    denyAppearance,
    requestEdit,
    reportFakeAccount,
    respondToBrandRequest,
    refresh: () => {
      loadFacePins();
      loadPendingApprovals();
      loadAppearanceFeed();
      loadRoyalties();
      loadFakeAccountReports();
      loadBrandRequests();
    }
  };
}
