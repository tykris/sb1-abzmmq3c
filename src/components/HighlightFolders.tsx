import React, { useState } from 'react';
import { Folder, Users, Play, Image, MessageCircle, Calendar, Lock, CheckCircle, Eye, Plus } from 'lucide-react';

interface FolderContributor {
  id: string;
  name: string;
  avatar: string;
  mediaCount: number;
  facePinApproved: boolean;
}

interface MediaAsset {
  id: string;
  type: 'video' | 'image';
  thumbnailUrl: string;
  contributor: {
    name: string;
    avatar: string;
  };
  timestamp: string;
  facePinStatus: 'approved' | 'pending' | 'none';
  angle: string;
  replies: number;
}

interface HighlightFolder {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  host: {
    id: string;
    name: string;
    avatar: string;
    isVerified: boolean;
  };
  metadata: {
    topic: string;
    date: string;
    location: string;
    privacy: 'public' | 'private' | 'invite_only';
  };
  mediaAssets: MediaAsset[];
  subFolders: {
    id: string;
    name: string;
    mediaCount: number;
    icon: string;
  }[];
  contributors: FolderContributor[];
  stats: {
    totalMedia: number;
    totalViews: number;
    avgRating: number;
    facePinApprovals: number;
  };
  permissions: {
    canContribute: boolean;
    canView: boolean;
    requiresApproval: boolean;
  };
}

export const HighlightFolders: React.FC = () => {
  const [folders] = useState<HighlightFolder[]>([
    {
      id: 'folder_1',
      title: 'Sarah & James Wedding',
      description: 'Our special day through everyone\'s eyes',
      coverImage: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800',
      host: {
        id: 'host_1',
        name: 'Sarah Chen',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: false
      },
      metadata: {
        topic: 'Wedding',
        date: 'October 15, 2025',
        location: 'Napa Valley, CA',
        privacy: 'invite_only'
      },
      mediaAssets: [
        {
          id: 'media_1',
          type: 'video',
          thumbnailUrl: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400',
          contributor: {
            name: 'Emma Wilson',
            avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          timestamp: '2 hours ago',
          facePinStatus: 'approved',
          angle: 'Ceremony Entrance',
          replies: 12
        },
        {
          id: 'media_2',
          type: 'image',
          thumbnailUrl: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400',
          contributor: {
            name: 'Mike Roberts',
            avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          timestamp: '3 hours ago',
          facePinStatus: 'approved',
          angle: 'First Dance',
          replies: 8
        },
        {
          id: 'media_3',
          type: 'video',
          thumbnailUrl: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400',
          contributor: {
            name: 'Lisa Park',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          timestamp: '4 hours ago',
          facePinStatus: 'approved',
          angle: 'Reception Toast',
          replies: 15
        }
      ],
      subFolders: [
        { id: 'sub_1', name: 'Ceremony', mediaCount: 45, icon: '💒' },
        { id: 'sub_2', name: 'Reception', mediaCount: 67, icon: '🎉' },
        { id: 'sub_3', name: 'Candid Moments', mediaCount: 89, icon: '📸' },
        { id: 'sub_4', name: 'Guest Messages', mediaCount: 34, icon: '💌' }
      ],
      contributors: [
        {
          id: 'cont_1',
          name: 'Emma Wilson',
          avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
          mediaCount: 23,
          facePinApproved: true
        },
        {
          id: 'cont_2',
          name: 'Mike Roberts',
          avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
          mediaCount: 18,
          facePinApproved: true
        },
        {
          id: 'cont_3',
          name: 'Lisa Park',
          avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100',
          mediaCount: 31,
          facePinApproved: true
        }
      ],
      stats: {
        totalMedia: 235,
        totalViews: 8934,
        avgRating: 4.9,
        facePinApprovals: 212
      },
      permissions: {
        canContribute: false,
        canView: true,
        requiresApproval: true
      }
    },
    {
      id: 'folder_2',
      title: 'Coachella 2025 Squad',
      description: 'Festival vibes & memories with the crew',
      coverImage: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
      host: {
        id: 'host_2',
        name: 'Alex Martinez',
        avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=100',
        isVerified: true
      },
      metadata: {
        topic: 'Festival',
        date: 'April 12-14, 2025',
        location: 'Indio, CA',
        privacy: 'public'
      },
      mediaAssets: [
        {
          id: 'media_4',
          type: 'video',
          thumbnailUrl: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400',
          contributor: {
            name: 'Sofia Rodriguez',
            avatar: 'https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          timestamp: '1 day ago',
          facePinStatus: 'approved',
          angle: 'Main Stage View',
          replies: 34
        },
        {
          id: 'media_5',
          type: 'image',
          thumbnailUrl: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400',
          contributor: {
            name: 'David Kim',
            avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          timestamp: '1 day ago',
          facePinStatus: 'approved',
          angle: 'Festival Fashion',
          replies: 28
        }
      ],
      subFolders: [
        { id: 'sub_5', name: 'Day 1', mediaCount: 89, icon: '🎶' },
        { id: 'sub_6', name: 'Day 2', mediaCount: 102, icon: '🌵' },
        { id: 'sub_7', name: 'Day 3', mediaCount: 76, icon: '🎪' },
        { id: 'sub_8', name: 'Outfits', mediaCount: 45, icon: '👗' }
      ],
      contributors: [
        {
          id: 'cont_4',
          name: 'Sofia Rodriguez',
          avatar: 'https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&w=100',
          mediaCount: 67,
          facePinApproved: true
        },
        {
          id: 'cont_5',
          name: 'David Kim',
          avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100',
          mediaCount: 54,
          facePinApproved: true
        }
      ],
      stats: {
        totalMedia: 312,
        totalViews: 45678,
        avgRating: 4.7,
        facePinApprovals: 298
      },
      permissions: {
        canContribute: true,
        canView: true,
        requiresApproval: false
      }
    }
  ]);

  const [expandedFolder, setExpandedFolder] = useState<string | null>(null);

  const getPrivacyBadge = (privacy: string) => {
    switch (privacy) {
      case 'public':
        return { icon: Eye, color: 'bg-green-500', label: 'Public' };
      case 'invite_only':
        return { icon: Lock, color: 'bg-amber-500', label: 'Invite Only' };
      case 'private':
        return { icon: Lock, color: 'bg-red-500', label: 'Private' };
      default:
        return { icon: Users, color: 'bg-gray-500', label: 'Shared' };
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Folder className="w-6 h-6 text-cyan-500" />
            Highlight Folders
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Collaborative moments from multiple angles
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {folders.map((folder) => {
          const privacyBadge = getPrivacyBadge(folder.metadata.privacy);
          const PrivacyIcon = privacyBadge.icon;
          const isExpanded = expandedFolder === folder.id;

          return (
            <div
              key={folder.id}
              className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative aspect-[16/9]">
                <img
                  src={folder.coverImage}
                  alt={folder.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className="bg-cyan-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                    <Folder className="w-3 h-3" />
                    <span>FOLDER</span>
                  </div>
                  <div className={`${privacyBadge.color} text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1`}>
                    <PrivacyIcon className="w-3 h-3" />
                    <span>{privacyBadge.label}</span>
                  </div>
                </div>

                <div className="absolute top-4 right-4 bg-amber-600 px-3 py-1.5 rounded-full shadow-lg">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-white" />
                    <span className="text-sm font-bold text-white">
                      {folder.contributors.length} contributors
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src={folder.host.avatar}
                      alt={folder.host.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-white"
                    />
                    <div>
                      <p className="text-white font-bold text-sm flex items-center gap-1">
                        {folder.host.name}
                        {folder.host.isVerified && <CheckCircle className="w-3 h-3 text-blue-400" />}
                      </p>
                      <p className="text-white/80 text-xs">Host</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {folder.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {folder.description}
                </p>

                <div className="bg-cyan-50 dark:bg-cyan-900/20 p-3 rounded-2xl mb-3">
                  <div className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300">
                    <Calendar className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    <span className="font-semibold">{folder.metadata.date}</span>
                    <span>·</span>
                    <span>{folder.metadata.location}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">
                    Sub-Folders ({folder.subFolders.length})
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {folder.subFolders.map((subFolder) => (
                      <div
                        key={subFolder.id}
                        className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{subFolder.icon}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                              {subFolder.name}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {subFolder.mediaCount} items
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {isExpanded && (
                  <div className="space-y-3 mb-4 animate-fade-in">
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                      Recent Uploads
                    </h4>
                    <div className="space-y-2">
                      {folder.mediaAssets.map((media) => (
                        <div
                          key={media.id}
                          className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                        >
                          <div className="relative">
                            <img
                              src={media.thumbnailUrl}
                              alt={media.angle}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            {media.type === 'video' && (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <Play className="w-6 h-6 text-white drop-shadow-lg" />
                              </div>
                            )}
                            {media.facePinStatus === 'approved' && (
                              <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                              {media.angle}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <img
                                src={media.contributor.avatar}
                                alt={media.contributor.name}
                                className="w-4 h-4 rounded-full object-cover"
                              />
                              <p className="text-xs text-gray-600 dark:text-gray-400">
                                {media.contributor.name}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {media.timestamp}
                            </p>
                            <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400 mt-1">
                              <MessageCircle className="w-3 h-3" />
                              <span>{media.replies}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mt-4">
                      Top Contributors
                    </h4>
                    <div className="flex items-center gap-3 overflow-x-auto pb-2">
                      {folder.contributors.map((contributor) => (
                        <div
                          key={contributor.id}
                          className="flex flex-col items-center gap-1 min-w-[80px]"
                        >
                          <div className="relative">
                            <img
                              src={contributor.avatar}
                              alt={contributor.name}
                              className="w-14 h-14 rounded-full object-cover"
                            />
                            {contributor.facePinApproved && (
                              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </div>
                          <p className="text-xs font-semibold text-gray-900 dark:text-white text-center truncate w-full">
                            {contributor.name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {contributor.mediaCount} items
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-1">
                    <Image className="w-4 h-4" />
                    <span>{folder.stats.totalMedia} items</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>{folder.stats.totalViews.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>{folder.stats.facePinApprovals} approved</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setExpandedFolder(isExpanded ? null : folder.id)}
                    className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-full font-bold hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                  >
                    {isExpanded ? 'Hide Details' : 'View Folder'}
                  </button>
                  {folder.permissions.canContribute && (
                    <button className="flex-1 bg-cyan-500 text-white px-4 py-3 rounded-full font-bold hover:bg-cyan-600 transition-all flex items-center justify-center gap-2">
                      <Plus className="w-4 h-4" />
                      <span>Add Media</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
