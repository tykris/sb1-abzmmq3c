import { useState } from 'react';
import { Users, MessageSquare, RefreshCw, Heart, Send } from 'lucide-react';

interface PeerInteraction {
  id: string;
  peer: {
    name: string;
    avatar: string;
    id: string;
  };
  interactionType: 'cloned_your_look' | 'reviewed_your_content' | 'remixed_your_folder' | 'mentioned_you';
  details: string;
  count: number;
  timestamp: Date;
  contentPreview?: string;
}

export default function LOOPPeerReconnect() {
  const [interactions] = useState<PeerInteraction[]>([
    {
      id: '1',
      peer: {
        name: 'Chioma, Zainab, and Aisha',
        avatar: '👥',
        id: 'multiple',
      },
      interactionType: 'cloned_your_look',
      details: '3 people cloned your "Sustainable Afro-Futurism" look',
      count: 3,
      timestamp: new Date('2025-10-03T14:00:00'),
      contentPreview: '✨',
    },
    {
      id: '2',
      peer: {
        name: 'Nia Okonkwo',
        avatar: '👩🏾',
        id: 'nia_okonkwo',
      },
      interactionType: 'reviewed_your_content',
      details: 'Nia gave your "Lagos Minimalism" folder a 5-star review',
      count: 1,
      timestamp: new Date('2025-10-02T16:30:00'),
      contentPreview: '⭐',
    },
    {
      id: '3',
      peer: {
        name: 'Zara Designs',
        avatar: '👩🏽',
        id: 'zara_designs',
      },
      interactionType: 'remixed_your_folder',
      details: 'Zara remixed your "Desert Core" folder with 8 new items',
      count: 8,
      timestamp: new Date('2025-10-01T10:00:00'),
      contentPreview: '🎨',
    },
  ]);

  const getTypeConfig = (type: PeerInteraction['interactionType']) => {
    switch (type) {
      case 'cloned_your_look':
        return {
          icon: RefreshCw,
          color: 'from-blue-500 to-blue-600',
          actionText: 'Send Response Folder',
        };
      case 'reviewed_your_content':
        return {
          icon: Heart,
          color: 'from-blue-500 to-blue-600',
          actionText: 'Thank Them',
        };
      case 'remixed_your_folder':
        return {
          icon: Users,
          color: 'from-purple-500 to-purple-600',
          actionText: 'View Remix',
        };
      case 'mentioned_you':
        return {
          icon: MessageSquare,
          color: 'from-green-500 to-green-600',
          actionText: 'Reply',
        };
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-600 to-blue-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Peer Reconnect</h1>
            <p className="text-white/90">Reminds you of social threads & interactions</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">{interactions.length}</p>
            <p className="text-xs text-white/80">new interactions</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">
              {interactions.reduce((sum, i) => sum + i.count, 0)}
            </p>
            <p className="text-xs text-white/80">total actions</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">89%</p>
            <p className="text-xs text-white/80">response rate</p>
          </div>
        </div>
      </div>

      {/* What is Peer Reconnect */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">🧑‍🤝‍🧑 What is Peer Reconnect?</h2>
        <p className="text-gray-700 mb-4">
          Peer Reconnect highlights <span className="font-semibold">who cloned or reviewed your content</span>,
          making it easy to respond, thank, or engage. It turns passive interactions into active relationships.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <RefreshCw className="w-5 h-5 text-blue-600 mx-auto mb-1" />
            <p className="text-sm font-semibold text-blue-900">Clones</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <Heart className="w-5 h-5 text-blue-600 mx-auto mb-1" />
            <p className="text-sm font-semibold text-blue-900">Reviews</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-3 text-center">
            <Users className="w-5 h-5 text-purple-600 mx-auto mb-1" />
            <p className="text-sm font-semibold text-purple-900">Remixes</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3 text-center">
            <MessageSquare className="w-5 h-5 text-green-600 mx-auto mb-1" />
            <p className="text-sm font-semibold text-green-900">Mentions</p>
          </div>
        </div>
      </div>

      {/* Interactions */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-gray-900">Recent Peer Interactions</h2>
        {interactions.map((interaction) => {
          const config = getTypeConfig(interaction.interactionType);
          const Icon = config.icon;

          return (
            <div
              key={interaction.id}
              className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:border-purple-300 transition-colors"
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center text-3xl flex-shrink-0">
                  {interaction.peer.avatar}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{interaction.peer.name}</h3>
                      <p className="text-sm text-gray-700 mb-2">{interaction.details}</p>
                      <p className="text-xs text-gray-500">
                        {interaction.timestamp.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    {interaction.contentPreview && (
                      <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center text-2xl">
                        {interaction.contentPreview}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-4">
                    <button className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${config.color} text-white rounded-lg font-medium hover:shadow-lg transition-all`}>
                      <Icon className="w-4 h-4" />
                      <span>{config.actionText}</span>
                    </button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Suggested Action */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Send className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 mb-2">💡 Suggested: Send a Response Folder</h3>
            <p className="text-sm text-gray-700 mb-3">
              3 people cloned your look. Want to send a curated response folder showing how you styled it differently?
              This builds relationships and boosts your Style Voice™.
            </p>
            <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center gap-2">
              <Send className="w-4 h-4" />
              <span>Create Response Folder</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
