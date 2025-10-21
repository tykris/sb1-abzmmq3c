import React, { useState, useEffect } from 'react';
import { Search, Plus, Music, TrendingUp, Star, Play, Pause, Clock, Heart, Eye } from 'lucide-react';
import { MusicTrack, Playlist } from '../types';

interface Props {
  tracks: MusicTrack[];
  playlists: Playlist[];
  onSelectTrack?: (track: MusicTrack) => void;
}

const MusicLibrary: React.FC<Props> = ({ tracks, playlists, onSelectTrack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'tracks' | 'playlists' | 'favorites'>('tracks');
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);

  const filteredTracks = tracks.filter(track =>
    track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    track.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-black min-h-screen text-white p-4">
      {/* Search Bar */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="Search music..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white/5 backdrop-blur-lg text-white rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-white/20"
        />
        <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setActiveTab('tracks')}
          className={`px-4 py-2 rounded-full ${
            activeTab === 'tracks'
              ? 'bg-white text-black'
              : 'bg-white/10 text-gray-400 hover:bg-white/20'
          }`}
        >
          <Music className="h-4 w-4 inline mr-2" />
          Tracks
        </button>
        <button
          onClick={() => setActiveTab('playlists')}
          className={`px-4 py-2 rounded-full ${
            activeTab === 'playlists'
              ? 'bg-white text-black'
              : 'bg-white/10 text-gray-400 hover:bg-white/20'
          }`}
        >
          <TrendingUp className="h-4 w-4 inline mr-2" />
          Playlists
        </button>
        <button
          onClick={() => setActiveTab('favorites')}
          className={`px-4 py-2 rounded-full ${
            activeTab === 'favorites'
              ? 'bg-white text-black'
              : 'bg-white/10 text-gray-400 hover:bg-white/20'
          }`}
        >
          <Star className="h-4 w-4 inline mr-2" />
          Favorites
        </button>
      </div>

      {/* Content */}
      {activeTab === 'tracks' && (
        <div className="space-y-4">
          {filteredTracks.map(track => (
            <div
              key={track.id}
              className="flex items-center p-4 bg-white/5 backdrop-blur-lg rounded-lg hover:bg-white/10 transition-colors group"
            >
              <div className="relative">
                <img
                  src={track.coverArt}
                  alt={track.title}
                  className="w-12 h-12 rounded object-cover"
                />
                <button
                  onClick={() => {
                    if (currentlyPlaying === track.id) {
                      setCurrentlyPlaying(null);
                    } else {
                      setCurrentlyPlaying(track.id);
                    }
                  }}
                  className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  {currentlyPlaying === track.id ? (
                    <Pause className="h-6 w-6 text-white" />
                  ) : (
                    <Play className="h-6 w-6 text-white" />
                  )}
                </button>
              </div>

              <div className="ml-4 flex-1">
                <h3 className="text-white font-medium">{track.title}</h3>
                <p className="text-gray-400 text-sm">{track.artist}</p>
              </div>

              <div className="flex items-center space-x-6">
                <div className="flex items-center text-gray-400 text-sm">
                  <Eye className="h-4 w-4 mr-1" />
                  {track.totalViews.toLocaleString()}
                </div>
                <div className="flex items-center text-gray-400 text-sm">
                  <Heart className="h-4 w-4 mr-1" />
                  {track.uniqueCreators.toLocaleString()}
                </div>
                <span className="text-gray-400 text-sm">
                  {formatDuration(track.duration)}
                </span>
                {onSelectTrack && (
                  <button
                    onClick={() => onSelectTrack(track)}
                    className="bg-white text-black rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'playlists' && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {playlists.map(playlist => (
            <div
              key={playlist.id}
              className="bg-white/5 backdrop-blur-lg rounded-lg overflow-hidden group cursor-pointer"
            >
              <div className="aspect-square relative">
                <img
                  src={playlist.coverImage}
                  alt={playlist.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="h-12 w-12 text-white" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-white font-medium mb-1">{playlist.title}</h3>
                <p className="text-gray-400 text-sm">{playlist.tracks.length} tracks</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'favorites' && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="bg-white/5 backdrop-blur-lg rounded-full p-6 mb-4">
            <Heart className="h-12 w-12 text-white" />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">No Favorites Yet</h3>
          <p className="text-gray-400 max-w-md">
            Start adding your favorite tracks to access them quickly.
          </p>
        </div>
      )}
    </div>
  );
};

export default MusicLibrary;