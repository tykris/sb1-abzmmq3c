import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Eye, ShoppingBag, DollarSign, Users, Target, Zap, ArrowRight, Clock } from 'lucide-react';
import { useInteractionTracker } from '../hooks/useInteractionTracker';
import { useAppContext } from '../context/AppContext';

interface FunnelStage {
  stage: 'impression' | 'tag_view' | 'product_view' | 'clone_attempt' | 'purchase';
  count: number;
  conversionRate: number;
  revenue?: number;
  averageTime?: number; // seconds
}

interface ConversionFunnelData {
  contentId: string;
  contentTitle: string;
  totalImpressions: number;
  funnelStages: FunnelStage[];
  topPerformingTags: TagPerformance[];
  timeToConversion: number;
  dropOffPoints: string[];
  revenueAttribution: number;
}

interface TagPerformance {
  tagId: string;
  productName: string;
  brand: string;
  impressions: number;
  clicks: number;
  clones: number;
  purchases: number;
  revenue: number;
  conversionRate: number;
}

interface ConversionFunnelDashboardProps {
  creatorId?: string;
  contentId?: string;
  timeframe?: 'day' | 'week' | 'month';
  className?: string;
}

export const ConversionFunnelDashboard: React.FC<ConversionFunnelDashboardProps> = ({
  creatorId,
  contentId,
  timeframe = 'week',
  className = ''
}) => {
  const [funnelData, setFunnelData] = useState<ConversionFunnelData[]>([]);
  const [selectedContent, setSelectedContent] = useState<ConversionFunnelData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeView, setActiveView] = useState<'overview' | 'detailed' | 'optimization'>('overview');

  const { state } = useAppContext();

  useEffect(() => {
    loadFunnelData();
  }, [creatorId, timeframe]);

  const loadFunnelData = async () => {
    setIsLoading(true);
    
    // Simulate loading analytics data
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const mockFunnelData: ConversionFunnelData[] = [
      {
        contentId: 'pov_milan_backstage',
        contentTitle: 'Milan Fashion Week - Backstage Prep',
        totalImpressions: 15420,
        funnelStages: [
          { stage: 'impression', count: 15420, conversionRate: 100 },
          { stage: 'tag_view', count: 2890, conversionRate: 18.7, averageTime: 12 },
          { stage: 'product_view', count: 1245, conversionRate: 43.1, averageTime: 28 },
          { stage: 'clone_attempt', count: 234, conversionRate: 18.8, averageTime: 45 },
          { stage: 'purchase', count: 89, conversionRate: 38.0, revenue: 24670 }
        ],
        topPerformingTags: [
          {
            tagId: 'tag_blazer',
            productName: 'Minimalist Blazer',
            brand: 'Prada',
            impressions: 2890,
            clicks: 1245,
            clones: 156,
            purchases: 45,
            revenue: 54000,
            conversionRate: 3.6
          },
          {
            tagId: 'tag_bag',
            productName: 'Structured Handbag',
            brand: 'Bottega Veneta',
            impressions: 2456,
            clicks: 890,
            clones: 78,
            purchases: 23,
            revenue: 41400,
            conversionRate: 2.6
          }
        ],
        timeToConversion: 156, // seconds
        dropOffPoints: ['Product page load time', 'Size selection'],
        revenueAttribution: 24670
      },
      {
        contentId: 'pov_tokyo_rooftop',
        contentTitle: 'Tokyo Rooftop Dinner Aesthetic',
        totalImpressions: 12100,
        funnelStages: [
          { stage: 'impression', count: 12100, conversionRate: 100 },
          { stage: 'tag_view', count: 1890, conversionRate: 15.6, averageTime: 8 },
          { stage: 'product_view', count: 756, conversionRate: 40.0, averageTime: 22 },
          { stage: 'clone_attempt', count: 134, conversionRate: 17.7, averageTime: 38 },
          { stage: 'purchase', count: 67, conversionRate: 50.0, revenue: 8940 }
        ],
        topPerformingTags: [
          {
            tagId: 'tag_dinnerware',
            productName: 'Ceramic Dinnerware Set',
            brand: 'Muji',
            impressions: 1890,
            clicks: 756,
            clones: 89,
            purchases: 34,
            revenue: 4080,
            conversionRate: 4.5
          }
        ],
        timeToConversion: 98,
        dropOffPoints: ['Shipping cost visibility'],
        revenueAttribution: 8940
      }
    ];

    setFunnelData(mockFunnelData);
    if (contentId) {
      const selected = mockFunnelData.find(d => d.contentId === contentId);
      setSelectedContent(selected || null);
    } else {
      setSelectedContent(mockFunnelData[0]);
    }
    
    setIsLoading(false);
  };

  const getStageIcon = (stage: FunnelStage['stage']) => {
    switch (stage) {
      case 'impression': return Eye;
      case 'tag_view': return Target;
      case 'product_view': return ShoppingBag;
      case 'clone_attempt': return Zap;
      case 'purchase': return DollarSign;
    }
  };

  const getStageColor = (stage: FunnelStage['stage']) => {
    switch (stage) {
      case 'impression': return 'from-blue-500 to-cyan-500';
      case 'tag_view': return 'from-purple-500 to-blue-500';
      case 'product_view': return 'from-green-500 to-emerald-500';
      case 'clone_attempt': return 'from-orange-500 to-red-500';
      case 'purchase': return 'from-yellow-500 to-orange-500';
    }
  };

  const getStageName = (stage: FunnelStage['stage']) => {
    switch (stage) {
      case 'impression': return 'POV Viewed';
      case 'tag_view': return 'Tag Clicked';
      case 'product_view': return 'Product Viewed';
      case 'clone_attempt': return 'Clone Attempted';
      case 'purchase': return 'Purchase Completed';
    }
  };

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Content Performance Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {funnelData.map((data) => (
          <button
            key={data.contentId}
            onClick={() => setSelectedContent(data)}
            className={`p-6 rounded-2xl border-2 transition-all text-left hover:shadow-lg ${
              selectedContent?.contentId === data.contentId
                ? 'border-purple-500 bg-purple-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <h3 className="font-bold text-gray-900 mb-2">{data.contentTitle}</h3>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center">
                <div className="text-lg font-bold text-blue-600">{data.totalImpressions.toLocaleString()}</div>
                <div className="text-xs text-gray-600">Impressions</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-purple-600">
                  {data.funnelStages.find(s => s.stage === 'purchase')?.count || 0}
                </div>
                <div className="text-xs text-gray-600">Purchases</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-green-600">
                  ${data.revenueAttribution.toLocaleString()}
                </div>
                <div className="text-xs text-gray-600">Revenue</div>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              {((data.funnelStages.find(s => s.stage === 'purchase')?.count || 0) / data.totalImpressions * 100).toFixed(2)}% conversion rate
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderDetailed = () => {
    if (!selectedContent) return null;

    return (
      <div className="space-y-8">
        {/* Funnel Visualization */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">{selectedContent.contentTitle}</h3>
          
          <div className="space-y-4">
            {selectedContent.funnelStages.map((stage, index) => {
              const IconComponent = getStageIcon(stage.stage);
              const isLast = index === selectedContent.funnelStages.length - 1;
              
              return (
                <div key={stage.stage} className="relative">
                  <div className="flex items-center space-x-6">
                    <div className={`w-12 h-12 bg-gradient-to-r ${getStageColor(stage.stage)} rounded-full flex items-center justify-center shadow-lg`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900">{getStageName(stage.stage)}</h4>
                        <div className="flex items-center space-x-4">
                          <span className="text-2xl font-bold text-gray-900">
                            {stage.count.toLocaleString()}
                          </span>
                          {index > 0 && (
                            <span className="text-sm font-medium text-green-600">
                              {stage.conversionRate.toFixed(1)}%
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className={`bg-gradient-to-r ${getStageColor(stage.stage)} h-3 rounded-full transition-all duration-1000`}
                          style={{ width: `${(stage.count / selectedContent.totalImpressions) * 100}%` }}
                        />
                      </div>
                      
                      <div className="flex justify-between text-sm text-gray-600 mt-2">
                        <span>
                          {((stage.count / selectedContent.totalImpressions) * 100).toFixed(1)}% of total impressions
                        </span>
                        {stage.averageTime && (
                          <span>Avg time: {stage.averageTime}s</span>
                        )}
                        {stage.revenue && (
                          <span className="font-medium text-green-600">
                            ${stage.revenue.toLocaleString()} revenue
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {!isLast && (
                    <div className="ml-6 mt-2 mb-2">
                      <ArrowRight className="w-5 h-5 text-gray-400" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Performing Tags */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Top Performing Tags</h3>
          
          <div className="space-y-4">
            {selectedContent.topPerformingTags.map((tag, index) => (
              <div key={tag.tagId} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-center w-8 h-8 bg-purple-100 rounded-full">
                  <span className="font-bold text-purple-600">#{index + 1}</span>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">{tag.productName}</h4>
                      <p className="text-sm text-gray-600">{tag.brand}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">${tag.revenue.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">{tag.conversionRate.toFixed(1)}% conversion</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div className="text-center">
                      <div className="font-medium text-gray-900">{tag.impressions.toLocaleString()}</div>
                      <div className="text-gray-600">Impressions</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-blue-600">{tag.clicks.toLocaleString()}</div>
                      <div className="text-gray-600">Clicks</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-purple-600">{tag.clones}</div>
                      <div className="text-gray-600">Clones</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-green-600">{tag.purchases}</div>
                      <div className="text-gray-600">Purchases</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Optimization Insights */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Optimization Insights</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-50 rounded-xl p-4">
              <h4 className="font-semibold text-red-900 mb-3">Drop-off Points</h4>
              <div className="space-y-2">
                {selectedContent.dropOffPoints.map((point, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm text-red-800">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-green-50 rounded-xl p-4">
              <h4 className="font-semibold text-green-900 mb-3">Performance Metrics</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-green-700">Time to Conversion:</span>
                  <span className="font-medium text-green-900">{selectedContent.timeToConversion}s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-700">Revenue per Impression:</span>
                  <span className="font-medium text-green-900">
                    ${(selectedContent.revenueAttribution / selectedContent.totalImpressions).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-700">Overall Conversion:</span>
                  <span className="font-medium text-green-900">
                    {((selectedContent.funnelStages.find(s => s.stage === 'purchase')?.count || 0) / selectedContent.totalImpressions * 100).toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className={`bg-white rounded-2xl shadow-lg p-8 ${className}`}>
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-3xl shadow-lg p-8 border border-gray-100 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <BarChart3 className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Conversion Funnel Analytics</h2>
            <p className="text-gray-600">Track POV to purchase journey</p>
          </div>
        </div>
        
        {/* Timeframe Selector */}
        <div className="flex bg-gray-100 rounded-lg p-1">
          {[
            { key: 'day', label: 'Day' },
            { key: 'week', label: 'Week' },
            { key: 'month', label: 'Month' }
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => loadFunnelData()}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                timeframe === key
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 mb-6">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'detailed', label: 'Detailed Funnel', icon: Target },
          { id: 'optimization', label: 'Optimization', icon: TrendingUp }
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveView(id as typeof activeView)}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 font-medium transition-colors ${
              activeView === id
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      {activeView === 'overview' && renderOverview()}
      {activeView === 'detailed' && renderDetailed()}
      {activeView === 'optimization' && (
        <div className="text-center py-12">
          <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">Optimization Insights</h3>
          <p className="text-gray-500">AI-powered recommendations coming soon</p>
        </div>
      )}
    </div>
  );
};