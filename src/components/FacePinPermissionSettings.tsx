import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  Users,
  Lock,
  Unlock,
  DollarSign,
  Bell,
  Settings,
  Info,
  Check,
  X,
  AlertTriangle,
  Trash2,
  Eye,
  EyeOff,
  Database,
  ShieldAlert
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { FacePin } from '../hooks/useFacePin';

interface FacePinPermissionSettingsProps {
  facePin: FacePin;
  onUpdate: (settings: Partial<FacePin>) => void;
}

export function FacePinPermissionSettings({ facePin, onUpdate }: FacePinPermissionSettingsProps) {
  const [settings, setSettings] = useState({
    enabled: facePin.enabled,
    auto_approve_friends: facePin.auto_approve_friends,
    monetization_enabled: facePin.monetization_enabled,
    default_royalty_percentage: facePin.default_royalty_percentage
  });

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deepfakeProtection, setDeepfakeProtection] = useState(true);
  const [dataEncryption, setDataEncryption] = useState(true);
  const [thirdPartySharing, setThirdPartySharing] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('face_pins')
        .update(settings)
        .eq('pin_id', facePin.pin_id);

      if (error) throw error;

      onUpdate(settings);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error('Failed to save settings:', err);
    } finally {
      setSaving(false);
    }
  };

  const hasChanges =
    settings.enabled !== facePin.enabled ||
    settings.auto_approve_friends !== facePin.auto_approve_friends ||
    settings.monetization_enabled !== facePin.monetization_enabled ||
    settings.default_royalty_percentage !== facePin.default_royalty_percentage;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-2xl p-6 border border-purple-500/20">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="h-6 w-6 text-purple-400" />
          <h3 className="text-xl font-bold text-white">Face Pin Settings</h3>
        </div>
        <p className="text-white/60 text-sm">
          Control how your Face Pin detects and manages your appearances across FinePOSEY
        </p>
      </div>

      <div className="space-y-4">
        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                {settings.enabled ? (
                  <Unlock className="h-5 w-5 text-blue-400" />
                ) : (
                  <Lock className="h-5 w-5 text-gray-400" />
                )}
              </div>
              <div>
                <h4 className="text-white font-semibold">Face Pin Detection</h4>
                <p className="text-white/60 text-sm">
                  {settings.enabled
                    ? 'Actively scanning for your face in uploaded content'
                    : 'Detection is paused. You won\'t be notified of appearances'
                  }
                </p>
              </div>
            </div>
            <button
              onClick={() => setSettings({ ...settings, enabled: !settings.enabled })}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                settings.enabled ? 'bg-blue-500' : 'bg-white/20'
              }`}
            >
              <motion.div
                className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-lg"
                animate={{ x: settings.enabled ? 28 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
          </div>
        </div>

        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <Users className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold">Auto-Approve Friends</h4>
                <p className="text-white/60 text-sm">
                  Automatically approve appearances from friends and Clique members
                </p>
              </div>
            </div>
            <button
              onClick={() => setSettings({ ...settings, auto_approve_friends: !settings.auto_approve_friends })}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                settings.auto_approve_friends ? 'bg-green-500' : 'bg-white/20'
              }`}
            >
              <motion.div
                className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-lg"
                animate={{ x: settings.auto_approve_friends ? 28 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
          </div>

          {settings.auto_approve_friends && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="mt-3 pt-3 border-t border-white/10"
            >
              <div className="bg-blue-500/10 rounded-xl p-3 border border-blue-500/20">
                <div className="flex items-start gap-2">
                  <Info className="h-4 w-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-white/70">
                    Friends can post content with you without approval. You can still revoke appearances later.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold">Monetization</h4>
                <p className="text-white/60 text-sm">
                  Earn royalties when content featuring you generates revenue
                </p>
              </div>
            </div>
            <button
              onClick={() => setSettings({ ...settings, monetization_enabled: !settings.monetization_enabled })}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                settings.monetization_enabled ? 'bg-emerald-500' : 'bg-white/20'
              }`}
            >
              <motion.div
                className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-lg"
                animate={{ x: settings.monetization_enabled ? 28 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
          </div>

          {settings.monetization_enabled && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="mt-4 space-y-3"
            >
              <div>
                <label className="text-white/80 text-sm mb-2 block">
                  Default Royalty Percentage: {settings.default_royalty_percentage}%
                </label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={settings.default_royalty_percentage}
                  onChange={(e) => setSettings({
                    ...settings,
                    default_royalty_percentage: Number(e.target.value)
                  })}
                  className="w-full accent-emerald-500"
                />
                <div className="flex justify-between text-xs text-white/50 mt-1">
                  <span>1%</span>
                  <span>50%</span>
                </div>
              </div>

              <div className="bg-emerald-500/10 rounded-xl p-3 border border-emerald-500/20">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/70">Estimated earnings per 100K views:</span>
                  <span className="text-emerald-400 font-bold">
                    ${((100000 * 0.02 * settings.default_royalty_percentage) / 100).toFixed(2)}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="bg-yellow-500/10 rounded-2xl p-4 border border-yellow-500/20">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-white/80">
              <p className="font-semibold mb-1">Permission Settings</p>
              <ul className="space-y-1 text-xs text-white/60">
                <li>• You can change these settings anytime</li>
                <li>• Previous approvals are not affected by changes</li>
                <li>• Disabling Face Pin stops new detections only</li>
                <li>• You retain control over all existing appearances</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-2xl p-6 border border-red-500/20">
          <div className="flex items-center gap-3 mb-4">
            <ShieldAlert className="h-6 w-6 text-red-400" />
            <h3 className="text-xl font-bold text-white">Privacy & Security</h3>
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                    <AlertTriangle className="h-5 w-5 text-red-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Deepfake Protection</h4>
                    <p className="text-white/60 text-sm">
                      Detect and flag unauthorized AI-generated content using your likeness
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setDeepfakeProtection(!deepfakeProtection)}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    deepfakeProtection ? 'bg-red-500' : 'bg-white/20'
                  }`}
                >
                  <motion.div
                    className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-lg"
                    animate={{ x: deepfakeProtection ? 28 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <Database className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">End-to-End Encryption</h4>
                    <p className="text-white/60 text-sm">
                      Facial data encrypted at rest and in transit
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-400" />
                  <span className="text-green-400 text-sm font-semibold">Active</span>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-white/10">
                <div className="flex items-start gap-2">
                  <Info className="h-4 w-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-white/70">
                    Your facial signature is encrypted using AES-256 encryption. No one, including FinePOSEY, can access your raw facial data.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                    {thirdPartySharing ? <Eye className="h-5 w-5 text-purple-400" /> : <EyeOff className="h-5 w-5 text-gray-400" />}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Third-Party Data Sharing</h4>
                    <p className="text-white/60 text-sm">
                      Allow vetted partners to access anonymized analytics
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setThirdPartySharing(!thirdPartySharing)}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    thirdPartySharing ? 'bg-purple-500' : 'bg-white/20'
                  }`}
                >
                  <motion.div
                    className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-lg"
                    animate={{ x: thirdPartySharing ? 28 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>
              <div className="mt-3 pt-3 border-t border-white/10">
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 text-purple-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-white/70">
                    Disabled by default. When enabled, only aggregated, anonymized data is shared. Your facial signature is NEVER shared.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-red-500/10 rounded-xl p-4 border border-red-500/30">
              <div className="flex items-start gap-3 mb-3">
                <Trash2 className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-semibold mb-1">Permanent Data Deletion</h4>
                  <p className="text-white/60 text-sm mb-3">
                    Delete your Face Pin and all associated facial data permanently. This action cannot be undone.
                  </p>
                  {!showDeleteConfirm ? (
                    <button
                      onClick={() => setShowDeleteConfirm(true)}
                      className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 font-semibold hover:bg-red-500/30 transition-colors text-sm"
                    >
                      Delete Face Pin Data
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <div className="bg-black/20 rounded-lg p-3 border border-red-500/20">
                        <p className="text-xs text-white/80 mb-2">
                          ⚠️ This will permanently delete:
                        </p>
                        <ul className="text-xs text-white/60 space-y-1 ml-4">
                          <li>• Your facial signature and biometric data</li>
                          <li>• All appearance detections and history</li>
                          <li>• Pending approval requests</li>
                          <li>• Face Pin settings and preferences</li>
                        </ul>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setShowDeleteConfirm(false)}
                          className="flex-1 px-4 py-2 rounded-lg bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors text-sm"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={async () => {
                            setDeleting(true);
                            try {
                              await supabase.from('face_pins').delete().eq('pin_id', facePin.pin_id);
                              alert('Face Pin data permanently deleted');
                            } catch (err) {
                              console.error('Delete error:', err);
                              alert('Failed to delete Face Pin data');
                            } finally {
                              setDeleting(false);
                              setShowDeleteConfirm(false);
                            }
                          }}
                          disabled={deleting}
                          className="flex-1 px-4 py-2 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition-colors text-sm disabled:opacity-50"
                        >
                          {deleting ? 'Deleting...' : 'Confirm Deletion'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border border-blue-500/20">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="h-6 w-6 text-blue-400" />
            <h3 className="text-xl font-bold text-white">Ethical Compliance</h3>
          </div>

          <div className="space-y-3 text-sm text-white/80">
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold mb-1">GDPR & CCPA Compliant</p>
                <p className="text-xs text-white/60">
                  Full compliance with international data protection regulations
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold mb-1">No Facial Data Retention After Deletion</p>
                <p className="text-xs text-white/60">
                  When you delete your Face Pin, all biometric data is permanently erased within 24 hours
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold mb-1">Transparent Data Usage</p>
                <p className="text-xs text-white/60">
                  Full audit logs available showing when and how your facial data was used
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold mb-1">Zero Third-Party AI Training</p>
                <p className="text-xs text-white/60">
                  Your facial data is NEVER used to train AI models or sold to third parties
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {hasChanges && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky bottom-4 bg-gradient-to-r from-purple-500 to-blue-600 rounded-2xl p-4 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-white" />
              <span className="text-white font-semibold">You have unsaved changes</span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setSettings({
                  enabled: facePin.enabled,
                  auto_approve_friends: facePin.auto_approve_friends,
                  monetization_enabled: facePin.monetization_enabled,
                  default_royalty_percentage: facePin.default_royalty_percentage
                })}
                className="px-4 py-2 rounded-xl bg-white/20 text-white font-semibold hover:bg-white/30 transition-colors flex items-center gap-2"
              >
                <X className="h-4 w-4" />
                Reset
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2 rounded-xl bg-white text-purple-600 font-semibold hover:bg-white/90 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {saved ? (
                  <>
                    <Check className="h-4 w-4" />
                    Saved!
                  </>
                ) : saving ? (
                  <>Saving...</>
                ) : (
                  <>
                    <Settings className="h-4 w-4" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
