import { Heart, MessageCircle, Share2, ShoppingBag, CheckCircle, Award, Users, ThumbsUp, AlertTriangle } from 'lucide-react';

export default function PostPublishViewerExperience() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="flex items-center gap-3 p-4 border-b border-gray-200">
          <div className="w-10 h-10 bg-gradient-to-br from-gray-700 to-black rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">D</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-semibold text-gray-900">@Dior</p>
              <div className="bg-green-500 px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-white" />
                <span className="text-white text-xs font-medium">Culturally Endorsed</span>
              </div>
            </div>
            <p className="text-sm text-gray-600">Lagos, Nigeria • 2 hours ago</p>
          </div>
        </div>

        <div className="aspect-[9/16] bg-gradient-to-br from-amber-100 to-orange-200 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-gray-700 font-medium">POV: Lagos Street Elegance</p>
          </div>

          <div className="absolute top-4 right-4 flex flex-col gap-3">
            <button className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
              <Heart className="w-6 h-6 text-gray-700" />
            </button>
            <button className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
              <MessageCircle className="w-6 h-6 text-gray-700" />
            </button>
            <button className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
              <Share2 className="w-6 h-6 text-gray-700" />
            </button>
            <button className="w-12 h-12 bg-black rounded-full flex items-center justify-center shadow-lg">
              <ShoppingBag className="w-6 h-6 text-white" />
            </button>
          </div>

          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-5 h-5 text-yellow-400" />
              <span className="text-white text-sm font-medium">Culturally Endorsed Badge</span>
            </div>
            <p className="text-white text-sm mb-3">
              POV: Lagos Street Elegance - Dior tailoring meets Nigerian heritage during Fashion Week
            </p>

            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 border border-white/30">
              <p className="text-white text-xs font-medium mb-1">Attribution Visible in Caption:</p>
              <p className="text-white text-xs opacity-90">
                In collaboration with Folake Coker, Nike Davies-Okundaye, and Deola Sagoe.
                Inspired by traditional Aso Oke and Ankara heritage, celebrating Lagos street culture.
              </p>
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-gray-600 hover:text-red-500">
                <Heart className="w-5 h-5" />
                <span className="text-sm font-medium">187K</span>
              </button>
              <button className="flex items-center gap-1 text-gray-600 hover:text-blue-500">
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm font-medium">3.2K</span>
              </button>
              <button className="flex items-center gap-1 text-gray-600 hover:text-green-500">
                <Share2 className="w-5 h-5" />
                <span className="text-sm font-medium">12K</span>
              </button>
            </div>
            <button className="px-4 py-2 bg-black text-white rounded-lg font-semibold text-sm hover:bg-gray-800 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Clone This Look
            </button>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <p className="font-semibold text-blue-900">Clone Buttons Live on Tagged Outfits</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-2 bg-white border border-blue-300 rounded-lg text-sm font-medium text-blue-900 hover:bg-blue-100">
                Aso Oke Blazer - $580
              </button>
              <button className="px-3 py-2 bg-white border border-blue-300 rounded-lg text-sm font-medium text-blue-900 hover:bg-blue-100">
                Ankara Dress - $420
              </button>
              <button className="px-3 py-2 bg-white border border-blue-300 rounded-lg text-sm font-medium text-blue-900 hover:bg-blue-100">
                Street Set - $350
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-gray-900">Peer Review Thread</p>
              <span className="text-sm text-gray-600">124 reviews</span>
            </div>

            <div className="space-y-3">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <ThumbsUp className="w-4 h-4 text-green-600" />
                  <p className="font-medium text-green-900">Authentic Representation</p>
                  <span className="text-xs text-green-700 ml-auto">92% positive</span>
                </div>
                <p className="text-sm text-green-800">
                  "Finally! A luxury brand that actually respects our culture and credits local designers."
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">A</span>
                  </div>
                  <span className="text-xs text-gray-600">@AdetoyinOjo • Lagos Fashion Curator</span>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <MessageCircle className="w-4 h-4 text-gray-600" />
                  <p className="font-medium text-gray-900">Community Discussion</p>
                </div>
                <p className="text-sm text-gray-700">
                  "Love how they showed the collaboration process. The artisans got proper spotlight!"
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">C</span>
                  </div>
                  <span className="text-xs text-gray-600">@ChiChi_Lagos • 45 mins ago</span>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-600" />
                  <p className="font-medium text-yellow-900">Constructive Feedback</p>
                </div>
                <p className="text-sm text-yellow-800">
                  "Would be great to see more of the street market context in the actual video."
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-6 h-6 bg-yellow-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">O</span>
                  </div>
                  <span className="text-xs text-gray-600">@OluchiNwachukwu • 1 hour ago</span>
                </div>
              </div>
            </div>

            <button className="w-full py-2 text-sm font-medium text-gray-600 hover:text-gray-900">
              View all 124 reviews
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle className="w-6 h-6 text-green-600" />
          <h3 className="font-bold text-green-900">End User Experience Benefits</h3>
        </div>
        <ul className="space-y-2 text-sm text-green-800">
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span><strong>Transparent Attribution:</strong> Users see exactly who created and contributed</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span><strong>Cultural Endorsement Badge:</strong> Instantly identifies respectful vs exploitative content</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span><strong>One-Click Shopping:</strong> Clone buttons enable immediate purchase</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span><strong>Peer Reviews:</strong> Community validates authenticity in real-time</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
