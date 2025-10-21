import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Target, Users, Eye, TrendingUp, Zap, DollarSign, Globe, Shield } from 'lucide-react';

export default function AdPersonalizationSettings() {
  const [tasteTargeting, setTasteTargeting] = useState(true);
  const [culturalAlignment, setCulturalAlignment] = useState(true);
  const [loopRankTargeting, setLoopRankTargeting] = useState(true);
  const [peerInfluence, setPeerInfluence] = useState(true);
  const [geoTargeting, setGeoTargeting] = useState(true);
  const [cloneHistory, setCloneHistory] = useState(false);
  const [purchaseHistory, setPurchaseHistory] = useState(true);
  const [engagementHistory, setEngagementHistory] = useState(true);

  const [budgetAllocation, setBudgetAllocation] = useState({
    tasteMatch: 40,
    trending: 30,
    discovery: 20,
    retargeting: 10
  });

  const [ageRange, setAgeRange] = useState([18, 65]);
  const [minTQI, setMinTQI] = useState(60);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
            <Settings className="w-10 h-10 text-purple-600" />
            Ad Personalization Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Fine-tune how your ads are targeted using FinePOSEY's AI systems
          </p>
        </div>

        {/* Taste AI Targeting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Target className="w-6 h-6 text-blue-600" />
            Taste AI Targeting
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">Taste Profile Matching</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Target users based on their taste profiles</p>
                </div>
              </div>
              <button
                onClick={() => setTasteTargeting(!tasteTargeting)}
                className={`w-14 h-8 rounded-full transition-all ${
                  tasteTargeting ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full transform transition-all ${
                  tasteTargeting ? 'translate-x-7' : 'translate-x-1'
                } mt-1`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">Cultural Alignment</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Match ads with cultural contexts</p>
                </div>
              </div>
              <button
                onClick={() => setCulturalAlignment(!culturalAlignment)}
                className={`w-14 h-8 rounded-full transition-all ${
                  culturalAlignment ? 'bg-green-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full transform transition-all ${
                  culturalAlignment ? 'translate-x-7' : 'translate-x-1'
                } mt-1`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">LOOP Rank Targeting</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Target by social influence score</p>
                </div>
              </div>
              <button
                onClick={() => setLoopRankTargeting(!loopRankTargeting)}
                className={`w-14 h-8 rounded-full transition-all ${
                  loopRankTargeting ? 'bg-purple-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full transform transition-all ${
                  loopRankTargeting ? 'translate-x-7' : 'translate-x-1'
                } mt-1`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-orange-600" />
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">Peer Influence Network</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Target based on friend activity</p>
                </div>
              </div>
              <button
                onClick={() => setPeerInfluence(!peerInfluence)}
                className={`w-14 h-8 rounded-full transition-all ${
                  peerInfluence ? 'bg-orange-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full transform transition-all ${
                  peerInfluence ? 'translate-x-7' : 'translate-x-1'
                } mt-1`} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Behavioral Data */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Eye className="w-6 h-6 text-green-600" />
            Behavioral Data
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <div>
                <p className="font-bold text-gray-900 dark:text-white">Clone History</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Content users have cloned</p>
              </div>
              <button
                onClick={() => setCloneHistory(!cloneHistory)}
                className={`w-14 h-8 rounded-full transition-all ${
                  cloneHistory ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full transform transition-all ${
                  cloneHistory ? 'translate-x-7' : 'translate-x-1'
                } mt-1`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <div>
                <p className="font-bold text-gray-900 dark:text-white">Purchase History</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Past shopping behavior</p>
              </div>
              <button
                onClick={() => setPurchaseHistory(!purchaseHistory)}
                className={`w-14 h-8 rounded-full transition-all ${
                  purchaseHistory ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full transform transition-all ${
                  purchaseHistory ? 'translate-x-7' : 'translate-x-1'
                } mt-1`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <div>
                <p className="font-bold text-gray-900 dark:text-white">Engagement History</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Likes, saves, shares</p>
              </div>
              <button
                onClick={() => setEngagementHistory(!engagementHistory)}
                className={`w-14 h-8 rounded-full transition-all ${
                  engagementHistory ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full transform transition-all ${
                  engagementHistory ? 'translate-x-7' : 'translate-x-1'
                } mt-1`} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Budget Allocation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-green-600" />
            Budget Allocation Strategy
          </h2>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Taste Match</span>
                <span className="text-sm font-bold text-blue-600">{budgetAllocation.tasteMatch}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={budgetAllocation.tasteMatch}
                onChange={(e) => setBudgetAllocation({...budgetAllocation, tasteMatch: parseInt(e.target.value)})}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Trending Content</span>
                <span className="text-sm font-bold text-orange-600">{budgetAllocation.trending}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={budgetAllocation.trending}
                onChange={(e) => setBudgetAllocation({...budgetAllocation, trending: parseInt(e.target.value)})}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Discovery</span>
                <span className="text-sm font-bold text-purple-600">{budgetAllocation.discovery}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={budgetAllocation.discovery}
                onChange={(e) => setBudgetAllocation({...budgetAllocation, discovery: parseInt(e.target.value)})}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Retargeting</span>
                <span className="text-sm font-bold text-green-600">{budgetAllocation.retargeting}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={budgetAllocation.retargeting}
                onChange={(e) => setBudgetAllocation({...budgetAllocation, retargeting: parseInt(e.target.value)})}
                className="w-full"
              />
            </div>
          </div>
        </motion.div>

        {/* Quality Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Shield className="w-6 h-6 text-blue-600" />
            Quality Filters
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                Minimum TQI Score: {minTQI}
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={minTQI}
                onChange={(e) => setMinTQI(parseInt(e.target.value))}
                className="w-full"
              />
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Only show ads to users with {minTQI}+ taste match score
              </p>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                Age Range: {ageRange[0]} - {ageRange[1]}
              </label>
              <input
                type="range"
                min="13"
                max="100"
                value={ageRange[1]}
                onChange={(e) => setAgeRange([ageRange[0], parseInt(e.target.value)])}
                className="w-full"
              />
            </div>
          </div>
        </motion.div>

        {/* Save Button */}
        <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg flex items-center justify-center gap-2">
          <Zap className="w-5 h-5" />
          Save Ad Settings
        </button>
      </div>
    </div>
  );
}
