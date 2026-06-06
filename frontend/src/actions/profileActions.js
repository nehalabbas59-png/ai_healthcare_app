import { profileAPI } from '../utils/api';

export const fetchProfile = (token) =>
  profileAPI.getProfile(token);

export const updateProfile = (token, profileData) =>
  profileAPI.updateProfile(token, profileData);
