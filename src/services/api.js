import axios from 'axios';

// Replace with actual backend API URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  /**
   * Start a new moot court session
   * @param {string} caseId - ID of the selected case
   * @param {string} side - 'petitioner' or 'respondent'
   * @returns {Promise<{ sessionId: string, initialMessage: object }>}
   */
  startSession: async (caseId, side) => {
    try {
      const response = await apiClient.post('/start-session', {
        caseId,
        side
      });
      return response.data;
    } catch (error) {
      console.error('Error starting session:', error);
      throw error;
    }
  },

  /**
   * Send a user message and get the opposition/judge response
   * @param {string} sessionId - Active session ID
   * @param {Array} history - Full conversation history up to this point
   * @param {string} message - The new user argument
   * @returns {Promise<{ oppositionResponse: object, judgeResponse: object }>}
   */
  sendMessage: async (sessionId, history, message) => {
    try {
      const response = await apiClient.post('/message', {
        sessionId,
        history,
        message
      });
      return response.data;
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  },

  /**
   * Get the current status or polling for response (if async processing)
   * @param {string} sessionId 
   * @returns {Promise<any>}
   */
  getResponse: async (sessionId) => {
    try {
      const response = await apiClient.get(`/response?sessionId=${sessionId}`);
      return response.data;
    } catch (error) {
      console.error('Error getting response:', error);
      throw error;
    }
  }
};
