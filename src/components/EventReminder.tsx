import React, { useState, useEffect } from 'react';
import { Bell, Calendar, Clock, MapPin, Users, X, Check, AlertCircle } from 'lucide-react';
import { HangoutEvent } from '../types/events';
import { format, isBefore, addHours, addDays } from 'date-fns';

interface Props {
  event: HangoutEvent;
  onClose: () => void;
  onSetReminder: (reminder: EventReminder) => void;
}

interface EventReminder {
  eventId: string;
  type: 'email' | 'push' | 'both';
  time: number; // minutes before event
}

const EventReminder: React.FC<Props> = ({ event, onClose, onSetReminder }) => {
  const [reminderType, setReminderType] = useState<'email' | 'push' | 'both'>('both');
  const [reminderTime, setReminderTime] = useState(60); // default 1 hour before
  const [isCustomTime, setIsCustomTime] = useState(false);
  const [customHours, setCustomHours] = useState(1);

  const reminderTimes = [
    { value: 30, label: '30 minutes before' },
    { value: 60, label: '1 hour before' },
    { value: 180, label: '3 hours before' },
    { value: 1440, label: '1 day before' }
  ];

  const handleSetReminder = () => {
    onSetReminder({
      eventId: event.id,
      type: reminderType,
      time: isCustomTime ? customHours * 60 : reminderTime
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-gray-900 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-white flex items-center">
              <Bell className="h-6 w-6 text-blue-500 mr-2" />
              Set Reminder
            </h3>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Event Details */}
            <div className="bg-gray-800 rounded-xl p-4">
              <h4 className="text-white font-medium mb-2">{event.title}</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  {format(new Date(event.date), 'MMMM d, yyyy')}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  {format(new Date(event.date), 'h:mm a')}
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  {event.location}
                </div>
              </div>
            </div>

            {/* Reminder Type */}
            <div>
              <label className="block text-gray-400 mb-2">Reminder Type</label>
              <div className="grid grid-cols-3 gap-2">
                {(['push', 'email', 'both'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setReminderType(type)}
                    className={`py-2 px-4 rounded-lg text-sm capitalize ${
                      reminderType === type
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Reminder Time */}
            <div>
              <label className="block text-gray-400 mb-2">Remind Me</label>
              <div className="space-y-2">
                {reminderTimes.map(time => (
                  <button
                    key={time.value}
                    onClick={() => {
                      setReminderTime(time.value);
                      setIsCustomTime(false);
                    }}
                    className={`w-full py-2 px-4 rounded-lg text-sm text-left ${
                      reminderTime === time.value && !isCustomTime
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    {time.label}
                  </button>
                ))}
                <div className={`p-4 rounded-lg ${
                  isCustomTime ? 'bg-blue-500' : 'bg-gray-800'
                }`}>
                  <label className="flex items-center mb-2">
                    <input
                      type="checkbox"
                      checked={isCustomTime}
                      onChange={(e) => setIsCustomTime(e.target.checked)}
                      className="mr-2"
                    />
                    <span className={isCustomTime ? 'text-white' : 'text-gray-400'}>
                      Custom time
                    </span>
                  </label>
                  {isCustomTime && (
                    <div className="flex items-center">
                      <input
                        type="number"
                        value={customHours}
                        onChange={(e) => setCustomHours(parseInt(e.target.value))}
                        min="1"
                        max="72"
                        className="w-20 bg-white/20 text-white rounded px-2 py-1 mr-2"
                      />
                      <span className="text-white">hours before</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Warning for past times */}
            {isBefore(
              addHours(new Date(), isCustomTime ? customHours : reminderTime / 60),
              new Date(event.date)
            ) ? (
              <div className="bg-yellow-500/20 text-yellow-500 rounded-lg p-4 flex items-start">
                <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                <p className="text-sm">
                  This reminder will be set for{' '}
                  {format(
                    addHours(new Date(), isCustomTime ? customHours : reminderTime / 60),
                    'MMM d, h:mm a'
                  )}
                </p>
              </div>
            ) : (
              <div className="bg-red-500/20 text-red-500 rounded-lg p-4 flex items-start">
                <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                <p className="text-sm">
                  The selected reminder time has already passed. Please choose a future time.
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <button
                onClick={handleSetReminder}
                className="flex-1 bg-blue-500 text-white rounded-lg py-3 font-medium hover:bg-blue-600 transition-colors"
              >
                Set Reminder
              </button>
              <button
                onClick={onClose}
                className="flex-1 bg-gray-800 text-white rounded-lg py-3 font-medium hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventReminder;