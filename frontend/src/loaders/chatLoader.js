import * as chatActions from '../actions/chatActions';

export const loadSessionMessages = async (token, sessionId) =>
  chatActions.fetchSessionMessages(token, sessionId);

export const sendMessage = async (token, sessionId, content) =>
  chatActions.sendChatMessage(token, sessionId, content);
