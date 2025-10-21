import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, FileText, Clock, DollarSign, User, MessageSquare, CheckCircle, Copy, Share2 } from 'lucide-react';

interface InvoiceItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface InvoiceSendModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: InvoiceItem[];
  totalAmount: number;
  onSend?: (recipientId: string, message: string) => void;
}

export const InvoiceSendModal: React.FC<InvoiceSendModalProps> = ({
  isOpen,
  onClose,
  items,
  totalAmount,
  onSend,
}) => {
  const [step, setStep] = useState<'select' | 'compose' | 'sent'>('select');
  const [selectedRecipient, setSelectedRecipient] = useState<string>('');
  const [message, setMessage] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [invoiceLink, setInvoiceLink] = useState('');

  const cliqueMembers = [
    { id: '1', name: 'Sarah Chen', handle: '@sarahc', avatar: 'https://i.pravatar.cc/150?img=1' },
    { id: '2', name: 'Marcus Johnson', handle: '@marcusj', avatar: 'https://i.pravatar.cc/150?img=2' },
    { id: '3', name: 'Emily Rodriguez', handle: '@emilyrod', avatar: 'https://i.pravatar.cc/150?img=3' },
    { id: '4', name: 'David Kim', handle: '@davidk', avatar: 'https://i.pravatar.cc/150?img=4' },
    { id: '5', name: 'Lisa Thompson', handle: '@lisat', avatar: 'https://i.pravatar.cc/150?img=5' },
  ];

  const handleSend = () => {
    const invoiceId = `INV-${Date.now()}`;
    const link = `https://fineposey.com/pay/${invoiceId}`;
    setInvoiceLink(link);
    onSend?.(selectedRecipient, message);
    setStep('sent');
  };

  const copyLink = () => {
    navigator.clipboard.writeText(invoiceLink);
    alert('Invoice link copied to clipboard!');
  };

  const shareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Payment Request - FinePOSEY',
        text: `Please pay $${totalAmount.toFixed(2)} for your items`,
        url: invoiceLink,
      });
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
          className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 tesla-transition z-10"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>

          <div className="p-8">
            {step === 'select' && (
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Send Invoice</h2>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  Request payment from a friend in your CLIQUE+
                </p>

                {/* Invoice Summary */}
                <div className="mb-6 p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl border-2 border-blue-200 dark:border-blue-800">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Invoice Summary</h3>
                  <div className="space-y-3 mb-4">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-3">
                          {item.image && (
                            <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                          )}
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                            <p className="text-gray-500 dark:text-gray-400">Qty: {item.quantity}</p>
                          </div>
                        </div>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-blue-200 dark:border-blue-800 flex items-center justify-between">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">Total Amount</span>
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      ${totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Select Recipient */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Send to CLIQUE+ Member
                  </label>
                  <div className="space-y-2">
                    {cliqueMembers.map((member) => (
                      <button
                        key={member.id}
                        onClick={() => {
                          setSelectedRecipient(member.id);
                          setStep('compose');
                        }}
                        className="w-full p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 tesla-transition flex items-center space-x-3"
                      >
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1 text-left">
                          <p className="font-medium text-gray-900 dark:text-white">{member.name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{member.handle}</p>
                        </div>
                        <Send className="w-5 h-5 text-gray-400" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 'compose' && (
              <div>
                <button
                  onClick={() => setStep('select')}
                  className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-4"
                >
                  ← Back to recipients
                </button>

                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Compose Invoice</h2>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Add details and send payment request
                </p>

                {/* Recipient Info */}
                <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl flex items-center space-x-3">
                  <img
                    src={cliqueMembers.find((m) => m.id === selectedRecipient)?.avatar}
                    alt=""
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {cliqueMembers.find((m) => m.id === selectedRecipient)?.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Will receive payment request
                    </p>
                  </div>
                </div>

                {/* Amount */}
                <div className="mb-6 p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl border-2 border-blue-200 dark:border-blue-800">
                  <div className="flex items-center justify-between">
                    <span className="text-lg text-gray-700 dark:text-gray-300">Amount Due</span>
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">
                      ${totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Add a note about this payment..."
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white resize-none"
                  />
                </div>

                {/* Due Date */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Due Date (Optional)
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <button
                    onClick={() => setStep('select')}
                    className="flex-1 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 tesla-transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSend}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-700 tesla-transition flex items-center justify-center space-x-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>Send Invoice</span>
                  </button>
                </div>
              </div>
            )}

            {step === 'sent' && (
              <div className="text-center py-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle className="w-12 h-12 text-white" />
                </motion.div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Invoice Sent!</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  {cliqueMembers.find((m) => m.id === selectedRecipient)?.name} will receive a notification
                </p>

                {/* Invoice Link */}
                <div className="mb-8 p-6 bg-gray-50 dark:bg-gray-700/50 rounded-2xl">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Shareable Link</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 px-4 py-3 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-xl text-sm text-gray-700 dark:text-gray-300 font-mono truncate">
                      {invoiceLink}
                    </div>
                    <button
                      onClick={copyLink}
                      className="p-3 bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 rounded-xl tesla-transition"
                    >
                      <Copy className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </button>
                    <button
                      onClick={shareLink}
                      className="p-3 bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 rounded-xl tesla-transition"
                    >
                      <Share2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </button>
                  </div>
                </div>

                {/* Payment Status */}
                <div className="p-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-2xl border border-yellow-200 dark:border-yellow-800 mb-6">
                  <div className="flex items-center justify-center space-x-2 text-yellow-700 dark:text-yellow-300 mb-2">
                    <Clock className="w-5 h-5" />
                    <span className="font-semibold">Awaiting Payment</span>
                  </div>
                  <p className="text-sm text-yellow-600 dark:text-yellow-400">
                    You'll be notified when the payment is received
                  </p>
                </div>

                <button
                  onClick={onClose}
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-700 tesla-transition"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
