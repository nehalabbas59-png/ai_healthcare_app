import { predictionAPI } from '../utils/api';

export const predictSymptoms = (text, token = null) =>
  predictionAPI.predict(text, token);

export const fetchPredictionHistory = (token) =>
  predictionAPI.getHistory(token);

export const getHealthStatus = () =>
  predictionAPI.health();

export const getAppVersion = () =>
  predictionAPI.version();
