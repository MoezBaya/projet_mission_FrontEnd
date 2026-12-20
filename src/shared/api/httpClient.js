import axios from 'axios';
import { tokenStorage } from '../auth/tokenStorage.js';
import { endpoints } from './endpoints.js';

const VITE_API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const baseURL = VITE_API_BASE_URL || '';

export const rawClient = axios.create({ baseURL });

const httpClient = axios.create({ baseURL });

let refreshing = null;

httpClient.interceptors.request.use((config) => {
  const token = tokenStorage.getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

httpClient.interceptors.response.use((response) => response, async (e) => {
  const original = e.config;

  if (e.response?.status !== 401 || !original || original._retry || original.url?.includes('/refresh')) {
    return Promise.reject(e);
  }

  original._retry = true;

  const refreshToken = tokenStorage.getRefreshToken();
  
  if (!refreshToken) {
    tokenStorage.clear();
    
    if (window.location.pathname !== '/login') 
      window.location.assign('/login');
    
    return Promise.reject(e);
  }

  if (!refreshing) {
    refreshing = rawClient
      .post(endpoints.refresh, { refreshToken })
      .then(({ data }) => { tokenStorage.setTokens(data); return data.accessToken; })
      .finally(() => { refreshing = null; });
  }

  try {
    const accessToken = await refreshing;
    original.headers = { 
      ...original.headers, Authorization: `Bearer ${accessToken}` 
    };
    return httpClient(original);
  } catch (refreshError) {
    tokenStorage.clear();
    if (window.location.pathname !== '/login') 
      window.location.assign('/login');
    return Promise.reject(refreshError);
  }
});

export default httpClient;
