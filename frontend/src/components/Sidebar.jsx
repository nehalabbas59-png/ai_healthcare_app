import { useLocation, useNavigate } from 'react-router-dom';
import {
  Plus,
  MessageSquare,
  Stethoscope,
  BookOpen,
  Clock,
  Settings,
  Heart,
  LogOut,
} from 'lucide-react';
import { navigationItems } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const iconMap = {
  Plus,
  MessageSquare,
  Stethoscope,
  BookOpen,
  Clock,
  Settings,
};

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const activeItem = location.pathname === '/chat' ? 'new-chat' : location.pathname.split('/')[1] || 'new-chat';
  const { user, signOut } = useAuth();

  const handleNewChat = () => {
    navigate('/chat');
  };

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200 flex items-center gap-2">
        <Heart className="w-6 h-6 text-blue-500 fill-blue-500" />
        <span className="text-xl font-bold text-gray-900">MediAI</span>
      </div>

      {/* New Chat Button removed (duplicate) */}

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-2 overflow-y-auto">
        {navigationItems.map((item) => {
          const IconComponent = iconMap[item.icon];
          const isActive = activeItem === item.id;

          return (
            <button
              key={item.id}
              onClick={() => navigate(`/${item.id === 'new-chat' ? 'chat' : item.id}`)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all duration-200 ${
                isActive
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <IconComponent className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="px-4 pb-4">
        <div className="border-t border-gray-200 pt-4">
          {!user ? (
            <div className="bg-white rounded-3xl p-4 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-lg shadow-sm">
                    G
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Guest User</p>
                  <p className="text-xs text-gray-500">Sign in to sync your health history.</p>
                </div>
              </div>
              <div className="grid gap-2">
                <button
                  onClick={() => navigate('/signin')}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-medium"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate('/signup')}
                  className="w-full py-3 rounded-2xl border border-blue-200 text-blue-600 text-sm font-medium bg-white"
                >
                  Create Account
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-14 w-14 rounded-full bg-blue-50 flex items-center justify-center">
                  <div className="h-10 w-10 rounded-full bg-blue-600 text-white grid place-items-center text-base font-semibold shadow-sm">
                    {(() => {
                      if (user?.name) {
                        const parts = user.name.split(' ').filter(Boolean);
                        return (parts[0]?.[0] || 'G') + (parts[1]?.[0] || '');
                      }
                      return user?.email?.[0]?.toUpperCase() || 'G';
                    })()}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-950">{user?.name || user?.email || 'User'}</p>
                  <p className="text-xs text-slate-500">{user?.email || 'Not available'}</p>
                </div>
              </div>

              <div>
                <button
                  onClick={() => signOut()}
                  className="w-full rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-left text-sm font-semibold text-red-600 hover:bg-red-100 transition"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
