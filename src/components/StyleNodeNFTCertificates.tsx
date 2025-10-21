import React from 'react';
import { Award, Lock, Sparkles, ExternalLink, Shield, FileText } from 'lucide-react';

export default function StyleNodeNFTCertificates() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full mb-6">
            <Award className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Style Node NFT Certificates
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Blockchain-verified ownership certificates for unique style innovations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-green-400" />
              <h3 className="text-2xl font-bold">Immutable Ownership</h3>
            </div>
            <p className="text-gray-300 mb-6">
              Every unique style combination you create is minted as an NFT certificate,
              providing permanent proof of originality and ownership on the blockchain.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>Automatic style node detection</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>Blockchain verification</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>Transferable ownership rights</span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-8 h-8 text-yellow-400" />
              <h3 className="text-2xl font-bold">Royalty Streams</h3>
            </div>
            <p className="text-gray-300 mb-6">
              Earn automatic royalties every time your style node is cloned, remixed,
              or referenced by other creators or brands globally.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span>Perpetual royalty tracking</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span>Smart contract automation</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span>Cross-platform recognition</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-xl rounded-3xl p-12 border border-purple-500/30 text-center mb-12">
          <Lock className="w-16 h-16 text-purple-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Coming Soon</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Style Node NFT Certificates are currently in development. We're building
            the infrastructure to ensure your creative innovations are protected and
            monetized on a global scale.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/10 rounded-xl px-6 py-3 border border-white/20">
              <div className="text-sm text-gray-400">Expected Launch</div>
              <div className="text-lg font-bold">Q2 2026</div>
            </div>
            <div className="bg-white/10 rounded-xl px-6 py-3 border border-white/20">
              <div className="text-sm text-gray-400">Beta Testers</div>
              <div className="text-lg font-bold">Sign Up Soon</div>
            </div>
            <div className="bg-white/10 rounded-xl px-6 py-3 border border-white/20">
              <div className="text-sm text-gray-400">Blockchain</div>
              <div className="text-lg font-bold">Polygon</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all">
            <FileText className="w-8 h-8 text-blue-400 mb-4" />
            <h4 className="font-bold text-lg mb-2">Certificate Gallery</h4>
            <p className="text-sm text-gray-400 mb-4">
              View all your minted style node certificates in one beautifully organized gallery.
            </p>
            <button className="text-sm text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-2">
              Learn more <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all">
            <Award className="w-8 h-8 text-green-400 mb-4" />
            <h4 className="font-bold text-lg mb-2">Verification System</h4>
            <p className="text-sm text-gray-400 mb-4">
              Real-time verification of style node originality before certificate minting.
            </p>
            <button className="text-sm text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-2">
              Learn more <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all">
            <Shield className="w-8 h-8 text-orange-400 mb-4" />
            <h4 className="font-bold text-lg mb-2">Legal Protection</h4>
            <p className="text-sm text-gray-400 mb-4">
              Blockchain certificates serve as legal proof in style ownership disputes.
            </p>
            <button className="text-sm text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-2">
              Learn more <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
