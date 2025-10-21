import React, { useEffect, useState } from 'react';
import { MessageCircle, Users } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface LiveConversation {
  id: string;
  topic: string;
  description: string;
  tags: string[];
  host_id: string;
  host_name: string;
  host_avatar: string;
  participant_count: number;
  is_active: boolean;
  started_at: string;
}

interface LiveConversationsSectionProps {
  feedId: string;
  compact?: boolean;
}

const LiveConversationsSection: React.FC<LiveConversationsSectionProps> = ({ feedId, compact = false }) => {
  const [conversations, setConversations] = useState<LiveConversation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConversations();
    const interval = setInterval(loadConversations, 15000);
    return () => clearInterval(interval);
  }, [feedId]);

  const loadConversations = async () => {
    try {
      const { data, error } = await supabase
        .from('taste_feed_conversations')
        .select('*')
        .eq('feed_id', feedId)
        .eq('is_active', true)
        .order('participant_count', { ascending: false })
        .limit(3);

      if (error) throw error;

      if (data && data.length > 0) {
        setConversations(data);
      } else {
        const mockConversations: LiveConversation[] = [
          {
            id: `mock_conv_1_${feedId}`,
            topic: 'Best sustainable fashion brands?',
            description: 'Discussing eco-friendly clothing options',
            tags: ['sustainable', 'fashion'],
            host_id: 'host_1',
            host_name: 'Emma Rodriguez',
            host_avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
            participant_count: 12,
            is_active: true,
            started_at: new Date(Date.now() - 1800000).toISOString()
          },
          {
            id: `mock_conv_2_${feedId}`,
            topic: 'Summer travel destinations 2024',
            description: 'Planning summer trips together',
            tags: ['travel', 'summer'],
            host_id: 'host_2',
            host_name: 'Marcus Johnson',
            host_avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
            participant_count: 8,
            is_active: true,
            started_at: new Date(Date.now() - 3600000).toISOString()
          }
        ];
        setConversations(mockConversations);
      }
    } catch (error) {
      console.error('Error loading conversations:', error);
      const mockConversations: LiveConversation[] = [
        {
          id: `mock_conv_1_${feedId}`,
          topic: 'Best sustainable fashion brands?',
          description: 'Discussing eco-friendly clothing options',
          tags: ['sustainable', 'fashion'],
          host_id: 'host_1',
          host_name: 'Emma Rodriguez',
          host_avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
          participant_count: 12,
          is_active: true,
          started_at: new Date(Date.now() - 1800000).toISOString()
        },
        {
          id: `mock_conv_2_${feedId}`,
          topic: 'Summer travel destinations 2024',
          description: 'Planning summer trips together',
          tags: ['travel', 'summer'],
          host_id: 'host_2',
          host_name: 'Marcus Johnson',
          host_avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
          participant_count: 8,
          is_active: true,
          started_at: new Date(Date.now() - 3600000).toISOString()
        }
      ];
      setConversations(mockConversations);
    } finally {
      setLoading(false);
    }
  };

  const getTimeSince = (timestamp: string) => {
    const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-2">
        {[1, 2].map(i => (
          <div key={i} className={compact ? "h-12 bg-gray-200 dark:bg-gray-800 rounded-lg" : "h-16 bg-gray-200 dark:bg-gray-800 rounded-lg"} />
        ))}
      </div>
    );
  }

  if (conversations.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      {conversations.map((conversation) => (
        <button
          key={conversation.id}
          className={`w-full text-left ${compact ? 'p-2' : 'p-3'} bg-gray-50/50 dark:bg-gray-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors tesla-transition group`}
        >
          <div className="flex items-center gap-3">
            <div className="relative flex-shrink-0">
              <img
                src={conversation.host_avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(conversation.host_name)}`}
                alt={conversation.host_name}
                className={compact ? "w-10 h-10 rounded-full object-cover" : "w-12 h-12 rounded-full object-cover"}
              />
              <div className={`absolute -bottom-0.5 -right-0.5 ${compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} bg-green-500 border-2 border-white dark:border-gray-900 rounded-full animate-pulse`} />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="font-semibold text-gray-900 dark:text-white truncate text-sm">
                  {conversation.topic}
                </h3>
              </div>

              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-xs">
                  <Users className="w-3.5 h-3.5" />
                  <span>{conversation.participant_count} active</span>
                </div>

                {conversation.tags && conversation.tags.length > 0 && (
                  <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-xs">
                    {conversation.tags[0]}
                  </span>
                )}
              </div>
            </div>

            <div className="flex-shrink-0">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default LiveConversationsSection;
