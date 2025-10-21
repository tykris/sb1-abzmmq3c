import React, { useState } from 'react';
import { Coins, TrendingUp, ArrowLeftRight, Wallet, DollarSign, Lock, Zap, Clock } from 'lucide-react';

export default function TasteTokenExchange() {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell' | 'swap'>('buy');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-amber-900 to-slate-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-full mb-6">
            <Coins className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
            Taste Token Exchange
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Trade, swap, and manage your cultural currency across the FinePOSEY ecosystem
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
            <Wallet className="w-8 h-8 text-green-400 mb-3" />
            <div className="text-sm text-gray-400">Your Balance</div>
            <div className="text-3xl font-bold mb-2">12,450</div>
            <div className="text-sm text-green-400">+320 this week</div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
            <TrendingUp className="w-8 h-8 text-blue-400 mb-3" />
            <div className="text-sm text-gray-400">Token Value</div>
            <div className="text-3xl font-bold mb-2">$0.42</div>
            <div className="text-sm text-blue-400">+12.3% today</div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
            <DollarSign className="w-8 h-8 text-purple-400 mb-3" />
            <div className="text-sm text-gray-400">Portfolio Value</div>
            <div className="text-3xl font-bold mb-2">$5,229</div>
            <div className="text-sm text-purple-400">+$147 today</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-600/20 to-yellow-600/20 backdrop-blur-xl rounded-3xl p-12 border border-amber-500/30 text-center mb-12">
          <Lock className="w-16 h-16 text-amber-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Exchange Coming Soon</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            The Taste Token Exchange is being built to enable seamless trading, swapping,
            and liquidity provision for cultural tokens. Advanced DeFi features will allow
            you to maximize the value of your earned tokens.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="bg-white/10 rounded-xl px-6 py-3 border border-white/20">
              <div className="text-sm text-gray-400">Launch Date</div>
              <div className="text-lg font-bold">Q3 2026</div>
            </div>
            <div className="bg-white/10 rounded-xl px-6 py-3 border border-white/20">
              <div className="text-sm text-gray-400">Trading Pairs</div>
              <div className="text-lg font-bold">TASTE/USD</div>
            </div>
            <div className="bg-white/10 rounded-xl px-6 py-3 border border-white/20">
              <div className="text-sm text-gray-400">Liquidity Pools</div>
              <div className="text-lg font-bold">4 Pairs</div>
            </div>
          </div>

          <div className="flex justify-center gap-3">
            <button
              onClick={() => setActiveTab('buy')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === 'buy'
                  ? 'bg-amber-500 text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              Buy Tokens
            </button>
            <button
              onClick={() => setActiveTab('sell')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === 'sell'
                  ? 'bg-amber-500 text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              Sell Tokens
            </button>
            <button
              onClick={() => setActiveTab('swap')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === 'swap'
                  ? 'bg-amber-500 text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              Swap Tokens
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-amber-500/50 transition-all">
            <ArrowLeftRight className="w-8 h-8 text-blue-400 mb-4" />
            <h4 className="font-bold text-lg mb-2">Instant Swaps</h4>
            <p className="text-sm text-gray-400">
              Trade tokens instantly with automated market making and minimal slippage.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-amber-500/50 transition-all">
            <Zap className="w-8 h-8 text-yellow-400 mb-4" />
            <h4 className="font-bold text-lg mb-2">Liquidity Mining</h4>
            <p className="text-sm text-gray-400">
              Provide liquidity and earn rewards from trading fees across all pairs.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-amber-500/50 transition-all">
            <Clock className="w-8 h-8 text-green-400 mb-4" />
            <h4 className="font-bold text-lg mb-2">Staking Rewards</h4>
            <p className="text-sm text-gray-400">
              Stake tokens to earn passive income and governance voting rights.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-amber-500/50 transition-all">
            <DollarSign className="w-8 h-8 text-purple-400 mb-4" />
            <h4 className="font-bold text-lg mb-2">Fiat On/Off Ramp</h4>
            <p className="text-sm text-gray-400">
              Convert tokens directly to USD, EUR, or your local currency seamlessly.
            </p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold mb-6">How Taste Tokens Work</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h4 className="font-bold mb-2">Earn Through Creation</h4>
              <p className="text-sm text-gray-400">
                Earn tokens by creating POVs, validating content, and building your TasteRank.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h4 className="font-bold mb-2">Trade & Exchange</h4>
              <p className="text-sm text-gray-400">
                Use the exchange to convert tokens to cash or trade for other crypto assets.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h4 className="font-bold mb-2">Spend in Ecosystem</h4>
              <p className="text-sm text-gray-400">
                Use tokens for premium features, brand collaborations, and exclusive access.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
