import React, { useState } from 'react';
import { Users, Star, UserPlus, X, Settings, ChevronDown, ChevronUp, Crown, Shield, Edit, Trash2 } from 'lucide-react';
import { User } from '../types';
import { useApp } from '../context/AppContext';

interface Props {
  collaborators: User[];
  onAddCollaborator?: () => void;
  onRemoveCollaborator?: (userId: string) => void;
  onUpdateRole?: (userId: string, role: 'viewer' | 'editor' | 'admin') => void;
  isEditable?: boolean;
  folderId?: string;
}

const CollaboratorList: React.FC<Props> = ({ 
  collaborators, 
  onAddCollaborator, 
  onRemoveCollaborator,
  onUpdateRole,
  isEditable = true,
  folderId
}) => {
  const { user: currentUser } = useApp();
  const [showRoleOptions, setShowRoleOptions] = useState<string | null>(null);
  const [expandedView, setExpandedView] = useState(false);

  // Determine if current user is admin of this folder
  const isAdmin = true; // In a real app, check permissions based on folder data

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Crown className="h-4 w-4 text-yellow-500" />;
      case 'editor':
        return <Edit className="h-4 w-4 text-blue-500" />;
      default:
        return <Users className="h-4 w-4 text-gray-400" />;
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin':
        return 'Admin';
      case 'editor':
        return 'Editor';
      default:
        return 'Viewer';
    }
  };

  // For demo purposes, assign roles to collaborators
  const getCollaboratorRole = (userId: string): 'admin' | 'editor' | 'viewer' => {
    if (userId === currentUser.id) return 'admin';
    // Assign random roles for demo
    const roles = ['editor', 'viewer', 'viewer'];
    return roles[Math.floor(Math.random() * roles.length)] as 'admin' | 'editor' | 'viewer';
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-medium flex items-center">
          <Users className="h-5 w-5 text-blue-500 mr-2" />
          Collaborators
          <span className="ml-2 bg-gray-700 text-gray-300 text-xs px-2 py-0.5 rounded-full">
            {collaborators.length}
          </span>
        </h3>
        <div className="flex items-center space-x-2">
          {isEditable && onAddCollaborator && (
            <button
              onClick={onAddCollaborator}
              className="text-blue-500 hover:text-blue-400 transition-colors p-1"
            >
              <UserPlus className="h-5 w-5" />
            </button>
          )}
          <button
            onClick={() => setExpandedView(!expandedView)}
            className="text-gray-400 hover:text-white transition-colors p-1"
          >
            {expandedView ? (
              <ChevronUp className="h-5 w-5" />
            ) : (
              <ChevronDown className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {expandedView ? (
        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
          {collaborators.map(collaborator => (
            <div 
              key={collaborator.id} 
              className="bg-gray-700/50 rounded-lg p-3 flex items-center justify-between group"
            >
              <div className="flex items-center">
                <img
                  src={collaborator.profilePicture}
                  alt={collaborator.username}
                  className="w-8 h-8 rounded-full object-cover border-2 border-blue-500"
                />
                <div className="ml-3">
                  <div className="flex items-center">
                    <h3 className="text-white font-medium">{collaborator.name}</h3>
                    {collaborator.verified && (
                      <Star className="h-3 w-3 text-blue-500 ml-1" />
                    )}
                    {collaborator.id === currentUser.id && (
                      <span className="ml-2 text-xs bg-blue-500/20 text-blue-500 px-2 py-0.5 rounded-full">
                        You
                      </span>
                    )}
                  </div>
                  <span className="text-gray-400 text-xs">@{collaborator.username}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {isEditable && isAdmin && collaborator.id !== currentUser.id ? (
                  <div className="relative">
                    <button
                      onClick={() => setShowRoleOptions(showRoleOptions === collaborator.id ? null : collaborator.id)}
                      className="flex items-center bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded-lg"
                    >
                      {getRoleIcon(getCollaboratorRole(collaborator.id))}
                      <span className="ml-1">{getRoleLabel(getCollaboratorRole(collaborator.id))}</span>
                      <ChevronDown className="h-3 w-3 ml-1" />
                    </button>

                    {showRoleOptions === collaborator.id && (
                      <div className="absolute right-0 mt-1 bg-gray-800 rounded-lg shadow-lg z-10 w-32">
                        {['admin', 'editor', 'viewer'].map(role => (
                          <button
                            key={role}
                            onClick={() => {
                              if (onUpdateRole) onUpdateRole(collaborator.id, role as any);
                              setShowRoleOptions(null);
                            }}
                            className="flex items-center w-full px-3 py-2 text-left text-sm hover:bg-gray-700 transition-colors"
                          >
                            {getRoleIcon(role)}
                            <span className="ml-2 text-white">{getRoleLabel(role)}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded-lg">
                    {getRoleIcon(getCollaboratorRole(collaborator.id))}
                    <span className="ml-1">{getRoleLabel(getCollaboratorRole(collaborator.id))}</span>
                  </div>
                )}

                {isEditable && isAdmin && collaborator.id !== currentUser.id && onRemoveCollaborator && (
                  <button
                    onClick={() => onRemoveCollaborator(collaborator.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}

          {collaborators.length === 0 && (
            <div className="text-center py-6 bg-gray-800/30 rounded-lg">
              <Users className="h-10 w-10 text-gray-500 mx-auto mb-2" />
              <p className="text-gray-400">No collaborators yet</p>
              {isEditable && onAddCollaborator && (
                <button
                  onClick={onAddCollaborator}
                  className="mt-3 bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-lg transition-colors"
                >
                  Add Collaborators
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="flex -space-x-2">
          {collaborators.slice(0, 5).map(collaborator => (
            <img
              key={collaborator.id}
              src={collaborator.profilePicture}
              alt={collaborator.username}
              className="w-8 h-8 rounded-full border-2 border-gray-900 object-cover"
              title={collaborator.username}
            />
          ))}
          {collaborators.length > 5 && (
            <div className="w-8 h-8 rounded-full bg-gray-700 border-2 border-gray-900 flex items-center justify-center text-xs text-white">
              +{collaborators.length - 5}
            </div>
          )}
          {collaborators.length === 0 && (
            <div className="text-gray-400 text-sm">No collaborators yet</div>
          )}
        </div>
      )}

      {isEditable && expandedView && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <h4 className="text-white text-sm font-medium mb-3">Collaboration Settings</h4>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-gray-400 text-sm flex items-center">
                <span className="mr-2">Allow collaborators to invite others</span>
              </label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-gray-400 text-sm flex items-center">
                <span className="mr-2">Require approval for new content</span>
              </label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-gray-400 text-sm flex items-center">
                <span className="mr-2">Show collaborator list publicly</span>
              </label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollaboratorList;