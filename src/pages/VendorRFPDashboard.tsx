import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { VendorRFPConsole } from '../components/VendorRFPConsole';

export const VendorRFPDashboard: React.FC = () => {
  const vendorId = 'demo-vendor-123';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <PageHeader
        title="Vendor Portal"
        subtitle="Manage RFPs and submit offers"
      />

      <VendorRFPConsole vendorId={vendorId} />
    </div>
  );
};
