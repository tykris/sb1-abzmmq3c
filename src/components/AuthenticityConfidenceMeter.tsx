import React, { useState, useEffect } from 'react';
import { Shield, Eye, CheckCircle, AlertTriangle, Zap, Star, Database, Cpu } from 'lucide-react';

interface AuthenticitySignal {
  type: 'visual_match' | 'sku_verification' | 'receipt_backed' | 'creator_verified' | 'catalog_match';
  confidence: number;
  description: string;
  weight: number;
}

interface AuthenticityConfidenceMeterProps {
  productId: string;
  tagData: {
    name: string;
    brand: string;
    imageUrl: string;
    provenance: 'ai_computer_vision' | 'creator_tagged_with_suggestion' | 'creator_tagged_freeform';
    receiptRef?: string;
    skuId?: string;
    confidence: number;
  };
  className?: string;
}

export const AuthenticityConfidenceMeter: React.FC<AuthenticityConfidenceMeterProps> = ({
  productId,
  tagData,
  className = ''
}) => {
  const [authenticityScore, setAuthenticityScore] = useState(0);
  const [signals, setSignals] = useState<AuthenticitySignal[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [showBreakdown, setShowBreakdown] = useState(false);

  useEffect(() => {
    calculateAuthenticityScore();
  }, [tagData]);

  const calculateAuthenticityScore = async () => {
    setIsAnalyzing(true);
    
    // Simulate Taste AI™ authenticity analysis
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const analysisSignals: AuthenticitySignal[] = [];
    let totalScore = 0;
    let totalWeight = 0;

    // Visual Match Analysis
    if (tagData.provenance === 'ai_computer_vision') {
      const visualSignal: AuthenticitySignal = {
        type: 'visual_match',
        confidence: 0.85 + Math.random() * 0.14, // 85-99% for AI detection
        description: 'Computer vision analysis of product appearance',
        weight: 0.3
      };
      analysisSignals.push(visualSignal);
      totalScore += visualSignal.confidence * visualSignal.weight;
      totalWeight += visualSignal.weight;
    }

    // SKU Verification
    if (tagData.skuId) {
      const skuSignal: AuthenticitySignal = {
        type: 'sku_verification',
        confidence: 0.95,
        description: 'Product SKU matched in catalog database',
        weight: 0.25
      };
      analysisSignals.push(skuSignal);
      totalScore += skuSignal.confidence * skuSignal.weight;
      totalWeight += skuSignal.weight;
    }

    // Receipt Backing
    if (tagData.receiptRef) {
      const receiptSignal: AuthenticitySignal = {
        type: 'receipt_backed',
        confidence: 0.98,
        description: 'Verified purchase receipt provided',
        weight: 0.35
      };
      analysisSignals.push(receiptSignal);
      totalScore += receiptSignal.confidence * receiptSignal.weight;
      totalWeight += receiptSignal.weight;
    }

    // Creator Verification
    if (tagData.provenance.includes('creator_tagged')) {
      const creatorSignal: AuthenticitySignal = {
        type: 'creator_verified',
        confidence: tagData.provenance === 'creator_tagged_with_suggestion' ? 0.92 : 0.78,
        description: tagData.provenance === 'creator_tagged_with_suggestion' 
          ? 'Creator tagged with AI assistance' 
          : 'Creator manually tagged',
        weight: 0.2
      };
      analysisSignals.push(creatorSignal);
      totalScore += creatorSignal.confidence * creatorSignal.weight;
      totalWeight += creatorSignal.weight;
    }

    // Catalog Match
    if (tagData.skuId && tagData.confidence > 0.9) {
      const catalogSignal: AuthenticitySignal = {
        type: 'catalog_match',
        confidence: tagData.confidence,
        description: 'High-confidence catalog match found',
        weight: 0.15
      };
      analysisSignals.push(catalogSignal);
      totalScore += catalogSignal.confidence * catalogSignal.weight;
      totalWeight += catalogSignal.weight;
    }

    // Normalize score
    const finalScore = totalWeight > 0 ? totalScore / totalWeight : 0.5;
    
    setAuthenticityScore(finalScore);
    setSignals(analysisSignals);
    setIsAnalyzing(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 0.9) return 'text-green-600';
    if (score >= 0.8) return 'text-blue-600';
    if (score >= 0.7) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 0.9) return 'Highly Authentic';
    if (score >= 0.8) return 'Verified';
    if (score >= 0.7) return 'Likely Authentic';
    return 'Needs Verification';
  };

  const getSignalIcon = (type: AuthenticitySignal['type']) => {
    switch (type) {
      case 'visual_match': return Eye;
      case 'sku_verification': return Database;
      case 'receipt_backed': return CheckCircle;
      case 'creator_verified': return Shield;
      case 'catalog_match': return Cpu;
    }
  };

  const getSignalColor = (type: AuthenticitySignal['type']) => {
    switch (type) {
      case 'visual_match': return 'text-blue-600';
      case 'sku_verification': return 'text-purple-600';
      case 'receipt_backed': return 'text-green-600';
      case 'creator_verified': return 'text-orange-600';
      case 'catalog_match': return 'text-indigo-600';
    }
  };

  return (
    <div className={`bg-white rounded-xl border border-gray-200 p-4 ${className}`}>
      {/* Main Score Display */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            authenticityScore >= 0.9 ? 'bg-green-100' :
            authenticityScore >= 0.8 ? 'bg-blue-100' :
            authenticityScore >= 0.7 ? 'bg-yellow-100' :
            'bg-red-100'
          }`}>
            <Shield className={`w-5 h-5 ${getScoreColor(authenticityScore)}`} />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Authenticity Score</h4>
            <p className="text-sm text-gray-600">Taste AI™ verification</p>
          </div>
        </div>
        
        <div className="text-right">
          {isAnalyzing ? (
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-purple-600 animate-pulse" />
              <span className="text-sm text-gray-600">Analyzing...</span>
            </div>
          ) : (
            <>
              <div className={`text-2xl font-bold ${getScoreColor(authenticityScore)}`}>
                {Math.round(authenticityScore * 100)}%
              </div>
              <div className={`text-sm font-medium ${getScoreColor(authenticityScore)}`}>
                {getScoreLabel(authenticityScore)}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-1000 ${
              authenticityScore >= 0.9 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
              authenticityScore >= 0.8 ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
              authenticityScore >= 0.7 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
              'bg-gradient-to-r from-red-500 to-blue-500'
            }`}
            style={{ width: `${authenticityScore * 100}%` }}
          />
        </div>
      </div>

      {/* Signals Breakdown */}
      <div>
        <button
          onClick={() => setShowBreakdown(!showBreakdown)}
          className="flex items-center justify-between w-full text-left"
        >
          <span className="text-sm font-medium text-gray-700">
            {signals.length} verification signals
          </span>
          <span className="text-purple-600 text-sm">
            {showBreakdown ? 'Hide' : 'Show'} details
          </span>
        </button>

        {showBreakdown && (
          <div className="mt-3 space-y-2">
            {signals.map((signal, index) => {
              const IconComponent = getSignalIcon(signal.type);
              
              return (
                <div key={index} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                  <IconComponent className={`w-4 h-4 ${getSignalColor(signal.type)}`} />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900 capitalize">
                      {signal.type.replace('_', ' ')}
                    </div>
                    <div className="text-xs text-gray-600">{signal.description}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-bold ${getScoreColor(signal.confidence)}`}>
                      {Math.round(signal.confidence * 100)}%
                    </div>
                    <div className="text-xs text-gray-500">
                      {Math.round(signal.weight * 100)}% weight
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Trust Indicators */}
      <div className="mt-4 pt-3 border-t border-gray-200">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Live verification system</span>
          </div>
          <span>Powered by Taste AI™</span>
        </div>
      </div>
    </div>
  );
};