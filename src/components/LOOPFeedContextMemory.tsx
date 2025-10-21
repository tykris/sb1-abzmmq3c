import { useState } from 'react';
import { Clock, MessageSquare, Folder, Users, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

interface MemoryConnection {
  type: 'thread' | 'folder' | 'creator' | 'style';
  title: string;
  timestamp: Date;
  relevance: number;
}

interface LOOPContextProps {
  contentId: string;
  memoryConnections: MemoryConnection[];
}

export default function LOOPFeedContextMemory({ contentId, memoryConnections }: LOOPContextProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (memoryConnections.length === 0) return null;

  const primaryConnection = memoryConnections[0];
  const additionalCount = memoryConnections.length - 1;

  const getConnectionIcon = (type: string) => {
    switch (type) {
      case 'thread':
        return MessageSquare;
      case 'folder':
        return Folder;
      case 'creator':
        return Users;
      case 'style':
        return Sparkles;
      default:
        return Clock;
    }
  };

  const getConnectionLabel = (type: string) => {
    switch (type) {
      case 'thread':
        return 'From a conversation you joined';
      case 'folder':
        return 'Related to your folder';
      case 'creator':
        return 'Creator you\'ve followed';
      case 'style':
        return 'Style you loved before';
      default:
        return 'From your memory';
    }
  };

  const PrimaryIcon = getConnectionIcon(primaryConnection.type);

  return (
    <div className="bg-gradient-to-r from-purple-50 via-purple-50 to-blue-50 border border-purple-200 rounded-lg mb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/50 transition-colors rounded-lg"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
            <Clock className="w-4 h-4 text-white" />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-purple-900">
              {getConnectionLabel(primaryConnection.type)}
            </p>
            <p className="text-xs text-purple-700">
              {primaryConnection.title}
              {additionalCount > 0 && ` + ${additionalCount} more connection${additionalCount > 1 ? 's' : ''}`}
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-purple-600" />
        ) : (
          <ChevronDown className="w-5 h-5 text-purple-600" />
        )}
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 space-y-2">
          <div className="h-px bg-purple-200 mb-3" />
          {memoryConnections.map((connection, index) => {
            const Icon = getConnectionIcon(connection.type);
            const timeAgo = formatTimeAgo(connection.timestamp);

            return (
              <div
                key={index}
                className="flex items-start gap-3 p-2 bg-white/60 rounded-lg"
              >
                <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-blue-400 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-3 h-3 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{connection.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-600">{timeAgo}</span>
                    <span className="text-xs text-gray-400">•</span>
                    <div className="flex items-center gap-1">
                      <div className="w-12 bg-gray-200 rounded-full h-1.5">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-blue-500 h-1.5 rounded-full"
                          style={{ width: `${connection.relevance * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-600">
                        {Math.round(connection.relevance * 100)}% match
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="mt-3 p-3 bg-white/80 rounded-lg border border-purple-100">
            <p className="text-xs text-purple-800">
              <span className="font-semibold">Why you're seeing this:</span> LOOP™ analyzed your memory graph
              and found these connections from your cultural journey. Your feed evolves with you.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 604800)}w ago`;
  if (seconds < 31536000) return `${Math.floor(seconds / 2592000)}mo ago`;
  return `${Math.floor(seconds / 31536000)}y ago`;
}
