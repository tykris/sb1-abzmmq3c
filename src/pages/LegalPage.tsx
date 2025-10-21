import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Shield, Scale, Eye, Award, ChevronDown } from 'lucide-react';

export default function LegalPage() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const sections = [
    {
      id: 'terms',
      title: 'Terms of Service',
      icon: FileText,
      color: 'blue',
      content: `Last updated: October 2025

Welcome to FinePOSEY. By using our platform, you agree to these terms.

1. Account Registration
You must be 13 years or older to create an account. You are responsible for maintaining the security of your account.

2. Content Ownership
You retain all rights to content you create. By posting, you grant FinePOSEY a license to display and distribute your content.

3. Clone Attribution
When cloning content, you must maintain proper attribution to original creators. Revenue sharing applies per our monetization policies.

4. Prohibited Content
No hate speech, illegal content, or violations of intellectual property rights.

5. Termination
We reserve the right to suspend or terminate accounts that violate these terms.`
    },
    {
      id: 'privacy',
      title: 'Privacy Policy',
      icon: Shield,
      color: 'green',
      content: `Last updated: October 2025

Your privacy is important to us.

Data We Collect:
- Profile information (name, email, preferences)
- Content you create and interact with
- Taste profile data for personalization
- Face Pin biometric data (with explicit consent)
- Location data (if enabled)

How We Use Data:
- Personalize your experience with Taste AI
- Enable commerce and earnings
- Improve platform features
- Ensure safety and security

Data Sharing:
- We do not sell your data
- Face Pin data requires explicit consent for each use
- Third-party integrations follow strict privacy standards

Your Rights:
- Access your data anytime
- Export your data
- Delete your account and data
- Control Face Pin permissions`
    },
    {
      id: 'licensing',
      title: 'Content Licensing',
      icon: Award,
      color: 'purple',
      content: `Last updated: October 2025

FinePOSEY offers flexible content licensing options.

Standard License:
- Free for personal, non-commercial cloning
- Original creator receives attribution
- Revenue sharing: 70% creator, 30% platform

Premium License:
- Commercial use allowed
- Negotiable terms with creators
- Higher revenue share options available

Face Pin Licensing:
- Every face appearance requires explicit consent
- Royalty payments for face usage
- Revocable permissions at any time

Style Node NFTs:
- Blockchain-verified ownership
- Transferable rights
- Perpetual royalties on usage`
    },
    {
      id: 'dmca',
      title: 'DMCA & Copyright',
      icon: Scale,
      color: 'red',
      content: `Last updated: October 2025

We respect intellectual property rights.

Copyright Infringement:
If you believe content infringes your copyright, contact: legal@fineposey.com

Required Information:
- Your contact information
- Description of copyrighted work
- URL of infringing content
- Good faith statement
- Physical or electronic signature

Counter-Notices:
If your content was removed, you may file a counter-notice if you believe it was done in error.

Repeat Infringers:
Accounts with multiple violations may be terminated.`
    },
    {
      id: 'community',
      title: 'Community Guidelines',
      icon: Eye,
      color: 'yellow',
      content: `Last updated: October 2025

Be respectful. Be authentic. Be creative.

Encouraged:
✓ Original, creative content
✓ Respectful collaboration
✓ Proper attribution
✓ Constructive feedback
✓ Cultural sensitivity

Prohibited:
✗ Harassment or bullying
✗ Hate speech or discrimination
✗ Misinformation
✗ Spam or manipulation
✗ Unauthorized use of others' likenesses

Cultural Sensitivity:
- Respect cultural traditions and practices
- Consult cultural ambassadors when needed
- Listen to feedback from affected communities

Consequences:
Violations may result in content removal, account suspension, or termination.`
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30',
      green: 'text-green-600 bg-green-100 dark:bg-green-900/30',
      purple: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30',
      red: 'text-red-600 bg-red-100 dark:bg-red-900/30',
      yellow: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-center gap-3">
            <Scale className="w-12 h-12 text-blue-600" />
            Legal & Terms
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Transparency in our policies and your rights
          </p>
        </div>

        {/* Legal Sections */}
        <div className="space-y-4">
          {sections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                  className="w-full p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${getColorClasses(section.color)} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xl font-bold text-gray-900 dark:text-white">{section.title}</span>
                  </div>
                  <ChevronDown className={`w-6 h-6 text-gray-400 transition-transform ${
                    expandedSection === section.id ? 'rotate-180' : ''
                  }`} />
                </button>

                {expandedSection === section.id && (
                  <div className="px-6 pb-6">
                    <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-lg">
                      <pre className="whitespace-pre-wrap text-gray-700 dark:text-gray-300 font-sans text-sm leading-relaxed">
                        {section.content}
                      </pre>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Contact */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-2">Questions about our policies?</h3>
          <p className="mb-6 text-white/90">Our legal team is here to help</p>
          <a
            href="mailto:legal@fineposey.com"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all"
          >
            Contact Legal Team
          </a>
        </div>
      </div>
    </div>
  );
}
