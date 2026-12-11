// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/identity/infrastructure/authApi.js
import httpClient, { rawClient } from '../../../shared/api/httpClient.js';
import { endpoints } from '../../../shared/api/endpoints.js';

export const authApi = {
  login: (email, password) => rawClient.post(endpoints.login, { email, password }),
  refresh: (refreshToken) => rawClient.post(endpoints.refresh, { refreshToken }),
  logout: (refreshToken) => rawClient.post(endpoints.logout, { refreshToken }),
  logoutAll: () => httpClient.post(endpoints.logoutAll),
  me: () => httpClient.get(endpoints.profile),
};
