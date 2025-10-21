import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Users,
  ShoppingCart,
  DollarSign,
  Eye,
  MousePointer,
  Package,
  CreditCard,
  ArrowUp,
  ArrowDown,
  BarChart3,
  PieChart,
  Activity,
} from 'lucide-react';
import { analyticsService, ConversionFunnelStep, UserJourneyEvent } from '../services/analyticsService';

interface AnalyticsDashboardProps {
  userId?: string;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ userId }) => {
  const [conversionFunnel, setConversionFunnel] = useState<ConversionFunnelStep[]>([]);
  const [userJourney, setUserJourney] = useState<UserJourneyEvent[]>([]);
  const [topProducts, setTopProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState<'funnel' | 'journey' | 'products'>('funnel');

  useEffect(() => {
    loadAnalytics();
  }, [userId]);

  const loadAnalytics = async () => {
    setIsLoading(true);
    try {
      const [funnel, journey, products] = await Promise.all([
        analyticsService.getConversionFunnel(userId),
        userId ? analyticsService.getUserJourney(userId) : Promise.resolve([]),
        analyticsService.getTopProducts(),
      ]);

      setConversionFunnel(funnel);
      setUserJourney(journey);
      setTopProducts(products);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStepIcon = (step: string) => {
    switch (step) {
      case 'quiz_started':
        return Activity;
      case 'quiz_completed':
        return BarChart3;
      case 'product_viewed':
        return Eye;
      case 'product_clicked':
        return MousePointer;
      case 'add_to_cart':
        return ShoppingCart;
      case 'checkout_started':
        return Package;
      case 'purchase_completed':
        return CreditCard;
      default:
        return Activity;
    }
  };

  const getStepLabel = (step: string) => {
    return step
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const formatDuration = (ms?: number) => {
    if (!ms) return '-';
    const seconds = Math.floor(ms / 1000);
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    return `${minutes}m ${seconds % 60}s`;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const totalEvents = conversionFunnel[0]?.count || 0;
  const completedPurchases = conversionFunnel[conversionFunnel.length - 1]?.count || 0;
  const overallConversion = totalEvents > 0 ? (completedPurchases / totalEvents) * 100 : 0;

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Analytics Dashboard</h2>
            <p className="text-purple-100">Track your quiz and shopping performance</p>
          </div>
          <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
            <BarChart3 className="w-10 h-10" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8" />
              <span className="text-2xl font-bold">{totalEvents}</span>
            </div>
            <p className="text-sm text-purple-100">Total Sessions</p>
          </div>
          <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8" />
              <span className="text-2xl font-bold">{Math.round(overallConversion)}%</span>
            </div>
            <p className="text-sm text-purple-100">Conversion Rate</p>
          </div>
          <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-8 h-8" />
              <span className="text-2xl font-bold">{completedPurchases}</span>
            </div>
            <p className="text-sm text-purple-100">Purchases</p>
          </div>
        </div>
      </motion.div>

      <div className="bg-white rounded-3xl shadow-premium p-6">
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setSelectedMetric('funnel')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedMetric === 'funnel'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Conversion Funnel
          </button>
          {userId && (
            <button
              onClick={() => setSelectedMetric('journey')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedMetric === 'journey'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              User Journey
            </button>
          )}
          <button
            onClick={() => setSelectedMetric('products')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedMetric === 'products'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Top Products
          </button>
        </div>

        {selectedMetric === 'funnel' && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Conversion Funnel</h3>
            {conversionFunnel.map((step, index) => {
              const Icon = getStepIcon(step.step);
              const isLast = index === conversionFunnel.length - 1;

              return (
                <div key={step.step}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-200"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="bg-purple-100 rounded-xl p-3">
                          <Icon className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{getStepLabel(step.step)}</h4>
                          <p className="text-sm text-gray-600">{step.count} users</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-purple-600">{step.percentage}%</div>
                        {step.dropoff > 0 && (
                          <div className="flex items-center gap-1 text-sm text-red-600">
                            <ArrowDown className="w-4 h-4" />
                            {step.dropoff}% dropoff
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="relative pt-2">
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${step.percentage}%` }}
                          transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                          className="h-full bg-gradient-to-r from-purple-600 to-blue-600"
                        />
                      </div>
                    </div>
                  </motion.div>

                  {!isLast && (
                    <div className="flex justify-center my-2">
                      <div className="w-0.5 h-6 bg-gray-300" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {selectedMetric === 'journey' && userId && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">User Journey</h3>
            {userJourney.length === 0 ? (
              <div className="text-center py-8 text-gray-600">No journey data available</div>
            ) : (
              <div className="space-y-3">
                {userJourney.map((event, index) => {
                  const Icon = getStepIcon(event.eventType);
                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl"
                    >
                      <div className="bg-purple-100 rounded-lg p-2">
                        <Icon className="w-5 h-5 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{getStepLabel(event.eventType)}</h4>
                        <p className="text-sm text-gray-600">
                          {new Date(event.timestamp).toLocaleString()}
                        </p>
                        {event.metadata && Object.keys(event.metadata).length > 0 && (
                          <div className="mt-2 text-xs text-gray-500">
                            {Object.entries(event.metadata)
                              .slice(0, 3)
                              .map(([key, value]) => (
                                <span key={key} className="mr-3">
                                  {key}: {String(value)}
                                </span>
                              ))}
                          </div>
                        )}
                      </div>
                      {event.duration && (
                        <div className="text-sm text-gray-600">{formatDuration(event.duration)}</div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {selectedMetric === 'products' && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Top Products</h3>
            {topProducts.length === 0 ? (
              <div className="text-center py-8 text-gray-600">No product data available</div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {topProducts.map((product, index) => (
                  <motion.div
                    key={product.productId}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="bg-white rounded-xl p-3 shadow-sm">
                          <Package className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">Product {product.productId}</h4>
                          <p className="text-sm text-gray-600">#{index + 1} Most Viewed</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-purple-600">
                        <ArrowUp className="w-5 h-5" />
                        <span className="text-2xl font-bold">{product.count}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>Total Interactions</span>
                      <span className="font-semibold">{product.count} events</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8"
      >
        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <PieChart className="w-6 h-6 text-purple-600" />
          Analytics Insights
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {conversionFunnel[1]?.percentage || 0}%
            </div>
            <p className="text-gray-600">Quiz Completion Rate</p>
          </div>
          <div className="bg-white rounded-2xl p-6">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {conversionFunnel[4]?.percentage || 0}%
            </div>
            <p className="text-gray-600">Add to Cart Rate</p>
          </div>
          <div className="bg-white rounded-2xl p-6">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {Math.round(overallConversion)}%
            </div>
            <p className="text-gray-600">Purchase Conversion</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
