// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/shared/auth/tokenStorage.js
const ACCESS = 'mission.accessToken';
const REFRESH = 'mission.refreshToken';

export const tokenStorage = {
  getAccessToken: () => localStorage.getItem(ACCESS),
  getRefreshToken: () => localStorage.getItem(REFRESH),
  setTokens({ accessToken, refreshToken }) {
    if (accessToken) localStorage.setItem(ACCESS, accessToken);
    if (refreshToken) localStorage.setItem(REFRESH, refreshToken);
  },
  clear() { localStorage.removeItem(ACCESS); localStorage.removeItem(REFRESH); localStorage.removeItem('mission.currentUser'); },
};

export const { getAccessToken, getRefreshToken, setTokens, clear } = tokenStorage;
