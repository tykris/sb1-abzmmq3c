import React, { useState } from 'react';
import { Wallet, CreditCard, ArrowDownLeft, ArrowUpRight, History, Plus, DollarSign, ChevronRight, X, Shield, Clock } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface Props {
  onClose: () => void;
}

const DigitalWallet: React.FC<Props> = ({ onClose }) => {
  const { state } = useAppContext();
  const user = state.user;
  const [activeTab, setActiveTab] = useState<'overview' | 'cards' | 'transactions'>('overview');

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 overflow-y-auto">
      <div className="max-w-lg mx-auto p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Wallet className="h-7 w-7 mr-3 text-blue-500" />
            Digital Wallet
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-800 mb-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'overview'
                ? 'text-white border-b-2 border-blue-500'
                : 'text-gray-400'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('cards')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'cards'
                ? 'text-white border-b-2 border-blue-500'
                : 'text-gray-400'
            }`}
          >
            Cards
          </button>
          <button
            onClick={() => setActiveTab('transactions')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'transactions'
                ? 'text-white border-b-2 border-blue-500'
                : 'text-gray-400'
            }`}
          >
            History
          </button>
        </div>

        {/* Content */}
        {activeTab === 'overview' ? (
          <div className="space-y-6">
            {/* Balance Card */}
            <div className="bg-gradient-to-br from-blue-500 via-purple-500 to-blue-500 rounded-2xl p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-white/80">Available Balance</span>
                <DollarSign className="h-5 w-5 text-white/80" />
              </div>
              <div className="text-3xl font-bold text-white mb-6">
                {(user.coins * 0.01).toLocaleString('en-US', {
                  style: 'currency',
                  currency: 'USD'
                })}
              </div>
              <div className="flex space-x-3">
                <button className="flex-1 bg-white/20 backdrop-blur-lg text-white rounded-lg py-2 font-medium hover:bg-white/30 transition-colors">
                  Send
                </button>
                <button className="flex-1 bg-white/20 backdrop-blur-lg text-white rounded-lg py-2 font-medium hover:bg-white/30 transition-colors">
                  Request
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-between p-4 bg-gray-800/50 backdrop-blur-lg rounded-xl hover:bg-gray-700/50 transition-colors group">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-500/20 rounded-lg mr-3">
                    <CreditCard className="h-5 w-5 text-blue-500" />
                  </div>
                  <span className="text-white">Add Card</span>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </button>
              <button className="flex items-center justify-between p-4 bg-gray-800/50 backdrop-blur-lg rounded-xl hover:bg-gray-700/50 transition-colors">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-500/20 rounded-lg mr-3">
                    <History className="h-5 w-5 text-blue-500" />
                  </div>
                  <span className="text-white">Activity</span>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            {/* Recent Activity */}
            <div>
              <h3 className="text-white font-medium mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {/* Add recent activity items here */}
              </div>
            </div>
          </div>
        ) : activeTab === 'cards' ? (
          <div className="space-y-6">
            {/* Add cards content */}
          </div>
        ) : (
          <div className="space-y-4">
            {/* Add transactions content */}
          </div>
        )}
      </div>
    </div>
  );
};

export default DigitalWallet;