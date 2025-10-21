import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, AlertTriangle, CheckCircle, XCircle, Clock, Upload, Search, Shield } from 'lucide-react';

interface VerificationRequest {
  id: string;
  handle: string;
  brandName: string;
  status: 'pending' | 'verified' | 'rejected';
  submittedDate: string;
  documents: string[];
  ipClaims: number;
}

export default function HandleIPVerification() {
  const [activeTab, setActiveTab] = useState<'verify' | 'claims' | 'history'>('verify');

  const requests: VerificationRequest[] = [
    { id: '1', handle: '@Nike', brandName: 'Nike Inc.', status: 'verified', submittedDate: '2025-10-15', documents: ['trademark.pdf', 'business-license.pdf'], ipClaims: 0 },
    { id: '2', handle: '@Adidas', brandName: 'Adidas AG', status: 'pending', submittedDate: '2025-10-18', documents: ['trademark.pdf'], ipClaims: 0 },
    { id: '3', handle: '@FakeBrand', brandName: 'Unknown', status: 'rejected', submittedDate: '2025-10-10', documents: ['fake-doc.pdf'], ipClaims: 3 }
  ];

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'verified': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'rejected': return <XCircle className="w-5 h-5 text-red-600" />;
      case 'pending': return <Clock className="w-5 h-5 text-yellow-600" />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'verified': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
            <BadgeCheck className="w-10 h-10 text-blue-600" />
            Handle & IP Verification
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Verify brand authenticity and protect intellectual property
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setActiveTab('verify')}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'verify'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            Verify Handle
          </button>
          <button
            onClick={() => setActiveTab('claims')}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'claims'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            IP Claims
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'history'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            Verification History
          </button>
        </div>

        {/* Verify Handle Tab */}
        {activeTab === 'verify' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Submit Verification Request</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Brand Handle
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="@YourBrand"
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Legal Business Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your Company Inc."
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Trademark Number (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="TM-123456789"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Upload Documents
                  </label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center cursor-pointer hover:border-blue-600 transition-all">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      Drop trademark documents here or click to upload
                    </p>
                    <p className="text-sm text-gray-500">
                      Accepted: PDF, JPG, PNG (Max 10MB)
                    </p>
                  </div>
                </div>

                <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg">
                  Submit Verification Request
                </button>
              </div>
            </div>

            {/* Requirements */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Shield className="w-6 h-6" />
                Verification Requirements
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Valid trademark registration or pending application</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Government-issued business registration documents</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Proof of brand ownership (website, social media, etc.)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Verification typically takes 3-5 business days</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* IP Claims Tab */}
        {activeTab === 'claims' && (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Active IP Claims</h2>

            <div className="space-y-4">
              <div className="p-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">@FakeBrand</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Impersonating Nike Inc.</p>
                  </div>
                  <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full">
                    3 Claims
                  </span>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-all">
                    Take Down
                  </button>
                  <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-bold hover:bg-gray-300 dark:hover:bg-gray-600 transition-all">
                    Review Details
                  </button>
                </div>
              </div>

              <div className="text-center py-12 text-gray-500">
                <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p>No other active IP claims</p>
              </div>
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            {requests.map((req, idx) => (
              <motion.div
                key={req.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{req.handle}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{req.brandName}</p>
                    <p className="text-xs text-gray-500 mt-1">Submitted: {req.submittedDate}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(req.status)}
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(req.status)}`}>
                      {req.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>Documents: {req.documents.length}</span>
                  {req.ipClaims > 0 && (
                    <span className="text-red-600 font-bold">IP Claims: {req.ipClaims}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
