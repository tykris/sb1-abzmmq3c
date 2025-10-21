import React from 'react';
import { TrendingUp, Star, Coins, Sparkles, Crown, Calendar, Gift, ArrowUpRight, Zap, Globe, Brain, Bell, ShoppingBag, Store, User, Database, Cpu, Wifi, BarChart3 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTastemakerEngine } from '../hooks/useTastemakerEngine';

interface DashboardWidgetsProps {
  onNavigate: (page: string) => void;
  className?: string;
}

export const DashboardWidgets: React.FC<DashboardWidgetsProps> = ({ 
  onNavigate, 
  className = '' 
}) => {
  const { state } = useAppContext();
  const { tastemakerProfile } = useTastemakerEngine();

  const widgets = [
    {
      id: 'tokens',
      title: 'Culture Tokens',
      value: state.user?.cultureTokens || 0,
      icon: Sparkles,
      gradient: 'from-purple-500 via-purple-600 to-indigo-600',
      accentColor: 'text-purple-100',
      bgPattern: 'bg-purple-500/10',
      action: () => onNavigate('taste-lab'),
      subtitle: 'Earned through curation',
      trend: '+12 today'
    },
    {
      id: 'rank',
      title: 'Tastemaker Status',
      value: tastemakerProfile?.rank || 'Emerging',
      icon: Crown,
      gradient: 'from-blue-500 via-rose-600 to-red-600',
      accentColor: 'text-blue-100',
      bgPattern: 'bg-blue-500/10',
      action: () => onNavigate('profile'),
      isText: true,
      subtitle: 'Cultural influence level',
      trend: 'Rising'
    },
    {
      id: 'daily-quiz',
      title: 'Daily Insights',
      value: 'Ready',
      icon: Zap,
      gradient: 'from-blue-500 via-cyan-600 to-teal-600',
      accentColor: 'text-blue-100',
      bgPattern: 'bg-blue-500/10',
      action: () => onNavigate('taste-lab'),
      isText: true,
      subtitle: 'Refine your taste graph',
      trend: '2 min quiz'
    },
    {
      id: 'marketplace',
      title: 'Marketplace',
      value: '$2.8M',
      icon: Gift,
      gradient: 'from-emerald-500 via-green-600 to-teal-600',
      accentColor: 'text-emerald-100',
      bgPattern: 'bg-emerald-500/10',
      action: () => onNavigate('marketplace'),
      isText: true,
      subtitle: 'Total market volume',
      trend: '+23% growth'
    }
  ];

  return (
    <div className={`glass-nav backdrop-premium border-b border-white/10 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 py-3">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-display text-xl text-gray-900 tracking-tight">Your Cultural Dashboard</h2>
            <p className="text-body-premium text-gray-600 mt-1">Track your taste journey and cultural impact</p>
          </div>
          <div className="flex items-center space-x-2 glass-apple px-4 py-2 rounded-apple-xl">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-apple-body font-medium text-gray-700">Live Updates</span>
          </div>
        </div>

        {/* Premium Widget Grid */}
        <div className="space-y-6">
          {/* Primary Metrics Row */}
          <div className="flex space-x-4 overflow-x-auto scrollbar-hide smooth-scroll pb-2">
          {widgets.map((widget, index) => {
            const IconComponent = widget.icon;
            
            return (
              <button
                key={widget.id}
                onClick={widget.action}
                className="group relative overflow-hidden bg-white/95 backdrop-blur-xl rounded-apple-3xl border border-white/20 shadow-tesla hover:shadow-premium tesla-transition hover-lift touch-target gpu-accelerated will-change-transform flex-shrink-0 w-64"
                style={{ 
                  animationDelay: `${index * 150}ms`,
                  animation: 'appleFadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards'
                }}
              >
                {/* Background Pattern */}
                <div className={`absolute inset-0 ${widget.bgPattern} opacity-0 group-hover:opacity-100 tesla-transition rounded-apple-3xl`}></div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 opacity-0 group-hover:opacity-100 tesla-transition rounded-apple-3xl"></div>
                
                {/* Content */}
                <div className="relative z-10 p-4">
                  {/* Icon & Value Row */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 bg-gradient-to-br ${widget.gradient} rounded-apple-2xl flex items-center justify-center shadow-floating group-hover:scale-110 tesla-transition premium-float`}>
                      <IconComponent className="w-6 h-6 text-white drop-shadow-lg" />
                    </div>
                    
                    <div className="text-right">
                      <div className={`text-display tesla-transition group-hover:scale-105 ${
                        widget.isText ? 'text-lg text-gray-900 font-bold capitalize' : 'text-xl text-gray-900 font-bold'
                      }`}>
                        {widget.value}
                      </div>
                      {widget.trend && (
                        <div className="flex items-center justify-end space-x-1 mt-1">
                          <ArrowUpRight className="w-3 h-3 text-green-500" />
                          <span className="text-apple-caption text-green-600 font-medium">{widget.trend}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Title & Subtitle */}
                  <div className="space-y-2">
                    <h3 className="text-headline text-base text-gray-900 group-hover:text-gray-800 tesla-transition tracking-tight">
                      {widget.title}
                    </h3>
                    <p className="text-sm text-gray-600 group-hover:text-gray-700 tesla-transition font-light">
                      {widget.subtitle}
                    </p>
                  </div>
                </div>

                {/* Hover Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full tesla-transition-slow pointer-events-none rounded-apple-3xl"></div>
              </button>
            );
          })}
          </div>

          {/* Cultural Pulse & AI Recommendations Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Real-Time Cultural Pulse */}
            <div className="glass-card p-6 hover-lift">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-apple-2xl flex items-center justify-center shadow-floating premium-float">
                    <Globe className="w-5 h-5 text-white drop-shadow-lg" />
                  </div>
                  <div>
                    <h3 className="text-headline text-lg text-gray-900">Cultural Pulse</h3>
                    <p className="text-sm text-gray-600">Live global trends</p>
                  </div>
                </div>
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-apple-xl">
                  <div>
                    <div className="font-medium text-gray-900">Digital Lavender Rising</div>
                    <div className="text-sm text-gray-600">Tokyo → Global</div>
                  </div>
                  <div className="text-orange-600 font-bold">+89%</div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-xl">
                  <div>
                    <div className="font-medium text-gray-900">Sustainable Luxury</div>
                    <div className="text-sm text-gray-600">Milan → Europe</div>
                  </div>
                  <div className="text-purple-600 font-bold">+67%</div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-xl">
                  <div>
                    <div className="font-medium text-gray-900">Afrofuturism Beauty</div>
                    <div className="text-sm text-gray-600">Lagos → Global</div>
                  </div>
                  <div className="text-green-600 font-bold">+78%</div>
                </div>
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="glass-card p-6 hover-lift">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-apple-2xl flex items-center justify-center shadow-floating premium-float">
                    <Brain className="w-5 h-5 text-white drop-shadow-lg" />
                  </div>
                  <div>
                    <h3 className="text-headline text-lg text-gray-900">AI Recommendations</h3>
                    <p className="text-sm text-gray-600">Curated for you</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    // Show user journey demo
                    const event = new CustomEvent('showUserJourney');
                    window.dispatchEvent(event);
                  }}
                  className="text-indigo-600 hover:text-indigo-700 font-bold text-sm transition-colors"
                >
                  View Demo Journey
                </button>
              </div>
              
              <div className="space-y-3">
                <button 
                  onClick={() => onNavigate('discover')}
                  className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-apple-xl hover:from-indigo-100 hover:to-purple-100 tesla-transition text-left"
                >
                  <img 
                    src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg" 
                    alt="Recommendation" 
                    className="w-12 h-12 rounded-apple-lg object-cover shadow-soft"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">Minimalist Gold Jewelry</div>
                    <div className="text-sm text-gray-600">Perfect for your aesthetic</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-indigo-600" />
                </button>
                
                <button 
                  onClick={() => onNavigate('discover')}
                  className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-xl hover:from-purple-100 hover:to-blue-100 tesla-transition text-left"
                >
                  <img 
                    src="https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg" 
                    alt="Recommendation" 
                    className="w-12 h-12 rounded-apple-lg object-cover shadow-soft"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">Tokyo Rooftop Aesthetic</div>
                    <div className="text-sm text-gray-600">Trending in your network</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-purple-600" />
                </button>
              </div>
            </div>
          </div>

          {/* Social Commerce & Cultural Impact Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Social Commerce Metrics */}
            <div className="glass-card p-6 hover-lift">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-red-500 rounded-apple-2xl flex items-center justify-center shadow-floating premium-float">
                  <TrendingUp className="w-5 h-5 text-white drop-shadow-lg" />
                </div>
                <div>
                  <h3 className="text-headline text-lg text-gray-900">Frictionless Shopping</h3>
                  <p className="text-sm text-gray-600">Direct-from-POV commerce metrics</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">In-POV Shopping Revenue</span>
                  <span className="font-bold text-blue-600">$1,247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Auto Creator Payouts</span>
                  <span className="font-bold text-green-600">$892</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Cultural Asset Licensing</span>
                  <span className="font-bold text-blue-600">$2,340</span>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="text-xs text-gray-500 text-center">
                    Seamless shopping experience inside cultural moments
                  </div>
                </div>
              </div>
            </div>

            {/* Cultural Impact Tracker */}
            <div className="glass-card p-6 hover-lift">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-apple-2xl flex items-center justify-center shadow-floating premium-float">
                  <Globe className="w-5 h-5 text-white drop-shadow-lg" />
                </div>
                <div>
                  <h3 className="text-headline text-lg text-gray-900">Cultural Impact</h3>
                  <p className="text-sm text-gray-600">Your global influence</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Influence Score</span>
                  <span className="font-bold text-emerald-600">8.7/10</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Cultural Bridges</span>
                  <span className="font-bold text-teal-600">23</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Community Trust</span>
                  <span className="font-bold text-green-600">94%</span>
                </div>
              </div>
            </div>

            {/* Smart Notifications */}
            <div className="glass-card p-6 hover-lift">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-apple-2xl flex items-center justify-center shadow-floating premium-float">
                    <Bell className="w-5 h-5 text-white drop-shadow-lg" />
                  </div>
                  <div>
                    <h3 className="text-headline text-lg text-gray-900">Smart Alerts</h3>
                    <p className="text-sm text-gray-600">AI-powered notifications</p>
                  </div>
                </div>
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">3</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="p-2 bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-lg">
                  <div className="text-sm font-medium text-gray-900">Auto-Monetization Active</div>
                  <div className="text-xs text-gray-600">Creator earnings: $45.60 (instant payout)</div>
                </div>
                <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-apple-lg">
                  <div className="text-sm font-medium text-gray-900">Frictionless Shopping</div>
                  <div className="text-xs text-gray-600">3 items tagged for instant purchase</div>
                </div>
                <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-lg">
                  <div className="text-sm font-medium text-gray-900">Brand Asset Licensed</div>
                  <div className="text-xs text-gray-600">Multi-angle story pack: $899</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* System Architecture Status */}
          <div className="glass-card p-6 hover-lift">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-slate-500 to-gray-600 rounded-apple-2xl flex items-center justify-center shadow-floating premium-float">
                <Database className="w-5 h-5 text-white drop-shadow-lg" />
              </div>
              <div>
                <h3 className="text-headline text-lg text-gray-900">System Health</h3>
                <p className="text-sm text-gray-600">Backend services status</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 bg-gradient-to-r from-purple-50 to-blue-50 rounded-apple-lg">
                <div className="flex items-center space-x-2">
                  <Cpu className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-gray-900">Wardrobe AI™ Service</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-600">99.9% uptime</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-apple-lg">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-gray-900">Clone Commerce™ Engine</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-600">Active</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-apple-lg">
                <div className="flex items-center space-x-2">
                  <Database className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-gray-900">Smart Contract Layer</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-600">Polygon Ready</span>
                </div>
              </div>
            </div>
          </div>

          {/* AI-Powered Insights Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Personalized Recommendations */}
            <div className="glass-card p-6 hover-lift">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-500 rounded-apple-2xl flex items-center justify-center shadow-floating premium-float">
                  <Sparkles className="w-5 h-5 text-white drop-shadow-lg" />
                </div>
                <div>
                  <h3 className="text-headline text-lg text-gray-900">For You Today</h3>
                  <p className="text-sm text-gray-600">AI-curated discoveries</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => onNavigate('discover')}
                  className="relative group overflow-hidden rounded-apple-xl"
                >
                  <img 
                    src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg" 
                    alt="Curated content" 
                    className="w-full h-24 object-cover group-hover:scale-105 tesla-transition"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="text-white text-sm font-medium">Milan Minimalism</div>
                    <div className="text-white/80 text-xs">96% match</div>
                  </div>
                </button>
                
                <button 
                  onClick={() => onNavigate('discover')}
                  className="relative group overflow-hidden rounded-apple-xl"
                >
                  <img 
                    src="https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg" 
                    alt="Curated content" 
                    className="w-full h-24 object-cover group-hover:scale-105 tesla-transition"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="text-white text-sm font-medium">Tokyo Rooftop</div>
                    <div className="text-white/80 text-xs">91% match</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Quick Actions Hub */}
            <div className="glass-card p-6 hover-lift">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-apple-2xl flex items-center justify-center shadow-floating premium-float">
                  <Zap className="w-5 h-5 text-white drop-shadow-lg" />
                </div>
                <div>
                  <h3 className="text-headline text-lg text-gray-900">Quick Actions</h3>
                  <p className="text-sm text-gray-600">One-tap shortcuts</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => onNavigate('taste-lab')}
                  className="flex flex-col items-center p-3 bg-gradient-to-br from-purple-50 to-blue-50 rounded-apple-xl hover:from-purple-100 hover:to-blue-100 tesla-transition"
                >
                  <div className="w-8 h-8 bg-purple-100 rounded-apple-lg flex items-center justify-center mb-2">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">Style AI</span>
                </button>
                
                <button 
                  onClick={() => onNavigate('marketplace')}
                  className="flex flex-col items-center p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-apple-xl hover:from-green-100 hover:to-emerald-100 tesla-transition"
                >
                  <div className="w-8 h-8 bg-green-100 rounded-apple-lg flex items-center justify-center mb-2">
                    <ShoppingBag className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">Shop</span>
                </button>
                
                <button 
                  onClick={() => onNavigate('storefronts')}
                  className="flex flex-col items-center p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-apple-xl hover:from-blue-100 hover:to-cyan-100 tesla-transition"
                >
                  <div className="w-8 h-8 bg-blue-100 rounded-apple-lg flex items-center justify-center mb-2">
                    <Store className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">Create</span>
                </button>
                
                <button 
                  onClick={() => onNavigate('profile')}
                  className="flex flex-col items-center p-3 bg-gradient-to-br from-orange-50 to-red-50 rounded-apple-xl hover:from-orange-100 hover:to-red-100 tesla-transition"
                >
                  <div className="w-8 h-8 bg-orange-100 rounded-apple-lg flex items-center justify-center mb-2">
                    <User className="w-4 h-4 text-orange-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">Profile</span>
                </button>
              </div>
            </div>
          </div>

        {/* Quick Actions Bar */}
        <div className="mt-8 flex items-center justify-center">
          <div className="glass-apple px-6 py-3 rounded-apple-2xl shadow-floating">
            <div className="flex items-center space-x-6">
              <button 
                onClick={() => onNavigate('taste-lab')}
                className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-purple-600 tesla-transition apple-hover"
              >
                <div className="w-6 h-6 bg-purple-100 rounded-apple-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                </div>
                <span>Take Quiz</span>
              </button>
              
              <div className="w-px h-4 bg-gray-300"></div>
              
              <button 
                onClick={() => onNavigate('discover')}
                className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-blue-600 tesla-transition apple-hover"
              >
                <div className="w-6 h-6 bg-blue-100 rounded-apple-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                </div>
                <span>Discover</span>
              </button>
              
              <div className="w-px h-4 bg-gray-300"></div>
              
              <button 
                onClick={() => onNavigate('marketplace')}
                className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-green-600 tesla-transition apple-hover"
              >
                <div className="w-6 h-6 bg-green-100 rounded-apple-lg flex items-center justify-center">
                  <Gift className="w-4 h-4 text-green-600" />
                </div>
                <span>Explore</span>
              </button>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};