import React, { useState } from 'react';
import { Users, MapPin, Clock, Heart, MessageCircle, Share2, Bell, Star, Crown, ArrowLeft, X } from 'lucide-react';
import { HangoutEvent, User } from '../types/events';
import { format } from 'date-fns';
import { useEventContext } from '../context/EventContext';

interface Props {
  date: Date;
  events: HangoutEvent[];
  onClose: () => void;
  onEventClick: (event: HangoutEvent) => void;
  onBack?: () => void;
}

const EventDateView: React.FC<Props> = ({ date, events, onClose, onEventClick, onBack }) => {
  const { getUserEvents } = useEventContext();
  const [activeTab, setActiveTab] = useState<'all' | 'attending' | 'friends'>('all');

  // Mock mutual friends data
  const mutualFriends = [
    {
      id: 'user1',
      name: 'Sarah Wilson',
      username: 'sarahw',
      profilePicture: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg',
      verified: true,
      attending: 3
    },
    {
      id: 'user2',
      name: 'Mike Chen',
      username: 'mikechen',
      profilePicture: 'https://images.pexels.com/photos/1546912/pexels-photo-1546912.jpeg',
      verified: false,
      attending: 2
    }
  ];

  const getEventStatusColor = (event: HangoutEvent) => {
    if (event.currentAttendees >= event.maxAttendees) return 'text-red-500';
    if (event.currentAttendees >= event.maxAttendees * 0.8) return 'text-yellow-500';
    return 'text-green-500';
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-gray-900 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              {onBack ? (
                <button
                  onClick={onBack}
                  className="mr-4 text-gray-400 hover:text-white transition-colors"
                >
                  <ArrowLeft className="h-6 w-6" />
                </button>
              ) : (
                <button
                  onClick={onClose}
                  className="mr-4 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              )}
              <h3 className="text-xl font-bold text-white">
                {format(date, 'MMMM d, yyyy')}
              </h3>
            </div>
            {onBack && (
              <button onClick={onClose} className="text-gray-400 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            )}
          </div>

          <div className="flex space-x-2 mb-6">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-full text-sm ${
                activeTab === 'all'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-800 text-gray-400'
              }`}
            >
              All Events
            </button>
            <button
              onClick={() => setActiveTab('attending')}
              className={`px-4 py-2 rounded-full text-sm ${
                activeTab === 'attending'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-800 text-gray-400'
              }`}
            >
              I'm Attending
            </button>
            <button
              onClick={() => setActiveTab('friends')}
              className={`px-4 py-2 rounded-full text-sm ${
                activeTab === 'friends'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-800 text-gray-400'
              }`}
            >
              Friends Going
            </button>
          </div>

          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            {activeTab === 'friends' ? (
              <div className="space-y-4">
                {mutualFriends.map(friend => (
                  <div key={friend.id} className="bg-gray-800 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <img
                          src={friend.profilePicture}
                          alt={friend.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="ml-3">
                          <div className="flex items-center">
                            <span className="text-white font-medium">{friend.name}</span>
                            {friend.verified && (
                              <Star className="h-4 w-4 text-blue-500 ml-1" />
                            )}
                          </div>
                          <span className="text-gray-400 text-sm">@{friend.username}</span>
                        </div>
                      </div>
                      <div className="text-blue-500 text-sm">
                        Attending {friend.attending} events
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="bg-blue-500 text-white rounded-full px-4 py-1 text-sm">
                        View Events
                      </button>
                      <button className="bg-gray-700 text-white rounded-full px-4 py-1 text-sm">
                        Join
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              events.map(event => (
                <div
                  key={event.id}
                  className="bg-gray-800 rounded-xl p-4 cursor-pointer hover:bg-gray-700 transition-colors"
                  onClick={() => onEventClick(event)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-white font-medium">{event.title}</h4>
                    <div className={`flex items-center ${getEventStatusColor(event)}`}>
                      <Users className="h-4 w-4 mr-1" />
                      {event.currentAttendees}/{event.maxAttendees}
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-gray-400 mb-4">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {format(new Date(event.date), 'h:mm a')}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {event.location}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {event.attendees?.slice(0, 3).map((attendee, index) => (
                        <img
                          key={attendee.id}
                          src={attendee.profilePicture}
                          alt={attendee.username}
                          className="w-6 h-6 rounded-full border-2 border-gray-800"
                        />
                      ))}
                      {event.attendees && event.attendees.length > 3 && (
                        <div className="w-6 h-6 rounded-full bg-gray-700 border-2 border-gray-800 flex items-center justify-center text-xs text-white">
                          +{event.attendees.length - 3}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-3">
                      <button className="text-gray-400 hover:text-white">
                        <Heart className="h-5 w-5" />
                      </button>
                      <button className="text-gray-400 hover:text-white">
                        <MessageCircle className="h-5 w-5" />
                      </button>
                      <button className="text-gray-400 hover:text-white">
                        <Share2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="p-4 border-t border-gray-800 flex justify-end">
          <button
            onClick={onClose}
            className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventDateView;