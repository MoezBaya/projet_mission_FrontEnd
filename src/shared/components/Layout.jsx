// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/shared/components/Layout.jsx
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/useAuth.js';

export default function Layout() {
  const { user, isAuthenticated, logout } = useAuth(); const navigate = useNavigate();
  async function leave() { await logout(); navigate('/login', { replace: true }); }
  return <div className="app-shell"><header className="topbar"><NavLink to="/" className="brand"><span className="brand-mark">M</span> Mission<span className="brand-sub">Gestion de flotte</span></NavLink>
    {isAuthenticated && <nav className="main-nav"><NavLink to="/">Vue d’ensemble</NavLink>{user?.role === 'DIRECTEUR' && <><NavLink to="/chauffeurs">Chauffeurs</NavLink><NavLink to="/vehicules">Véhicules</NavLink></>}</nav>}
    {isAuthenticated && <div className="user-menu"><span>{user?.prenom} {user?.nom}<small>{user?.role}</small></span><NavLink to="/account">Compte</NavLink><button className="text-button" onClick={leave}>Déconnexion</button></div>}
  </header><main className="main-content"><Outlet /></main><footer className="footer">Mission <span>•</span> Gestion des opérations</footer></div>;
}
