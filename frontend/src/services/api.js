import axios from 'axios';
import { API_BASE_URL, TIMEOUT_VALUES } from '../config/constants';
import { getStoredToken, removeStoredToken } from '../utils/storage';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: TIMEOUT_VALUES.NETWORK_TIMEOUT,
});

// Request interceptor
apiClient.interceptors.request.use(
  async (config) => {
    const token = await getStoredToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  async (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear auth and redirect to login
      await removeStoredToken();
    }
    return Promise.reject(error.response?.data || error);
  }
);

export default apiClient;
