import * as profileActions from '../actions/profileActions';

export const loadUserProfile = async (token) =>
  profileActions.fetchProfile(token);

export const updateUserProfile = async (token, profileData) =>
  profileActions.updateProfile(token, profileData);
