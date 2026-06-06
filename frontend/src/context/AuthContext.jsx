import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { login, register, fetchCurrentUser } from '../actions/authActions';
import { loadCurrentUser } from '../loaders/authLoader';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('authToken');
    const storedUser = localStorage.getItem('authUser');

    if (storedToken) {
      setToken(storedToken);

      const restoreUser = async () => {
        try {
          const currentUser = await loadCurrentUser(storedToken);
          setUser(currentUser);
          localStorage.setItem('authUser', JSON.stringify(currentUser));
        } catch {
          setToken(null);
          setUser(null);
          localStorage.removeItem('authToken');
          localStorage.removeItem('authUser');
        } finally {
          setLoading(false);
        }
      };

      restoreUser();
    } else {
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      setLoading(false);
    }
  }, []);

  const signIn = useCallback(async ({ email, password }) => {
    try {
      setError(null);
      const response = await login(email, password);
      const tokenValue = response.access_token;
      const currentUser = await fetchCurrentUser(tokenValue);

      setToken(tokenValue);
      setUser(currentUser);
      localStorage.setItem('authToken', tokenValue);
      localStorage.setItem('authUser', JSON.stringify(currentUser));

      return { token: tokenValue, user: currentUser };
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const signUp = useCallback(async ({ name, email, password }) => {
    try {
      setError(null);
      const response = await register(name, email, password);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const verifyOTP = useCallback(async () => {
    throw new Error('OTP verification is not supported by the current backend.');
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    setToken(null);
    setError(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        isAuthenticated: !!user && !!token,
        signIn,
        signUp,
        verifyOTP,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export default AuthContext;
