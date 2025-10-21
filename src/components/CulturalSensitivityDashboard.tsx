import React, { useState, useEffect } from 'react';
import { Shield, Users, GraduationCap, Star, Globe, AlertTriangle, CheckCircle, Award, BookOpen, Heart, Eye, Lightbulb, Clock, Target, TrendingUp } from 'lucide-react';
import { useCulturalSensitivity } from '../hooks/useCulturalSensitivity';
import { useAppContext } from '../context/AppContext';

export const CulturalSensitivityDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'education' | 'ambassadors' | 'validation' | 'growth'>('overview');
  const [showEducationModule, setShowEducationModule] = useState(false);
  const [selectedModule, setSelectedModule] = useState<any>(null);
  
  const {
    culturalAmbassadors,
    availableModules,
    completedModules,
    earnedBadges,
    availableBadges,
    creatorGrowthMetrics,
    activeValidations,
    culturalCalendar,
    startEducationModule,
    completeEducationModule,
    requestMentorship,
    checkBadgeEligibility,
    getTodaysCulturalContext,
    isLoading
  } = useCulturalSensitivity();

  const { state } = useAppContext();

  const [todaysCulturalContext, setTodaysCulturalContext] = useState<any>(null);
  const [eligibleBadges, setEligibleBadges] = useState<any[]>([]);

  useEffect(() => {
    loadTodaysContext();
    checkEligibleBadges();
  }, []);

  const loadTodaysContext = async () => {
    const context = await getTodaysCulturalContext();
    setTodaysCulturalContext(context);
  };

  const checkEligibleBadges = async () => {
    const eligible = await checkBadgeEligibility();
    setEligibleBadges(eligible);
  };

  const handleStartModule = async (moduleId: string) => {
    const module = availableModules.find(m => m.moduleId === moduleId);
    if (module) {
      setSelectedModule(module);
      setShowEducationModule(true);
      await startEducationModule(moduleId);
    }
  };

  const handleCompleteModule = async (moduleId: string, results: any) => {
    await completeEducationModule(moduleId, results);
    setShowEducationModule(false);
    setSelectedModule(null);
    checkEligibleBadges();
  };

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Cultural Sensitivity Score */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-3xl p-8 border border-purple-200">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Cultural Sensitivity Score</h3>
              <p className="text-gray-600">Your cultural awareness and respectful practices</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-purple-600">
              {creatorGrowthMetrics?.sensitivityScoreProgression[0]?.sensitivityScore || 65}
            </div>
            <div className="text-sm text-gray-600">out of 100</div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">
              {creatorGrowthMetrics?.culturalCommunityAcceptance || 75}%
            </div>
            <div className="text-sm text-gray-600">Community Trust</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">
              {completedModules.length}
            </div>
            <div className="text-sm text-gray-600">Modules Completed</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-orange-600">
              {creatorGrowthMetrics?.ambassadorEndorsements || 0}
            </div>
            <div className="text-sm text-gray-600">Ambassador Endorsements</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">
              {earnedBadges.length}
            </div>
            <div className="text-sm text-gray-600">Cultural Badges</div>
          </div>
        </div>
      </div>

      {/* Today's Cultural Context */}
      {todaysCulturalContext && (
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-3xl p-6 border border-blue-200">
          <div className="flex items-center space-x-3 mb-4">
            <Globe className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-bold text-blue-900">Today's Cultural Context</h3>
          </div>
          <div className="space-y-2">
            <div><strong>Event:</strong> {todaysCulturalContext.name}</div>
            <div><strong>Significance:</strong> {todaysCulturalContext.significance}</div>
            <div><strong>Respectful Approach:</strong> {todaysCulturalContext.respectfulApproaches[0]}</div>
          </div>
        </div>
      )}

      {/* Eligible Badges */}
      {eligibleBadges.length > 0 && (
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-3xl p-6 border border-yellow-200">
          <div className="flex items-center space-x-3 mb-4">
            <Award className="w-6 h-6 text-yellow-600" />
            <h3 className="text-xl font-bold text-yellow-900">Badges Ready to Claim</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {eligibleBadges.map((badge) => (
              <div key={badge.badgeId} className="bg-white rounded-xl p-4">
                <h4 className="font-bold text-gray-900">{badge.name}</h4>
                <p className="text-sm text-gray-600 mb-3">{badge.description}</p>
                <button className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white px-4 py-2 rounded-lg hover:from-yellow-700 hover:to-orange-700 transition-colors text-sm font-medium">
                  Claim Badge (+{badge.tokensAwarded} tokens)
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Validations */}
      {activeValidations.length > 0 && (
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Content Under Review</h3>
          <div className="space-y-3">
            {activeValidations.map((validation) => (
              <div key={validation.contentId} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <div className="font-medium text-gray-900">Content ID: {validation.contentId}</div>
                  <div className="text-sm text-gray-600">Level {validation.currentLevel} validation</div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  validation.finalDecision === 'approved' ? 'bg-green-100 text-green-700' :
                  validation.finalDecision === 'rejected' ? 'bg-red-100 text-red-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {validation.finalDecision}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderEducation = () => (
    <div className="space-y-8">
      {/* Progress Overview */}
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Cultural Education Progress</h3>
            <p className="text-gray-600">Build cultural awareness and respectful practices</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-green-600">{completedModules.length}</div>
            <div className="text-sm text-gray-600">Modules Completed</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {availableModules.map((module) => {
            const isCompleted = completedModules.includes(module.moduleId);
            
            return (
              <div key={module.moduleId} className={`p-6 rounded-2xl border-2 ${
                isCompleted ? 'border-green-300 bg-green-50' : 'border-gray-200 hover:border-purple-300'
              }`}>
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isCompleted ? 'bg-green-500' : 'bg-purple-500'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6 text-white" />
                    ) : (
                      <BookOpen className="w-6 h-6 text-white" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{module.title}</h4>
                    <p className="text-sm text-gray-600 capitalize">{module.difficulty} level</p>
                  </div>
                </div>

                <p className="text-gray-700 mb-4">{module.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-600">{module.lessons.length} lessons</span>
                  <span className="text-sm font-medium text-purple-600">+{module.tokensAwarded} tokens</span>
                </div>

                {isCompleted ? (
                  <div className="bg-green-100 text-green-700 py-2 px-4 rounded-lg text-center font-medium">
                    ✓ Completed
                  </div>
                ) : (
                  <button
                    onClick={() => handleStartModule(module.moduleId)}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-colors font-medium"
                  >
                    Start Learning
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderAmbassadors = () => (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Cultural Ambassadors</h3>
        <p className="text-gray-600 mb-8">Expert community members who provide cultural guidance and education</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {culturalAmbassadors.map((ambassador) => (
            <div key={ambassador.ambassadorId} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-200">
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={ambassador.avatar}
                  alt={ambassador.username}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{ambassador.username}</h4>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      ambassador.verificationStatus === 'expert' ? 'bg-purple-100 text-purple-700' :
                      ambassador.verificationStatus === 'verified' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {ambassador.verificationStatus}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-500" />
                      <span className="text-xs text-gray-600">{ambassador.communityRating}/100</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-sm font-medium text-gray-700">Cultural Background:</div>
                  <div className="flex flex-wrap gap-1">
                    {ambassador.culturalBackground.map((bg, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                        {bg}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-700">Specializations:</div>
                  <div className="flex flex-wrap gap-1">
                    {ambassador.specializations.slice(0, 2).map((spec, index) => (
                      <span key={index} className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-gray-600">Reviews:</div>
                    <div className="font-medium">{ambassador.reviewsCompleted}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Response Time:</div>
                    <div className="font-medium">{ambassador.averageResponseTime}h</div>
                  </div>
                </div>

                <button
                  onClick={() => requestMentorship(ambassador.specializations[0])}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors font-medium"
                >
                  Request Mentorship
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderValidation = () => (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Progressive Validation System</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { level: 1, name: 'AI Scan', icon: Eye, description: 'Instant cultural sensitivity check' },
            { level: 2, name: 'Community Vote', icon: Users, description: 'Peer validation (2 hours)' },
            { level: 3, name: 'Ambassador Review', icon: Shield, description: 'Expert cultural review (24 hours)' },
            { level: 4, name: 'Cultural Council', icon: Award, description: 'Multi-expert panel (48 hours)' }
          ].map(({ level, name, icon: Icon, description }) => (
            <div key={level} className="text-center p-4 bg-gray-50 rounded-xl">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-bold text-gray-900">Level {level}</h4>
              <div className="font-medium text-purple-600 mb-2">{name}</div>
              <p className="text-sm text-gray-600">{description}</p>
            </div>
          ))}
        </div>

        {/* Active Validations */}
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-gray-900">Active Validations</h4>
          {activeValidations.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="text-gray-600">No content currently under review</p>
            </div>
          ) : (
            activeValidations.map((validation) => (
              <div key={validation.contentId} className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900">Content: {validation.contentId}</div>
                    <div className="text-sm text-gray-600">Level {validation.currentLevel} validation</div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    validation.finalDecision === 'approved' ? 'bg-green-100 text-green-700' :
                    validation.finalDecision === 'rejected' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {validation.finalDecision}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  const renderGrowth = () => (
    <div className="space-y-8">
      {/* Growth Metrics */}
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Cultural Growth Journey</h3>
        
        {creatorGrowthMetrics && (
          <div className="space-y-6">
            {/* Progress Chart */}
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6">
              <h4 className="font-bold text-purple-900 mb-4">Sensitivity Score Progression</h4>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { label: 'Cultural Awareness', value: creatorGrowthMetrics.sensitivityScoreProgression[0]?.culturalAwareness || 60 },
                  { label: 'Respectful Practices', value: creatorGrowthMetrics.sensitivityScoreProgression[0]?.respectfulPractices || 70 },
                  { label: 'Attribution Accuracy', value: creatorGrowthMetrics.sensitivityScoreProgression[0]?.attributionAccuracy || 55 },
                  { label: 'Community Trust', value: creatorGrowthMetrics.sensitivityScoreProgression[0]?.communityTrust || 68 },
                  { label: 'Overall Score', value: creatorGrowthMetrics.sensitivityScoreProgression[0]?.sensitivityScore || 65 }
                ].map(({ label, value }) => (
                  <div key={label} className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{value}</div>
                    <div className="text-sm text-gray-600">{label}</div>
                    <div className="w-full bg-purple-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-2xl font-bold text-blue-600">{creatorGrowthMetrics.educationalModulesCompleted}</div>
                <div className="text-sm text-gray-600">Education Modules</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="text-2xl font-bold text-green-600">{creatorGrowthMetrics.crossCulturalCollaborations}</div>
                <div className="text-sm text-gray-600">Cross-Cultural Collabs</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-xl">
                <div className="text-2xl font-bold text-orange-600">{creatorGrowthMetrics.culturalImpactScore.toFixed(1)}</div>
                <div className="text-sm text-gray-600">Cultural Impact Score</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-12 h-12 text-purple-600 mx-auto mb-4 animate-spin" />
          <p className="text-gray-600">Loading cultural sensitivity system...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Cultural Sensitivity Hub</h1>
                <p className="text-gray-600">Building respectful cultural appreciation</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="flex border-b border-gray-200">
            {[
              { id: 'overview', label: 'Overview', icon: Shield },
              { id: 'education', label: 'Education', icon: GraduationCap },
              { id: 'ambassadors', label: 'Ambassadors', icon: Users },
              { id: 'validation', label: 'Validation', icon: CheckCircle },
              { id: 'growth', label: 'Growth', icon: TrendingUp }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as typeof activeTab)}
                className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 font-medium transition-colors ${
                  activeTab === id
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-600 hover:text-gray-900'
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
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'education' && renderEducation()}
          {activeTab === 'ambassadors' && renderAmbassadors()}
          {activeTab === 'validation' && renderValidation()}
          {activeTab === 'growth' && renderGrowth()}
        </div>
      </div>

      {/* Education Module Modal */}
      {showEducationModule && selectedModule && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">{selectedModule.title}</h3>
                <button
                  onClick={() => setShowEducationModule(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {selectedModule.lessons.map((lesson: any) => (
                  <div key={lesson.lessonId} className="border border-gray-200 rounded-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3">{lesson.title}</h4>
                    <p className="text-gray-700 mb-4">{lesson.content}</p>
                    
                    <div className="bg-blue-50 rounded-lg p-4 mb-4">
                      <div className="font-medium text-blue-900 mb-2">Cultural Context:</div>
                      <p className="text-blue-800 text-sm">{lesson.culturalContext}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-green-50 rounded-lg p-3">
                        <div className="font-medium text-green-900 mb-2">✓ Respectful Practices:</div>
                        <ul className="text-sm text-green-800 space-y-1">
                          {lesson.respectfulPractices.map((practice: string, index: number) => (
                            <li key={index}>• {practice}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="bg-red-50 rounded-lg p-3">
                        <div className="font-medium text-red-900 mb-2">⚠ Common Mistakes:</div>
                        <ul className="text-sm text-red-800 space-y-1">
                          {lesson.commonMistakes.map((mistake: string, index: number) => (
                            <li key={index}>• {mistake}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  onClick={() => handleCompleteModule(selectedModule.moduleId, { score: 95 })}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-colors font-medium"
                >
                  Complete Module (+{selectedModule.tokensAwarded} tokens)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};