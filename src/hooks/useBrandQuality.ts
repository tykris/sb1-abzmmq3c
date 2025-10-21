import { useState, useEffect } from 'react';
import type {
  Brand,
  BrandWithDetails,
  BrandQualityScore,
  BrandReview,
  BrandOnboardingApplication,
  BrandSafetyFlag
} from '../types/brandQuality';

export function useBrandQuality() {
  const [brands, setBrands] = useState<BrandWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBrands = async (filters?: {
    tier?: string;
    type?: string;
    minQualityScore?: number;
    verifiedOnly?: boolean;
  }) => {
    setLoading(true);
    setError(null);

    try {
      // Mock data - replace with actual Supabase queries
      const mockBrands: BrandWithDetails[] = [
        {
          id: '1',
          brand_name: 'Nike',
          brand_slug: 'nike',
          brand_type: 'fashion',
          brand_tier: 'luxury',
          headquarters_country: 'USA',
          founded_year: 1964,
          website_url: 'https://nike.com',
          instagram_handle: '@nike',
          brand_bio: 'Just Do It. Leading athletic and lifestyle brand.',
          brand_values: ['sustainable', 'innovative', 'athletic'],
          logo_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
          contact_email: 'partnerships@nike.com',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          verification: {
            id: '1',
            brand_id: '1',
            verification_status: 'premium_verified',
            verification_tier: 'premium',
            submitted_at: new Date().toISOString(),
            verified_at: new Date().toISOString(),
            requires_resubmission: false,
            auto_renew: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
          quality_score: {
            id: '1',
            brand_id: '1',
            overall_score: 95,
            reputation_score: 98,
            creator_satisfaction_score: 94,
            payment_reliability_score: 99,
            communication_score: 92,
            cultural_sensitivity_score: 96,
            authenticity_score: 95,
            completed_campaigns: 247,
            disputed_campaigns: 2,
            average_pov_performance: 45000,
            creator_retention_rate: 87,
            payment_on_time_rate: 98,
            response_time_hours: 4,
            score_trend: 'improving',
            last_updated: new Date().toISOString(),
            created_at: new Date().toISOString(),
          },
          trust_badges: [
            {
              id: '1',
              brand_id: '1',
              badge_type: 'top_rated',
              badge_name: 'Top Rated',
              badge_description: 'Consistently high ratings from creators',
              earned_at: new Date().toISOString(),
              is_active: true,
              created_at: new Date().toISOString(),
            },
            {
              id: '2',
              brand_id: '1',
              badge_type: 'fast_payer',
              badge_name: 'Fast Payer',
              badge_description: 'Pays creators within 7 days',
              earned_at: new Date().toISOString(),
              is_active: true,
              created_at: new Date().toISOString(),
            },
          ],
          review_count: 189,
          average_rating: 4.8,
          is_blocked: false,
        },
        {
          id: '2',
          brand_name: 'Glossier',
          brand_slug: 'glossier',
          brand_type: 'beauty',
          brand_tier: 'premium',
          headquarters_country: 'USA',
          founded_year: 2014,
          website_url: 'https://glossier.com',
          instagram_handle: '@glossier',
          brand_bio: 'Beauty products inspired by real life.',
          brand_values: ['authentic', 'inclusive', 'innovative'],
          logo_url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348',
          contact_email: 'creators@glossier.com',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          verification: {
            id: '2',
            brand_id: '2',
            verification_status: 'verified',
            verification_tier: 'verified',
            submitted_at: new Date().toISOString(),
            verified_at: new Date().toISOString(),
            requires_resubmission: false,
            auto_renew: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
          quality_score: {
            id: '2',
            brand_id: '2',
            overall_score: 88,
            reputation_score: 90,
            creator_satisfaction_score: 92,
            payment_reliability_score: 86,
            communication_score: 89,
            cultural_sensitivity_score: 91,
            authenticity_score: 93,
            completed_campaigns: 156,
            disputed_campaigns: 5,
            average_pov_performance: 32000,
            creator_retention_rate: 78,
            payment_on_time_rate: 85,
            response_time_hours: 8,
            score_trend: 'stable',
            last_updated: new Date().toISOString(),
            created_at: new Date().toISOString(),
          },
          trust_badges: [
            {
              id: '3',
              brand_id: '2',
              badge_type: 'creator_favorite',
              badge_name: 'Creator Favorite',
              badge_description: 'Highly rated by beauty creators',
              earned_at: new Date().toISOString(),
              is_active: true,
              created_at: new Date().toISOString(),
            },
          ],
          review_count: 124,
          average_rating: 4.6,
          is_blocked: false,
        },
      ];

      // Apply filters
      let filtered = mockBrands;

      if (filters?.tier) {
        filtered = filtered.filter(b => b.brand_tier === filters.tier);
      }

      if (filters?.type) {
        filtered = filtered.filter(b => b.brand_type === filters.type);
      }

      if (filters?.minQualityScore) {
        filtered = filtered.filter(b =>
          b.quality_score && b.quality_score.overall_score >= filters.minQualityScore
        );
      }

      if (filters?.verifiedOnly) {
        filtered = filtered.filter(b =>
          b.verification && ['verified', 'premium_verified'].includes(b.verification.verification_status)
        );
      }

      setBrands(filtered);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch brands');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const submitApplication = async (application: Partial<BrandOnboardingApplication>) => {
    try {
      // Mock submission - replace with actual Supabase insert
      console.log('Submitting brand application:', application);

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      return {
        success: true,
        applicationId: Math.random().toString(36).substr(2, 9),
        message: 'Application submitted successfully. We\'ll review it within 3-5 business days.',
      };
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to submit application');
    }
  };

  const submitReview = async (review: Partial<BrandReview>) => {
    try {
      // Mock review submission - replace with actual Supabase insert
      console.log('Submitting brand review:', review);

      await new Promise(resolve => setTimeout(resolve, 1000));

      return {
        success: true,
        reviewId: Math.random().toString(36).substr(2, 9),
        message: 'Review submitted successfully.',
      };
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to submit review');
    }
  };

  const reportSafetyIssue = async (flag: Partial<BrandSafetyFlag>) => {
    try {
      // Mock safety report - replace with actual Supabase insert
      console.log('Reporting safety issue:', flag);

      await new Promise(resolve => setTimeout(resolve, 1000));

      return {
        success: true,
        flagId: Math.random().toString(36).substr(2, 9),
        message: 'Safety report submitted. Our team will investigate within 24 hours.',
      };
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to report issue');
    }
  };

  return {
    brands,
    loading,
    error,
    fetchBrands,
    submitApplication,
    submitReview,
    reportSafetyIssue,
  };
}

export function useBrandDetails(brandId: string) {
  const [brand, setBrand] = useState<BrandWithDetails | null>(null);
  const [qualityScore, setQualityScore] = useState<BrandQualityScore | null>(null);
  const [reviews, setReviews] = useState<BrandReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBrandDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        // Mock data - replace with actual Supabase queries
        // This would typically join brands, brand_verification, brand_quality_scores, etc.

        const mockBrand: BrandWithDetails = {
          id: brandId,
          brand_name: 'Nike',
          brand_slug: 'nike',
          brand_type: 'fashion',
          brand_tier: 'luxury',
          headquarters_country: 'USA',
          founded_year: 1964,
          website_url: 'https://nike.com',
          instagram_handle: '@nike',
          brand_bio: 'Just Do It. Leading athletic and lifestyle brand.',
          brand_values: ['sustainable', 'innovative', 'athletic'],
          logo_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
          contact_email: 'partnerships@nike.com',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          verification: {
            id: '1',
            brand_id: brandId,
            verification_status: 'premium_verified',
            verification_tier: 'premium',
            submitted_at: new Date().toISOString(),
            verified_at: new Date().toISOString(),
            requires_resubmission: false,
            auto_renew: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
          review_count: 189,
          average_rating: 4.8,
          is_blocked: false,
        };

        const mockQualityScore: BrandQualityScore = {
          id: '1',
          brand_id: brandId,
          overall_score: 95,
          reputation_score: 98,
          creator_satisfaction_score: 94,
          payment_reliability_score: 99,
          communication_score: 92,
          cultural_sensitivity_score: 96,
          authenticity_score: 95,
          completed_campaigns: 247,
          disputed_campaigns: 2,
          average_pov_performance: 45000,
          creator_retention_rate: 87,
          payment_on_time_rate: 98,
          response_time_hours: 4,
          score_trend: 'improving',
          last_updated: new Date().toISOString(),
          created_at: new Date().toISOString(),
        };

        const mockReviews: BrandReview[] = [
          {
            id: '1',
            brand_id: brandId,
            creator_id: 'creator1',
            overall_rating: 5,
            payment_rating: 5,
            communication_rating: 5,
            creative_freedom_rating: 4,
            professionalism_rating: 5,
            would_work_again: true,
            review_title: 'Amazing partnership!',
            review_text: 'Nike was incredibly professional and gave me complete creative freedom. Payment was fast and the campaign performed amazingly well.',
            pros: ['Fast payment', 'Creative freedom', 'Professional team'],
            cons: ['Approval process was a bit long'],
            payment_amount: 8500,
            campaign_duration_days: 30,
            is_verified_collaboration: true,
            review_status: 'published',
            helpful_count: 24,
            created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
            updated_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          },
        ];

        setBrand(mockBrand);
        setQualityScore(mockQualityScore);
        setReviews(mockReviews);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch brand details');
      } finally {
        setLoading(false);
      }
    };

    if (brandId) {
      fetchBrandDetails();
    }
  }, [brandId]);

  return {
    brand,
    qualityScore,
    reviews,
    loading,
    error,
  };
}
