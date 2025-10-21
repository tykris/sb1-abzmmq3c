import React from 'react';
import { ShoppingBag, Users, ThumbsUp, MessageSquare, Sparkles } from 'lucide-react';

interface CoShoppingPromptProps {
  feedId: string;
  onCreateSession?: () => void;
}

const CoShoppingPrompt: React.FC<CoShoppingPromptProps> = ({ feedId, onCreateSession }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 rounded-2xl p-6 group hover:scale-[1.02] transition-all duration-300 cursor-pointer">
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative">
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <ShoppingBag className="w-6 h-6 text-white" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-bold text-white">Shop Together</h3>
              <Sparkles className="w-5 h-5 text-yellow-300" />
            </div>
            <p className="text-white/90 text-sm leading-relaxed">
              Create a co-shopping session and invite friends to vote on products, share opinions, and shop as a group
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-white/90" />
              <span className="text-xs font-medium text-white/90">Group Shop</span>
            </div>
            <p className="text-xs text-white/70">Shop with friends</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <ThumbsUp className="w-4 h-4 text-white/90" />
              <span className="text-xs font-medium text-white/90">Vote & Review</span>
            </div>
            <p className="text-xs text-white/70">Get instant feedback</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <MessageSquare className="w-4 h-4 text-white/90" />
              <span className="text-xs font-medium text-white/90">Live Chat</span>
            </div>
            <p className="text-xs text-white/70">Discuss in real-time</p>
          </div>
        </div>

        <button
          onClick={onCreateSession}
          className="w-full py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-50 transition-all hover:shadow-lg group-hover:scale-[1.02]"
        >
          Create Co-Shopping Session
        </button>

        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-white/70">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-6 h-6 rounded-full bg-white/20 border-2 border-blue-500 flex items-center justify-center text-white text-xs font-medium"
              >
                {i === 4 ? '+' : ''}
              </div>
            ))}
          </div>
          <span>12 active sessions right now</span>
        </div>
      </div>

      <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
      <div className="absolute -top-6 -left-6 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
    </div>
  );
};

export default CoShoppingPrompt;
