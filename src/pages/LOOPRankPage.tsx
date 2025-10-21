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
} from 'lucide-react';
import LOOPRankAnalyticsDashboard from '../components/LOOPRankAnalyticsDashboard';
import LOOPRankCalculationShowcase from '../components/LOOPRankCalculationShowcase';
import { LOOPRankBadge, LOOPRankTierCard } from '../components/LOOPRankBadge';
import { useLOOPRank } from '../hooks/useLOOPRank';
import { PageHeader } from '../components/PageHeader';

interface LOOPRankPageProps {
  onPageChange?: (page: string) => void;
}

export default function LOOPRankPage({ onPageChange }: LOOPRankPageProps) {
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
        <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-600 rounded-2xl p-8 text-white">
          <div className="flex items-start gap-4 mb-6">
            <div className="text-6xl">🔢</div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">LOOPRank™</h1>
              <p className="text-xl text-blue-100">
                The Cultural Memory Scoring Engine of FinePOSEY
              </p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="text-center mb-4">
              <div className="text-3xl font-bold mb-1">LOOPRank = Σ(Wi × Fi) × 10</div>
              <div className="text-blue-100 text-sm">
                Weighted sum of 11 cultural factors, scaled to 0-1000
              </div>
            </div>
          </div>
        </div>

        {/* What is LOOPRank */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Info className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">What is LOOPRank™?</h2>
          </div>

          <div className="space-y-4 text-gray-700">
            <p>
              LOOPRank™ is the core ranking algorithm that powers memory prioritization and cultural
              impact measurement across the FinePOSEY platform.
            </p>

            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <h3 className="font-bold text-blue-900 mb-2">Powers These Features:</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  What gets resurfaced in LOOP™ memory recaps
                </li>
                <li className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  Memory prioritization in the Taste Feed
                </li>
                <li className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-blue-600" />
                  Folder and Style Node visibility & trust
                </li>
                <li className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-600" />
                  Cultural licensing value estimation
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-blue-600" />
                  Emotional and economic memory relevance
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Tier System */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Tier System</h2>
          <div className="space-y-3">
            <LOOPRankTierCard tier="Emerging" rank={100} showProgress={false} />
            <LOOPRankTierCard tier="Notable" rank={300} showProgress={false} />
            <LOOPRankTierCard tier="Influential" rank={500} showProgress={false} />
            <LOOPRankTierCard tier="Iconic" rank={700} showProgress={false} />
            <LOOPRankTierCard tier="Legendary" rank={900} showProgress={false} />
          </div>
        </div>

        {/* 11 Scoring Factors */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">11 Scoring Factors</h2>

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
                className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-blue-300 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-1 bg-blue-600 text-white rounded text-xs font-bold">
                    {factor.code}
                  </span>
                  <span className="text-sm font-semibold text-gray-600">
                    Weight: {factor.weight}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{factor.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{factor.description}</p>
                <div className="text-xs text-gray-500">Range: {factor.range}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-2 border-blue-200 p-6 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Ready to explore your LOOPRank™?
          </h3>
          <p className="text-gray-600 mb-4">
            View detailed analytics and track your memory's cultural impact
          </p>
          <button
            onClick={() => setViewMode('dashboard')}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:shadow-lg transition-all"
          >
            Open Dashboard
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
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

      <PageHeader
        title="LOOPRank™"
        subtitle="Your cultural memory score"
        onBack={() => onPageChange?.('feed')}
        showBack={true}
      />
      {/* Content */}
      <div className="relative z-10 py-8 pt-20 pb-32">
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
            className="px-6 py-3 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Create Demo Memory
          </button>
        </div>
      )}
    </div>
  );
}
