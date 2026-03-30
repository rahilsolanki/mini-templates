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
    // Handle request errors here
    console.error('Request Error Interceptor:', error);
    return Promise.reject(error);
  }
);

// Response Interceptor: Global error handling
axiosInstance.interceptors.response.use(
  (response) => {
    // Pass successful responses through
    return response;
  },
  (error) => {
    // Handle global response errors
    if (error.response) {
      // The server responded with a status code outside the 2xx range
      const { status, data } = error.response;

      switch (status) {
        case 401:
          console.error('Unauthorized access - possibly an invalid or expired token.');
          // Optional: Handle logout globally here
          // localStorage.removeItem('token');
          // window.location.href = '/login';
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
      // The request was made but no response was received
      console.error('No response received from server. Network issue or server down?', error.request);
    } else {
      // Something else happened while setting up the request
      console.error('Error setting up request:', error.message);
    }

    return Promise.reject(error);
  }
);
