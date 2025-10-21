import React, { useState } from 'react';
import { Folder, Video, Tag, TrendingUp, Eye, Heart, Share2, ShoppingBag, Star, Users, ChevronDown, ChevronUp, ChevronRight, Info, ArrowRight, BarChart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DiscoveryService } from '../services/discoveryService';
import { DiscoveryFolder, DiscoveryVideo, FolderTag, VideoTag, ContentIdentifier } from '../types/discovery';
import FolderEngagementScore from './FolderEngagementScore';
import { useFolderEngagement } from '../hooks/useFolderEngagement';

const ContentArchitectureDemo: React.FC = () => {
  const navigate = useNavigate();
  const [folders, setFolders] = useState<DiscoveryFolder[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<DiscoveryFolder | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<DiscoveryVideo | null>(null);
  const [selectedContent, setSelectedContent] = useState<ContentIdentifier | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedSection, setExpandedSection] = useState<'folder' | 'video' | 'tag' | 'engagement' | null>(null);
  const { calculateEngagementScore } = useFolderEngagement();

  // Load folders on mount
  React.useEffect(() => {
    const loadFolders = async () => {
      setIsLoading(true);
      try {
        // Use the discovery service to search for folders
        const result = await DiscoveryService.search({
          page: 1,
          limit: 10,
          sort_by: 'engagement'
        });
        
        setFolders(result.folders);
        
        // Select the first folder by default
        if (result.folders.length > 0) {
          setSelectedFolder(result.folders[0]);
          
          // Select the first video by default
          if (result.folders[0].videos.length > 0) {
            setSelectedVideo(result.folders[0].videos[0]);
            
            // Select the first content item by default
            if (result.folders[0].videos[0].tagged_content.length > 0) {
              setSelectedContent(result.folders[0].videos[0].tagged_content[0]);
            }
          }
        }
      } catch (error) {
        console.error('Error loading folders:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadFolders();
  }, []);

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const toggleSection = (section: 'folder' | 'video' | 'tag' | 'engagement') => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 rounded-xl p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-2">Content Architecture</h2>
        <p className="text-gray-300">
          Explore the relationships between folders, videos, tags, and engagement metrics in our content architecture.
        </p>
      </div>

      {/* Entity Relationship Diagram */}
      <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 mb-8">
        <h3 className="text-white font-medium mb-4">Entity Relationships</h3>
        <div className="relative overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Diagram */}
            <svg width="100%" height="300" viewBox="0 0 800 300" className="mx-auto">
              {/* Folder Entity */}
              <rect x="100" y="50" width="150" height="80" rx="5" fill="#1E3A5F" stroke="#ff3998" strokeWidth="2" />
              <text x="175" y="85" textAnchor="middle" fill="white" fontWeight="bold">Folder</text>
              <text x="175" y="110" textAnchor="middle" fill="#B3B3B3" fontSize="12">Primary container</text>
              
              {/* Video Entity */}
              <rect x="400" y="50" width="150" height="80" rx="5" fill="#1E3A5F" stroke="#ff3998" strokeWidth="2" />
              <text x="475" y="85" textAnchor="middle" fill="white" fontWeight="bold">Video</text>
              <text x="475" y="110" textAnchor="middle" fill="#B3B3B3" fontSize="12">Linked to folder</text>
              
              {/* Tags Entity */}
              <rect x="250" y="200" width="150" height="80" rx="5" fill="#1E3A5F" stroke="#ff3998" strokeWidth="2" />
              <text x="325" y="235" textAnchor="middle" fill="white" fontWeight="bold">Tags</text>
              <text x="325" y="260" textAnchor="middle" fill="#B3B3B3" fontSize="12">Applied to both</text>
              
              {/* Engagement Entity */}
              <rect x="550" y="200" width="150" height="80" rx="5" fill="#1E3A5F" stroke="#ff3998" strokeWidth="2" />
              <text x="625" y="235" textAnchor="middle" fill="white" fontWeight="bold">Engagement Score</text>
              <text x="625" y="260" textAnchor="middle" fill="#B3B3B3" fontSize="12">Ranks folders</text>
              
              {/* Relationships */}
              <line x1="250" y1="90" x2="400" y2="90" stroke="#ff3998" strokeWidth="2" />
              <text x="325" y="75" textAnchor="middle" fill="white" fontSize="12">1:N</text>
              
              <line x1="175" y1="130" x2="250" y2="200" stroke="#ff3998" strokeWidth="2" />
              <text x="200" y="170" textAnchor="middle" fill="white" fontSize="12">1:N</text>
              
              <line x1="475" y1="130" x2="325" y2="200" stroke="#ff3998" strokeWidth="2" />
              <text x="400" y="170" textAnchor="middle" fill="white" fontSize="12">1:N</text>
              
              <line x1="175" y1="130" x2="550" y2="200" stroke="#ff3998" strokeWidth="2" />
              <text x="350" y="170" textAnchor="middle" fill="white" fontSize="12">1:1</text>
            </svg>
          </div>
        </div>
      </div>

      {/* Folder Section */}
      <div className="mb-6">
        <div 
          className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-4 cursor-pointer"
          onClick={() => toggleSection('folder')}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Folder className="h-6 w-6 text-blue-500 mr-2" />
              <h3 className="text-white font-medium">Folder Entity</h3>
            </div>
            <div className="flex items-center">
              <div className="bg-blue-500/20 text-blue-500 px-3 py-1 rounded-full text-sm mr-3">
                FOL-LAGOS-WEDDING-2025-0001
              </div>
              {expandedSection === 'folder' ? (
                <ChevronUp className="h-5 w-5 text-gray-400" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-400" />
              )}
            </div>
          </div>
        </div>
        
        {expandedSection === 'folder' && selectedFolder && (
          <div className="mt-2 bg-gray-800/30 rounded-xl p-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="aspect-video rounded-xl overflow-hidden mb-4">
                  <img
                    src={selectedFolder.cover_image}
                    alt={selectedFolder.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <h4 className="text-white font-medium mb-2">{selectedFolder.title}</h4>
                <p className="text-gray-300 text-sm mb-4">{selectedFolder.description}</p>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-400">
                    <Users className="h-4 w-4 mr-1" />
                    <span>User: {selectedFolder.user_id}</span>
                  </div>
                  <div className="flex items-center text-gray-400">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{formatDate(selectedFolder.created_at)}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-white font-medium mb-3">Folder Properties</h4>
                <div className="space-y-3">
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Folder ID</span>
                      <span className="text-white font-mono text-sm">{selectedFolder.folder_id}</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Videos</span>
                      <span className="text-white">{selectedFolder.videos.length}</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Tags</span>
                      <span className="text-white">{selectedFolder.tags.length}</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Engagement Score</span>
                      <span className="text-blue-500 font-bold">{selectedFolder.engagement.engagement_score}%</span>
                    </div>
                  </div>
                  
                  {selectedFolder.location && (
                    <div className="bg-gray-700/50 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Location</span>
                        <span className="text-white">{selectedFolder.location.name}</span>
                      </div>
                    </div>
                  )}
                  
                  {selectedFolder.cultural_context && (
                    <div className="bg-gray-700/50 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Cultural Context</span>
                        <span className="text-white">{selectedFolder.cultural_context.region}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Video Section */}
      <div className="mb-6">
        <div 
          className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-4 cursor-pointer"
          onClick={() => toggleSection('video')}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Video className="h-6 w-6 text-blue-500 mr-2" />
              <h3 className="text-white font-medium">Video Entity</h3>
            </div>
            <div className="flex items-center">
              <div className="bg-blue-500/20 text-blue-500 px-3 py-1 rounded-full text-sm mr-3">
                VID-FOL0001-CLIP003
              </div>
              {expandedSection === 'video' ? (
                <ChevronUp className="h-5 w-5 text-gray-400" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-400" />
              )}
            </div>
          </div>
        </div>
        
        {expandedSection === 'video' && selectedVideo && (
          <div className="mt-2 bg-gray-800/30 rounded-xl p-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="aspect-video rounded-xl overflow-hidden mb-4 relative">
                  <img
                    src={selectedVideo.thumbnail}
                    alt={selectedVideo.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-blue-500/80 rounded-full p-4">
                      <Play className="h-8 w-8 text-white" fill="white" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/75 text-white text-xs px-2 py-1 rounded-full">
                    {Math.floor(selectedVideo.duration / 60)}:{(selectedVideo.duration % 60).toString().padStart(2, '0')}
                  </div>
                </div>
                
                <h4 className="text-white font-medium mb-2">{selectedVideo.title}</h4>
                {selectedVideo.description && (
                  <p className="text-gray-300 text-sm mb-4">{selectedVideo.description}</p>
                )}
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-400">
                    <Eye className="h-4 w-4 mr-1" />
                    <span>{formatNumber(selectedVideo.views)} views</span>
                  </div>
                  <div className="flex items-center text-gray-400">
                    <Tag className="h-4 w-4 mr-1" />
                    <span>{selectedVideo.tags.length} tags</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-white font-medium mb-3">Video Properties</h4>
                <div className="space-y-3">
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Video ID</span>
                      <span className="text-white font-mono text-sm">{selectedVideo.video_id}</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Folder ID</span>
                      <span className="text-white font-mono text-sm">{selectedVideo.folder_id}</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Sequence Number</span>
                      <span className="text-white">{selectedVideo.sequence_number}</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Duration</span>
                      <span className="text-white">{selectedVideo.duration} seconds</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Tagged Content</span>
                      <span className="text-white">{selectedVideo.tagged_content.length} items</span>
                    </div>
                  </div>
                  
                  {selectedVideo.tagged_content.length > 0 && (
                    <div className="bg-blue-500/10 rounded-lg p-3">
                      <h5 className="text-white text-sm font-medium mb-2">Tagged Content Example</h5>
                      <div className="bg-gray-700/50 rounded-lg p-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-400">Content ID</span>
                          <span className="text-white font-mono">{selectedVideo.tagged_content[0].content_id}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs mt-1">
                          <span className="text-gray-400">Timestamp</span>
                          <span className="text-white">
                            {selectedVideo.tagged_content[0].timestamp_start}s - {selectedVideo.tagged_content[0].timestamp_end}s
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tags Section */}
      <div className="mb-6">
        <div 
          className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-4 cursor-pointer"
          onClick={() => toggleSection('tag')}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Tag className="h-6 w-6 text-blue-500 mr-2" />
              <h3 className="text-white font-medium">Tag Entities</h3>
            </div>
            <div className="flex items-center">
              <div className="bg-blue-500/20 text-blue-500 px-3 py-1 rounded-full text-sm mr-3">
                Folder & Video Tags
              </div>
              {expandedSection === 'tag' ? (
                <ChevronUp className="h-5 w-5 text-gray-400" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-400" />
              )}
            </div>
          </div>
        </div>
        
        {expandedSection === 'tag' && selectedFolder && (
          <div className="mt-2 bg-gray-800/30 rounded-xl p-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-white font-medium mb-3">Folder Tags</h4>
                <div className="space-y-3">
                  {selectedFolder.tags.map(tag => (
                    <div key={tag.id} className="bg-gray-700/50 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-white font-medium">{tag.tag_value}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${
                          tag.tag_type === 'wardrobe' ? 'bg-blue-500/20 text-blue-500' :
                          tag.tag_type === 'mood' ? 'bg-purple-500/20 text-purple-500' :
                          tag.tag_type === 'location' ? 'bg-green-500/20 text-green-500' :
                          tag.tag_type === 'brand' ? 'bg-yellow-500/20 text-yellow-500' :
                          'bg-blue-500/20 text-blue-500'
                        }`}>
                          {tag.tag_type}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-400">Tag ID</span>
                        <span className="text-white font-mono">{tag.id}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs mt-1">
                        <span className="text-gray-400">Created</span>
                        <span className="text-white">{formatDate(tag.created_at)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-white font-medium mb-3">Video Tags</h4>
                <div className="space-y-3">
                  {selectedVideo && selectedVideo.tags.map(tag => (
                    <div key={tag.id} className="bg-gray-700/50 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-white font-medium">{tag.tag_value}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${
                          tag.tag_type === 'wardrobe' ? 'bg-blue-500/20 text-blue-500' :
                          tag.tag_type === 'mood' ? 'bg-purple-500/20 text-purple-500' :
                          tag.tag_type === 'location' ? 'bg-green-500/20 text-green-500' :
                          tag.tag_type === 'brand' ? 'bg-yellow-500/20 text-yellow-500' :
                          'bg-blue-500/20 text-blue-500'
                        }`}>
                          {tag.tag_type}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-400">Tag ID</span>
                        <span className="text-white font-mono">{tag.id}</span>
                      </div>
                      {tag.timestamp !== undefined && (
                        <div className="flex items-center justify-between text-xs mt-1">
                          <span className="text-gray-400">Timestamp</span>
                          <span className="text-white">{tag.timestamp}s</span>
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {(!selectedVideo || selectedVideo.tags.length === 0) && (
                    <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                      <Tag className="h-8 w-8 text-gray-500 mx-auto mb-2" />
                      <p className="text-gray-400">No video tags available</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Engagement Score Section */}
      <div className="mb-6">
        <div 
          className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-4 cursor-pointer"
          onClick={() => toggleSection('engagement')}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <BarChart className="h-6 w-6 text-blue-500 mr-2" />
              <h3 className="text-white font-medium">Folder Engagement Score</h3>
            </div>
            <div className="flex items-center">
              <div className="bg-blue-500/20 text-blue-500 px-3 py-1 rounded-full text-sm mr-3">
                Dynamic Ranking Metric
              </div>
              {expandedSection === 'engagement' ? (
                <ChevronUp className="h-5 w-5 text-gray-400" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-400" />
              )}
            </div>
          </div>
        </div>
        
        {expandedSection === 'engagement' && selectedFolder && (
          <div className="mt-2 bg-gray-800/30 rounded-xl p-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-white font-medium mb-3">Engagement Metrics</h4>
                <div className="space-y-3">
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-gray-400">Views</span>
                      <span className="text-white">{formatNumber(selectedFolder.engagement.views)}</span>
                    </div>
                    <div className="h-2 bg-gray-600 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${Math.min(selectedFolder.engagement.views / 50000 * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-gray-400">Saves</span>
                      <span className="text-white">{formatNumber(selectedFolder.engagement.saves)}</span>
                    </div>
                    <div className="h-2 bg-gray-600 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${Math.min(selectedFolder.engagement.saves / 10000 * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-gray-400">Shares</span>
                      <span className="text-white">{formatNumber(selectedFolder.engagement.shares)}</span>
                    </div>
                    <div className="h-2 bg-gray-600 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-purple-500 rounded-full"
                        style={{ width: `${Math.min(selectedFolder.engagement.shares / 5000 * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-gray-400">Purchases</span>
                      <span className="text-white">{formatNumber(selectedFolder.engagement.purchases)}</span>
                    </div>
                    <div className="h-2 bg-gray-600 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-green-500 rounded-full"
                        style={{ width: `${Math.min(selectedFolder.engagement.purchases / 1000 * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-white font-medium mb-3">Overall Score</h4>
                <div className="bg-gray-700/50 rounded-lg p-6">
                  <div className="flex items-center justify-center mb-4">
                    <div className="relative">
                      <svg className="w-32 h-32">
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          fill="none"
                          stroke="#374151"
                          strokeWidth="16"
                        />
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          fill="none"
                          stroke="#ff3998"
                          strokeWidth="16"
                          strokeDasharray="352"
                          strokeDashoffset={352 - (352 * selectedFolder.engagement.engagement_score / 100)}
                          transform="rotate(-90 64 64)"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-bold text-white">{selectedFolder.engagement.engagement_score}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <h5 className="text-white font-medium mb-1">Engagement Score</h5>
                    <p className="text-gray-400 text-sm">
                      This score determines folder ranking in discovery feeds and trend maps.
                    </p>
                  </div>
                </div>
                
                <div className="bg-blue-500/10 rounded-lg p-4 mt-4 flex items-start">
                  <Info className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-blue-500 font-medium mb-1">How is this calculated?</p>
                    <p className="text-gray-300 text-sm">
                      The engagement score is a weighted average of views, saves, shares, purchases, and peer recommendations.
                      Higher weights are given to metrics that indicate deeper engagement.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Folder Selection */}
      <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-4 mb-6">
        <h3 className="text-white font-medium mb-3">Explore Content Architecture</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {folders.map(folder => (
            <div
              key={folder.folder_id}
              className={`bg-gray-700/50 rounded-lg p-4 cursor-pointer transition-all duration-300 hover:bg-gray-600/50 ${
                selectedFolder?.folder_id === folder.folder_id ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => {
                setSelectedFolder(folder);
                if (folder.videos.length > 0) {
                  setSelectedVideo(folder.videos[0]);
                  if (folder.videos[0].tagged_content.length > 0) {
                    setSelectedContent(folder.videos[0].tagged_content[0]);
                  } else {
                    setSelectedContent(null);
                  }
                } else {
                  setSelectedVideo(null);
                  setSelectedContent(null);
                }
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-white font-medium">{folder.title}</h4>
                <div className="bg-blue-500/20 text-blue-500 px-2 py-0.5 rounded-full text-xs">
                  {folder.engagement.engagement_score}% Score
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-gray-400">
                  <Video className="h-4 w-4 mr-1" />
                  <span>{folder.videos.length} videos</span>
                </div>
                <div className="flex items-center text-gray-400">
                  <Tag className="h-4 w-4 mr-1" />
                  <span>{folder.tags.length} tags</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div>
            <h3 className="text-white font-bold text-lg mb-2">Explore the Discovery System</h3>
            <p className="text-gray-300 mb-4 md:mb-0">
              See how folders, videos, tags, and engagement scores work together in our discovery system.
            </p>
          </div>
          <button
            onClick={() => navigate('/discovery')}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium flex items-center"
          >
            Go to Discovery
            <ArrowRight className="h-5 w-5 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Add missing icons
const Play = (props: any) => (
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
    <polygon points="5 3 19 12 5 21 5 3"></polygon>
  </svg>
);

const Calendar = (props: any) => (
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
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

export default ContentArchitectureDemo;