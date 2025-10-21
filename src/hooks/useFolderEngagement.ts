export interface FolderEngagementScore {
  score: number;
  metrics: {
    totalViews: number;
    uniqueViewers: number;
    videoSaves: number;
    commentsAndShares: number;
    purchasesViaTags: number;
    peerRecommendations: number;
    folderReopened: number;
  };
  breakdown: {
    viewsContribution: number;
    uniqueViewersContribution: number;
    savesContribution: number;
    socialContribution: number;
    purchasesContribution: number;
    recommendationsContribution: number;
    reopenedContribution: number;
  };
}

export const useFolderEngagement = (folderId: string): FolderEngagementScore => {
  // Mock data for demonstration
  return {
    score: 85,
    metrics: {
      totalViews: 15420,
      uniqueViewers: 8750,
      videoSaves: 1250,
      commentsAndShares: 890,
      purchasesViaTags: 45,
      peerRecommendations: 125,
      folderReopened: 320
    },
    breakdown: {
      viewsContribution: 0.15,
      uniqueViewersContribution: 0.18,
      savesContribution: 0.16,
      socialContribution: 0.14,
      purchasesContribution: 0.22,
      recommendationsContribution: 0.08,
      reopenedContribution: 0.07
    }
  };
};
