import * as sessionActions from '../actions/sessionActions';

export const loadUserSessions = async (token) =>
  sessionActions.fetchUserSessions(token);

export const createChatSession = async (token, title) =>
  sessionActions.createSession(token, title);
