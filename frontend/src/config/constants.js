export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  // Auth endpoints
  LOGIN: '/auth/login',
  SIGNUP: '/auth/signup',
  LOGOUT: '/auth/logout',
  VERIFY_TOKEN: '/auth/verify',
  REFRESH_TOKEN: '/auth/refresh',

  // User endpoints
  GET_PROFILE: '/user/profile',
  UPDATE_PROFILE: '/user/profile',
  CHANGE_PASSWORD: '/user/change-password',
  DELETE_ACCOUNT: '/user/delete',

  // Code analysis endpoints
  SUBMIT_CODE: '/code/submit',
  GET_ANALYSIS: '/code/analysis',
  GET_HISTORY: '/code/history',
  DELETE_SUBMISSION: '/code/delete',
  GET_SUGGESTIONS: '/code/suggestions',
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  THEME: 'app_theme',
  LANGUAGE: 'app_language',
};

export const VALIDATION_RULES = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_PASSWORD_LENGTH: 128,
  MIN_USERNAME_LENGTH: 3,
  MAX_USERNAME_LENGTH: 30,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};

export const TIMEOUT_VALUES = {
  NETWORK_TIMEOUT: 30000, // 30 seconds
  DEBOUNCE_DELAY: 500,
};
