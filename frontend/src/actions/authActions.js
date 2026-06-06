import { authAPI } from '../utils/api';

export const register = (name, email, password) =>
  authAPI.register(name, email, password);

export const login = (email, password) =>
  authAPI.login(email, password);

export const fetchCurrentUser = (token) =>
  authAPI.getMe(token);
