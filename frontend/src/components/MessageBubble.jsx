import { Heart, ThumbsUp, ThumbsDown } from 'lucide-react';

export default function MessageBubble({ sender, text, timestamp }) {
  const isAI = sender === 'ai';

  return (
    <div className={`flex ${isAI ? 'justify-start' : 'justify-end'} mb-6`}>
      <div className={`flex gap-3 max-w-xs ${isAI ? '' : 'flex-row-reverse'}`}>
        {isAI && (
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <Heart className="w-4 h-4 text-blue-500 fill-blue-500" />
          </div>
        )}

        <div className={`flex flex-col ${isAI ? '' : 'items-end'}`}>
          <div
            className={`px-4 py-3 rounded-xl whitespace-pre-wrap ${
              isAI
                ? 'bg-gray-100 text-gray-900 rounded-tl-none'
                : 'bg-gradient-blue text-white rounded-tr-none'
            }`}
          >
            <p className="text-sm leading-relaxed">{text}</p>
          </div>

          <div className={`mt-1 flex items-center gap-2 text-xs ${isAI ? 'flex-row' : 'flex-row-reverse'}`}>
            <span className="text-gray-500">{timestamp}</span>
            {isAI && (
              <div className="flex gap-1">
                <button className="p-1 hover:bg-gray-100 rounded transition-colors duration-200">
                  <ThumbsUp className="w-4 h-4 text-gray-400 hover:text-blue-500" />
                </button>
                <button className="p-1 hover:bg-gray-100 rounded transition-colors duration-200">
                  <ThumbsDown className="w-4 h-4 text-gray-400 hover:text-red-500" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
