import { useState } from 'react';
import { Users, Camera, ShoppingBag, MessageSquare, MapPin, Clock, Play, Download, Share2, Star } from 'lucide-react';

interface HangoutMemory {
  id: string;
  eventName: string;
  location: string;
  date: Date;
  duration: string;
  attendees: {
    id: string;
    name: string;
    avatar: string;
    facePinVerified: boolean;
  }[];
  highlights: {
    id: string;
    type: 'photo' | 'video';
    thumbnail: string;
    capturedBy: string;
    timestamp: Date;
  }[];
  recommendations: {
    id: string;
    title: string;
    recommendedBy: string;
    category: string;
  }[];
  productsCloned: {
    id: string;
    name: string;
    price: number;
    clonedBy: string;
  }[];
  conversationHighlights: {
    topic: string;
    participants: string[];
    keyTakeaway: string;
  }[];
}

export default function LOOPHangoutRecall() {
  const [selectedTab, setSelectedTab] = useState<'timeline' | 'people' | 'content' | 'commerce'>('timeline');

  const mockHangout: HangoutMemory = {
    id: 'hangout_1',
    eventName: 'Lagos Fashion Week - Day 2',
    location: 'Eko Hotel & Suites, Lagos',
    date: new Date('2025-10-01T14:00:00'),
    duration: '4h 23m',
    attendees: [
      { id: '1', name: 'Aisha Mohammed', avatar: '👩🏾', facePinVerified: true },
      { id: '2', name: 'Chioma Okafor', avatar: '👩🏾‍🦱', facePinVerified: true },
      { id: '3', name: 'Zainab Hassan', avatar: '👩🏽', facePinVerified: false },
      { id: '4', name: 'Funke Adeyemi', avatar: '👩🏿', facePinVerified: true },
    ],
    highlights: [
      { id: '1', type: 'photo', thumbnail: '📸', capturedBy: 'Aisha Mohammed', timestamp: new Date('2025-10-01T14:30:00') },
      { id: '2', type: 'video', thumbnail: '🎥', capturedBy: 'You', timestamp: new Date('2025-10-01T15:15:00') },
      { id: '3', type: 'photo', thumbnail: '📸', capturedBy: 'Chioma Okafor', timestamp: new Date('2025-10-01T16:45:00') },
    ],
    recommendations: [
      { id: '1', title: 'Adire Print Blazer by @studio_lagos', recommendedBy: 'Aisha Mohammed', category: 'Fashion' },
      { id: '2', title: 'Sustainable Jewelry Collection', recommendedBy: 'Zainab Hassan', category: 'Accessories' },
    ],
    productsCloned: [
      { id: '1', name: 'Traditional Gele Headwrap', price: 45000, clonedBy: 'You' },
      { id: '2', name: 'Ankara Palazzo Pants', price: 28000, clonedBy: 'Chioma Okafor' },
    ],
    conversationHighlights: [
      {
        topic: 'Sustainable Fashion in Nigeria',
        participants: ['You', 'Aisha Mohammed', 'Zainab Hassan'],
        keyTakeaway: 'Local sourcing is key to reducing carbon footprint',
      },
      {
        topic: 'Digital Fashion Show Future',
        participants: ['All attendees'],
        keyTakeaway: 'AR try-ons could revolutionize fashion weeks',
      },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-600 to-orange-600 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold mb-2">{mockHangout.eventName}</h1>
            <div className="flex items-center gap-4 text-white/90 text-sm">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{mockHangout.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{mockHangout.date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold">{mockHangout.duration}</p>
            <p className="text-sm text-white/80">total time</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-bold">{mockHangout.attendees.length}</p>
            <p className="text-xs text-white/80">people</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-bold">{mockHangout.highlights.length}</p>
            <p className="text-xs text-white/80">highlights</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-bold">{mockHangout.recommendations.length}</p>
            <p className="text-xs text-white/80">recommendations</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-bold">{mockHangout.productsCloned.length}</p>
            <p className="text-xs text-white/80">clones</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl py-3 px-4 font-medium flex items-center justify-center gap-2 hover:shadow-lg transition-all">
          <Play className="w-4 h-4" />
          <span>Replay Timeline</span>
        </button>
        <button className="bg-white border border-gray-200 rounded-xl py-3 px-4 font-medium flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
          <Download className="w-4 h-4" />
        </button>
        <button className="bg-white border border-gray-200 rounded-xl py-3 px-4 font-medium flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        {[
          { id: 'timeline', label: 'Timeline', icon: Clock },
          { id: 'people', label: 'People', icon: Users },
          { id: 'content', label: 'Content', icon: Camera },
          { id: 'commerce', label: 'Commerce', icon: ShoppingBag },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 ${
                selectedTab === tab.id
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Timeline Tab */}
      {selectedTab === 'timeline' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900">Replayable Timeline</h2>
          {mockHangout.highlights.map((highlight, index) => (
            <div key={highlight.id} className="relative pl-8 pb-4 border-l-2 border-purple-200 last:border-l-0">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">{index + 1}</span>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {highlight.type === 'photo' ? '📸 Photo captured' : '🎥 Video recorded'}
                    </p>
                    <p className="text-sm text-gray-600">by {highlight.capturedBy}</p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {highlight.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div className="w-full h-32 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center text-4xl">
                  {highlight.thumbnail}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* People Tab */}
      {selectedTab === 'people' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900">Face Pin™ Verified Attendees</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockHangout.attendees.map((attendee) => (
              <div
                key={attendee.id}
                className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-4"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-3xl">
                  {attendee.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-900">{attendee.name}</p>
                    {attendee.facePinVerified && (
                      <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                        <Star className="w-3 h-3 text-white fill-white" />
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">
                    {attendee.facePinVerified ? 'Face Pin™ Verified' : 'Pending verification'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Content Tab */}
      {selectedTab === 'content' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900">Highlights & Recommendations</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Recommendations Made</h3>
            <div className="space-y-2">
              {mockHangout.recommendations.map((rec) => (
                <div key={rec.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <MessageSquare className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{rec.title}</p>
                    <p className="text-sm text-gray-600">
                      Recommended by {rec.recommendedBy} • {rec.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border border-purple-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Conversation Highlights</h3>
            <div className="space-y-3">
              {mockHangout.conversationHighlights.map((convo, index) => (
                <div key={index} className="bg-white rounded-lg p-3">
                  <p className="font-medium text-gray-900 mb-1">{convo.topic}</p>
                  <p className="text-sm text-gray-600 mb-2">{convo.participants.join(', ')}</p>
                  <div className="bg-purple-100 rounded px-3 py-2">
                    <p className="text-xs font-semibold text-purple-900 mb-1">Key Takeaway:</p>
                    <p className="text-sm text-purple-800">{convo.keyTakeaway}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Commerce Tab */}
      {selectedTab === 'commerce' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900">Products Cloned</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockHangout.productsCloned.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg border border-gray-200 p-4"
              >
                <div className="w-full h-32 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg mb-3 flex items-center justify-center text-4xl">
                  👗
                </div>
                <p className="font-semibold text-gray-900 mb-1">{product.name}</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">by {product.clonedBy}</p>
                  <p className="font-bold text-purple-600">₦{product.price.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200 p-4">
            <p className="text-sm text-green-900">
              <span className="font-semibold">Commerce Generated:</span> This hangout generated{' '}
              <span className="font-bold">₦{mockHangout.productsCloned.reduce((sum, p) => sum + p.price, 0).toLocaleString()}</span>{' '}
              in clones. You earned <span className="font-bold">₦8,200</span> in attribution royalties.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
