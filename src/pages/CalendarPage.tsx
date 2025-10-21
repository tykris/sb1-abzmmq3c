import React from 'react';
import FinePOSEYCalendar from '../components/FinePOSEYCalendar';
import { Navigation } from '../components/Navigation';

export default function CalendarPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pb-24">
      <FinePOSEYCalendar />
      <Navigation />
    </div>
  );
}
