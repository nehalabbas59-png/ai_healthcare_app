import { useNavigate } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';

export default function ConversationCard({ title, preview, time }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/chat')}
      className="w-full text-left p-4 bg-white border border-gray-200 rounded-xl hover:shadow-soft-lg hover:border-blue-200 transition-all duration-200 hover:translate-x-1"
    >
      <div className="flex items-start gap-3">
        <MessageSquare className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-gray-900 mb-1 truncate">{title}</h3>
          <p className="text-xs text-gray-500 truncate">{preview}</p>
        </div>
      </div>
      <p className="text-xs text-gray-400 mt-2">{time}</p>
    </button>
  );
}
