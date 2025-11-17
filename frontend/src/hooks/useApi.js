import { useAuth } from '../context/AuthContext';
import { useCallback } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const useApi = () => {
  const { authenticatedFetch, logout } = useAuth();

  const apiCall = useCallback(async (endpoint, options = {}) => {
    try {
      const url = `${API_BASE_URL}${endpoint}`;
      const response = await authenticatedFetch(url, options);
      
      if (response.status === 401) {
        // TODO: Add a pop-up/toast notification for session expiration
        logout();
        throw new Error('Unauthorized');
      }

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.detail || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API call failed:', error);
      throw error;
    }
  }, [authenticatedFetch, logout]);

  return { apiCall };
};
