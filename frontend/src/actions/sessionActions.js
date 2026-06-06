import { sessionsAPI } from '../utils/api';

export const fetchUserSessions = (token) =>
  sessionsAPI.getUserSessions(token);

export const createSession = (token, title) =>
  sessionsAPI.createSession(token, title);
