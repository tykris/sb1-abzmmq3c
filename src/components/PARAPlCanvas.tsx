import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, DollarSign, Users, MessageCircle, Save, History, ChevronDown, ChevronUp, Plane, Hotel, Car, Activity, Utensils, Shield, Shirt, Camera, Check, Edit3, Trash2, Plus, Bell, X } from 'lucide-react';
import type { PARAPlanCanvas, PARADay, PARACard, PARAMessage } from '../services/paraOrchestrator';
import { PARACollaborationPanel } from './PARACollaborationPanel';
import { PARAVersioningPanel } from './PARAVersioningPanel';
import { PARANotificationPortal } from './PARANotificationPortal';
import { OfferComparisonPanel } from './OfferComparisonPanel';

interface PARAPlanCanvasProps {
  plan: PARAPlanCanvas;
  onSave?: () => void;
  onUpdateCard?: (cardId: string, updates: Partial<PARACard>) => void;
  onDeleteCard?: (cardId: string) => void;
  onAddCard?: (dayNumber: number, type: PARACard['type']) => void;
  onSendMessage?: (content: string, cardId?: string) => void;
  userId?: string;
  isOwner?: boolean;
}

const CARD_ICONS: Record<PARACard['type'], any> = {
  flights: Plane,
  stay: Hotel,
  ground: Car,
  activities: Activity,
  dining: Utensils,
  insurance: Shield,
  wardrobe: Shirt,
  content_plan: Camera
};

const CARD_COLORS: Record<PARACard['type'], string> = {
  flights: 'from-blue-500 to-cyan-500',
  stay: 'from-purple-500 to-pink-500',
  ground: 'from-green-500 to-emerald-500',
  activities: 'from-orange-500 to-red-500',
  dining: 'from-yellow-500 to-orange-500',
  insurance: 'from-gray-500 to-gray-700',
  wardrobe: 'from-pink-500 to-purple-500',
  content_plan: 'from-cyan-500 to-blue-500'
};

export const PARAPlanCanvas: React.FC<PARAPlanCanvasProps> = ({
  plan,
  onSave,
  onUpdateCard,
  onDeleteCard,
  onAddCard,
  onSendMessage,
  userId,
  isOwner = true
}) => {
  const [expandedDays, setExpandedDays] = useState<Set<number>>(new Set([0, 1, 2]));
  const [showRationale, setShowRationale] = useState(true);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [userMessage, setUserMessage] = useState('');
  const [activePanel, setActivePanel] = useState<'rationale' | 'collab' | 'versions' | 'notifications'>('rationale');
  const [showOffersModal, setShowOffersModal] = useState(false);
  const [currentCardRfpId, setCurrentCardRfpId] = useState<string | null>(null);

  const toggleDay = (dayNumber: number) => {
    setExpandedDays(prev => {
      const next = new Set(prev);
      if (next.has(dayNumber)) {
        next.delete(dayNumber);
      } else {
        next.add(dayNumber);
      }
      return next;
    });
  };

  const renderCard = (card: PARACard) => {
    const Icon = CARD_ICONS[card.type];
    const gradient = CARD_COLORS[card.type];
    const isSelected = selectedCard === card.id;

    return (
      <div
        key={card.id}
        onClick={() => setSelectedCard(card.id)}
        className={`premium-card p-4 cursor-pointer hover-lift ${
          isSelected ? 'border-purple-500 ring-2 ring-purple-200' : 'border-transparent'
        }`}
      >
        <div className="flex items-start gap-3">
          <div className={`w-12 h-12 rounded-apple-lg bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 shadow-tesla`}>
            <Icon className="w-6 h-6 text-white" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-bold text-gray-900 dark:text-white text-sm">{card.title}</h4>
              <div className="flex items-center gap-1">
                {card.estimatedCost > 0 && (
                  <span className="text-xs font-bold text-gray-900 dark:text-white">
                    ${card.estimatedCost.toFixed(0)}
                  </span>
                )}
                {onUpdateCard && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onUpdateCard(card.id, {});
                    }}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                  >
                    <Edit3 className="w-3 h-3 text-gray-500" />
                  </button>
                )}
                {onDeleteCard && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteCard(card.id);
                    }}
                    className="p-1 hover:bg-red-100 dark:hover:bg-red-900/20 rounded"
                  >
                    <Trash2 className="w-3 h-3 text-red-500" />
                  </button>
                )}
              </div>
            </div>

            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
              {card.description}
            </p>

            {card.aiRankingScore > 0 && (
              <div className="mt-2 flex items-center gap-2">
                <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-apple-sm flex-1 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${gradient} rounded-apple-sm tesla-transition`}
                    style={{ width: `${(card.aiRankingScore / 10) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-gray-600 dark:text-gray-400">
                  {card.aiRankingScore.toFixed(1)}
                </span>
              </div>
            )}

            {card.hasOffers && (
              <div className="mt-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentCardRfpId(card.rfpId || null);
                    setShowOffersModal(true);
                  }}
                  className="w-full px-3 py-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs rounded-apple-lg hover:from-blue-600 hover:to-cyan-600 tesla-transition shadow-tesla hover:shadow-premium hover-scale"
                >
                  View {card.data?.offerCount || 0} Offers
                </button>
              </div>
            )}

            {isSelected && card.rationale && (
              <div className="mt-3 p-2 bg-purple-50 dark:bg-purple-900/20 rounded-apple-lg border border-purple-200 dark:border-purple-800 tesla-transition">
                <p className="text-xs text-purple-900 dark:text-purple-100 leading-relaxed">
                  <span className="font-bold">Why: </span>
                  {card.rationale}
                </p>
              </div>
            )}

            <div className="mt-2 flex items-center gap-2">
              <span className={`text-xs px-2 py-0.5 rounded-apple-sm font-medium tesla-transition ${
                card.status === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300' :
                card.status === 'confirmed' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300' :
                card.status === 'booked' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300' :
                'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
              }`}>
                {card.status}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderDay = (day: PARADay) => {
    const isExpanded = expandedDays.has(day.dayNumber);

    return (
      <div key={day.dayNumber} className="glass-card p-4 border border-gray-200 dark:border-gray-800">
        <button
          onClick={() => toggleDay(day.dayNumber)}
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-apple-lg flex items-center justify-center text-white font-bold shadow-tesla">
              {day.dayNumber}
            </div>
            <div className="text-left">
              <h3 className="font-bold text-gray-900 dark:text-white">{day.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{day.date}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {day.totalCost > 0 && (
              <div className="text-right">
                <div className="text-xs text-gray-500 dark:text-gray-500">Day Cost</div>
                <div className="font-bold text-gray-900 dark:text-white">
                  ${day.totalCost.toFixed(0)}
                </div>
              </div>
            )}
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </div>
        </button>

        {isExpanded && (
          <div className="mt-4 space-y-3">
            {day.cards.length > 0 ? (
              day.cards.map(card => renderCard(card))
            ) : (
              <div className="text-center py-8 text-gray-500 dark:text-gray-500">
                <p className="text-sm">No cards for this day yet</p>
              </div>
            )}

            {onAddCard && (
              <button
                onClick={() => onAddCard(day.dayNumber, 'activities')}
                className="w-full py-3 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-apple-xl text-gray-500 dark:text-gray-400 hover:border-purple-500 hover:text-purple-600 dark:hover:text-purple-400 tesla-transition hover-scale flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span className="text-sm font-medium">Add Card</span>
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderRationaleThread = () => {
    return (
      <div className="space-y-3">
        {plan.rationaleMessages.map(msg => (
          <div
            key={msg.id}
            className={`p-4 rounded-apple-xl tesla-transition ${
              msg.author === 'para_ai'
                ? 'bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800'
                : msg.author === 'user'
                ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 ml-8'
                : 'bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
            }`}
          >
            <div className="flex items-start gap-2 mb-2">
              <div className={`w-8 h-8 rounded-apple-md flex items-center justify-center text-xs font-bold shadow-tesla ${
                msg.author === 'para_ai' ? 'bg-purple-500 text-white' :
                msg.author === 'user' ? 'bg-blue-500 text-white' :
                'bg-gray-500 text-white'
              }`}>
                {msg.author === 'para_ai' ? 'AI' : msg.author === 'user' ? 'ME' : 'SYS'}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">
                    {msg.author.replace('_', ' ')} • {msg.type}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-900 dark:text-white whitespace-pre-line leading-relaxed">
              {msg.content}
            </p>
          </div>
        ))}

        {onSendMessage && (
          <div className="pt-2">
            <div className="flex gap-2">
              <input
                type="text"
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && userMessage.trim()) {
                    onSendMessage(userMessage, selectedCard || undefined);
                    setUserMessage('');
                  }
                }}
                placeholder="Ask PARA anything about your plan..."
                className="flex-1 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-apple-xl text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent tesla-transition"
              />
              <button
                onClick={() => {
                  if (userMessage.trim()) {
                    onSendMessage(userMessage, selectedCard || undefined);
                    setUserMessage('');
                  }
                }}
                disabled={!userMessage.trim()}
                className="px-4 py-2 bg-purple-600 text-white rounded-apple-xl hover:bg-purple-700 tesla-transition shadow-tesla hover:shadow-premium hover-scale disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="premium-card p-6 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{plan.title}</h1>
            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{plan.days.length} days</span>
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                <span>${plan.totalEstimatedCost.toFixed(0)} estimated</span>
              </div>
              <div className="flex items-center gap-1">
                <Check className="w-4 h-4" />
                <span>{plan.feasibilityScore}% feasible</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onSave && (
              <button
                onClick={onSave}
                className="px-4 py-2 bg-purple-600 text-white rounded-apple-xl hover:bg-purple-700 tesla-transition shadow-tesla hover:shadow-premium hover-scale flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Plan
              </button>
            )}
          </div>
        </div>

        <div className={`h-3 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden ${
          plan.feasibilityScore < 70 ? 'ring-2 ring-red-500' :
          plan.feasibilityScore < 85 ? 'ring-2 ring-yellow-500' :
          'ring-2 ring-green-500'
        }`}>
          <div
            className={`h-full tesla-transition ${
              plan.feasibilityScore < 70 ? 'bg-red-500' :
              plan.feasibilityScore < 85 ? 'bg-yellow-500' :
              'bg-green-500'
            }`}
            style={{ width: `${plan.feasibilityScore}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Itinerary Spine
          </h2>
          {plan.days.map(day => renderDay(day))}
        </div>

        <div className="space-y-4">
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setActivePanel('rationale')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-apple-xl tesla-transition hover-scale ${
                activePanel === 'rationale'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Chat</span>
            </button>
            <button
              onClick={() => setActivePanel('collab')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-apple-xl tesla-transition hover-scale ${
                activePanel === 'collab'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              <Users className="w-4 h-4" />
              <span className="text-sm font-medium">Team</span>
            </button>
            <button
              onClick={() => setActivePanel('versions')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-apple-xl tesla-transition hover-scale ${
                activePanel === 'versions'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              <History className="w-4 h-4" />
              <span className="text-sm font-medium">Versions</span>
            </button>
            <button
              onClick={() => setActivePanel('notifications')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-apple-xl tesla-transition hover-scale ${
                activePanel === 'notifications'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              <Bell className="w-4 h-4" />
              <span className="text-sm font-medium">Alerts</span>
            </button>
          </div>

          {activePanel === 'rationale' && (
            <div className="premium-card p-4">
              {renderRationaleThread()}
            </div>
          )}

          {activePanel === 'collab' && userId && (
            <PARACollaborationPanel
              planCanvasId={plan.canvasId}
              isOwner={isOwner}
            />
          )}

          {activePanel === 'versions' && (
            <PARAVersioningPanel
              planCanvasId={plan.canvasId}
              onLoadVersion={(data) => {
                console.log('Loading version:', data);
              }}
            />
          )}

          {activePanel === 'notifications' && userId && (
            <PARANotificationPortal
              planCanvasId={plan.canvasId}
              userId={userId}
            />
          )}

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-4">
            <h3 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <History className="w-4 h-4" />
              Plan Versions
            </h3>
            <div className="space-y-2">
              <button className="w-full px-3 py-2 bg-purple-100 dark:bg-purple-900/20 text-purple-900 dark:text-purple-100 rounded-apple-lg text-sm font-medium shadow-tesla">
                Current Plan (v{plan.canvasId.split('-')[1]?.slice(0, 3) || '1'})
              </button>
              <button className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-apple-lg text-sm hover:bg-gray-200 dark:hover:bg-gray-700 tesla-transition hover-scale">
                Save as Version B
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showOffersModal && currentCardRfpId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowOffersModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="premium-card max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-premium"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Vendor Offers
                </h2>
                <button
                  onClick={() => setShowOffersModal(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-apple-lg tesla-transition"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto max-h-[calc(90vh-88px)]">
                <OfferComparisonPanel
                  rfpId={currentCardRfpId}
                  onSelectOffer={(offerId) => {
                    console.log('Selected offer:', offerId);
                    setShowOffersModal(false);
                  }}
                  onCounterOffer={(offerId, counterType) => {
                    console.log('Counter offer:', offerId, counterType);
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
