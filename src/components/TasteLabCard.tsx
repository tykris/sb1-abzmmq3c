import React from 'react';
import { Beaker, Sparkles, Clock, Users, Lock, CheckCircle, AlertCircle, Zap } from 'lucide-react';

interface TasteLabExperiment {
  id: string;
  title: string;
  description: string;
  category: 'ar_tryOn' | 'ai_feature' | 'social_tool' | 'commerce_beta' | 'cultural_feature';
  status: 'open' | 'closing_soon' | 'full';
  brand?: {
    name: string;
    logo: string;
  };
  preview: {
    thumbnailUrl: string;
    videoUrl?: string;
  };
  betaInfo: {
    slotsAvailable: number;
    totalSlots: number;
    earlyAdopters: number;
    endsIn: string;
  };
  perks: string[];
  requirements: {
    tasteRank?: number;
    culturalScore?: number;
    inviteOnly?: boolean;
  };
  engagement: {
    testUsers: number;
    feedbackSubmitted: number;
    avgRating: number;
  };
}

interface TasteLabCardProps {
  experiment: TasteLabExperiment;
  onJoinBeta?: (experimentId: string) => void;
}

export const TasteLabCard: React.FC<TasteLabCardProps> = ({ experiment, onJoinBeta }) => {
  const getCategoryInfo = (category: string) => {
    switch (category) {
      case 'ar_tryOn':
        return { label: 'AR Try-On', color: 'from-purple-500 to-blue-500', icon: '👓' };
      case 'ai_feature':
        return { label: 'AI Feature', color: 'from-blue-500 to-cyan-500', icon: '🤖' };
      case 'social_tool':
        return { label: 'Social Tool', color: 'from-green-500 to-teal-500', icon: '🤝' };
      case 'commerce_beta':
        return { label: 'Commerce Beta', color: 'from-orange-500 to-red-500', icon: '🛍️' };
      case 'cultural_feature':
        return { label: 'Cultural Feature', color: 'from-indigo-500 to-purple-500', icon: '🌍' };
      default:
        return { label: 'Experiment', color: 'from-gray-500 to-gray-700', icon: '✨' };
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'open':
        return { label: 'Open Beta', color: 'text-green-600 bg-green-50', icon: CheckCircle };
      case 'closing_soon':
        return { label: 'Closing Soon', color: 'text-orange-600 bg-orange-50', icon: Clock };
      case 'full':
        return { label: 'Beta Full', color: 'text-red-600 bg-red-50', icon: Lock };
      default:
        return { label: 'Unknown', color: 'text-gray-600 bg-gray-50', icon: AlertCircle };
    }
  };

  const categoryInfo = getCategoryInfo(experiment.category);
  const statusInfo = getStatusInfo(experiment.status);
  const StatusIcon = statusInfo.icon;
  const slotsPercentage = (experiment.betaInfo.slotsAvailable / experiment.betaInfo.totalSlots) * 100;
  const canJoin = experiment.status === 'open' && experiment.betaInfo.slotsAvailable > 0;

  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="relative p-4 bg-gradient-to-r from-purple-50 via-purple-50 to-blue-50">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
              <Beaker className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-gray-900 text-sm">TASTE LAB</h3>
                <Sparkles className="w-4 h-4 text-yellow-500" />
              </div>
              <p className="text-xs text-gray-600">Beta Testing Program</p>
            </div>
          </div>

          {/* Status Badge */}
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${statusInfo.color} text-xs font-bold`}>
            <StatusIcon className="w-3 h-3" />
            <span>{statusInfo.label}</span>
          </div>
        </div>

        {/* Brand Logo if present */}
        {experiment.brand && (
          <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-xl shadow-lg p-2 border border-gray-100">
            <img
              src={experiment.brand.logo}
              alt={experiment.brand.name}
              className="w-full h-full object-contain"
            />
          </div>
        )}
      </div>

      {/* Preview Image */}
      <div className="relative aspect-video overflow-hidden group">
        <img
          src={experiment.preview.thumbnailUrl}
          alt={experiment.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Category Badge */}
        <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full bg-gradient-to-r ${categoryInfo.color} text-white text-xs font-bold shadow-lg flex items-center space-x-1`}>
          <span>{categoryInfo.icon}</span>
          <span>{categoryInfo.label}</span>
        </div>

        {/* Beta Indicator */}
        <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-yellow-400 text-gray-900 text-xs font-bold shadow-lg animate-pulse">
          BETA
        </div>

        {/* Early Adopters Count */}
        <div className="absolute bottom-4 left-4 flex items-center space-x-2 text-white">
          <Users className="w-4 h-4" />
          <span className="text-sm font-bold">{experiment.betaInfo.earlyAdopters} testers</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title and Brand */}
        <div className="mb-2">
          <h4 className="text-lg font-bold text-gray-900 mb-1">{experiment.title}</h4>
          {experiment.brand && (
            <p className="text-xs text-gray-500 font-medium">Powered by {experiment.brand.name}</p>
          )}
        </div>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{experiment.description}</p>

        {/* Slots Progress Bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-gray-600 font-medium">
              {experiment.betaInfo.slotsAvailable} of {experiment.betaInfo.totalSlots} spots left
            </span>
            <span className="text-gray-500">{experiment.betaInfo.endsIn}</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                slotsPercentage > 50
                  ? 'bg-gradient-to-r from-green-500 to-teal-500'
                  : slotsPercentage > 20
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                  : 'bg-gradient-to-r from-red-500 to-blue-500'
              }`}
              style={{ width: `${slotsPercentage}%` }}
            />
          </div>
        </div>

        {/* Perks */}
        <div className="mb-3 space-y-1.5">
          {experiment.perks.slice(0, 3).map((perk, idx) => (
            <div key={idx} className="flex items-center space-x-2 text-xs text-gray-600">
              <Zap className="w-3 h-3 text-yellow-500 flex-shrink-0" />
              <span>{perk}</span>
            </div>
          ))}
        </div>

        {/* Requirements */}
        {(experiment.requirements.tasteRank || experiment.requirements.culturalScore || experiment.requirements.inviteOnly) && (
          <div className="mb-3 p-2 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 font-medium mb-1">Requirements:</p>
            <div className="flex flex-wrap gap-2">
              {experiment.requirements.tasteRank && (
                <span className="text-xs px-2 py-0.5 bg-white border border-gray-200 rounded-full text-gray-700">
                  Taste Rank {experiment.requirements.tasteRank}+
                </span>
              )}
              {experiment.requirements.culturalScore && (
                <span className="text-xs px-2 py-0.5 bg-white border border-gray-200 rounded-full text-gray-700">
                  Cultural Score {experiment.requirements.culturalScore}+
                </span>
              )}
              {experiment.requirements.inviteOnly && (
                <span className="text-xs px-2 py-0.5 bg-purple-100 border border-purple-200 rounded-full text-purple-700 font-medium">
                  Invite Only
                </span>
              )}
            </div>
          </div>
        )}

        {/* Engagement Stats */}
        <div className="grid grid-cols-3 gap-2 mb-3 p-2 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
          <div className="text-center">
            <div className="text-sm font-bold text-gray-900">{experiment.engagement.testUsers}</div>
            <div className="text-xs text-gray-500">Testers</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-gray-900">{experiment.engagement.feedbackSubmitted}</div>
            <div className="text-xs text-gray-500">Feedback</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-gray-900">{experiment.engagement.avgRating.toFixed(1)}/5</div>
            <div className="text-xs text-gray-500">Rating</div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => canJoin && onJoinBeta?.(experiment.id)}
          disabled={!canJoin}
          className={`w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center space-x-2 ${
            canJoin
              ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 shadow-lg hover:shadow-xl'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          {experiment.status === 'full' ? (
            <>
              <Lock className="w-4 h-4" />
              <span>Beta Full - Join Waitlist</span>
            </>
          ) : experiment.status === 'closing_soon' ? (
            <>
              <Clock className="w-4 h-4" />
              <span>Join Beta (Closing Soon)</span>
            </>
          ) : (
            <>
              <Beaker className="w-4 h-4" />
              <span>Join Beta Testing</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
