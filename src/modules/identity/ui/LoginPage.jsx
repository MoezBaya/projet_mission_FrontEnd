// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/identity/ui/LoginPage.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../../shared/auth/useAuth.js';
import LoginForm from './LoginForm.jsx';

export default function LoginPage() {
  const { user, loading } = useAuth();
  if (loading) return <div className="center-state">Vérification de votre session…</div>;
  return user ? <Navigate to="/" replace /> : <div className="login-wrap"><div className="login-intro"><span className="brand-mark">M</span><p className="eyebrow">ESPACE PROFESSIONNEL</p><h1>Pilotez vos missions en toute simplicité.</h1><p>Retrouvez vos véhicules, chauffeurs et opérations depuis un espace unique.</p></div><LoginForm /></div>;
}
