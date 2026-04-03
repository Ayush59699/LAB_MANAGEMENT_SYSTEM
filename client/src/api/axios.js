import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

// Add a request interceptor
api.interceptors.request.use(
  (config) => {
    // We are no longer using JWTs, just a simple userId session
    const userId = window.localStorage.getItem('userId');
    if (userId) {
      config.headers['user-id'] = userId;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
