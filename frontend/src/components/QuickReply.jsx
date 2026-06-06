import { RotateCcw } from 'lucide-react';

export default function QuickReply({ replies }) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {replies.map((reply, index) => (
        <button
          key={index}
          className="px-3 py-2 bg-blue-50 border border-blue-200 rounded-full text-sm text-blue-600 font-medium hover:bg-blue-100 hover:border-blue-300 transition-all duration-200 hover:scale-105"
        >
          {reply}
        </button>
      ))}
      <button className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200">
        <RotateCcw className="w-4 h-4 text-gray-500 hover:text-blue-500" />
      </button>
    </div>
  );
}
