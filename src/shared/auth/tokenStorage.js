const ACCESS = 'mission.accessToken';
const REFRESH = 'mission.refreshToken';
const CURRENT_USER = 'mission.currentUser';

export const tokenStorage = {
  getAccessToken: () => localStorage.getItem(ACCESS),
  getRefreshToken: () => localStorage.getItem(REFRESH),

  setTokens({ accessToken, refreshToken } = {}) {
    
    if (accessToken) 
      localStorage.setItem(ACCESS, accessToken);
    
    if (refreshToken) 
      localStorage.setItem(REFRESH, refreshToken);
  },

  clear() {
    localStorage.removeItem(ACCESS);
    localStorage.removeItem(REFRESH);
    localStorage.removeItem(CURRENT_USER);
  },

  isAuthenticated: () => Boolean(localStorage.getItem(ACCESS)),
};

export const { getAccessToken, getRefreshToken, setTokens, clear, isAuthenticated } = tokenStorage;
