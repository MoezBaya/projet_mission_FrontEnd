// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/identity/application/authService.js
import { tokenStorage } from '../../../shared/auth/tokenStorage.js';
import { authApi } from '../infrastructure/authApi.js';
import { toUtilisateur } from '../domain/utilisateur.js';

export const authService = {
  async login(email, password) {
    const { data } = await authApi.login(email, password);
    tokenStorage.setTokens(data);
    try { return await this.getCurrentUser(); }
    catch (error) { tokenStorage.clear(); throw error; }
  },
  async refresh() {
    const { data } = await authApi.refresh(tokenStorage.getRefreshToken());
    tokenStorage.setTokens(data);
    return data;
  },
  async getCurrentUser() {
    const { data } = await authApi.me();
    const user = toUtilisateur(data);
    localStorage.setItem('mission.currentUser', JSON.stringify(user));
    return user;
  },
  async logout() {
    try { if (tokenStorage.getRefreshToken()) await authApi.logout(tokenStorage.getRefreshToken()); }
    finally { tokenStorage.clear(); }
  },
  async logoutAll() {
    try { await authApi.logoutAll(); }
    finally { tokenStorage.clear(); }
  },
  clear: () => tokenStorage.clear(),
  isAuthenticated: () => Boolean(tokenStorage.getAccessToken()),
};
