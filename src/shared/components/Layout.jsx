import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../auth/useAuth.js';
import SidebarNavigation from './SidebarNavigation.jsx';
import { notificationService } from '../../modules/notification/application/notificationService.js';
import './Layout.css';

export default function Layout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) return undefined;
    let active = true;
    const refresh = () => {
      notificationService.nonLues()
        .then((items) => active && setUnreadCount(items.length))
        .catch(() => undefined);
    };
    refresh();
    const interval = window.setInterval(refresh, 60000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, [isAuthenticated]);

  async function leave() {
    await logout();
    navigate('/login', { replace: true });
  }

  const initials = `${user?.prenom?.[0] || ''}${user?.nom?.[0] || ''}`.toUpperCase() || 'U';
  return <div className="workspace-shell">
    <header className="workspace-header">
      <NavLink to="/" className="workspace-brand" aria-label="Mission, accueil">
        <span className="workspace-brand-mark">M</span><span>Mission<small>Gestion de flotte</small></span>
      </NavLink>
      {isAuthenticated && <div className="workspace-user">
        <span className="workspace-avatar" aria-hidden="true">{initials}</span>
        <span className="workspace-user-details"><strong>{user?.prenom} {user?.nom}</strong><small>{user?.role?.replaceAll('_', ' ')}</small></span>
        <NavLink className="notification-link" to="/notifications" aria-label={`${unreadCount} notifications non lues`}>
          Cloche{unreadCount > 0 && <span className="notification-count">{unreadCount}</span>}
        </NavLink>
        <NavLink className="workspace-account" to="/account">Compte</NavLink>
        <button className="workspace-logout" type="button" onClick={leave}>Déconnexion</button>
      </div>}
    </header>
    <div className="workspace-body">
      {isAuthenticated && <SidebarNavigation role={user?.role} />}
      <main className="workspace-main"><div className="workspace-content"><Outlet /></div><footer className="workspace-footer">Mission <span>•</span> Gestion des opérations</footer></main>
    </div>
  </div>;
}
