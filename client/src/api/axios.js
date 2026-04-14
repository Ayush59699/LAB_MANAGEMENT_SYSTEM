import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

// Add a request interceptor: attaches user-id header to every request.
// runs before every req, Now instead of: axios.get('/api/bookings')
// do : api.get('/bookings')

api.interceptors.request.use(
  (config) => {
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
