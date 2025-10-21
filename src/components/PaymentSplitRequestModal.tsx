import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Plus, Trash2, DollarSign, Percent, CheckCircle, AlertCircle, Send } from 'lucide-react';

interface SplitRecipient {
  id: string;
  name: string;
  handle: string;
  avatar?: string;
  percentage: number;
  amount: number;
}

interface PaymentSplitRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number;
  purpose: string;
  onSubmit?: (recipients: SplitRecipient[]) => void;
}

export const PaymentSplitRequestModal: React.FC<PaymentSplitRequestModalProps> = ({
  isOpen,
  onClose,
  totalAmount,
  purpose,
  onSubmit,
}) => {
  const [recipients, setRecipients] = useState<SplitRecipient[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [splitMethod, setSplitMethod] = useState<'equal' | 'percentage' | 'custom'>('equal');
  const [showCliqueMembers, setShowCliqueMembers] = useState(true);

  const cliqueMembers = [
    { id: '1', name: 'Sarah Chen', handle: '@sarahc', avatar: 'https://i.pravatar.cc/150?img=1' },
    { id: '2', name: 'Marcus Johnson', handle: '@marcusj', avatar: 'https://i.pravatar.cc/150?img=2' },
    { id: '3', name: 'Emily Rodriguez', handle: '@emilyrod', avatar: 'https://i.pravatar.cc/150?img=3' },
    { id: '4', name: 'David Kim', handle: '@davidk', avatar: 'https://i.pravatar.cc/150?img=4' },
    { id: '5', name: 'Lisa Thompson', handle: '@lisat', avatar: 'https://i.pravatar.cc/150?img=5' },
  ];

  const filteredMembers = cliqueMembers.filter(
    (member) =>
      !recipients.find((r) => r.id === member.id) &&
      (member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.handle.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  useEffect(() => {
    if (recipients.length > 0) {
      recalculateSplits();
    }
  }, [recipients.length, splitMethod, totalAmount]);

  const recalculateSplits = () => {
    if (splitMethod === 'equal') {
      const equalPercentage = 100 / recipients.length;
      setRecipients(
        recipients.map((r) => ({
          ...r,
          percentage: equalPercentage,
          amount: (totalAmount * equalPercentage) / 100,
        }))
      );
    } else if (splitMethod === 'percentage') {
      setRecipients(
        recipients.map((r) => ({
          ...r,
          amount: (totalAmount * r.percentage) / 100,
        }))
      );
    }
  };

  const addRecipient = (member: typeof cliqueMembers[0]) => {
    const newRecipient: SplitRecipient = {
      ...member,
      percentage: 0,
      amount: 0,
    };
    setRecipients([...recipients, newRecipient]);
    setSearchQuery('');
  };

  const removeRecipient = (id: string) => {
    setRecipients(recipients.filter((r) => r.id !== id));
  };

  const updatePercentage = (id: string, percentage: number) => {
    setRecipients(
      recipients.map((r) =>
        r.id === id
          ? {
              ...r,
              percentage: Math.min(100, Math.max(0, percentage)),
              amount: (totalAmount * Math.min(100, Math.max(0, percentage))) / 100,
            }
          : r
      )
    );
  };

  const updateAmount = (id: string, amount: number) => {
    const percentage = (amount / totalAmount) * 100;
    setRecipients(
      recipients.map((r) =>
        r.id === id
          ? {
              ...r,
              amount: Math.min(totalAmount, Math.max(0, amount)),
              percentage: Math.min(100, Math.max(0, percentage)),
            }
          : r
      )
    );
  };

  const totalPercentage = recipients.reduce((sum, r) => sum + r.percentage, 0);
  const totalAssigned = recipients.reduce((sum, r) => sum + r.amount, 0);
  const isValid = Math.abs(totalPercentage - 100) < 0.01 && recipients.length > 0;

  const handleSubmit = () => {
    if (isValid) {
      onSubmit?.(recipients);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 tesla-transition z-10"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>

          <div className="p-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Split Payment</h2>
                <p className="text-gray-600 dark:text-gray-400">{purpose}</p>
              </div>
            </div>

            {/* Total Amount */}
            <div className="mb-6 p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl border-2 border-purple-200 dark:border-purple-800">
              <div className="flex items-center justify-between">
                <span className="text-lg text-gray-700 dark:text-gray-300">Total Amount</span>
                <span className="text-3xl font-bold text-gray-900 dark:text-white">
                  ${totalAmount.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Split Method */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Split Method
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'equal', label: 'Equal Split', icon: Users },
                  { value: 'percentage', label: 'By Percentage', icon: Percent },
                  { value: 'custom', label: 'Custom Amount', icon: DollarSign },
                ].map((method) => {
                  const Icon = method.icon;
                  return (
                    <button
                      key={method.value}
                      onClick={() => setSplitMethod(method.value as any)}
                      className={`p-3 rounded-xl border-2 tesla-transition ${
                        splitMethod === method.value
                          ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                          : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                      }`}
                    >
                      <Icon className="w-5 h-5 mx-auto mb-1 text-gray-700 dark:text-gray-300" />
                      <p className="text-xs font-medium text-gray-900 dark:text-white">{method.label}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add Recipients */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Add CLIQUE+ Members
              </label>
              <input
                type="text"
                placeholder="Search members..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowCliqueMembers(true)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 dark:text-white"
              />
              {showCliqueMembers && searchQuery && filteredMembers.length > 0 && (
                <div className="mt-2 p-2 bg-white dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-lg max-h-48 overflow-y-auto">
                  {filteredMembers.map((member) => (
                    <button
                      key={member.id}
                      onClick={() => addRecipient(member)}
                      className="w-full p-3 hover:bg-gray-50 dark:hover:bg-gray-600 rounded-lg tesla-transition text-left flex items-center space-x-3"
                    >
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{member.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{member.handle}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Recipients List */}
            {recipients.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Recipients ({recipients.length})
                  </h3>
                  <div className="text-sm">
                    <span
                      className={`font-semibold ${
                        isValid ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {totalPercentage.toFixed(1)}% / 100%
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  {recipients.map((recipient) => (
                    <div
                      key={recipient.id}
                      className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl flex items-center space-x-3"
                    >
                      <img
                        src={recipient.avatar}
                        alt={recipient.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 dark:text-white">{recipient.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{recipient.handle}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {splitMethod !== 'equal' && (
                          <>
                            {splitMethod === 'percentage' && (
                              <div className="flex items-center space-x-1">
                                <input
                                  type="number"
                                  min="0"
                                  max="100"
                                  step="0.1"
                                  value={recipient.percentage.toFixed(1)}
                                  onChange={(e) => updatePercentage(recipient.id, parseFloat(e.target.value))}
                                  className="w-16 px-2 py-1 text-sm bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded text-gray-900 dark:text-white text-center"
                                />
                                <Percent className="w-4 h-4 text-gray-400" />
                              </div>
                            )}
                            {splitMethod === 'custom' && (
                              <div className="flex items-center space-x-1">
                                <DollarSign className="w-4 h-4 text-gray-400" />
                                <input
                                  type="number"
                                  min="0"
                                  max={totalAmount}
                                  step="0.01"
                                  value={recipient.amount.toFixed(2)}
                                  onChange={(e) => updateAmount(recipient.id, parseFloat(e.target.value))}
                                  className="w-20 px-2 py-1 text-sm bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded text-gray-900 dark:text-white text-center"
                                />
                              </div>
                            )}
                          </>
                        )}
                        <div className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                          <span className="text-sm font-semibold text-purple-900 dark:text-purple-100">
                            ${recipient.amount.toFixed(2)}
                          </span>
                        </div>
                        <button
                          onClick={() => removeRecipient(recipient.id)}
                          className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg tesla-transition"
                        >
                          <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-700 rounded-xl">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Total Assigned</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      ${totalAssigned.toFixed(2)} / ${totalAmount.toFixed(2)}
                    </span>
                  </div>
                  {!isValid && (
                    <div className="mt-2 flex items-center space-x-2 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="w-4 h-4" />
                      <span>Total must equal 100% or ${totalAmount.toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={onClose}
                className="flex-1 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 tesla-transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={!isValid}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-700 tesla-transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>Send Split Requests</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
