import React, { useState } from 'react';
import { Users, Star, UserPlus, X, Check, AlertCircle, Mail, MessageSquare, Calendar, Clock } from 'lucide-react';
import { User } from '../types';

interface Props {
  user: User;
  folderTitle: string;
  folderDescription?: string;
  onAccept: () => void;
  onDecline: () => void;
  onClose: () => void;
  role?: 'editor' | 'viewer' | 'admin';
  invitedBy?: User;
}

const CollaborationRequestModal: React.FC<Props> = ({ 
  user, 
  folderTitle, 
  folderDescription, 
  onAccept, 
  onDecline, 
  onClose,
  role = 'editor',
  invitedBy
}) => {
  const [message, setMessage] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const getRoleDescription = () => {
    switch (role) {
      case 'admin':
        return 'Full control over the collection, including adding/removing collaborators and changing settings';
      case 'editor':
        return 'Can add, edit, and remove content from the collection';
      case 'viewer':
        return 'Can view the collection but cannot make changes';
      default:
        return 'Can contribute to the collection';
    }
  };

  const handleAccept = () => {
    onAccept();
    setShowConfirmation(true);
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-gray-900 rounded-2xl overflow-hidden">
        {showConfirmation ? (
          <div className="p-6 text-center">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Collaboration Accepted!</h3>
            <p className="text-gray-400 mb-6">
              You are now a collaborator on "{folderTitle}". You can start contributing right away.
            </p>
            <button
              onClick={onClose}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
            >
              Go to Collection
            </button>
          </div>
        ) : (
          <>
            <div className="p-6 border-b border-gray-800">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white flex items-center">
                  <UserPlus className="h-6 w-6 text-blue-500 mr-2" />
                  Collaboration Invitation
                </h3>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="mb-6">
                <div className="flex items-center mb-4">
                  {invitedBy && (
                    <img
                      src={invitedBy.profilePicture}
                      alt={invitedBy.username}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                  )}
                  <div>
                    <p className="text-white">
                      <span className="font-medium">
                        {invitedBy ? invitedBy.username : 'You have been'} 
                      </span> {invitedBy ? 'has' : ''} invited you to collaborate on:
                    </p>
                    <h4 className="text-lg font-bold text-blue-500 mt-1">{folderTitle}</h4>
                  </div>
                </div>

                {folderDescription && (
                  <p className="text-gray-300 mb-4 bg-gray-800/50 p-3 rounded-lg">
                    {folderDescription}
                  </p>
                )}

                <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
                  <div className="flex items-center mb-2">
                    <Users className="h-5 w-5 text-blue-500 mr-2" />
                    <h5 className="text-white font-medium">Your Role: {role.charAt(0).toUpperCase() + role.slice(1)}</h5>
                  </div>
                  <p className="text-gray-400 text-sm">
                    {getRoleDescription()}
                  </p>
                </div>

                <div className="bg-blue-500/10 rounded-lg p-4 flex items-start">
                  <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="text-blue-500 font-medium mb-1">What does this mean?</p>
                    <p className="text-gray-300">
                      By accepting, you'll be able to contribute to this collection and your contributions will be visible to other collaborators and viewers. You can leave the collaboration at any time.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-gray-400 text-sm mb-2">Add a message (optional)</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Thanks for the invitation!"
                  className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 h-24 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={onDecline}
                  className="flex-1 bg-gray-800 text-white rounded-lg py-3 font-medium hover:bg-gray-700 transition-colors"
                >
                  Decline
                </button>
                <button
                  onClick={handleAccept}
                  className="flex-1 bg-blue-500 text-white rounded-lg py-3 font-medium hover:bg-blue-600 transition-colors"
                >
                  Accept
                </button>
              </div>
            </div>

            <div className="p-4 bg-gray-800/50">
              <div className="flex items-center justify-between text-sm text-gray-400">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>Invited {new Date().toLocaleDateString()}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>Expires in 7 days</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CollaborationRequestModal;