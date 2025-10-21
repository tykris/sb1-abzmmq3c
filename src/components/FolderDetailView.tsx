import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Tag, MapPin, Calendar, Users, Eye, Heart, Share2, Bookmark, MessageCircle, Play, Pause, Sparkles, Star, Globe, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import { DiscoveryService } from '../services/discoveryService';
import { DiscoveryFolder, DiscoveryVideo } from '../types/discovery';

const FolderDetailView: React.FC = () => {
  const { folderId } = useParams<{ folderId: string }>();
  const navigate = useNavigate();
  const [folder, setFolder] = useState<DiscoveryFolder | null>(null);
  const [relatedFolders, setRelatedFolders] = useState<DiscoveryFolder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [showCulturalContext, setShowCulturalContext] = useState(false);
  const [showFolderIdTooltip, setShowFolderIdTooltip] = useState(false);

  useEffect(() => {
    const loadFolder = async () => {
      if (!folderId) return;
      
      setIsLoading(true);
      try {
        const folderData = await DiscoveryService.getFolderById(folderId);
        if (folderData) {
          setFolder(folderData);
          
          // Load related folders
          const related = await DiscoveryService.getRelatedFolders(folderId, 3);
          setRelatedFolders(related);
        }
      } catch (error) {
        console.error('Error loading folder:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadFolder();
  }, [folderId]);

  const handleVideoSelect = (index: number) => {
    setActiveVideoIndex(index);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleShare = () => {
    // Generate a shareable link with the folder ID
    const shareUrl = `${window.location.origin}/discovery/folder/${folderId}`;
    
    // In a real app, this would open a share dialog or copy to clipboard
    navigator.clipboard.writeText(shareUrl)
      .then(() => {
        alert('Link copied to clipboard!');
      })
      .catch(err => {
        console.error('Failed to copy link:', err);
      });
  };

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

  // Find active tags based on current time
  const getActiveTagsAtCurrentTime = () => {
    if (!folder) return [];
    
    return folder.tags;
  };

  const activeTags = getActiveTagsAtCurrentTime();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-black">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!folder) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4">
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-full p-6 mb-4">
          <Bookmark className="h-12 w-12 text-blue-500" />
        </div>
        <h2 className="text-xl font-bold mb-2">Folder Not Found</h2>
        <p className="text-gray-400 mb-6 text-center">
          The folder you're looking for doesn't exist or has been removed.
        </p>
        <button
          onClick={() => navigate('/discovery')}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium"
        >
          Back to Discovery
        </button>
      </div>
    );
  }

  const activeVideo = folder.videos[activeVideoIndex];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="sticky top-0 bg-black/95 backdrop-blur-lg z-20 p-4 border-b border-gray-800">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => navigate(-1)}
              className="mr-4 text-gray-400 hover:text-white"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <div>
              <h1 className="text-xl font-bold">{folder.title}</h1>
              <div className="flex items-center text-sm text-gray-400">
                <span>@{folder.user_id.split('-')[2].toLowerCase()}</span>
                {folder.location && (
                  <>
                    <span className="mx-2">•</span>
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{folder.location.name}</span>
                  </>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={handleSave}
              className={`p-2 rounded-full ${isSaved ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
            >
              <Bookmark className="h-5 w-5" />
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-gray-800 text-gray-400 hover:text-white"
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4">
        {/* Main Video Player */}
        {activeVideo && (
          <div className="mb-6">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-900">
              {/* In a real app, this would be a video player */}
              <img
                src={activeVideo.thumbnail}
                alt={activeVideo.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button 
                  className="bg-blue-500/80 hover:bg-blue-500 rounded-full p-4 transition-colors"
                  onClick={() => navigate(`/discovery/video/${activeVideo.video_id}`)}
                >
                  <Play className="h-8 w-8 text-white" fill="white" />
                </button>
              </div>
              
              {/* Video Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <h2 className="text-white font-bold text-lg mb-1">{activeVideo.title}</h2>
                {activeVideo.description && (
                  <p className="text-gray-300 text-sm mb-2">{activeVideo.description}</p>
                )}
                <div className="flex items-center text-sm text-gray-300">
                  <Eye className="h-4 w-4 mr-1" />
                  <span>{formatNumber(activeVideo.views)} views</span>
                  <span className="mx-2">•</span>
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{formatDate(activeVideo.created_at)}</span>
                </div>
              </div>
              
              {/* Video ID Badge */}
              <div className="absolute top-2 right-2 bg-black/75 rounded-full px-2 py-1 text-xs text-white">
                {activeVideo.video_id}
              </div>
            </div>
            
            {/* Video Tags */}
            <div className="mt-4 flex flex-wrap gap-2">
              {activeVideo.tags.map(tag => (
                <div
                  key={tag.id}
                  className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm flex items-center"
                >
                  {tag.tag_type === 'wardrobe' && <Tag className="h-4 w-4 mr-1" />}
                  {tag.tag_type === 'mood' && <Heart className="h-4 w-4 mr-1" />}
                  {tag.tag_type === 'location' && <MapPin className="h-4 w-4 mr-1" />}
                  {tag.tag_type === 'brand' && <Star className="h-4 w-4 mr-1" />}
                  {tag.tag_type === 'vibe' && <Sparkles className="h-4 w-4 mr-1" />}
                  {tag.tag_value}
                  {tag.timestamp && (
                    <span className="ml-1 text-xs text-gray-500">
                      @{Math.floor(tag.timestamp / 60)}:{(tag.timestamp % 60).toString().padStart(2, '0')}
                    </span>
                  )}
                </div>
              ))}
            </div>
            
            {/* Tagged Content */}
            {activeVideo.tagged_content.length > 0 && (
              <div className="mt-4">
                <h3 className="text-white font-medium mb-2 flex items-center">
                  <Tag className="h-5 w-5 text-blue-500 mr-2" />
                  Tagged Items
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {activeVideo.tagged_content.map(content => (
                    <div
                      key={content.content_id}
                      className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-3"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-blue-500 text-sm">{content.content_id}</span>
                        <span className="text-gray-400 text-xs">
                          {Math.floor(content.timestamp_start / 60)}:{(content.timestamp_start % 60).toString().padStart(2, '0')}
                        </span>
                      </div>
                      <div className="text-white text-sm">{content.type}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Video Thumbnails */}
        <div className="mb-8">
          <h3 className="text-white font-medium mb-3">All Videos in this Folder</h3>
          <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
            {folder.videos.map((video, index) => (
              <div
                key={video.video_id}
                className={`relative aspect-video rounded-lg overflow-hidden cursor-pointer ${
                  index === activeVideoIndex ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => handleVideoSelect(index)}
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <Play className="h-8 w-8 text-white" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                  <p className="text-white text-xs font-medium truncate">{video.title}</p>
                </div>
                <div className="absolute top-1 right-1 bg-black/75 rounded-full px-1.5 py-0.5 text-xs text-white">
                  {Math.floor(video.duration / 60)}:{(video.duration % 60).toString().padStart(2, '0')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Folder Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2 bg-gray-900/50 backdrop-blur-lg rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-medium">About this Folder</h3>
              <div 
                className="relative cursor-pointer group"
                onMouseEnter={() => setShowFolderIdTooltip(true)}
                onMouseLeave={() => setShowFolderIdTooltip(false)}
              >
                <div className="bg-gray-800 text-blue-500 px-3 py-1 rounded-full text-sm font-mono">
                  {folder.folder_id}
                </div>
                {showFolderIdTooltip && (
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-black/90 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    Unique Folder ID
                  </div>
                )}
              </div>
            </div>
            <p className="text-gray-300 mb-4">{folder.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {folder.tags.map(tag => (
                <div
                  key={tag.id}
                  className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm flex items-center"
                >
                  {tag.tag_type === 'wardrobe' && <Tag className="h-4 w-4 mr-1" />}
                  {tag.tag_type === 'mood' && <Heart className="h-4 w-4 mr-1" />}
                  {tag.tag_type === 'location' && <MapPin className="h-4 w-4 mr-1" />}
                  {tag.tag_type === 'brand' && <Star className="h-4 w-4 mr-1" />}
                  {tag.tag_type === 'vibe' && <Sparkles className="h-4 w-4 mr-1" />}
                  {tag.tag_value}
                </div>
              ))}
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-gray-400">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{formatDate(folder.created_at)}</span>
                </div>
                <div className="flex items-center text-gray-400">
                  <Users className="h-4 w-4 mr-1" />
                  <span>@{folder.user_id.split('-')[2].toLowerCase()}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            {/* Engagement Stats */}
            <div className="bg-gray-900/50 backdrop-blur-lg rounded-xl p-4">
              <h3 className="text-white font-medium mb-3 flex items-center">
                <Sparkles className="h-5 w-5 text-blue-500 mr-2" />
                Engagement
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="text-blue-500 font-bold text-lg">{formatNumber(folder.engagement.views)}</div>
                  <div className="text-gray-400 text-sm">Views</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="text-blue-500 font-bold text-lg">{formatNumber(folder.engagement.saves)}</div>
                  <div className="text-gray-400 text-sm">Saves</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="text-blue-500 font-bold text-lg">{formatNumber(folder.engagement.shares)}</div>
                  <div className="text-gray-400 text-sm">Shares</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="text-blue-500 font-bold text-lg">{formatNumber(folder.engagement.purchases)}</div>
                  <div className="text-gray-400 text-sm">Purchases</div>
                </div>
              </div>
              <div className="mt-3 bg-gray-800/50 rounded-lg p-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-400 text-sm">Engagement Score</span>
                  <span className="text-blue-500 font-bold">{folder.engagement.engagement_score}%</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${folder.engagement.engagement_score}%` }}
                  />
                </div>
              </div>
            </div>
            
            {/* Cultural Context */}
            {folder.cultural_context && (
              <div className="bg-gray-900/50 backdrop-blur-lg rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-white font-medium flex items-center">
                    <Globe className="h-5 w-5 text-blue-500 mr-2" />
                    Cultural Context
                  </h3>
                  <button
                    onClick={() => setShowCulturalContext(!showCulturalContext)}
                    className="text-gray-400 hover:text-white"
                  >
                    {showCulturalContext ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </button>
                </div>
                
                {showCulturalContext ? (
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-gray-400 text-xs mb-1">Region</h4>
                      <div className="text-white">{folder.cultural_context.region}</div>
                    </div>
                    
                    {folder.cultural_context.traditions.length > 0 && (
                      <div>
                        <h4 className="text-gray-400 text-xs mb-1">Traditions</h4>
                        <div className="flex flex-wrap gap-2">
                          {folder.cultural_context.traditions.map((tradition, index) => (
                            <span key={index} className="bg-blue-500/20 text-blue-500 px-2 py-0.5 rounded-full text-xs">
                              {tradition}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {folder.cultural_context.modern_interpretations.length > 0 && (
                      <div>
                        <h4 className="text-gray-400 text-xs mb-1">Modern Interpretations</h4>
                        <div className="flex flex-wrap gap-2">
                          {folder.cultural_context.modern_interpretations.map((interpretation, index) => (
                            <span key={index} className="bg-green-500/20 text-green-500 px-2 py-0.5 rounded-full text-xs">
                              {interpretation}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 text-blue-500 mr-2" />
                    <span className="text-white">{folder.cultural_context.region}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Folders */}
        {relatedFolders.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-medium flex items-center">
                <Sparkles className="h-5 w-5 text-blue-500 mr-2" />
                Related Folders
              </h3>
              <button className="text-blue-500 text-sm hover:text-blue-400 flex items-center">
                View All
                <ChevronRight className="h-4 w-4 ml-1" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedFolders.map(relatedFolder => (
                <div
                  key={relatedFolder.folder_id}
                  className="bg-gray-900/50 backdrop-blur-lg rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-[1.02]"
                  onClick={() => navigate(`/discovery/folder/${relatedFolder.folder_id}`)}
                >
                  <div className="relative aspect-video">
                    <img
                      src={relatedFolder.cover_image}
                      alt={relatedFolder.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                      <div className="absolute bottom-3 left-3">
                        <h4 className="text-white font-medium text-sm">{relatedFolder.title}</h4>
                        <div className="flex items-center text-gray-300 text-xs">
                          <Users className="h-3 w-3 mr-1" />
                          <span>@{relatedFolder.user_id.split('-')[2].toLowerCase()}</span>
                        </div>
                      </div>
                    </div>
                    {/* Folder ID Badge */}
                    <div className="absolute top-2 right-2 bg-black/75 rounded-full px-2 py-1 text-xs text-white">
                      {relatedFolder.folder_id.split('-')[0]}
                    </div>
                  </div>
                  
                  <div className="p-3">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center text-gray-400">
                        <Eye className="h-3 w-3 mr-1" />
                        <span>{formatNumber(relatedFolder.engagement.views)}</span>
                      </div>
                      <div className="flex items-center text-blue-500">
                        <Sparkles className="h-3 w-3 mr-1" />
                        <span>{relatedFolder.engagement.engagement_score}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FolderDetailView;