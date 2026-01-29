import apiClient from './api';
import { API_ENDPOINTS } from '../config/constants';

export const codeService = {
  async submitCode(title, code, language, description) {
    return await apiClient.post(API_ENDPOINTS.SUBMIT_CODE, {
      title,
      code,
      language,
      description,
    });
  },

  async getAnalysis(submissionId) {
    return await apiClient.get(`${API_ENDPOINTS.GET_ANALYSIS}/${submissionId}`);
  },

  async getHistory(page = 1, limit = 10) {
    return await apiClient.get(API_ENDPOINTS.GET_HISTORY, {
      params: { page, limit },
    });
  },

  async deleteSubmission(submissionId) {
    return await apiClient.delete(
      `${API_ENDPOINTS.DELETE_SUBMISSION}/${submissionId}`
    );
  },

  async getSuggestions(submissionId) {
    return await apiClient.get(
      `${API_ENDPOINTS.GET_SUGGESTIONS}/${submissionId}`
    );
  },
};
