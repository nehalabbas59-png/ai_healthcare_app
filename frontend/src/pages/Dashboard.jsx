import { useNavigate } from 'react-router-dom';
import { Plus, MessageCircle } from 'lucide-react';
import ConversationCard from '../components/ConversationCard';
import { useAuth } from '../context/AuthContext';
import { loadUserSessions } from '../loaders/sessionLoader';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loadingSessions, setLoadingSessions] = useState(false);
  const { token } = useAuth();

  useEffect(() => {
    let mounted = true;
    const loadSessions = async () => {
      if (!isAuthenticated) return;
      setLoadingSessions(true);
      try {
        const data = await loadUserSessions(token);
        if (mounted) setSessions(data || []);
      } catch (err) {
        console.error('Failed to load sessions', err);
      } finally {
        if (mounted) setLoadingSessions(false);
      }
    };

    loadSessions();

    return () => {
      mounted = false;
    };
  }, [isAuthenticated, token]);

  return (
    <div className="flex-1 overflow-auto">
      {/* Greeting Section */}
      <div className="px-8 pt-12 pb-8 text-center">
        <h2 className="text-lg text-gray-600 mb-4">
          {user ? `Good morning, ${user.name || user.email || 'User'}` : 'Welcome to MedAi'}{user ? ' 👋' : ''}
        </h2>
        <h1 className="text-4xl font-bold text-gray-900 mb-3 leading-tight">
          How can I help you<br />with your health today?
        </h1>
        <p className="text-gray-600 text-sm mb-8">
          Ask anything about symptoms, medications, treatments, healthy habits and more.
        </p>
      </div>

      {/* Popular Questions section removed per request */}

      {/* Recent Conversations Section: show only server-stored sessions for authenticated users */}
      {isAuthenticated ? (
        sessions && sessions.length > 0 ? (
          <div className="px-8 py-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Recent Conversations</h2>
              <button className="text-sm text-blue-500 hover:text-blue-600 font-medium transition-colors duration-200">
                View all
              </button>
            </div>

            <div className="space-y-3 pb-8">
              {sessions.map((s) => (
                <ConversationCard
                  key={s.session_id || s.id || s.title}
                  title={s.title || 'Untitled conversation'}
                  preview={s.preview || ''}
                  time={s.created_at ? new Date(s.created_at).toLocaleString() : ''}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="px-8 pt-0 pb-8">
            <div className="mx-auto max-w-3xl rounded-[32px] border border-slate-200/80 bg-slate-50 p-10 text-center shadow-[0_30px_80px_-40px_rgba(15,23,42,0.25)]">
              <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg">
                <MessageCircle className="h-10 w-10" />
                <span className="absolute -left-2 top-4 h-3 w-3 rounded-full bg-white/90 shadow-sm"></span>
                <span className="absolute top-2 right-4 h-2 w-2 rounded-full bg-white/90 shadow-sm"></span>
                <span className="absolute bottom-3 left-12 h-2 w-2 rounded-full bg-white/90 shadow-sm"></span>
              </div>
              <h2 className="text-2xl font-semibold text-slate-950 mb-3">No conversations yet</h2>
              <p className="mx-auto max-w-2xl text-base leading-7 text-slate-500">
                Start your first chat to get health information, symptom guidance, medication details, and wellness advice.
              </p>
              <div className="mt-8">
                <button
                  onClick={() => navigate('/chat')}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-300/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <Plus className="w-5 h-5" />
                  Start New Chat
                </button>
              </div>
            </div>
          </div>
        )
      ) : (
        <div className="px-8 py-8">
          <div className="rounded-3xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Create an account to keep your chat history</h2>
            <p className="text-sm text-gray-600">
              Track past discussions and access them anytime by signing in or creating an account.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
