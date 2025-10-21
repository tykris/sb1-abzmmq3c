import { useState } from 'react';
import { Play, CheckCircle, Award, Shield, TrendingUp, Users, DollarSign, Calendar, Clock, MapPin, Zap, Eye, Heart, Share2 } from 'lucide-react';

interface FinalPublishScreenProps {
  scenario?: 'dior_lagos' | 'mcdonalds_tokyo' | 'airbnb_morocco';
}

export default function FinalPublishScreen({ scenario = 'dior_lagos' }: FinalPublishScreenProps) {
  const [publishOption, setPublishOption] = useState<'now' | 'schedule'>('now');
  const [scheduledDate, setScheduledDate] = useState('');

  const scenarioData = {
    dior_lagos: {
      name: 'Dior / Lagos Collection',
      badges: ['Community Validated', 'Culturally Endorsed'],
      attribution: 'In collaboration with Nike Davies-Okundaye, guardian of Adire textile traditions',
      forecast: {
        reach: '2.4M',
        cloneROI: '$1.2M',
        engagement: '18.7%',
        tasteRankBoost: '2.8x',
      },
      coCreator: 'Nike Davies-Okundaye',
      coCreatorRole: 'Adire Master Artist',
    },
    mcdonalds_tokyo: {
      name: "McDonald's Matcha Burger Launch",
      badges: ['Community Validated', 'Educational Campaign'],
      attribution: 'Inspired by Japan\'s tea culture. Respectfully adapted into a new culinary POV.',
      forecast: {
        reach: '5.2M',
        cloneROI: '$3.2M',
        engagement: '24.3%',
        tasteRankBoost: '3.2x',
      },
      coCreator: null,
      coCreatorRole: null,
    },
    airbnb_morocco: {
      name: 'Airbnb Sahara Desert Experience',
      badges: ['Community Validated', 'Council Approved', 'Dual Creators'],
      attribution: 'In collaboration with the El-Mansouri family, guardians of Saharan hospitality traditions',
      forecast: {
        reach: '4.2M',
        cloneROI: '$680K',
        engagement: '21.8%',
        tasteRankBoost: '2.8x',
      },
      coCreator: 'El-Mansouri Family',
      coCreatorRole: 'Berber Desert Hosts',
    },
  };

  const currentData = scenarioData[scenario];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Final Publish Review</h2>
            <p className="text-sm text-gray-600">{currentData.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <span className="text-sm font-medium text-green-600">All Validations Complete</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="space-y-4">
            <div className="bg-gray-900 rounded-lg aspect-[9/16] relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Play className="w-16 h-16 text-white opacity-80" />
              </div>

              <div className="absolute top-4 left-4 right-4">
                <div className="flex items-center gap-2 flex-wrap">
                  {currentData.badges.map((badge) => (
                    <div
                      key={badge}
                      className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1"
                    >
                      {badge === 'Community Validated' && <CheckCircle className="w-4 h-4 text-green-600" />}
                      {badge === 'Culturally Endorsed' && <Award className="w-4 h-4 text-orange-600" />}
                      {badge === 'Council Approved' && <Shield className="w-4 h-4 text-red-600" />}
                      {badge === 'Educational Campaign' && <Users className="w-4 h-4 text-blue-600" />}
                      {badge === 'Dual Creators' && <Users className="w-4 h-4 text-purple-600" />}
                      <span className="text-xs font-medium text-gray-900">{badge}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">B</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-semibold text-sm">Brand Campaign</p>
                      {currentData.coCreator && (
                        <div className="flex items-center gap-1 text-xs text-gray-300">
                          <span>+</span>
                          <span>{currentData.coCreator}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-white text-xs leading-relaxed">
                    {currentData.attribution}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-24 right-4 flex flex-col gap-3">
                <button className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all">
                  <Heart className="w-6 h-6" />
                </button>
                <button className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                <p className="font-semibold text-blue-900">Attribution Credits</p>
              </div>
              <p className="text-sm text-blue-800 mb-3">{currentData.attribution}</p>
              {currentData.coCreator && (
                <div className="bg-white rounded-lg p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{currentData.coCreator}</p>
                      <p className="text-xs text-gray-600">{currentData.coCreatorRole}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-6 h-6" />
                <h3 className="font-bold text-lg">Forecast Module</h3>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white/20 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Eye className="w-5 h-5" />
                    <p className="text-xs text-green-100">Expected Reach</p>
                  </div>
                  <p className="text-2xl font-bold">{currentData.forecast.reach}</p>
                  <p className="text-xs text-green-100">users</p>
                </div>

                <div className="bg-white/20 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <DollarSign className="w-5 h-5" />
                    <p className="text-xs text-green-100">Clone ROI</p>
                  </div>
                  <p className="text-2xl font-bold">{currentData.forecast.cloneROI}</p>
                  <p className="text-xs text-green-100">projected</p>
                </div>

                <div className="bg-white/20 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Heart className="w-5 h-5" />
                    <p className="text-xs text-green-100">Engagement Rate</p>
                  </div>
                  <p className="text-2xl font-bold">{currentData.forecast.engagement}</p>
                </div>

                <div className="bg-white/20 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Zap className="w-5 h-5" />
                    <p className="text-xs text-green-100">TasteRank™ Boost</p>
                  </div>
                  <p className="text-2xl font-bold">{currentData.forecast.tasteRankBoost}</p>
                </div>
              </div>

              <div className="bg-white/20 rounded-lg p-3">
                <p className="text-xs text-green-100 mb-2">Forecast based on:</p>
                <ul className="text-xs text-white space-y-1">
                  <li>• Community validation score</li>
                  <li>• Cultural badges earned</li>
                  <li>• Similar campaign performance</li>
                  <li>• Target audience size</li>
                </ul>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-gray-900 mb-4">Badge Indicators</h3>
              <div className="space-y-3">
                {currentData.badges.includes('Community Validated') && (
                  <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-green-900">Community Validated ✅</p>
                      <p className="text-xs text-green-700">Approved by local cultural experts</p>
                    </div>
                  </div>
                )}

                {currentData.badges.includes('Culturally Endorsed') && (
                  <div className="flex items-start gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <Award className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-orange-900">Culturally Endorsed 🏆</p>
                      <p className="text-xs text-orange-700">Cultural ambassador approved</p>
                    </div>
                  </div>
                )}

                {currentData.badges.includes('Council Approved') && (
                  <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <Shield className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-red-900">Council Approved 🛡️</p>
                      <p className="text-xs text-red-700">Highest cultural oversight (rare)</p>
                    </div>
                  </div>
                )}

                {currentData.badges.includes('Educational Campaign') && (
                  <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <Users className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-blue-900">Educational Campaign 📚</p>
                      <p className="text-xs text-blue-700">Includes cultural context layer</p>
                    </div>
                  </div>
                )}

                {currentData.badges.includes('Dual Creators') && (
                  <div className="flex items-start gap-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <Users className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-purple-900">Dual Creators 👥</p>
                      <p className="text-xs text-purple-700">Co-created with local community</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-gray-900 mb-4">Publish Options</h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 border-2 border-green-500 bg-green-50 rounded-lg cursor-pointer">
                  <input
                    type="radio"
                    name="publish"
                    value="now"
                    checked={publishOption === 'now'}
                    onChange={(e) => setPublishOption('now')}
                    className="w-4 h-4"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-green-600" />
                      <p className="font-medium text-green-900">Publish Now</p>
                    </div>
                    <p className="text-xs text-green-700 mt-1">
                      Campaign goes live immediately across all channels
                    </p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50">
                  <input
                    type="radio"
                    name="publish"
                    value="schedule"
                    checked={publishOption === 'schedule'}
                    onChange={(e) => setPublishOption('schedule')}
                    className="w-4 h-4"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-gray-600" />
                      <p className="font-medium text-gray-900">Schedule</p>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      Choose optimal time for maximum reach
                    </p>
                  </div>
                </label>

                {publishOption === 'schedule' && (
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <label className="block text-sm font-medium text-blue-900 mb-2">
                      <Clock className="w-4 h-4 inline mr-1" />
                      Select Date & Time
                    </label>
                    <input
                      type="datetime-local"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-xs text-blue-700 mt-2">
                      Recommended: Weekdays 10AM-2PM local time for maximum engagement
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Distribution Channels</p>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">POV Feed</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">TrendMap</span>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Clone Commerce</span>
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">Brand Dashboard</span>
              </div>
            </div>
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-bold text-lg hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all">
              {publishOption === 'now' ? 'Publish Now' : 'Schedule Campaign'} →
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-8 h-8" />
          <div>
            <h3 className="font-bold text-xl">TasteRank™ Algorithm Boost</h3>
            <p className="text-blue-100 text-sm">Validated POVs receive priority distribution</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div className="bg-white/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Eye className="w-5 h-5" />
              <p className="text-sm font-medium">Feed Priority</p>
            </div>
            <p className="text-2xl font-bold mb-1">{currentData.forecast.tasteRankBoost}</p>
            <p className="text-xs text-blue-100">Higher placement</p>
          </div>

          <div className="bg-white/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-5 h-5" />
              <p className="text-sm font-medium">Regional Boost</p>
            </div>
            <p className="text-2xl font-bold mb-1">Top 10%</p>
            <p className="text-xs text-blue-100">In target region</p>
          </div>

          <div className="bg-white/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5" />
              <p className="text-sm font-medium">Community</p>
            </div>
            <p className="text-2xl font-bold mb-1">Featured</p>
            <p className="text-xs text-blue-100">In cultural feed</p>
          </div>

          <div className="bg-white/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5" />
              <p className="text-sm font-medium">Trust Score</p>
            </div>
            <p className="text-2xl font-bold mb-1">+25</p>
            <p className="text-xs text-blue-100">Brand credibility</p>
          </div>
        </div>

        <div className="bg-white/10 rounded-lg p-4">
          <p className="text-sm mb-2">Why validated POVs get broader exposure:</p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 flex-shrink-0" />
              <span>Community trust increases engagement</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 flex-shrink-0" />
              <span>Cultural authenticity drives clones</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 flex-shrink-0" />
              <span>Educational content valued by algorithm</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 flex-shrink-0" />
              <span>Lower backlash risk = platform safety</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
