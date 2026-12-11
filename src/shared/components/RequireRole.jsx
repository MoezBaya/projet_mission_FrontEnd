// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/shared/components/RequireRole.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/useAuth.js';

export default function RequireRole({ role }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="center-state">Chargement…</div>;
  return user?.role === role ? <Outlet /> : <Navigate to="/" replace />;
}
