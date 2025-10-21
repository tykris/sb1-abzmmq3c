import React, { Suspense, lazy } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CalendarProvider } from './context/CalendarContext';
import { Sparkles, User, Coins, Bell } from 'lucide-react';
import { ShoppingCartWidget } from './components/ShoppingCartWidget';
import { CartSidebar } from './components/CartSidebar';

// Lazy load all pages and heavy components
const LoginPage = lazy(() => import('./pages/LoginPage'));
const SignupPage = lazy(() => import('./pages/SignupPage'));
const SeedDataPage = lazy(() => import('./pages/SeedDataPage'));
const OnboardingFlow = lazy(() => import('./components/OnboardingFlow').then(m => ({ default: m.OnboardingFlow })));
const HomePage = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const DiscoveryPage = lazy(() => import('./pages/DiscoveryPage').then(m => ({ default: m.DiscoveryPage })));
const TasteLabPage = lazy(() => import('./pages/TasteLabPage').then(m => ({ default: m.TasteLabPage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then(m => ({ default: m.ProfilePage })));
const MarketplacePage = lazy(() => import('./pages/MarketplacePage').then(m => ({ default: m.MarketplacePage })));
const MarketplacePageEnhanced = lazy(() => import('./pages/MarketplacePageEnhanced'));
const OrderHistoryPage = lazy(() => import('./pages/OrderHistoryPage'));
const OrderSuccessPage = lazy(() => import('./pages/OrderSuccessPage'));
const WishlistPage = lazy(() => import('./pages/WishlistPage'));
const WalletPage = lazy(() => import('./pages/WalletPage').then(m => ({ default: m.WalletPage })));
const WalletAPIPage = lazy(() => import('./pages/WalletAPIPage'));
const StorefrontManagementPage = lazy(() => import('./pages/StorefrontManagementPage').then(m => ({ default: m.StorefrontManagementPage })));
const CulturalSensitivityDashboard = lazy(() => import('./components/CulturalSensitivityDashboard').then(m => ({ default: m.CulturalSensitivityDashboard })));
const LOOPPage = lazy(() => import('./pages/LOOPPage'));
const LOOPRankPage = lazy(() => import('./pages/LOOPRankPage'));
const MainMenuPage = lazy(() => import('./pages/MainMenuPage'));
const POVMemoryPalacePage = lazy(() => import('./pages/POVMemoryPalacePage').then(m => ({ default: m.POVMemoryPalacePage })));
const AppleStyleShowcase = lazy(() => import('./components/AppleStyleShowcase').then(m => ({ default: m.AppleStyleShowcase })));
const BrandStorefrontPage = lazy(() => import('./components/BrandStorefrontPage').then(m => ({ default: m.BrandStorefrontPage })));
const PerformanceDashboard = lazy(() => import('./components/PerformanceDashboard').then(m => ({ default: m.PerformanceDashboard })));
const FeatureTestDashboard = lazy(() => import('./components/FeatureTestDashboard').then(m => ({ default: m.FeatureTestDashboard })));
const StyleNodeNFTCertificates = lazy(() => import('./components/StyleNodeNFTCertificates'));
const TasteTokenExchange = lazy(() => import('./components/TasteTokenExchange'));
const FinePOSEYLabs = lazy(() => import('./components/FinePOSEYLabs'));
const TasteFeedsPage = lazy(() => import('./pages/TasteFeedsPage'));
const CampaignManagerPage = lazy(() => import('./pages/CampaignManagerPage'));
const CloneROIPage = lazy(() => import('./pages/CloneROIPage'));
const TrendVelocityPage = lazy(() => import('./pages/TrendVelocityPage'));
const TQIPage = lazy(() => import('./pages/TQIPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const SupportPage = lazy(() => import('./pages/SupportPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const HandleIPVerificationPage = lazy(() => import('./pages/HandleIPVerificationPage'));
const AdPersonalizationPage = lazy(() => import('./pages/AdPersonalizationPage'));
const CulturalAnalyticsProPage = lazy(() => import('./pages/CulturalAnalyticsProPage'));
const PersonalTasteFeedPage = lazy(() => import('./pages/PersonalTasteFeedPage').then(m => ({ default: m.PersonalTasteFeedPage })));
const FacePinScenarioShowcase = lazy(() => import('./pages/FacePinScenarioShowcase'));
const FacePinKPIPage = lazy(() => import('./pages/FacePinKPIPage').then(m => ({ default: m.FacePinKPIPage })));
const FestivalFitsExamplePage = lazy(() => import('./pages/FestivalFitsExamplePage').then(m => ({ default: m.FestivalFitsExamplePage })));
const VendorDashboardPage = lazy(() => import('./pages/VendorDashboardPage').then(m => ({ default: m.VendorDashboardPage })));
const VendorRFPDashboard = lazy(() => import('./pages/VendorRFPDashboard').then(m => ({ default: m.VendorRFPDashboard })));
const SystemTestPage = lazy(() => import('./pages/SystemTestPage').then(m => ({ default: m.SystemTestPage })));
const DataConnectionPage = lazy(() => import('./pages/DataConnectionPage').then(m => ({ default: m.DataConnectionPage })));
const SeasonalHubPage = lazy(() => import('./pages/SeasonalHubPage3Tap'));
const CalendarPage = lazy(() => import('./pages/CalendarPage'));
// const FacePinPage = lazy(() => import('./pages/FacePinPage'));
// const ComponentShowcasePage = lazy(() => import('./pages/ComponentShowcasePage'));
// const ContentArchitecturePage = lazy(() => import('./pages/ContentArchitecturePage'));
const DeploymentStatusPage = lazy(() => import('./pages/DeploymentStatusPage'));
// const ShoppableDemoPage = lazy(() => import('./pages/ShoppableDemoPage'));
const FeedPlusPage = lazy(() => import('./pages/FeedPlusPage'));
const AIRecommendationsPage = lazy(() => import('./pages/AIRecommendationsPage').then(m => ({ default: m.AIRecommendationsPage })));
const CreatorEarningsDashboard = lazy(() => import('./components/CreatorEarningsDashboard').then(m => ({ default: m.CreatorEarningsDashboard })));
const InvoicePaymentPage = lazy(() => import('./pages/InvoicePaymentPage').then(m => ({ default: m.InvoicePaymentPage })));

// Loading component
const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="text-center">
      <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
      <p className="text-gray-600">Loading...</p>
    </div>
  </div>
);

const AppContent: React.FC = () => {
  const { state } = useAppContext();
  const { user, loading: authLoading } = useAuth();
  const [showOnboarding, setShowOnboarding] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState<'feed' | 'feed-plus' | 'feeds' | 'personal-feed' | 'profile' | 'discover' | 'taste-lab' | 'ai-recommendations' | 'marketplace' | 'marketplace-enhanced' | 'orders' | 'wishlist' | 'wallet' | 'earnings' | 'storefronts' | 'create' | 'brand' | 'loop' | 'looprank' | 'main-menu' | 'pov-memory-palace' | 'nft-certificates' | 'token-exchange' | 'labs' | 'apple-showcase' | 'face-pin' | 'facepin-page' | 'facepin-kpi' | 'component-showcase' | 'content-architecture' | 'deployment-status' | 'shoppable-demo' | 'cultural-sensitivity' | 'vendor-dashboard' | 'vendor-rfp' | 'system-test' | 'data-connect' | 'seasonal-hub' | 'calendar' | 'login' | 'signup' | 'seed' | 'campaign-manager' | 'clone-roi' | 'trend-velocity' | 'tqi' | 'settings' | 'support' | 'legal' | 'handle-ip' | 'ad-personalization' | 'cultural-analytics-pro'>('feed');
  const [currentFeed, setCurrentFeed] = React.useState<string>('fashion');
  const [seasonalModuleId, setSeasonalModuleId] = React.useState<string | null>(null);
  const [brandId, setBrandId] = React.useState<string | null>(null);
  const [showPerformanceDashboard, setShowPerformanceDashboard] = React.useState(false);
  const [showFeatureTests, setShowFeatureTests] = React.useState(false);
  const [showCulturalSensitivity, setShowCulturalSensitivity] = React.useState(false);
  const [showCartSidebar, setShowCartSidebar] = React.useState(false);

  // Handle URL routing for brand storefronts and auth pages
  React.useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith('/brand/')) {
      const id = path.split('/brand/')[1];
      setBrandId(id);
      setCurrentPage('brand');
    } else if (path.startsWith('/invoice/pay/')) {
      setCurrentPage('invoice-payment' as any);
    } else if (path === '/login') {
      setCurrentPage('login');
    } else if (path === '/signup') {
      setCurrentPage('signup');
    } else if (path === '/seed') {
      setCurrentPage('seed');
    } else if (path === '/order-success') {
      setCurrentPage('order-success' as any);
    } else if (path === '/earnings') {
      setCurrentPage('earnings');
    }
  }, []);

  // Show loading while checking auth
  if (authLoading) {
    return <LoadingFallback />;
  }

  // Show seed page without auth requirement
  if (currentPage === 'seed' || window.location.pathname === '/seed') {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <SeedDataPage />
      </Suspense>
    );
  }

  // Show invoice payment page (public, no auth required)
  if (window.location.pathname.startsWith('/invoice/pay/')) {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <InvoicePaymentPage />
      </Suspense>
    );
  }

  // Show order success page
  if (window.location.pathname === '/order-success') {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <OrderSuccessPage />
      </Suspense>
    );
  }

  // Show login/signup pages if not authenticated
  if (!user && (currentPage === 'login' || currentPage === 'signup' || window.location.pathname === '/login' || window.location.pathname === '/signup')) {
    return (
      <Suspense fallback={<LoadingFallback />}>
        {(currentPage === 'signup' || window.location.pathname === '/signup') ? (
          <SignupPage />
        ) : (
          <LoginPage />
        )}
      </Suspense>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    window.location.href = '/login';
    return <LoadingFallback />;
  }

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
  };

  const handlePageChange = (page: string, feedCategory?: string, moduleId?: string) => {
    console.log('Page change requested:', page, feedCategory ? `(feed: ${feedCategory})` : '', moduleId ? `(module: ${moduleId})` : '');

    // Handle feed category changes
    if (feedCategory) {
      setCurrentFeed(feedCategory);
    }

    // Handle seasonal module ID
    if (moduleId) {
      setSeasonalModuleId(moduleId);
    } else {
      setSeasonalModuleId(null);
    }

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

    setCurrentPage(page as typeof currentPage);
  };

  if (showOnboarding) {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <OnboardingFlow onComplete={handleOnboardingComplete} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Desktop Header - Hidden on Mobile */}
      {currentPage !== 'brand' && (
        <header className="hidden md:block bg-white shadow-sm border-b sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Sparkles className="w-8 h-8 text-purple-600 mr-2" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                FinePOSEY
              </h1>
              <nav className="ml-8 flex space-x-6">
                {['apple-showcase', 'main-menu', 'feed', 'discover', 'marketplace', 'wallet', 'storefronts', 'profile'].map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`text-sm font-medium transition-colors ${
                      currentPage === page
                        ? 'text-purple-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {page === 'apple-showcase' ? 'Apple Style' :
                     page === 'main-menu' ? 'Main Menu' :
                     page === 'marketplace' ? 'Marketplace' :
                     page === 'wallet' ? 'Wallet' :
                     page === 'storefronts' ? 'Storefronts' :
                     page.charAt(0).toUpperCase() + page.slice(1)}
                  </button>
                ))}
                <button
                  onClick={() => handlePageChange('test-features')}
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Feature Tests
                </button>
                <button
                  onClick={() => handlePageChange('cultural-sensitivity')}
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Cultural Hub
                </button>
              </nav>
            </div>
            
            {state.user && (
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Coins className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium">{state.user.coins}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Sparkles className="w-4 h-4 text-purple-500" />
                    <span className="font-medium">{state.user.cultureTokens}</span>
                  </div>
                </div>
                <ShoppingCartWidget onClick={() => setShowCartSidebar(true)} />
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Bell className="w-5 h-5 text-gray-600" />
                </button>
                <div className="flex items-center space-x-2">
                  <User className="w-6 h-6 text-gray-600" />
                  <span className="font-medium text-gray-900">{state.user.name}</span>
                </div>
              </div>
            )}
          </div>
        </div>
        </header>
      )}

      {/* Main Content */}
      <main className="relative">
        <Suspense fallback={<LoadingFallback />}>
          {currentPage === 'apple-showcase' && <AppleStyleShowcase />}
          {currentPage === 'feed' && (
            <HomePage
              currentPage={currentPage}
              onPageChange={handlePageChange}
            />
          )}
          {currentPage === 'feeds' && (
            <TasteFeedsPage
              onPageChange={handlePageChange}
              initialFeed={currentFeed}
              seasonalModuleId={seasonalModuleId || undefined}
            />
          )}
          {currentPage === 'personal-feed' && (
            <PersonalTasteFeedPage
              onPageChange={handlePageChange}
              onBack={() => setCurrentPage('feed')}
            />
          )}
          {currentPage === 'discover' && (
            <DiscoveryPage
              onPageChange={handlePageChange}
            />
          )}
          {currentPage === 'taste-lab' && <TasteLabPage onPageChange={handlePageChange} />}
          {currentPage === 'ai-recommendations' && <AIRecommendationsPage onPageChange={handlePageChange} />}
          {currentPage === 'marketplace' && <MarketplacePage />}
          {currentPage === 'marketplace-enhanced' && <MarketplacePageEnhanced />}
          {currentPage === 'seasonal-hub' && <SeasonalHubPage />}
          {currentPage === 'calendar' && <CalendarPage />}
          {currentPage === 'orders' && <OrderHistoryPage />}
          {currentPage === 'wishlist' && <WishlistPage />}
          {currentPage === 'wallet' && <WalletPage />}
          {currentPage === 'wallet-api' && <WalletAPIPage />}
          {currentPage === 'earnings' && <CreatorEarningsDashboard />}
          {currentPage === 'storefronts' && <StorefrontManagementPage />}
          {currentPage === 'vendor-dashboard' && <VendorDashboardPage currentPage={currentPage} onPageChange={handlePageChange} />}
          {currentPage === 'vendor-rfp' && <VendorRFPDashboard />}
          {currentPage === 'system-test' && <SystemTestPage currentPage={currentPage} onPageChange={handlePageChange} />}
          {currentPage === 'data-connect' && <DataConnectionPage currentPage={currentPage} onPageChange={handlePageChange} />}
          {currentPage === 'festival-fits-example' && <FestivalFitsExamplePage />}
          {currentPage === 'campaign-manager' && <CampaignManagerPage />}
          {currentPage === 'clone-roi' && <CloneROIPage />}
          {currentPage === 'trend-velocity' && <TrendVelocityPage />}
          {currentPage === 'tqi' && <TQIPage />}
          {currentPage === 'settings' && <SettingsPage onPageChange={handlePageChange} />}
          {currentPage === 'support' && <SupportPage />}
          {currentPage === 'legal' && <LegalPage />}
          {currentPage === 'handle-ip' && <HandleIPVerificationPage />}
          {currentPage === 'ad-personalization' && <AdPersonalizationPage />}
          {currentPage === 'cultural-analytics-pro' && <CulturalAnalyticsProPage />}
          {currentPage === 'loop' && <LOOPPage onPageChange={handlePageChange} />}
          {currentPage === 'looprank' && <LOOPRankPage onPageChange={handlePageChange} />}
          {currentPage === 'main-menu' && <MainMenuPage onPageChange={handlePageChange} />}
          {currentPage === 'pov-memory-palace' && <POVMemoryPalacePage />}
          {currentPage === 'face-pin' && <FacePinScenarioShowcase onPageChange={handlePageChange} />}
          {currentPage === 'facepin-kpi' && <FacePinKPIPage />}
          {/* {currentPage === 'facepin-page' && <FacePinPage onPageChange={handlePageChange} onBack={() => setCurrentPage('feed')} />} */}
          {currentPage === 'feed-plus' && <FeedPlusPage onPageChange={handlePageChange} onBack={() => setCurrentPage('feed')} />}
          {/* {currentPage === 'component-showcase' && <ComponentShowcasePage />} */}
          {/* {currentPage === 'content-architecture' && <ContentArchitecturePage onPageChange={handlePageChange} />} */}
          {currentPage === 'deployment-status' && <DeploymentStatusPage />}
          {/* {currentPage === 'shoppable-demo' && <ShoppableDemoPage />} */}
          {currentPage === 'profile' && <ProfilePage onPageChange={handlePageChange} />}
          {currentPage === 'nft-certificates' && <StyleNodeNFTCertificates />}
          {currentPage === 'token-exchange' && <TasteTokenExchange />}
          {currentPage === 'labs' && <FinePOSEYLabs />}
          {currentPage === 'brand' && brandId && (
            <BrandStorefrontPage brandId={brandId} isOwner={false} />
          )}
        </Suspense>
        {showPerformanceDashboard && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Performance Dashboard</h2>
                  <button
                    onClick={() => setShowPerformanceDashboard(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className="p-6">
                <Suspense fallback={<LoadingFallback />}>
                  <PerformanceDashboard />
                </Suspense>
              </div>
            </div>
          </div>
        )}
        {showFeatureTests && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Feature Test Dashboard</h2>
                  <button
                    onClick={() => setShowFeatureTests(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className="p-6">
                <Suspense fallback={<LoadingFallback />}>
                  <FeatureTestDashboard />
                </Suspense>
              </div>
            </div>
          </div>
        )}

        {/* Cart Sidebar */}
        <CartSidebar
          isOpen={showCartSidebar}
          onClose={() => setShowCartSidebar(false)}
        />

        {showCulturalSensitivity && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Cultural Sensitivity Hub</h2>
                  <button
                    onClick={() => setShowCulturalSensitivity(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className="p-6">
                <Suspense fallback={<LoadingFallback />}>
                  <CulturalSensitivityDashboard />
                </Suspense>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppProvider>
          <CalendarProvider>
            <AppContent />
          </CalendarProvider>
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
