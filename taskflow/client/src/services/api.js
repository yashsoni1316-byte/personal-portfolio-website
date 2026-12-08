import axios from 'axios';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

const apiClient = axios.create({
  baseURL: `${API_BASE}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('taskflow_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const requestUrl = error.config?.url || '';
      const isAuthAction =
        requestUrl.includes('/auth/login') || requestUrl.includes('/auth/register');

      if (!isAuthAction) {
        localStorage.removeItem('taskflow_token');
        window.dispatchEvent(new Event('taskflow:unauthorized'));
      }
    }
    return Promise.reject(error);
  }
);

export const extractErrorMessage = (error, fallback = 'Something went wrong. Please try again.') =>
  error?.response?.data?.message || error?.message || fallback;

export const authAPI = {
  register: (payload) => apiClient.post('/auth/register', payload).then((res) => res.data),
  login: (payload) => apiClient.post('/auth/login', payload).then((res) => res.data),
  getMe: () => apiClient.get('/auth/me').then((res) => res.data),
  updateProfile: (payload) => apiClient.put('/auth/me', payload).then((res) => res.data),
};

export const tasksAPI = {
  getAll: (params = {}) => apiClient.get('/tasks', { params }).then((res) => res.data),
  getStats: () => apiClient.get('/tasks/stats').then((res) => res.data),
  getById: (id) => apiClient.get(`/tasks/${id}`).then((res) => res.data),
  create: (payload) => apiClient.post('/tasks', payload).then((res) => res.data),
  update: (id, payload) => apiClient.put(`/tasks/${id}`, payload).then((res) => res.data),
  updateStatus: (id, status) =>
    apiClient.patch(`/tasks/${id}/status`, { status }).then((res) => res.data),
  remove: (id) => apiClient.delete(`/tasks/${id}`).then((res) => res.data),
};

export default apiClient;
