import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { authService } from '../../modules/identity/application/authService.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    if (!authService.isAuthenticated()) {
      setLoading(false);
      return;
    }

    authService
      .getCurrentUser()
      .then(setUser)
      .catch(() => authService.clear())
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email, password) => { 
    const current = await authService.login(email, password); 
    setUser(current);
    return current; }, []);
    
  const logout = useCallback(async () => { 
    try {
       await authService.logout(); 
    } finally { 
      setUser(null); 
    } 
  }, []);

  const logoutAll = useCallback(async () => { 
    try { 
      await authService.logoutAll(); 
    } finally { 
      setUser(null); 
    } }, []);

  const value = useMemo(() => ({ user, loading, isAuthenticated: Boolean(user), login, logout, logoutAll }), [user, loading, login, logout, logoutAll]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
