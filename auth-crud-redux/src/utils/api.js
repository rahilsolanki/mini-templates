import axios from 'axios';

// Create an Axios instance with base URL from environment variables
export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach auth token to every request if it exists
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('Request Error Interceptor:', error);
    return Promise.reject(error);
  }
);

// Response Interceptor: Global error handling
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      switch (status) {
        case 401:
          console.error('Unauthorized access - possibly an invalid or expired token.');
          break;
        case 403:
          console.error('Forbidden access.');
          break;
        case 404:
          console.error('Resource not found.');
          break;
        case 500:
          console.error('Server error:', data?.message || 'Internal Server Error');
          break;
        default:
          console.error(`API Error [${status}]:`, data?.message || error.message);
      }
    } else if (error.request) {
      console.error('No response received from server. Network issue or server down?', error.request);
    } else {
      console.error('Error setting up request:', error.message);
    }
    return Promise.reject(error);
  }
);
