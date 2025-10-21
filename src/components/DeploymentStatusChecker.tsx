import React, { useState, useEffect, useCallback, memo } from 'react';
import { useDeploymentStatus } from '../hooks/useDeploymentStatus';
import { Loader2, CheckCircle, XCircle, ExternalLink, Copy, AlertCircle } from 'lucide-react';

interface Props {
  deployId: string;
  onStatusChange?: (status: string) => void;
}

const DeploymentStatusChecker: React.FC<Props> = ({ deployId, onStatusChange }) => {
  const { status, isLoading, error, checkDeploymentStatus } = useDeploymentStatus(deployId);
  const [checkInterval, setCheckInterval] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  // Memoize the status check function to prevent unnecessary re-renders
  const checkStatus = useCallback(() => {
    checkDeploymentStatus(deployId);
  }, [deployId, checkDeploymentStatus]);

  // Set up polling with cleanup
  useEffect(() => {
    // Initial check
    checkStatus();
    
    // Start polling for status updates with a more efficient interval
    const intervalId = window.setInterval(checkStatus, 5000); // Check every 5 seconds
    
    setCheckInterval(intervalId);
    
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [deployId, checkStatus]);

  // Stop polling once we have a final status
  useEffect(() => {
    if (status && ['ready', 'failed', 'canceled'].includes(status.status)) {
      if (checkInterval) {
        clearInterval(checkInterval);
        setCheckInterval(null);
      }
      
      if (onStatusChange) {
        onStatusChange(status.status);
      }
    }
  }, [status, checkInterval, onStatusChange]);

  const copyToClipboard = useCallback((text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  const getStatusColor = useCallback(() => {
    if (!status) return 'bg-gray-500';
    
    switch (status.status) {
      case 'ready':
        return 'bg-green-500';
      case 'failed':
      case 'canceled':
        return 'bg-red-500';
      case 'building':
      case 'pending':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  }, [status]);

  const getStatusIcon = useCallback(() => {
    if (isLoading || !status || ['building', 'pending'].includes(status.status)) {
      return <Loader2 className="h-5 w-5 animate-spin" />;
    }
    
    switch (status.status) {
      case 'ready':
        return <CheckCircle className="h-5 w-5" />;
      case 'failed':
      case 'canceled':
        return <XCircle className="h-5 w-5" />;
      default:
        return <AlertCircle className="h-5 w-5" />;
    }
  }, [isLoading, status]);

  const formatTime = useCallback((seconds?: number) => {
    if (!seconds) return '0s';
    
    if (seconds < 60) {
      return `${seconds}s`;
    }
    
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    
    return `${minutes}m ${remainingSeconds}s`;
  }, []);

  return (
    <div className="bg-gray-900/50 backdrop-blur-lg rounded-xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-medium flex items-center">
          {getStatusIcon()}
          <span className="ml-2">Deployment Status</span>
        </h3>
        <div className={`${getStatusColor()} text-white text-xs px-2 py-1 rounded-full`}>
          {status?.status || 'Checking...'}
        </div>
      </div>
      
      {error ? (
        <div className="bg-red-500/10 text-red-500 p-4 rounded-lg mb-4">
          <p className="flex items-start">
            <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-gray-800/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-gray-400 text-sm">Deployment ID</span>
              <div className="flex items-center">
                <span className="text-white text-sm font-mono mr-2">{deployId.substring(0, 8)}...</span>
                <button 
                  onClick={() => copyToClipboard(deployId)}
                  className="text-gray-400 hover:text-white"
                >
                  {copied ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>
            
            {status?.deploy_time && (
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Deploy Time</span>
                <span className="text-white text-sm">{formatTime(status.deploy_time)}</span>
              </div>
            )}
          </div>
          
          {status?.url && status.status === 'ready' && (
            <div className="bg-green-500/10 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-green-500 font-medium">Site is live!</span>
                <a 
                  href={status.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-green-500 hover:text-green-400 flex items-center"
                >
                  <span className="mr-1">Visit</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
              <div className="flex items-center">
                <span className="text-gray-300 text-sm font-mono mr-2 truncate">{status.url}</span>
                <button 
                  onClick={() => copyToClipboard(status.url)}
                  className="text-gray-400 hover:text-white"
                >
                  {copied ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>
          )}
          
          {status?.claim_url && !status.claimed && (
            <div className="bg-blue-500/10 rounded-lg p-4">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-blue-500 font-medium mb-2">Claim your site</p>
                  <p className="text-gray-300 text-sm mb-3">
                    Transfer this deployment to your own Netlify account to manage it directly.
                  </p>
                  <a 
                    href={status.claim_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium inline-flex items-center"
                  >
                    Claim Site
                    <ExternalLink className="h-4 w-4 ml-2" />
                  </a>
                </div>
              </div>
            </div>
          )}
          
          {status?.error && (
            <div className="bg-red-500/10 rounded-lg p-4">
              <div className="flex items-start">
                <XCircle className="h-5 w-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-500 font-medium mb-1">Deployment Failed</p>
                  <p className="text-gray-300 text-sm">{status.error}</p>
                </div>
              </div>
            </div>
          )}
          
          {(status?.status === 'building' || status?.status === 'pending') && (
            <div className="bg-yellow-500/10 rounded-lg p-4">
              <div className="flex items-center">
                <Loader2 className="h-5 w-5 text-yellow-500 animate-spin mr-2" />
                <span className="text-yellow-500">
                  {status.status === 'building' ? 'Building your site...' : 'Waiting to start build...'}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Use memo to prevent unnecessary re-renders
export default memo(DeploymentStatusChecker);