import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Search,
  Grid3x3,
  List,
  Clock,
  MapPin,
  Users,
  DollarSign,
  Star,
  Eye,
  EyeOff,
  Sparkles,
} from 'lucide-react';
import { useCalendar, CalendarEvent } from '../context/CalendarContext';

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

export default function FinePOSEYCalendar() {
  const {
    events,
    loading,
    viewMode,
    setViewMode,
    getUpcomingEvents,
    getFeaturedEvents,
    filterEvents,
  } = useCalendar();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    type: '',
    status: '',
    visibility: '',
  });

  // Calendar calculations
  const daysInMonth = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysArray = [];

    // Add empty slots for days before month starts
    for (let i = 0; i < firstDay.getDay(); i++) {
      daysArray.push(null);
    }

    // Add all days in month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      daysArray.push(new Date(year, month, i));
    }

    return daysArray;
  }, [currentDate]);

  const filteredEvents = useMemo(() => {
    let result = events;

    if (filters.type) {
      result = result.filter(e => e.event_type === filters.type);
    }
    if (filters.status) {
      result = result.filter(e => e.status === filters.status);
    }
    if (filters.visibility) {
      result = result.filter(e => e.visibility === filters.visibility);
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(e =>
        e.title.toLowerCase().includes(query) ||
        e.description?.toLowerCase().includes(query)
      );
    }

    return result;
  }, [events, filters, searchQuery]);

  const getEventsForDate = (date: Date) => {
    return filteredEvents.filter(event => {
      const eventDate = new Date(event.start_date);
      return (
        eventDate.getDate() === date.getDate() &&
        eventDate.getMonth() === date.getMonth() &&
        eventDate.getFullYear() === date.getFullYear()
      );
    });
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const formatMonthYear = () => {
    return currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="premium-card mx-4 sm:mx-6 lg:mx-8 mb-6 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-500 rounded-apple-2xl flex items-center justify-center shadow-tesla">
              <CalendarIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-apple-title font-bold text-gray-900 dark:text-white">
                FinePOSEY Calendar
              </h1>
              <p className="text-apple-caption text-gray-600 dark:text-gray-400">
                Cultural orchestration & time as a layer
              </p>
            </div>
          </div>

          <button className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-apple-xl shadow-tesla hover:shadow-premium tesla-transition hover-scale flex items-center gap-2">
            <Plus className="w-5 h-5" />
            <span className="font-bold">New Event</span>
          </button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-apple-xl focus:outline-none focus:ring-2 focus:ring-pink-500 tesla-transition"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-3 rounded-apple-xl tesla-transition hover-scale flex items-center gap-2 ${
                showFilters
                  ? 'bg-pink-500 text-white shadow-tesla'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              <Filter className="w-5 h-5" />
              <span className="font-medium">Filters</span>
            </button>

            <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-apple-lg">
              {(['month', 'week', 'day', 'list'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-3 py-2 rounded-apple-md tesla-transition text-sm font-medium capitalize ${
                    viewMode === mode
                      ? 'bg-white dark:bg-gray-700 text-pink-500 shadow-tesla'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-apple-xl">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Event Type
                  </label>
                  <select
                    value={filters.type}
                    onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                    className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-apple-lg tesla-transition"
                  >
                    <option value="">All Types</option>
                    <option value="personal">Personal</option>
                    <option value="social">Social</option>
                    <option value="cultural">Cultural</option>
                    <option value="travel">Travel</option>
                    <option value="wedding">Wedding</option>
                    <option value="business">Business</option>
                    <option value="content">Content</option>
                    <option value="seasonal">Seasonal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Status
                  </label>
                  <select
                    value={filters.status}
                    onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                    className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-apple-lg tesla-transition"
                  >
                    <option value="">All Statuses</option>
                    <option value="idea">Idea</option>
                    <option value="planning">Planning</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Visibility
                  </label>
                  <select
                    value={filters.visibility}
                    onChange={(e) => setFilters({ ...filters, visibility: e.target.value })}
                    className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-apple-lg tesla-transition"
                  >
                    <option value="">All Levels</option>
                    <option value="internal_only">Internal Only</option>
                    <option value="vendor_shared">Vendor Shared</option>
                    <option value="community_visible">Community Visible</option>
                    <option value="public_highlight">Public Highlight</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Calendar Grid */}
      {viewMode === 'month' && (
        <div className="premium-card mx-4 sm:mx-6 lg:mx-8 mb-6 p-6">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => navigateMonth('prev')}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-apple-lg tesla-transition hover-scale"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </button>

            <h2 className="text-apple-title font-bold text-gray-900 dark:text-white">
              {formatMonthYear()}
            </h2>

            <button
              onClick={() => navigateMonth('next')}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-apple-lg tesla-transition hover-scale"
            >
              <ChevronRight className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div
                key={day}
                className="text-center text-sm font-bold text-gray-600 dark:text-gray-400 py-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2">
            {daysInMonth.map((date, index) => {
              if (!date) {
                return <div key={`empty-${index}`} className="aspect-square" />;
              }

              const dayEvents = getEventsForDate(date);
              const hasEvents = dayEvents.length > 0;
              const isTodayDate = isToday(date);

              return (
                <motion.div
                  key={date.toISOString()}
                  whileHover={{ scale: 1.02 }}
                  className={`aspect-square p-2 rounded-apple-xl border-2 tesla-transition cursor-pointer ${
                    isTodayDate
                      ? 'bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20 border-pink-500'
                      : hasEvents
                      ? 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-pink-300'
                      : 'bg-white dark:bg-gray-800/50 border-gray-100 dark:border-gray-800 hover:border-gray-300'
                  }`}
                >
                  <div className={`text-sm font-bold mb-1 ${isTodayDate ? 'text-pink-600' : 'text-gray-700 dark:text-gray-300'}`}>
                    {date.getDate()}
                  </div>

                  {dayEvents.slice(0, 2).map((event) => (
                    <div
                      key={event.id}
                      className={`text-xs px-2 py-1 rounded-apple-sm mb-1 bg-gradient-to-r ${
                        EVENT_COLORS[event.event_type]
                      } text-white truncate`}
                      onClick={() => setSelectedEvent(event)}
                    >
                      {event.title}
                    </div>
                  ))}

                  {dayEvents.length > 2 && (
                    <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                      +{dayEvents.length - 2} more
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="premium-card mx-4 sm:mx-6 lg:mx-8 mb-6 p-6">
          <div className="space-y-4">
            {filteredEvents.length === 0 ? (
              <div className="text-center py-12">
                <CalendarIcon className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">No events found</p>
              </div>
            ) : (
              filteredEvents.map((event) => (
                <motion.div
                  key={event.id}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => setSelectedEvent(event)}
                  className="premium-card p-4 hover-lift cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-apple-xl bg-gradient-to-br ${EVENT_COLORS[event.event_type]} flex items-center justify-center shadow-tesla flex-shrink-0`}>
                      <CalendarIcon className="w-6 h-6 text-white" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-apple-body font-bold text-gray-900 dark:text-white mb-1">
                            {event.title}
                          </h3>
                          <p className="text-apple-caption text-gray-600 dark:text-gray-400 line-clamp-2">
                            {event.description}
                          </p>
                        </div>

                        {event.is_featured && (
                          <div className="flex-shrink-0">
                            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-apple-caption text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {new Date(event.start_date).toLocaleDateString()}
                        </div>

                        {event.location_name && (
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {event.location_name}
                          </div>
                        )}

                        {event.expected_attendance && (
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            {event.current_rsvp_count}/{event.expected_attendance}
                          </div>
                        )}

                        {event.estimated_budget && (
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4" />
                            ${event.estimated_budget.toLocaleString()}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Event Detail Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="premium-card p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            >
              <div className={`w-full h-32 rounded-apple-xl bg-gradient-to-br ${EVENT_COLORS[selectedEvent.event_type]} mb-6`} />

              <h2 className="text-apple-title font-bold text-gray-900 dark:text-white mb-2">
                {selectedEvent.title}
              </h2>

              {selectedEvent.description && (
                <p className="text-apple-body text-gray-600 dark:text-gray-400 mb-6">
                  {selectedEvent.description}
                </p>
              )}

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Start Date</p>
                    <p className="text-apple-body font-bold text-gray-900 dark:text-white">
                      {new Date(selectedEvent.start_date).toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">End Date</p>
                    <p className="text-apple-body font-bold text-gray-900 dark:text-white">
                      {new Date(selectedEvent.end_date).toLocaleString()}
                    </p>
                  </div>
                </div>

                {selectedEvent.location_name && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Location</p>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-pink-500" />
                      <p className="text-apple-body text-gray-900 dark:text-white">
                        {selectedEvent.location_name}
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Status</p>
                    <span className="inline-block px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-apple-md text-sm font-medium">
                      {selectedEvent.status}
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Type</p>
                    <span className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 rounded-apple-md text-sm font-medium capitalize">
                      {selectedEvent.event_type}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedEvent(null)}
                className="w-full mt-6 px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-apple-xl hover:bg-gray-200 dark:hover:bg-gray-700 tesla-transition hover-scale font-bold"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
