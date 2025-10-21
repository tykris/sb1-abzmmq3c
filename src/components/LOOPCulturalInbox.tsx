import { useState } from 'react';
import { Users, ShoppingBag, Folder, Calendar, MessageSquare, TrendingUp, ChevronRight } from 'lucide-react';

interface InboxItem {
  id: string;
  category: 'people' | 'products' | 'folders' | 'events' | 'threads' | 'trends';
  title: string;
  description: string;
  timestamp: Date;
  unread: boolean;
  thumbnail: string;
}

export default function LOOPCulturalInbox() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = {
    people: { icon: Users, label: 'People', color: 'from-blue-500 to-blue-600', emoji: '🧑' },
    products: { icon: ShoppingBag, label: 'Products', color: 'from-green-500 to-green-600', emoji: '🛍' },
    folders: { icon: Folder, label: 'Folders', color: 'from-purple-500 to-purple-600', emoji: '🗂' },
    events: { icon: Calendar, label: 'Events', color: 'from-blue-500 to-blue-600', emoji: '🎉' },
    threads: { icon: MessageSquare, label: 'Threads', color: 'from-orange-500 to-orange-600', emoji: '🧵' },
    trends: { icon: TrendingUp, label: 'Trends', color: 'from-cyan-500 to-cyan-600', emoji: '🧠' },
  };

  const [inboxItems] = useState<InboxItem[]>([
    {
      id: '1',
      category: 'people',
      title: 'Zara followed your Style Node™',
      description: 'Zara started following "Sustainable Afro-Futurism" and cloned 3 items',
      timestamp: new Date('2025-10-03T14:00:00'),
      unread: true,
      thumbnail: '👩🏽',
    },
    {
      id: '2',
      category: 'products',
      title: 'Leather Crossbody Bag - 6 new reviews',
      description: 'Item you cloned now has 6 peer reviews. Average: 4.8/5',
      timestamp: new Date('2025-10-03T12:00:00'),
      unread: true,
      thumbnail: '👜',
    },
    {
      id: '3',
      category: 'folders',
      title: '8 new items in "Paris Street Style"',
      description: 'Folder you saved was updated with fresh content',
      timestamp: new Date('2025-10-03T10:00:00'),
      unread: false,
      thumbnail: '📁',
    },
    {
      id: '4',
      category: 'events',
      title: 'Lagos Fashion Week Day 3 Recap',
      description: 'Hangout folder is ready. 23 photos, 12 participants',
      timestamp: new Date('2025-10-02T18:00:00'),
      unread: true,
      thumbnail: '🎭',
    },
    {
      id: '5',
      category: 'threads',
      title: 'Your "Gorpcore x Lagos" comment trending',
      description: '47 responses and counting. Velocity: rising',
      timestamp: new Date('2025-10-02T14:00:00'),
      unread: true,
      thumbnail: '💬',
    },
    {
      id: '6',
      category: 'trends',
      title: '"Desert Core" remixed 14 times',
      description: 'Your trend is now spiking in Tokyo, Berlin, and Nairobi',
      timestamp: new Date('2025-10-01T16:00:00'),
      unread: false,
      thumbnail: '📈',
    },
  ]);

  const filteredItems = selectedCategory === 'all'
    ? inboxItems
    : inboxItems.filter(item => item.category === selectedCategory);

  const unreadCount = inboxItems.filter(item => item.unread).length;
  const categoryCount = (cat: string) => inboxItems.filter(item => item.category === cat).length;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-600 to-orange-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Cultural Inbox</h1>
            <p className="text-white/90">Structured recap by category</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">{inboxItems.length}</p>
            <p className="text-xs text-white/80">total items</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">{unreadCount}</p>
            <p className="text-xs text-white/80">unread</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-2xl font-bold">6</p>
            <p className="text-xs text-white/80">categories</p>
          </div>
        </div>
      </div>

      {/* What is Cultural Inbox */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">📨 What is Cultural Inbox?</h2>
        <p className="text-gray-700 mb-4">
          Cultural Inbox organizes your LOOP™ memories into <span className="font-semibold">6 clear categories</span>,
          making it easy to catch up on what matters most. No more endless scrolling — just structured, actionable updates.
        </p>
      </div>

      {/* Category Filters */}
      <div className="grid grid-cols-3 md:grid-cols-7 gap-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`p-3 rounded-xl border-2 transition-all ${
            selectedCategory === 'all'
              ? 'border-purple-500 bg-purple-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <p className="text-xl mb-1">📬</p>
          <p className="text-xs font-semibold text-gray-900">All</p>
          <p className="text-xs text-gray-600">{inboxItems.length}</p>
        </button>
        {(Object.entries(categories) as [keyof typeof categories, typeof categories[keyof typeof categories]][]).map(([key, cat]) => {
          const count = categoryCount(key);
          return (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`p-3 rounded-xl border-2 transition-all ${
                selectedCategory === key
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <p className="text-xl mb-1">{cat.emoji}</p>
              <p className="text-xs font-semibold text-gray-900">{cat.label}</p>
              <p className="text-xs text-gray-600">{count}</p>
            </button>
          );
        })}
      </div>

      {/* Inbox Items */}
      <div className="space-y-3">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => {
            const cat = categories[item.category];
            const Icon = cat.icon;

            return (
              <div
                key={item.id}
                className={`bg-white rounded-xl border-2 p-4 hover:border-purple-300 transition-all ${
                  item.unread ? 'border-purple-200 bg-purple-50/30' : 'border-gray-200'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Icon & Thumbnail */}
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-10 h-10 bg-gradient-to-br ${cat.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-2xl">{item.thumbnail}</div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-bold text-gray-900">{item.title}</h3>
                      {item.unread && (
                        <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0 mt-2"></div>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-500">
                        {item.timestamp.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                      <button className="text-purple-600 text-sm font-medium flex items-center gap-1 hover:text-purple-700">
                        <span>View</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <p className="text-gray-600">No items in this category</p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button className="bg-white border-2 border-gray-200 rounded-xl p-4 hover:border-purple-300 transition-colors text-left">
          <p className="font-bold text-gray-900 mb-1">Mark All Read</p>
          <p className="text-xs text-gray-600">{unreadCount} unread items</p>
        </button>
        <button className="bg-white border-2 border-gray-200 rounded-xl p-4 hover:border-purple-300 transition-colors text-left">
          <p className="font-bold text-gray-900 mb-1">Archive Old</p>
          <p className="text-xs text-gray-600">Items older than 30 days</p>
        </button>
      </div>
    </div>
  );
}
