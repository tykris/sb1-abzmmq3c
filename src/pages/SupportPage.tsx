import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HelpCircle,
  MessageCircle,
  Mail,
  BookOpen,
  Search,
  Send,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const faqCategories = [
    {
      name: 'Getting Started',
      icon: '🚀',
      questions: [
        { q: 'How do I create my first POV?', a: 'Navigate to the camera icon and follow the guided flow.' },
        { q: 'What is Taste AI?', a: 'Taste AI learns your preferences to provide personalized recommendations.' },
        { q: 'How do clones work?', a: 'Clones let you save and recreate content styles while attributing the original creator.' }
      ]
    },
    {
      name: 'Commerce & Earnings',
      icon: '💰',
      questions: [
        { q: 'How do I earn from my content?', a: 'Content earns through product tagging, clones, and brand partnerships.' },
        { q: 'When do I get paid?', a: 'Payouts process monthly with a minimum threshold of $50.' },
        { q: 'What is Face Pin royalties?', a: 'Earn every time your face appears in content, with full consent control.' }
      ]
    },
    {
      name: 'Privacy & Safety',
      icon: '🔒',
      questions: [
        { q: 'Who can see my content?', a: 'You control visibility in privacy settings.' },
        { q: 'How do I manage Face Pin consent?', a: 'Visit Face Pin Dashboard to approve or deny face usage requests.' },
        { q: 'Can I delete my data?', a: 'Yes, you have full control over your data in Privacy Settings.' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-center gap-3">
            <HelpCircle className="w-12 h-12 text-blue-600" />
            Support & Help Center
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            We're here to help you get the most out of FinePOSEY
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for help..."
              className="w-full pl-14 pr-4 py-4 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl text-lg focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 text-white shadow-lg cursor-pointer"
          >
            <MessageCircle className="w-10 h-10 mb-4" />
            <h3 className="text-xl font-bold mb-2">Live Chat</h3>
            <p className="text-sm text-white/80 mb-4">Get instant help from our support team</p>
            <button className="flex items-center gap-2 text-sm font-bold">
              Start Chat <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-green-500 to-teal-600 rounded-xl p-6 text-white shadow-lg cursor-pointer"
          >
            <Mail className="w-10 h-10 mb-4" />
            <h3 className="text-xl font-bold mb-2">Email Support</h3>
            <p className="text-sm text-white/80 mb-4">Send us a detailed message</p>
            <button className="flex items-center gap-2 text-sm font-bold">
              Contact Us <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl p-6 text-white shadow-lg cursor-pointer"
          >
            <BookOpen className="w-10 h-10 mb-4" />
            <h3 className="text-xl font-bold mb-2">Documentation</h3>
            <p className="text-sm text-white/80 mb-4">Browse our comprehensive guides</p>
            <button className="flex items-center gap-2 text-sm font-bold">
              View Docs <ExternalLink className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* FAQ Categories */}
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqCategories.map((category, idx) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
            >
              <button
                onClick={() => setSelectedCategory(selectedCategory === category.name ? null : category.name)}
                className="w-full p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
              >
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{category.icon}</span>
                  <span className="text-xl font-bold text-gray-900 dark:text-white">{category.name}</span>
                </div>
                <ChevronRight className={`w-6 h-6 text-gray-400 transition-transform ${
                  selectedCategory === category.name ? 'rotate-90' : ''
                }`} />
              </button>

              {selectedCategory === category.name && (
                <div className="px-6 pb-6 space-y-4">
                  {category.questions.map((item, qIdx) => (
                    <div key={qIdx} className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                      <h4 className="font-bold text-gray-900 dark:text-white mb-2">{item.q}</h4>
                      <p className="text-gray-600 dark:text-gray-400">{item.a}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Still need help?</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                Your Name
              </label>
              <input
                type="text"
                className="w-full p-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full p-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                Message
              </label>
              <textarea
                rows={5}
                className="w-full p-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg"
                placeholder="Describe your issue..."
              />
            </div>
            <button className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-all font-bold">
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
