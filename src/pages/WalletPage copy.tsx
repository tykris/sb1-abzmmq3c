import React, { useState } from 'react';
import { Wallet, TrendingUp, Download, CreditCard, Repeat, Key, Pin, ShoppingBag, Package, Settings, ArrowLeft, Shirt, Briefcase, Globe, RefreshCw, Link2, FileText, GitBranch } from 'lucide-react';
import { WalletBalance } from '../components/WalletBalance';
import { PayoutHistory } from '../components/PayoutHistory';
import { EarningsBreakdown } from '../components/EarningsBreakdown';
import DigitalWallet from '../components/DigitalWallet';
import { Navigation } from '../components/Navigation';
import { FloatingActionMenu } from '../components/FloatingActionMenu';

interface WalletPageProps {
  onBack?: () => void;
  onPageChange?: (page: string) => void;
}

export const WalletPage: React.FC<WalletPageProps> = ({ onBack, onPageChange }) => {
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [showDigitalWallet, setShowDigitalWallet] = useState(false);

  const mockEarningSources = [
    { name: 'Clone Royalties', amount: 245.50, percentage: 35, icon: Repeat, color: 'bg-white' },
    { name: 'Licensing', amount: 189.30, percentage: 27, icon: Key, color: 'bg-cyan-500' },
    { name: 'Face Pin Usage', amount: 156.80, percentage: 22, icon: Pin, color: 'bg-white' },
    { name: 'Affiliate Sales', amount: 78.40, percentage: 11, icon: ShoppingBag, color: 'bg-green-600' },
    { name: 'Resale Commission', amount: 35.00, percentage: 5, icon: Package, color: 'bg-orange-600' }
  ];

  const mockCloneTypeEarnings = [
    { type: 'product', label: 'Product Clones', amount: 125.30, count: 342, icon: Package, color: 'text-blue-500' },
    { type: 'outfit', label: 'Outfit Clones', amount: 89.20, count: 156, icon: Shirt, color: 'text-purple-500' },
    { type: 'service', label: 'Service Clones', amount: 67.50, count: 24, icon: Briefcase, color: 'text-green-500' },
    { type: 'experience', label: 'Experience Clones', amount: 45.80, count: 18, icon: Globe, color: 'text-orange-500' },
    { type: 'resale', label: 'Resale Clones', amount: 35.00, count: 67, icon: RefreshCw, color: 'text-yellow-500' },
    { type: 'affiliate', label: 'Affiliate Clones', amount: 28.90, count: 142, icon: Link2, color: 'text-blue-500' },
    { type: 'guide', label: 'Guide Clones', amount: 15.20, count: 89, icon: FileText, color: 'text-cyan-500' },
  ];

  const mockPayouts = [
    { id: '1', amount: 500.00, status: 'completed' as const, method: 'Bank Transfer', date: '2025-10-01', transactionId: 'TXN-001' },
    { id: '2', amount: 350.00, status: 'completed' as const, method: 'PayPal', date: '2025-09-15', transactionId: 'TXN-002' },
    { id: '3', amount: 250.00, status: 'pending' as const, method: 'Bank Transfer', date: '2025-10-08' }
  ];

  const totalBalance = mockEarningSources.reduce((sum, s) => sum + s.amount, 0);
  const availableBalance = totalBalance * 0.7;
  const pendingBalance = totalBalance * 0.3;
  const lifetimeEarnings = 2847.50;

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Back Button */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-on-dark-secondary hover:text-on-dark transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>
            <h1 className="text-lg font-semibold text-on-dark">Wallet</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8 pt-20 pb-32">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-light text-white mb-2">Wallet</h1>
            <p className="text-white/70">Manage your earnings and payouts</p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => setShowDigitalWallet(true)}
            >
              <Wallet className="w-4 h-4" />
              Digital Wallet
            </Button>
            <Button variant="outline" className="gap-2">
              <Settings className="w-4 h-4" />
              Payment Settings
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <WalletBalance
              totalBalance={totalBalance}
              availableBalance={availableBalance}
              pendingBalance={pendingBalance}
              lifetimeEarnings={lifetimeEarnings}
              onRequestPayout={() => setShowPayoutModal(true)}
            />
          </div>

          <div>
            <EarningsBreakdown sources={mockEarningSources} />
          </div>
        </div>

        {/* Clone Type Earnings Breakdown */}
        <div className="mb-6">
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
            <div className="flex items-center space-x-3 mb-6">
              <GitBranch className="w-6 h-6 text-green-500" />
              <h2 className="text-xl font-semibold text-white">Clone Type Earnings</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {mockCloneTypeEarnings.map((clone) => {
                const Icon = clone.icon;
                return (
                  <div
                    key={clone.type}
                    className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Icon className={`w-5 h-5 ${clone.color}`} />
                      <span className="text-xs font-medium text-white/60">{clone.count} clones</span>
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">${clone.amount.toFixed(2)}</div>
                    <div className="text-sm text-white/70">{clone.label}</div>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 pt-6 border-t border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-white/70 font-medium">Total Clone Earnings</span>
                <span className="text-2xl font-bold text-green-500">
                  ${mockCloneTypeEarnings.reduce((sum, c) => sum + c.amount, 0).toFixed(2)}
                </span>
              </div>
              <div className="mt-2 text-sm text-white/60">
                From {mockCloneTypeEarnings.reduce((sum, c) => sum + c.count, 0)} total clones across all types
              </div>
            </div>
          </div>
        </div>

        <PayoutHistory payouts={mockPayouts} />

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 border-white/10 hover:shadow-lg transition-all">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-medium text-white">Payment Methods</h3>
                <p className="text-sm text-white/70">2 connected</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full">
              Manage Methods
            </Button>
          </Card>

          <Card className="p-6 border-white/10 hover:shadow-lg transition-all">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-medium text-white">Tax Documents</h3>
                <p className="text-sm text-white/70">2025 ready</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </Card>

          <Card className="p-6 border-white/10 hover:shadow-lg transition-all">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <Wallet className="w-6 h-6 text-white/400" />
              </div>
              <div>
                <h3 className="font-medium text-white">Payout Schedule</h3>
                <p className="text-sm text-white/70">Weekly</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full">
              Change Schedule
            </Button>
          </Card>
        </div>
      </div>

      {/* Digital Wallet Modal */}
      {showDigitalWallet && (
        <DigitalWallet onClose={() => setShowDigitalWallet(false)} />
      )}

      {/* Floating Action Menu */}
      {onPageChange && (
        <div className="fixed bottom-32 right-6 z-50">
          <FloatingActionMenu
            onFacePin={() => onPageChange('facepin-page')}
            onWardrobe={() => onPageChange('wardrobe')}
            onStyleAssist={() => onPageChange('style-assist')}
            onLoop={() => onPageChange('loop')}
            onPOVCamera={() => onPageChange('feed')}
            onLOOPRank={() => onPageChange('looprank')}
            onContentUpload={() => onPageChange('content-architecture')}
          />
        </div>
      )}

      {/* Navigation Footer */}
      {onPageChange && (
        <Navigation
          currentPage="wallet"
          onPageChange={onPageChange}
          className="fixed bottom-0 left-0 right-0"
        />
      )}
    </div>
  );
};
