import { useRef, useEffect, useState } from 'react';
import Header from '../components/Header';
import MessageBubble from '../components/MessageBubble';
import ChatInput from '../components/ChatInput';
import { useAuth } from '../context/AuthContext';
import { chatAPI, messagesAPI } from '../utils/api';
import { sessionsAPI } from '../utils/api';

export default function Chat() {
  const messagesEndRef = useRef(null);
  const { token, isAuthenticated } = useAuth();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sessionId, setSessionId] = useState(null);

  // Initialize or get session on mount
  useEffect(() => {
    const initSession = async () => {
      if (!isAuthenticated || !token) {
        setSessionId('guest-' + Date.now());
        return;
      }

      try {
        // Try to create a new session
        const response = await sessionsAPI.createSession(
          token,
          `Chat ${new Date().toLocaleString()}`
        );
        setSessionId(response.session_id);
      } catch (err) {
        console.error('Failed to create session:', err);
        // Fallback to temporary session ID
        setSessionId('guest-' + Date.now());
      }
    };

    initSession();
  }, [token, isAuthenticated]);

  // Load existing messages when session is created
  useEffect(() => {
    const loadSessionMessages = async () => {
      if (!sessionId || !token) return;

      try {
        const existingMessages = await messagesAPI.getSessionMessages(
          token,
          sessionId
        );

        if (existingMessages && Array.isArray(existingMessages)) {
          const formattedMessages = existingMessages.map((msg) => ({
            id: Math.random(),
            sender: msg.role || msg.sender,
            text: msg.content || msg.text,
            timestamp: msg.timestamp || formatTime(new Date()),
          }));
          setMessages(formattedMessages);
        }
      } catch (err) {
        console.error('Failed to load existing messages:', err);
        // Continue without loading previous messages
      }
    };

    loadSessionMessages();
  }, [sessionId, token]);

  // Auto-scroll to latest message when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Format timestamp for display
  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  // Handle incoming message from ChatInput
  const handleSendMessage = async (messageText) => {
    if (!messageText.trim() || !sessionId) return;

    // Add user message to UI immediately
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: messageText,
      timestamp: formatTime(new Date()),
    };

    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setLoading(true);
    setError(null);

    try {
      // Send message to backend (this saves to MongoDB)
      const response = await chatAPI.sendMessage(
        token || null,
        sessionId,
        messageText
      );

      // Add AI response to chat
      const aiMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        text: response.response || 'No response received',
        timestamp: formatTime(new Date()),
      };

      setMessages((prevMessages) => [...prevMessages, aiMessage]);
      setError(null);
    } catch (err) {
      const errorMessage =
        err.message || 'Failed to get AI response. Please try again.';
      setError(errorMessage);
      console.error('Chat error:', err);

      // Add error message to chat
      const errorMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: `Error: ${errorMessage}`,
        timestamp: formatTime(new Date()),
      };
      setMessages((prevMessages) => [...prevMessages, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <Header />

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto pt-20 pb-48">
        <div className="max-w-4xl mx-auto px-6 py-8 h-full flex flex-col">
          {messages.length === 0 ? (
            // Welcome State - Empty Chat
            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-3">
                  Welcome to MediAI
                </h1>
                <p className="text-lg text-gray-600 max-w-md mx-auto leading-relaxed">
                  Describe your symptoms or ask a health-related question to get
                  started.
                </p>
              </div>
            </div>
          ) : (
            // Messages List
            <div className="flex flex-col gap-2">
              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  sender={message.sender}
                  text={message.text}
                  timestamp={message.timestamp}
                />
              ))}

              {/* Loading indicator */}
              {loading && (
                <div className="flex justify-start mb-6">
                  <div className="flex gap-3 max-w-xs">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="animate-pulse text-blue-500">💭</div>
                    </div>
                    <div className="bg-gray-100 text-gray-900 rounded-xl rounded-tl-none px-4 py-3">
                      <p className="text-sm">Thinking...</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Scroll anchor */}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Chat Input */}
      <ChatInput onSend={handleSendMessage} disabled={loading} />
    </div>
  );
}
