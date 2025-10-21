import { useState, useEffect } from 'react';
import {
  CulturalAmbassador,
  AmbassadorApplication,
  AmbassadorReview,
  ReviewStatus,
  FinalDecision,
  RequiredChange
} from '../types/culturalSensitivity';

export function useCulturalAmbassador() {
  const [ambassadorProfile, setAmbassadorProfile] = useState<CulturalAmbassador | null>(null);
  const [pendingReviews, setPendingReviews] = useState<AmbassadorReview[]>([]);
  const [completedReviews, setCompletedReviews] = useState<AmbassadorReview[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAmbassadorData();
  }, []);

  const loadAmbassadorData = async () => {
    setIsLoading(true);
    setAmbassadorProfile({
      id: '1',
      user_id: 'user-1',
      cultural_backgrounds: ['Japanese', 'East Asian'],
      expertise_level: 'academic',
      language_proficiency: ['English', 'Japanese'],
      verification_status: 'verified',
      community_trust_score: 95,
      total_reviews: 47,
      average_response_time: 3,
      created_at: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
      verified_at: new Date(Date.now() - 85 * 24 * 60 * 60 * 1000).toISOString()
    });

    setPendingReviews([
      {
        id: '1',
        pov_id: 'pov-1',
        creator_id: 'creator-1',
        ambassador_id: '1',
        review_status: 'pending',
        required_changes: {},
        recommended_modules: [],
        mentorship_recommended: false,
        assigned_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
      }
    ]);

    setCompletedReviews([]);
    setIsLoading(false);
  };

  const applyToBeAmbassador = async (application: AmbassadorApplication): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  };

  const startReview = async (reviewId: string): Promise<boolean> => {
    setPendingReviews(prev =>
      prev.map(r =>
        r.id === reviewId ? { ...r, review_status: 'in_review' as ReviewStatus } : r
      )
    );
    return true;
  };

  const submitReview = async (
    reviewId: string,
    decision: FinalDecision,
    culturalAccuracy: number,
    historicalAccuracy: number,
    contextualAppropriate: boolean,
    respectfulRepresentation: boolean,
    educationalValue: number,
    detailedFeedback: string,
    requiredChanges: Record<string, RequiredChange>,
    recommendedModules: string[],
    mentorshipRecommended: boolean
  ): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const reviewToComplete = pendingReviews.find(r => r.id === reviewId);
    if (reviewToComplete) {
      const completedReview: AmbassadorReview = {
        ...reviewToComplete,
        review_status: 'completed',
        final_decision: decision,
        cultural_accuracy: culturalAccuracy,
        historical_accuracy: historicalAccuracy,
        contextual_appropriate: contextualAppropriate,
        respectful_representation: respectfulRepresentation,
        educational_value: educationalValue,
        detailed_feedback: detailedFeedback,
        required_changes: requiredChanges,
        recommended_modules: recommendedModules,
        mentorship_recommended: mentorshipRecommended,
        completed_at: new Date().toISOString()
      };

      setPendingReviews(prev => prev.filter(r => r.id !== reviewId));
      setCompletedReviews(prev => [completedReview, ...prev]);

      if (ambassadorProfile) {
        setAmbassadorProfile({
          ...ambassadorProfile,
          total_reviews: ambassadorProfile.total_reviews + 1
        });
      }
    }

    return true;
  };

  const getReviewDetails = (reviewId: string) => {
    const review = [...pendingReviews, ...completedReviews].find(r => r.id === reviewId);
    return review;
  };

  return {
    ambassadorProfile,
    pendingReviews,
    completedReviews,
    isLoading,
    applyToBeAmbassador,
    startReview,
    submitReview,
    getReviewDetails,
    refreshData: loadAmbassadorData
  };
}
