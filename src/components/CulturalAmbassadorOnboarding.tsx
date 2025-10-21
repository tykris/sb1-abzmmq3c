import React, { useState } from 'react';
import { Shield, CheckCircle, BookOpen, Globe, Users, Award } from 'lucide-react';
import { useCulturalAmbassador } from '../hooks/useCulturalAmbassador';
import { AmbassadorApplication, ExpertiseLevel } from '../types/culturalSensitivity';

export function CulturalAmbassadorOnboarding() {
  const { applyToBeAmbassador } = useCulturalAmbassador();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState<AmbassadorApplication>({
    cultural_backgrounds: [],
    expertise_level: 'community',
    language_proficiency: [],
    cultural_knowledge_description: '',
    community_affiliations: [],
    why_ambassador: '',
    experience_with_education: ''
  });

  const [culturalInput, setCulturalInput] = useState('');
  const [languageInput, setLanguageInput] = useState('');
  const [affiliationInput, setAffiliationInput] = useState('');

  const handleAddItem = (field: 'cultural_backgrounds' | 'language_proficiency' | 'community_affiliations', value: string) => {
    if (value.trim()) {
      setFormData(prev => ({
        ...prev,
        [field]: [...prev[field], value.trim()]
      }));
    }
  };

  const handleRemoveItem = (field: 'cultural_backgrounds' | 'language_proficiency' | 'community_affiliations', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async () => {
    const success = await applyToBeAmbassador(formData);
    if (success) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted</h2>
          <p className="text-gray-600 mb-6">
            Thank you for applying to become a Cultural Ambassador. Our team will review your application and get back to you within 5-7 business days.
          </p>
          <div className="bg-blue-50 rounded-xl p-4 text-left">
            <h3 className="font-semibold text-gray-900 mb-2">What happens next?</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2" />
                <span>Application review by our cultural team</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2" />
                <span>Community verification process</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2" />
                <span>Ambassador training program</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2" />
                <span>Begin reviewing content and supporting creators</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8" />
            <h1 className="text-2xl font-bold">Become a Cultural Ambassador</h1>
          </div>
          <p className="text-indigo-100">
            Help build a more culturally respectful community by guiding creators and reviewing content
          </p>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                  step >= s ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-400'
                }`}>
                  {s}
                </div>
                {s < 4 && (
                  <div className={`w-16 h-1 ${step > s ? 'bg-indigo-600' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  Cultural Background
                </h2>
                <p className="text-gray-600 mb-4">
                  Share the cultures you identify with or have deep knowledge of
                </p>

                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={culturalInput}
                    onChange={(e) => setCulturalInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleAddItem('cultural_backgrounds', culturalInput);
                        setCulturalInput('');
                      }
                    }}
                    placeholder="e.g., Japanese, Mexican, West African"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
                  />
                  <button
                    onClick={() => {
                      handleAddItem('cultural_backgrounds', culturalInput);
                      setCulturalInput('');
                    }}
                    className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    Add
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {formData.cultural_backgrounds.map((bg, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm flex items-center gap-2"
                    >
                      {bg}
                      <button
                        onClick={() => handleRemoveItem('cultural_backgrounds', idx)}
                        className="hover:text-indigo-600"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Language Proficiency
                  </label>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={languageInput}
                      onChange={(e) => setLanguageInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleAddItem('language_proficiency', languageInput);
                          setLanguageInput('');
                        }
                      }}
                      placeholder="e.g., English, Spanish, Mandarin"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
                    />
                    <button
                      onClick={() => {
                        handleAddItem('language_proficiency', languageInput);
                        setLanguageInput('');
                      }}
                      className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.language_proficiency.map((lang, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm flex items-center gap-2"
                      >
                        {lang}
                        <button
                          onClick={() => handleRemoveItem('language_proficiency', idx)}
                          className="hover:text-purple-600"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Expertise Level
                </h2>
                <p className="text-gray-600 mb-4">
                  Select the level that best describes your cultural knowledge
                </p>

                <div className="space-y-3">
                  {[
                    {
                      value: 'community' as ExpertiseLevel,
                      title: 'Community Member',
                      description: 'I am part of this cultural community and have lived experience'
                    },
                    {
                      value: 'academic' as ExpertiseLevel,
                      title: 'Academic Scholar',
                      description: 'I have formal education or research background in cultural studies'
                    },
                    {
                      value: 'traditional_keeper' as ExpertiseLevel,
                      title: 'Traditional Knowledge Keeper',
                      description: 'I hold traditional knowledge passed through generations or formal training'
                    }
                  ].map((option) => (
                    <label
                      key={option.value}
                      className={`block p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                        formData.expertise_level === option.value
                          ? 'border-indigo-600 bg-indigo-50'
                          : 'border-gray-200 hover:border-indigo-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="expertise"
                        value={option.value}
                        checked={formData.expertise_level === option.value}
                        onChange={(e) =>
                          setFormData({ ...formData, expertise_level: e.target.value as ExpertiseLevel })
                        }
                        className="sr-only"
                      />
                      <div className="font-semibold text-gray-900">{option.title}</div>
                      <div className="text-sm text-gray-600 mt-1">{option.description}</div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Community Affiliations
                </label>
                <p className="text-sm text-gray-600 mb-3">
                  Organizations, cultural centers, or institutions you're affiliated with
                </p>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={affiliationInput}
                    onChange={(e) => setAffiliationInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleAddItem('community_affiliations', affiliationInput);
                        setAffiliationInput('');
                      }
                    }}
                    placeholder="e.g., Japanese American National Museum"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
                  />
                  <button
                    onClick={() => {
                      handleAddItem('community_affiliations', affiliationInput);
                      setAffiliationInput('');
                    }}
                    className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.community_affiliations.map((aff, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm flex items-center gap-2"
                    >
                      {aff}
                      <button
                        onClick={() => handleRemoveItem('community_affiliations', idx)}
                        className="hover:text-green-600"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Cultural Knowledge
                </h2>
                <p className="text-gray-600 mb-4">
                  Share your understanding and experience with cultural traditions
                </p>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Describe your cultural knowledge and experience
                  </label>
                  <textarea
                    value={formData.cultural_knowledge_description}
                    onChange={(e) =>
                      setFormData({ ...formData, cultural_knowledge_description: e.target.value })
                    }
                    placeholder="Share your background, areas of expertise, and depth of cultural understanding..."
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Experience with education and mentorship
                </label>
                <textarea
                  value={formData.experience_with_education}
                  onChange={(e) =>
                    setFormData({ ...formData, experience_with_education: e.target.value })
                  }
                  placeholder="Have you taught, mentored, or educated others about your culture? Share your experience..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Why Ambassador?
                </h2>
                <p className="text-gray-600 mb-4">
                  Tell us why you want to become a Cultural Ambassador
                </p>

                <textarea
                  value={formData.why_ambassador}
                  onChange={(e) =>
                    setFormData({ ...formData, why_ambassador: e.target.value })
                  }
                  placeholder="What motivates you to help creators engage respectfully with cultural content? What do you hope to contribute?"
                  rows={8}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
                />
              </div>

              <div className="bg-blue-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Ambassador Responsibilities</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>Review flagged content within 24-48 hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>Provide constructive, educational feedback to creators</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>Maintain respectful, supportive communication</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>Stay current with cultural education materials</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>Build bridges between cultures with empathy</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 text-gray-700 hover:text-gray-900"
              >
                Back
              </button>
            )}
            {step < 4 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="ml-auto px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Continue
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="ml-auto px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold"
              >
                Submit Application
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
