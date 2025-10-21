import React, { useState } from 'react';
import { Brain, Plus, Eye, Users, Star, Clock, Globe, Sparkles, TrendingUp, BarChart3, ArrowLeft } from 'lucide-react';
import { usePOVMemoryPalace } from '../hooks/usePOVMemoryPalace';
import { POVMemoryPalace } from '../components/POVMemoryPalace';
import { Navigation } from '../components/Navigation';
import { FloatingActionMenu } from '../components/FloatingActionMenu';

interface POVMemoryPalacePageProps {
  onBack?: () => void;
  onPageChange?: (page: string) => void;
}

export const POVMemoryPalacePage: React.FC<POVMemoryPalacePageProps> = ({ onBack, onPageChange }) => {
  const [activeTab, setActiveTab] = useState<'my-palaces' | 'explore' | 'create' | 'analytics'>('my-palaces');
  const [selectedPalace, setSelectedPalace] = useState<any>(null);
  const [showPalaceViewer, setShowPalaceViewer] = useState(false);
  
  const {
    memoryPalaces,
    createMemoryPalace,
    isLoading
  } = usePOVMemoryPalace();

  const handlePalaceSelect = (palace: any) => {
    setSelectedPalace(palace);
    setShowPalaceViewer(true);
  };

  const renderMyPalaces = () => (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/10 rounded-3xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Brain className="w-8 h-8" />
            <span className="text-2xl font-bold">{memoryPalaces.length}</span>
          </div>
          <div className="text-gray-300">Memory Palaces</div>
        </div>
        
        <div className="bg-white/5 rounded-3xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Eye className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white">
              {memoryPalaces.reduce((sum, p) => sum + p.totalVisits, 0)}
            </span>
          </div>
          <div className="text-white/70">Total Visits</div>
        </div>
        
        <div className="bg-white/5 rounded-3xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white">
              {Math.round(memoryPalaces.reduce((sum, p) => sum + p.averageStayTime, 0) / Math.max(memoryPalaces.length, 1))}m
            </span>
          </div>
          <div className="text-white/70">Avg Stay Time</div>
        </div>
        
        <div className="bg-white/5 rounded-3xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Star className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white">
              {(memoryPalaces.reduce((sum, p) => sum + p.culturalImpactScore, 0) / Math.max(memoryPalaces.length, 1)).toFixed(1)}
            </span>
          </div>
          <div className="text-white/70">Cultural Impact</div>
        </div>
      </div>

      {/* Memory Palaces Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {memoryPalaces.map((palace) => (
          <button
            key={palace.id}
            onClick={() => handlePalaceSelect(palace)}
            className="bg-white/5 rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-200 text-left"
          >
            <div className="h-48 bg-gradient-to-br from-white via-purple-500 to-indigo-500 relative">
              <div className="absolute inset-0 bg-white/20"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-bold text-lg">{palace.title}</h3>
                <p className="text-white/90 text-sm">{palace.description}</p>
              </div>
              <div className="absolute top-4 right-4 bg-white/5/20 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="text-white text-sm font-medium">
                  {palace.totalVisits} visits
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-white/400">
                    {palace.culturalArtifacts.length}
                  </div>
                  <div className="text-xs text-white/70">Artifacts</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-white">
                    {palace.userContributions.length}
                  </div>
                  <div className="text-xs text-white/70">Contributions</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-white">
                    {palace.culturalImpactScore.toFixed(1)}
                  </div>
                  <div className="text-xs text-white/70">Impact Score</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/70">
                  Created {palace.createdAt.toLocaleDateString()}
                </span>
                <div className="flex items-center space-x-1">
                  <div className={`w-2 h-2 rounded-full ${
                    palace.isPublic ? 'bg-white' : 'bg-gray-400'
                  }`}></div>
                  <span className="text-xs text-white/70">
                    {palace.isPublic ? 'Public' : 'Private'}
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Empty State */}
      {memoryPalaces.length === 0 && (
        <div className="text-center py-12">
          <Brain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white/70 mb-2">
            No Memory Palaces Yet
          </h3>
          <p className="text-white/60 mb-6">
            Create your first Memory Palace from a POV to build persistent cultural experiences
          </p>
          <button
            onClick={() => setActiveTab('create')}
            className="bg-gradient-to-r from-white/10 to-white/10 text-white px-8 py-3 rounded-xl hover:from-white/20 hover:to-white/20 transition-all duration-200 font-medium"
          >
            Create Memory Palace
          </button>
        </div>
      )}
    </div>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Brain className="w-12 h-12 text-white/400 mx-auto mb-4 animate-spin" />
          <p className="text-white/70">Loading Memory Palaces...</p>
        </div>
      </div>
    );
  }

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
            <h1 className="text-lg font-semibold text-on-dark">POV Memory Palace</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-12">
        {/* Tab Navigation */}
        <div className="bg-white/5 rounded-2xl shadow-lg mb-8">
          <div className="flex border-b border-white/10">
            {[
              { id: 'my-palaces', label: 'My Palaces', icon: Brain },
              { id: 'explore', label: 'Explore', icon: Globe },
              { id: 'create', label: 'Create', icon: Plus },
              { id: 'analytics', label: 'Analytics', icon: BarChart3 }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as typeof activeTab)}
                className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 font-medium transition-colors ${
                  activeTab === id
                    ? 'text-white/400 border-b-2 border-white/10'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="min-h-[600px]">
          {activeTab === 'my-palaces' && renderMyPalaces()}
          {activeTab === 'explore' && (
            <div className="text-center py-12">
              <Globe className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white/70 mb-2">Explore Public Palaces</h3>
              <p className="text-white/60">Discover cultural experiences from around the world</p>
            </div>
          )}
          {activeTab === 'create' && (
            <div className="text-center py-12">
              <Plus className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white/70 mb-2">Create Memory Palace</h3>
              <p className="text-white/60">Transform your POVs into persistent cultural experiences</p>
            </div>
          )}
          {activeTab === 'analytics' && (
            <div className="text-center py-12">
              <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white/70 mb-2">Palace Analytics</h3>
              <p className="text-white/60">Track cultural impact and user engagement</p>
            </div>
          )}
        </div>
      </div>

      {/* Memory Palace Viewer */}
      {selectedPalace && (
        <POVMemoryPalace
          palace={selectedPalace}
          isOpen={showPalaceViewer}
          onClose={() => {
            setShowPalaceViewer(false);
            setSelectedPalace(null);
          }}
          onContribute={(contribution) => {
            console.log('Memory contribution:', contribution);
          }}
          onShopMemory={(memoryId) => {
            console.log('Shopping memory:', memoryId);
          }}
          onBookExperience={(experienceId) => {
            console.log('Booking experience:', experienceId);
          }}
        />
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
          currentPage="memory-palace"
          onPageChange={onPageChange}
          className="fixed bottom-0 left-0 right-0"
        />
      )}
    </div>
  );
};