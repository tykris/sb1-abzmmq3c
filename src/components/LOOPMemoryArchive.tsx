import { useState } from 'react';
import { Database, Play, CheckCircle, Award, Shield, Users, Clock, Eye, Download, Share2, RefreshCw } from 'lucide-react';

interface MemoryRecord {
  id: string;
  campaignName: string;
  brand: string;
  scenario: 'dior_lagos' | 'mcdonalds_tokyo' | 'airbnb_morocco';
  archivedDate: string;
  validationJourney: ValidationStep[];
  badges: string[];
  revenue: number;
  culturalPartners: string[];
  licenseCount: number;
}

interface ValidationStep {
  step: string;
  status: 'completed' | 'skipped';
  completedAt: string;
  details: string;
}

export default function LOOPMemoryArchive() {
  const [selectedMemory, setSelectedMemory] = useState<MemoryRecord | null>(null);

  const memoryRecords: MemoryRecord[] = [
    {
      id: 'LOOP-2025-001',
      campaignName: 'Dior Lagos Collection',
      brand: 'Dior',
      scenario: 'dior_lagos',
      archivedDate: '2025-03-15',
      validationJourney: [
        { step: 'Brand Upload', status: 'completed', completedAt: '2025-03-13 09:00', details: 'POV uploaded with Adire textile collaboration' },
        { step: 'AI Authenticity Scan', status: 'completed', completedAt: '2025-03-13 09:02', details: 'Cultural elements detected: Adire textiles, Lagos fashion' },
        { step: 'Attribution Required', status: 'completed', completedAt: '2025-03-13 09:05', details: 'Auto-suggested Nike Davies-Okundaye attribution' },
        { step: 'Clique+ Test', status: 'completed', completedAt: '2025-03-14 14:30', details: 'Lagos Fashion Clique approved with 78% positive' },
        { step: 'Ambassador Review', status: 'completed', completedAt: '2025-03-15 10:15', details: 'Cultural ambassador endorsed campaign' },
        { step: 'Council Review', status: 'skipped', completedAt: '', details: 'Not required for fashion' },
        { step: 'Published', status: 'completed', completedAt: '2025-03-15 16:00', details: 'Live across all channels' },
      ],
      badges: ['Community Validated', 'Culturally Endorsed'],
      revenue: 1200000,
      culturalPartners: ['Nike Davies-Okundaye', 'Folake Coker', 'Deola Sagoe'],
      licenseCount: 3,
    },
    {
      id: 'LOOP-2025-002',
      campaignName: "McDonald's Matcha Burger Launch",
      brand: "McDonald's",
      scenario: 'mcdonalds_tokyo',
      archivedDate: '2025-04-08',
      validationJourney: [
        { step: 'Brand Upload', status: 'completed', completedAt: '2025-04-06 11:00', details: 'POV uploaded with matcha-burger fusion concept' },
        { step: 'AI Authenticity Scan', status: 'completed', completedAt: '2025-04-06 11:03', details: 'Cultural elements detected: Tea ceremony references' },
        { step: 'Attribution Required', status: 'completed', completedAt: '2025-04-06 11:10', details: 'Educational context layer added' },
        { step: 'Clique+ Test', status: 'completed', completedAt: '2025-04-07 09:45', details: 'Tokyo Food Clique suggested modifications' },
        { step: 'Ambassador Review', status: 'completed', completedAt: '2025-04-08 13:20', details: 'Approved with educational campaign badge' },
        { step: 'Council Review', status: 'skipped', completedAt: '', details: 'Not required for food fusion' },
        { step: 'Published', status: 'completed', completedAt: '2025-04-08 18:00', details: 'Live across all channels' },
      ],
      badges: ['Community Validated', 'Educational Campaign'],
      revenue: 3200000,
      culturalPartners: ['Cultural Education Fund Tokyo'],
      licenseCount: 7,
    },
    {
      id: 'LOOP-2025-003',
      campaignName: 'Airbnb Sahara Experience',
      brand: 'Airbnb',
      scenario: 'airbnb_morocco',
      archivedDate: '2025-05-12',
      validationJourney: [
        { step: 'Brand Upload', status: 'completed', completedAt: '2025-05-09 08:00', details: 'POV uploaded for desert homestays' },
        { step: 'AI Authenticity Scan', status: 'completed', completedAt: '2025-05-09 08:05', details: 'Sacred spaces detected: Mosque architecture, Berber traditions' },
        { step: 'Attribution Required', status: 'completed', completedAt: '2025-05-09 08:15', details: 'Sacred site warning acknowledged' },
        { step: 'Clique+ Test', status: 'completed', completedAt: '2025-05-10 11:30', details: 'Marrakech Travel Clique approved local storytelling approach' },
        { step: 'Ambassador Review', status: 'completed', completedAt: '2025-05-11 14:00', details: 'Escalated to Council due to religious context' },
        { step: 'Council Review', status: 'completed', completedAt: '2025-05-12 10:00', details: 'Multi-ambassador panel approved with dual creator requirement' },
        { step: 'Published', status: 'completed', completedAt: '2025-05-12 16:00', details: 'Live with El-Mansouri family as co-creators' },
      ],
      badges: ['Community Validated', 'Council Approved', 'Dual Creators'],
      revenue: 680000,
      culturalPartners: ['El-Mansouri Family'],
      licenseCount: 1,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <Database className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">LOOP™ Memory Archive</h2>
            <p className="text-sm text-gray-600">Cultural validation journey storage & replay system</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Database className="w-8 h-8" />
            <div>
              <h3 className="text-lg font-bold">What is LOOP™ Memory?</h3>
              <p className="text-blue-100 text-sm">Permanent archive of every campaign's cultural validation journey</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/20 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5" />
                <p className="font-semibold">Archive</p>
              </div>
              <p className="text-xs text-blue-100">POV + full validation journey stored permanently</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <RefreshCw className="w-5 h-5" />
                <p className="font-semibold">Replay</p>
              </div>
              <p className="text-xs text-blue-100">View complete validation flow step-by-step</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Share2 className="w-5 h-5" />
                <p className="font-semibold">Re-License</p>
              </div>
              <p className="text-xs text-blue-100">Campaign can be re-published with attribution intact</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {memoryRecords.map((record) => (
            <div
              key={record.id}
              className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                selectedMemory?.id === record.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300 bg-white'
              }`}
              onClick={() => setSelectedMemory(selectedMemory?.id === record.id ? null : record)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Database className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{record.campaignName}</p>
                    <p className="text-sm text-gray-600">{record.brand}</p>
                    <p className="text-xs text-gray-500 mt-1">Archive ID: {record.id}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex flex-wrap gap-1 justify-end mb-2">
                    {record.badges.map((badge) => (
                      <span key={badge} className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs">
                        {badge}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500">Archived: {record.archivedDate}</p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3 text-sm">
                <div className="bg-gray-50 rounded-lg p-2">
                  <p className="text-xs text-gray-600">Revenue</p>
                  <p className="font-semibold text-gray-900">${(record.revenue / 1000000).toFixed(1)}M</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-2">
                  <p className="text-xs text-gray-600">Partners</p>
                  <p className="font-semibold text-gray-900">{record.culturalPartners.length}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-2">
                  <p className="text-xs text-gray-600">Licenses</p>
                  <p className="font-semibold text-gray-900">{record.licenseCount}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-2">
                  <p className="text-xs text-gray-600">Steps</p>
                  <p className="font-semibold text-gray-900">
                    {record.validationJourney.filter((s) => s.status === 'completed').length}
                  </p>
                </div>
              </div>

              {selectedMemory?.id === record.id && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-3">Validation Journey Replay:</h4>
                  <div className="space-y-3">
                    {record.validationJourney.map((step, index) => (
                      <div key={index} className="relative pl-8">
                        {index < record.validationJourney.length - 1 && (
                          <div
                            className={`absolute left-3 top-8 w-0.5 h-full ${
                              step.status === 'completed' ? 'bg-green-500' : 'bg-gray-300'
                            }`}
                          />
                        )}
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                              step.status === 'completed'
                                ? 'bg-green-500'
                                : 'bg-gray-300'
                            }`}
                          >
                            {step.status === 'completed' ? (
                              <CheckCircle className="w-4 h-4 text-white" />
                            ) : (
                              <Clock className="w-4 h-4 text-gray-500" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className={`font-medium ${
                                step.status === 'completed' ? 'text-gray-900' : 'text-gray-400'
                              }`}>
                                {step.step}
                              </p>
                              {step.completedAt && (
                                <span className="text-xs text-gray-500">{step.completedAt}</span>
                              )}
                            </div>
                            <p className={`text-xs mt-1 ${
                              step.status === 'completed' ? 'text-gray-600' : 'text-gray-400'
                            }`}>
                              {step.details}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-3">Cultural Partners:</h4>
                    <div className="flex flex-wrap gap-2">
                      {record.culturalPartners.map((partner) => (
                        <div key={partner} className="flex items-center gap-2 px-3 py-2 bg-orange-50 border border-orange-200 rounded-lg">
                          <Users className="w-4 h-4 text-orange-600" />
                          <span className="text-sm text-orange-900">{partner}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                      <Play className="w-4 h-4" />
                      <span className="text-sm">Replay Full Journey</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                      <RefreshCw className="w-4 h-4" />
                      <span className="text-sm">Re-License Campaign</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
                      <Download className="w-4 h-4" />
                      <span className="text-sm">Export Archive</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-bold text-gray-900 mb-4">Why LOOP™ Memory Matters</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Permanent Attribution</p>
                <p className="text-xs text-gray-600">Cultural validation never lost, even if campaign re-licensed years later</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Transparency Record</p>
                <p className="text-xs text-gray-600">Proof of proper validation process for regulatory/legal purposes</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Educational Resource</p>
                <p className="text-xs text-gray-600">Case studies for future brands learning how to respect culture</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Ongoing Royalties</p>
                <p className="text-xs text-gray-600">Cultural partners earn from re-licensing with attribution intact</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-bold text-gray-900 mb-4">Future Use Cases</h3>
          <div className="space-y-3 text-sm">
            <div className="bg-blue-50 rounded-lg p-3">
              <p className="font-medium text-blue-900 mb-1">📺 Replay & Learn</p>
              <p className="text-xs text-blue-700">
                View step-by-step how successful campaigns navigated cultural validation
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <p className="font-medium text-green-900 mb-1">🔄 Re-Publish</p>
              <p className="text-xs text-green-700">
                Campaign can be reused in new markets with original attribution preserved
              </p>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <p className="font-medium text-purple-900 mb-1">📜 License History</p>
              <p className="text-xs text-purple-700">
                Track all instances where campaign was licensed or cloned over time
              </p>
            </div>
            <div className="bg-orange-50 rounded-lg p-3">
              <p className="font-medium text-orange-900 mb-1">🏛️ Cultural Archive</p>
              <p className="text-xs text-orange-700">
                Becomes permanent record of how brands collaborated with culture ethically
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
        <h3 className="font-bold text-lg mb-4">LOOP™ Memory Technical Architecture</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🗄️ Storage</p>
            <p className="text-gray-300 text-xs">
              Immutable blockchain records + decentralized file storage (IPFS) for POV media
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🔗 Attribution Chain</p>
            <p className="text-gray-300 text-xs">
              Smart contracts link original validation to all future uses and licenses
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">💰 Royalty Tracking</p>
            <p className="text-gray-300 text-xs">
              Every re-license automatically routes royalties to original cultural partners
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
