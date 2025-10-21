import React, { useState } from 'react';
import { Shield, Users, CheckCircle, XCircle, Clock, AlertTriangle, Briefcase, Eye, Edit, User, Settings, Info, Scale, Lock } from 'lucide-react';

interface FacePinPerson {
  id: string;
  name: string;
  facePin: {
    id: string;
    consentPreferences: {
      organic: 'always' | 'ask' | 'never';
      commercial: 'always' | 'ask' | 'never';
      licensing: 'always' | 'ask' | 'never';
    };
  };
  role: 'host' | 'contributor' | 'appearer' | 'brand_partner';
  status: 'pending' | 'approved' | 'denied' | 'auto-approved';
}

interface CollaborationPolicy {
  mode: 'all-approve' | 'majority-approve' | 'host-approve';
  threshold?: number;
  autoBlurNonResponders: boolean;
  autoBlurDissenters: boolean;
  timeoutHours: number;
}

interface DisputeCase {
  id: string;
  claimantId: string;
  claimType: 'misidentification' | 'unauthorized_use' | 'consent_violation';
  status: 'open' | 'reviewing' | 'resolved' | 'escalated';
  escrowedAmount: number;
  biometricConfidence: number;
  evidence: string[];
}

export const FacePinCollaborationManager: React.FC = () => {
  const [policy, setPolicy] = useState<CollaborationPolicy>({
    mode: 'majority-approve',
    threshold: 66,
    autoBlurNonResponders: true,
    autoBlurDissenters: true,
    timeoutHours: 48
  });

  const [people] = useState<FacePinPerson[]>([
    {
      id: 'person1',
      name: 'Sarah Chen',
      facePin: {
        id: 'fp1',
        consentPreferences: {
          organic: 'always',
          commercial: 'ask',
          licensing: 'never'
        }
      },
      role: 'host',
      status: 'auto-approved'
    },
    {
      id: 'person2',
      name: 'Marcus Johnson',
      facePin: {
        id: 'fp2',
        consentPreferences: {
          organic: 'always',
          commercial: 'always',
          licensing: 'ask'
        }
      },
      role: 'contributor',
      status: 'approved'
    },
    {
      id: 'person3',
      name: 'Aisha Patel',
      facePin: {
        id: 'fp3',
        consentPreferences: {
          organic: 'ask',
          commercial: 'ask',
          licensing: 'never'
        }
      },
      role: 'appearer',
      status: 'pending'
    },
    {
      id: 'person4',
      name: 'Nike Brand Rep',
      facePin: {
        id: 'fp4',
        consentPreferences: {
          organic: 'never',
          commercial: 'always',
          licensing: 'always'
        }
      },
      role: 'brand_partner',
      status: 'approved'
    }
  ]);

  const [disputes] = useState<DisputeCase[]>([
    {
      id: 'dispute1',
      claimantId: 'person5',
      claimType: 'misidentification',
      status: 'reviewing',
      escrowedAmount: 2500,
      biometricConfidence: 0.43,
      evidence: ['biometric_scan', 'photo_comparison', 'metadata']
    },
    {
      id: 'dispute2',
      claimantId: 'person6',
      claimType: 'unauthorized_use',
      status: 'open',
      escrowedAmount: 5000,
      biometricConfidence: 0.98,
      evidence: ['consent_ticket_missing', 'commercial_context']
    }
  ]);

  const [showPolicyModal, setShowPolicyModal] = useState(false);
  const [showDisputeModal, setShowDisputeModal] = useState(false);

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'host': return 'text-blue-600 bg-blue-100';
      case 'contributor': return 'text-purple-600 bg-purple-100';
      case 'appearer': return 'text-orange-600 bg-orange-100';
      case 'brand_partner': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-100';
      case 'auto-approved': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'denied': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getDisputeStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'text-yellow-600 bg-yellow-100';
      case 'reviewing': return 'text-blue-600 bg-blue-100';
      case 'resolved': return 'text-green-600 bg-green-100';
      case 'escalated': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <Shield className="h-7 w-7 text-blue-600 mr-3" />
              Collaboration Manager
            </h2>
            <p className="text-gray-600 mt-1">
              Manage Face Pin approvals, roles, and content publishing policies
            </p>
          </div>
          <button
            onClick={() => setShowPolicyModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center"
          >
            <Settings className="h-4 w-4 mr-2" />
            Configure Policy
          </button>
        </div>

        {/* Current Policy Summary */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Shield className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="font-semibold text-gray-900">Active Policy</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Mode:</span>
              <p className="font-semibold text-gray-900 capitalize">{policy.mode.replace('-', ' ')}</p>
            </div>
            {policy.mode === 'majority-approve' && (
              <div>
                <span className="text-gray-600">Threshold:</span>
                <p className="font-semibold text-gray-900">{policy.threshold}%</p>
              </div>
            )}
            <div>
              <span className="text-gray-600">Auto-blur Dissenters:</span>
              <p className="font-semibold text-gray-900">{policy.autoBlurDissenters ? 'Yes' : 'No'}</p>
            </div>
            <div>
              <span className="text-gray-600">Timeout:</span>
              <p className="font-semibold text-gray-900">{policy.timeoutHours}h</p>
            </div>
          </div>
        </div>
      </div>

      {/* People & Roles */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <Users className="h-6 w-6 text-gray-900 mr-2" />
          People & Roles
        </h3>

        <div className="space-y-3">
          {people.map((person) => (
            <div key={person.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <div className="h-12 w-12 rounded-full bg-gray-300 flex items-center justify-center text-white font-bold mr-3">
                    {person.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{person.name}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getRoleColor(person.role)}`}>
                        {person.role.replace('_', ' ').toUpperCase()}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(person.status)}`}>
                        {person.status.replace('-', ' ').toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-600 mb-1">Face Pin ID</div>
                  <div className="text-xs font-mono text-gray-900">{person.facePin.id}</div>
                </div>
              </div>

              {/* Consent Preferences */}
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="bg-white border border-gray-200 rounded-lg p-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-600 font-medium">Organic</span>
                    {person.facePin.consentPreferences.organic === 'always' ? (
                      <CheckCircle className="h-3 w-3 text-green-600" />
                    ) : person.facePin.consentPreferences.organic === 'never' ? (
                      <XCircle className="h-3 w-3 text-red-600" />
                    ) : (
                      <Clock className="h-3 w-3 text-yellow-600" />
                    )}
                  </div>
                  <span className="text-gray-900 font-semibold capitalize">
                    {person.facePin.consentPreferences.organic}
                  </span>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-600 font-medium">Commercial</span>
                    {person.facePin.consentPreferences.commercial === 'always' ? (
                      <CheckCircle className="h-3 w-3 text-green-600" />
                    ) : person.facePin.consentPreferences.commercial === 'never' ? (
                      <XCircle className="h-3 w-3 text-red-600" />
                    ) : (
                      <Clock className="h-3 w-3 text-yellow-600" />
                    )}
                  </div>
                  <span className="text-gray-900 font-semibold capitalize">
                    {person.facePin.consentPreferences.commercial}
                  </span>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-600 font-medium">Licensing</span>
                    {person.facePin.consentPreferences.licensing === 'always' ? (
                      <CheckCircle className="h-3 w-3 text-green-600" />
                    ) : person.facePin.consentPreferences.licensing === 'never' ? (
                      <XCircle className="h-3 w-3 text-red-600" />
                    ) : (
                      <Clock className="h-3 w-3 text-yellow-600" />
                    )}
                  </div>
                  <span className="text-gray-900 font-semibold capitalize">
                    {person.facePin.consentPreferences.licensing}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dispute Resolution */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 flex items-center">
              <Scale className="h-6 w-6 text-orange-600 mr-2" />
              Dispute Resolution
            </h3>
            <p className="text-gray-600 text-sm mt-1">Active cases with escrowed funds pending resolution</p>
          </div>
          <button
            onClick={() => setShowDisputeModal(true)}
            className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-medium text-sm"
          >
            View All Cases
          </button>
        </div>

        <div className="space-y-3">
          {disputes.map((dispute) => (
            <div key={dispute.id} className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-semibold text-gray-900">Case #{dispute.id}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDisputeStatusColor(dispute.status)}`}>
                      {dispute.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 capitalize">{dispute.claimType.replace(/_/g, ' ')}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Escrowed</div>
                  <div className="text-lg font-bold text-orange-600">${dispute.escrowedAmount.toLocaleString()}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white border border-gray-200 rounded-lg p-3">
                  <div className="text-gray-600 text-xs mb-1">Biometric Confidence</div>
                  <div className="flex items-center">
                    <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                      <div
                        className={`h-2 rounded-full ${
                          dispute.biometricConfidence > 0.8 ? 'bg-green-600' :
                          dispute.biometricConfidence > 0.5 ? 'bg-yellow-600' : 'bg-red-600'
                        }`}
                        style={{ width: `${dispute.biometricConfidence * 100}%` }}
                      />
                    </div>
                    <span className="text-gray-900 font-semibold">{(dispute.biometricConfidence * 100).toFixed(0)}%</span>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-3">
                  <div className="text-gray-600 text-xs mb-1">Evidence Items</div>
                  <div className="text-gray-900 font-semibold">{dispute.evidence.length} files</div>
                </div>
              </div>

              <div className="flex space-x-2 mt-3">
                <button className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 text-gray-900 px-3 py-2 rounded-lg text-sm font-medium">
                  Review Evidence
                </button>
                <button className="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-medium">
                  Resolve
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Policy Configuration Modal */}
      {showPolicyModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Configure Approval Policy</h3>

            <div className="space-y-6">
              {/* Policy Mode */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">Approval Mode</label>
                <div className="space-y-3">
                  <label className="flex items-start p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500">
                    <input
                      type="radio"
                      checked={policy.mode === 'all-approve'}
                      onChange={() => setPolicy({ ...policy, mode: 'all-approve' })}
                      className="mt-1 mr-3"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">All-Approve</div>
                      <div className="text-sm text-gray-600">Every Face Pin must approve before publish. Complete consensus required.</div>
                    </div>
                  </label>

                  <label className="flex items-start p-4 border-2 border-blue-500 rounded-lg cursor-pointer bg-blue-50">
                    <input
                      type="radio"
                      checked={policy.mode === 'majority-approve'}
                      onChange={() => setPolicy({ ...policy, mode: 'majority-approve' })}
                      className="mt-1 mr-3"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">Majority-Approve</div>
                      <div className="text-sm text-gray-600">Publish when ≥ threshold approves. Dissenters auto-blur.</div>
                    </div>
                  </label>

                  <label className="flex items-start p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500">
                    <input
                      type="radio"
                      checked={policy.mode === 'host-approve'}
                      onChange={() => setPolicy({ ...policy, mode: 'host-approve' })}
                      className="mt-1 mr-3"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">Host-Approve</div>
                      <div className="text-sm text-gray-600">Event host can publish. Non-responders auto-blur.</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Threshold (for Majority mode) */}
              {policy.mode === 'majority-approve' && (
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Approval Threshold: {policy.threshold}%
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={policy.threshold}
                    onChange={(e) => setPolicy({ ...policy, threshold: parseInt(e.target.value) })}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>50%</span>
                    <span>75%</span>
                    <span>100%</span>
                  </div>
                </div>
              )}

              {/* Auto-blur Options */}
              <div className="space-y-3">
                <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">Auto-blur Dissenters</div>
                    <div className="text-sm text-gray-600">Automatically blur faces of those who deny approval</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={policy.autoBlurDissenters}
                    onChange={(e) => setPolicy({ ...policy, autoBlurDissenters: e.target.checked })}
                    className="h-5 w-5"
                  />
                </label>

                <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">Auto-blur Non-Responders</div>
                    <div className="text-sm text-gray-600">Blur faces of those who don't respond within timeout</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={policy.autoBlurNonResponders}
                    onChange={(e) => setPolicy({ ...policy, autoBlurNonResponders: e.target.checked })}
                    className="h-5 w-5"
                  />
                </label>
              </div>

              {/* Timeout */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Response Timeout: {policy.timeoutHours} hours
                </label>
                <select
                  value={policy.timeoutHours}
                  onChange={(e) => setPolicy({ ...policy, timeoutHours: parseInt(e.target.value) })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2"
                >
                  <option value={24}>24 hours</option>
                  <option value={48}>48 hours</option>
                  <option value={72}>72 hours</option>
                  <option value={168}>1 week</option>
                </select>
              </div>

              {/* Actions */}
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowPolicyModal(false)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-medium"
                >
                  Save Policy
                </button>
                <button
                  onClick={() => setShowPolicyModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 px-4 py-3 rounded-lg font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
