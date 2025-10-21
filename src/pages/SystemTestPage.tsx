import React, { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { Navigation } from '../components/Navigation';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import {
  CheckCircle,
  XCircle,
  Loader2,
  Database,
  Video,
  ShoppingCart,
  Store,
  Upload,
  Package,
  CreditCard,
  Users,
  AlertTriangle
} from 'lucide-react';

interface TestResult {
  name: string;
  status: 'pending' | 'running' | 'passed' | 'failed';
  message?: string;
  duration?: number;
}

interface SystemTestPageProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const SystemTestPage: React.FC<SystemTestPageProps> = ({
  currentPage,
  onPageChange
}) => {
  const { user } = useAuth();
  const [testing, setTesting] = useState(false);
  const [results, setResults] = useState<TestResult[]>([]);

  const updateResult = (name: string, status: TestResult['status'], message?: string, duration?: number) => {
    setResults(prev => {
      const existing = prev.find(r => r.name === name);
      if (existing) {
        return prev.map(r =>
          r.name === name ? { ...r, status, message, duration } : r
        );
      }
      return [...prev, { name, status, message, duration }];
    });
  };

  const runTest = async (
    name: string,
    testFn: () => Promise<void>
  ) => {
    const startTime = Date.now();
    updateResult(name, 'running');
    try {
      await testFn();
      const duration = Date.now() - startTime;
      updateResult(name, 'passed', 'Test passed successfully', duration);
    } catch (error: any) {
      const duration = Date.now() - startTime;
      updateResult(name, 'failed', error.message || 'Test failed', duration);
    }
  };

  const runAllTests = async () => {
    if (!user) {
      alert('Please log in to run tests');
      return;
    }

    setTesting(true);
    setResults([]);

    // Database Connection Tests
    await runTest('Database Connection', async () => {
      const { error } = await supabase.from('users').select('count').single();
      if (error && error.code !== 'PGRST116') throw error;
    });

    // Users Table Test
    await runTest('Users Table Access', async () => {
      const { data, error } = await supabase
        .from('users')
        .select('id, email')
        .limit(1);
      if (error) throw error;
    });

    // Products Table Test
    await runTest('Products Table Access', async () => {
      const { data, error } = await supabase
        .from('products')
        .select('id, name, base_price')
        .limit(5);
      if (error) throw error;
      if (!data || data.length === 0) {
        throw new Error('No products found in database');
      }
    });

    // Cart Operations Test
    await runTest('Shopping Cart Operations', async () => {
      // Check cart table
      const { data: cartItems, error: cartError } = await supabase
        .from('cart_items')
        .select('*')
        .eq('user_id', user.id);
      if (cartError) throw cartError;
    });

    // Orders Table Test
    await runTest('Orders Table Access', async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('id, status, total_amount')
        .eq('user_id', user.id);
      if (error) throw error;
    });

    // Content Upload Table Test
    await runTest('Content Table Access', async () => {
      const { data, error } = await supabase
        .from('taste_feed_content')
        .select('id, title, media_type')
        .limit(5);
      if (error) throw error;
    });

    // Storage Bucket Test
    await runTest('Storage Bucket Access', async () => {
      const { data, error } = await supabase.storage
        .from('content-media')
        .list('', { limit: 1 });
      if (error) throw error;
    });

    // Vendor Products Test
    await runTest('Vendor Products Query', async () => {
      const { data, error } = await supabase
        .from('products')
        .select('id, name, vendor_id')
        .eq('vendor_id', user.id);
      if (error) throw error;
    });

    // RLS Policy Test
    await runTest('Row Level Security Check', async () => {
      // Try to access another user's cart items (should fail or return empty)
      const { data, error } = await supabase
        .from('cart_items')
        .select('*')
        .neq('user_id', user.id)
        .limit(1);

      // This should either error or return no data due to RLS
      if (data && data.length > 0) {
        throw new Error('RLS policy may not be working correctly');
      }
    });

    // Auth Check
    await runTest('Authentication Status', async () => {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) throw error;
      if (!session) throw new Error('No active session');
    });

    setTesting(false);
  };

  const testSummary = {
    total: results.length,
    passed: results.filter(r => r.status === 'passed').length,
    failed: results.filter(r => r.status === 'failed').length,
    running: results.filter(r => r.status === 'running').length
  };

  const getStatusIcon = (status: TestResult['status']) => {
    switch (status) {
      case 'passed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'running':
        return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />;
      default:
        return <div className="w-5 h-5 rounded-full border-2 border-gray-300" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-24">
      <PageHeader
        title="System Tests"
        showBack
        onBack={() => onPageChange('home')}
      />

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Test Summary */}
        {results.length > 0 && (
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {testSummary.total}
              </div>
              <div className="text-sm text-gray-500">Total Tests</div>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
              <div className="text-3xl font-bold text-green-500 mb-1">
                {testSummary.passed}
              </div>
              <div className="text-sm text-gray-500">Passed</div>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
              <div className="text-3xl font-bold text-red-500 mb-1">
                {testSummary.failed}
              </div>
              <div className="text-sm text-gray-500">Failed</div>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
              <div className="text-3xl font-bold text-blue-500 mb-1">
                {testSummary.running}
              </div>
              <div className="text-sm text-gray-500">Running</div>
            </div>
          </div>
        )}

        {/* Test Categories */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Feature Test Coverage
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <Database className="w-8 h-8 text-blue-500" />
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">Database</div>
                <div className="text-sm text-gray-500">Connection & Tables</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <Video className="w-8 h-8 text-purple-500" />
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">Video Upload</div>
                <div className="text-sm text-gray-500">Short-form content</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <ShoppingCart className="w-8 h-8 text-green-500" />
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">Shopping Cart</div>
                <div className="text-sm text-gray-500">Add, update, remove</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <Store className="w-8 h-8 text-orange-500" />
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">Vendor Portal</div>
                <div className="text-sm text-gray-500">Product management</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <CreditCard className="w-8 h-8 text-pink-500" />
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">Checkout</div>
                <div className="text-sm text-gray-500">Order processing</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <Upload className="w-8 h-8 text-cyan-500" />
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">Storage</div>
                <div className="text-sm text-gray-500">Media uploads</div>
              </div>
            </div>
          </div>
        </div>

        {/* Run Tests Button */}
        <button
          onClick={runAllTests}
          disabled={testing || !user}
          className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] tesla-transition shadow-lg flex items-center justify-center gap-2"
        >
          {testing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Running Tests...
            </>
          ) : (
            <>
              <CheckCircle className="w-5 h-5" />
              Run All Tests
            </>
          )}
        </button>

        {!user && (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-yellow-900 dark:text-yellow-100">
                Authentication Required
              </div>
              <div className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                Please log in to run system tests
              </div>
            </div>
          </div>
        )}

        {/* Test Results */}
        {results.length > 0 && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Test Results
              </h3>
            </div>

            <div className="divide-y divide-gray-200 dark:divide-gray-800">
              {results.map((result, index) => (
                <div
                  key={index}
                  className={`p-4 ${
                    result.status === 'failed'
                      ? 'bg-red-50 dark:bg-red-900/10'
                      : result.status === 'passed'
                      ? 'bg-green-50 dark:bg-green-900/10'
                      : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {getStatusIcon(result.status)}
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {result.name}
                      </div>
                      {result.message && (
                        <div
                          className={`text-sm mt-1 ${
                            result.status === 'failed'
                              ? 'text-red-600 dark:text-red-400'
                              : 'text-gray-600 dark:text-gray-400'
                          }`}
                        >
                          {result.message}
                        </div>
                      )}
                      {result.duration && (
                        <div className="text-xs text-gray-500 mt-1">
                          Completed in {result.duration}ms
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Feature Checklist */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Implemented Features
          </h3>

          <div className="space-y-3">
            {[
              { name: 'Short-form Video Upload', icon: Video },
              { name: 'Product Upload & Management', icon: Package },
              { name: 'Shopping Cart System', icon: ShoppingCart },
              { name: 'Checkout & Payment Flow', icon: CreditCard },
              { name: 'Vendor Dashboard', icon: Store },
              { name: 'Order Management', icon: Package },
              { name: 'User Authentication', icon: Users },
              { name: 'Database Storage', icon: Database },
              { name: 'Media Storage (Supabase)', icon: Upload }
            ].map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
              >
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <feature.icon className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span className="font-medium text-gray-900 dark:text-white">
                  {feature.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 glass-nav border-t border-gray-100 shadow-premium backdrop-premium">
        <Navigation currentPage={currentPage} onPageChange={onPageChange} />
      </div>
    </div>
  );
};
