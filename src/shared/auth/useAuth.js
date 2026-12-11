// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/shared/auth/useAuth.js
import { useContext } from 'react';
import { AuthContext } from './AuthContext.jsx';

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth doit être utilisé dans AuthProvider');
  return context;
}
