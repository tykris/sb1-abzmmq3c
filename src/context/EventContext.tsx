import React, { createContext, useContext, useState, ReactNode } from 'react';
import { HangoutEvent } from '../types/events';

interface EventContextType {
  events: HangoutEvent[];
  getUserEvents: (userId: string) => HangoutEvent[];
  addEvent: (event: HangoutEvent) => void;
  updateEvent: (eventId: string, updates: Partial<HangoutEvent>) => void;
  deleteEvent: (eventId: string) => void;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export const useEventContext = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEventContext must be used within EventProvider');
  }
  return context;
};

interface EventProviderProps {
  children: ReactNode;
}

export const EventProvider: React.FC<EventProviderProps> = ({ children }) => {
  const [events, setEvents] = useState<HangoutEvent[]>([
    {
      id: '1',
      title: 'Fashion Week Meetup',
      description: 'Join us for an exclusive fashion week gathering',
      date: '2025-10-15T18:00:00',
      location: 'SoHo, NYC',
      createdBy: {
        id: 'user1',
        name: 'Sarah Johnson',
        username: 'sarahj',
        profilePicture: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg',
        verified: true
      },
      currentAttendees: 12,
      maxAttendees: 20,
      isPublic: true,
      tags: ['fashion', 'networking']
    },
    {
      id: '2',
      title: 'Street Style Photo Walk',
      description: 'Capture the latest street styles around the city',
      date: '2025-10-18T14:00:00',
      location: 'Brooklyn, NYC',
      createdBy: {
        id: 'user2',
        name: 'Mike Chen',
        username: 'mikec',
        profilePicture: 'https://images.pexels.com/photos/1546912/pexels-photo-1546912.jpeg',
        verified: false
      },
      currentAttendees: 8,
      maxAttendees: 15,
      isPublic: true,
      tags: ['photography', 'street style']
    }
  ]);

  const getUserEvents = (userId: string) => {
    return events.filter(event =>
      event.createdBy.id === userId ||
      event.attendees?.some(attendee => attendee.id === userId)
    );
  };

  const addEvent = (event: HangoutEvent) => {
    setEvents(prev => [...prev, event]);
  };

  const updateEvent = (eventId: string, updates: Partial<HangoutEvent>) => {
    setEvents(prev => prev.map(event =>
      event.id === eventId ? { ...event, ...updates } : event
    ));
  };

  const deleteEvent = (eventId: string) => {
    setEvents(prev => prev.filter(event => event.id !== eventId));
  };

  return (
    <EventContext.Provider value={{
      events,
      getUserEvents,
      addEvent,
      updateEvent,
      deleteEvent
    }}>
      {children}
    </EventContext.Provider>
  );
};
