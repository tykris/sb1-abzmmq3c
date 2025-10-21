import React from 'react';
import WalletAPIDashboard from '../components/WalletAPIDashboard';
import { Navigation } from '../components/Navigation';

export default function WalletAPIPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pb-24">
      <WalletAPIDashboard />
      <Navigation />
    </div>
  );
}
