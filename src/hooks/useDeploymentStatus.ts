import { useState, useCallback } from 'react';

interface DeploymentStatus {
  status: 'pending' | 'building' | 'ready' | 'failed' | 'canceled';
  url?: string;
  claim_url?: string;
  claimed?: boolean;
  deploy_time?: number;
  error?: string;
}

export const useDeploymentStatus = (initialDeployId: string) => {
  const [status, setStatus] = useState<DeploymentStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkDeploymentStatus = useCallback(async (deployId: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const mockStatus: DeploymentStatus = {
        status: 'ready',
        url: `https://deploy-${deployId}.netlify.app`,
        claimed: false,
        deploy_time: 45,
      };

      setStatus(mockStatus);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to check deployment status');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    status,
    isLoading,
    error,
    checkDeploymentStatus
  };
};
