import React, { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { Navigation } from '../components/Navigation';
import { useAuth } from '../context/AuthContext';
import { comprehensiveSeeder } from '../utils/comprehensiveSeeder';
import {
  Database,
  Users,
  Package,
  Video,
  ShoppingCart,
  Zap,
  CheckCircle,
  XCircle,
  Loader2,
  Play,
  RotateCcw,
  Store,
  Sparkles,
  TrendingUp
} from 'lucide-react';

interface DataConnectionPageProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const DataConnectionPage: React.FC<DataConnectionPageProps> = ({
  currentPage,
  onPageChange
}) => {
  const { user } = useAuth();
  const [seeding, setSeeding] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'error';
    message: string;
  }>({ type: 'idle', message: '' });

  const handleSeedData = async () => {
    setSeeding(true);
    setStatus({ type: 'idle', message: 'Seeding data...' });

    const result = await comprehensiveSeeder.seedAll();

    if (result.success) {
      setStatus({
        type: 'success',
        message: 'Successfully seeded database with sample data! Your mall is now open for business. 🎉'
      });
    } else {
      setStatus({
        type: 'error',
        message: 'Failed to seed data. Check console for errors.'
      });
    }

    setSeeding(false);
  };

  const handleClearData = async () => {
    if (!confirm('Are you sure you want to clear all seeded data?')) return;

    setClearing(true);
    setStatus({ type: 'idle', message: 'Clearing data...' });

    const result = await comprehensiveSeeder.clearAll();

    if (result.success) {
      setStatus({
        type: 'success',
        message: 'Successfully cleared all seeded data.'
      });
    } else {
      setStatus({
        type: 'error',
        message: 'Failed to clear data. Check console for errors.'
      });
    }

    setClearing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-24">
      <PageHeader
        title="Activate Platform"
        showBack
        onBack={() => onPageChange('profile')}
      />

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl shadow-2xl p-8 text-white">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Power Up Your Platform</h1>
              <p className="text-white/90 text-lg">
                Transform from demo to live marketplace
              </p>
            </div>
          </div>
          <p className="text-white/80">
            You've built the infrastructure. Now it's time to turn on the lights, stock the shelves,
            and invite customers. This will populate your database with realistic vendors, products,
            creators, and content.
          </p>
        </div>

        {/* What Gets Seeded */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-500" />
            What Gets Populated
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <Store className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                <h3 className="font-bold text-gray-900 dark:text-white">5 Vendors</h3>
              </div>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Nike (Enterprise)</li>
                <li>• Zara (Large Brand)</li>
                <li>• Indie Fashion Co (Small Business)</li>
                <li>• Beauty Lab (Medium Brand)</li>
                <li>• Home Studio Designs (Small)</li>
              </ul>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                <h3 className="font-bold text-gray-900 dark:text-white">4 Creators</h3>
              </div>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Sarah Chen (Fashion, 125K followers)</li>
                <li>• Marcus Johnson (Streetwear, 89K)</li>
                <li>• Priya Sharma (Beauty, 203K)</li>
                <li>• Alex Rivera (Home Decor, 67K)</li>
              </ul>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <Package className="w-6 h-6 text-green-600 dark:text-green-400" />
                <h3 className="font-bold text-gray-900 dark:text-white">15+ Products</h3>
              </div>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Fashion: Shoes, Blazers, Dresses</li>
                <li>• Beauty: Serums, Lipsticks, Masks</li>
                <li>• Home: Wall Art, Vases, Blankets</li>
                <li>• Complete with pricing & inventory</li>
              </ul>
            </div>

            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <Video className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                <h3 className="font-bold text-gray-900 dark:text-white">5 Videos</h3>
              </div>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Fashion hauls & reviews</li>
                <li>• Beauty routines</li>
                <li>• Home makeovers</li>
                <li>• All shoppable with product tags</li>
              </ul>
            </div>

            <div className="bg-pink-50 dark:bg-pink-900/20 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <ShoppingCart className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                <h3 className="font-bold text-gray-900 dark:text-white">Sample Carts</h3>
              </div>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Pre-populated shopping carts</li>
                <li>• Multiple items per user</li>
                <li>• Ready to checkout</li>
                <li>• Test complete purchase flow</li>
              </ul>
            </div>

            <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                <h3 className="font-bold text-gray-900 dark:text-white">Engagement Metrics</h3>
              </div>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Realistic view counts</li>
                <li>• Like/comment/share data</li>
                <li>• Follower counts</li>
                <li>• Full analytics ready</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Status Message */}
        {status.message && (
          <div
            className={`rounded-xl p-4 flex items-start gap-3 ${
              status.type === 'success'
                ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                : status.type === 'error'
                ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                : 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
            }`}
          >
            {status.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
            ) : status.type === 'error' ? (
              <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            ) : (
              <Loader2 className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5 animate-spin" />
            )}
            <div>
              <p
                className={`font-medium ${
                  status.type === 'success'
                    ? 'text-green-900 dark:text-green-100'
                    : status.type === 'error'
                    ? 'text-red-900 dark:text-red-100'
                    : 'text-blue-900 dark:text-blue-100'
                }`}
              >
                {status.message}
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={handleSeedData}
            disabled={seeding || clearing}
            className="py-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] tesla-transition shadow-lg flex items-center justify-center gap-3"
          >
            {seeding ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Populating Database...
              </>
            ) : (
              <>
                <Play className="w-6 h-6" />
                Activate Platform
              </>
            )}
          </button>

          <button
            onClick={handleClearData}
            disabled={seeding || clearing}
            className="py-6 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] tesla-transition shadow-lg flex items-center justify-center gap-3"
          >
            {clearing ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Clearing Data...
              </>
            ) : (
              <>
                <RotateCcw className="w-6 h-6" />
                Reset Data
              </>
            )}
          </button>
        </div>

        {/* Next Steps */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            After Activation
          </h2>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-purple-600 dark:text-purple-400 font-bold">1</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Browse the Marketplace</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Visit the marketplace to see 15+ products from 5 different vendors
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 dark:text-blue-400 font-bold">2</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Watch Creator Content</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Explore video feed with shoppable content from 4 verified creators
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-green-600 dark:text-green-400 font-bold">3</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Test Shopping Flow</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Add products to cart and complete a full checkout process
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-orange-600 dark:text-orange-400 font-bold">4</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Try Vendor Dashboard</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Manage products, view analytics, and handle inventory
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-pink-600 dark:text-pink-400 font-bold">5</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Run System Tests</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Verify all features with the comprehensive testing dashboard
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-3 gap-4">
          <button
            onClick={() => onPageChange('marketplace')}
            className="p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition-all text-left group"
          >
            <Package className="w-8 h-8 text-purple-600 mb-2" />
            <p className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors">
              View Marketplace →
            </p>
          </button>

          <button
            onClick={() => onPageChange('feeds')}
            className="p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition-all text-left group"
          >
            <Video className="w-8 h-8 text-blue-600 mb-2" />
            <p className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
              Browse Content →
            </p>
          </button>

          <button
            onClick={() => onPageChange('vendor-dashboard')}
            className="p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition-all text-left group"
          >
            <Store className="w-8 h-8 text-green-600 mb-2" />
            <p className="font-semibold text-gray-900 dark:text-white group-hover:text-green-600 transition-colors">
              Vendor Tools →
            </p>
          </button>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 glass-nav border-t border-gray-100 shadow-premium backdrop-premium">
        <Navigation currentPage={currentPage} onPageChange={onPageChange} />
      </div>
    </div>
  );
};
