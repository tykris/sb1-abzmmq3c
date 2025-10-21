import React from 'react';
import { useAppContext } from '../context/AppContext';
import { HighlightFolder as HighlightFolderType } from '../types';
import { Calendar, Users, Lock, Star, Sparkles, Crown, Heart, Eye, Repeat } from 'lucide-react';

interface Props {
  folder: HighlightFolderType;
  size?: 'sm' | 'md' | 'lg';
}

const HighlightFolder: React.FC<Props> = ({ folder, size = 'lg' }) => {
  const { dispatch } = useAppContext();

  const setCurrentFolder = (folder: any) => {
    dispatch({ type: 'SET_CURRENT_FOLDER', payload: folder });
  };

  const setIsViewingHighlight = (viewing: boolean) => {
    dispatch({ type: 'SET_IS_VIEWING_HIGHLIGHT', payload: viewing });
  };
  const [isHovered, setIsHovered] = React.useState(false);

  const handleClick = () => {
    setCurrentFolder(folder);
    setIsViewingHighlight(true);
  };

  const totalVideos = folder.highlights?.reduce((total, h) => total + (h.videos?.length || 0), 0) || 0;
  const totalLoops = folder.highlights?.reduce((total, h) => total + (h.loopCount || 0), 0) || 0;
  
  // Size classes - significantly increased dimensions
  const sizeClasses = {
    sm: 'h-40 w-40 md:h-48 md:w-48',
    md: 'h-52 w-52 md:h-64 md:w-64',
    lg: 'h-64 w-64 md:h-80 md:w-80'
  };
  
  const textSizeClasses = {
    sm: 'text-sm md:text-base max-w-[160px] md:max-w-[192px]',
    md: 'text-base md:text-lg max-w-[208px] md:max-w-[256px]',
    lg: 'text-lg md:text-xl max-w-[256px] md:max-w-[320px]'
  };

  return (
    <div 
      className="flex flex-col items-center cursor-pointer group"
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative mb-4">
        <div className={`relative ${sizeClasses[size]} rounded-3xl overflow-hidden shadow-lg hover-lift transition-all duration-500`}>
          <img
            src={folder.coverImage}
            alt={folder.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/10 hover:bg-black/20 transition-colors duration-300">
            {/* Status Indicators */}
            <div className="absolute top-4 right-4 flex space-x-2">
              {folder.isPrivate && (
                <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-sm">
                  <Lock className="h-4 w-4 text-black" />
                </div>
              )}
              {folder.event && (
                <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-sm">
                  <Calendar className="h-4 w-4 text-black" />
                </div>
              )}
              {folder.featured && (
                <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-sm">
                  <Star className="h-4 w-4 text-black" />
                </div>
              )}
            </div>
            
            {/* Video Counter */}
            {totalVideos > 1 && (
              <div className="absolute bottom-4 left-4 bg-purple-600 rounded-full px-3 py-1.5 text-xs font-medium text-white shadow-lg">
                {totalVideos} videos
              </div>
            )}
            
            {/* Loop Counter */}
            {totalLoops > 0 && (
              <div className="absolute bottom-4 right-4 bg-blue-600 rounded-full px-3 py-1.5 flex items-center text-xs font-medium text-white shadow-lg">
                <Repeat className="h-3 w-3 mr-1" />
                <span>{totalLoops}</span>
              </div>
            )}
            
            {/* Collaborators Indicator */}
            {folder.collaborators && folder.collaborators.length > 0 && (
              <div className="absolute top-4 left-4 bg-green-600 rounded-full p-2 shadow-lg">
                <Users className="h-4 w-4 text-white" />
              </div>
            )}
          </div>
        </div>
        
        {/* Hover Info Overlay */}
        <div 
          className={`absolute inset-0 bg-black/70 rounded-3xl flex items-center justify-center opacity-0 ${isHovered ? 'opacity-100' : ''} transition-opacity duration-300 p-6`}
          style={{ backdropFilter: 'blur(8px)' }}
        >
          <div className="text-center">
            <h3 className="text-white text-xl font-medium mb-2">{folder.title}</h3>
            <p className="text-white/80 text-sm mb-4 line-clamp-3">{folder.description}</p>
            <div className="flex justify-center space-x-4">
              <div className="flex flex-col items-center">
                <div className="text-white font-bold">{folder.highlights.length}</div>
                <div className="text-white/70 text-xs">Highlights</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-white font-bold">{totalVideos}</div>
                <div className="text-white/70 text-xs">Videos</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-white font-bold">{totalLoops}</div>
                <div className="text-white/70 text-xs">Loops</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Folder Title */}
      <div className={`${textSizeClasses[size]} text-center`}>
        <h3 className="font-medium text-black dark:text-white truncate transition-colors duration-300">
          {folder.title}
        </h3>
        {size === 'lg' && folder.description && (
          <span className="text-sm text-gray-500 dark:text-gray-400 text-center mt-1 line-clamp-1 transition-colors duration-300">
            {folder.description}
          </span>
        )}
      </div>
    </div>
  );
};

export default HighlightFolder;