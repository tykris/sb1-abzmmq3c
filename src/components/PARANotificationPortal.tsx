import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, BookOpen, Syringe, Calendar, TrendingDown, Cloud, Package, CheckCircle, X, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Notification {
  id: string;
  notification_type: string;
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  trigger_date: string;
  is_dismissed: boolean;
}

interface PARANotificationPortalProps {
  planCanvasId: string;
  userId: string;
}

export const PARANotificationPortal: React.FC<PARANotificationPortalProps> = ({
  planCanvasId,
  userId
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'all' | 'urgent' | 'upcoming'>('all');

  useEffect(() => {
    loadNotifications();
  }, [planCanvasId, userId]);

  const loadNotifications = async () => {
    const { data, error } = await supabase
      .from('para_notification_portal')
      .select('*')
      .eq('plan_canvas_id', planCanvasId)
      .eq('user_id', userId)
      .eq('is_dismissed', false)
      .order('trigger_date', { ascending: true });

    if (!error && data) {
      setNotifications(data);
    }
  };

  const handleDismiss = async (notificationId: string) => {
    await supabase
      .from('para_notification_portal')
      .update({ is_dismissed: true, dismissed_at: new Date().toISOString() })
      .eq('id', notificationId);

    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'passport_expiry': return <BookOpen className="w-5 h-5" />;
      case 'visa_required': return <BookOpen className="w-5 h-5" />;
      case 'vaccination_required': return <Syringe className="w-5 h-5" />;
      case 'booking_deadline': return <Calendar className="w-5 h-5" />;
      case 'sale_window': return <TrendingDown className="w-5 h-5" />;
      case 'weather_alert': return <Cloud className="w-5 h-5" />;
      case 'pack_reminder': return <Package className="w-5 h-5" />;
      default: return <Bell className="w-5 h-5" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'from-red-500 to-orange-500';
      case 'high': return 'from-orange-500 to-yellow-500';
      case 'medium': return 'from-blue-500 to-cyan-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getPriorityBorder = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'border-red-500';
      case 'high': return 'border-orange-500';
      case 'medium': return 'border-blue-500';
      default: return 'border-gray-300 dark:border-gray-600';
    }
  };

  const getDaysUntil = (date: string) => {
    const now = new Date();
    const trigger = new Date(date);
    const days = Math.ceil((trigger.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'urgent') return notif.priority === 'urgent' || notif.priority === 'high';
    if (filter === 'upcoming') return getDaysUntil(notif.trigger_date) <= 7;
    return true;
  });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-apple-2xl p-6 shadow-tesla">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-apple-xl flex items-center justify-center">
            <Bell className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Smart Reminders
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {notifications.length} active reminders
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 text-sm rounded-apple-lg tesla-transition ${
              filter === 'all'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('urgent')}
            className={`px-3 py-1 text-sm rounded-apple-lg tesla-transition ${
              filter === 'urgent'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Urgent
          </button>
          <button
            onClick={() => setFilter('upcoming')}
            className={`px-3 py-1 text-sm rounded-apple-lg tesla-transition ${
              filter === 'upcoming'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Week
          </button>
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        <AnimatePresence>
          {filteredNotifications.map((notif, index) => {
            const daysUntil = getDaysUntil(notif.trigger_date);

            return (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-gray-50 dark:bg-gray-700/50 rounded-apple-xl p-4 border-l-4 ${getPriorityBorder(notif.priority)}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 bg-gradient-to-br ${getPriorityColor(notif.priority)} rounded-apple-lg flex items-center justify-center shrink-0`}>
                    {getNotificationIcon(notif.notification_type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {notif.title}
                      </h4>
                      <button
                        onClick={() => handleDismiss(notif.id)}
                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded tesla-transition"
                      >
                        <X className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {notif.message}
                    </p>

                    <div className="flex items-center gap-4 text-xs">
                      <span className={`font-medium ${
                        daysUntil <= 3 ? 'text-red-600' :
                        daysUntil <= 7 ? 'text-orange-600' :
                        'text-gray-600 dark:text-gray-400'
                      }`}>
                        {daysUntil <= 0 ? 'Today!' :
                         daysUntil === 1 ? 'Tomorrow' :
                         `${daysUntil} days`}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">
                        {new Date(notif.trigger_date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filteredNotifications.length === 0 && (
        <div className="text-center py-8">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400">All caught up!</p>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            {filter === 'all'
              ? "You don't have any active reminders"
              : `No ${filter} reminders right now`}
          </p>
        </div>
      )}

      <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 rounded-apple-xl p-4">
        <div className="flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-blue-900 dark:text-blue-300 mb-1">
              Auto-Generated Reminders
            </p>
            <p className="text-xs text-blue-700 dark:text-blue-400">
              PARA analyzes your trip and creates smart reminders for passports, visas, vaccinations, booking deadlines, and sale windows
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
