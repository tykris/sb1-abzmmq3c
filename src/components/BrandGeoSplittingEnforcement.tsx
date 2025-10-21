import { useState } from 'react';
import { Globe, MapPin, Users, AlertTriangle, CheckCircle, Plus, X } from 'lucide-react';

interface RegionalVariant {
  id: string;
  region: string;
  status: 'missing' | 'pending' | 'approved';
  localCreator?: string;
  culturalElements?: string[];
}

interface Campaign {
  id: string;
  name: string;
  brand: string;
  targetMarkets: string[];
  variants: RegionalVariant[];
  globalPublishAllowed: boolean;
}

export default function BrandGeoSplittingEnforcement() {
  const [selectedCampaign, setSelectedCampaign] = useState<string>('campaign_1');

  const campaigns: Record<string, Campaign> = {
    campaign_1: {
      id: 'campaign_1',
      name: 'Global Streetwear Collection',
      brand: 'Nike',
      targetMarkets: ['North America', 'Europe', 'West Africa', 'East Asia'],
      variants: [
        {
          id: 'v1',
          region: 'North America',
          status: 'approved',
          localCreator: '@NYCStreetStyle',
          culturalElements: ['Hip-hop influence', 'Urban aesthetics'],
        },
        {
          id: 'v2',
          region: 'Europe',
          status: 'approved',
          localCreator: '@ParisianMode',
          culturalElements: ['Minimalist design', 'High fashion'],
        },
        {
          id: 'v3',
          region: 'West Africa',
          status: 'missing',
        },
        {
          id: 'v4',
          region: 'East Asia',
          status: 'pending',
          localCreator: '@TokyoFashionLab',
          culturalElements: ['Harajuku street style', 'Tech-wear'],
        },
      ],
      globalPublishAllowed: false,
    },
    campaign_2: {
      id: 'campaign_2',
      name: 'Heritage Textile Campaign',
      brand: 'Dior',
      targetMarkets: ['Europe', 'West Africa'],
      variants: [
        {
          id: 'v1',
          region: 'Europe',
          status: 'approved',
          localCreator: 'Dior Design Team',
          culturalElements: ['French luxury', 'Couture tradition'],
        },
        {
          id: 'v2',
          region: 'West Africa',
          status: 'approved',
          localCreator: 'Nike Davies-Okundaye',
          culturalElements: ['Adire textiles', 'Yoruba patterns'],
        },
      ],
      globalPublishAllowed: true,
    },
  };

  const campaign = campaigns[selectedCampaign];
  const missingVariants = campaign.variants.filter((v) => v.status === 'missing');
  const approvedVariants = campaign.variants.filter((v) => v.status === 'approved');
  const completionPercentage = (approvedVariants.length / campaign.variants.length) * 100;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Brand Geo-Splitting Enforcement</h2>
            <p className="text-sm text-gray-600">Brands must create localized POV versions with local creators</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg p-6 mb-6">
          <h3 className="font-bold text-lg mb-3">The Problem: One-Size-Fits-All Campaigns</h3>
          <p className="text-orange-100 text-sm mb-4">
            Brands dropping single POVs globally erase local culture. System must enforce authentic localization.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-semibold mb-1">❌ Before: Brand Overreach</p>
              <p className="text-xs text-orange-100">
                One POV published everywhere. Local nuance erased. Cultural appropriation risks.
              </p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="font-semibold mb-1">✅ After: Mandatory Localization</p>
              <p className="text-xs text-orange-100">
                Each market requires local variant. Collaborators credited. Authenticity enforced.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="font-bold text-blue-900 mb-4">Select Campaign to Review</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setSelectedCampaign('campaign_1')}
              className={`p-4 border-2 rounded-lg text-left transition-all ${
                selectedCampaign === 'campaign_1'
                  ? 'border-blue-500 bg-white'
                  : 'border-gray-300 bg-white hover:border-blue-300'
              }`}
            >
              <p className="font-semibold text-gray-900">Nike Streetwear</p>
              <p className="text-xs text-gray-600 mt-1">4 markets • 2/4 variants ready</p>
              <div className="flex items-center gap-2 mt-2">
                <X className="w-4 h-4 text-red-600" />
                <span className="text-xs font-medium text-red-600">Blocked from global publish</span>
              </div>
            </button>

            <button
              onClick={() => setSelectedCampaign('campaign_2')}
              className={`p-4 border-2 rounded-lg text-left transition-all ${
                selectedCampaign === 'campaign_2'
                  ? 'border-blue-500 bg-white'
                  : 'border-gray-300 bg-white hover:border-blue-300'
              }`}
            >
              <p className="font-semibold text-gray-900">Dior Heritage Textiles</p>
              <p className="text-xs text-gray-600 mt-1">2 markets • 2/2 variants ready</p>
              <div className="flex items-center gap-2 mt-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-xs font-medium text-green-600">Approved for global</span>
              </div>
            </button>
          </div>
        </div>

        <div className={`border-2 rounded-lg p-6 mb-6 ${
          campaign.globalPublishAllowed ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'
        }`}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">{campaign.name}</h3>
              <p className="text-sm text-gray-600">{campaign.brand}</p>
            </div>
            {campaign.globalPublishAllowed ? (
              <div className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-full">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">Ready to Publish</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full">
                <AlertTriangle className="w-5 h-5" />
                <span className="font-semibold">Blocked</span>
              </div>
            )}
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-900">Localization Progress</p>
              <span className="text-sm font-bold text-gray-900">{completionPercentage.toFixed(0)}%</span>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${campaign.globalPublishAllowed ? 'bg-green-500' : 'bg-orange-500'}`}
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>

          {!campaign.globalPublishAllowed && (
            <div className="bg-white border border-red-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-red-900 mb-2">System Enforcement: Global Publish Blocked</p>
                  <p className="text-sm text-red-800 mb-3">
                    This campaign cannot publish globally until all regional variants are created with local collaborators.
                  </p>
                  <p className="text-xs text-red-700 font-medium">
                    Missing variants: {missingVariants.map((v) => v.region).join(', ')}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <h4 className="font-bold text-gray-900 mb-3">Target Markets</h4>
            <div className="space-y-3">
              {campaign.variants.map((variant) => (
                <div
                  key={variant.id}
                  className={`border-2 rounded-lg p-4 ${
                    variant.status === 'approved'
                      ? 'border-green-300 bg-green-50'
                      : variant.status === 'pending'
                      ? 'border-yellow-300 bg-yellow-50'
                      : 'border-red-300 bg-red-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <MapPin className={`w-5 h-5 ${
                        variant.status === 'approved' ? 'text-green-600' :
                        variant.status === 'pending' ? 'text-yellow-600' :
                        'text-red-600'
                      }`} />
                      <p className="font-semibold text-gray-900">{variant.region}</p>
                    </div>
                    {variant.status === 'approved' && (
                      <div className="flex items-center gap-1 px-2 py-1 bg-green-600 text-white rounded-full">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-xs font-medium">Approved</span>
                      </div>
                    )}
                    {variant.status === 'pending' && (
                      <div className="flex items-center gap-1 px-2 py-1 bg-yellow-600 text-white rounded-full">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="text-xs font-medium">Pending</span>
                      </div>
                    )}
                    {variant.status === 'missing' && (
                      <div className="flex items-center gap-1 px-2 py-1 bg-red-600 text-white rounded-full">
                        <X className="w-4 h-4" />
                        <span className="text-xs font-medium">Missing</span>
                      </div>
                    )}
                  </div>

                  {variant.status !== 'missing' ? (
                    <>
                      <div className="bg-white rounded p-3 mb-2">
                        <div className="flex items-center gap-2 mb-1">
                          <Users className="w-4 h-4 text-blue-600" />
                          <p className="text-xs font-semibold text-gray-900">Local Creator</p>
                        </div>
                        <p className="text-sm text-gray-700">{variant.localCreator}</p>
                      </div>
                      {variant.culturalElements && (
                        <div className="bg-white rounded p-3">
                          <p className="text-xs font-semibold text-gray-900 mb-2">Cultural Elements</p>
                          <div className="flex flex-wrap gap-1">
                            {variant.culturalElements.map((element, i) => (
                              <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                                {element}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="bg-white border border-red-200 rounded p-3">
                      <p className="text-sm text-red-800 mb-3">
                        Regional variant required before global publish.
                      </p>
                      <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 w-full justify-center">
                        <Plus className="w-4 h-4" />
                        <span className="text-sm font-medium">Create Regional Variant</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-3">System Enforcement Rules</h4>
            <div className="space-y-3">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    1
                  </div>
                  <div>
                    <p className="font-semibold text-blue-900 mb-1">AI Auto-Detection</p>
                    <p className="text-xs text-blue-700">
                      When brand tries to publish globally, AI scans target markets list.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    2
                  </div>
                  <div>
                    <p className="font-semibold text-orange-900 mb-1">Variant Check</p>
                    <p className="text-xs text-orange-700">
                      System verifies each market has localized POV with credited local creator.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    3
                  </div>
                  <div>
                    <p className="font-semibold text-red-900 mb-1">Block or Prompt</p>
                    <p className="text-xs text-red-700 mb-2">
                      If variants missing, publish blocked with prompt:
                    </p>
                    <div className="bg-white rounded p-2">
                      <p className="text-xs text-red-800 italic">
                        "Add regional versions with local collaborators before scaling to [regions]."
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    4
                  </div>
                  <div>
                    <p className="font-semibold text-green-900 mb-1">Approval Gate</p>
                    <p className="text-xs text-green-700">
                      Only when all variants approved can brand publish globally. No exceptions.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mt-4">
              <h5 className="font-semibold text-purple-900 mb-3">Variant Requirements</h5>
              <ul className="space-y-2 text-xs text-purple-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Local creator credited and compensated</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Cultural elements specific to region documented</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Clique+ validation passed for that region</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Attribution visible in all variant POVs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
        <h3 className="font-bold text-lg mb-4">Why Geo-Splitting Prevents Cultural Erasure</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🌍 Forces Localization</p>
            <p className="text-gray-300 text-xs">
              Brands can't drop one-size-fits-all campaigns. Must create region-specific versions.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">👥 Empowers Local Creators</p>
            <p className="text-gray-300 text-xs">
              Each market requires local collaborator. Creates jobs and preserves authenticity.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">✅ System-Enforced</p>
            <p className="text-gray-300 text-xs">
              Not optional or voluntary. AI blocks global publish until variants exist.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🎯 Cultural Integrity</p>
            <p className="text-gray-300 text-xs">
              Each region sees culturally-relevant version. Nuance preserved across markets.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
