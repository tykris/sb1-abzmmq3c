import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import ContentArchitectureDemo from '../components/ContentArchitectureDemo';
// import { BaliWorkcationUseCase } from '../components/BaliWorkcationUseCase';
import { Play } from 'lucide-react';

const ContentArchitecturePage: React.FC = () => {
  const [showUseCase, setShowUseCase] = useState(true);

  return (
    <div className="min-h-screen bg-white text-gray-900 pb-16 md:pb-0 md:pt-16">
      <PageHeader
        title="Content Contribution & Discovery Archive™"
        subtitle="Where every highlight finds its place — and purpose"
        onBack={() => window.history.back()}
      />
      
      <div className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Live Use Case Demo */}
        {/* {showUseCase && (
          <BaliWorkcationUseCase />
        )} */}

        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0 md:mr-6">
              <h2 className="text-xl font-bold text-white mb-2 flex items-center">
                <Folder className="h-6 w-6 text-blue-500 mr-2" />
                Content Architecture
              </h2>
              <p className="text-white/80 max-w-xl">
                Every highlight is traceable, searchable, shareable, and monetizable—forever.
                Explore how our content architecture enables powerful discovery and engagement.
              </p>
            </div>
            <div className="flex flex-col space-y-2">
              <div className="flex items-center text-white">
                <Tag className="h-5 w-5 text-blue-500 mr-2" />
                <span className="font-medium">FOL-LAGOS-WEDDING-2025-0001</span>
                <span className="mx-2">→</span>
                <span className="text-white/70">Folder ID</span>
              </div>
              <div className="flex items-center text-white">
                <Tag className="h-5 w-5 text-blue-500 mr-2" />
                <span className="font-medium">VID-FOL0001-CLIP003</span>
                <span className="mx-2">→</span>
                <span className="text-white/70">Video ID</span>
              </div>
              <div className="flex items-center text-white">
                <Tag className="h-5 w-5 text-blue-500 mr-2" />
                <span className="font-medium">CID-JAS-REDGOWN-0007</span>
                <span className="mx-2">→</span>
                <span className="text-white/70">Content ID</span>
              </div>
            </div>
          </div>
        </div>
        
        <ContentArchitectureDemo />
      </div>
    </div>
  );
};

// Add missing icons
const Folder = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
  </svg>
);

const Tag = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
    <path d="M7 7h.01" />
  </svg>
);

export default ContentArchitecturePage;