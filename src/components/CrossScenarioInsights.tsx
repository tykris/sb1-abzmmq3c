import { CheckCircle, AlertTriangle, TrendingUp, Shield, Zap, Award, Users, Clock } from 'lucide-react';

export default function CrossScenarioInsights() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Cross-Scenario Insights</h2>
            <p className="text-sm text-gray-600">System performance across Fashion, Food, and Travel industries</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg p-6 mb-6">
          <h3 className="text-lg font-bold mb-4">🔥 Strengths of the System</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/20 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5" />
                <p className="font-semibold">Scales Across Industries</p>
              </div>
              <p className="text-sm text-green-100">
                Fashion, food, travel all benefit from same core infrastructure. System adapts validation depth to industry needs.
              </p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5" />
                <p className="font-semibold">Dynamic Severity Levels</p>
              </div>
              <p className="text-sm text-green-100">
                Light attribution for fashion → full council review for sacred travel contexts. Risk-appropriate validation.
              </p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5" />
                <p className="font-semibold">Protects Brands & Cultures</p>
              </div>
              <p className="text-sm text-green-100">
                Prevents backlash AND ensures cultures are credited + paid. Win-win for all stakeholders.
              </p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5" />
                <p className="font-semibold">Positive Incentives</p>
              </div>
              <p className="text-sm text-green-100">
                Brands gain badges, boosts, and credibility instead of only facing blocks. Rewards good behavior.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">1</span>
              </div>
              <p className="font-semibold text-blue-900">Dior / Lagos</p>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Stakes</span>
                <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs font-medium">HIGH</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Flow Time</span>
                <span className="font-medium text-gray-900">48 hours</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Layers</span>
                <span className="font-medium text-gray-900">AI + Clique + Ambassador</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Result</span>
                <span className="text-green-600 font-medium">✅ Approved</span>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">2</span>
              </div>
              <p className="font-semibold text-red-900">McDonald's / Tokyo</p>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Stakes</span>
                <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">MEDIUM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Flow Time</span>
                <span className="font-medium text-gray-900">24 hours</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Layers</span>
                <span className="font-medium text-gray-900">AI + Clique + Ambassador</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Result</span>
                <span className="text-green-600 font-medium">✅ Approved (revised)</span>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">3</span>
              </div>
              <p className="font-semibold text-purple-900">Airbnb / Morocco</p>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Stakes</span>
                <span className="px-2 py-0.5 bg-red-200 text-red-800 rounded-full text-xs font-bold">VERY HIGH</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Flow Time</span>
                <span className="font-medium text-gray-900">72 hours</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Layers</span>
                <span className="font-medium text-gray-900">AI + Clique + Ambassador + Council</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Result</span>
                <span className="text-green-600 font-medium">✅ Approved</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-bold text-yellow-900 mb-4">⚠️ Key Design Challenges</h3>
          <div className="space-y-4">
            <div className="bg-white border border-yellow-300 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Clock className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-yellow-900 mb-2">Speed vs Depth</p>
                  <p className="text-sm text-yellow-800 mb-3">
                    Luxury fashion can wait 48-72 hrs for validation; fast-food campaigns may need instant clearance.
                  </p>
                  <div className="bg-green-50 border border-green-300 rounded-lg p-3">
                    <p className="text-sm font-medium text-green-900 mb-1">✅ Solution: Fast-Track Tier</p>
                    <p className="text-xs text-green-800">
                      AI + Clique+ only for time-sensitive brands. Skips ambassador review for lower-stakes campaigns.
                      Can approve in 6-12 hours for brands with high trust scores.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-yellow-300 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Users className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-yellow-900 mb-2">Ambassador Availability</p>
                  <p className="text-sm text-yellow-800 mb-3">
                    Need global ambassador network with proper incentives. Cultural experts must be compensated fairly.
                  </p>
                  <div className="bg-green-50 border border-green-300 rounded-lg p-3">
                    <p className="text-sm font-medium text-green-900 mb-1">✅ Solution: Culture Tokens™</p>
                    <p className="text-xs text-green-800">
                      Ambassadors earn Culture Tokens for reviews. Tokens unlock platform benefits, revenue sharing,
                      and governance rights. Creates sustainable incentive structure.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-yellow-300 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Award className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-yellow-900 mb-2">Consumer Transparency</p>
                  <p className="text-sm text-yellow-800 mb-3">
                    Badges and attribution must be visible but elegant (not intrusive). Users need to understand value.
                  </p>
                  <div className="bg-green-50 border border-green-300 rounded-lg p-3">
                    <p className="text-sm font-medium text-green-900 mb-1">✅ Solution: Integrated Badges</p>
                    <p className="text-xs text-green-800">
                      Badges appear in POV metadata, expandable for details. Attribution visible in captions.
                      Tap badge to see full validation flow and community reviews.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">✅ Final Result: FinePOSEY as Cultural Brand Filter</h3>
          <p className="text-gray-300 mb-4">
            If a brand wants to enter culture, they must do it with respect, validation, and collaboration.
            This builds a trust moat that Meta, TikTok, or Shopify can't replicate.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-6 h-6 text-blue-400" />
                <p className="font-semibold">Protection Layer</p>
              </div>
              <ul className="space-y-1 text-sm text-gray-300">
                <li>• Blocks cultural appropriation</li>
                <li>• Catches sacred site violations</li>
                <li>• Prevents exploitation</li>
                <li>• Protects brand reputation</li>
              </ul>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-6 h-6 text-green-400" />
                <p className="font-semibold">Collaboration Layer</p>
              </div>
              <ul className="space-y-1 text-sm text-gray-300">
                <li>• Community co-creates content</li>
                <li>• Local voices amplified</li>
                <li>• Fair revenue sharing</li>
                <li>• Cultural education</li>
              </ul>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-6 h-6 text-yellow-400" />
                <p className="font-semibold">Incentive Layer</p>
              </div>
              <ul className="space-y-1 text-sm text-gray-300">
                <li>• Badges increase visibility</li>
                <li>• Algorithm boosts</li>
                <li>• Trust score rewards</li>
                <li>• Competitive advantage</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">Comparison Table: With vs Without System</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/20">
                <th className="text-left py-3 px-2">Scenario</th>
                <th className="text-left py-3 px-2">Without System</th>
                <th className="text-left py-3 px-2">With System</th>
                <th className="text-center py-3 px-2">Impact</th>
              </tr>
            </thead>
            <tbody className="text-blue-100">
              <tr className="border-b border-white/10">
                <td className="py-3 px-2 font-medium">Dior Lagos</td>
                <td className="py-3 px-2">
                  <span className="text-red-300">Sacred textile backlash → Campaign pulled</span>
                </td>
                <td className="py-3 px-2">
                  <span className="text-green-300">1.2M clone sales, cultural credibility</span>
                </td>
                <td className="py-3 px-2 text-center">
                  <span className="px-2 py-1 bg-green-500 rounded-full text-white text-xs">+$1.2M</span>
                </td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-3 px-2 font-medium">McDonald's Tokyo</td>
                <td className="py-3 px-2">
                  <span className="text-red-300">Tea ceremony outrage → Boycott organized</span>
                </td>
                <td className="py-3 px-2">
                  <span className="text-green-300">1.2M burgers sold, 94% positive sentiment</span>
                </td>
                <td className="py-3 px-2 text-center">
                  <span className="px-2 py-1 bg-green-500 rounded-full text-white text-xs">+$3.2M</span>
                </td>
              </tr>
              <tr>
                <td className="py-3 px-2 font-medium">Airbnb Morocco</td>
                <td className="py-3 px-2">
                  <span className="text-red-300">Mosque filming → Government investigation</span>
                </td>
                <td className="py-3 px-2">
                  <span className="text-green-300">3,847 bookings, local families $124K</span>
                </td>
                <td className="py-3 px-2 text-center">
                  <span className="px-2 py-1 bg-green-500 rounded-full text-white text-xs">+$680K</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h4 className="font-bold text-gray-900 mb-4">System Success Metrics</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm text-gray-700">Campaigns Approved</span>
              <span className="text-lg font-bold text-green-600">85%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-sm text-gray-700">Avg. Trust Score Increase</span>
              <span className="text-lg font-bold text-blue-600">+23</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <span className="text-sm text-gray-700">Local Creator Earnings</span>
              <span className="text-lg font-bold text-purple-600">$444K</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
              <span className="text-sm text-gray-700">Backlash Incidents Prevented</span>
              <span className="text-lg font-bold text-orange-600">100%</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h4 className="font-bold text-gray-900 mb-4">Competitive Advantage</h4>
          <div className="space-y-3">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
              <p className="text-sm font-medium text-gray-900 mb-1">vs Meta/Instagram</p>
              <p className="text-xs text-gray-600">No cultural validation layer. Brands post freely, risk backlash.</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
              <p className="text-sm font-medium text-gray-900 mb-1">vs TikTok</p>
              <p className="text-xs text-gray-600">Speed-focused. Cultural sensitivity secondary to virality.</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
              <p className="text-sm font-medium text-gray-900 mb-1">vs Shopify</p>
              <p className="text-xs text-gray-600">Commerce-first. No content validation or cultural context.</p>
            </div>
            <div className="bg-green-50 border border-green-300 rounded-lg p-3">
              <p className="text-sm font-medium text-green-900 mb-1">✅ FinePOSEY Advantage</p>
              <p className="text-xs text-green-800">Only platform with cultural validation moat. Brands MUST use us to enter culture safely.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
