import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Shield, MoreVertical } from 'lucide-react';

export default function Header() {
  const navigate = useNavigate();

  return (
    <div className="fixed top-0 left-64 right-0 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-40">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-blue-500 fill-blue-500" />
          <div>
            <h1 className="text-sm font-semibold text-gray-900">MediAI</h1>
            <p className="text-xs text-gray-500">AI Health Assistant</p>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200">
          <Shield className="w-5 h-5 text-gray-600" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200">
          <MoreVertical className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>
  );
}
