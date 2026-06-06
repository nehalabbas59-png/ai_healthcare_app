import { chatAPI, messagesAPI } from '../utils/api';

export const sendChatMessage = (token, sessionId, content) =>
  chatAPI.sendMessage(token, sessionId, content);

export const saveMessage = (token, sessionId, content) =>
  messagesAPI.saveMessage(token, sessionId, content);

export const fetchSessionMessages = (token, sessionId) =>
  messagesAPI.getSessionMessages(token, sessionId);
