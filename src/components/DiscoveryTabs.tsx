import React, { useState } from 'react';
import { Search, TrendingUp, MapPin, Globe, Folder, Compass } from 'lucide-react';
import CulturalHeatmap from './CulturalHeatmap';
import EngagementScoreExplainer from './EngagementScoreExplainer';

const DiscoveryTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'heatmap'>('heatmap');

  return (
    <div className="space-y-6">
      {/* Engagement Score Explainer */}
      <EngagementScoreExplainer />

      {/* Tab Content */}
      <CulturalHeatmap />
    </div>
  );
};

export default DiscoveryTabs;