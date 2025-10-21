import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Bell, Star, Users, MapPin, X } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { HangoutEvent } from '../types/events';
import { useEventContext } from '../context/EventContext';
import EventDateView from './EventDateView';

interface Props {
  onEventClick: (event: HangoutEvent) => void;
  onBack?: () => void;
}

const EventCalendar: React.FC<Props> = ({ onEventClick, onBack }) => {
  const { events } = useEventContext();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [pinnedEvents, setPinnedEvents] = useState<Set<string>>(new Set());
  const [showDateView, setShowDateView] = useState(false);

  // Load pinned events from localStorage on mount
  useEffect(() => {
    const savedPinnedEvents = localStorage.getItem('pinnedEvents');
    if (savedPinnedEvents) {
      setPinnedEvents(new Set(JSON.parse(savedPinnedEvents)));
    }
  }, []);

  const start = startOfMonth(currentDate);
  const end = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start, end });

  const getEventsForDate = (date: Date) => {
    return events.filter(event => isSameDay(new Date(event.date), date));
  };

  const togglePinEvent = (eventId: string) => {
    const newPinnedEvents = new Set(pinnedEvents);
    if (newPinnedEvents.has(eventId)) {
      newPinnedEvents.delete(eventId);
    } else {
      newPinnedEvents.add(eventId);
    }
    setPinnedEvents(newPinnedEvents);
    
    // Save to local storage
    localStorage.setItem('pinnedEvents', JSON.stringify(Array.from(newPinnedEvents)));
  };

  const isPinned = (eventId: string) => pinnedEvents.has(eventId);

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setShowDateView(true);
  };

  return (
    <>
      <div className="bg-gray-900 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            {onBack && (
              <button
                onClick={onBack}
                className="mr-4 text-gray-400 hover:text-white transition-colors"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}
            <div className="flex items-center">
              <CalendarIcon className="h-6 w-6 text-blue-500 mr-2" />
              <h2 className="text-xl font-bold text-white">Event Calendar</h2>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentDate(subMonths(currentDate, 1))}
              className="p-2 hover:bg-gray-800 rounded-full"
            >
              <ChevronLeft className="h-5 w-5 text-gray-400" />
            </button>
            <span className="text-white font-medium">
              {format(currentDate, 'MMMM yyyy')}
            </span>
            <button
              onClick={() => setCurrentDate(addMonths(currentDate, 1))}
              className="p-2 hover:bg-gray-800 rounded-full"
            >
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-gray-400 text-sm py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {days.map(day => {
            const dayEvents = getEventsForDate(day);
            const isSelected = selectedDate && isSameDay(day, selectedDate);
            const isCurrentMonth = isSameMonth(day, currentDate);

            return (
              <div
                key={day.toString()}
                onClick={() => handleDateClick(day)}
                className={`min-h-[100px] p-2 rounded-lg cursor-pointer ${
                  isSelected
                    ? 'bg-blue-500'
                    : isCurrentMonth
                    ? 'bg-gray-800 hover:bg-gray-700'
                    : 'bg-gray-800/50'
                }`}
              >
                <span className={`text-sm ${
                  isSelected
                    ? 'text-white'
                    : isCurrentMonth
                    ? 'text-gray-300'
                    : 'text-gray-500'
                }`}>
                  {format(day, 'd')}
                </span>
                
                <div className="mt-1 space-y-1">
                  {dayEvents.map(event => (
                    <div
                      key={event.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEventClick(event);
                      }}
                      className="group relative"
                    >
                      <div className={`text-xs p-1 rounded ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-gray-700 text-gray-300'
                      } truncate`}>
                        {event.title}
                      </div>
                      
                      <div className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePinEvent(event.id);
                          }}
                          className={`p-1 rounded-full ${
                            isPinned(event.id)
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-700 text-gray-400 hover:text-white'
                          }`}
                        >
                          <Bell className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Pinned Events */}
        {pinnedEvents.size > 0 && (
          <div className="mt-6 border-t border-gray-800 pt-6">
            <h3 className="text-white font-medium mb-4 flex items-center">
              <Bell className="h-5 w-5 text-blue-500 mr-2" />
              Pinned Events
            </h3>
            <div className="space-y-3">
              {Array.from(pinnedEvents).map(eventId => {
                const event = events.find(e => e.id === eventId);
                if (!event) return null;

                return (
                  <div
                    key={event.id}
                    className="bg-gray-800 rounded-lg p-3 flex items-center justify-between group"
                  >
                    <div>
                      <h4 className="text-white font-medium mb-1">{event.title}</h4>
                      <div className="flex items-center space-x-3 text-sm text-gray-400">
                        <span className="flex items-center">
                          <CalendarIcon className="h-4 w-4 mr-1" />
                          {format(new Date(event.date), 'MMM d, h:mm a')}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {event.location}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => togglePinEvent(event.id)}
                      className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {showDateView && selectedDate && (
        <EventDateView
          date={selectedDate}
          events={getEventsForDate(selectedDate)}
          onClose={() => setShowDateView(false)}
          onEventClick={onEventClick}
          onBack={() => setShowDateView(false)}
        />
      )}
    </>
  );
};

export default EventCalendar;