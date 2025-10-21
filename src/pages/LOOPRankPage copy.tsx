/**
 * LOOPRank™ Page
 * Full-page cultural memory scoring interface
 */

import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Award,
  Sparkles,
  Info,
  Target,
  Zap,
  Calculator,
  ArrowLeft,
} from 'lucide-react';
import LOOPRankAnalyticsDashboard from '../components/LOOPRankAnalyticsDashboard';
import LOOPRankCalculationShowcase from '../components/LOOPRankCalculationShowcase';
import { LOOPRankBadge, LOOPRankTierCard } from '../components/LOOPRankBadge';
import { Navigation } from '../components/Navigation';
import { FloatingActionMenu } from '../components/FloatingActionMenu';
import { useLOOPRank } from '../hooks/useLOOPRank';

interface LOOPRankPageProps {
  onBack?: () => void;
  onPageChange?: (page: string) => void;
}

export default function LOOPRankPage({ onBack, onPageChange }: LOOPRankPageProps = {}) {
  const { memoryObjects, trendingMemories, registerMemoryObject } = useLOOPRank();
  const [selectedMemoryId, setSelectedMemoryId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'dashboard' | 'info' | 'calculator'>('dashboard');

  const handleCreateDemo = async () => {
    const newMemory = await registerMemoryObject('folder', crypto.randomUUID(), 'current-user');
    if (newMemory) {
      setSelectedMemoryId(newMemory.id);
    }
  };

  const renderInfoView = () => {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-gray-50 via-gray-100 to-white rounded-2xl p-8 text-white">
          <div className="flex items-start gap-4 mb-6">
            <div className="text-6xl">🔢</div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">LOOPRank™</h1>
              <p className="text-xl text-blue-100">
                The Cultural Memory Scoring Engine of FinePOSEY
              </p>
            </div>
          </div>

          <div className="bg-white/5/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="text-center mb-4">
              <div className="text-3xl font-bold mb-1">LOOPRank = Σ(Wi × Fi) × 10</div>
              <div className="text-blue-100 text-sm">
                Weighted sum of 11 cultural factors, scaled to 0-1000
              </div>
            </div>
          </div>
        </div>

        {/* What is LOOPRank */}
        <div className="bg-white/5 rounded-xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Info className="w-6 h-6 text-white" />
            <h2 className="text-2xl font-bold text-white">What is LOOPRank™?</h2>
          </div>

          <div className="space-y-4 text-white/80">
            <p>
              LOOPRank™ is the core ranking algorithm that powers memory prioritization and cultural
              impact measurement across the FinePOSEY platform.
            </p>

            <div className="bg-white/5 rounded-lg p-4 border border-blue-200">
              <h3 className="font-bold text-blue-900 mb-2">Powers These Features:</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-white" />
                  What gets resurfaced in LOOP™ memory recaps
                </li>
                <li className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-white" />
                  Memory prioritization in the Taste Feed
                </li>
                <li className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-white" />
                  Folder and Style Node visibility & trust
                </li>
                <li className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-white" />
                  Cultural licensing value estimation
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-white" />
                  Emotional and economic memory relevance
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Tier System */}
        <div className="bg-white/5 rounded-xl border border-white/10 p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Tier System</h2>
          <div className="space-y-3">
            <LOOPRankTierCard tier="Emerging" rank={100} showProgress={false} />
            <LOOPRankTierCard tier="Notable" rank={300} showProgress={false} />
            <LOOPRankTierCard tier="Influential" rank={500} showProgress={false} />
            <LOOPRankTierCard tier="Iconic" rank={700} showProgress={false} />
            <LOOPRankTierCard tier="Legendary" rank={900} showProgress={false} />
          </div>
        </div>

        {/* 11 Scoring Factors */}
        <div className="bg-white/5 rounded-xl border border-white/10 p-6">
          <h2 className="text-2xl font-bold text-white mb-4">11 Scoring Factors</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                code: 'F1',
                name: 'Peer Interaction Velocity',
                range: '0-100',
                weight: '15%',
                description: 'Engagement rate over time',
              },
              {
                code: 'F2',
                name: 'Clone Tree Spread',
                range: '0-100',
                weight: '12%',
                description: 'Downstream clone reach',
              },
              {
                code: 'F3',
                name: 'Remix Frequency',
                range: '0-100',
                weight: '10%',
                description: 'Adaptations and remixes',
              },
              {
                code: 'F4',
                name: 'Time Delta',
                range: '-50 to +50',
                weight: '8%',
                description: 'Age with peak window bonus',
              },
              {
                code: 'F5',
                name: 'Style Node Resurgence',
                range: '0-75',
                weight: '9%',
                description: 'Current aesthetic trending',
              },
              {
                code: 'F6',
                name: 'TrendMap Relevance',
                range: '0-75',
                weight: '8%',
                description: 'Location-based velocity',
              },
              {
                code: 'F7',
                name: 'TasteGraph Alignment',
                range: '0-100',
                weight: '14%',
                description: 'User taste evolution match',
              },
              {
                code: 'F8',
                name: 'Earnings Impact',
                range: '0-100',
                weight: '12%',
                description: 'Revenue generated',
              },
              {
                code: 'F9',
                name: 'Peer Trust Score',
                range: '0-100',
                weight: '8%',
                description: 'Reviews and endorsements',
              },
              {
                code: 'F10',
                name: 'Face Pin Approvals',
                range: '0-50',
                weight: '4%',
                description: 'Approved tags from trusted users',
              },
              {
                code: 'F11',
                name: 'CATCH-UP Recall Frequency',
                range: '0-75',
                weight: '10%',
                description: 'Memory replay appearances',
              },
            ].map((factor) => (
              <div
                key={factor.code}
                className="bg-gray-50 rounded-lg p-4 border border-white/10 hover:border-blue-300 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-1 bg-white text-white rounded text-xs font-bold">
                    {factor.code}
                  </span>
                  <span className="text-sm font-semibold text-white/70">
                    Weight: {factor.weight}
                  </span>
                </div>
                <h3 className="font-bold text-white mb-1">{factor.name}</h3>
                <p className="text-sm text-white/70 mb-2">{factor.description}</p>
                <div className="text-xs text-white/60">Range: {factor.range}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-white/5 to-white/5 rounded-xl border-2 border-blue-200 p-6 text-center">
          <h3 className="text-xl font-bold text-white mb-2">
            Ready to explore your LOOPRank™?
          </h3>
          <p className="text-white/70 mb-4">
            View detailed analytics and track your memory's cultural impact
          </p>
          <button
            onClick={() => setViewMode('dashboard')}
            className="px-6 py-3 bg-gradient-to-r from-white/10 to-white/10 text-white font-bold rounded-lg hover:shadow-lg transition-all"
          >
            Open Dashboard
          </button>
        </div>
      </div>
    );
  };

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

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-on-dark" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-on-dark">LOOPRank™</h1>
              </div>
            </div>

            <div className="w-20"></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="py-8 pt-12">
        {viewMode === 'info' && renderInfoView()}
        {viewMode === 'calculator' && <LOOPRankCalculationShowcase />}
        {viewMode === 'dashboard' && (
          <LOOPRankAnalyticsDashboard
            memoryObjectId={selectedMemoryId || undefined}
            viewMode="detailed"
          />
        )}
      </div>

      {/* Demo Controls (Development Only) */}
      {viewMode === 'dashboard' && !selectedMemoryId && (
        <div className="fixed bottom-6 right-6">
          <button
            onClick={handleCreateDemo}
            className="px-6 py-3 bg-white text-white font-bold rounded-full shadow-lg hover:bg-white/20 transition-colors flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Create Demo Memory
          </button>
        </div>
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
          currentPage="looprank"
          onPageChange={onPageChange}
          className="fixed bottom-0 left-0 right-0"
        />
      )}
    </div>
  );
}
