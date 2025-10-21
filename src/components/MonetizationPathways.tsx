import React, { useState } from 'react';
import { DollarSign, Shield, PenTool, Briefcase, ChevronRight, X, Check, Star, Users, Eye, Heart, ShoppingBag, Tag, Zap, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

interface MonetizationOption {
  id: string;
  title: string;
  description: string;
  icon: React.FC<any>;
  earnings: string;
  requirements: string;
  details: string;
  steps: string[];
  benefits: string[];
}

const MonetizationPathways: React.FC<{ onClose?: () => void }> = ({ onClose }) => {
  const { user } = useApp();
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const monetizationOptions: MonetizationOption[] = [
    {
      id: 'shoppable',
      title: 'Shoppable Content',
      description: 'Tag products in your videos for viewers to purchase',
      icon: ShoppingBag,
      earnings: '$1,200/month avg',
      requirements: 'Min 1,000 followers',
      details: 'Create shoppable content by tagging products in your videos. When viewers purchase these items, you earn a commission on each sale.',
      steps: [
        'Create a highlight or video',
        'Tag products using the shoppable icon',
        'Share your content with your audience',
        'Earn commission on purchases made through your tags'
      ],
      benefits: [
        'Earn 10-15% commission on each sale',
        'Track performance in your monetization dashboard',
        'Integrate seamlessly with your existing content',
        'Access to exclusive brand partnerships'
      ]
    },
    {
      id: 'facepin',
      title: 'Face Pin Royalties',
      description: 'Earn when your face appears in monetized content',
      icon: Shield,
      earnings: '$350/month avg',
      requirements: 'Verified account',
      details: 'With Face Pin enabled, you earn royalties whenever your face appears in monetized content across the platform.',
      steps: [
        'Set up Face Pin in your profile',
        'Configure your royalty preferences',
        'Approve or deny face appearances',
        'Collect royalties automatically'
      ],
      benefits: [
        'Passive income from content featuring you',
        'Control over your digital identity',
        'Protection from unauthorized use',
        'Transparent royalty tracking'
      ]
    },
    {
      id: 'filters',
      title: 'Custom Filters',
      description: 'Create and sell custom video filters',
      icon: PenTool,
      earnings: '$800/month avg',
      requirements: 'Filter creation access',
      details: 'Design and sell custom filters that other users can apply to their videos. Earn each time your filter is purchased or used.',
      steps: [
        'Design a unique filter using our tools',
        'Set a price and publish your filter',
        'Market your filter to your audience',
        'Earn from each purchase or subscription'
      ],
      benefits: [
        'Recurring revenue from popular filters',
        'Creative expression of your personal style',
        'Build your brand through filter recognition',
        'Featured placement for top-performing filters'
      ]
    },
    {
      id: 'brand',
      title: 'Brand Collaborations',
      description: 'Get matched with brands for sponsored content',
      icon: Briefcase,
      earnings: '$2,500/collab avg',
      requirements: 'Min 5,000 followers',
      details: 'Connect with brands looking for creators in your niche. Create sponsored content and get paid for your influence and creativity.',
      steps: [
        'Complete your creator profile',
        'Set your collaboration preferences',
        'Review and accept brand offers',
        'Create sponsored content and get paid'
      ],
      benefits: [
        'Higher payouts than traditional affiliate programs',
        'Direct relationships with premium brands',
        'AI-powered matching based on your style and audience',
        'Transparent payment processing'
      ]
    }
  ];

  const handleGetStarted = (optionId: string) => {
    // In a real app, this would navigate to the setup flow for the selected option
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
      if (onClose) onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 overflow-y-auto">
      <div className="max-w-4xl mx-auto p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <DollarSign className="h-7 w-7 text-white mr-3" />
            <h2 className="text-2xl font-bold text-white">Monetization Pathways</h2>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          )}
        </div>

        {showSuccessMessage ? (
          <div className="bg-white/10 border border-white/10 rounded-xl p-8 text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">You're all set!</h3>
            <p className="text-gray-300 mb-6">
              You've successfully enrolled in the monetization program. You'll receive an email with next steps shortly.
            </p>
            <button
              onClick={onClose}
              className="bg-white hover:bg-white/90 text-white px-6 py-3 rounded-lg font-medium"
            >
              Return to Dashboard
            </button>
          </div>
        ) : selectedOption ? (
          <div className="space-y-6">
            {/* Selected Option Details */}
            {monetizationOptions.filter(option => option.id === selectedOption).map(option => (
              <div key={option.id} className="space-y-6">
                <div className="flex items-center mb-4">
                  <button
                    onClick={() => setSelectedOption(null)}
                    className="mr-4 text-gray-400 hover:text-white transition-colors"
                  >
                    <ArrowLeft className="h-6 w-6" />
                  </button>
                  <div className="flex items-center">
                    <div className="bg-white rounded-full p-3 mr-4">
                      <option.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{option.title}</h3>
                      <p className="text-gray-400">{option.description}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6">
                    <h4 className="text-white font-medium mb-4 flex items-center">
                      <DollarSign className="h-5 w-5 text-white mr-2" />
                      Earning Potential
                    </h4>
                    <div className="space-y-4">
                      <div className="bg-white/10 rounded-lg p-4">
                        <div className="text-white font-bold text-2xl mb-1">{option.earnings}</div>
                        <p className="text-gray-400 text-sm">Average monthly earnings for creators</p>
                      </div>
                      <div className="bg-white/10 rounded-lg p-4">
                        <h5 className="text-white font-medium mb-2">Requirements</h5>
                        <p className="text-gray-300">{option.requirements}</p>
                      </div>
                      <div className="bg-white/10 rounded-lg p-4">
                        <h5 className="text-white font-medium mb-2">Top Earners</h5>
                        <div className="flex -space-x-2 mb-2">
                          <img src="https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg" alt="Creator" className="w-8 h-8 rounded-full border-2 border-white/10" />
                          <img src="https://images.pexels.com/photos/1547813/pexels-photo-1547813.jpeg" alt="Creator" className="w-8 h-8 rounded-full border-2 border-white/10" />
                          <img src="https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg" alt="Creator" className="w-8 h-8 rounded-full border-2 border-white/10" />
                          <div className="w-8 h-8 rounded-full bg-white/5 border-2 border-white/10 flex items-center justify-center text-xs text-white">
                            +12
                          </div>
                        </div>
                        <p className="text-gray-400 text-sm">Top earners make $5,000+ monthly</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6">
                      <h4 className="text-white font-medium mb-4">How It Works</h4>
                      <p className="text-gray-300 mb-4">{option.details}</p>
                      <div className="space-y-3">
                        {option.steps.map((step, index) => (
                          <div key={index} className="flex items-start">
                            <div className="bg-white text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 mr-3">
                              {index + 1}
                            </div>
                            <p className="text-gray-300">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6">
                      <h4 className="text-white font-medium mb-4 flex items-center">
                        <Star className="h-5 w-5 text-white mr-2" />
                        Benefits
                      </h4>
                      <div className="space-y-3">
                        {option.benefits.map((benefit, index) => (
                          <div key={index} className="flex items-start">
                            <div className="bg-white/20 rounded-full p-1 mr-3 mt-0.5 flex-shrink-0">
                              <Check className="h-4 w-4 text-white" />
                            </div>
                            <p className="text-gray-300">{benefit}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={() => handleGetStarted(option.id)}
                    className="bg-white hover:bg-white/90 text-black px-8 py-4 rounded-lg font-medium "
                  >
                    Get Started with {option.title}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Overview */}
            <div className="bg-white/5 rounded-xl p-6 mb-6">
              <div className="flex items-center mb-4">
                <DollarSign className="h-6 w-6 text-white mr-2" />
                <h3 className="text-white font-bold text-lg">Multiple Ways to Monetize Your Content</h3>
              </div>
              <p className="text-gray-300 mb-4">
                FinePOSEY offers various pathways to monetize your content and creativity. Choose the options that best match your content style and audience.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/5 backdrop-blur-lg rounded-lg p-3 text-center">
                  <div className="text-white font-bold text-2xl">$1,200+</div>
                  <div className="text-gray-400 text-sm">Monthly Average</div>
                </div>
                <div className="bg-white/5 backdrop-blur-lg rounded-lg p-3 text-center">
                  <div className="text-white font-bold text-2xl">4</div>
                  <div className="text-gray-400 text-sm">Monetization Paths</div>
                </div>
                <div className="bg-white/5 backdrop-blur-lg rounded-lg p-3 text-center">
                  <div className="text-white font-bold text-2xl">15%</div>
                  <div className="text-gray-400 text-sm">Avg Commission</div>
                </div>
                <div className="bg-white/5 backdrop-blur-lg rounded-lg p-3 text-center">
                  <div className="text-white font-bold text-2xl">24hr</div>
                  <div className="text-gray-400 text-sm">Fast Payouts</div>
                </div>
              </div>
            </div>

            {/* Monetization Options */}
            <div className="space-y-4">
              {monetizationOptions.map(option => (
                <div 
                  key={option.id}
                  className="bg-white/5 backdrop-blur-lg rounded-xl p-6 hover:bg-white/10 transition-colors cursor-pointer"
                  onClick={() => setSelectedOption(option.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="bg-white rounded-full p-3 mr-4">
                        <option.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg">{option.title}</h3>
                        <p className="text-gray-400">{option.description}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="text-white font-bold">{option.earnings}</div>
                      <div className="text-gray-400 text-sm">{option.requirements}</div>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex justify-between items-center">
                    <div className="flex -space-x-2">
                      <img src="https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg" alt="Creator" className="w-8 h-8 rounded-full border-2 border-white/10" />
                      <img src="https://images.pexels.com/photos/1547813/pexels-photo-1547813.jpeg" alt="Creator" className="w-8 h-8 rounded-full border-2 border-white/10" />
                      <img src="https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg" alt="Creator" className="w-8 h-8 rounded-full border-2 border-white/10" />
                    </div>
                    <button className="text-white hover:text-white/80 flex items-center">
                      Learn More
                      <ChevronRight className="h-5 w-5 ml-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MonetizationPathways;