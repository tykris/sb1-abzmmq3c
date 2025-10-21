import React, { useState } from 'react';
import { Shield, BookOpen, Users, Award, TrendingUp, ArrowLeft } from 'lucide-react';
import { CulturalAmbassadorOnboarding } from '../components/CulturalAmbassadorOnboarding';
import { CulturalEducationViewer } from '../components/CulturalEducationViewer';
import { CommunityValidationReview } from '../components/CommunityValidationReview';
import { useCulturalAmbassador } from '../hooks/useCulturalAmbassador';
import { useCulturalEducation } from '../hooks/useCulturalEducation';
import { useCulturalValidation } from '../hooks/useCulturalValidation';

type ViewMode = 'overview' | 'education' | 'ambassador' | 'review';

interface CulturalSensitivityPageProps {
  onBack?: () => void;
}

export function CulturalSensitivityPage({ onBack }: CulturalSensitivityPageProps = {}) {
  const [viewMode, setViewMode] = useState<ViewMode>('overview');
  const { ambassadorProfile } = useCulturalAmbassador();
  const { availableModules, userProgress } = useCulturalEducation();
  const { recentScans, pendingValidations } = useCulturalValidation();

  const completedModules = Object.values(userProgress).filter(p => p.status === 'completed').length;
  const totalModules = availableModules.length;

  if (viewMode === 'education') {
    return (
      <div>
        <div className="p-6 border-b border-gray-200">
          <button
            onClick={() => setViewMode('overview')}
            className="text-white hover:text-white font-medium"
          >
            ← Back to Dashboard
          </button>
        </div>
        <CulturalEducationViewer />
      </div>
    );
  }

  if (viewMode === 'ambassador') {
    return (
      <div>
        <div className="p-6 border-b border-gray-200">
          <button
            onClick={() => setViewMode('overview')}
            className="text-white hover:text-white font-medium"
          >
            ← Back to Dashboard
          </button>
        </div>
        <CulturalAmbassadorOnboarding />
      </div>
    );
  }

  if (viewMode === 'review') {
    return (
      <div>
        <div className="p-6 border-b border-gray-200">
          <button
            onClick={() => setViewMode('overview')}
            className="text-white hover:text-white font-medium"
          >
            ← Back to Dashboard
          </button>
        </div>
        <CommunityValidationReview povId="demo-pov" creatorId="demo-creator" />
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
            <h1 className="text-lg font-semibold text-on-dark">Cultural Sensitivity</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Cultural Sensitivity Center</h1>
        <p className="text-gray-600">
          Building a culturally respectful community through education and collaboration
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">
              {completedModules}/{totalModules}
            </span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Education Modules</h3>
          <p className="text-sm text-gray-600">Completed training modules</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">{recentScans.length}</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Cultural Scans</h3>
          <p className="text-sm text-gray-600">Content analyzed for sensitivity</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">{pendingValidations.length}</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Community Reviews</h3>
          <p className="text-sm text-gray-600">Validations contributed</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">
              {ambassadorProfile ? ambassadorProfile.community_trust_score : 0}
            </span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Trust Score</h3>
          <p className="text-sm text-gray-600">Community reputation</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <div className="bg-gradient-to-br from-white/10 to-white/10 rounded-2xl p-8 text-white">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Cultural Education</h2>
              <p className="text-indigo-100">
                Learn about cultural respect, appreciation, and sensitive engagement
              </p>
            </div>
            <BookOpen className="w-12 h-12 text-indigo-200" />
          </div>
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Progress</span>
              <span>{Math.round((completedModules / totalModules) * 100)}%</span>
            </div>
            <div className="w-full bg-indigo-400 rounded-full h-2">
              <div
                className="bg-white rounded-full h-2 transition-all"
                style={{ width: `${(completedModules / totalModules) * 100}%` }}
              />
            </div>
          </div>
          <button
            onClick={() => setViewMode('education')}
            className="w-full bg-white text-white py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
          >
            Continue Learning
          </button>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Become an Ambassador</h2>
              <p className="text-blue-100">
                Share your cultural knowledge and guide creators toward respectful engagement
              </p>
            </div>
            <Award className="w-12 h-12 text-blue-200" />
          </div>
          {ambassadorProfile ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-blue-100">Status</span>
                <span className="px-3 py-1 bg-white text-white rounded-full text-sm font-semibold">
                  {ambassadorProfile.verification_status.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-blue-100">Total Reviews</span>
                <span className="font-semibold">{ambassadorProfile.total_reviews}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-blue-100">Trust Score</span>
                <span className="font-semibold">{ambassadorProfile.community_trust_score}/100</span>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setViewMode('ambassador')}
              className="w-full bg-white text-white py-3 rounded-lg font-semibold hover:bg-white/5 transition-colors"
            >
              Apply Now
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Community Validation</h2>
          <p className="text-gray-600 mt-1">
            Review cultural content and provide constructive feedback to creators
          </p>
        </div>

        <div className="p-6">
          <div className="grid gap-4">
            {pendingValidations.length > 0 ? (
              pendingValidations.map((validation) => (
                <div
                  key={validation.id}
                  className="border-2 border-gray-200 rounded-xl p-4 hover:border-indigo-300 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">POV #{validation.pov_id}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      validation.validation_status === 'appropriate' ? 'bg-white/10 text-green-800' :
                      validation.validation_status === 'needs_improvement' ? 'bg-yellow-100 text-yellow-800' :
                      validation.validation_status === 'inappropriate' ? 'bg-red-100 text-red-800' :
                      'bg-white/10 text-white'
                    }`}>
                      {validation.validation_status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{validation.feedback}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Users className="w-4 h-4" />
                    <span>Reviewed {new Date(validation.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">No pending validations</p>
                <button
                  onClick={() => setViewMode('review')}
                  className="px-6 py-2 bg-white text-white rounded-lg hover:bg-indigo-700"
                >
                  Start Reviewing
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-8 bg-gradient-to-br from-white/5 to-white/5 border-2 border-white/10 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <Shield className="w-8 h-8 text-white flex-shrink-0" />
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Our Commitment</h3>
            <p className="text-gray-700 mb-4">
              FinePOSEY is committed to building a platform where cultural exchange happens with respect,
              education, and authentic appreciation. We believe in turning potential cultural missteps into
              opportunities for learning and bridge-building.
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                <span>Education-first approach rather than punitive moderation</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                <span>Community-driven validation with cultural ambassadors</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                <span>Progressive support system that grows with creators</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                <span>Celebrating cultural diversity while protecting sacred traditions</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
