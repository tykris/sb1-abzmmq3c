import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Users, Heart, UserPlus, X, Plus, Minus } from 'lucide-react';

interface FamilyMember {
  name: string;
  relationship: string;
  age: number;
  mobility: string;
  dietary: string[];
  interests: string[];
}

interface PartyProfile {
  party_type: 'single' | 'couple' | 'family' | 'friends' | 'clique';
  party_size: number;
  members: FamilyMember[];
  age_range: { min: number; max: number };
  mobility_needs: string[];
  dietary_requirements: string[];
  interests: string[];
}

interface SeasonalTap1Props {
  onComplete: (profile: PartyProfile) => void;
  onBack?: () => void;
}

export const SeasonalTap1PartyProfile: React.FC<SeasonalTap1Props> = ({ onComplete, onBack }) => {
  const [partyType, setPartyType] = useState<string>('');
  const [partySize, setPartySize] = useState(1);
  const [showFamilyGraph, setShowFamilyGraph] = useState(false);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);

  const partyOptions = [
    { value: 'single', label: 'Just Me', icon: User, description: 'Solo adventure' },
    { value: 'couple', label: 'Couple', icon: Heart, description: 'You + partner' },
    { value: 'family', label: 'Family', icon: Users, description: 'Build family graph' },
    { value: 'friends', label: 'Friends', icon: UserPlus, description: 'Small group' },
    { value: 'clique', label: 'Clique+', icon: Users, description: 'Large group' }
  ];

  const mobilityOptions = ['Full', 'Moderate', 'Limited', 'Wheelchair', 'Assistance Needed'];
  const dietaryOptions = ['None', 'Vegetarian', 'Vegan', 'Halal', 'Kosher', 'Gluten-Free', 'Dairy-Free'];
  const interestOptions = ['Culture', 'Adventure', 'Relaxation', 'Food', 'Shopping', 'Nature', 'Nightlife', 'Arts'];

  const handlePartyTypeSelect = (type: string) => {
    setPartyType(type);
    if (type === 'family') {
      setShowFamilyGraph(true);
    } else if (type === 'couple') {
      setPartySize(2);
    } else if (type === 'single') {
      setPartySize(1);
    }
  };

  const addFamilyMember = () => {
    setEditingMember({
      name: '',
      relationship: '',
      age: 0,
      mobility: 'Full',
      dietary: [],
      interests: []
    });
  };

  const saveFamilyMember = () => {
    if (editingMember && editingMember.name) {
      setFamilyMembers([...familyMembers, editingMember]);
      setEditingMember(null);
      setPartySize(familyMembers.length + 1);
    }
  };

  const removeFamilyMember = (index: number) => {
    const updated = familyMembers.filter((_, i) => i !== index);
    setFamilyMembers(updated);
    setPartySize(updated.length);
  };

  const handleComplete = () => {
    const ages = familyMembers.map(m => m.age);
    const profile: PartyProfile = {
      party_type: partyType as any,
      party_size: partySize,
      members: familyMembers,
      age_range: {
        min: ages.length ? Math.min(...ages) : 0,
        max: ages.length ? Math.max(...ages) : 100
      },
      mobility_needs: [...new Set(familyMembers.flatMap(m => [m.mobility]))],
      dietary_requirements: [...new Set(familyMembers.flatMap(m => m.dietary))],
      interests: [...new Set(familyMembers.flatMap(m => m.interests))]
    };
    onComplete(profile);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="premium-card p-8 shadow-premium"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">👥</div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Who's Going?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Tap 1 of 3 — Tell us about your party
          </p>
        </div>

        {/* Party Type Selection */}
        {!partyType && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {partyOptions.map((option) => {
              const Icon = option.icon;
              return (
                <motion.button
                  key={option.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handlePartyTypeSelect(option.value)}
                  className="p-6 rounded-apple-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 tesla-transition text-left"
                >
                  <Icon className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-3" />
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {option.label}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {option.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        )}

        {/* Party Size Adjuster (for non-family types) */}
        {partyType && partyType !== 'family' && !showFamilyGraph && (
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Party Size
            </label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setPartySize(Math.max(1, partySize - 1))}
                className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 tesla-transition"
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="text-4xl font-bold text-gray-900 dark:text-white w-20 text-center">
                {partySize}
              </div>
              <button
                onClick={() => setPartySize(partySize + 1)}
                className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 tesla-transition"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Family Graph Builder */}
        {showFamilyGraph && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Family Graph
              </h3>
              <button
                onClick={addFamilyMember}
                className="px-4 py-2 bg-blue-600 text-white rounded-apple-xl flex items-center gap-2 hover:bg-blue-700 tesla-transition"
              >
                <Plus className="w-4 h-4" />
                Add Member
              </button>
            </div>

            {/* Family Members List */}
            <div className="space-y-3 mb-6">
              {familyMembers.map((member, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-apple-xl"
                >
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white">
                      {member.name} ({member.age})
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {member.relationship} • {member.mobility}
                    </div>
                  </div>
                  <button
                    onClick={() => removeFamilyMember(index)}
                    className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center hover:bg-red-200 dark:hover:bg-red-900/50 tesla-transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add/Edit Member Form */}
            {editingMember && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-apple-2xl space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Name"
                    value={editingMember.name}
                    onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                    className="px-4 py-3 rounded-apple-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
                  />
                  <input
                    type="text"
                    placeholder="Relationship"
                    value={editingMember.relationship}
                    onChange={(e) => setEditingMember({ ...editingMember, relationship: e.target.value })}
                    className="px-4 py-3 rounded-apple-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
                  />
                </div>
                <input
                  type="number"
                  placeholder="Age"
                  value={editingMember.age || ''}
                  onChange={(e) => setEditingMember({ ...editingMember, age: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-3 rounded-apple-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
                />
                <select
                  value={editingMember.mobility}
                  onChange={(e) => setEditingMember({ ...editingMember, mobility: e.target.value })}
                  className="w-full px-4 py-3 rounded-apple-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
                >
                  {mobilityOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <div className="flex gap-2">
                  <button
                    onClick={saveFamilyMember}
                    className="flex-1 py-3 bg-blue-600 text-white rounded-apple-xl hover:bg-blue-700 tesla-transition"
                  >
                    Save Member
                  </button>
                  <button
                    onClick={() => setEditingMember(null)}
                    className="px-6 py-3 bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white rounded-apple-xl hover:bg-gray-400 dark:hover:bg-gray-600 tesla-transition"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        {partyType && (
          <div className="flex gap-4">
            {onBack && (
              <button
                onClick={onBack}
                className="px-8 py-4 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-apple-2xl font-bold hover:bg-gray-300 dark:hover:bg-gray-600 tesla-transition"
              >
                Back
              </button>
            )}
            <button
              onClick={handleComplete}
              disabled={showFamilyGraph && familyMembers.length === 0}
              className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-apple-2xl font-bold shadow-tesla hover:shadow-premium tesla-transition hover-scale disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next: Pick Dates →
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
