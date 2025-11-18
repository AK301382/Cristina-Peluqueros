import axios from 'axios';

// Get backend URL from environment variable
const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

// Create axios instance with optimized configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging and token handling
apiClient.interceptors.request.use(
  (config) => {
    // Log requests in development mode
    if (process.env.NODE_ENV === 'development') {
      console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    // Log responses in development mode
    if (process.env.NODE_ENV === 'development') {
      console.log(`✅ API Response: ${response.config.url}`, response.data);
    }
    return response;
  },
  (error) => {
    // Handle different error scenarios
    if (error.response) {
      // Server responded with error status
      console.error('API Error Response:', error.response.data);
      
      switch (error.response.status) {
        case 400:
          console.error('Bad Request:', error.response.data);
          break;
        case 401:
          console.error('Unauthorized - Please login');
          break;
        case 403:
          console.error('Forbidden - Access denied');
          break;
        case 404:
          console.error('Resource not found');
          break;
        case 500:
          console.error('Internal Server Error');
          break;
        default:
          console.error('API Error:', error.response.status);
      }
    } else if (error.request) {
      // Request made but no response received
      console.error('No response from server:', error.message);
    } else {
      // Error setting up request
      console.error('Request setup error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

/**
 * API Service with optimized methods
 */
export const apiService = {
  // Health check
  async checkHealth() {
    try {
      const response = await apiClient.get('/health');
      return response.data;
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  },

  // Status checks
  async createStatusCheck(clientName) {
    try {
      const response = await apiClient.post('/api/status', {
        client_name: clientName
      });
      return response.data;
    } catch (error) {
      console.error('Failed to create status check:', error);
      throw error;
    }
  },

  async getStatusChecks(params = {}) {
    try {
      const response = await apiClient.get('/api/status', { params });
      return response.data;
    } catch (error) {
      console.error('Failed to fetch status checks:', error);
      throw error;
    }
  },

  async deleteStatusCheck(statusId) {
    try {
      const response = await apiClient.delete(`/api/status/${statusId}`);
      return response.data;
    } catch (error) {
      console.error('Failed to delete status check:', error);
      throw error;
    }
  },

  // Contact messages
  async createContactMessage(name, email, message) {
    try {
      const response = await apiClient.post('/api/contact', {
        name,
        email,
        message
      });
      return response.data;
    } catch (error) {
      console.error('Failed to send contact message:', error);
      throw error;
    }
  },
  // Generic GET request
  async get(endpoint, config = {}) {
    try {
      const response = await apiClient.get(endpoint, config);
      return response.data;
    } catch (error) {
      console.error(`GET ${endpoint} failed:`, error);
      throw error;
    }
  },

  // Generic POST request
  async post(endpoint, data, config = {}) {
    try {
      const response = await apiClient.post(endpoint, data, config);
      return response.data;
    } catch (error) {
      console.error(`POST ${endpoint} failed:`, error);
      throw error;
    }
  },

  // Generic PUT request
  async put(endpoint, data, config = {}) {
    try {
      const response = await apiClient.put(endpoint, data, config);
      return response.data;
    } catch (error) {
      console.error(`PUT ${endpoint} failed:`, error);
      throw error;
    }
  },

  // Generic DELETE request
  async delete(endpoint, config = {}) {
    try {
      const response = await apiClient.delete(endpoint, config);
      return response.data;
    } catch (error) {
      console.error(`DELETE ${endpoint} failed:`, error);
      throw error;
    }
  }
};

export default apiService;
