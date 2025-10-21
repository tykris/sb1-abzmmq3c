import React, { Suspense, lazy } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import { OnboardingFlow } from './components/OnboardingFlow';
import { HomePage } from './pages/HomePage';
import { Sparkles, User, Coins, Bell } from 'lucide-react';
import LoadingSpinner from './components/LoadingSpinner';
import { ShoppingCartIcon } from './components/ShoppingCartIcon';
import { ShoppingCartDrawer } from './components/ShoppingCartDrawer';
import { FlyingCartItem, FlyingItemsContainer } from './components/FlyingCartItem';
import { useShoppingCart } from './hooks/useShoppingCart';

// Lazy load heavy pages and components for better performance
const DiscoveryPage = lazy(() => import('./pages/DiscoveryPage').then(m => ({ default: m.DiscoveryPage })));
const TasteLabPage = lazy(() => import('./pages/TasteLabPage').then(m => ({ default: m.TasteLabPage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then(m => ({ default: m.ProfilePage })));
const MarketplacePage = lazy(() => import('./pages/MarketplacePage').then(m => ({ default: m.MarketplacePage })));
const WalletPage = lazy(() => import('./pages/WalletPage').then(m => ({ default: m.WalletPage })));
const StorefrontManagementPage = lazy(() => import('./pages/StorefrontManagementPage').then(m => ({ default: m.StorefrontManagementPage })));
const LOOPPage = lazy(() => import('./pages/LOOPPage'));
const LOOPRankPage = lazy(() => import('./pages/LOOPRankPage'));
const MainMenuPage = lazy(() => import('./pages/MainMenuPage'));
const POVMemoryPalacePage = lazy(() => import('./pages/POVMemoryPalacePage').then(m => ({ default: m.POVMemoryPalacePage })));
const FacePinPage = lazy(() => import('./pages/FacePinPage'));
const ShoppableDemoPage = lazy(() => import('./pages/ShoppableDemoPage').then(m => ({ default: m.ShoppableDemoPage })));
const ComponentShowcasePage = lazy(() => import('./pages/ComponentShowcasePage').then(m => ({ default: m.ComponentShowcasePage })));
const ContentArchitecturePage = lazy(() => import('./pages/ContentArchitecturePage'));
const TasteFeedsPage = lazy(() => import('./pages/TasteFeedsPage'));
const PersonalTasteFeedPage = lazy(() => import('./pages/PersonalTasteFeedPage'));
const TasteFeedAdTechPage = lazy(() => import('./pages/TasteFeedAdTechPage'));
const RevenueAttributionPage = lazy(() => import('./pages/RevenueAttributionPage'));
const CloneDemoPage = lazy(() => import('./pages/CloneDemoPage'));
const ShopNowDemoPage = lazy(() => import('./pages/ShopNowDemoPage').then(m => ({ default: m.default })));

// Lazy load heavy components
const BrandStorefrontPage = lazy(() => import('./components/BrandStorefrontPage').then(m => ({ default: m.BrandStorefrontPage })));
const CulturalSensitivityDashboard = lazy(() => import('./components/CulturalSensitivityDashboard').then(m => ({ default: m.CulturalSensitivityDashboard })));
const FacePinDashboard = lazy(() => import('./components/FacePinDashboard'));
const GlobalSearch = lazy(() => import('./components/GlobalSearch').then(m => ({ default: m.GlobalSearch })));
const ComponentImplementationTracker = lazy(() => import('./components/ComponentImplementationTracker'));
const PerformanceDashboard = lazy(() => import('./components/PerformanceDashboard').then(m => ({ default: m.PerformanceDashboard })));
const FeatureTestDashboard = lazy(() => import('./components/FeatureTestDashboard').then(m => ({ default: m.FeatureTestDashboard })));
const StyleNodeNFTCertificates = lazy(() => import('./components/StyleNodeNFTCertificates'));
const TasteTokenExchange = lazy(() => import('./components/TasteTokenExchange'));
const FinePOSEYLabs = lazy(() => import('./components/FinePOSEYLabs'));

const AppContent: React.FC = () => {
  const { state, updateUserFacePin } = useAppContext();
  const [showOnboarding, setShowOnboarding] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState<'feed' | 'profile' | 'discover' | 'taste-lab' | 'marketplace' | 'wallet' | 'storefronts' | 'create' | 'brand' | 'loop' | 'looprank' | 'main-menu' | 'pov-memory-palace' | 'nft-certificates' | 'token-exchange' | 'labs' | 'facepin' | 'facepin-page' | 'shoppable-demo' | 'component-showcase' | 'implementation-tracker' | 'taste-feed' | 'content-architecture' | 'personal-taste-feed' | 'taste-feed-adtech' | 'revenue-attribution' | 'clone-demo' | 'shop-now-demo'>('feed');
  const [brandId, setBrandId] = React.useState<string | null>(null);
  const [initialCategory, setInitialCategory] = React.useState<string | null>(null);
  const [tasteFeedUsername, setTasteFeedUsername] = React.useState<string | null>(null);
  const [marketplaceCloneType, setMarketplaceCloneType] = React.useState<string | null>(null);
  const [showPerformanceDashboard, setShowPerformanceDashboard] = React.useState(false);
  const [showFeatureTests, setShowFeatureTests] = React.useState(false);
  const [showCulturalSensitivity, setShowCulturalSensitivity] = React.useState(false);
  const [showFacePinDashboard, setShowFacePinDashboard] = React.useState(false);
  const [isCartOpen, setIsCartOpen] = React.useState(false);

  // Shopping cart integration
  const userId = state.user?.id || 'demo-user';
  const {
    cartItems,
    cartSummary,
    lastAddedItem,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useShoppingCart(userId);

  // Handle URL routing for brand storefronts and personal taste feeds
  React.useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith('/brand/')) {
      const id = path.split('/brand/')[1];
      setBrandId(id);
      setCurrentPage('brand');
    } else if (path.startsWith('/taste/')) {
      const username = path.split('/taste/')[1];
      setTasteFeedUsername(username);
      setCurrentPage('personal-taste-feed');
    }
  }, []);

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
  };

  const handlePageChange = (page: string) => {
    console.log('Page change requested:', page);

    if (page === 'onboarding') {
      setShowOnboarding(true);
      return;
    }

    if (page === 'create') {
      // Handle create action - could open a modal or navigate to create page
      console.log('Create action triggered');
      return;
    }

    if (page === 'performance') {
      setShowPerformanceDashboard(true);
      return;
    }

    if (page === 'test-features') {
      setShowFeatureTests(true);
      return;
    }

    if (page === 'cultural-sensitivity') {
      setShowCulturalSensitivity(true);
      return;
    }

    if (page === 'facepin') {
      setShowFacePinDashboard(true);
      return;
    }

    if (page === 'facepin-page') {
      setCurrentPage('facepin-page');
      return;
    }

    // Handle personal taste feed URLs (e.g., taste:prada, taste:chrisblirzt)
    if (page.startsWith('taste:')) {
      const username = page.split(':')[1];
      setTasteFeedUsername(username);
      setCurrentPage('personal-taste-feed');
      return;
    }

    // Handle taste-feed with category parameter
    if (page.startsWith('taste-feed')) {
      const parts = page.split(':');
      console.log('🎨 Taste Feed Navigation:', { page, parts, category: parts[1] });
      if (parts.length > 1) {
        setInitialCategory(parts[1]);
      } else {
        setInitialCategory(null);
      }
      setCurrentPage('taste-feed');
      return;
    }

    // Handle marketplace with clone type filter (e.g., marketplace?type=product)
    if (page.startsWith('marketplace')) {
      const urlParams = new URLSearchParams(page.split('?')[1] || '');
      const cloneType = urlParams.get('type');
      setMarketplaceCloneType(cloneType);
      setCurrentPage('marketplace');
      return;
    }

    setCurrentPage(page as typeof currentPage);
  };

  // Listen for custom navigation events from child components
  React.useEffect(() => {
    const handleNavigate = (event: CustomEvent) => {
      handlePageChange(event.detail);
    };
    window.addEventListener('navigate', handleNavigate as EventListener);
    return () => window.removeEventListener('navigate', handleNavigate as EventListener);
  }, []);

  if (showOnboarding) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      {/* Global Header with Search */}
      <header className="bg-white dark:bg-gray-900 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 sticky top-0 z-30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 space-x-4">
            <div className="flex items-center space-x-4 flex-shrink-0">
              <Sparkles className="w-8 h-8 text-black" />
              <h1 className="text-2xl font-bold text-gray-900 hidden sm:block">
                FinePOSEY
              </h1>
            </div>

            <div className="flex-1 max-w-2xl mx-4">
              <Suspense fallback={
                <div className="w-full h-10 bg-gray-100 rounded-full animate-pulse" />
              }>
                <GlobalSearch onNavigate={handlePageChange} />
              </Suspense>
            </div>

            {state.user && (
              <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
                <div className="hidden sm:flex items-center space-x-3 text-sm">
                  <div className="flex items-center space-x-1">
                    <Coins className="w-4 h-4 text-yellow-400" />
                    <span className="font-medium text-white">{state.user.coins}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    <span className="font-medium text-white">{state.user.cultureTokens}</span>
                  </div>
                </div>
                <div data-cart-icon>
                  <ShoppingCartIcon
                    itemCount={cartSummary.totalItems}
                    onClick={() => setIsCartOpen(true)}
                    lastAddedItem={lastAddedItem}
                  />
                </div>
                <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <Bell className="w-5 h-5 text-white/70" />
                </button>
                <div className="hidden sm:flex items-center space-x-2">
                  <User className="w-6 h-6 text-white/70" />
                  <span className="font-medium text-white">{state.user.name}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Shopping Cart Drawer */}
      <ShoppingCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        cartSummary={cartSummary}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
        onCheckout={() => {
          console.log('Checkout clicked');
          setIsCartOpen(false);
        }}
        onViewItem={(item) => console.log('View item:', item)}
      />

      {/* Main Content */}
      <main className="relative">
        <Suspense fallback={<LoadingSpinner />}>
          {currentPage === 'feed' && (
            <HomePage currentPage={currentPage} onPageChange={handlePageChange} />
          )}
          {currentPage === 'discover' && <DiscoveryPage onBack={() => setCurrentPage('feed')} onPageChange={handlePageChange} />}
          {currentPage === 'taste-lab' && <TasteLabPage onBack={() => setCurrentPage('feed')} onPageChange={handlePageChange} />}
          {currentPage === 'marketplace' && <MarketplacePage onBack={() => setCurrentPage('feed')} onPageChange={handlePageChange} initialCloneType={marketplaceCloneType} />}
          {currentPage === 'wallet' && <WalletPage onBack={() => setCurrentPage('feed')} onPageChange={handlePageChange} />}
          {currentPage === 'storefronts' && <StorefrontManagementPage onBack={() => setCurrentPage('feed')} onPageChange={handlePageChange} />}
          {currentPage === 'loop' && <LOOPPage onBack={() => setCurrentPage('feed')} onPageChange={handlePageChange} />}
          {currentPage === 'looprank' && <LOOPRankPage onBack={() => setCurrentPage('feed')} onPageChange={handlePageChange} />}
          {currentPage === 'main-menu' && <MainMenuPage onPageChange={handlePageChange} onBack={() => setCurrentPage('feed')} />}
          {currentPage === 'pov-memory-palace' && <POVMemoryPalacePage onBack={() => setCurrentPage('feed')} onPageChange={handlePageChange} />}
          {currentPage === 'profile' && <ProfilePage onBack={() => setCurrentPage('feed')} onPageChange={handlePageChange} />}
          {currentPage === 'nft-certificates' && <StyleNodeNFTCertificates />}
          {currentPage === 'token-exchange' && <TasteTokenExchange />}
          {currentPage === 'labs' && <FinePOSEYLabs />}
          {currentPage === 'shoppable-demo' && <ShoppableDemoPage onBack={() => setCurrentPage('feed')} />}
          {currentPage === 'component-showcase' && <ComponentShowcasePage onBack={() => setCurrentPage('feed')} />}
          {currentPage === 'implementation-tracker' && <ComponentImplementationTracker />}
          {currentPage === 'taste-feed' && (
            <TasteFeedsPage
              onBack={() => setCurrentPage('feed')}
              initialFeed={initialCategory || 'fashion'}
              onPageChange={handlePageChange}
            />
          )}
          {currentPage === 'personal-taste-feed' && (
            <PersonalTasteFeedPage
              username={tasteFeedUsername || 'chrisblirzt'}
              onBack={() => setCurrentPage('feed')}
              onPageChange={handlePageChange}
            />
          )}
          {currentPage === 'content-architecture' && <ContentArchitecturePage />}
          {currentPage === 'facepin-page' && <FacePinPage onBack={() => setCurrentPage('feed')} onPageChange={handlePageChange} />}
          {currentPage === 'taste-feed-adtech' && <TasteFeedAdTechPage onBack={() => setCurrentPage('feed')} />}
          {currentPage === 'revenue-attribution' && <RevenueAttributionPage onBack={() => setCurrentPage('main-menu')} onPageChange={handlePageChange} />}
          {currentPage === 'clone-demo' && <CloneDemoPage onNavigate={handlePageChange} />}
          {currentPage === 'shop-now-demo' && <ShopNowDemoPage onBack={() => setCurrentPage('feed')} />}
          {currentPage === 'brand' && brandId && <BrandStorefrontPage brandId={brandId} isOwner={false} />}
        </Suspense>
        {showPerformanceDashboard && (
          <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white/5 border border-white/10 rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">Performance Dashboard</h2>
                  <button
                    onClick={() => setShowPerformanceDashboard(false)}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className="p-6">
                <React.Suspense fallback={<div className="text-center py-8 text-white/80">Loading...</div>}>
                  <PerformanceDashboard />
                </React.Suspense>
              </div>
            </div>
          </div>
        )}
        {showFeatureTests && (
          <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white/5 border border-white/10 rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">Feature Test Dashboard</h2>
                  <button
                    onClick={() => setShowFeatureTests(false)}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className="p-6">
                <React.Suspense fallback={<div className="text-center py-8 text-white/80">Loading...</div>}>
                  <FeatureTestDashboard />
                </React.Suspense>
              </div>
            </div>
          </div>
        )}
        {showCulturalSensitivity && (
          <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white/5 border border-white/10 rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">Cultural Sensitivity Hub</h2>
                  <button
                    onClick={() => setShowCulturalSensitivity(false)}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className="p-6">
                <CulturalSensitivityDashboard />
              </div>
            </div>
          </div>
        )}
        {showFacePinDashboard && (
          <FacePinDashboard
            onClose={() => setShowFacePinDashboard(false)}
            onUpdateSettings={(settings) => {
              if (state.user?.facePin) {
                updateUserFacePin({
                  ...state.user.facePin,
                  settings
                });
              }
            }}
          />
        )}
      </main>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
