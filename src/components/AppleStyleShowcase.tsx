import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Star, Zap, Award, TrendingUp, Camera, ShoppingBag, ChevronRight } from 'lucide-react';

export const AppleStyleShowcase: React.FC = () => {
  return (
    <div className="min-h-screen bg-white p-8">
      {/* Hero Section - Apple Style */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="container-premium mb-16"
      >
        <div className="text-center stagger-children">
          <h1 className="text-display text-6xl mb-4 text-black">
            Welcome to POSEY
          </h1>
          <p className="text-apple-body text-gray-600 max-w-2xl mx-auto mb-8">
            Experience the future of social commerce with Apple-level design and precision.
          </p>
        </div>
      </motion.div>

      {/* Glass Cards Showcase */}
      <div className="container-premium mb-16">
        <h2 className="text-headline text-3xl mb-8 text-black">Glass Morphism</h2>
        <div className="grid-premium">
          <div className="glass-apple p-8 interactive-apple">
            <Sparkles className="w-12 h-12 mb-4 text-purple-600" />
            <h3 className="text-title text-xl mb-2 text-black">AI Intelligence</h3>
            <p className="text-body-premium text-gray-600">
              Smart recommendations powered by advanced machine learning.
            </p>
          </div>

          <div className="glass-apple p-8 interactive-apple">
            <Heart className="w-12 h-12 mb-4 text-blue-600" />
            <h3 className="text-title text-xl mb-2 text-black">Personal Style</h3>
            <p className="text-body-premium text-gray-600">
              Curated collections that match your unique taste.
            </p>
          </div>

          <div className="glass-apple p-8 interactive-apple">
            <Star className="w-12 h-12 mb-4 text-yellow-600" />
            <h3 className="text-title text-xl mb-2 text-black">Premium Quality</h3>
            <p className="text-body-premium text-gray-600">
              Every detail crafted to perfection.
            </p>
          </div>
        </div>
      </div>

      {/* Premium Cards Showcase */}
      <div className="container-premium mb-16">
        <h2 className="text-headline text-3xl mb-8 text-black">Premium Cards</h2>
        <div className="grid-premium">
          <div className="premium-card p-8">
            <div className="flex items-center justify-between mb-6">
              <Zap className="w-10 h-10 text-purple-600" />
              <span className="badge-premium">NEW</span>
            </div>
            <h3 className="text-title text-2xl mb-3 text-black">LOOP Memory</h3>
            <p className="text-body-premium text-gray-600 mb-6">
              Never lose context. Your conversations and connections remembered forever.
            </p>
            <div className="flex space-apple-md">
              <button className="btn-apple flex-1">Learn More</button>
              <button className="btn-apple">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="premium-card p-8">
            <div className="flex items-center justify-between mb-6">
              <Award className="w-10 h-10 text-blue-600" />
              <span className="badge-premium">PRO</span>
            </div>
            <h3 className="text-title text-2xl mb-3 text-black">LOOPRank</h3>
            <p className="text-body-premium text-gray-600 mb-6">
              Earn recognition for your influence and authentic engagement.
            </p>
            <div className="flex space-apple-md">
              <button className="btn-apple flex-1">Get Started</button>
              <button className="btn-apple">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="premium-card p-8">
            <div className="flex items-center justify-between mb-6">
              <TrendingUp className="w-10 h-10 text-green-600" />
              <span className="badge-premium">BETA</span>
            </div>
            <h3 className="text-title text-2xl mb-3 text-black">TasteGraph</h3>
            <p className="text-body-premium text-gray-600 mb-6">
              Discover trends before they happen with predictive AI.
            </p>
            <div className="flex space-apple-md">
              <button className="btn-apple flex-1">Explore</button>
              <button className="btn-apple">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Elements */}
      <div className="container-premium mb-16">
        <h2 className="text-headline text-3xl mb-8 text-black">Interactive Elements</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="card-apple p-8">
            <Camera className="w-10 h-10 mb-4 text-purple-600" />
            <h3 className="text-title text-xl mb-2 text-black">POV Creator</h3>
            <p className="text-apple-caption text-gray-500 mb-4">
              Share your point of view
            </p>
            <button className="btn-premium w-full">Create POV</button>
          </div>

          <div className="card-apple p-8">
            <ShoppingBag className="w-10 h-10 mb-4 text-blue-600" />
            <h3 className="text-title text-xl mb-2 text-black">Storefront</h3>
            <p className="text-apple-caption text-gray-500 mb-4">
              Build your brand
            </p>
            <button className="btn-premium w-full">Launch Store</button>
          </div>
        </div>
      </div>

      {/* Form Elements */}
      <div className="container-premium mb-16">
        <h2 className="text-headline text-3xl mb-8 text-black">Form Elements</h2>
        <div className="card-apple p-8 max-w-2xl mx-auto">
          <h3 className="text-title text-2xl mb-6 text-black">Join the Waitlist</h3>

          <div className="space-apple-lg flex flex-col gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="input-apple focus-apple"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="input-apple focus-apple"
            />
            <input
              type="text"
              placeholder="Instagram Handle"
              className="input-apple focus-apple"
            />

            <div className="divider-apple" />

            <button className="btn-premium w-full">
              Request Early Access
            </button>

            <p className="text-apple-caption text-center text-gray-500">
              We'll send you an invitation within 48 hours.
            </p>
          </div>
        </div>
      </div>

      {/* Status Indicators */}
      <div className="container-premium mb-16">
        <h2 className="text-headline text-3xl mb-8 text-black">Status Indicators</h2>
        <div className="card-apple p-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-apple-md">
              <div className="w-3 h-3 rounded-full status-online" />
              <span className="text-body-premium text-black">System Online</span>
            </div>
            <span className="text-apple-caption text-green-600">All services operational</span>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-apple-md">
              <div className="w-3 h-3 rounded-full status-busy" />
              <span className="text-body-premium text-black">Processing</span>
            </div>
            <span className="text-apple-caption text-orange-600">Updates in progress</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-apple-md">
              <div className="w-3 h-3 rounded-full status-offline" />
              <span className="text-body-premium text-black">Offline</span>
            </div>
            <span className="text-apple-caption text-gray-400">No connection</span>
          </div>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="container-premium mb-16">
        <h2 className="text-headline text-3xl mb-8 text-black">Progress & Loading</h2>
        <div className="card-apple p-8">
          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-body-premium text-black">Profile Completion</span>
              <span className="text-apple-caption text-purple-600">75%</span>
            </div>
            <div className="progress-apple" style={{ '--progress': '75%' } as any}>
              <div style={{ width: '75%' }} />
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-body-premium text-black">Monthly Goals</span>
              <span className="text-apple-caption text-purple-600">92%</span>
            </div>
            <div className="progress-apple" style={{ '--progress': '92%' } as any}>
              <div style={{ width: '92%' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span className="text-body-premium text-black">LOOPRank Score</span>
              <span className="text-apple-caption text-purple-600">45%</span>
            </div>
            <div className="progress-apple" style={{ '--progress': '45%' } as any}>
              <div style={{ width: '45%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="container-premium mb-16">
        <h2 className="text-headline text-3xl mb-8 text-black">Notifications</h2>
        <div className="space-apple-md flex flex-col gap-4">
          <div className="notification-apple success-apple">
            <div className="flex items-center space-apple-md">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-title text-sm mb-1">New Collaboration Request</h4>
                <p className="text-apple-caption opacity-90">Brand X wants to work with you</p>
              </div>
            </div>
          </div>

          <div className="notification-apple">
            <div className="flex items-center space-apple-md">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Heart className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-title text-sm mb-1 text-black">New Likes</h4>
                <p className="text-apple-caption text-gray-500">Your POV received 247 likes</p>
              </div>
            </div>
          </div>

          <div className="notification-apple error-apple">
            <div className="flex items-center space-apple-md">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-title text-sm mb-1">Action Required</h4>
                <p className="text-apple-caption opacity-90">Complete your profile to unlock features</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skeleton Loading */}
      <div className="container-premium">
        <h2 className="text-headline text-3xl mb-8 text-black">Loading States</h2>
        <div className="card-apple p-8">
          <div className="skeleton-apple h-16 w-full mb-4 rounded-apple-xl" />
          <div className="skeleton-apple h-12 w-3/4 mb-4 rounded-apple-lg" />
          <div className="skeleton-apple h-10 w-1/2 rounded-apple-md" />
        </div>
      </div>
    </div>
  );
};
