import { useState } from 'react';
import { Send } from 'lucide-react';

export default function ChatInput({ onSend, disabled = false }) {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim() && !disabled) {
      onSend?.(input);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !disabled) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-4 left-64 right-0 bg-white border-t border-gray-200 p-4">
      {/* Input Section */}
      <div className="max-w-4xl mx-auto mb-3">
        <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-2xl p-3 focus-within:border-blue-300 focus-within:shadow-soft transition-all duration-200">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={
              disabled
                ? 'Waiting for AI response...'
                : 'Type your message...'
            }
            rows="1"
            disabled={disabled}
            className="flex-1 bg-transparent outline-none text-sm text-gray-900 placeholder-gray-400 resize-none leading-6 py-2 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ minHeight: '44px', maxHeight: '100px' }}
          />

          <button
            onClick={handleSend}
            disabled={disabled}
            className="p-2 bg-gradient-blue text-white rounded-lg hover:shadow-soft-lg transition-all duration-200 hover:scale-110 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="text-center text-xs text-gray-500 px-4">
        <p>
          MediAI provides general information and not medical advice.
          <br />
          Please consult a healthcare professional for medical concerns.
        </p>
      </div>
    </div>
  );
}
