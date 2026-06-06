const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const apiClient = async (endpoint, options = {}) => {
  const base = API_BASE.endsWith('/') ? API_BASE.slice(0, -1) : API_BASE;
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${base}${path}`;
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Server unreachable. Is the backend running on port 8000?');
  }

  if (!response.ok) {
    const error = new Error(data.message || 'API request failed');
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
};

export const authAPI = {
  register: (name, email, password) =>
    apiClient('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),

  login: (email, password) =>
    apiClient('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  getMe: (token) =>
    apiClient('/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export const sessionsAPI = {
  getUserSessions: (token) =>
    apiClient('/sessions', {
      headers: { Authorization: `Bearer ${token}` },
    }),

  createSession: (token, title) =>
    apiClient('/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ title }),
    }),
};

export const chatAPI = {
  sendMessage: (token, session_id, content) =>
    apiClient('/chat/send', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ session_id, content }),
    }),
};

export const messagesAPI = {
  saveMessage: (token, session_id, content) =>
    apiClient('/messages', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ session_id, content }),
    }),

  getSessionMessages: (token, session_id) =>
    apiClient(`/messages/${session_id}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export const profileAPI = {
  getProfile: (token) =>
    apiClient('/profile', {
      headers: { Authorization: `Bearer ${token}` },
    }),

  updateProfile: (token, profileData) =>
    apiClient('/profile', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(profileData),
    }),
};

export const predictionAPI = {
  predict: (text, token = null) => {
    const options = {
      method: 'POST',
      body: JSON.stringify({ text }),
    };
    if (token) {
      options.headers = { Authorization: `Bearer ${token}` };
    }
    return apiClient('/predict', options);
  },

  getHistory: (token) =>
    apiClient('/history', {
      headers: { Authorization: `Bearer ${token}` },
    }),

  health: () => apiClient('/health'),
  version: () => apiClient('/version'),
};

export default apiClient;
