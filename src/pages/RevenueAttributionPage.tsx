import React from 'react';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import RevenueAttributionDashboard from '../components/RevenueAttributionDashboard';
import { Navigation } from '../components/Navigation';

interface RevenueAttributionPageProps {
  onBack?: () => void;
  onPageChange?: (page: string) => void;
}

export default function RevenueAttributionPage({ onBack, onPageChange }: RevenueAttributionPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <PageHeader
        title="Revenue Attribution"
        onBack={onBack}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Automatic Revenue Attribution</h1>
          <p className="text-gray-600">
            Every conversion automatically splits 60% Brand / 25% Creator / 15% Cloner Network
          </p>
        </div>

        <RevenueAttributionDashboard />
      </div>

      {onPageChange && (
        <Navigation
          activePage="revenue-attribution"
          onNavigate={onPageChange}
        />
      )}
    </div>
  );
}
