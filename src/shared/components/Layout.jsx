import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { Bell } from 'lucide-react';
import { useAuth } from '../auth/useAuth.js';
import SidebarNavigation from './SidebarNavigation.jsx';
import Toast from './Toast.jsx';
import { notificationService } from '../../modules/notification/application/notificationService.js';
import './Layout.css';

export default function Layout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);
  const [toast, setToast] = useState(null);
  const connus = useRef(null);

  useEffect(() => {
    if (!isAuthenticated) return undefined;
    let active = true;
    const refresh = () => {
      notificationService.nonLues()
        .then((items) => {
          if (!active) return;
          setUnreadCount(items.length);
          // Au premier chargement on mémorise l'existant ; ensuite on signale chaque nouveauté.
          if (connus.current) {
            const nouvelles = items.filter((item) => !connus.current.has(item.id));
            if (nouvelles.length > 0) {
              const gravite = ['CRITIQUE', 'URGENT'].includes(nouvelles[0].gravite) ? 'error' : 'info';
              setToast({
                message: nouvelles.length === 1 ? nouvelles[0].message : `${nouvelles.length} nouvelles notifications`,
                type: gravite,
              });
              window.setTimeout(() => active && setToast(null), 6000);
            }
          }
          connus.current = new Set(items.map((item) => item.id));
        })
        .catch(() => undefined);
    };
    refresh();
    const interval = window.setInterval(refresh, 30000);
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
          <Bell size={18} aria-hidden="true" />{unreadCount > 0 && <span className="notification-count">{unreadCount}</span>}
        </NavLink>
        <NavLink className="workspace-account" to="/account">Compte</NavLink>
        <button className="workspace-logout" type="button" onClick={leave}>Déconnexion</button>
      </div>}
    </header>
    <div className="workspace-body">
      {isAuthenticated && <SidebarNavigation role={user?.role} />}
      <Toast toast={toast} />
      <main className="workspace-main"><div className="workspace-content"><Outlet /></div><footer className="workspace-footer">Mission <span>•</span> Gestion des opérations</footer></main>
    </div>
  </div>;
}
