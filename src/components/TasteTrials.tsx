import React, { useState } from 'react';
import { Gift, Clock, Users, Star, CheckCircle, Sparkles, Trophy, Lock, Bell } from 'lucide-react';

interface TasteTrial {
  id: string;
  title: string;
  brand: {
    id: string;
    name: string;
    logo: string;
    isVerified: boolean;
  };
  product: {
    name: string;
    imageUrl: string;
    category: string;
    releaseDate: string;
  };
  trial: {
    type: 'sample' | 'pre_order' | 'early_access' | 'exclusive_drop';
    spotsAvailable: number;
    totalSpots: number;
    status: 'open' | 'closing_soon' | 'waitlist';
    closingDate: string;
  };
  eligibility: {
    minTasteRank: number;
    requiredLoyalty?: string;
    optInInterests: string[];
  };
  userStatus: {
    isEligible: boolean;
    currentTasteRank: number;
    hasOptedIn: boolean;
    alreadyRequested: boolean;
  };
  benefits: string[];
  engagement: {
    requests: number;
    completionRate: number;
    avgRating: number;
  };
}

export const TasteTrials: React.FC = () => {
  const [trials] = useState<TasteTrial[]>([
    {
      id: 'trial_1',
      title: 'Nike Air Force 1 x Travis Scott Pre-Launch',
      brand: {
        id: 'nike',
        name: 'Nike',
        logo: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true
      },
      product: {
        name: 'Air Force 1 "Cactus Jack" Edition',
        imageUrl: 'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'Sneakers',
        releaseDate: '2025-11-15'
      },
      trial: {
        type: 'pre_order',
        spotsAvailable: 47,
        totalSpots: 500,
        status: 'closing_soon',
        closingDate: '2025-10-25'
      },
      eligibility: {
        minTasteRank: 850,
        requiredLoyalty: 'Nike Member',
        optInInterests: ['Sneakers', 'Street Fashion', 'Limited Drops']
      },
      userStatus: {
        isEligible: true,
        currentTasteRank: 947,
        hasOptedIn: true,
        alreadyRequested: false
      },
      benefits: [
        'Exclusive pre-launch access 2 weeks early',
        'Guaranteed size availability',
        'Free shipping & returns',
        'Certificate of authenticity'
      ],
      engagement: {
        requests: 453,
        completionRate: 0.94,
        avgRating: 4.8
      }
    },
    {
      id: 'trial_2',
      title: 'Glossier New Foundation Sample Program',
      brand: {
        id: 'glossier',
        name: 'Glossier',
        logo: 'https://images.pexels.com/photos/3373727/pexels-photo-3373727.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true
      },
      product: {
        name: 'Perfecting Foundation - 40 Shades',
        imageUrl: 'https://images.pexels.com/photos/3373725/pexels-photo-3373725.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'Beauty',
        releaseDate: '2025-11-01'
      },
      trial: {
        type: 'sample',
        spotsAvailable: 234,
        totalSpots: 1000,
        status: 'open',
        closingDate: '2025-10-30'
      },
      eligibility: {
        minTasteRank: 700,
        optInInterests: ['Beauty', 'Makeup', 'Skincare']
      },
      userStatus: {
        isEligible: true,
        currentTasteRank: 947,
        hasOptedIn: true,
        alreadyRequested: false
      },
      benefits: [
        'Free full-size sample before launch',
        'Personalized shade matching consultation',
        'Early review access',
        '20% off launch day purchase'
      ],
      engagement: {
        requests: 766,
        completionRate: 0.89,
        avgRating: 4.6
      }
    },
    {
      id: 'trial_3',
      title: 'Supreme Box Logo Drop - VIP Access',
      brand: {
        id: 'supreme',
        name: 'Supreme',
        logo: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true
      },
      product: {
        name: 'FW25 Box Logo Hoodie Collection',
        imageUrl: 'https://images.pexels.com/photos/1456705/pexels-photo-1456705.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'Streetwear',
        releaseDate: '2025-12-01'
      },
      trial: {
        type: 'exclusive_drop',
        spotsAvailable: 12,
        totalSpots: 100,
        status: 'waitlist',
        closingDate: '2025-10-20'
      },
      eligibility: {
        minTasteRank: 950,
        requiredLoyalty: 'Supreme VIP',
        optInInterests: ['Streetwear', 'Limited Drops', 'Supreme']
      },
      userStatus: {
        isEligible: false,
        currentTasteRank: 947,
        hasOptedIn: true,
        alreadyRequested: false
      },
      benefits: [
        'Exclusive VIP-only colorways',
        'Skip the queue guarantee',
        'Personal concierge service',
        'Priority for future drops'
      ],
      engagement: {
        requests: 88,
        completionRate: 1.0,
        avgRating: 5.0
      }
    }
  ]);

  const [requestedTrials, setRequestedTrials] = useState<Set<string>>(new Set());

  const handleRequestAccess = (trialId: string) => {
    setRequestedTrials(prev => new Set(prev).add(trialId));
  };

  const getTrialTypeBadge = (type: string) => {
    switch (type) {
      case 'sample':
        return { icon: Gift, color: 'bg-blue-500', label: 'Free Sample' };
      case 'pre_order':
        return { icon: Star, color: 'bg-amber-500', label: 'Pre-Order' };
      case 'early_access':
        return { icon: Clock, color: 'bg-purple-500', label: 'Early Access' };
      case 'exclusive_drop':
        return { icon: Trophy, color: 'bg-red-500', label: 'Exclusive' };
      default:
        return { icon: Gift, color: 'bg-gray-500', label: 'Trial' };
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return { color: 'bg-green-500', label: 'Open Now' };
      case 'closing_soon':
        return { color: 'bg-amber-500', label: 'Closing Soon' };
      case 'waitlist':
        return { color: 'bg-red-500', label: 'Waitlist Only' };
      default:
        return { color: 'bg-gray-500', label: 'Available' };
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Gift className="w-6 h-6 text-purple-500" />
            Taste Trials
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Exclusive early access for top tastemakers
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {trials.map((trial) => {
          const typeBadge = getTrialTypeBadge(trial.trial.type);
          const statusBadge = getStatusBadge(trial.trial.status);
          const TypeIcon = typeBadge.icon;
          const spotsPercentage = ((trial.trial.totalSpots - trial.trial.spotsAvailable) / trial.trial.totalSpots) * 100;
          const isRequested = requestedTrials.has(trial.id) || trial.userStatus.alreadyRequested;

          return (
            <div
              key={trial.id}
              className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative aspect-[16/9]">
                <img
                  src={trial.product.imageUrl}
                  alt={trial.product.name}
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className={`${typeBadge.color} text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1`}>
                    <TypeIcon className="w-3 h-3" />
                    <span>{typeBadge.label}</span>
                  </div>
                  <div className={`${statusBadge.color} text-white px-3 py-1.5 rounded-full text-xs font-bold`}>
                    {statusBadge.label}
                  </div>
                </div>

                <div className="absolute top-4 right-4 flex items-center gap-2 bg-purple-600 px-3 py-1.5 rounded-full shadow-lg">
                  <Users className="w-4 h-4 text-white" />
                  <span className="text-sm font-bold text-white">
                    {trial.trial.spotsAvailable} left
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src={trial.brand.logo}
                      alt={trial.brand.name}
                      className="w-10 h-10 rounded-full object-cover bg-white p-1"
                    />
                    <div>
                      <p className="text-white font-bold text-sm flex items-center gap-1">
                        {trial.brand.name}
                        {trial.brand.isVerified && <CheckCircle className="w-3 h-3 text-blue-400" />}
                      </p>
                      <p className="text-white/80 text-xs">{trial.product.category}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {trial.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {trial.product.name}
                </p>

                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                    <span>{trial.engagement.requests} requests</span>
                    <span>{Math.round(spotsPercentage)}% claimed</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`${typeBadge.color} h-2 rounded-full transition-all duration-300`}
                      style={{ width: `${spotsPercentage}%` }}
                    />
                  </div>
                </div>

                {trial.userStatus.isEligible ? (
                  <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-2xl mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      <span className="text-sm font-bold text-green-700 dark:text-green-300">
                        You're Eligible!
                      </span>
                    </div>
                    <p className="text-xs text-gray-700 dark:text-gray-300">
                      Your TasteRank: <strong>{trial.userStatus.currentTasteRank}</strong> (min: {trial.eligibility.minTasteRank})
                    </p>
                  </div>
                ) : (
                  <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded-2xl mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Lock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                      <span className="text-sm font-bold text-amber-700 dark:text-amber-300">
                        Not Eligible Yet
                      </span>
                    </div>
                    <p className="text-xs text-gray-700 dark:text-gray-300">
                      Need TasteRank {trial.eligibility.minTasteRank}+ (you have {trial.userStatus.currentTasteRank})
                    </p>
                  </div>
                )}

                <div className="mb-3">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">
                    Benefits
                  </p>
                  <div className="space-y-1">
                    {trial.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>Launch: {formatDate(trial.product.releaseDate)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-500" />
                    <span>{trial.engagement.avgRating}/5.0</span>
                  </div>
                </div>

                <button
                  onClick={() => handleRequestAccess(trial.id)}
                  disabled={!trial.userStatus.isEligible || isRequested}
                  className={`w-full px-4 py-3 rounded-full font-bold transition-all flex items-center justify-center gap-2 ${
                    isRequested
                      ? 'bg-green-500 text-white cursor-not-allowed'
                      : trial.userStatus.isEligible
                      ? `${typeBadge.color} text-white hover:opacity-90`
                      : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isRequested ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      <span>Request Submitted</span>
                    </>
                  ) : trial.userStatus.isEligible ? (
                    <>
                      <Bell className="w-5 h-5" />
                      <span>Request Access</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5" />
                      <span>Increase TasteRank to Unlock</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
