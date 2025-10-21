import { Upload, Cpu, CreditCard as Edit, Users, Award, Shield, CheckCircle, X, Database, DollarSign, ArrowDown, ArrowRight } from 'lucide-react';

export default function CompleteFlowDiagram() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <ArrowDown className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Complete Brand Quality Control Flow</h2>
            <p className="text-sm text-gray-600">End-to-end validation pathway with severity-based branching</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6 mb-6">
          <h3 className="font-bold text-lg mb-3">Key Design Principle</h3>
          <p className="text-gray-200 text-sm">
            <strong>Brands cannot bypass culture</strong> → Every POV must pass through AI + community + expert validation layers proportional to its cultural stake
          </p>
        </div>

        <div className="space-y-4">
          {/* Step 1: Brand Upload */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <Upload className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-blue-900">Step 1: Brand Upload POV</p>
                <p className="text-sm text-blue-700">Brand uploads video, caption, tags, collaborators</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 2: AI Scan */}
          <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-purple-900">Step 2: AI Authenticity Scan</p>
                <p className="text-sm text-purple-700">Detects cultural signals & assigns severity</p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 mt-4">
              <div className="bg-green-100 border border-green-300 rounded p-2 text-center">
                <p className="text-xs font-semibold text-green-900">✅ No Flag</p>
                <ArrowDown className="w-4 h-4 text-green-600 mx-auto mt-1" />
                <p className="text-xs text-green-700 mt-1">Auto-pass to Publish</p>
              </div>
              <div className="bg-yellow-100 border border-yellow-300 rounded p-2 text-center">
                <p className="text-xs font-semibold text-yellow-900">⚠️ Low/Medium</p>
                <ArrowDown className="w-4 h-4 text-yellow-600 mx-auto mt-1" />
                <p className="text-xs text-yellow-700 mt-1">Attribution Required</p>
              </div>
              <div className="bg-orange-100 border border-orange-300 rounded p-2 text-center">
                <p className="text-xs font-semibold text-orange-900">⏳ High</p>
                <ArrowDown className="w-4 h-4 text-orange-600 mx-auto mt-1" />
                <p className="text-xs text-orange-700 mt-1">Review Required</p>
              </div>
              <div className="bg-red-100 border border-red-300 rounded p-2 text-center">
                <p className="text-xs font-semibold text-red-900">🚫 Sacred</p>
                <ArrowDown className="w-4 h-4 text-red-600 mx-auto mt-1" />
                <p className="text-xs text-red-700 mt-1">Council/Block</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 3: Attribution */}
          <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <Edit className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-orange-900">Step 3: Attribution Prompt</p>
                <p className="text-sm text-orange-700">Auto-suggested credits, tradition tagging</p>
              </div>
            </div>
            <p className="text-xs text-orange-600 mt-2">
              (Skipped if "No Flag" - goes straight to publish)
            </p>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 4: Clique+ Test */}
          <div className="bg-indigo-50 border-2 border-indigo-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-indigo-900">Step 4: Clique+ Community Test</p>
                <p className="text-sm text-indigo-700">Local validators review (2-24 hours)</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="bg-green-100 border border-green-300 rounded p-2 text-center">
                <CheckCircle className="w-5 h-5 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-green-900">✅ Authentic</p>
                <ArrowDown className="w-4 h-4 text-green-600 mx-auto mt-1" />
                <p className="text-xs text-green-700 mt-1">Move to Publish</p>
              </div>
              <div className="bg-yellow-100 border border-yellow-300 rounded p-2 text-center">
                <Edit className="w-5 h-5 text-yellow-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-yellow-900">⚠️ Needs Context</p>
                <ArrowRight className="w-4 h-4 text-yellow-600 mx-auto mt-1" />
                <p className="text-xs text-yellow-700 mt-1">Ambassador Review</p>
              </div>
              <div className="bg-red-100 border border-red-300 rounded p-2 text-center">
                <X className="w-5 h-5 text-red-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-red-900">❌ Tone-Deaf</p>
                <ArrowRight className="w-4 h-4 text-red-600 mx-auto mt-1" />
                <p className="text-xs text-red-700 mt-1">Ambassador Review</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 5: Ambassador Review */}
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-yellow-900">Step 5: Ambassador Review</p>
                <p className="text-sm text-yellow-700">Cultural expert evaluation</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="bg-green-100 border border-green-300 rounded p-2 text-center">
                <CheckCircle className="w-5 h-5 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-green-900">Approve ✅</p>
                <ArrowDown className="w-4 h-4 text-green-600 mx-auto mt-1" />
                <p className="text-xs text-green-700 mt-1">To Publish</p>
              </div>
              <div className="bg-yellow-100 border border-yellow-300 rounded p-2 text-center">
                <Edit className="w-5 h-5 text-yellow-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-yellow-900">Suggest Edits ✍️</p>
                <ArrowRight className="w-4 h-4 text-yellow-600 mx-auto mt-1" />
                <p className="text-xs text-yellow-700 mt-1">Revise & Re-submit</p>
              </div>
              <div className="bg-red-100 border border-red-300 rounded p-2 text-center">
                <X className="w-5 h-5 text-red-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-red-900">Reject ❌</p>
                <p className="text-xs text-red-700 mt-1">Block + Educational Notes</p>
              </div>
            </div>

            <div className="mt-3 bg-red-100 border border-red-300 rounded p-2">
              <p className="text-xs font-semibold text-red-900 mb-1">
                Special Escalation: Sacred/High-Risk Content
              </p>
              <p className="text-xs text-red-700">
                Ambassador can escalate to Cultural Council for sacred spaces or high-risk appropriation →
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 6: Council Review (Optional) */}
          <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-red-900">Step 6: Cultural Council Review (Sacred/High-Stakes Only)</p>
                <p className="text-sm text-red-700">Multi-ambassador panel • 24-48 hours</p>
              </div>
            </div>

            <div className="bg-white border border-red-200 rounded p-3 mb-3">
              <p className="text-xs font-semibold text-red-900 mb-2">Triggered For:</p>
              <ul className="text-xs text-red-700 space-y-1">
                <li>• Sacred religious sites (mosques, temples, churches)</li>
                <li>• Indigenous cultural practices with high sensitivity</li>
                <li>• Potential serious cultural harm or appropriation</li>
              </ul>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="bg-green-100 border border-green-300 rounded p-2 text-center">
                <p className="text-xs font-semibold text-green-900">Approve with Attribution</p>
              </div>
              <div className="bg-orange-100 border border-orange-300 rounded p-2 text-center">
                <p className="text-xs font-semibold text-orange-900">Approve with Co-Creator</p>
              </div>
              <div className="bg-red-100 border border-red-300 rounded p-2 text-center">
                <p className="text-xs font-semibold text-red-900">Reject Outright</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 7: Final Publish */}
          <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-green-900">Step 7: Final Publish Screen</p>
                <p className="text-sm text-green-700">POV preview, badges, forecast, distribution</p>
              </div>
            </div>

            <div className="bg-white border border-green-200 rounded p-3">
              <p className="text-xs font-semibold text-green-900 mb-2">Includes:</p>
              <ul className="text-xs text-green-700 space-y-1">
                <li>• POV preview player with attribution visible</li>
                <li>• Badge indicators (Community Validated, Culturally Endorsed, Council Approved)</li>
                <li>• Forecast module (reach, ROI, engagement, TasteRank™ boost)</li>
                <li>• Publish options (Now vs Schedule)</li>
              </ul>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 8: Distribution */}
          <div className="bg-teal-50 border-2 border-teal-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-teal-900">Step 8: POV Distributed</p>
                <p className="text-sm text-teal-700">Live across all channels with TasteRank™ boosts</p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 mt-3">
              <div className="bg-blue-100 rounded p-2 text-center">
                <p className="text-xs font-semibold text-blue-900">POV Feed</p>
              </div>
              <div className="bg-purple-100 rounded p-2 text-center">
                <p className="text-xs font-semibold text-purple-900">TrendMap</p>
              </div>
              <div className="bg-green-100 rounded p-2 text-center">
                <p className="text-xs font-semibold text-green-900">Clone Commerce</p>
              </div>
              <div className="bg-orange-100 rounded p-2 text-center">
                <p className="text-xs font-semibold text-orange-900">Brand Dashboard</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 9: Revenue Routing */}
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-emerald-900">Step 9: Revenue + Royalty Routing</p>
                <p className="text-sm text-emerald-700">Smart contracts split revenue automatically</p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 mt-3">
              <div className="bg-blue-100 border border-blue-200 rounded p-2">
                <p className="text-xs font-semibold text-blue-900 text-center mb-1">Brand</p>
                <p className="text-lg font-bold text-blue-900 text-center">40-60%</p>
              </div>
              <div className="bg-orange-100 border border-orange-200 rounded p-2">
                <p className="text-xs font-semibold text-orange-900 text-center mb-1">Collaborators</p>
                <p className="text-lg font-bold text-orange-900 text-center">15-35%</p>
              </div>
              <div className="bg-purple-100 border border-purple-200 rounded p-2">
                <p className="text-xs font-semibold text-purple-900 text-center mb-1">Validators</p>
                <p className="text-lg font-bold text-purple-900 text-center">10%</p>
              </div>
              <div className="bg-gray-100 border border-gray-200 rounded p-2">
                <p className="text-xs font-semibold text-gray-900 text-center mb-1">Platform</p>
                <p className="text-lg font-bold text-gray-900 text-center">15%</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 10: LOOP Memory */}
          <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
                <Database className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">Step 10: LOOP™ Memory Archive</p>
                <p className="text-sm text-gray-700">Validation journey stored permanently</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded p-3">
              <p className="text-xs font-semibold text-gray-900 mb-2">Future Use:</p>
              <ul className="text-xs text-gray-700 space-y-1">
                <li>• Replay validation journey for educational purposes</li>
                <li>• Re-license campaign with attribution intact</li>
                <li>• Ongoing royalties to cultural partners on future uses</li>
                <li>• Permanent proof of proper cultural collaboration</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
        <h3 className="font-bold text-lg mb-4">Flow Summary: Brands Cannot Bypass Culture</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">🔒 Mandatory Validation</p>
            <p className="text-gray-300 text-xs">
              Every POV scanned by AI. Cultural content requires community validation. No exceptions.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">📊 Severity-Based Routing</p>
            <p className="text-gray-300 text-xs">
              Higher cultural stakes = more validation layers. Sacred content gets Council review.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">👥 Community Power</p>
            <p className="text-gray-300 text-xs">
              Local Clique+ members determine authenticity. Ambassadors provide expert oversight.
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="font-medium mb-2">💰 Fair Compensation</p>
            <p className="text-gray-300 text-xs">
              Smart contracts ensure cultural partners get paid automatically and transparently.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
