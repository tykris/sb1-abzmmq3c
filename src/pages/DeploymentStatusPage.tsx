import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, Rocket, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import DeploymentStatusChecker from '../components/DeploymentStatusChecker';

const DeploymentStatusPage: React.FC = () => {
  const [deployId, setDeployId] = useState<string>('deploy-123456789');
  const [finalStatus, setFinalStatus] = useState<string | null>(null);

  // Set demo deploy ID on mount
  useEffect(() => {
    // Use a demo ID for demonstration
    setDeployId('deploy-123456789');
  }, []);

  // Memoize the status change handler
  const handleStatusChange = useCallback((status: string) => {
    setFinalStatus(status);
  }, []);

  // Memoize the status message to prevent unnecessary re-renders
  const getStatusMessage = useCallback(() => {
    switch (finalStatus) {
      case 'ready':
        return {
          icon: <CheckCircle className="h-8 w-8 text-green-500" />,
          title: 'Deployment Successful!',
          message: 'Your site has been successfully deployed and is now live.'
        };
      case 'failed':
        return {
          icon: <XCircle className="h-8 w-8 text-red-500" />,
          title: 'Deployment Failed',
          message: 'There was an error during the deployment process. Please check the logs for details.'
        };
      case 'canceled':
        return {
          icon: <AlertTriangle className="h-8 w-8 text-yellow-500" />,
          title: 'Deployment Canceled',
          message: 'The deployment process was canceled.'
        };
      default:
        return {
          icon: <Rocket className="h-8 w-8 text-blue-500" />,
          title: 'Deployment in Progress',
          message: 'Your site is currently being deployed. This may take a few minutes.'
        };
    }
  }, [finalStatus]);

  const statusInfo = getStatusMessage();

  return (
    <div className="min-h-screen bg-white text-gray-900 pb-16 md:pb-0 md:pt-16">
      <PageHeader
        title="Deployment Status"
        onBack={() => window.history.back()}
      />
      
      <div className="max-w-4xl mx-auto p-4">
        <div className="flex flex-col items-center text-center mb-8">
          {statusInfo.icon}
          <h2 className="text-2xl font-bold mt-4 mb-2">{statusInfo.title}</h2>
          <p className="text-gray-400 max-w-md">{statusInfo.message}</p>
        </div>
        
        <DeploymentStatusChecker 
          deployId={deployId}
          onStatusChange={handleStatusChange}
        />
        
        <div className="mt-8 bg-white/95 rounded-xl p-6">
          <h3 className="text-white font-medium mb-4">What happens next?</h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <div className="bg-blue-500/20 rounded-full p-1 mr-3 mt-0.5">
                <CheckCircle className="h-4 w-4 text-blue-500" />
              </div>
              <span className="text-gray-300">
                Once deployment is complete, your site will be available at the provided URL
              </span>
            </li>
            <li className="flex items-start">
              <div className="bg-blue-500/20 rounded-full p-1 mr-3 mt-0.5">
                <CheckCircle className="h-4 w-4 text-blue-500" />
              </div>
              <span className="text-gray-300">
                You can claim your site to transfer it to your own Netlify account
              </span>
            </li>
            <li className="flex items-start">
              <div className="bg-blue-500/20 rounded-full p-1 mr-3 mt-0.5">
                <CheckCircle className="h-4 w-4 text-blue-500" />
              </div>
              <span className="text-gray-300">
                Your deployment will remain available even after you close this page
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DeploymentStatusPage;