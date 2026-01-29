import apiClient from './api';
import { API_ENDPOINTS } from '../config/constants';
import { storeToken, getStoredToken, removeStoredToken } from '../utils/storage';

export const authService = {
  async login(email, password) {
    const response = await apiClient.post(API_ENDPOINTS.LOGIN, {
      email,
      password,
    });
    if (response.token) {
      await storeToken(response.token);
    }
    return response;
  },

  async signup(username, email, password) {
    const response = await apiClient.post(API_ENDPOINTS.SIGNUP, {
      username,
      email,
      password,
    });
    if (response.token) {
      await storeToken(response.token);
    }
    return response;
  },

  async logout() {
    try {
      await apiClient.post(API_ENDPOINTS.LOGOUT);
    } finally {
      await removeStoredToken();
    }
  },

  async verifyToken() {
    const token = await getStoredToken();
    if (!token) {
      return null;
    }
    return await apiClient.post(API_ENDPOINTS.VERIFY_TOKEN);
  },

  async refreshToken() {
    const response = await apiClient.post(API_ENDPOINTS.REFRESH_TOKEN);
    if (response.token) {
      await storeToken(response.token);
    }
    return response;
  },
};
