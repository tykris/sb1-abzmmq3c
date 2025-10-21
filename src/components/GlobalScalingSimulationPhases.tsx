import { Globe, Users, TrendingUp, Award, DollarSign, CheckCircle, MapPin, Languages, Eye, Database, Coins } from 'lucide-react';

export function Phase4Content() {
  return (
    <div className="bg-white border border-green-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-2 mb-3">
        <Globe className="w-5 h-5 text-blue-600" />
        <h4 className="font-semibold text-gray-900">Phase 4: Global Visibility - Paris/NYC</h4>
      </div>

      <div className="space-y-2">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm font-semibold text-blue-900 mb-2">Taste AI™ Detects Global Resonance</p>
          <p className="text-xs text-blue-700 mb-3">
            System identifies POV gaining traction outside West Africa through diaspora communities and taste signals.
          </p>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white rounded p-2 text-center">
              <p className="text-xs text-gray-600">Paris Reviews</p>
              <p className="text-lg font-bold text-blue-900">2.4K</p>
            </div>
            <div className="bg-white rounded p-2 text-center">
              <p className="text-xs text-gray-600">NYC Reviews</p>
              <p className="text-lg font-bold text-blue-900">3.8K</p>
            </div>
            <div className="bg-white rounded p-2 text-center">
              <p className="text-xs text-gray-600">Diaspora Clones</p>
              <p className="text-lg font-bold text-green-600">847</p>
            </div>
          </div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
          <p className="text-sm font-semibold text-purple-900 mb-2">POV Elevated to Global TrendMap</p>
          <p className="text-xs text-purple-700 mb-2">
            Category: "Streetwear" - Now visible to global audience with full context
          </p>
          <div className="bg-white rounded p-2">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <p className="text-xs font-medium text-gray-900">Promotion Path:</p>
            </div>
            <div className="text-xs text-gray-700 space-y-0.5">
              <p>Lagos (Local) → West Africa (Regional) → Global (Streetwear)</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 border border-green-300 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Eye className="w-5 h-5 text-green-600" />
            <p className="text-sm font-semibold text-green-900">Viewer Experience in Paris</p>
          </div>

          <div className="bg-white border-2 border-green-400 rounded-lg p-3 mb-3">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-medium text-gray-900">POV appears with contextual overlay:</p>
              <Languages className="w-4 h-4 text-blue-600" />
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded p-2 mb-2">
              <p className="text-xs text-blue-900 italic">
                "Lagos Streetwear Festival POV — inspired by Afrobeat + Nigerian tailoring."
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Languages className="w-4 h-4 text-purple-600" />
              <p className="text-xs text-gray-700">
                Caption auto-translated into French
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-0.5">
              <CheckCircle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-green-900">Global audience understands context</p>
              <p className="text-xs text-green-700">
                ✅ Not just visuals — viewers learn cultural origin, inspiration, and attribution
              </p>
            </div>
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
          <p className="text-sm font-semibold text-orange-900 mb-2">Diaspora Community Engagement</p>
          <p className="text-xs text-orange-700 mb-2">
            Nigerian diaspora in Paris, London, NYC actively clone and remix Maya's POV:
          </p>
          <div className="space-y-1">
            <p className="text-xs text-gray-700">• Paris: 247 clones from Nigerian-French creators</p>
            <p className="text-xs text-gray-700">• London: 312 clones with UK-Nigerian fusion</p>
            <p className="text-xs text-gray-700">• NYC: 288 clones blending with Harlem street culture</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Phase5Content() {
  return (
    <div className="bg-white border border-green-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-2 mb-3">
        <Award className="w-5 h-5 text-red-600" />
        <h4 className="font-semibold text-gray-900">Phase 5: Brand Integration - Nike</h4>
      </div>

      <div className="space-y-2">
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-sm font-semibold text-red-900 mb-2">Nike Discovers POV in Brand Portal</p>
          <p className="text-xs text-red-700 mb-3">
            Nike's team spots Maya's trending POV via FinePOSEY Brand Portal. Proposes collaboration.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-white rounded p-2">
              <p className="text-xs text-gray-600">Proposal</p>
              <p className="text-sm font-bold text-red-900">POV Collab</p>
              <p className="text-xs text-gray-600">Maya + Kwame</p>
            </div>
            <div className="bg-white rounded p-2">
              <p className="text-xs text-gray-600">Markets</p>
              <p className="text-sm font-bold text-red-900">Global</p>
              <p className="text-xs text-gray-600">Lagos + Accra focus</p>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4">
          <p className="text-sm font-semibold text-yellow-900 mb-3">⚠️ Brand Quality Control Layer Activated</p>

          <div className="space-y-2">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 mt-0.5">
                1
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">AI Scan Detects Global Campaign</p>
                <div className="mt-1 bg-white rounded p-2">
                  <p className="text-xs text-red-800 italic">
                    "Global campaign detected — must add local versions per region."
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 mt-0.5">
                2
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Nike Required to Co-Create</p>
                <p className="text-xs text-gray-600 mb-2">
                  System enforces collaboration with Maya (Lagos) + Kwame (Accra) for authenticity:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2">
                    <p className="text-xs text-gray-600">Lagos Lead</p>
                    <p className="text-xs font-bold text-gray-900">Maya</p>
                  </div>
                  <div className="bg-white rounded p-2">
                    <p className="text-xs text-gray-600">Accra Partner</p>
                    <p className="text-xs font-bold text-gray-900">Kwame</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 mt-0.5">
                3
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Clique+ Validators Review Campaign</p>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <div className="bg-white rounded p-2">
                    <p className="text-xs text-gray-600">Lagos Clique+</p>
                    <p className="text-sm font-bold text-green-600">92% Approve</p>
                  </div>
                  <div className="bg-white rounded p-2">
                    <p className="text-xs text-gray-600">Accra Clique+</p>
                    <p className="text-sm font-bold text-green-600">89% Approve</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 mt-0.5">
                4
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Ambassadors Approve After Edits</p>
                <p className="text-xs text-gray-600 mb-2">
                  Nike adds required elements:
                </p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <p className="text-xs text-gray-700">Local credit for Maya + Kwame</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <p className="text-xs text-gray-700">Royalties structure added to smart contract</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <p className="text-xs text-gray-700">Cultural context overlay mandatory in all markets</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-0.5">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-green-900">Nike Earns "Culturally Endorsed" Badge</p>
            <p className="text-xs text-green-700">
              ✅ Brand avoids exploitation. Campaign approved with authentic collaboration model.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Phase6Content() {
  return (
    <div className="bg-white border border-green-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-2 mb-3">
        <DollarSign className="w-5 h-5 text-green-600" />
        <h4 className="font-semibold text-gray-900">Phase 6: Monetization & Royalty Routing</h4>
      </div>

      <div className="space-y-2">
        <div className="bg-green-50 border border-green-300 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-sm font-semibold text-green-900">Campaign Launches Globally</p>
          </div>
          <p className="text-xs text-green-700 mb-3">
            Nike x Maya x Kwame streetwear POV campaign goes live across all markets.
          </p>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white rounded p-2 text-center">
              <p className="text-xs text-gray-600">Global Views</p>
              <p className="text-lg font-bold text-blue-900">12.4M</p>
            </div>
            <div className="bg-white rounded p-2 text-center">
              <p className="text-xs text-gray-600">Total Clones</p>
              <p className="text-lg font-bold text-blue-900">187K</p>
            </div>
            <div className="bg-white rounded p-2 text-center">
              <p className="text-xs text-gray-600">Campaign Revenue</p>
              <p className="text-lg font-bold text-green-600">$2.4M</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm font-semibold text-blue-900 mb-2">POV Tags Dual-Product Attribution</p>
          <p className="text-xs text-blue-700 mb-2">
            Every clone includes tagged products from both Nike and Maya's local artisans:
          </p>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-white rounded p-2">
              <p className="text-xs text-gray-600 mb-1">Nike Sneakers</p>
              <div className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-green-600" />
                <p className="text-xs font-medium text-gray-900">Tagged & Shoppable</p>
              </div>
            </div>
            <div className="bg-white rounded p-2">
              <p className="text-xs text-gray-600 mb-1">Orange Theory Jacket</p>
              <div className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-green-600" />
                <p className="text-xs font-medium text-gray-900">Tagged & Shoppable</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-purple-50 border border-purple-300 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Coins className="w-5 h-5 text-purple-600" />
            <p className="text-sm font-semibold text-purple-900">Clone Commerce™ Revenue Distribution</p>
          </div>

          <div className="space-y-2">
            <div className="bg-white border-2 border-orange-300 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-orange-600" />
                  <p className="text-xs font-semibold text-gray-900">Maya (Origin POV)</p>
                </div>
                <p className="text-lg font-bold text-orange-900">30%</p>
              </div>
              <p className="text-xs text-gray-600 mb-1">$720K total</p>
              <div className="text-xs text-orange-700 space-y-0.5">
                <p>• Royalties on artisan jacket tags</p>
                <p>• Campaign revenue from origin POV</p>
                <p>• Ongoing royalties from re-clones</p>
              </div>
            </div>

            <div className="bg-white border-2 border-blue-300 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-600" />
                  <p className="text-xs font-semibold text-gray-900">Kwame (Regional Remix)</p>
                </div>
                <p className="text-lg font-bold text-blue-900">15%</p>
              </div>
              <p className="text-xs text-gray-600 mb-1">$360K total</p>
              <div className="text-xs text-blue-700 space-y-0.5">
                <p>• Revenue from Accra POV clones</p>
                <p>• Co-creator compensation from Nike</p>
              </div>
            </div>

            <div className="bg-white border-2 border-green-300 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-green-600" />
                  <p className="text-xs font-semibold text-gray-900">Clique+ Validators (Lagos/Accra)</p>
                </div>
                <p className="text-lg font-bold text-green-900">10%</p>
              </div>
              <p className="text-xs text-gray-600 mb-1">$240K total</p>
              <div className="text-xs text-green-700 space-y-0.5">
                <p>• Culture Tokens™ distributed</p>
                <p>• 127 validators shared in validation work</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-gray-50 rounded p-2">
                <p className="text-xs text-gray-600">Nike</p>
                <p className="text-lg font-bold text-gray-900">40%</p>
                <p className="text-xs text-gray-600">$960K</p>
              </div>
              <div className="bg-gray-50 rounded p-2">
                <p className="text-xs text-gray-600">Platform</p>
                <p className="text-lg font-bold text-gray-900">5%</p>
                <p className="text-xs text-gray-600">$120K</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-0.5">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-green-900">Fair Compensation for All Stakeholders</p>
            <p className="text-xs text-green-700">
              ✅ Local creators, regional partners, community validators, brand, and platform all compensated fairly through smart contract routing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Phase7Content() {
  return (
    <div className="bg-white border border-green-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-2 mb-3">
        <Database className="w-5 h-5 text-purple-600" />
        <h4 className="font-semibold text-gray-900">Phase 7: LOOP™ Memory Preservation</h4>
      </div>

      <div className="space-y-2">
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
          <p className="text-sm font-semibold text-purple-900 mb-2">Permanent Archive Created</p>
          <div className="bg-white rounded p-3 mb-2">
            <p className="text-xs font-medium text-gray-900 mb-1">Archive ID: LOOP-2025-247</p>
            <p className="text-xs text-gray-600">Campaign: Nike x Maya x Kwame - Nigerian Streetwear Global</p>
          </div>
          <p className="text-xs text-purple-700">
            Original Lagos POV stored with cultural lineage + attribution metadata. Immutable and permanent.
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-300 rounded-lg p-4">
          <p className="text-sm font-semibold text-blue-900 mb-3">LOOP™ Memory Graph: Cultural Lineage</p>

          <div className="space-y-3">
            <div className="bg-white border-2 border-orange-400 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Maya's Lagos POV (Origin)</p>
                  <p className="text-xs text-gray-600">June 15, 2025 • Lagos, Nigeria</p>
                </div>
              </div>
              <div className="bg-orange-50 rounded p-2 text-xs text-gray-700">
                <p>• Wardrobe: Orange Theory jacket + local artisan brands</p>
                <p>• Context: Afrobeat movement + Nigerian tailoring traditions</p>
                <p>• Validation: 88% authentic by Lagos Clique+</p>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="text-blue-600">↓</div>
            </div>

            <div className="bg-white border-2 border-green-400 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">2</div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Kwame's Accra POV (Regional Remix)</p>
                  <p className="text-xs text-gray-600">June 17, 2025 • Accra, Ghana</p>
                </div>
              </div>
              <div className="bg-green-50 rounded p-2 text-xs text-gray-700">
                <p>• Adaptation: Added Kente cloth accessories + Accra brands</p>
                <p>• Credits: Maya as original inspiration</p>
                <p>• Validation: 89% authentic by Accra Clique+</p>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="text-blue-600">↓</div>
            </div>

            <div className="bg-white border-2 border-red-400 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">3</div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Nike Global Campaign</p>
                  <p className="text-xs text-gray-600">June 25, 2025 • Global markets</p>
                </div>
              </div>
              <div className="bg-red-50 rounded p-2 text-xs text-gray-700">
                <p>• Co-creators: Maya (Lagos) + Kwame (Accra)</p>
                <p>• Attribution: Full cultural context preserved globally</p>
                <p>• Revenue: $2.4M distributed via smart contract</p>
              </div>
            </div>
          </div>

          <div className="mt-3 bg-blue-100 border border-blue-300 rounded p-2">
            <p className="text-xs text-blue-900 font-medium">
              ✅ Complete lineage graph stored: Every node preserves origin attribution + cultural metadata
            </p>
          </div>
        </div>

        <div className="bg-green-50 border border-green-300 rounded-lg p-4">
          <p className="text-sm font-semibold text-green-900 mb-3">📅 One Year Later: Vogue Licensing (June 2026)</p>

          <div className="space-y-2">
            <div className="bg-white rounded p-3">
              <p className="text-xs font-medium text-gray-900 mb-2">
                Vogue licenses "Streetwear Evolution POV Chain" for documentary feature
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-blue-50 rounded p-2">
                  <p className="text-xs text-gray-600">License Fee</p>
                  <p className="text-sm font-bold text-blue-900">$380K</p>
                </div>
                <div className="bg-green-50 rounded p-2">
                  <p className="text-xs text-gray-600">Smart Contract</p>
                  <p className="text-sm font-bold text-green-900">Auto-routed</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-900 mb-2">Automatic Royalty Distribution:</p>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-700">Maya (Origin Creator)</span>
                  <span className="text-xs font-bold text-green-900">$152K (40%)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-700">Kwame (Regional Partner)</span>
                  <span className="text-xs font-bold text-green-900">$76K (20%)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-700">Local Collaborators</span>
                  <span className="text-xs font-bold text-green-900">$38K (10%)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-700">Nike (Brand Partner)</span>
                  <span className="text-xs font-bold text-gray-900">$95K (25%)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-700">Platform</span>
                  <span className="text-xs font-bold text-gray-900">$19K (5%)</span>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2 bg-white rounded p-2">
              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-green-800">
                Revenue flows automatically to all stakeholders. No manual negotiation needed — LOOP™ memory enforces original terms forever.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-0.5">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-green-900">Cultural Authenticity Maintained After Scaling</p>
            <p className="text-xs text-green-700">
              ✅ From Lagos origin to global licensing. Every stakeholder compensated fairly, cultural lineage preserved permanently.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
