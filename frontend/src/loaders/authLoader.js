import * as authActions from '../actions/authActions';

export const loadCurrentUser = async (token) =>
  authActions.fetchCurrentUser(token);
