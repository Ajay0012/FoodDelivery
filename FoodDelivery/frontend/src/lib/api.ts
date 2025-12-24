import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

let startLoading: (() => void) | null = null;
let stopLoading: (() => void) | null = null;

export const setLoadingCallbacks = (start: () => void, stop: () => void) => {
  startLoading = start;
  stopLoading = stop;
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    startLoading?.();
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    stopLoading?.();
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    stopLoading?.();
    return response;
  },
  (error) => {
    stopLoading?.();
    return Promise.reject(error);
  }
);

export default api;

