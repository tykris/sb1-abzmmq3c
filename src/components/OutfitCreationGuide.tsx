import React, { useState } from 'react';
import { Lightbulb, X, ChevronRight, Check, Sparkles, Camera, Shirt, Tag, Calendar, Sun, Star } from 'lucide-react';

interface Props {
  onClose: () => void;
  onStartCreating: () => void;
}

const OutfitCreationGuide: React.FC<Props> = ({ onClose, onStartCreating }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: 'Select Items',
      description: 'Choose clothing items from your wardrobe to include in your outfit.',
      icon: <Shirt className="h-8 w-8 text-blue-500" />,
      tips: [
        'Start with a statement piece you love',
        'Consider the weather and occasion',
        'Our AI will suggest complementary items'
      ]
    },
    {
      title: 'Add Details',
      description: 'Name your outfit and add important details like style, occasion, and season.',
      icon: <Tag className="h-8 w-8 text-blue-500" />,
      tips: [
        'Choose a descriptive name for easy reference',
        'Select all applicable occasions',
        'Tag the appropriate seasons for this look'
      ]
    },
    {
      title: 'Preview & Save',
      description: 'Review your outfit, make any final adjustments, and save it to your collection.',
      icon: <Star className="h-8 w-8 text-blue-500" />,
      tips: [
        'Check the AI style analysis for suggestions',
        'Ensure all items work well together',
        'Save to access this outfit anytime'
      ]
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onStartCreating();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/20">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center">
              <Lightbulb className="h-6 w-6 text-blue-500 mr-2" />
              Create Your Perfect Outfit
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center mb-8">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  index <= currentStep 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20' 
                    : 'bg-gray-700 text-gray-400'
                }`}>
                  {index < currentStep ? <Check className="h-5 w-5" /> : index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-1 ${
                    index < currentStep ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gray-700'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Current Step Content */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full">
                {steps[currentStep].icon}
              </div>
            </div>
            <h3 className="text-white text-xl font-bold mb-2">
              {steps[currentStep].title}
            </h3>
            <p className="text-gray-300 mb-6">
              {steps[currentStep].description}
            </p>

            <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 mb-6 shadow-inner">
              <div className="flex items-center mb-3">
                <Sparkles className="h-5 w-5 text-blue-500 mr-2" />
                <h4 className="text-white font-medium text-left">Pro Tips</h4>
              </div>
              <ul className="space-y-3 text-left">
                {steps[currentStep].tips.map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <div className="bg-blue-500/20 rounded-full p-1 mr-3 mt-0.5">
                      <Check className="h-3 w-3 text-blue-500" />
                    </div>
                    <span className="text-gray-300 text-sm">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
            >
              Skip Guide
            </button>
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-lg transition-colors flex items-center shadow-lg shadow-blue-500/20"
            >
              {currentStep < steps.length - 1 ? (
                <>
                  Next Step
                  <ChevronRight className="h-5 w-5 ml-2" />
                </>
              ) : (
                'Start Creating'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutfitCreationGuide;