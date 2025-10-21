import { useState } from 'react';

interface DeepLinkOptions {
  expiresInDays?: number;
  isPublic?: boolean;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  trackingParams?: Record<string, any>;
}

export const useDeepLinkGenerator = () => {
  const [isLoading, setIsLoading] = useState(false);

  const generateLink = async (
    type: string,
    id: string,
    options: DeepLinkOptions = {}
  ): Promise<string> => {
    setIsLoading(true);

    try {
      const baseUrl = window.location.origin;
      const path = `/${type}/${id}`;

      const params = new URLSearchParams();

      if (options.utmSource) params.append('utm_source', options.utmSource);
      if (options.utmMedium) params.append('utm_medium', options.utmMedium);
      if (options.utmCampaign) params.append('utm_campaign', options.utmCampaign);

      if (options.trackingParams) {
        Object.entries(options.trackingParams).forEach(([key, value]) => {
          params.append(key, String(value));
        });
      }

      const queryString = params.toString();
      const link = `${baseUrl}${path}${queryString ? `?${queryString}` : ''}`;

      return link;
    } finally {
      setIsLoading(false);
    }
  };

  const generateFolderLink = (folderId: string, options?: DeepLinkOptions) => {
    return generateLink('folder', folderId, options);
  };

  const generateHighlightLink = (highlightId: string, options?: DeepLinkOptions) => {
    return generateLink('highlight', highlightId, options);
  };

  const generateVideoLink = (videoId: string, options?: DeepLinkOptions) => {
    return generateLink('video', videoId, options);
  };

  const generateContentLink = (contentId: string, options?: DeepLinkOptions) => {
    return generateLink('content', contentId, options);
  };

  return {
    generateFolderLink,
    generateHighlightLink,
    generateVideoLink,
    generateContentLink,
    isLoading
  };
};
