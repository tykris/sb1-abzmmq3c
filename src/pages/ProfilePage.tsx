import React, { useState } from 'react';
import { User, Settings, Crown, Star, Gift, TrendingUp, Calendar, Award, Target, DollarSign, Eye, BarChart3, Shield, Globe, Sparkles, Heart, Palette, Camera, Share2, ExternalLink, Zap, Brain, Layers, Map, Users, ShoppingBag, Shirt, Folder, Store, Wallet } from 'lucide-react';
import { Bot, Recycle, Zap as ZapIcon } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTastemakerEngine } from '../hooks/useTastemakerEngine';
import { useResaleAgent } from '../hooks/useResaleAgent';
import { useTasteLab } from '../hooks/useTasteLab';
import { useWardrobe } from '../hooks/useWardrobe';
import { TastemakerDashboard } from '../components/TastemakerDashboard';
import { TastemakerBadges } from '../components/TastemakerBadges';
import { AICommerceAgentCard } from '../components/AICommerceAgentCard';
import { ResaleItemCard } from '../components/ResaleItemCard';
import { TasteEvolutionChart } from '../components/TasteEvolutionChart';
import CliqueManager from '../components/CliqueManager';
import { PageHeader } from '../components/PageHeader';
import { POVStories } from '../components/POVStories';
import FacePinDashboard from '../components/FacePinDashboard';
import { FacePinRoyaltyTracker } from '../components/FacePinRoyaltyTracker';
import { FacePinPresenceScore } from '../components/FacePinPresenceScore';

interface ProfilePageProps {
  onPageChange?: (page: string) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onPageChange }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'taste-graph' | 'tastemaker' | 'my-creations' | 'personal-feed' | 'marketplace-activity' | 'wardrobe-resale' | 'ai-agents' | 'achievements' | 'ad-earnings' | 'face-pin' | 'settings'>('overview');
  const [showCliqueManager, setShowCliqueManager] = useState(false);
  const { state } = useAppContext();
  const { tastemakerProfile, exclusiveDeals, toggleTasteResale } = useTastemakerEngine();
  const {
    resaleSuggestions,
    myResaleListings,
    commerceAgent,
    createResaleListing,
    createCommerceAgent,
    updateAgentSettings,
    toggleAgent
  } = useResaleAgent();
  const adSettings = {
    enabled: true,
    categories: {
      fashion: true,
      beauty: true,
      lifestyle: true,
      travel: true,
      food: true,
      tech: true
    }
  };
  const adEarnings = {
    totalTokensEarned: 1250,
    totalRevenue: 62.5,
    adInteractions: 42,
    successfulReferrals: 8
  };
  const recentAdInteractions: any[] = [];
  const updateAdSettings = (settings: any) => console.log('Update ad settings:', settings);
  const adLoading = false;
  const {
    tasteEvolution,
    styleDecks,
    tasteInsights,
    tokenActivity
  } = useTasteLab();
  const { items: wardrobeItems, outfits } = useWardrobe();

  const user = state.user;
  if (!user) return null;

  // Calculate user's taste archetype
  const getTasteArchetype = () => {
    if (!user.tasteProfile) return "Cultural Explorer";
    
    const sophistication = user.tasteProfile.vibeProfile?.sophistication || 5;
    const creativity = user.tasteProfile.vibeProfile?.creativity || 5;
    const boldness = user.tasteProfile.vibeProfile?.boldness || 5;
    
    if (sophistication >= 8 && creativity >= 7) return "Sophisticated Creative";
    if (boldness >= 8 && creativity >= 7) return "Bold Innovator";
    if (sophistication >= 7 && boldness <= 4) return "Refined Minimalist";
    if (creativity >= 8) return "Artistic Visionary";
    return "Cultural Explorer";
  };

  const shareProfile = async () => {
    const profileUrl = `${window.location.origin}/profile/${user.id}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${state.user?.name}'s Cultural Profile`,
          text: `Check out my taste journey on FinePOSEY`,
          url: window.location.href
        });
      } else {
        // Fallback to clipboard if share fails or not available
        try {
          await navigator.clipboard.writeText(profileUrl);
          console.log('Profile URL copied to clipboard');
        } catch (error) {
          // Fallback for browsers that don't support Web Share API
          await navigator.clipboard.writeText(window.location.href);
          console.log('Profile URL copied to clipboard');
        }
      }
    } catch (error) {
      console.log('Share failed, falling back to clipboard');
      try {
        await navigator.clipboard.writeText(profileUrl);
        console.log('Profile URL copied to clipboard as fallback');
      } catch (clipboardError) {
        console.log('All sharing methods failed');
      }
    }
  };

  const renderOverviewTab = () => (
    <div className="space-y-12">
      {/* POV Stories Section */}
      <div className="mb-8">
        <POVStories compact={true} />
      </div>

      {/* Taste Profile Archetype */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30 gentle-pulse"></div>
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-white/5 rounded-full mix-blend-multiply filter blur-3xl opacity-20 gentle-pulse" style={{ animationDelay: '3s' }}></div>
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-6 mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm shadow-lg">
              <Brain className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="text-4xl font-light text-white mb-2 tracking-tight">Your Taste Archetype</h3>
              <p className="text-purple-100 text-xl font-light">AI-generated cultural identity</p>
            </div>
          </div>
          <div className="text-5xl font-light mb-6 tracking-tight">{getTasteArchetype()}</div>
          <p className="text-purple-100 text-xl leading-relaxed font-light">
            Your unique blend of sophistication, creativity, and cultural openness creates a distinctive aesthetic that bridges traditional elegance with contemporary innovation.
          </p>
        </div>
      </div>

      {/* Quick Access Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Activate Platform Link */}
        <button
          onClick={() => onPageChange?.('data-connect')}
          className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl shadow-lg p-6 hover:shadow-xl transition-all duration-200 hover-lift text-left"
        >
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm mb-3">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-1">Activate Platform</h3>
          <p className="text-white/80 text-sm">Power up your mall</p>
        </button>

        {/* Vendor Dashboard Link */}
        <button
          onClick={() => onPageChange?.('vendor-dashboard')}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl shadow-lg p-6 hover:shadow-xl transition-all duration-200 hover-lift text-left"
        >
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm mb-3">
            <Store className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-1">Vendor Dashboard</h3>
          <p className="text-white/80 text-sm">Manage products</p>
        </button>

        {/* System Test Link */}
        <button
          onClick={() => onPageChange?.('system-test')}
          className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl shadow-lg p-6 hover:shadow-xl transition-all duration-200 hover-lift text-left"
        >
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm mb-3">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-1">System Tests</h3>
          <p className="text-white/80 text-sm">Run diagnostics</p>
        </button>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition-all duration-200 hover-lift border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <span className="text-3xl font-light text-gray-900">
              {user.interactionHistory?.length || 0}
            </span>
          </div>
          <div className="text-gray-600 font-light text-lg">Cultural Moments</div>
          <div className="text-sm text-green-600 mt-2 font-medium">+12% this week</div>
        </div>
        
        <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition-all duration-200 hover-lift border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center shadow-lg">
              <Star className="w-8 h-8 text-white" />
            </div>
            <span className="text-3xl font-light text-gray-900">
              {styleDecks.length}
            </span>
          </div>
          <div className="text-gray-600 font-light text-lg">Style Decks</div>
          <div className="text-sm text-purple-600 mt-2 font-medium">2 trending</div>
        </div>
        
        <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition-all duration-200 hover-lift border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center shadow-lg">
              <Gift className="w-8 h-8 text-white" />
            </div>
            <span className="text-3xl font-light text-gray-900">
              {exclusiveDeals.filter(deal => !deal.claimed).length}
            </span>
          </div>
          <div className="text-gray-600 font-light text-lg">Exclusive Deals</div>
          <div className="text-sm text-orange-600 mt-2 font-medium">3 expiring soon</div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition-all duration-200 hover-lift border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center shadow-lg">
              <Shirt className="w-8 h-8 text-white" />
            </div>
            <span className="text-3xl font-light text-gray-900">
              {wardrobeItems.length}
            </span>
          </div>
          <div className="text-gray-600 font-light text-lg">Wardrobe Items</div>
          <div className="text-sm text-blue-600 mt-2 font-medium">{resaleSuggestions.length} resale ready</div>
        </div>
      </div>

      {/* Recent Activity Timeline */}
      <div className="bg-white rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">Recent Cultural Journey</h3>
            <p className="text-xl text-gray-600 font-light">Your latest taste discoveries and achievements</p>
          </div>
          <Calendar className="w-8 h-8 text-purple-600" />
        </div>
        
        <div className="space-y-6">
          {tokenActivity.slice(0, 8).map((activity, index) => (
            <div key={activity.id} className="flex items-center space-x-6 p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors hover-lift">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900 text-lg">{activity.activity}</div>
                <div className="text-gray-600 font-light">
                  {activity.timestamp.toLocaleDateString()} • +{activity.tokensEarned} tokens
                </div>
              </div>
              <div className="text-purple-600 font-bold text-xl">
                +{activity.tokensEarned}
              </div>
            </div>
          ))}
          
          {tokenActivity.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h4 className="text-2xl font-light text-gray-600 mb-2">Your cultural journey starts here</h4>
              <p className="text-gray-500 font-light text-lg">Complete quizzes and interact with content to build your timeline</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderTasteGraphTab = () => (
    <div className="space-y-12">
      {/* Taste Profile Breakdown */}
      <div className="bg-white rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h3 className="text-4xl font-light text-gray-900 mb-4 tracking-tight">Your Cultural DNA</h3>
            <p className="text-xl text-gray-600 font-light">Deep dive into your taste profile and cultural influences</p>
          </div>
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
        </div>

        {user.tasteProfile ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Vibe Profile Radar */}
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
              <h4 className="text-2xl font-medium text-gray-900 mb-8 tracking-tight">Vibe Profile</h4>
              <div className="space-y-6">
                {Object.entries(user.tasteProfile.vibeProfile || {}).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex justify-between mb-3">
                      <span className="text-gray-700 capitalize text-lg font-light">{key}</span>
                      <span className="font-bold text-purple-600 text-xl">{value}/10</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4 shadow-inner">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-blue-500 h-4 rounded-full transition-all duration-1000 shadow-lg relative overflow-hidden"
                        style={{ width: `${(value / 10) * 100}%` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent animate-gradient"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Style Preferences */}
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
              <h4 className="text-2xl font-medium text-gray-900 mb-8 tracking-tight">Style DNA</h4>
              <div className="space-y-6">
                <div>
                  <span className="text-lg font-medium text-gray-700 mb-3 block">Preferred Aesthetics</span>
                  <div className="flex flex-wrap gap-3">
                    {(user.tasteProfile.stylePreferences?.aesthetics || ['minimalist', 'luxury', 'cultural']).map((aesthetic, index) => (
                      <span key={index} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-2xl font-medium">
                        {aesthetic}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <span className="text-lg font-medium text-gray-700 mb-3 block">Color Palette</span>
                  <div className="flex space-x-3">
                    {['#000000', '#FFFFFF', '#8B7355', '#D4AF37', '#4A5568'].map((color, index) => (
                      <div 
                        key={index}
                        className="w-12 h-12 rounded-2xl border-2 border-gray-300 shadow-lg hover:shadow-xl transition-all duration-200 hover-scale"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-lg font-medium text-gray-700 mb-3 block">Price Range</span>
                  <div>
                    <span className="px-4 py-2 bg-green-100 text-green-700 rounded-2xl font-medium text-lg">
                      ${user.tasteProfile.stylePreferences?.priceRange?.min || 50} - ${user.tasteProfile.stylePreferences?.priceRange?.max || 500}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <Brain className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h4 className="text-3xl font-light text-gray-600 mb-4 tracking-tight">
              Complete Your Taste Profile
            </h4>
            <p className="text-gray-500 mb-8 text-xl font-light leading-relaxed">
              Take the TASTE AI quiz to unlock your cultural DNA analysis
            </p>
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-4 rounded-2xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium text-lg shadow-lg hover:shadow-xl hover-scale">
              Take Quiz Now
            </button>
          </div>
        )}
      </div>

      {/* Cultural Influences Map */}
      <div className="bg-white rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">Cultural Influences</h3>
            <p className="text-xl text-gray-600 font-light">The cultures that shape your aesthetic</p>
          </div>
          <Map className="w-8 h-8 text-blue-600" />
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {(user.tasteProfile?.culturalInfluences || [
            { culture: 'Japanese', influence: 8.5 },
            { culture: 'Italian', influence: 7.2 },
            { culture: 'Scandinavian', influence: 6.8 },
            { culture: 'French', influence: 5.9 }
          ]).map((influence, index) => (
            <div key={index} className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors hover-lift">
              <div className="text-4xl mb-4">
                {influence.culture === 'Japanese' ? '🇯🇵' :
                 influence.culture === 'Italian' ? '🇮🇹' :
                 influence.culture === 'Scandinavian' ? '🇸🇪' :
                 influence.culture === 'French' ? '🇫🇷' : '🌍'}
              </div>
              <div className="font-medium text-gray-900 text-lg">{influence.culture}</div>
              <div className="text-purple-600 font-bold text-xl">{influence.influence}/10</div>
            </div>
          ))}
        </div>
      </div>

      {/* Taste Evolution */}
      <TasteEvolutionChart evolution={tasteEvolution} />

      {/* AI Insights Deep Dive */}
      <div className="bg-white rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">AI Insights Archive</h3>
            <p className="text-xl text-gray-600 font-light">Your personalized cultural intelligence</p>
          </div>
          <Eye className="w-8 h-8 text-indigo-600" />
        </div>
        
        <div className="space-y-6">
          {tasteInsights.map((insight) => (
            <div key={insight.id} className="border-l-4 border-purple-500 pl-8 py-6 bg-purple-50 rounded-r-2xl hover:bg-purple-100 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-purple-900 text-xl mb-2">{insight.title}</h4>
                  <p className="text-purple-700 text-lg leading-relaxed font-light">{insight.description}</p>
                  <div className="flex items-center space-x-6 mt-4">
                    <span className="text-sm text-purple-600 font-medium">
                      {Math.round(insight.confidence * 100)}% confidence
                    </span>
                    {insight.actionable && (
                      <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
                        Actionable
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-sm text-purple-600 font-light">
                  {insight.createdAt.toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPersonalFeedTab = () => (
    <div className="space-y-8">
      {/* Personal Feed Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl shadow-lg p-12 text-white">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-4xl font-light mb-4 tracking-tight">Personal Taste Feed™</h2>
            <p className="text-purple-100 text-xl leading-relaxed font-light">
              Your curated highlight collection organized in folders
            </p>
          </div>
          <Folder className="w-16 h-16 text-purple-200" />
        </div>
        <div className="grid grid-cols-3 gap-6 mt-8">
          <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <div className="text-4xl font-light mb-2">15</div>
            <div className="text-purple-100 font-light">Highlights</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <div className="text-4xl font-light mb-2">3</div>
            <div className="text-purple-100 font-light">Folders</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <div className="text-4xl font-light mb-2">9.2</div>
            <div className="text-purple-100 font-light">AI Score</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <button
          onClick={() => onPageChange?.('seasonal-hub')}
          className="bg-gradient-to-br from-orange-500 to-pink-500 rounded-3xl shadow-lg p-8 border border-orange-200 hover:shadow-xl transition-all duration-200 hover-lift text-left group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <ExternalLink className="w-6 h-6 text-white/80 group-hover:text-white transition-colors" />
          </div>
          <h3 className="text-2xl font-light text-white mb-2">Seasonal Hub™</h3>
          <p className="text-white/90 font-light">Plan trips & events</p>
        </button>

        <button
          onClick={() => onPageChange?.('personal-feed')}
          className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-200 hover-lift text-left group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <ExternalLink className="w-6 h-6 text-gray-400 group-hover:text-purple-600 transition-colors" />
          </div>
          <h3 className="text-2xl font-light text-gray-900 mb-2">View Full Feed</h3>
          <p className="text-gray-600 font-light">Experience your curated highlights</p>
        </button>

        <button
          onClick={() => onPageChange?.('earnings')}
          className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-200 hover-lift text-left group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <DollarSign className="w-8 h-8 text-white" />
            </div>
            <ExternalLink className="w-6 h-6 text-gray-400 group-hover:text-green-600 transition-colors" />
          </div>
          <h3 className="text-2xl font-light text-gray-900 mb-2">My Earnings</h3>
          <p className="text-gray-600 font-light">Track performance & payouts</p>
        </button>

        <button
          onClick={() => onPageChange?.('wallet')}
          className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-200 hover-lift text-left group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Wallet className="w-8 h-8 text-white" />
            </div>
            <ExternalLink className="w-6 h-6 text-gray-400 group-hover:text-blue-600 transition-colors" />
          </div>
          <h3 className="text-2xl font-light text-gray-900 mb-2">My Wallet</h3>
          <p className="text-gray-600 font-light">Balance & transactions</p>
        </button>

        <button
          onClick={() => onPageChange?.('wallet')}
          className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-200 hover-lift text-left group relative"
        >
          <div className="absolute top-4 right-4 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            NEW
          </div>
          <div className="flex items-center justify-between mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Share2 className="w-8 h-8 text-white" />
            </div>
            <ExternalLink className="w-6 h-6 text-gray-400 group-hover:text-cyan-600 transition-colors" />
          </div>
          <h3 className="text-2xl font-light text-gray-900 mb-2">Send Invoice</h3>
          <p className="text-gray-600 font-light">Request payment from friends</p>
        </button>

        <button
          className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-200 hover-lift text-left group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Camera className="w-8 h-8 text-white" />
            </div>
            <ExternalLink className="w-6 h-6 text-gray-400 group-hover:text-pink-600 transition-colors" />
          </div>
          <h3 className="text-2xl font-light text-gray-900 mb-2">Create Content</h3>
          <p className="text-gray-600 font-light">Upload new highlights</p>
        </button>
      </div>

      {/* Folders Overview */}
      <div className="bg-white rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">Your Folders</h3>
            <p className="text-xl text-gray-600 font-light">Organized collections of your best highlights</p>
          </div>
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-2xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium text-lg shadow-lg hover:shadow-xl hover-scale">
            Create Folder
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Spring 2024 Collection', count: 5, cover: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800' },
            { title: 'Sustainable Fashion Journey', count: 5, cover: 'https://images.pexels.com/photos/4066041/pexels-photo-4066041.jpeg?auto=compress&cs=tinysrgb&w=800' },
            { title: 'Tokyo Street Style', count: 5, cover: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800' }
          ].map((folder, index) => (
            <div key={index} className="bg-gray-50 rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-200 hover-lift border border-gray-100 group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={folder.cover}
                  alt={folder.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="text-white font-bold text-xl mb-1">{folder.title}</h4>
                  <p className="text-white/90 text-sm">{folder.count} highlights</p>
                </div>
              </div>
              <div className="p-6">
                <button
                  onClick={() => onPageChange?.('personal-feed')}
                  className="w-full bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 transition-colors"
                >
                  View Folder
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feed Settings */}
      <div className="bg-gray-50 rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">Feed Settings</h3>
            <p className="text-xl text-gray-600 font-light">Control your Personal Feed visibility and preferences</p>
          </div>
          <Settings className="w-8 h-8 text-gray-600" />
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between p-6 bg-white rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 text-lg mb-1">Public Feed</h4>
              <p className="text-gray-600 font-light">Allow others to discover your Personal Feed</p>
            </div>
            <button className="w-16 h-8 bg-purple-600 rounded-full relative">
              <div className="absolute right-1 top-1 w-6 h-6 bg-white rounded-full shadow-md" />
            </button>
          </div>

          <div className="flex items-center justify-between p-6 bg-white rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 text-lg mb-1">AI Ranking</h4>
              <p className="text-gray-600 font-light">Use AI to rank and organize your highlights</p>
            </div>
            <button className="w-16 h-8 bg-purple-600 rounded-full relative">
              <div className="absolute right-1 top-1 w-6 h-6 bg-white rounded-full shadow-md" />
            </button>
          </div>

          <div className="flex items-center justify-between p-6 bg-white rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 text-lg mb-1">Folder Previews</h4>
              <p className="text-gray-600 font-light">Show folder CTAs after highlights</p>
            </div>
            <button className="w-16 h-8 bg-purple-600 rounded-full relative">
              <div className="absolute right-1 top-1 w-6 h-6 bg-white rounded-full shadow-md" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMyCreationsTab = () => (
    <div className="space-y-12">
      {/* Style Decks Gallery */}
      <div className="bg-white rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">Style Decks</h3>
            <p className="text-xl text-gray-600 font-light">Your curated collections and aesthetic expressions</p>
          </div>
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-2xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium text-lg shadow-lg hover:shadow-xl hover-scale">
            Create New Deck
          </button>
        </div>
        
        {styleDecks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {styleDecks.map((deck) => (
              <div key={deck.id} className="bg-gray-50 rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-200 hover-lift border border-gray-100">
                <img
                  src={deck.coverImage}
                  alt={deck.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-gray-900 text-xl mb-2">{deck.name}</h4>
                      <p className="text-gray-600 font-light">{deck.description}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      deck.isPublic 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {deck.isPublic ? 'Public' : 'Private'}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-gray-600 mb-6 font-light">
                    <span>{deck.items.length} items</span>
                    <span className="text-purple-600 font-medium">{deck.theme}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6 text-gray-600 font-light">
                      <span>❤️ {deck.likes}</span>
                      <span>📌 {deck.saves}</span>
                    </div>
                    <button className="text-purple-600 hover:text-purple-700 font-medium">
                      Edit →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Palette className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h4 className="text-3xl font-light text-gray-600 mb-4 tracking-tight">
              No Style Decks Yet
            </h4>
            <p className="text-gray-500 mb-8 text-xl font-light leading-relaxed">
              Create your first style deck to start curating your perfect collections
            </p>
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-4 rounded-2xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium text-lg shadow-lg hover:shadow-xl hover-scale">
              Create Your First Deck
            </button>
          </div>
        )}
      </div>

      {/* Content Contributions */}
      <div className="bg-gray-50 rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">Content Contributions</h3>
            <p className="text-xl text-gray-600 font-light">Your impact on the FinePOSEY community</p>
          </div>
          <Camera className="w-8 h-8 text-blue-600" />
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-8 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl hover-lift">
            <div className="text-4xl font-light text-blue-600 mb-2">12</div>
            <div className="text-blue-700 font-light">Photos Shared</div>
          </div>
          <div className="text-center p-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl hover-lift">
            <div className="text-4xl font-light text-green-600 mb-2">5</div>
            <div className="text-green-700 font-light">Videos Posted</div>
          </div>
          <div className="text-center p-8 bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl hover-lift">
            <div className="text-4xl font-light text-purple-600 mb-2">847</div>
            <div className="text-purple-700 font-light">Total Likes</div>
          </div>
          <div className="text-center p-8 bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl hover-lift">
            <div className="text-4xl font-light text-orange-600 mb-2">234</div>
            <div className="text-orange-700 font-light">Saves</div>
          </div>
        </div>
      </div>

      {/* Visual Portfolios */}
      <div className="bg-white rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">Visual Portfolios</h3>
            <p className="text-xl text-gray-600 font-light">Curated visual stories of your taste journey</p>
          </div>
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-2xl transition-colors font-medium">
            Create Portfolio
          </button>
        </div>
        
        <div className="text-center py-20">
          <Layers className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h4 className="text-3xl font-light text-gray-600 mb-4 tracking-tight">
            No Visual Portfolios Yet
          </h4>
          <p className="text-gray-500 mb-8 text-xl font-light leading-relaxed">
            Create stunning visual stories of your taste journey
          </p>
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-4 rounded-2xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium text-lg shadow-lg hover:shadow-xl hover-scale">
            Create First Portfolio
          </button>
        </div>
      </div>
    </div>
  );

  const renderMarketplaceActivityTab = () => (
    <div className="space-y-12">
      {/* Marketplace Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover-lift">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-12 h-12" />
            <span className="text-4xl font-light">$1,247</span>
          </div>
          <div className="text-green-100 text-lg font-light">Total Earnings</div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover-lift">
          <div className="flex items-center justify-between mb-4">
            <Target className="w-12 h-12" />
            <span className="text-4xl font-light">3</span>
          </div>
          <div className="text-blue-100 text-lg font-light">Active Listings</div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-3xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover-lift">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-12 h-12" />
            <span className="text-4xl font-light">156</span>
          </div>
          <div className="text-purple-100 text-lg font-light">Subscribers</div>
        </div>
      </div>

      {/* Taste Graph Listings */}
      <div className="bg-white rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">My Taste Graph Listings</h3>
            <p className="text-xl text-gray-600 font-light">License your cultural intelligence to brands</p>
          </div>
          <button className="bg-purple-600 text-white px-6 py-3 rounded-2xl hover:bg-purple-700 transition-colors font-medium">
            Create Listing
          </button>
        </div>
        
        <div className="text-center py-20">
          <BarChart3 className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h4 className="text-3xl font-light text-gray-600 mb-4 tracking-tight">
            No Marketplace Listings
          </h4>
          <p className="text-gray-500 mb-8 text-xl font-light leading-relaxed">
            License your taste data to brands and earn revenue
          </p>
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-4 rounded-2xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium text-lg shadow-lg hover:shadow-xl hover-scale">
            Create First Listing
          </button>
        </div>
      </div>

      {/* NFT Collection */}
      <div className="bg-gray-50 rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">Taste Graph NFTs</h3>
            <p className="text-xl text-gray-600 font-light">Dynamic cultural assets that evolve with you</p>
          </div>
          <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-2xl hover:from-yellow-600 hover:to-orange-600 transition-all duration-200 font-medium">
            Mint NFT
          </button>
        </div>
        
        <div className="text-center py-20">
          <Sparkles className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h4 className="text-3xl font-light text-gray-600 mb-4 tracking-tight">
            No NFTs Minted
          </h4>
          <p className="text-gray-500 mb-8 text-xl font-light leading-relaxed">
            Create dynamic NFTs that evolve with your taste journey
          </p>
          <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-12 py-4 rounded-2xl hover:from-yellow-600 hover:to-orange-600 transition-all duration-200 font-medium text-lg shadow-lg hover:shadow-xl hover-scale">
            Mint Your First NFT
          </button>
        </div>
      </div>
    </div>
  );

  const renderWardrobeResaleTab = () => (
    <div className="space-y-12">
      {/* Wardrobe Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover-lift">
          <div className="flex items-center justify-between mb-4">
            <Shirt className="w-12 h-12" />
            <span className="text-4xl font-light">{wardrobeItems.length}</span>
          </div>
          <div className="text-blue-100 text-lg font-light">Total Items</div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover-lift">
          <div className="flex items-center justify-between mb-4">
            <Recycle className="w-12 h-12" />
            <span className="text-4xl font-light">{resaleSuggestions.length}</span>
          </div>
          <div className="text-green-100 text-lg font-light">Resale Ready</div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-3xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover-lift">
          <div className="flex items-center justify-between mb-4">
            <ShoppingBag className="w-12 h-12" />
            <span className="text-4xl font-light">{myResaleListings.length}</span>
          </div>
          <div className="text-purple-100 text-lg font-light">Listed Items</div>
        </div>
        
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover-lift">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-12 h-12" />
            <span className="text-4xl font-light">$2,340</span>
          </div>
          <div className="text-orange-100 text-lg font-light">Potential Value</div>
        </div>
      </div>

      {/* AI Resale Suggestions */}
      <div className="bg-white rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">AI Resale Suggestions</h3>
            <p className="text-xl text-gray-600 font-light">Items ready for your next sale</p>
          </div>
          <Bot className="w-8 h-8 text-purple-600" />
        </div>
        
        {resaleSuggestions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resaleSuggestions.slice(0, 6).map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-3xl p-6 hover:shadow-lg transition-all duration-200 hover-lift">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-40 object-cover rounded-2xl mb-4"
                />
                <h4 className="font-medium text-gray-900 mb-2 text-lg">{item.name}</h4>
                <p className="text-gray-600 mb-4 font-light">{item.brand}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-purple-600">
                    ${Math.round(item.price * 0.7)}
                  </span>
                  <button
                    onClick={() => createResaleListing(item.id)}
                    className="bg-purple-600 text-white px-4 py-2 rounded-xl hover:bg-purple-700 transition-colors font-medium"
                  >
                    List Item
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Recycle className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h4 className="text-3xl font-light text-gray-600 mb-4 tracking-tight">
              No Resale Suggestions
            </h4>
            <p className="text-gray-500 text-xl font-light leading-relaxed">
              Add items to your wardrobe to get AI-powered resale suggestions
            </p>
          </div>
        )}
      </div>

      {/* My Active Listings */}
      <div className="bg-gray-50 rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div>
          <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">My Active Listings</h3>
          <p className="text-xl text-gray-600 font-light mb-8">Items currently available for purchase</p>
        </div>
        
        {myResaleListings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {myResaleListings.map((item) => (
              <ResaleItemCard
                key={item.id}
                item={item}
                onPurchase={() => {}}
                onMakeOffer={() => {}}
                isOwner={true}
                showTasteMatch={false}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h4 className="text-3xl font-light text-gray-600 mb-4 tracking-tight">
              No Active Listings
            </h4>
            <p className="text-gray-500 text-xl font-light leading-relaxed">
              List items from your wardrobe to start earning
            </p>
          </div>
        )}
      </div>
    </div>
  );

  const renderTastemakerTab = () => (
    <TastemakerDashboard />
  );

  const renderAIAgentsTab = () => (
    <div className="space-y-8">
      {/* AI Commerce Agent */}
      {commerceAgent ? (
        <AICommerceAgentCard
          agent={commerceAgent}
          onToggle={toggleAgent}
          onUpdateSettings={updateAgentSettings}
        />
      ) : (
        <div className="bg-white rounded-3xl shadow-lg p-12 text-center border border-gray-100 hover-lift">
          <Bot className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h3 className="text-3xl font-light text-gray-600 mb-4 tracking-tight">
            No AI Agents Active
          </h3>
          <p className="text-gray-500 mb-8 text-xl font-light leading-relaxed">
            Create AI agents to automate shopping, reselling, and recommendations
          </p>
          <button
            onClick={() => createCommerceAgent('shop_for_me', { budgetRange: { min: 0, max: 500 } })}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-4 rounded-2xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium text-lg shadow-lg hover:shadow-xl hover-scale"
          >
            Create Your First Agent
          </button>
        </div>
      )}
    </div>
  );

  const renderAdEarningsTab = () => (
    <div className="space-y-12">
      {/* Earnings Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover-lift">
          <div className="flex items-center justify-between mb-4">
            <ZapIcon className="w-12 h-12" />
            <span className="text-4xl font-light">{adEarnings.totalTokensEarned}</span>
          </div>
          <div className="text-green-100 text-lg font-light">Total Tokens Earned</div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover-lift">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-12 h-12" />
            <span className="text-4xl font-light">${adEarnings.totalRevenue.toFixed(2)}</span>
          </div>
          <div className="text-blue-100 text-lg font-light">Total Revenue</div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-3xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover-lift">
          <div className="flex items-center justify-between mb-4">
            <Eye className="w-12 h-12" />
            <span className="text-4xl font-light">{adEarnings.adInteractions}</span>
          </div>
          <div className="text-purple-100 text-lg font-light">Ad Interactions</div>
        </div>
        
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover-lift">
          <div className="flex items-center justify-between mb-4">
            <Target className="w-12 h-12" />
            <span className="text-4xl font-light">{adEarnings.successfulReferrals}</span>
          </div>
          <div className="text-orange-100 text-lg font-light">Successful Referrals</div>
        </div>
      </div>

      {/* Recent Ad Interactions */}
      <div className="bg-white rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div>
          <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">Recent Ad Interactions</h3>
          <p className="text-xl text-gray-600 font-light mb-8">Your latest earning activities</p>
        </div>
        <div className="space-y-6">
          {recentAdInteractions.slice(0, 10).map((interaction) => (
            <div key={interaction.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors hover-lift">
              <div className="flex items-center space-x-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  interaction.type === 'conversion' ? 'bg-green-100' :
                  interaction.type === 'click' ? 'bg-blue-100' :
                  interaction.type === 'boost' ? 'bg-purple-100' :
                  'bg-gray-100'
                }`}>
                  {interaction.type === 'conversion' ? <DollarSign className="w-6 h-6 text-green-600" /> :
                   interaction.type === 'click' ? <Eye className="w-6 h-6 text-blue-600" /> :
                   interaction.type === 'boost' ? <Zap className="w-6 h-6 text-purple-600" /> :
                   <BarChart3 className="w-6 h-6 text-gray-600" />}
                </div>
                <div>
                  <div className="font-medium text-gray-900 capitalize text-lg">
                    {interaction.type} • {interaction.metadata?.brandName || 'Unknown Brand'}
                  </div>
                  <div className="text-gray-600 font-light">
                    {interaction.metadata?.adCategory} • {interaction.timestamp.toLocaleDateString()}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-purple-600 text-xl">+{interaction.tokensEarned} tokens</div>
                {interaction.metadata?.conversionValue && (
                  <div className="text-green-600 font-light">
                    ${(interaction.metadata.conversionValue * 0.05).toFixed(2)} revenue
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAchievementsTab = () => (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div>
          <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">Your Badges</h3>
          <p className="text-xl text-gray-600 font-light mb-8">Recognition for your cultural contributions</p>
        </div>
        <TastemakerBadges 
          badges={tastemakerProfile?.badges || []} 
          showAll={true}
        />
      </div>
      
      <div className="bg-gray-50 rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div>
          <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">Achievements</h3>
          <p className="text-xl text-gray-600 font-light mb-8">Milestones in your tastemaker journey</p>
        </div>
        <div className="space-y-6">
          {tastemakerProfile?.achievements.map((achievement) => (
            <div key={achievement.id} className="border-l-4 border-purple-500 pl-8 py-6 bg-purple-50 rounded-r-2xl">
              <h4 className="font-medium text-gray-900 text-xl mb-2">{achievement.title}</h4>
              <p className="text-gray-600 font-light mb-4">{achievement.description}</p>
              <div className="flex items-center space-x-6">
                <span className="text-sm text-purple-600 font-medium">
                  +{achievement.pointsAwarded} points
                </span>
                <span className="text-sm text-gray-500 font-light">
                  {achievement.unlockedAt.toLocaleDateString()}
                </span>
              </div>
            </div>
          )) || (
            <div className="text-center py-12">
              <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg font-light">No achievements yet</p>
              <p className="text-gray-500 font-light">Complete quizzes and create content to earn achievements</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderFacePinTab = () => (
    <div className="space-y-12">
      {/* Face Pin Status Card */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30 gentle-pulse"></div>
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-6 mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm shadow-lg">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="text-4xl font-light text-white mb-2 tracking-tight">Face Pin™ Protection</h3>
              <p className="text-blue-100 text-xl font-light">Your identity is secured and monetized</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-8">
            <div>
              <div className="text-5xl font-light mb-2">24</div>
              <div className="text-blue-100 text-lg">Appearances</div>
            </div>
            <div>
              <div className="text-5xl font-light mb-2">$156</div>
              <div className="text-blue-100 text-lg">Earned</div>
            </div>
            <div>
              <div className="text-5xl font-light mb-2">18</div>
              <div className="text-blue-100 text-lg">Pending Approvals</div>
            </div>
          </div>
        </div>
      </div>

      {/* Face Pin Presence Score */}
      <FacePinPresenceScore userId={user.id} />

      {/* Face Pin Dashboard */}
      <FacePinDashboard
        facePinData={user.facePin}
        onUpdateSettings={(settings: any) => console.log('Update Face Pin settings:', settings)}
      />

      {/* Royalty Tracker */}
      <FacePinRoyaltyTracker userId={user.id} />

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <button
          onClick={() => onPageChange?.('face-pin')}
          className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover-lift hover:shadow-xl transition-all duration-300 text-left group"
        >
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h4 className="text-2xl font-medium text-gray-900">Full Dashboard</h4>
              <p className="text-gray-600">Manage all Face Pin settings</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => onPageChange?.('feeds')}
          className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover-lift hover:shadow-xl transition-all duration-300 text-left group"
        >
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center group-hover:bg-purple-200 transition-colors">
              <Layers className="w-8 h-8 text-purple-600" />
            </div>
            <div>
              <h4 className="text-2xl font-medium text-gray-900">Taste Feeds</h4>
              <p className="text-gray-600">Browse 14 category channels</p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );

  const renderSettingsTab = () => (
    <div className="space-y-12">
      {/* Basic Profile Settings */}
      <div className="bg-white rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div>
          <h3 className="text-3xl font-light text-gray-900 mb-2 tracking-tight">Profile Settings</h3>
          <p className="text-xl text-gray-600 font-light mb-8">Manage your account information</p>
        </div>
        <div className="space-y-8">
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-3">
              Display Name
            </label>
            <input
              type="text"
              value={user.name}
              className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
              readOnly
            />
          </div>
          
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-3">
              Email
            </label>
            <input
              type="email"
              value={user.email}
              className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
              readOnly
            />
          </div>
        </div>
      </div>

      {/* Ad Personalization Settings */}
      <div className="bg-gray-50 rounded-3xl shadow-lg p-12 border border-gray-100 hover-lift">
        <div className="flex items-center space-x-4 mb-8">
          <Target className="w-8 h-8 text-purple-600" />
          <div>
            <h3 className="text-3xl font-light text-gray-900 tracking-tight">Ad Personalization Settings</h3>
            <p className="text-xl text-gray-600 font-light">Control how you earn from personalized advertising</p>
          </div>
        </div>
        
        <div className="space-y-8">
          {/* Master Toggle */}
          <div className="flex items-center justify-between p-6 bg-purple-50 rounded-2xl border border-purple-200">
            <div>
              <h4 className="font-medium text-purple-900 text-xl mb-2">Enable Personalized Ads</h4>
              <p className="text-purple-700 font-light">
                See relevant ads based on your taste profile and earn Culture Tokens
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={adSettings.enabled}
                onChange={(e) => updateAdSettings({ enabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-7 after:w-7 after:transition-all peer-checked:bg-purple-600"></div>
            </label>
          </div>

          {adSettings.enabled && (
            <>
              {/* Ad Categories */}
              <div>
                <h4 className="font-medium text-gray-900 mb-6 text-xl">Ad Categories</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {Object.entries(adSettings.categories).map(([category, enabled]) => (
                    <label key={category} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-2xl hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={enabled}
                        onChange={(e) => updateAdSettings({
                          categories: {
                            ...adSettings.categories,
                            [category]: e.target.checked
                          }
                        })}
                        className="rounded border-gray-300 text-purple-600 focus:ring-purple-500 w-5 h-5"
                      />
                      <span className="font-medium text-gray-900 capitalize text-lg">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Privacy Notice */}
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200">
                <div className="flex items-start space-x-4">
                  <Shield className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h5 className="font-medium text-blue-900 mb-3 text-lg">Your Privacy is Protected</h5>
                    <div className="text-blue-800 space-y-2 font-light">
                      <p>• Your personal data is never sold, only taste patterns are shared</p>
                      <p>• All ad targeting is done through anonymized taste vectors</p>
                      <p>• You can revoke consent and delete your data anytime</p>
                      <p>• Earnings are transparent and tracked in your Culture Wallet</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <PageHeader
        title="Profile"
        subtitle={state.user?.name || 'Your Profile'}
        onBack={() => onPageChange?.('feed')}
        showBack={true}
      />
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 opacity-30" />
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-gradient-to-br from-blue-400 to-purple-400 opacity-20"
              style={{
                width: Math.random() * 6 + 2 + 'px',
                height: Math.random() * 6 + 2 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animation: `float ${Math.random() * 10 + 10}s infinite ease-in-out`,
                animationDelay: Math.random() * 5 + 's',
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-20 pb-32 relative z-10">
        {/* Tab Navigation */}
        <div className="bg-white rounded-3xl shadow-lg mb-12 overflow-hidden border border-gray-100">
          <div className="flex overflow-x-auto scrollbar-hide">
            {[
              { id: 'overview', label: 'Overview', icon: User },
              { id: 'personal-feed', label: 'Personal Feed™', icon: Folder },
              { id: 'taste-graph', label: 'Taste Graph', icon: Brain },
              { id: 'my-creations', label: 'My Creations', icon: Palette },
              { id: 'tastemaker', label: 'Tastemaker', icon: Crown },
              { id: 'marketplace-activity', label: 'Marketplace', icon: ShoppingBag },
              { id: 'wardrobe-resale', label: 'Wardrobe', icon: Shirt },
              { id: 'ai-agents', label: 'AI Agents', icon: Bot },
              { id: 'achievements', label: 'Achievements', icon: Award },
              { id: 'ad-earnings', label: 'Ad Earnings', icon: Target },
              { id: 'face-pin', label: 'Face Pin™', icon: Shield },
              { id: 'settings', label: 'Settings', icon: Settings }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as typeof activeTab)}
                className={`flex-shrink-0 flex items-center justify-center space-x-3 py-6 px-8 font-medium transition-colors border-b-2 ${
                  activeTab === id
                    ? 'text-purple-600 border-purple-600 bg-purple-50'
                    : 'text-gray-600 hover:text-gray-900 border-transparent hover:bg-gray-50'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="whitespace-nowrap text-lg">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[600px]">
          {activeTab === 'overview' && renderOverviewTab()}
          {activeTab === 'personal-feed' && renderPersonalFeedTab()}
          {activeTab === 'taste-graph' && renderTasteGraphTab()}
          {activeTab === 'my-creations' && renderMyCreationsTab()}
          {activeTab === 'tastemaker' && renderTastemakerTab()}
          {activeTab === 'marketplace-activity' && renderMarketplaceActivityTab()}
          {activeTab === 'wardrobe-resale' && renderWardrobeResaleTab()}
          {activeTab === 'ai-agents' && renderAIAgentsTab()}
          {activeTab === 'achievements' && renderAchievementsTab()}
          {activeTab === 'ad-earnings' && renderAdEarningsTab()}
          {activeTab === 'face-pin' && renderFacePinTab()}
          {activeTab === 'settings' && renderSettingsTab()}
        </div>
      </div>

      {/* Floating Clique Manager Button */}
      <button
        onClick={() => setShowCliqueManager(true)}
        className="fixed bottom-24 right-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 z-40"
        aria-label="Manage Connections"
      >
        <Users className="w-6 h-6" />
      </button>

      {/* Clique Manager Modal */}
      {showCliqueManager && (
        <CliqueManager onClose={() => setShowCliqueManager(false)} />
      )}
    </div>
  );
};