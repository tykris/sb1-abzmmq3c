import { useState } from 'react';
import { CheckCircle, Building2, Users, DollarSign, FileText, Send, ArrowRight } from 'lucide-react';
import type { BrandOnboardingApplication } from '../types/brandQuality';

interface BrandOnboardingFlowProps {
  onSubmit: (application: Partial<BrandOnboardingApplication>) => void;
  isSubmitting?: boolean;
}

export default function BrandOnboardingFlow({ onSubmit, isSubmitting = false }: BrandOnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<BrandOnboardingApplication>>({
    brand_name: '',
    applicant_name: '',
    applicant_email: '',
    applicant_role: 'brand_manager',
    company_website: '',
    instagram_handle: '',
    brand_description: '',
    why_fineposey: '',
    target_creator_types: [],
    estimated_monthly_budget: '<5K',
    previous_influencer_experience: false,
  });

  const totalSteps = 4;

  const handleInputChange = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onSubmit(formData);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.brand_name && formData.applicant_name && formData.applicant_email;
      case 2:
        return formData.brand_description && formData.brand_description.length >= 50;
      case 3:
        return formData.why_fineposey && formData.why_fineposey.length >= 50;
      case 4:
        return true;
      default:
        return false;
    }
  };

  const creatorTypes = [
    'Fashion Creators',
    'Beauty Influencers',
    'Lifestyle Content',
    'Sustainable Fashion',
    'Streetwear',
    'Luxury Fashion',
    'Everyday Earners',
  ];

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Application Progress</span>
          <span className="text-sm text-gray-500">Step {step} of {totalSteps}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-black h-2 rounded-full transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Indicators */}
      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3, 4].map((num) => (
          <div key={num} className="flex items-center flex-1">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                num < step
                  ? 'bg-black text-white'
                  : num === step
                  ? 'bg-black text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {num < step ? <CheckCircle className="w-6 h-6" /> : num}
            </div>
            {num < 4 && (
              <div className={`flex-1 h-1 mx-2 ${num < step ? 'bg-black' : 'bg-gray-200'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-xl border border-gray-200 p-8">
        {/* Step 1: Brand Information */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="w-8 h-8 text-gray-700" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Brand Information</h2>
                <p className="text-gray-600">Tell us about your brand</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Brand Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.brand_name}
                onChange={(e) => handleInputChange('brand_name', e.target.value)}
                placeholder="Enter your brand name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.applicant_name}
                  onChange={(e) => handleInputChange('applicant_name', e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Role <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.applicant_role}
                  onChange={(e) => handleInputChange('applicant_role', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                >
                  <option value="ceo">CEO</option>
                  <option value="marketing_director">Marketing Director</option>
                  <option value="brand_manager">Brand Manager</option>
                  <option value="agency">Agency Representative</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={formData.applicant_email}
                onChange={(e) => handleInputChange('applicant_email', e.target.value)}
                placeholder="contact@yourbrand.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Website
                </label>
                <input
                  type="url"
                  value={formData.company_website}
                  onChange={(e) => handleInputChange('company_website', e.target.value)}
                  placeholder="https://yourbrand.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Instagram Handle
                </label>
                <input
                  type="text"
                  value={formData.instagram_handle}
                  onChange={(e) => handleInputChange('instagram_handle', e.target.value)}
                  placeholder="@yourbrand"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Brand Story */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-8 h-8 text-gray-700" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Brand Story</h2>
                <p className="text-gray-600">Share what makes your brand unique</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Brand Description <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.brand_description}
                onChange={(e) => handleInputChange('brand_description', e.target.value)}
                placeholder="Describe your brand, values, and what you offer... (minimum 50 characters)"
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.brand_description?.length || 0} / 50 minimum characters
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Previous Influencer Marketing Experience
              </label>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={formData.previous_influencer_experience === true}
                    onChange={() => handleInputChange('previous_influencer_experience', true)}
                    className="w-4 h-4"
                  />
                  <span className="text-gray-700">Yes, we've worked with creators before</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={formData.previous_influencer_experience === false}
                    onChange={() => handleInputChange('previous_influencer_experience', false)}
                    className="w-4 h-4"
                  />
                  <span className="text-gray-700">No, this is new for us</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Why FinePOSEY */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-8 h-8 text-gray-700" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Partnership Goals</h2>
                <p className="text-gray-600">Help us understand your objectives</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Why FinePOSEY? <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.why_fineposey}
                onChange={(e) => handleInputChange('why_fineposey', e.target.value)}
                placeholder="Why do you want to partner with creators on FinePOSEY? What are your goals? (minimum 50 characters)"
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.why_fineposey?.length || 0} / 50 minimum characters
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Target Creator Types
              </label>
              <div className="grid grid-cols-2 gap-3">
                {creatorTypes.map((type) => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.target_creator_types?.includes(type)}
                      onChange={(e) => {
                        const current = formData.target_creator_types || [];
                        const updated = e.target.checked
                          ? [...current, type]
                          : current.filter((t) => t !== type);
                        handleInputChange('target_creator_types', updated);
                      }}
                      className="w-4 h-4 rounded"
                    />
                    <span className="text-gray-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Budget & Review */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <DollarSign className="w-8 h-8 text-gray-700" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Budget & Review</h2>
                <p className="text-gray-600">Final details and confirmation</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estimated Monthly Budget
              </label>
              <select
                value={formData.estimated_monthly_budget}
                onChange={(e) => handleInputChange('estimated_monthly_budget', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
              >
                <option value="<5K">Under $5,000</option>
                <option value="5K-20K">$5,000 - $20,000</option>
                <option value="20K-50K">$20,000 - $50,000</option>
                <option value="50K-100K">$50,000 - $100,000</option>
                <option value="100K+">Over $100,000</option>
              </select>
            </div>

            {/* Application Summary */}
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <h3 className="font-semibold text-gray-900">Application Summary</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-600">Brand:</span>
                  <span className="ml-2 font-medium text-gray-900">{formData.brand_name}</span>
                </div>
                <div>
                  <span className="text-gray-600">Contact:</span>
                  <span className="ml-2 font-medium text-gray-900">
                    {formData.applicant_name} ({formData.applicant_email})
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Target Creators:</span>
                  <span className="ml-2 font-medium text-gray-900">
                    {formData.target_creator_types?.length || 0} types selected
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Budget:</span>
                  <span className="ml-2 font-medium text-gray-900">{formData.estimated_monthly_budget}</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-blue-900 mb-2">What happens next?</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Our team will review your application within 3-5 business days</li>
                <li>• You'll receive an email notification about your approval status</li>
                <li>• Approved brands get access to our creator marketplace</li>
                <li>• We'll help you set up your first campaign</li>
              </ul>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={handleBack}
            disabled={step === 1}
            className={`px-6 py-3 rounded-lg font-medium ${
              step === 1
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={!isStepValid() || isSubmitting}
            className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 ${
              !isStepValid() || isSubmitting
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-black text-white hover:bg-gray-800'
            }`}
          >
            {isSubmitting ? (
              'Submitting...'
            ) : step === totalSteps ? (
              <>
                Submit Application
                <Send className="w-4 h-4" />
              </>
            ) : (
              <>
                Continue
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
