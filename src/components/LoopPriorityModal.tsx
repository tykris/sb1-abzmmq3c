import React, { useState } from 'react';
import { AlertCircle, Bell, X } from 'lucide-react';

interface Props {
  onConfirm: (priority: 'high' | 'medium' | 'low', reminderFrequency: 'daily' | 'weekly' | 'monthly', note?: string) => void;
  onClose: () => void;
}

const LoopPriorityModal: React.FC<Props> = ({ onConfirm, onClose }) => {
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [reminderFrequency, setReminderFrequency] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [note, setNote] = useState<string>('');

  return (
    <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50">
      <div className="bg-black border border-white/10 rounded-xl p-6 max-w-md w-full mx-4 animate-fadeIn">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white flex items-center">
            <RepeatIcon className="h-6 w-6 text-white mr-2" />
            Set Loop Priority
          </h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="mb-6">
          <label className="text-gray-400 text-sm mb-2 block">Priority Level</label>
          <div className="grid grid-cols-3 gap-2">
            {(['high', 'medium', 'low'] as const).map((level) => (
              <button
                key={level}
                onClick={() => setPriority(level)}
                className={`py-2 px-4 rounded-lg text-sm font-medium capitalize ${
                  priority === level
                    ? 'bg-white text-black'
                    : 'bg-white/10 text-white'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="text-gray-400 text-sm mb-2 block">Reminder Frequency</label>
          <div className="grid grid-cols-3 gap-2">
            {(['daily', 'weekly', 'monthly'] as const).map((frequency) => (
              <button
                key={frequency}
                onClick={() => setReminderFrequency(frequency)}
                className={`py-2 px-4 rounded-lg text-sm font-medium capitalize ${
                  reminderFrequency === frequency
                    ? 'bg-white text-black'
                    : 'bg-white/10 text-white'
                }`}
              >
                {frequency}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="text-gray-400 text-sm mb-2 block">Add a Note (Optional)</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Why do you want to remember this? (max 139 characters)"
            maxLength={139}
            className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 h-24 focus:outline-none focus:ring-2 focus:ring-white/20 resize-none"
          />
          <div className="flex justify-end mt-1">
            <span className="text-gray-400 text-xs">{note.length}/139</span>
          </div>
        </div>

        <div className="bg-white/5 rounded-lg p-4 mb-6">
          <div className="flex items-start">
            <AlertCircle className="h-5 w-5 text-white mt-0.5 mr-2 flex-shrink-0" />
            <p className="text-gray-300 text-sm">
              Loops automatically expire after 30 days. Higher priority loops will receive more frequent reminders to help you revisit important content.
            </p>
          </div>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={() => onConfirm(priority, reminderFrequency, note)}
            className="flex-1 bg-white text-black rounded-lg py-2 font-medium hover:bg-white/90 transition-colors"
          >
            Confirm
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-white/10 text-white rounded-lg py-2 font-medium hover:bg-white/20 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

// Add custom Repeat icon
const RepeatIcon = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="loop-icon"
    {...props}
  >
    <path d="m17 2 4 4-4 4" />
    <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
    <path d="m7 22-4-4 4-4" />
    <path d="M21 13v1a4 4 0 0 1-4 4H3" />
  </svg>
);

export default LoopPriorityModal;