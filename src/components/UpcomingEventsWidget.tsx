import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, ChevronRight } from 'lucide-react';
import { useCalendar } from '../context/CalendarContext';

interface UpcomingEventsWidgetProps {
  onNavigate: (page: string) => void;
  maxEvents?: number;
}

const EVENT_COLORS: Record<string, string> = {
  personal: 'from-pink-500 to-rose-500',
  social: 'from-purple-500 to-indigo-500',
  cultural: 'from-orange-500 to-yellow-500',
  travel: 'from-blue-500 to-cyan-500',
  wedding: 'from-pink-400 to-purple-400',
  business: 'from-gray-600 to-gray-800',
  content: 'from-green-500 to-teal-500',
  seasonal: 'from-violet-500 to-fuchsia-500',
};

export default function UpcomingEventsWidget({ onNavigate, maxEvents = 3 }: UpcomingEventsWidgetProps) {
  const { getUpcomingEvents } = useCalendar();
  const upcomingEvents = getUpcomingEvents(maxEvents);

  if (upcomingEvents.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="premium-card p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-apple-xl flex items-center justify-center shadow-tesla">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-apple-body font-bold text-gray-900 dark:text-white">
              Upcoming Events
            </h3>
            <p className="text-apple-caption text-gray-600 dark:text-gray-400">
              Your next {upcomingEvents.length} events
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('calendar')}
          className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 tesla-transition flex items-center gap-1 font-medium text-sm"
        >
          View All
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {upcomingEvents.map((event) => (
          <motion.div
            key={event.id}
            whileHover={{ scale: 1.01 }}
            onClick={() => onNavigate('calendar')}
            className="p-4 bg-gray-50 dark:bg-gray-800 rounded-apple-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 tesla-transition"
          >
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-apple-lg bg-gradient-to-br ${EVENT_COLORS[event.event_type]} flex items-center justify-center shadow-tesla flex-shrink-0`}>
                <Calendar className="w-4 h-4 text-white" />
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-apple-caption font-bold text-gray-900 dark:text-white truncate mb-1">
                  {event.title}
                </h4>

                <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(event.start_date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>

                  {event.location_name && (
                    <div className="flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">{event.location_name}</span>
                    </div>
                  )}
                </div>
              </div>

              <span className={`px-2 py-1 bg-gradient-to-r ${EVENT_COLORS[event.event_type]} text-white text-xs font-medium rounded-apple-sm capitalize`}>
                {event.event_type}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <button
        onClick={() => onNavigate('calendar')}
        className="w-full mt-4 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-apple-xl hover:bg-blue-100 dark:hover:bg-blue-900/30 tesla-transition font-medium text-sm"
      >
        Open Calendar
      </button>
    </motion.div>
  );
}
